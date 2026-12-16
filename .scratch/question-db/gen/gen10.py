#!/usr/bin/env python3
"""批 10（batch-10.json，10 票）：AI 补产 50 题。批内配比 15 基础 : 35 中考。variantGroup 从 1001 起。"""

import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import build_records, check, dump

Q = []


def q(**kw):
    Q.append(kw)


# ============ 过去分词 ×5 ============
q(id='pp1', pre='Paper ', post=' by Cai Lun about two thousand years ago.',
  given='invent', pos='动词', point='过去分词（被动 / 完成）', answer='was invented', diff='中考',
  hint='paper 是"被发明"的，two thousand years ago 定了过去——was + invented。',
  icpt='空格在主语 <b>Paper</b> 后面充当<b>谓语</b>，by Cai Lun 点出动作执行者。想想：主语是动作的承受者、时间又是两千年前，谓语该是什么结构？',
  wrongs=[('invented', '拼写错', '漏了 be 动词：被动语态要 be + 过去分词'),
          ('was inventing', '形式错', '纸是被发明的，不用进行时'),
          ('is invented', '形式错', 'two thousand years ago 是过去时间')],
  clues=['paper 与 invent 是被动关系 → be + done', 'two thousand years ago → 一般过去时 → was invented'],
  cheat=[('动词', [6, 3])])

q(id='pp2', pre='—Did you enjoy the film last night?—Yes. I have ', post=' it twice already.',
  given='see', pos='动词', point='过去分词（被动 / 完成）', answer='seen', diff='中考',
  hint='have 后面站过去分词——see 的过去分词是不规则的 seen。',
  icpt='空格跟在 <b>have</b> 后面——have 已经站在谓语位置，空格里的动作跟它一起构成完成时。想想：see 的过去分词怎么拼？',
  wrongs=[('saw', '形式错', 'have 后面接过去分词，不接过去式'),
          ('seeing', '形式错', '完成时里不用 -ing 形式'),
          ('seed', '拼写错', 'see 的过去分词是不规则的 seen')],
  clues=['have + 过去分词 → 完成时', 'see → seen（不规则）'],
  cheat=[('动词', [6])])

q(id='pp3', pre='The classroom must ', post=' clean every day.',
  given='keep', pos='动词', point='过去分词（被动 / 完成）', answer='be kept', diff='中考',
  hint='教室是"被保持干净"的——must 后面 be + kept（keep 的过去分词）。',
  icpt='空格跟在情态动词 <b>must</b> 后面充当谓语核心，主语 <b>The classroom</b> 是"被保持干净"的对象。想想：情态动词的被动语态，该怎么搭？',
  wrongs=[('keep', '形式错', '教室是被保持干净的，要 be + 过去分词'),
          ('kept', '形式错', '漏了 be：must be + 过去分词'),
          ('is kept', '形式错', 'must 后面接原形 be，不再加 is')],
  clues=['must + be + kept（情态被动）', 'keep → kept（不规则分词）'],
  cheat=[('动词', [6, 0])])

q(id='pp4', pre='I have already ', post=' this story twice.',
  given='read', pos='动词', point='过去分词（被动 / 完成）', answer='read', diff='中考',
  hint='have 后面站过去分词——read 的过去分词拼法不变（读音变）。',
  icpt='空格跟在 <b>have</b> 后面——空格里的动作跟 have 一起构成完成时。想想：read 的过去分词怎么拼？',
  wrongs=[('readed', '拼写错', 'read 的过去式和过去分词都是 read，拼法不变'),
          ('reading', '形式错', '完成时里不用 -ing 形式'),
          ('red', '拼写错', 'read 的过去分词还是 read，不是 red')],
  clues=['have + 过去分词 → 完成时', 'read → read（过去分词同形）'],
  cheat=[('动词', [6])])

q(id='pp5', pre='English is ', post=' by more and more people around the world.',
  given='speak', pos='动词', point='过去分词（被动 / 完成）', answer='spoken', diff='中考',
  hint='English 是"被说"的——is + spoken（speak 的过去分词）。',
  icpt='空格在主语 <b>English</b> 后面充当<b>谓语</b>的一部分，by more and more people 点出动作执行者。想想：主语是动作承受者时，谓语该是什么结构？',
  wrongs=[('speak', '形式错', 'English 与 speak 是被动关系，要用被动语态'),
          ('spoke', '形式错', '被动语态里用过去分词 spoken，不用过去式'),
          ('is speaking', '形式错', '这是被动关系，不用进行时')],
  clues=['English 与 speak 是被动关系 → be + done', '一般现在时被动 → is + spoken'],
  cheat=[('动词', [6])])

# ============ 一般将来时 ×5 ============
q(id='fut1', pre='Don\'t worry. I ', post=' you how to use this new machine.',
  given='teach', pos='动词', point='一般将来时', answer='will teach', diff='基础',
  hint='别担心——这是对将来的承诺，will + 动词原形。',
  icpt='空格在主语 <b>I</b> 后面充当<b>谓语</b>，"别担心"后面是对将来的承诺。想想：表示"到时候会教你"，动词前常加什么？',
  wrongs=[('taught', '形式错', '这是将来的承诺，不用过去式'),
          ('teaches', '形式错', '说的是将来的事，不用三单'),
          ('will teaches', '拼写错', 'will 后面接动词原形：will teach')],
  clues=['承诺将来做 → will do', 'will + teach 原形 → will teach'],
  cheat=[('动词', [4])])

q(id='fut2', pre='Hurry up! The film ', post=' in five minutes.',
  given='begin', pos='动词', point='一般将来时', answer='will begin', diff='中考',
  hint='in five minutes 是"五分钟后"——将来的时间点，will + 原形。',
  icpt='空格在主语 <b>The film</b> 后面充当<b>谓语</b>，in five minutes 把开演放在了将来。想想：表示"马上就要发生"，谓语该怎么搭？',
  wrongs=[('began', '形式错', 'in five minutes 是将来时间，不用过去时'),
          ('begins', '形式错', '说的是将要开演，用一般将来时'),
          ('will began', '拼写错', 'will 后面接动词原形：will begin')],
  clues=['in five minutes → 一般将来时', 'will + begin 原形 → will begin'],
  cheat=[('动词', [4])])

q(id='fut3', pre='There ', post=' a heavy rain tomorrow, so take an umbrella with you.',
  given='be', pos='动词', point='一般将来时', answer='is going to be', diff='中考',
  hint='tomorrow 是将来；天色有迹象要下大雨——be going to be。',
  icpt='空格是 <b>There be</b> 句型的谓语位置，tomorrow 把这场雨放在了将来。想想：be going to 后面的 be 保持什么样子？',
  wrongs=[('is going to is', '拼写错', 'going to 后面接原形 be：is going to be'),
          ('will has', '拼写错', 'There be 句型用 be，不用 has；且 will 后接原形'),
          ('was', '形式错', 'tomorrow 是将来时间')],
  clues=['tomorrow + 有迹象 → be going to do', 'There be 句型 → is going to be'],
  cheat=[('动词', [4])])

q(id='fut4', pre='—When will Mr Green come back?—He ', post=' back in two weeks.',
  given='come', pos='动词', point='一般将来时', answer='will come', diff='中考',
  hint='in two weeks 是将来的时间——will + 动词原形。',
  icpt='空格在主语 <b>He</b> 后面充当<b>谓语</b>，in two weeks 把回来的时间放在了将来。想想：表示"到时候会回来"，动词前常加什么？',
  wrongs=[('comes', '形式错', 'in two weeks 是将来时间，要用一般将来时'),
          ('came', '形式错', '回来的时间还没到，不用过去式'),
          ('will comes', '拼写错', 'will 后面接动词原形：will come')],
  clues=['in two weeks → 一般将来时', 'will + come 原形 → will come'],
  cheat=[('动词', [4])],
  parts=[('—When will Mr Green come back?—He', 'pred', '问句 + 答句主语'),
         {'blank': True, 'label': '谓语位置'},
         ('back in two weeks.', 'adv', '状语')])

q(id='fut5', pre='My aunt ', post=' me a nice present on my next birthday.',
  given='buy', pos='动词', point='一般将来时', answer='will buy', diff='基础',
  hint='my next birthday 还没到来——will + 动词原形。',
  icpt='空格在主语 <b>My aunt</b> 后面充当<b>谓语</b>，my next birthday 把这件事放在了将来。想想：表示"到时候会买"，动词前常加什么？',
  wrongs=[('bought', '形式错', '生日还没到，不用过去式'),
          ('buys', '形式错', '说的是将来的事，用一般将来时'),
          ('will bought', '拼写错', 'will 后面接动词原形：will buy')],
  clues=['my next birthday → 一般将来时', 'will + buy 原形 → will buy'],
  cheat=[('动词', [4])])

# ============ 派生 ×4 ============
q(id='der1', pre='Be ', post=' with the glass, or you may cut yourself.',
  given='care', pos='名词', point='派生（名词↔动词↔形容词）', answer='careful', diff='中考',
  hint='Be + 形容词构成祈使句——"小心"，care 加 -ful 变形容词。',
  icpt='空格紧跟在 <b>Be</b> 后面——be 后面站表语，说明"要小心"。想想：名词 care 变成说明性质的词，该怎么变？',
  wrongs=[('care', '形式错', 'Be 后面的表语要说明"什么样的"，care 要变成形容词'),
          ('carefully', '形式错', 'Be 后面站形容词表语，不用副词'),
          ('cares', '形式错', '祈使句里不用动词第三人称形式')],
  clues=['Be + 表语 → 用形容词', 'care → careful（加 -ful）'],
  cheat=[('词性转换', [0])],
  partPre=('pred', '祈使谓语'), blankLabel='表语位置')

q(id='der2', pre='What a ', post=' day! Let\'s stay at home and read.',
  given='rain', pos='名词', point='派生（名词↔动词↔形容词）', answer='rainy', diff='基础',
  hint='空格在名词 day 前面作定语——rain 加 y 变形容词（双写 n）。',
  icpt='空格紧贴在名词 <b>day</b> 前面——修饰名词、说明"什么样的 day"，充当<b>定语</b>。想想：名词前面该站什么词性的词？rain 变形容词怎么拼？',
  wrongs=[('rain', '形式错', '修饰名词 day 要用形容词：rain → rainy'),
          ('raining', '形式错', '这里修饰名词 day，不用 -ing 形式'),
          ('raine', '拼写错', 'rain 双写 n 再加 y：rainy')],
  clues=['修饰名词 day → 用形容词', 'rain → rainy（双写 n 加 -y）'],
  cheat=[('词性转换', [0])],
  partPre=('pred', '感叹句'), blankLabel='定语位置', postC='obj', postLabel='表语中心词')

q(id='der3', pre='Too much work and too little rest may lead to ', post='.',
  given='ill', pos='形容词', point='派生（名词↔动词↔形容词）', answer='illness', diff='中考',
  hint='介词 to 后面站名词——"疾病"，ill 加 -ness 变名词。',
  icpt='空格跟在介词 <b>to</b> 后面，是"导致"的对象，作介词的<b>宾语</b>。想想：介词后面该站什么词性的词？ill 变名词怎么拼？',
  wrongs=[('ill', '形式错', '介词 to 后面要站名词：ill → illness'),
          ('ills', '形式错', 'ill 变名词加 -ness：illness，不是加 s'),
          ('illly', '拼写错', '这里要名词"疾病"，不是副词')],
  clues=['介词 to + 名词', 'ill → illness（加 -ness）'],
  cheat=[('词性转换', [2])],
  partPre=('subj', '主语 + 谓语'), blankLabel='介词宾语位置')

q(id='der4', pre='The ', post=' of the bookshop is a friend of mine.',
  given='own', pos='动词', point='派生（名词↔动词↔形容词）', answer='owner', diff='中考',
  hint='空格后面 of the bookshop——指"书店的主人"，own 加 -er 变名词。',
  icpt='空格前面是 <b>The</b>、后面跟着 of the bookshop——空格要站一个指"人"的名词中心词。想想：动词 own 变成"拥有者"这样的人，该怎么变？',
  wrongs=[('own', '形式错', 'The 后面要站名词中心词，own 要变成名词'),
          ('owning', '形式错', '指"拥有的人"用 -er，不用 -ing'),
          ('owned', '形式错', '过去分词不作这句话的中心名词')],
  clues=['the + 名词 + of → own 变名词', 'own → owner（加 -er）'],
  cheat=[('词性转换', [1])],
  partPre=('subj', '主语中心词'), blankLabel='定语位置',
  parts=[('The', 'attrib', '定语'), {'blank': True, 'label': '主语中心词'},
         ('of the bookshop', 'obj', 'of 短语'),
         ('is a friend of mine.', 'pred', '谓语')])

# ============ 单复数（不规则）×4 ============
q(id='irp1', pre='Cats like catching ', post=' in the houses.',
  given='mouse', pos='名词', point='单复数（不规则）', answer='mice', diff='基础',
  hint='泛指抓老鼠——mouse 的复数是不规则的 mice。',
  icpt='空格是 <b>catching</b> 的对象，泛指这一类动物，要用复数。想想：mouse 的复数怎么拼？',
  wrongs=[('mouses', '拼写错', 'mouse 的复数是不规则的：mice'),
          ('mices', '拼写错', 'mice 本身已是复数，不再加 s'),
          ('mouse', '形式错', '泛指这一类动物要用复数')],
  clues=['泛指一类动物 → 复数', 'mouse → mice（不规则复数）'],
  cheat=[('名词', [7])],
  partPre=('pred', '主谓'), blankLabel='宾语位置')

q(id='irp2', pre='The shoes are too small for my ', post='.',
  given='foot', pos='名词', point='单复数（不规则）', answer='feet', diff='基础',
  hint='一双鞋挤的是两只脚——foot 的复数是不规则的 feet。',
  icpt='空格跟在 <b>my</b> 后面作介词 for 的<b>宾语</b>中心词——鞋小挤的是两只脚。想想：foot 的复数怎么拼？',
  wrongs=[('foots', '拼写错', 'foot 的复数是不规则的：feet'),
          ('feets', '拼写错', 'feet 本身已是复数，不再加 s'),
          ('foot', '形式错', '鞋子小挤的是两只脚，用复数')],
  clues=['两只脚 → 复数', 'foot → feet（不规则复数）'],
  cheat=[('名词', [7])],
  partPre=('pred', '主系表'), blankLabel='介词宾语中心词')

q(id='irp3', pre='My uncle keeps twenty ', post=' on his farm, and he gets wool from them.',
  given='sheep', pos='名词', point='单复数（不规则）', answer='sheep', diff='中考',
  hint='sheep 的单复数同形——twenty sheep 保持原形，不加 s。',
  icpt='空格跟在数词 <b>twenty</b> 后面——大于 1 的数词后接复数，而 sheep 的复数恰好还是原形。想想：sheep 需要变形吗？',
  wrongs=[('sheeps', '拼写错', 'sheep 的单复数同形，不能加 s'),
          ('a sheep', '形式错', 'twenty 后面直接接复数名词，不加冠词 a'),
          ('goat', '形式错', '后面说 wool（羊毛），句中说的是绵羊')],
  clues=['twenty > 1 → 复数', 'sheep 单复数同形 → 保持原形'],
  cheat=[('名词', [4, 7])],
  partPre=('subj', '主语 + 谓语'), blankLabel='宾语中心词', postC='adv', postLabel='地点 + 补充')

q(id='irp4', pre='The ', post=' in the mountain village often walk a long way to school.',
  given='child', pos='名词', point='单复数（不规则）', answer='children', diff='中考',
  hint='后面 walk 用原形、说的是这群孩子——child 的复数是不规则的 children。',
  icpt='空格自己站在<b>主语</b>位置，后面谓语 walk 是复数动词的形式，说明主语不止一个。想想：child 的复数怎么拼？',
  wrongs=[('childs', '拼写错', 'child 的复数是不规则的：children'),
          ('childrens', '拼写错', 'children 本身已是复数，不再加 s'),
          ('child', '形式错', '后面的谓语 walk 说明主语是复数')],
  clues=['主语复数（谓语 walk）→ 复数名词', 'child → children（不规则复数）'],
  cheat=[('名词', [7])],
  partPre=('subj', '主语'), blankLabel='主语中心词', postC='pred', postLabel='谓语余部')

# ============ 现在进行时 ×4 ============
q(id='pre1', pre='—Where is Mr Wang?—He ', post=' a report in the office.',
  given='write', pos='动词', point='现在进行时', answer='is writing', diff='中考',
  hint='答句说的是 Mr Wang 此刻正在做的事——is + writing（去 e 加 -ing）。',
  icpt='空格在主语 <b>He</b> 后面充当<b>谓语</b>，问句问"在哪"，答句说的正是他此刻在做的事。想想：回答"正在做什么"，谓语该是什么结构？',
  wrongs=[('writes', '形式错', '答句说的是此刻正在做的事，要用进行时'),
          ('wrote', '形式错', '问的是现在，不用过去时'),
          ('is write', '拼写错', '进行时里动词要加 -ing：is writing')],
  clues=['此刻正在做 → 现在进行时', 'He 三单 → is + writing（去 e 加 -ing）'],
  cheat=[('动词', [3])])

q(id='pre2', pre='It ', post=' outside now. Take an umbrella when you go out.',
  given='rain', pos='动词', point='现在进行时', answer='is raining', diff='中考',
  hint='now + 拿伞的叮嘱——雨此刻正在下：is + raining。',
  icpt='空格在主语 <b>It</b> 后面充当<b>谓语</b>，now 把下雨拉到了此刻。想想：正在发生的动作，谓语该是什么结构？',
  wrongs=[('rains', '形式错', 'now 提示动作正在进行，要用进行时'),
          ('rained', '形式错', '说的是此刻的雨，不用过去时'),
          ('is rain', '拼写错', '进行时里动词要加 -ing：is raining')],
  clues=['now → 现在进行时', 'It 三单 → is + raining（双写 n？不——rain 直加 -ing）'],
  cheat=[('动词', [3])])

q(id='pre3', pre='The students ', post=' for the coming exam these days.',
  given='prepare', pos='动词', point='现在进行时', answer='are preparing', diff='中考',
  hint='these days 说的是这段时间正在进行的事——are + preparing（去 e 加 -ing）。',
  icpt='空格在主语 <b>The students</b> 后面充当<b>谓语</b>，these days 说的是这一阵子正在进行的事。想想：一段时间里正在进行的动作，谓语该是什么结构？',
  wrongs=[('prepare', '形式错', 'these days 强调这段时间正在进行，用进行时'),
          ('prepared', '形式错', 'these days 是现在的时间，不用过去时'),
          ('are prepare', '拼写错', '进行时里动词要加 -ing：are preparing')],
  clues=['these days → 现在进行时', 'The students 复数 → are + preparing'],
  cheat=[('动词', [3])])

q(id='pre4', pre='Look! The boys ', post=' kites in the field.',
  given='fly', pos='动词', point='现在进行时', answer='are flying', diff='基础',
  hint='Look! 提示动作正在发生；the boys 是复数 → are + playing。',
  icpt='空格在主语 <b>The boys</b> 后面充当<b>谓语</b>，句首的 Look! 把动作拉到了此刻。想想：正在发生、主语又是复数，谓语该是什么结构？',
  wrongs=[('fly', '形式错', 'Look! 提示动作正在发生，要用进行时'),
          ('is flying', '形式错', 'the boys 是复数，be 用 are'),
          ('are fly', '拼写错', '进行时里动词要加 -ing：are flying')],
  clues=['Look! → 现在进行时', 'The boys 复数 → are + flying'],
  cheat=[('动词', [3])])

# ============ 一般现在时 ×3 ============
q(id='sim1', pre='—What ', post=' your mother do?—She is a nurse.',
  given='do', pos='动词', point='一般现在时', answer='does', diff='中考',
  hint='问职业是现在的常规——一般现在时；your mother 是三单，助动词用 does。',
  icpt='空格在主语 <b>your mother</b> 前面充当疑问句的<b>助动词</b>——问的是职业这个常规情况。想想：三单主语的一般现在时疑问句，助动词用哪个？',
  wrongs=[('do', '形式错', 'your mother 是第三人称单数，助动词用 does'),
          ('did', '形式错', '问的是现在的职业，不用过去时'),
          ('is', '形式错', '后面动词 do 用原形，疑问要借助动词 does')],
  clues=['一般现在时疑问句 + 三单主语 → does', 'does your mother do'],
  cheat=[('动词', [2, 3])],
  partPre=('pred', '疑问句'), blankLabel='助动词位置', postC='pred', postLabel='主语 + 实义动词')

q(id='sim2', pre='My parents ', post=' a walk after supper every day.',
  given='take', pos='动词', point='一般现在时', answer='take', diff='基础',
  hint='every day 是平日的习惯——一般现在时；parents 是复数，动词用原形。',
  icpt='空格在主语 <b>My parents</b> 后面充当<b>谓语</b>，every day 说的是每日的常规。想想：习惯性的动作、主语又是复数，动词要变形吗？',
  wrongs=[('takes', '形式错', 'parents 是复数主语，动词用原形 take'),
          ('took', '形式错', 'every day 是现在的习惯，不用过去时'),
          ('taking', '形式错', '这里没有 be 动词搭伴，不能用 -ing 形式')],
  clues=['every day → 一般现在时', 'parents 复数 → take 原形'],
  cheat=[('动词', [3])])

q(id='sim3', pre='There ', post=' a lot of people in the park on weekends.',
  given='be', pos='动词', point='一般现在时', answer='are', diff='中考',
  hint='on weekends 说的是每逢周末的常态；people 是集合复数 → are。',
  icpt='空格是 <b>There be</b> 句型的谓语位置，真正的主语是后面的 <b>a lot of people</b>——人不止一个。想想：There be 里的 be 跟着谁变？',
  wrongs=[('is', '形式错', '真正主语 people 是复数，be 用 are'),
          ('was', '形式错', 'on weekends 是现在的常态，不用过去时'),
          ('be', '形式错', '陈述句里 be 要跟着主语变成 are')],
  clues=['on weekends → 一般现在时', 'people 复数 → There are'],
  cheat=[('动词', [3])],
  partPre=('pred', 'There be 句型'), blankLabel='谓语位置', postC='subj', postLabel='真正主语 + 地点时间')

# ============ 过去进行时 ×3 ============
q(id='pa1', pre='—What were you doing when the fire started?—I ', post=' TV in the living room.',
  given='watch', pos='动词', point='过去进行时', answer='was watching', diff='中考',
  hint='问句用过去进行时提问那一刻正在做的事——回答同一结构：was + watching。',
  icpt='空格在主语 <b>I</b> 后面充当<b>谓语</b>，问句问的是火起那一刻正在做的事。想想：回答过去某刻正在进行的动作，沿用什么结构？',
  wrongs=[('watched', '形式错', '问的是那一刻"正在"看电视，用过去进行时'),
          ('am watching', '形式错', '时间在过去（when the fire started），不用现在进行时'),
          ('was watch', '拼写错', '过去进行时里动词加 -ing：was watching')],
  clues=['问句过去进行时 → 回答同结构', 'I → was + watching'],
  cheat=[('动词', [5])],
  parts=[('—What were you doing when the fire started?—I', 'pred', '问句 + 答句主语'),
         {'blank': True, 'label': '谓语位置'},
         ('TV in the living room.', 'obj', '宾语 + 地点')])

q(id='pa2', pre='At eight yesterday evening, some boys ', post=' games on the playground.',
  given='play', pos='动词', point='过去进行时', answer='were playing', diff='中考',
  hint='at eight yesterday evening 是过去的时刻——那一刻男孩们正在打球。',
  icpt='空格在主语 <b>some boys</b> 后面充当<b>谓语</b>，at eight yesterday evening 点出过去的时刻。想想：过去某刻正在进行的动作，主语又是复数，谓语该是什么结构？',
  wrongs=[('played', '形式错', 'at eight yesterday evening 点的是那一刻正在进行的动作'),
          ('are playing', '形式错', '时间在昨天晚上，不用现在进行时'),
          ('were play', '拼写错', '过去进行时里动词加 -ing：were playing')],
  clues=['at eight yesterday evening（过去时刻）→ 过去进行时', 'some boys 复数 → were + playing'],
  cheat=[('动词', [5])],
  partPre=('subj', '时间状语 + 主语'), blankLabel='谓语位置', postC='obj', postLabel='宾语 + 地点')

q(id='pa3', pre='She ', post=' her room when her mother came back home.',
  given='clean', pos='动词', point='过去进行时', answer='was cleaning', diff='基础',
  hint='when her mother came back——妈妈回来那一刻，她正在打扫。',
  icpt='空格在主语 <b>She</b> 后面充当<b>谓语</b>，when 从句点出"妈妈回来"那一刻。想想：过去某刻正在进行的动作，谓语该是什么结构？',
  wrongs=[('cleaned', '形式错', 'when 从句点的是那一刻正在进行的动作，用过去进行时'),
          ('is cleaning', '形式错', 'came back 是过去的事，不用现在进行时'),
          ('was clean', '拼写错', '过去进行时里动词加 -ing：was cleaning')],
  clues=['when her mother came back（过去时点）→ 过去进行时', 'She 三单 → was + cleaning'],
  cheat=[('动词', [5])])

# ============ 不定式作宾语 ×3 ============
q(id='inf1', pre='The little girl hopes ', post=' her mother with the housework.',
  given='help', pos='动词', point='不定式作宾语', answer='to help', diff='基础',
  hint='hope 后面接带 to 的不定式作宾语——"希望帮妈妈"做家务。',
  icpt='空格跟在 <b>hopes</b> 后面——hopes 已是谓语，空格是它盼着的另一件事，作<b>宾语</b>。想想：hope 后面安排动作时，常用什么形式？',
  wrongs=[('help', '形式错', 'hope 后面接带 to 的不定式：hope to do'),
          ('helping', '形式错', 'hope 后面不接 doing，接 to do'),
          ('helped', '形式错', '盼的是还没做的事，不用过去式')],
  clues=['hope → hope to do（不定式作宾语）', 'hopes to help her mother'],
  cheat=[('非谓语', [3])],
  partPre=('subj', '主语 + 谓语'), blankLabel='宾语位置', postC='obj', postLabel='不定式的宾语 + 补语')

q(id='inf2', pre='The tourists decided ', post=' the Great Wall the next morning.',
  given='visit', pos='动词', point='不定式作宾语', answer='to visit', diff='中考',
  hint='decide 后面接带 to 的不定式作宾语——"决定去参观"长城。',
  icpt='空格跟在 <b>decided</b> 后面——decided 已是谓语，空格是它安排的另一个动作，作<b>宾语</b>。想想：decide 这类动词后面安排动作时，常用什么形式？',
  wrongs=[('visit', '形式错', 'decide 后面接带 to 的不定式：decide to do'),
          ('visiting', '形式错', 'decide 后面不接 doing，接 to do'),
          ('visited', '形式错', '不定式不作过去式')],
  clues=['decide → decide to do（不定式作宾语）', 'decided to visit the Great Wall'],
  cheat=[('非谓语', [3])])

q(id='inf3', pre='Mr Li asked us ', post=' the classroom after school.',
  given='clean', pos='动词', point='不定式作宾语', answer='to clean', diff='基础',
  hint='ask sb to do sth——"叫我们放学后打扫"教室，空格站不定式。',
  icpt='空格前面是 <b>asked us</b>——"叫某人做某事"的结构里，空格是那个被安排的动作。想想：ask sb 后面安排动作，用什么形式开头？',
  wrongs=[('clean', '形式错', 'ask sb to do sth：要加 to'),
          ('cleaning', '形式错', 'ask sb 后面不接 doing，接 to do'),
          ('cleaned', '形式错', 'ask sb to do 表安排，不用过去式')],
  clues=['ask sb to do sth → to clean', 'asked us to clean the classroom'],
  cheat=[('非谓语', [3])],
  partPre=('pred', '谓语 + 宾语'), blankLabel='宾补位置')

# ============ 形容词变副词 ×3 ============
q(id='adv1', pre='He was hurt ', post=' in the football match yesterday.',
  given='bad', pos='形容词', point='形容词变副词', answer='badly', diff='中考',
  hint='空格修饰 hurt（伤得怎么样）——bad 加 -ly 变副词。',
  icpt='空格说明 <b>hurt</b> 伤得怎么样——修饰的是动作，充当<b>状语</b>。想想：修饰动作该是形容词还是别的词性的词？',
  wrongs=[('bad', '形式错', '修饰动词 hurt 要用副词：bad → badly'),
          ('worse', '形式错', '这里没有比较对象，不用比较级'),
          ('badlly', '拼写错', 'bad 直接加 -ly：badly')],
  clues=['修饰动作 hurt → 副词', 'bad → badly（直加 -ly）'],
  cheat=[('副词', [0])],
  partPre=('pred', '主语 + 谓语'), blankLabel='状语位置', postC='adv', postLabel='地点 + 时间')

q(id='adv2', pre='The moon is shining ', post=' in the sky tonight.',
  given='bright', pos='形容词', point='形容词变副词', answer='brightly', diff='中考',
  hint='空格修饰动作 shining（照得怎么样）——bright 加 -ly 变副词。',
  icpt='空格跟在谓语动词 <b>is shining</b> 后面，说明月亮照的样子——修饰的是动作。想想：修饰动作该是形容词还是别的词性的词？',
  wrongs=[('bright', '形式错', '修饰动作 shining 要用副词：bright → brightly'),
          ('brighter', '形式错', '这里没有比较对象，不用比较级'),
          ('brightness', '形式错', '-ness 变出的是名词，这里要修饰动作')],
  clues=['修饰动作 shining → 副词', 'bright → brightly（直加 -ly）'],
  cheat=[('副词', [0])],
  partPre=('subj', '主语 + 谓语'), blankLabel='状语位置', postC='adv', postLabel='地点 + 时间')


q(id='adv3', pre='The lights went out ', post=', and the room became dark.',
  given='sudden', pos='形容词', point='形容词变副词', answer='suddenly', diff='中考',
  hint='空格说明灯"突然"灭掉——修饰动作，sudden 加 -ly 变副词。',
  icpt='空格跟在谓语 <b>went out</b> 后面，说明灭灯这个动作发生的方式。想想：修饰动作该是形容词还是别的词性的词？',
  wrongs=[('sudden', '形式错', '修饰动作 went out 要用副词：sudden → suddenly'),
          ('suddenlly', '拼写错', 'sudden 直接加 -ly：suddenly'),
          ('suddenness', '形式错', '-ness 变出的是名词，这里要修饰动作')],
  clues=['修饰动作 went out → 副词', 'sudden → suddenly（直加 -ly）'],
  cheat=[('副词', [0])],
  partPre=('subj', '主语 + 谓语'), blankLabel='状语位置', postC='pred', postLabel='并列分句')


# ============ 比较级 ×2 ============
q(id='cmp1', pre='Maths is ', post=' than physics for me.',
  given='easy', pos='形容词', point='比较级', answer='easier', diff='基础',
  hint='than 点出比较对象——easy 变 y 为 i 加 -er。',
  icpt='空格站在 <b>is</b> 后面作<b>表语</b>，后面跟着 than physics——比较的标志词。想想：than 前面的形容词该用什么形式？easy 怎么变？',
  wrongs=[('easy', '形式错', 'than 点出比较，用比较级 easier'),
          ('more easy', '拼写错', 'easy 的比较级是变 y 为 i 加 -er：easier'),
          ('easiest', '形式错', 'than 是两两比较，不用最高级')],
  clues=['than → 比较级', 'easy → easier（y → i 加 -er）'],
  cheat=[('形容词', [2])],
  partPre=('subj', '主语 + 系动词'), blankLabel='表语位置')

q(id='cmp2', pre='My father is much ', post=' on Mondays than on other days.',
  given='busy', pos='形容词', point='比较级', answer='busier', diff='中考',
  hint='than 点出比较对象，much 加强语气——busy 变 y 为 i 加 -er。',
  icpt='空格站在 <b>is</b> 后面作<b>表语</b>，than on other days 点出比较对象，much 加强比较。想想：busy 的比较级怎么拼？',
  wrongs=[('busy', '形式错', 'than 点出比较，用比较级 busier'),
          ('busyer', '拼写错', 'busy 变 y 为 i 再加 -er：busier'),
          ('busiest', '形式错', 'than 是两两比较，不用最高级')],
  clues=['than + much 加强 → 比较级', 'busy → busier（y → i 加 -er）'],
  cheat=[('形容词', [2, 3])],
  partPre=('subj', '主语 + 系动词'), blankLabel='表语位置')

# ============ 最高级 ×2 ============
q(id='sup1', pre='The ', post=' box of the three is mine.',
  given='heavy', pos='形容词', point='最高级', answer='heaviest', diff='中考',
  hint='the + 空格、of the three 圈出三个箱子的范围——用最高级 heaviest。',
  icpt='空格前面是 <b>the</b>、后面 of the three 圈出了三个的比较范围。想想："the + …"加范围，heavy 该用什么形式？',
  wrongs=[('heavy', '形式错', 'the + of the three 范围，用最高级 heaviest'),
          ('heavier', '形式错', 'of the three 是三者范围，用最高级不用比较级'),
          ('most heavy', '拼写错', 'heavy 的最高级是变 y 为 i 加 -est：heaviest')],
  clues=['the + of the three 范围 → 最高级', 'heavy → heaviest（y → i 加 -est）'],
  cheat=[('形容词', [4])],
  partPre=('attrib', '定语'), blankLabel='定语位置', postC='subj', postLabel='主语中心词')

q(id='sup2', pre='Which is the ', post=' season to visit Tianjin?',
  given='good', pos='形容词', point='最高级', answer='best', diff='中考',
  hint='the 后面挑"最好的"季节——good 的最高级是不规则的 best。',
  icpt='空格前面是 <b>the</b>——在四季里挑"最合适"的一个，空格站最高级表语。想想：good 的最高级是什么？',
  wrongs=[('good', '形式错', 'the + 挑"最好的"，用最高级 best'),
          ('better', '形式错', '问句在四季里挑一个，用最高级不用比较级'),
          ('goodest', '拼写错', 'good 的最高级是不规则的 best')],
  clues=['the + 序数范围 → 最高级', 'good → best（不规则）'],
  cheat=[('形容词', [4])],
  partPre=('pred', '疑问句 + 系动词'), blankLabel='表语位置')

# ============ 基数词变序数词 ×1 ============
q(id='num1', pre='It\'s Lucy\'s ', post=' birthday next Friday. She will be five years old.',
  given='five', pos='数词', point='基数词变序数词', answer='fifth', diff='中考',
  hint='"第五个生日"——five 变序数词是不规则的 fifth（ve 变 f 加 th）。',
  icpt='空格紧贴在名词 <b>birthday</b> 前面，说明"第几个生日"，充当<b>定语</b>。想想：表示"第五"这种顺序，five 怎么变？',
  wrongs=[('five', '形式错', '"第五个生日"表顺序，用序数词 fifth'),
          ('fiveth', '拼写错', 'five 变序数词是 ve 变 f 加 th：fifth'),
          ('fifths', '形式错', '序数词不加 s')],
  clues=['"第五个生日" → 序数词', 'five → fifth（ve → f 加 th，不规则）'],
  cheat=[('数词', [0, 2])],
  partPre=('pred', '主系表 + 定语'), blankLabel='定语位置', postC='obj', postLabel='宾语中心词')

# ============ the + 序数词表"第几" ×1 ============
q(id='ord1', pre='The ', post=' lesson is the hardest one in this book.',
  given='twelve', pos='数词', point='the + 序数词表"第几"', answer='twelfth', diff='中考',
  hint='the 后面表"第十二课"——twelve 变序数词是不规则拼法（ve 变 f 加 fth）。',
  icpt='空格前面是 <b>The</b>——"the + 序数词"表示"第几"，空格紧贴在名词 lesson 前面作<b>定语</b>。想想：the 后面表顺序的词形，twelve 怎么变？',
  wrongs=[('twelve', '形式错', 'the 后面表"第十二个"，用序数词 twelfth'),
          ('twelveth', '拼写错', 'twelve 变 twelfth：ve 变 f 加 fth（不规则拼写）'),
          ('twelves', '形式错', '序数词不加 s')],
  clues=['the + 序数词 = 第几', 'twelve → twelfth（ve → f 加 fth）'],
  cheat=[('数词', [0, 2])],
  partPre=('subj', '主语'), blankLabel='定语位置', postC='pred', postLabel='谓语 + 比较说明')

# ============ 三单 ×1 ============
q(id='tri1', pre='Tom often ', post=' football matches with his father at weekends.',
  given='watch', pos='动词', point='三单（主谓一致）', answer='watches', diff='基础',
  hint='Tom 是第三人称单数、at weekends 是习惯——watch 加 -es。',
  icpt='空格在主语 <b>Tom</b> 后面充当<b>谓语</b>——at weekends 说的是每逢周末的习惯，主语是"他"。想想：第三人称单数做主语、一般现在时，watch 怎么变？',
  wrongs=[('watch', '形式错', 'Tom 是第三人称单数，一般现在时动词加 -es'),
          ('watchs', '拼写错', 'watch 以 ch 结尾，加 -es：watches'),
          ('watched', '形式错', 'at weekends 是现在的习惯，不用过去时')],
  clues=['Tom 三单 + 一般现在时 → 动词加 -es', 'watch → watches（ch 结尾加 -es）'],
  cheat=[('动词', [2, 3])])

# ============ 一般过去时 ×1 ============
q(id='pt1', pre='My father ', post=' me a new schoolbag last Sunday.',
  given='buy', pos='动词', point='一般过去时', answer='bought', diff='基础',
  hint='last Sunday 是过去的 时间——buy 的过去式是不规则的 bought。',
  icpt='空格在主语 <b>My father</b> 后面充当<b>谓语</b>，last Sunday 把动作放在了过去。想想：buy 的过去式怎么拼？',
  wrongs=[('buyed', '拼写错', 'buy 的过去式是不规则的 bought'),
          ('buys', '形式错', 'last Sunday 是过去时间，不用三单'),
          ('brought', '拼写错', 'buy 的过去式是 bought；brought 是 bring 的过去式')],
  clues=['last Sunday → 一般过去时', 'buy → bought（不规则过去式）'],
  cheat=[('动词', [3])])

# ============ 所有格 ×1 ============
q(id='pos1', pre='The ', post=' office is on the second floor.',
  given='teacher', pos='名词', point="所有格 · 's/of", answer="teacher's", diff='基础',
  hint="「老师的办公室」——指人的所属，teacher 加 's。",
  icpt='空格紧贴在名词 <b>office</b> 前面，说明这间办公室属于谁。想想："某某的"这种所属关系，名词该怎么变？',
  wrongs=[('teacher', '形式错', "修饰 office 表示所属，teacher 要加 's"),
          ('teachers', '形式错', "这里不是复数问题，是所属关系：teacher 加 's"),
          ("teachers'", '拼写错', "句中说的是一位老师（单数），所有格直接加 's：teacher's")],
  clues=['名词前面的所属 → 名词加所有格符号', "teacher → teacher's"],
  cheat=[('名词', [8])],
  partPre=('attrib', '定语'), blankLabel='定语位置', postC='subj', postLabel='主语中心词')

# ============ 代词 3 叶各 ×1 ============
q(id='pr21', pre='Linda and ', post=' mother often go shopping on Sundays.',
  given='she', pos='代词', point='形容词性物主', answer='her', diff='基础',
  hint='空格在名词 mother 前面——"她的"妈妈，she → her。',
  icpt='空格紧贴在名词 <b>mother</b> 前面，说明这位妈妈属于谁。想想：名词前面表示"她的"，she 该变成哪个词？',
  wrongs=[('her', '形式错', 'her 正是答案——想想 she 怎么变出它')][:1] and [
      ('hers', '形式错', 'hers 是名词性物主代词，后面不接名词'),
      ('she', '形式错', 'she 是主格，不能作定语；表示"她的"要变成 her')],
  clues=['名词 mother 前面 → 形容词性物主', 'she → her'],
  cheat=[('代词', [2])],
  partPre=('subj', '并列主语'), blankLabel='定语位置')

q(id='pr41', pre='We should learn to look after ', post=' when our parents are away.',
  given='we', pos='代词', point='反身代词', answer='ourselves', diff='中考',
  hint='照顾的对象就是主语 we 自己——用反身代词 ourselves。',
  icpt='空格跟在短语动词 <b>look after</b> 后面作<b>宾语</b>——照顾的对象和主语 we 是同一批人。想想：主语和宾语是同一人（批人）时，代词用什么形式？',
  wrongs=[('us', '形式错', '主语和对象是同一批人，用反身代词 ourselves'),
          ('our', '形式错', 'our 是形容词性物主代词，后面要接名词；这里空格本身是宾语'),
          ('ourselves', '形式错', 'ourselves 正是答案——想想 we 怎么变出它')][:2] and [
      ('us', '形式错', '主语和对象是同一批人，用反身代词 ourselves'),
      ('our', '形式错', 'our 是形容词性物主代词，后面要接名词；这里空格本身是宾语'),
      ('ours', '形式错', 'ours 是名词性物主代词，不作介词宾语指"我们自己"')],
  clues=['主语与宾语同一批人 → 反身代词', 'we → ourselves'],
  cheat=[('代词', [4])],
  partPre=('subj', '主语 + 谓语'), blankLabel='介词宾语位置', postC='adv', postLabel='时间状语从句')

q(id='pr11', pre='These photos are beautiful. Could you show ', post=' to me?',
  given='they', pos='代词', point='主格 / 宾格', answer='them', diff='基础',
  hint='show 是动词——动词后面的人称代词要用宾格：they → them。',
  icpt='空格跟在动词 <b>show</b> 后面，是"给看"的对象，充当<b>宾语</b>。想想：动词后面的人称代词用什么格？',
  wrongs=[('they', '形式错', 'show 后面作宾语，they 要变宾格 them'),
          ('their', '形式错', 'their 是形容词性物主代词，后面要接名词'),
          ('theirs', '形式错', 'theirs 是名词性物主代词，不作动词宾语')],
  clues=['动词 show 后 → 宾格', 'they → them'],
  cheat=[('代词', [0, 1])])

# ============ 情态动词后接原形 ×1 ============
q(id='mod1', pre='You must ', post=' eye exercises every day to protect your eyes.',
  given='do', pos='动词', point='情态动词后接原形', answer='do', diff='中考',
  hint='must 是情态动词——它后面永远站动词原形：do 不变形。',
  icpt='空格前面是 <b>must</b>，空格在它后面充当谓语的核心，后面还带着宾语 eye exercises。想想：能站在情态动词后面的，是什么形式的动词？',
  wrongs=[('does', '形式错', 'must 后面接动词原形，不加 -es'),
          ('doing', '形式错', 'must 后面接动词原形，不加 -ing'),
          ('to do', '形式错', 'must 后面直接接原形，不加 to')],
  clues=['must 是情态动词 → 后接原形', 'do 保持原形'],
  cheat=[('动词', [0])])

# ============ 非谓语 3 叶各 ×1 ============
q(id='ger1', pre='My cousin practises ', post=' in the river every summer.',
  given='swim', pos='动词', point='动名词作宾语', answer='swimming', diff='中考',
  hint='practise 后面固定接 doing——swim 双写 m 加 -ing。',
  icpt='空格跟在 <b>practises</b> 后面——practises 已是谓语，空格是它操练的对象，作<b>宾语</b>。想想：practise 后面安排动作时，用什么形式？',
  wrongs=[('swim', '形式错', 'practise 后面接 doing：practise doing sth'),
          ('to swim', '形式错', 'practise 后面不接 to do，接 doing'),
          ('swiming', '拼写错', 'swim 重读闭音节，双写 m 加 -ing：swimming')],
  clues=['practise + doing', 'swim → swimming（双写 m 加 -ing）'],
  cheat=[('非谓语', [0])],
  partPre=('subj', '主语 + 谓语'), blankLabel='宾语位置', postC='adv', postLabel='时间状语')

q(id='pur1', pre='She does morning exercises every day ', post=' healthy.',
  given='keep', pos='动词', point='表目的 to do', answer='to keep', diff='中考',
  hint='锻炼是手段、保持健康是目的——表目的用带 to 的不定式。',
  icpt='空格跟在 <b>does morning exercises</b> 后面，说明锻炼是为了什么，是<b>目的状语</b>。想想：表示"为了做某事"，动词前该加什么？',
  wrongs=[('keep', '形式错', '表目的用带 to 的不定式：to keep'),
          ('keeping', '形式错', '表目的不用 doing，用 to do'),
          ('to keeping', '拼写错', 'to 后面接动词原形：to keep')],
  clues=['表目的 → to do', 'does morning exercises to keep healthy'],
  cheat=[('非谓语', [1])],
  partPre=('pred', '主谓'), blankLabel='目的状语位置')

q(id='i1', pre='The girl is good at ', post=' and dancing.',
  given='sing', pos='动词', point='介词后 doing', answer='singing', diff='中考',
  hint='at 是介词——介词后面接 doing，与 dancing 并列。',
  icpt='空格跟在介词 <b>at</b> 后面，是"擅长"的对象，作介词的<b>宾语</b>。想想：介词后面安排动作时，用什么形式？',
  wrongs=[('sing', '形式错', '介词 at 后面接 doing：singing'),
          ('to sing', '形式错', '介词后面不接 to do，接 doing'),
          ('sang', '形式错', '介词后面接 doing，不用过去式')],
  clues=['介词 at + doing', 'sing → singing（双写？不——sing 直加 -ing）'],
  cheat=[('非谓语', [2])],
  partPre=('pred', '主系表 + 介词'), blankLabel='介词宾语位置', postC='obj', postLabel='并列的动名词')

assert len(Q) == 50, len(Q)

if __name__ == '__main__':
    recs = build_records('b10', 1001, Q)
    check(recs)
    dump(recs, 'batch-10.json')
