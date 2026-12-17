/**
 * 探索性测试 01 修复（17 号 issue）：pointHint 泄底批量改写。
 *
 * 纪律（GLOSSARY「防泄底」+ spec 18/19/21）：pointHint 的定位是「有抓手地**重选**考点」
 * ——只讲规则与线索，不给答案词形；学生照抄提示就能过第 3 步，等于代答。
 *
 * 策略：每题给整句新文案（原提示多为「规则 + 答案词形」结构，保留规则前半、
 * 把词形换成问而不答的拼法问句——与 14 票 icptWhy 修复同一话风）。
 * 幂等：新文案已在文中时跳过。写回前全库复扫「answer 词面出现在 pointHint」必须归零
 * （口径与引擎校验器 question/pointhint-leak 一致：词边界匹配、given == answer 的题豁免——
 * 所给词本身在题面可见，提示提到它不算泄底）。
 *
 * 用法：node scripts/qdb-fix-pointhint.mjs [题库 JSON 路径]（缺省产线 master）
 */
import { readFileSync, writeFileSync } from 'node:fs'

const DEFAULT_BANK = '.scratch/question-db/questions.json'
const [bankPath = DEFAULT_BANK] = process.argv.slice(2)

/** 247 题替换表：id → 新 pointHint（不含答案词形） */
const HINTS = {
  // 比较级 / 副词比较级 / 最高级
  'b1-cmp2': 'than 引出比较对象——"（比家门口那家的）更好"：good 的比较级是不规则变化，不加 more，怎么拼？',
  'b1-acp2': '迟到了，请对方"开得再快一点"——两者相比，副词 quickly 的比较级怎么搭？',
  'b2-cmp3': 'than 前要站比较级；good 的比较级是不规则变化，不加 more——怎么拼？',
  'b2-sup2': 'careful 是多音节词——多音节形容词表示"最……"靠哪条路变出来？',
  'b2-sup3': 'one of the + 最高级 + 复数名词——全班里比出"最好的一批"：good 的最高级是不规则变化，怎么拼？',
  'b2-acp1': '空格修饰动词 jumps、又有 than 摆出两方——副词的比较级怎么搭？',
  'b3-acp1': '空格修饰动词 runs、又有 than——副词 fast 的比较级怎么搭？',
  'b4-acp1': '修饰动词 draws、又有 than——good 在这里该换成什么级的词形？',
  'b4-acp2': '修饰 did his homework、又有 than——多音节副词的比较级怎么搭？',
  'b5-acp1': '比平常更早起床才赶得上头班车——副词 early 的比较级怎么拼？词尾 y 要怎么处理？',
  'b6-cmp1': '太贵了想换便宜点的——这支和那支比，cheap 该用什么级？怎么拼？',
  'b6-cmp2': '有绿树围着会比现在更好——good 的比较级是不规则变化，不加 more，怎么拼？',
  'b6-cmp3': '鞋小了要换大一号的——large 以 e 结尾，比较级怎么拼？',
  'b6-cmp4': 'than her 把班上其他人跟 Julia 放在两边比——high 该用什么级？怎么拼？',
  'b6-cmp5': 'than 表比较——cheap 该用什么级？much 能加在原级前吗？',
  'b6-cmp6': 'than 表比较——fast 该用什么级？even 能加在原级前吗？',
  'b6-acp1': '空格修饰实义动词 looks、又有 than——good / well 的副词比较级是不规则变化，怎么拼？',
  'b6-acp2': '空格修饰动词 enjoyed、of all 圈出范围——much 的最高级是不规则变化，不搭 -est，怎么拼？',
  'b6-acp4': '空格修饰实义动词 like、blue or green 是两方比——good / well 的副词比较级是不规则变化，怎么拼？',
  'b6-sup1': 'the 后面、在全国诸多城市里比出最暖和的——warm 的最高级怎么拼？',
  'b6-sup3': 'the 后面、三个人里比出"最高的"——good 的最高级是不规则变化，怎么拼？',
  'b6-sup4': 'the 后面、in our class 圈出范围——busy 以"辅音字母 + y"结尾，变最高级时词尾 y 要怎么处理？',
  'b7-cmp2': 'than 前后两件衣服在比——good 的比较级是不规则变化，不加 more，怎么拼？',
  'b7-sup2': 'I have ever seen 把范围圈到"看过的所有电影"——good 的最高级是不规则变化，怎么拼？',
  'b8-cmp1': 'than 把微笑和不开心放两边比——easy 的比较级怎么拼（词尾 y 呢）？',
  'b8-cmp2': 'than before 把现在和过去比——large 的比较级怎么拼（词尾 e 呢）？',
  'b9-acp2': '修饰动作 did、又有 than——well 的比较级是不规则变化，怎么拼？',
  'b9-sup1': 'the + 空格、in China 是比较范围（全国所有河）——long 的最高级怎么拼？',
  'b9-sup2': 'the + 空格、of the year 圈出十二个月的范围——cold 的最高级怎么拼？',
  'b10-sup1': 'the + 空格、of the three 圈出三个箱子的范围——heavy 的最高级怎么拼（词尾 y 呢）？',
  'b10-sup2': 'the 后面挑"最好的"季节——good 的最高级是不规则变化，怎么拼？',
  'b11-sup1': 'the + 空格、of all 圈出所有科目的范围——easy 的最高级怎么拼（词尾 y 呢）？',
  'b11-sup2': 'the + 空格、在十二个月里挑——hot 的最高级怎么拼（要不要双写）？',
  'b11-acp1': '修饰动作 do、又有 than——多音节副词的比较级靠哪条路构成？',
  'b12-cmp1': '"越来越漂亮"——good 的比较级是不规则变化，不加 more，怎么拼？',
  'b12-cmp3': 'than 点出比较对象——many 的比较级是不规则变化，怎么拼？',
  'b12-sup1': 'the + 空格、of the three 圈出范围——young 的最高级怎么拼？',
  'b12-acp1': 'of all 圈出全部科目的范围——well 的最高级是不规则变化，怎么拼？',

  // 形容词变副词 / 修饰实义动词
  'b2-fua1': '空格修饰动词 write——修饰动作的词该是什么词性？careful 要怎么变？',
  'b2-fua3': '修饰动词 played——bad 走哪条路变成副词？',
  'b2-adv1': '空格修饰 take a walk 这个动作——slow 要走哪条路变成修饰动作的词？',
  'b3-fua1': '修饰动词 speak——quiet 走哪条路变成副词？',
  'b3-fua2': '修饰动词短语 did his homework——careful 变副词，怎么变？',
  'b3-adv1': '修饰动词 dances——beautiful 要怎么变才能修饰动作？',
  'b4-fua1': '修饰动词 finished——quick 走哪条路变成副词？',
  'b4-fua2': '修饰动词 treat——polite 变副词，怎么变？',
  'b5-adv1': '空格修饰动词 rained——雨下得怎么样？heavy 变副词，词尾 y 要怎么处理？',
  'b5-adv2': '空格修饰动词 are playing——玩得怎么样？happy 变副词，词尾 y 要怎么处理？',
  'b5-adv3': '空格修饰动词 close——关门要怎么关？quiet 变副词，怎么变？',
  'b6-adv1': '空格修饰 work it out 这个动作，要用副词；hard 变副词走加 -ly 那条路——但变出来的词意为"几乎不"，词义大变，确认是它吗？',
  'b6-adv3': '空格修饰 climbed 这个动作——quick 要怎么变才能修饰动作？',
  'b6-adv4': '空格修饰 walks 这个动作——quiet 要怎么变才能修饰动作？',
  'b6-fua2': '空格修饰动词 find——easy 变副词，词尾 y 要怎么处理？',
  'b6-fua3': '空格修饰动词短语 look after——careful 变副词，怎么变？',
  'b6-fua4': '空格修饰动词 runs——slow 要怎么变才能修饰动作？',
  'b7-fua1': '空格修饰 look after 这个动作——careful 要怎么变才能修饰动作？',
  'b7-fua2': '空格修饰 spoken to 这个动作——polite 要怎么变才能修饰动作？',
  'b8-fua1': '修饰"跳"这个动作——quick 要怎么变才能修饰动作？',
  'b8-fua2': '修饰"赶到"这个动作——quick 要怎么变才能修饰动作？',

  // 单复数
  'b2-irp1': 'child 的复数不走"加 s"那条路——是不规则变化，后面谓语用了 are。怎么拼？',
  'b2-irp2': 'woman 修饰复数 teachers 时要同步变复数——woman 的复数是不规则变化，怎么拼？',
  'b3-irp1': 'man 的复数不走"加 s"那条路——后面谓语用了 are。怎么拼？',
  'b3-irp2': 'tooth 的复数是不规则变化，谓语 hurt 用原形也说明主语是复数。怎么拼？',
  'b3-irp3': 'How many 后接复数；person 的复数是特殊形式——怎么拼？',
  'b4-irp1': 'mouse 的复数是不规则变化，数词 two 和谓语 are 都说明复数。怎么拼？',
  'b4-irp2': 'foot 的复数是不规则变化，数词 four 说明复数。怎么拼？',
  'b7-plu3': 'two 后面的名词要用复数——pair 变复数怎么拼？',
  'b7-irp1': 'child 的复数不走"加 s"那条路——是不规则变化，怎么拼？',
  'b7-irp2': 'many 后面接复数；woman 的复数是不规则变化——怎么拼？',
  'b7-irp3': 'tooth 的复数是不规则变化——怎么拼？',
  'b8-plu1': 'twenty 是大于一的数词——day 变复数怎么变？',
  'b8-plu2': '20 是大于一的数词——hour 变复数怎么变？',
  'b8-plu3': 'these 点明不止一个——idea 变复数怎么变？none of these ___ has 是原卷搭配。',
  'b8-plu4': 'many different 点明不止一种——kind 变复数怎么变？',
  'b8-plu5': 'a number of 点明"好些件"——instrument 变复数怎么变？',
  'b8-plu6': 'different 点明不止一种——way 变复数怎么变？',
  'b8-plu8': 'all the ___——帐篷里带来的是一批书：book 该用单数还是复数？',
  'b8-plu9': 'many 点明不止一个——reason 变复数怎么变？',
  'b8-plu11': '不再迁移、定居一地的人们成了农人——farmer 该用单数还是复数？',
  'b8-plu12': 'take ___ 是习惯搭配——拍照总是一拍好几张，photo 变复数怎么变？',
  'b9-irp1': 'woman 修饰复数 doctors 时也要用复数形——woman 的复数是不规则变化，怎么拼？',
  'b9-irp2': '句末的 them 指的是刷牙的对象——不止一颗，tooth 的复数是不规则变化，怎么拼？',
  'b9-irp3': 'How many 后面接复数——person 的复数是特殊形式，怎么拼？',
  'b10-irp1': '泛指抓老鼠——mouse 的复数是不规则变化，怎么拼？',
  'b10-irp2': '一双鞋挤的是两只脚——foot 的复数是不规则变化，怎么拼？',
  'b10-irp4': '后面 walk 用原形、说的是这群孩子——child 的复数是不规则变化，怎么拼？',
  'b11-irp1': '后面谓语是 are、浇花的不止一位——woman 的复数是不规则变化，怎么拼？',
  'b11-irp2': '张嘴给医生看的是满口牙——tooth 的复数是不规则变化，怎么拼？',
  'b11-irp3': 'a few 后面接复数——mouse 的复数是不规则变化，怎么拼？',
  'b11-irp4': '后面谓语 play 用原形、说的是这群工人——man 的复数是不规则变化，怎么拼？',
  'b12-irp1': 'Those 后面接复数——man 的复数是不规则变化，怎么拼？',
  'b12-irp2': '每天要刷的是一整口牙——tooth 的复数是不规则变化，怎么拼？',
  'b12-irp3': 'all the 后面接复数——mouse 的复数是不规则变化，怎么拼？',
  'b12-irp4': 'thousands of 后面接复数——woman 的复数是不规则变化，怎么拼？',

  // 一般现在时 / 三单 / 过去时 / 将来时 / 进行时
  'b2-t2': '说的是现在的情况，用一般现在时；milk 不可数——There be 里的 be 该用哪个形式？',
  'b2-t3': '问现在的价格用一般现在时；trousers 本身是复数——be 该用哪个形式？',
  'b2-p2': 'two years ago 把动作定在过去；buy 的过去式不规则——怎么拼？',
  'b2-p3': 'yesterday 把动作定在过去；lend 的过去式不规则——怎么拼？',
  'b2-fut1': 'tomorrow afternoon 表将来——There be 句型搬进将来时：要加上哪个助动词？be 怎么放？',
  'b3-t2': '问现在的位置用一般现在时；主语 hospital 是单数——be 该用哪个形式？',
  'b3-p4': 'last Friday 把动作定在过去；hold 的过去式不规则——怎么拼？',
  'b3-n3': '问的是此刻正发生的事——be + doing：be 该用哪个形式？cry 的 -ing 怎么拼？',
  'b4-t2': '主语 your cousin 是三单——特殊疑问句里 do 该用哪个形式？',
  'b4-p5': 'last summer 把动作定在过去；have 的过去式不规则——怎么拼？',
  'b5-s2': '分数作主语时谓语与它指代的名词一致——the earth 是单数，be 该用哪个形式？',
  'b6-s2': '主语 Liu Tao 是第三人称单数——一般现在时里 have 的三单形式是不规则变化，不加 -s，怎么拼？',
  'b7-p2': 'when she was in Shanghai 圈定过去的时段——buy 的过去式不规则，怎么拼？',
  'b7-p3': '"她说过她会来"——话是之前说的：tell 的过去式怎么拼？',
  'b7-p5': 'was happy 与 because 从句都在说过去的事——make 的过去式怎么拼？',
  'b7-p6': 'just now 定了过去；all（除一人外）指多人——be 该用哪个形式？',
  'b7-fut2': '两周后才是暑假——本学期"将"结束：There be 句型搬进将来时怎么搭？',
  'b7-fut6': 'if 从句用一般现在时 come，主句说将来的事——"主将从现"：have 该怎么放？',
  'b7-n3': '正写信所以出不去——正在进行的动作：be 该用哪个形式？write 的 -ing 怎么拼（去不去 e）？',
  'b7-n4': '叫别人别吵，因为听的动作正在发生——be 该用哪个形式？listen 的 -ing 怎么拼？',
  'b7-s1': 'every morning 说天天如此的习惯，主语 she 是三单——get 的三单形式怎么拼？',
  'b7-s2': 'often / on Sundays 说的是惯常的事，Bob 是三单——help 的三单形式怎么拼？',
  'b7-s5': 'Never! 说明她一直讨厌开车——主语 she 是三单，hate 的三单形式怎么拼（词尾 e 呢）？',
  'b7-t3': '宾语从句说的是永远成立的事实——尽管主句是过去时，从句仍用一般现在时；be 该用哪个形式？',
  'b8-p1': 'caught 把叙述定在过去——eat 的过去式不规则，怎么拼？',
  'b8-p4': 'collected 定了过去——grow 的过去式不规则，怎么拼？',
  'b8-p5': 'Last winter 定了过去——bring 的过去式不规则，怎么拼？',
  'b8-p8': 'asked 定了过去——wake 的过去式怎么拼？wake up 是固定短语。',
  'b8-p10': 'yesterday 定了过去——go 的过去式不规则，怎么拼？',
  'b8-p11': 'Last week 定了过去——come 的过去式不规则，怎么拼？come round 是固定短语。',
  'b8-p13': 'last year 定了过去——make 的过去式怎么拼？make friends 是固定短语。',
  'b8-pa3': '飞机快到时，船当时正在海上等着——过去进行时：be + doing，wait 的 -ing 怎么拼？',
  'b8-pp1': '运动队是被人们叫做竞技体育的——"被叫做"是被动：call 在 be 后面要变成什么形式？',
  'b8-pp2': '食物是被准备好的——被动语态：prepare 在 be 后面要变成什么形式？',
  'b8-pp3': '机器人是被设计和制造的——与 designed 并列，make 在 be 后面要变成什么形式？它的过去分词不规则，怎么拼？',
  'b8-pp4': 'have + 过去分词构成完成时——take 的过去分词不规则，怎么拼？take place 是固定短语。',
  'b8-i1': 'about 是介词——介词后面的动词要用什么形式？与并列的 getting 同构，do 要怎么变？',
  'b9-fut1': 'tonight 是还没发生的时间——There be 句型搬进将来时：加上哪个助动词？be 怎么放？',
  'b9-sim2': '问的是眼前这些东西是什么——一般现在时；those 是复数——be 该用哪个形式？',
  'b10-pp2': 'have 后面站过去分词——see 的过去分词是不规则变化，怎么拼？',
  'b10-pp5': 'English 是"被说"的——被动语态：speak 在 be 后面要变成什么形式？它不规则。',
  'b10-sim1': '问职业是现在的常规——一般现在时；your mother 是三单，助动词 do 该用哪个形式？',
  'b10-sim3': 'on weekends 说的是每逢周末的常态；people 是集合复数——be 该用哪个形式？',
  'b10-pt1': 'last Sunday 是过去的时间——buy 的过去式是不规则变化，怎么拼？',
  'b11-fut1': 'next Monday 还没到来——There be 句型搬进将来时：加上哪个助动词？be 怎么放？',
  'b11-sim1': '后面 a big one 把家庭当作"一个整体"——family 该按单数还是复数？be 该用哪个形式？',
  'b11-sim3': '说的是学校现在的情况；two libraries 是复数——be 该用哪个形式？',
  'b12-fut4': 'in ten minutes 是"十分钟后"——will 后面的 be 怎么放？',
  'b12-sim1': '问的是现在的工作地点——一般现在时；your uncle 是三单，助动词 do 该用哪个形式？',

  // 代词
  'b2-pro1': 'takes 是动词、后面的人是动作的对象——动词后面的人称代词该用哪一格？we 要变成什么形？',
  'b2-pw1': '后面跟着名词 pen——"她的"后面带了名词，该用哪一类物主代词？she 要变成什么形？',
  'b2-nw1': '后面没有名词——"他们的风筝"这个"他们的"该用哪一类物主代词？they 要变成什么形？',
  'b2-rf1': '主语和宾语是同一个人——这时该用哪一类代词？she 要变成什么形？',
  'b3-pro1': 'love 是动词、后面的人是动作的对象——she 要变成哪一格？',
  'b3-pw1': '后面跟着名词 school bag——"你的"后面带了名词，该用哪一类物主代词？you 要变成什么形？',
  'b3-nw1': '后面没有名词——"你的钢笔"这个"你的"该用哪一类物主代词？you 要变成什么形？',
  'b3-rf1': '教的和学的是同一个人——you 该变成哪一类代词的什么形？',
  'b4-pro1': 'feed 是动词、后面的猴子是动作的对象——they 要变成哪一格？',
  'b4-pw1': '后面跟着名词 hospital——"她的"后面带了名词，该用哪一类物主代词？she 要变成什么形？',
  'b4-nw1': '后面没有名词——"她的裙子"这个"她的"该用哪一类物主代词？she 要变成什么形？',
  'b4-rf1': '拿刀的和可能被划伤的是同一个人——you 该变成哪一类代词的什么形？',
  'b5-pro1': 'say hello to 中的 to 是介词、后面的人是打招呼的对象——he 要变成哪一格？',
  'b5-pro2': 'introduce 是动词、后面的人是被介绍的对象——I 要变成哪一格？',
  'b5-pro3': 'some of 里的 of 是介词——介词后面的人称代词用哪一格？',
  'b5-pro5': 'see 是动词、后面的人是看的对象——he 要变成哪一格？',
  'b5-pw1': '后面跟着名词 name——"我的"后面带了名词，该用哪一类物主代词？I 要变成什么形？',
  'b5-pw2': '后面跟着名词 schoolbag——"你的"后面带了名词，该用哪一类物主代词？you 要变成什么形？',
  'b5-pw3': '后面跟着名词 students——"他们的"后面带了名词，该用哪一类物主代词？they 要变成什么形？',
  'b5-pw4': '后面跟着名词 teacher——"我们的"后面带了名词，该用哪一类物主代词？we 要变成什么形？',
  'b5-nw1': '后面没有名词——"她的（包）"这个"她的"该用哪一类物主代词？she 要变成什么形？',
  'b5-nw2': '后面没有名词、独自作主语——"他的（衬衫）"该用哪一类物主代词？he 要变成什么形？句首要大写。',
  'b5-nw3': '后面没有名词——"你的（裙子）"这个"你的"该用哪一类物主代词？you 要变成什么形？',
  'b5-nw4': '后面没有名词——"我的（MP5）"这个"我的"该用哪一类物主代词？I 要变成什么形？',
  'b5-nw5': '后面没有名词——我和哥哥共有的，该用哪一类物主代词？we 要变成什么形？',
  'b5-rf1': '飞机模型是我亲手做的——主语和空格同指一人，该用哪一类代词？I 要变成什么形？',
  'b5-rf2': '提高嗓门是为了让老师她自己讲的话被全班听见——make 后面的宾语和主语同指一人，该用哪一类代词？she 要变成什么形？',
  'b5-rf3': '妈妈出远门、叮嘱 Kate 照顾好她自己——主语和空格同指，you 要变成什么形？',
  'b5-rf4': 'Help ___ to... 是招待客人的固定说法——主语和空格同指一个人，you 该变成什么形？',
  'b9-pr11': 'helps 是动词——动词后面的人称代词要用哪一格？we 要变成什么形？',
  'b9-pr21': '空格在名词 classroom 前面——名词前面的物主代词是哪一类？they 要变成什么形？',
  'b9-pr31': '空格后面没有名词、自己站主语位置——这种场合用哪一类物主代词？I 要变成什么形？',
  'b9-pr41': '"自己穿衣服"——主语 he 和动作对象是同一个人，该用哪一类代词？he 要变成什么形？',
  'b10-pr21': '空格在名词 mother 前面——名词前面的物主代词是哪一类？she 要变成什么形？',
  'b10-pr41': '照顾的对象就是主语 we 自己——该用哪一类代词？we 要变成什么形？',
  'b10-pr11': 'show 是动词——动词后面的人称代词要用哪一格？they 要变成什么形？',
  'b11-pr21': '空格在名词 mouth 前面——名词前面的物主代词是哪一类？it 要变成什么形？',
  'b11-pr31': '空格后面没有名词、自己站主语位置——这种场合用哪一类物主代词？she 要变成什么形？',
  'b11-pr41': '教的对象就是主语 I 自己——该用哪一类代词？I 要变成什么形？',
  'b11-pr11': 'call 是动词——动词后面的人称代词要用哪一格？I 要变成什么形？',
  'b12-pr21': '空格在名词 face 前面——名词前面的物主代词是哪一类？it 要变成什么形？',
  'b12-pr31': '空格后面没有名词、自己站主语位置——这种场合用哪一类物主代词？we 要变成什么形？',
  'b12-pr41': '主语 you 和被切的对象是同一个人——该用哪一类代词？you 要变成什么形？',

  // 数词
  'b2-nx1': 'the + 序数词表"第九个"——nine 的序数词是不规则变化（去 e 加 th），怎么拼？',
  'b3-num1': '第几次访问用序数词；one 的序数词是不规则变化——怎么拼？',
  'b3-nx1': 'the + 序数词表"第五个"——five 的序数词是特殊拼法（ve 变 f 加 th）。',
  'b4-nx1': 'the + 序数词表"第十二层"——twelve 的序数词是特殊拼法（ve 变 f 加 th）。',
  'b5-num1': '前两把尺子都坏了，要再买一把——a + 序数词表"再一"：three 的序数词是特殊拼法，怎么拼？',
  'b5-nx1': 'the + 序数词表"第几个月"——two 的序数词是特殊拼法，怎么拼？',
  'b5-nx2': 'the + 序数词表"第十二个月"——twelve 的序数词是特殊拼法（ve 变 f 加 th）。',
  'b5-nx3': 'the + 序数词表"第十天"——ten 的序数词是规则拼法：加什么后缀？',
  'b9-num2': '"得了一等奖/第一名"——one 的序数词是不规则变化，怎么拼？',
  'b9-ord1': 'the 后面表"第九个月"——nine 的序数词是特殊拼法（去 e 加 th）。',
  'b10-num1': '"第五个生日"——five 的序数词是特殊拼法（ve 变 f 加 th）。',
  'b11-num1': '"第九届运动会"——nine 的序数词是特殊拼法（去 e 加 th）。',
  'b11-num2': '"得到第二名"——two 的序数词是特殊拼法，怎么拼？',
  'b11-ord1': 'the 后面表"第五单元"——five 的序数词是特殊拼法（ve 变 f 加 th）。',
  'b11-ord2': 'the 后面表"第二个星期日"——two 的序数词是特殊拼法，怎么拼？',
  'b12-num1': '"得了第一名"——one 的序数词是不规则变化，怎么拼？',

  // 非谓语
  'b2-g1': 'enjoy 之后接什么形式？watch 要怎么变？',
  'b2-i1': '介词 for 之后的动词要用什么形式？help 要怎么变？',
  'b2-inf1': 'hope 之后接 to do——travel 怎么放？',
  'b3-g1': 'mind 之后接什么形式？close 要怎么变？',
  'b3-i1': '介词 for 之后的动词要用什么形式？show 要怎么变？',
  'b3-inf1': 'decide 之后接 to do——drive 怎么放？',
  'b4-g1': 'enjoy 之后接什么形式？read 要怎么变？',
  'b4-i1': '介词 by 之后的动词要用什么形式？watch 要怎么变？',
  'b4-inf1': 'want 之后接 to do——study 怎么放？',
  'b4-inf2': 'agree 之后接不定式——do 怎么放？',
  'b5-g1': 'enjoy 之后接什么形式？sing 要怎么变？',
  'b5-g2': 'enjoy 之后接什么形式？play 要怎么变？',
  'b5-g4': 'consider 之后接什么形式？change 要怎么变（词尾 e 呢）？',
  'b5-i1': '介词 at 之后的动词要用什么形式？swim 的 -ing 怎么拼？',
  'b5-i3': 'stick to 中的 to 是介词——介词后的动词用什么形式？drive 的 -ing 怎么拼？',
  'b5-inf2': 'want 之后接 to do——get 怎么放？',
  'b6-inf1': 'begin 之后接 to do——cry 怎么放？',
  'b6-inf2': 'learn 之后接 to do——eat 怎么放？',
  'b9-ger1': 'enjoy 后面固定接什么形式？play 要怎么变？',
  'b11-ger1': 'finish 后面固定接什么形式？read 要怎么变？',

  // 派生 / 系动词后接形容词 / 所有格
  'b2-der1': 'so 后面接形容词描述猴子的样子——fun 走哪条派生路？要双写哪个字母？',
  'b3-der1': 'Be 后面的表语用形容词——care 加什么后缀变成形容词？',
  'b3-der2': 'the 后面接名词——develop 加什么后缀变成名词？',
  'b3-der3': 'buy 后面接名词——happy 变名词时词尾 y 要怎么处理？加什么后缀？',
  'b3-der4': "It's 后面的表语用形容词——danger 加什么后缀？",
  'b4-der1': 'a 后面修饰 day 要形容词——rain 加什么后缀？',
  'b4-der2': 'the 后面接名词——invent 要加什么后缀？词尾的 e 要不要留？',
  'b4-der3': 'the 后面接名词——sad 加什么后缀？',
  'b4-der4': 'is 后面的表语用形容词——help 加什么后缀？',
  'b4-pos1': '复数名词的所有格：撇号加在词尾 s 的前面还是后面？',
  'b6-der1': '空格作主语、谓语是 makes——需要名词：kind 加什么后缀变成名词？',
  'b6-der2': 'Be 后面的表语用形容词——care 加什么后缀变成形容词？',
  'b6-der3': "It's 后面的表语用形容词——danger 加什么后缀变成形容词？",
  'b6-der4': 'keep 后面的宾语补足语用形容词——health 加什么后缀变成形容词？',
  'b6-der5': 'very 后面的表语用形容词——use 加什么后缀变成形容词？',
  'b6-der6': 'What a 后面修饰名词 day 要用形容词——sun 变形容词要加什么、双写哪个字母？',
  'b6-lv2': 'taste 是系动词，表语用形容词；加了牛奶跟现在比表示"更好"——good 的比较级不规则，不加 more，怎么拼？',
  'b7-pos4': '"我父亲的一位朋友"——of 后面用双重所有格：father 该怎么变？',
  'b7-der1': '名词前作定语要用形容词——care 加什么后缀变成形容词？',
  'b8-der2': 'more 修饰的是名词——train 要变成名词，加什么？',
  'b8-der3': '餐馆里"需要帮手的那个人"就是拥有它的人——own 加什么后缀变成"……的人"？',
  'b9-pos1': '「我姐姐的一位朋友」——a friend of my ___，双重所有格：sister 该怎么变？',
  'b11-der4': '指"教书的人"——teach 加什么后缀变成"……的人"？',
  'b12-der1': '指"教书的人"——teach 加什么后缀变成"……的人"？',
  'b12-der3': '指"开车的人"——drive 加什么后缀变成"……的人"？词尾 e 呢？',
}

// ---- 执行 ----
const doc = JSON.parse(readFileSync(bankPath, 'utf8'))
const questions = doc?.data?.questions
if (!Array.isArray(questions)) {
  console.error('数据不合外壳（缺 data.questions 数组）')
  process.exit(1)
}
const byId = new Map(questions.map((q) => [q.id, q]))

const problems = []
let changed = 0
for (const [id, hint] of Object.entries(HINTS)) {
  const q = byId.get(id)
  if (!q) {
    problems.push(`${id}：题不存在`)
    continue
  }
  if (q.pointHint === hint) continue // 幂等
  q.pointHint = hint
  changed++
}
if (problems.length > 0) {
  console.error('以下题未按预期修复（拒绝写回）：\n' + problems.join('\n'))
  process.exit(1)
}

// ---- 全库复扫：泄底口径与引擎校验器一致（词边界、given == answer 豁免）----
const canon = (s) => s.toLowerCase().replace(/\s+/g, ' ').trim()
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
const leaked = []
for (const q of questions) {
  if (canon(q.answer) === canon(q.given)) continue
  const re = new RegExp('(?<![a-z])' + esc(canon(q.answer)) + '(?![a-z])', 'i')
  if (re.test(q.pointHint)) leaked.push(q.id)
}
if (leaked.length > 0) {
  console.error('修复后仍有泄底提示（拒绝写回）：' + leaked.join('、'))
  process.exit(1)
}

writeFileSync(bankPath, JSON.stringify(doc, null, 2) + '\n', 'utf8')
console.log(`已改写 pointHint ${changed}/${Object.keys(HINTS).length} 题`)
console.log('全库泄底复扫：0 ✓')
