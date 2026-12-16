#!/usr/bin/env python3
"""批 12（batch-12.json，10 票）：AI 补产收官 50 题——按终库缺口收口。
批内配比 15 基础 : 35 中考。variantGroup 从 1201 起。"""

import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import build_records, check, dump

Q = []


def q(**kw):
    Q.append(kw)


# ============ 过去分词 ×4 ============
q(id='pp1', pre='The next Olympic Games ', post=' in Paris in 2028.',
  given='hold', pos='动词', point='过去分词（被动 / 完成）', answer='will be held', diff='中考',
  hint='赛会是"被举办"的，2028 还没到来——will + be + held（情态后的将来被动）。',
  icpt='空格在主语 <b>The next Olympic Games</b> 后面充当<b>谓语</b>，in 2028 把赛会放在了将来。想想：主语是动作承受者、时间又是将来时，谓语该怎么搭？',
  wrongs=[('hold', '形式错', '赛会是被举办的，要 be + 过去分词'),
          ('will hold', '形式错', '赛会与 hold 是被动关系，要用被动语态'),
          ('was held', '形式错', 'in 2028 是将来时间')],
  clues=['赛会与 hold 是被动关系 → be + held', 'in 2028 → 将来 → will be held'],
  cheat=[('动词', [6, 4])])

q(id='pp2', pre='These books must ', post=' back to the library on time.',
  given='take', pos='动词', point='过去分词（被动 / 完成）', answer='be taken', diff='中考',
  hint='书是"被送还"的——must 后面 be + taken（take 的过去分词）。',
  icpt='空格跟在情态动词 <b>must</b> 后面充当谓语核心，主语 <b>These books</b> 是"被送还"的对象。想想：情态动词的被动语态，该怎么搭？',
  wrongs=[('take', '形式错', '书是被送还的，要 be + 过去分词'),
          ('taken', '拼写错', '漏了 be：must be + 过去分词'),
          ('be took', '拼写错', 'be 后面接过去分词：be taken')],
  clues=['must + be + taken（情态被动）', 'take → taken（不规则分词）'],
  cheat=[('动词', [6, 0])])

q(id='pp3', pre='This song ', post=' by young people, and it is popular now.',
  given='love', pos='动词', point='过去分词（被动 / 完成）', answer='is loved', diff='基础',
  hint='歌是"被喜爱"的，后面 it is popular now 说的是现在——is + loved。',
  icpt='空格在主语 <b>This song</b> 后面充当<b>谓语</b>，by young people 点出动作执行者。想想：主语是动作承受者时，谓语该是什么结构？',
  wrongs=[('loves', '形式错', '歌与 love 是被动关系（被人喜爱），要用被动语态'),
          ('is loving', '形式错', '这是被动关系，不用进行时'),
          ('loved', '拼写错', '漏了 be 动词：被动语态要 be + 过去分词')],
  clues=['歌是被喜爱的 → 被动 be + done', '一般现在时 → is + loved'],
  cheat=[('动词', [6])])

q(id='pp4', pre="I ", post=" my keys, so I can't open the door now.",
  given='lose', pos='动词', point='过去分词（被动 / 完成）', answer='have lost', diff='中考',
  hint='"现在开不了门"是丢钥匙造成的结果——have + lost（完成时）。',
  icpt='空格在主语 <b>I</b> 后面充当<b>谓语</b>，后面"现在开不了门"正是丢失带来的结果。想想：过去的动作影响到现在，谓语该是什么结构？',
  wrongs=[('lost', '拼写错', '漏了 have：完成时要 have + 过去分词'),
          ('lose', '形式错', '丢钥匙的事已经发生，用完成时'),
          ('am losing', '形式错', '强调的是丢失的结果，不是正在丢')],
  clues=['过去动作 + 现在结果 → have + 过去分词', 'lose → lost'],
  cheat=[('动词', [6])])

# ============ 一般将来时 ×5 ============
q(id='fut1', pre="Be careful! The ice ", post=" soon — it's too warm today.",
  given='melt', pos='动词', point='一般将来时', answer='is going to melt', diff='中考',
  hint='天太暖是迹象——眼看要化，用 be going to。',
  icpt='空格在主语 <b>The ice</b> 后面充当<b>谓语</b>，"太暖了"是判断的依据。想想：有迹象表明马上要发生的事，常用什么结构来说？',
  wrongs=[('melts', '形式错', '眼看就要发生，用 be going to'),
          ('is going to melting', '拼写错', 'going to 后面接动词原形：going to melt'),
          ('will melting', '拼写错', 'will 后面接动词原形：will melt')],
  clues=['有迹象（太暖）→ be going to do', 'The ice 三单 → is going to melt'],
  cheat=[('动词', [4])],
  partPre=('pred', '祈使 + 主语'), blankLabel='谓语位置', postC='adv', postLabel='原因说明')

q(id='fut2', pre='Our class ', post=' a short play at the English party next Friday.',
  given='put', pos='动词', point='一般将来时', answer='will put', diff='中考',
  hint='next Friday 是将来时间——will + 动词原形（put on 上演）。',
  icpt='空格在主语 <b>Our class</b> 后面充当<b>谓语</b>，next Friday 把演出放在了将来。想想：表示"到时候会上演"，动词前常加什么？',
  wrongs=[('put', '形式错', 'next Friday 是将来时间，要用一般将来时'),
          ('putted', '拼写错', 'put 的过去式和过去分词都是 put；这里是将来时 will put'),
          ('will putting', '拼写错', 'will 后面接动词原形：will put')],
  clues=['next Friday → 一般将来时', 'will + put 原形 → will put'],
  cheat=[('动词', [4])])

q(id='fut3', pre="It's so cold outside. I'm sure it ", post=' tonight.',
  given='snow', pos='动词', point='一般将来时', answer='will snow', diff='中考',
  hint='天这么冷——说话人推测今晚要下雪，will + 动词原形。',
  icpt='空格在主语 <b>it</b> 后面充当<b>谓语</b>，I\'m sure 后面是对将来的推测。想想：表示"到时候会发生"，动词前常加什么？',
  wrongs=[('snows', '形式错', '推测的是今晚的事，要用一般将来时'),
          ('snowed', '形式错', '说的是今晚的推测，不用过去式'),
          ('will snows', '拼写错', 'will 后面接动词原形：will snow')],
  clues=['推测将来 → will do', 'will + snow 原形 → will snow'],
  cheat=[('动词', [4])])

q(id='fut4', pre="—Mum, I'm hungry.—Dinner ", post=' ready in ten minutes.',
  given='be', pos='动词', point='一般将来时', answer='will be', diff='基础',
  hint='in ten minutes 是"十分钟后"——will be ready。',
  icpt='空格是本句的<b>谓语</b>位置，in ten minutes 把"饭好"放在了将来。想想：表示"到时候会好"，be 前常加什么？',
  wrongs=[('is', '形式错', 'in ten minutes 是将来时间，要用一般将来时'),
          ('will is', '拼写错', 'will 后面接原形 be：will be'),
          ('was', '形式错', 'in ten minutes 是将来时间')],
  clues=['in ten minutes → 一般将来时', 'will + be 原形 → will be'],
  cheat=[('动词', [4])],
  partPre=('pred', '对话 + 主语'), blankLabel='谓语位置', postC='obj', postLabel='表语 + 时间')

q(id='fut5', pre='I ', post=' my uncle in Guangzhou during the summer holiday.',
  given='visit', pos='动词', point='一般将来时', answer='am going to visit', diff='中考',
  hint='假期计划——事先打算好的事，用 be going to。',
  icpt='空格在主语 <b>I</b> 后面充当<b>谓语</b>，summer holiday 说的是假期的打算。想想：打算好要做的事，常用什么结构？',
  wrongs=[('visit', '形式错', '假期还没开始，要用将来时'),
          ('visited', '形式错', '说的是将来的计划，不用过去式'),
          ('am going to visiting', '拼写错', 'going to 后面接动词原形：going to visit')],
  clues=['假期计划 → be going to do', 'I → am going to visit'],
  cheat=[('动词', [4])])

# ============ 派生 ×3 ============
q(id='der1', pre='Zhang Guimei is a great ', post='. She helps many girls go to school.',
  given='teach', pos='动词', point='派生（名词↔动词↔形容词）', answer='teacher', diff='中考',
  hint='指"教书的人"——teach 加 -er 变名词 teacher。',
  icpt='空格跟在 <b>a great</b> 后面，后面还说她帮助学生上学——空格指"教书的人"。想想：动词 teach 变成指"人"的名词，该怎么变？',
  wrongs=[('teach', '形式错', 'a great 后面要站名词中心词，teach 要变成名词'),
          ('teaching', '形式错', '指"教书的人"用 -er，不用 -ing'),
          ('taught', '形式错', '过去式不能指"人"')],
  clues=['指"教书的人" → teach + er', 'teach → teacher（加 -er）'],
  cheat=[('词性转换', [1])],
  partPre=('pred', '主系表'), blankLabel='表语中心词', postC='pred', postLabel='补充说明')

q(id='der2', pre='Reading in the sun is ', post=' to your eyes.',
  given='harm', pos='名词', point='派生（名词↔动词↔形容词）', answer='harmful', diff='中考',
  hint='空格在 is 后面作表语，后面 to your eyes——"有害的"，harm 加 -ful 变形容词。',
  icpt='空格跟在系动词 <b>is</b> 后面作<b>表语</b>，说明"对眼睛怎么样"。想想：名词 harm 变成说明性质的词，该怎么变？',
  wrongs=[('harm', '形式错', 'is 后面的表语要说明"什么样的"，harm 要变成形容词'),
          ('harmed', '形式错', '过去分词不作表语说明性质'),
          ('harmfully', '形式错', 'is 后面站形容词表语，不用副词')],
  clues=['is + 表语 + to → 形容词', 'harm → harmful（加 -ful）'],
  cheat=[('词性转换', [0])],
  partPre=('subj', '主语（动名词）+ 系动词'), blankLabel='表语位置')

q(id='der3', pre='His father is a taxi ', post='. He drives for ten hours a day.',
  given='drive', pos='动词', point='派生（名词↔动词↔形容词）', answer='driver', diff='基础',
  hint='指"开车的人"——drive 去 e 加 -er 变名词 driver。',
  icpt='空格跟在 <b>a taxi</b> 后面，后面还说他一天开十小时车——空格指"开车的人"。想想：动词 drive 变成指"人"的名词，该怎么变？',
  wrongs=[('drive', '形式错', 'a taxi 后面要站名词中心词，drive 要变成名词'),
          ('driving', '形式错', '指"开车的人"用 -er，不用 -ing'),
          ('drived', '拼写错', 'drive 去 e 加 -er：driver')],
  clues=['指"开车的人" → drive + r', 'drive → driver（去 e 加 -er）'],
  cheat=[('词性转换', [1])],
  partPre=('pred', '主系表'), blankLabel='表语中心词', postC='pred', postLabel='补充说明')

# ============ 单复数（不规则）×4 ============
q(id='irp1', pre='Those ', post=' over there are watching the boys train.',
  given='man', pos='名词', point='单复数（不规则）', answer='men', diff='基础',
  hint='Those 后面接复数——man 的复数是不规则的 men。',
  icpt='空格跟在 <b>Those</b> 后面——those 修饰复数名词，后面的 are 也说明不止一位。想想：man 的复数怎么拼？',
  wrongs=[('mans', '拼写错', 'man 的复数是不规则的：men'),
          ('mens', '拼写错', 'men 本身已是复数，不再加 s'),
          ('man', '形式错', 'those 与后面的 are 都要求复数')],
  clues=['those → 复数', 'man → men（不规则复数）'],
  cheat=[('名词', [4, 7])],
  partPre=('subj', '指示代词'), blankLabel='主语中心词', postC='pred', postLabel='谓语余部')

q(id='irp2', pre='The dentist says I should brush my ', post=' twice a day.',
  given='tooth', pos='名词', point='单复数（不规则）', answer='teeth', diff='中考',
  hint='每天要刷的是一整口牙——tooth 的复数是不规则的 teeth。',
  icpt='空格跟在 <b>my</b> 后面作 brush 的<b>宾语</b>中心词——每天要刷的是一整口牙。想想：tooth 的复数怎么拼？',
  wrongs=[('tooths', '拼写错', 'tooth 的复数是不规则的：teeth'),
          ('teeths', '拼写错', 'teeth 本身已是复数，不再加 s'),
          ('tooth', '形式错', '每天要刷的是一整口牙，用复数')],
  clues=['一整口牙 → 复数', 'tooth → teeth（不规则复数）'],
  cheat=[('名词', [7])],
  partPre=('pred', '主语 + 从句谓语'), blankLabel='宾语中心词', postC='adv', postLabel='频度状语')

q(id='irp3', pre='A cat ran into the room and drove all the ', post=' away.',
  given='mouse', pos='名词', point='单复数（不规则）', answer='mice', diff='基础',
  hint='all the 后面接复数——mouse 的复数是不规则的 mice。',
  icpt='空格跟在 <b>all the</b> 后面——all 修饰复数名词，"把老鼠都赶跑"不止一只。想想：mouse 的复数怎么拼？',
  wrongs=[('mouses', '拼写错', 'mouse 的复数是不规则的：mice'),
          ('mices', '拼写错', 'mice 本身已是复数，不再加 s'),
          ('mouse', '形式错', 'all the 后面接复数名词')],
  clues=['all the → 复数', 'mouse → mice（不规则复数）'],
  cheat=[('名词', [7])],
  partPre=('pred', '主谓'), blankLabel='宾语中心词', postC='adv', postLabel='补语')

q(id='irp4', pre='Every year, thousands of ', post=' come to Tianjin to find jobs.',
  given='woman', pos='名词', point='单复数（不规则）', answer='women', diff='中考',
  hint='thousands of 后面接复数——woman 的复数是不规则的 women。',
  icpt='空格跟在 <b>thousands of</b> 后面——of 后面要站复数名词，来津打工的不止一位。想想：woman 的复数怎么拼？',
  wrongs=[('womans', '拼写错', 'woman 的复数是不规则的：women'),
          ('womens', '拼写错', 'women 本身已是复数，不再加 s'),
          ('woman', '形式错', 'thousands of 后面接复数名词')],
  clues=['thousands of → 复数', 'woman → women（不规则复数）'],
  cheat=[('名词', [7])],
  partPre=('pred', '时间状语 + 主语'), blankLabel='主语中心词', postC='pred', postLabel='谓语余部')

# ============ 现在进行时 ×3 ============
q(id='pre1', pre='Look! The students ', post=' trees on the hill.',
  given='plant', pos='动词', point='现在进行时', answer='are planting', diff='基础',
  hint='Look! 提示动作正在发生；the students 是复数 → are + planting。',
  icpt='空格在主语 <b>The students</b> 后面充当<b>谓语</b>，句首的 Look! 把动作拉到了此刻。想想：正在发生、主语又是复数，谓语该是什么结构？',
  wrongs=[('plant', '形式错', 'Look! 提示动作正在发生，要用进行时'),
          ('plants', '形式错', 'Look! 提示动作正在进行，要 are + planting'),
          ('are plant', '拼写错', '进行时里动词要加 -ing：are planting')],
  clues=['Look! → 现在进行时', 'The students 复数 → are + planting'],
  cheat=[('动词', [3])])

q(id='pre2', pre='—Shh! Keep quiet. The baby ', post=' in the bedroom.',
  given='sleep', pos='动词', point='现在进行时', answer='is sleeping', diff='基础',
  hint='Keep quiet——宝宝此刻正在睡觉：is + sleeping（双写 p）。',
  icpt='空格在主语 <b>The baby</b> 后面充当<b>谓语</b>，"安静"正说明睡觉这件事此刻正在进行。想想：正在发生的动作，谓语该是什么结构？',
  wrongs=[('sleeps', '形式错', 'Keep quiet 说明宝宝正在睡，要用进行时'),
          ('slept', '形式错', '说的是此刻，不用过去时'),
          ('is sleep', '拼写错', '进行时里动词要加 -ing：is sleeping（双写 p）')],
  clues=['Keep quiet → 此刻正在睡 → 现在进行时', 'The baby 三单 → is + sleeping'],
  cheat=[('动词', [3])])

q(id='pre3', pre='These days more and more families ', post=' electric cars.',
  given='buy', pos='动词', point='现在进行时', answer='are buying', diff='中考',
  hint='these days 说的是这段时间正在发生的变化——are + buying。',
  icpt='空格在主语 <b>families</b> 后面充当<b>谓语</b>，these days 说的是这一阵子正在进行的事。想想：一段时间里正在进行的动作，谓语该是什么结构？',
  wrongs=[('buy', '形式错', 'these days 强调这段时间正在进行，用进行时'),
          ('bought', '形式错', 'these days 是现在的时间，不用过去式'),
          ('are buy', '拼写错', '进行时里动词要加 -ing：are buying')],
  clues=['these days → 现在进行时', 'families 复数 → are + buying'],
  cheat=[('动词', [3])])

# ============ 一般现在时 ×3 ============
q(id='sim1', pre='—Where ', post=' your uncle work?—In a bank near our home.',
  given='do', pos='动词', point='一般现在时', answer='does', diff='中考',
  hint='问的是现在的工作地点——一般现在时；your uncle 是三单，助动词用 does。',
  icpt='空格在主语 <b>your uncle</b> 前面充当疑问句的<b>助动词</b>——问的是工作地点这个常规情况。想想：三单主语的一般现在时疑问句，助动词用哪个？',
  wrongs=[('do', '形式错', 'your uncle 是第三人称单数，助动词用 does'),
          ('did', '形式错', '问的是现在的工作，不用过去时'),
          ('is', '形式错', '后面动词 work 用原形，疑问要借助动词 does')],
  clues=['一般现在时疑问句 + 三单主语 → does', 'does your uncle work'],
  cheat=[('动词', [2, 3])],
  partPre=('pred', '疑问句'), blankLabel='助动词位置', postC='pred', postLabel='主语 + 实义动词')

q(id='sim2', pre='The earth ', post=' around the sun, and the moon goes around the earth.',
  given='go', pos='动词', point='一般现在时', answer='goes', diff='中考',
  hint='自然规律永远如此——一般现在时；the earth 是三单，go 加 -es。',
  icpt='空格在主语 <b>The earth</b> 后面充当<b>谓语</b>——自然规律说的是永远成立的事实。想想：客观真理用什么时态？主语又是三单，动词怎么变？',
  wrongs=[('go', '形式错', 'the earth 是第三人称单数，一般现在时动词加 -es'),
          ('went', '形式错', '自然规律是恒常事实，不用过去时'),
          ('going', '形式错', '这里没有 be 动词搭伴，不能用 -ing 形式')],
  clues=['自然规律 → 一般现在时', 'the earth 三单 → goes'],
  cheat=[('动词', [2, 3])])

q(id='sim3', pre='Both of my parents ', post=' in the same hospital.',
  given='work', pos='动词', point='一般现在时', answer='work', diff='基础',
  hint='说的是现在的工作情况——一般现在时；parents 是复数，动词用原形。',
  icpt='空格在主语 <b>Both of my parents</b> 后面充当<b>谓语</b>——both 点明是两个人。想想：主语是复数时，一般现在时的动词要变形吗？',
  wrongs=[('works', '形式错', 'parents 是复数主语，动词用原形 work'),
          ('worked', '形式错', '说的是现在的工作情况，不用过去时'),
          ('working', '形式错', '这里没有 be 动词搭伴，不能用 -ing 形式')],
  clues=['一般现在时（现状）', 'parents 复数 → work 原形'],
  cheat=[('动词', [3])])

# ============ 过去进行时 ×3 ============
q(id='pa1', pre='While the teacher ', post=' on the blackboard, the students took notes.',
  given='write', pos='动词', point='过去进行时', answer='was writing', diff='中考',
  hint='while 说的是"板书进行的同时"——was + writing。',
  icpt='空格在 <b>While</b> 引导的从句里充当从句的<b>谓语</b>——while 说的是"板书进行的同时"。想想：主句动作发生时正在进行的另一件事，用什么时态？',
  wrongs=[('wrote', '形式错', 'while 强调"正在进行的过程中"，用过去进行时'),
          ('is writing', '形式错', 'took notes 是过去的事，不用现在进行时'),
          ('was write', '拼写错', '过去进行时里动词加 -ing：was writing')],
  clues=['while（正在进行的同时）→ 过去进行时', 'the teacher 三单 → was + writing'],
  cheat=[('动词', [5])],
  partPre=('subj', '从句主语'), blankLabel='从句谓语位置', postC='pred', postLabel='主句')

q(id='pa2', pre='We ', post=' dinner when the lights went out.',
  given='have', pos='动词', point='过去进行时', answer='were having', diff='中考',
  hint='灯灭那一刻，我们正在吃晚饭——were + having。',
  icpt='空格在主语 <b>We</b> 后面充当<b>谓语</b>，when the lights went out 点出"灯灭"那一刻。想想：过去某刻正在进行的动作，主语又是复数，谓语该是什么结构？',
  wrongs=[('had', '形式错', 'when 从句点的是那一刻正在进行的动作，用过去进行时'),
          ('are having', '形式错', 'went out 是过去的事，不用现在进行时'),
          ('were have', '拼写错', '过去进行时里动词加 -ing：were having')],
  clues=['when the lights went out（过去时点）→ 过去进行时', 'We 复数 → were + having'],
  cheat=[('动词', [5])])

q(id='pa3', pre='At that time, my brother ', post=' for the games in the north.',
  given='train', pos='动词', point='过去进行时', answer='was training', diff='中考',
  hint='at that time 是过去的时段——当时正在受训：was + training。',
  icpt='空格在主语 <b>my brother</b> 后面充当<b>谓语</b>，at that time 点出过去的那段时间。想想：过去某段时间里正在进行的动作，谓语该是什么结构？',
  wrongs=[('trained', '形式错', 'at that time 强调当时正在进行，用过去进行时'),
          ('is training', '形式错', '时间在过去，不用现在进行时'),
          ('was train', '拼写错', '过去进行时里动词加 -ing：was training')],
  clues=['at that time（过去时段）→ 过去进行时', 'my brother 三单 → was + training'],
  cheat=[('动词', [5])],
  partPre=('subj', '时间状语 + 主语'), blankLabel='谓语位置', postC='adv', postLabel='地点状语')

# ============ 不定式作宾语 ×2 ============
q(id='inf1', pre='The Greens are planning ', post=' to Sanya this winter.',
  given='travel', pos='动词', point='不定式作宾语', answer='to travel', diff='中考',
  hint='plan 后面接带 to 的不定式作宾语——"计划去"三亚。',
  icpt='空格跟在 <b>planning</b> 后面——plan 已是谓语核心，空格是它安排的另一件事，作<b>宾语</b>。想想：plan 后面安排动作时，常用什么形式？',
  wrongs=[('travel', '形式错', 'plan 后面接带 to 的不定式：plan to do'),
          ('traveling', '形式错', 'plan 后面不接 doing，接 to do'),
          ('traveled', '形式错', '计划的是还没做的事，不用过去式')],
  clues=['plan → plan to do（不定式作宾语）', 'planning to travel to Sanya'],
  cheat=[('非谓语', [3])],
  partPre=('subj', '主语 + 谓语'), blankLabel='宾语位置', postC='adv', postLabel='时间状语')

q(id='inf2', pre='We all refuse ', post=' rubbish into the river.',
  given='throw', pos='动词', point='不定式作宾语', answer='to throw', diff='中考',
  hint='refuse 后面接带 to 的不定式作宾语——"拒绝往河里扔"垃圾。',
  icpt='空格跟在 <b>refuse</b> 后面——refuse 已是谓语，空格是它拒绝的另一件事，作<b>宾语</b>。想想：refuse 后面安排动作时，常用什么形式？',
  wrongs=[('throw', '形式错', 'refuse 后面接带 to 的不定式：refuse to do'),
          ('throwing', '形式错', 'refuse 后面不接 doing，接 to do'),
          ('threw', '形式错', '说的是一贯的态度，不用过去式')],
  clues=['refuse → refuse to do（不定式作宾语）', 'refuse to throw rubbish'],
  cheat=[('非谓语', [3])],
  partPre=('subj', '主语 + 谓语'), blankLabel='宾语位置', postC='obj', postLabel='不定式的宾语')

# ============ 形容词变副词 ×3 ============
q(id='adv1', pre='He could ', post=' speak French when he was five.',
  given='easy', pos='形容词', point='形容词变副词', answer='easily', diff='中考',
  hint='空格修饰动词 speak（说得容易）——easy 变 y 为 i 加 -ly。',
  icpt='空格跟在情态动词 <b>could</b> 后、说明"说法语"这件事做得怎么样——修饰的是动作。想想：修饰动作该是形容词还是别的词性的词？',
  wrongs=[('easy', '形式错', '修饰动词 speak 要用副词：easy → easily'),
          ('easly', '拼写错', 'easy 变 y 为 i 再加 -ly：easily'),
          ('ease', '形式错', 'ease 是名词/动词，这里要修饰动作')],
  clues=['修饰动作 speak → 副词', 'easy → easily（y → i 加 -ly）'],
  cheat=[('副词', [0])],
  partPre=('pred', '情态谓语'), blankLabel='状语位置', postC='adv', postLabel='时间状语从句')

q(id='adv2', pre='The old man lives ', post=' in the countryside, but he never feels lonely.',
  given='happy', pos='形容词', point='形容词变副词', answer='happily', diff='基础',
  hint='空格修饰动词 lives（过得怎么样）——happy 变 y 为 i 加 -ly。',
  icpt='空格跟在谓语动词 <b>lives</b> 后面，说明生活过得怎么样——修饰的是动作。想想：修饰动作该是形容词还是别的词性的词？',
  wrongs=[('happy', '形式错', '修饰动词 lives 要用副词：happy → happily'),
          ('happiness', '形式错', '-ness 变出的是名词，这里要修饰动作'),
          ('happyly', '拼写错', 'happy 变 y 为 i 再加 -ly：happily')],
  clues=['修饰动词 lives → 副词', 'happy → happily（y → i 加 -ly）'],
  cheat=[('副词', [0])],
  partPre=('subj', '主语 + 谓语'), blankLabel='状语位置', postC='pred', postLabel='转折分句')

q(id='adv3', pre='The door opened ', post=', and everyone looked at it.',
  given='slow', pos='形容词', point='形容词变副词', answer='slowly', diff='中考',
  hint='空格说明门"慢慢地"打开——修饰动作，slow 加 -ly 变副词。',
  icpt='空格跟在谓语 <b>opened</b> 后面，说明开门这个动作的方式。想想：修饰动作该是形容词还是别的词性的词？',
  wrongs=[('slow', '形式错', '修饰动作 opened 要用副词：slow → slowly'),
          ('slower', '形式错', '这里没有比较对象，不用比较级'),
          ('slowness', '形式错', '-ness 变出的是名词，这里要修饰动作')],
  clues=['修饰动作 opened → 副词', 'slow → slowly（直加 -ly）'],
  cheat=[('副词', [0])],
  partPre=('subj', '主语 + 谓语'), blankLabel='状语位置', postC='pred', postLabel='并列分句')

# ============ 比较级 ×3 ============
q(id='cmp1', pre='Your handwriting is getting ', post=' and more beautiful.',
  given='good', pos='形容词', point='比较级', answer='better', diff='中考',
  hint='"越来越漂亮"——good 的比较级是不规则的 better。',
  icpt='空格站在 <b>getting</b> 后面作表语，后面的 and more beautiful 点出"越来越"的变化。想想：good 比较时变成什么词？',
  wrongs=[('good', '形式错', '"越来越"的变化用比较级 better'),
          ('gooder', '拼写错', 'good 的比较级是不规则的 better'),
          ('best', '形式错', '说的是变化趋势，不用最高级')],
  clues=['getting + 比较级（越来越）', 'good → better（不规则）'],
  cheat=[('形容词', [0, 2])],
  partPre=('subj', '主语 + 谓语'), blankLabel='表语位置', postC='obj', postLabel='并列表语')

q(id='cmp2', pre='It is ', post=' to get around by bike than by car in the city centre.',
  given='easy', pos='形容词', point='比较级', answer='easier', diff='中考',
  hint='than 点出比较对象——easy 变 y 为 i 加 -er。',
  icpt='空格站在 <b>is</b> 后面作<b>表语</b>，than by car 点出比较对象。想想：easy 的比较级怎么拼？',
  wrongs=[('easy', '形式错', 'than 点出比较，用比较级 easier'),
          ('more easy', '拼写错', 'easy 的比较级是变 y 为 i 加 -er：easier'),
          ('easiest', '形式错', 'than 是两两比较，不用最高级')],
  clues=['than → 比较级', 'easy → easier（y → i 加 -er）'],
  cheat=[('形容词', [2])],
  partPre=('pred', '主系表'), blankLabel='表语位置', postC='adv', postLabel='比较对象')

q(id='cmp3', pre='There are ', post=' students in our school than in theirs.',
  given='many', pos='形容词', point='比较级', answer='more', diff='中考',
  hint='than 点出比较对象——many 的比较级是不规则的 more。',
  icpt='空格修饰名词 <b>students</b>、说明数量的多少，后面 than 点出比较对象。想想：many 比较时变成什么词？',
  wrongs=[('many', '形式错', 'than 点出比较，用比较级 more'),
          ('much', '形式错', 'students 是可数名词复数，用 many 一支的 more'),
          ('most', '形式错', 'than 是两两比较，不用最高级')],
  clues=['than → 比较级', 'many → more（不规则）'],
  cheat=[('形容词', [2])],
  partPre=('pred', 'There be 句型'), blankLabel='定语位置', postC='subj', postLabel='主语中心词')

# ============ 最高级 ×2 ============
q(id='sup1', pre='Ningning is the ', post=' of the three children in his family.',
  given='young', pos='形容词', point='最高级', answer='youngest', diff='基础',
  hint='the + 空格、of the three 圈出范围——用最高级 youngest。',
  icpt='空格前面是 <b>the</b>、后面 of the three 圈出了三个孩子的比较范围。想想："the + …"加范围，young 该用什么形式？',
  wrongs=[('young', '形式错', 'the + of the three 范围，用最高级 youngest'),
          ('younger', '形式错', 'of the three 是三者范围，用最高级不用比较级'),
          ('most young', '拼写错', 'young 的最高级直接加 -est：youngest')],
  clues=['the + of the three 范围 → 最高级', 'young → youngest（直接加 -est）'],
  cheat=[('形容词', [4])],
  partPre=('pred', '主系表'), blankLabel='表语位置', postC='adv', postLabel='比较范围')

q(id='sup2', pre='The Great Wall is one of the ', post=' walls in the world.',
  given='famous', pos='形容词', point='最高级', answer='most famous', diff='中考',
  hint='one of the + 最高级 + 复数名词——多音节的 famous 用 most 构成最高级。',
  icpt='空格前面是 <b>one of the</b>、后面是复数 walls——"最……之一"的结构里空格站最高级。想想：famous 这样的多音节词，最高级怎么搭？',
  wrongs=[('famous', '形式错', 'one of the + 复数名词要用最高级：most famous'),
          ('famouser', '拼写错', 'famous 是多音节词，最高级用 most：most famous'),
          ('more famous', '形式错', 'one of the 结构里用最高级，不用比较级')],
  clues=['one of the + 复数名词 → 最高级', 'famous → most famous（多音节加 most）'],
  cheat=[('形容词', [4])],
  partPre=('pred', '主系表'), blankLabel='表语中心词', postC='obj', postLabel='of 短语')

# ============ 副词比较级 / 最高级 ×2 ============
q(id='acp1', pre='Of all the subjects, I like English ', post='.',
  given='well', pos='副词', point='副词比较级 / 最高级', answer='best', diff='中考',
  hint='of all 圈出全部科目的范围——well 的最高级是不规则的 best。',
  icpt='空格说明 <b>like</b> 喜欢的程度，of all 圈出了全部科目的比较范围。想想：修饰动作、又在 of all 范围里表"最"，well 该变成什么词？',
  wrongs=[('well', '形式错', 'of all 是比较范围，用最高级 best'),
          ('better', '形式错', 'of all 是全部范围，用最高级不用比较级'),
          ('goodest', '拼写错', 'well / good 的最高级是不规则的 best')],
  clues=['修饰动作 like → 副词', 'of all 范围 → 副词最高级', 'well → best（不规则）'],
  cheat=[('副词', [3])],
  partPre=('pred', '范围状语 + 主谓'), blankLabel='状语位置')

q(id='acp2', pre='Who runs ', post=', Tom or Jack?',
  given='fast', pos='形容词', point='副词比较级 / 最高级', answer='faster', diff='中考',
  hint='or 连出两人就是比较对象——fast 加 -er 变比较级。',
  icpt='空格说明 <b>runs</b> 跑得怎么样——修饰动作，or 连出的两人就是比较对象。想想：修饰动作、又两两相比，fast 该用什么形式？',
  wrongs=[('fast', '形式错', '两两比较用比较级 faster'),
          ('fastest', '形式错', 'or 连出两人是两两比较，不用最高级'),
          ('more fast', '拼写错', 'fast 的副词比较级直接加 -er：faster')],
  clues=['修饰动作 runs → 副词', 'Tom or Jack 两两比 → 副词比较级', 'fast → faster（直加 -er）'],
  cheat=[('副词', [2])],
  partPre=('pred', '疑问主谓'), blankLabel='状语位置', postC='obj', postLabel='比较对象')

# ============ 基数词变序数词 ×1 ============
q(id='num1', pre='Our team won ', post=' place in the running race.',
  given='one', pos='数词', point='基数词变序数词', answer='first', diff='基础',
  hint='"得了第一名"——one 变序数词是不规则的 first。',
  icpt='空格紧贴在名词 <b>place</b> 前面，说明"第几名"，充当<b>定语</b>。想想：表示"第一名"这种顺序，one 怎么变？',
  wrongs=[('one', '形式错', '"第一名"表顺序，用序数词 first'),
          ('oneth', '拼写错', 'one 的序数词是不规则的 first'),
          ('firstly', '拼写错', 'firstly 是副词"首先"，这里要序数词 first')],
  clues=['"第一名" → 序数词', 'one → first（不规则）'],
  cheat=[('数词', [0, 2])],
  partPre=('pred', '主谓'), blankLabel='定语位置', postC='obj', postLabel='宾语中心词')

# ============ the + 序数词表"第几" ×1 ============
q(id='ord1', pre='December is the ', post=' and last month of the year.',
  given='twelve', pos='数词', point='the + 序数词表"第几"', answer='twelfth', diff='中考',
  hint='the 后面表"第十二个月"——twelve 变序数词是不规则拼法（ve 变 f 加 fth）。',
  icpt='空格前面是 <b>the</b>——"the + 序数词"表示"第几"，空格紧贴在名词 month 前面作<b>定语</b>。想想：the 后面表顺序的词形，twelve 怎么变？',
  wrongs=[('twelve', '形式错', 'the 后面表"第十二个"，用序数词 twelfth'),
          ('twelveth', '拼写错', 'twelve 变 twelfth：ve 变 f 加 fth（不规则拼写）'),
          ('twelfths', '形式错', '序数词不加 s')],
  clues=['the + 序数词 = 第几', 'twelve → twelfth（ve → f 加 fth）'],
  cheat=[('数词', [0, 2])],
  partPre=('subj', '主语 + 系动词'), blankLabel='定语位置', postC='obj', postLabel='并列表语')

# ============ 三单 ×1 ============
q(id='tri1', pre='My sister ', post=' her homework before dinner every day.',
  given='finish', pos='动词', point='三单（主谓一致）', answer='finishes', diff='基础',
  hint='every day 是现在的习惯；my sister 是三单——finish 加 -es。',
  icpt='空格在主语 <b>My sister</b> 后面充当<b>谓语</b>——every day 说的是每日习惯，主语是"她"。想想：第三人称单数做主语、一般现在时，finish 怎么变？',
  wrongs=[('finish', '形式错', 'my sister 是第三人称单数，一般现在时动词加 -es'),
          ('finishs', '拼写错', 'finish 以 sh 结尾，加 -es：finishes'),
          ('finished', '形式错', 'every day 是现在的习惯，不用过去时')],
  clues=['my sister 三单 + 一般现在时 → 动词加 -es', 'finish → finishes'],
  cheat=[('动词', [2, 3])])

# ============ 单复数（规则）×1 ============
q(id='plu1', pre='Many foreign ', post=' come to visit our school every year.',
  given='visitor', pos='名词', point='单复数（规则）', answer='visitors', diff='基础',
  hint='Many 后面接复数——visitor 直接加 s。',
  icpt='空格跟在 <b>Many</b> 后面——many 修饰可数名词复数，空格是 come 的<b>主语</b>中心词。想想：visitor 的复数怎么拼？',
  wrongs=[('visitor', '形式错', 'Many 后面接复数名词'),
          ('visitoris', '拼写错', 'visitor 直接加 s：visitors'),
          ('visiting', '形式错', '-ing 是动词形式，这里要名词复数')],
  clues=['Many → 复数名词', 'visitor → visitors（直加 s）'],
  cheat=[('名词', [3])],
  partPre=('attrib', '定语'), blankLabel='主语中心词', postC='pred', postLabel='谓语余部')

# ============ 所有格 ×1 ============
q(id='pos1', pre='This football is my ', post=".",
  given='brother', pos='名词', point="所有格 · 's/of", answer="brother's", diff='基础',
  hint="「我哥哥的」足球——指人的所属，brother 加 's。",
  icpt='空格跟在 <b>my</b> 后面站表语中心词，说明足球属于谁。想想："某某的"这种所属关系，名词该怎么变？',
  wrongs=[('brother', '形式错', "表示所属要加 's：my brother's"),
          ('brothers', '形式错', "这里不是复数问题，是所属关系：brother 加 's"),
          ("brothers'", '拼写错', "brother 是单数，所有格直接加 's：brother's")],
  clues=['「某某的」→ 名词加所有格', "brother → brother's"],
  cheat=[('名词', [8])],
  partPre=('pred', '主系表'), blankLabel='表语中心词')

# ============ 代词 3 叶各 ×1 ============
q(id='pr21', pre='The cat is washing ', post=' face by the door.',
  given='it', pos='代词', point='形容词性物主', answer='its', diff='中考',
  hint='空格在名词 face 前面——「它的」脸，it → its。',
  icpt='空格紧贴在名词 <b>face</b> 前面，说明这张脸属于谁。想想：名词前面表示「它的」，it 该变成哪个词？',
  wrongs=[('it', '形式错', 'it 是主格或宾格，不能作定语；表示「它的」要用 its'),
          ("it's", '拼写错', "it's 是 it is 的缩写；「它的」用 its"),
          ('itself', '形式错', 'itself 是反身代词，不作定语')],
  clues=['名词 face 前面 → 形容词性物主', 'it → its'],
  cheat=[('代词', [2])],
  partPre=('subj', '主语 + 谓语'), blankLabel='定语位置', postC='obj', postLabel='宾语中心词')

q(id='pr31', pre='Your football is under the desk, and ', post=' is in the sports room.',
  given='we', pos='代词', point='名词性物主', answer='ours', diff='基础',
  hint='空格后面没有名词、自己站主语位置——「我们的（足球）」，we → ours。',
  icpt='空格自己站在<b>主语</b>位置、后面不再接名词——它要独自表示「我们的足球」。想想：后面不带名词的「我们的」，用哪个词？',
  wrongs=[('our', '形式错', 'our 是形容词性物主代词，后面必须接名词；这里空格独自站主语位置'),
          ('us', '形式错', 'us 是宾格，不作主语'),
          ('ourselves', '形式错', 'ourselves 是反身代词，不作主语指「我们的东西」')],
  clues=['后面无名词、独自作主语 → 名词性物主', 'we → ours'],
  cheat=[('代词', [3])],
  partPre=('pred', '分句 + 并列'), blankLabel='主语位置')

q(id='pr41', pre='Be careful with the knife, or you will cut ', post='.',
  given='you', pos='代词', point='反身代词', answer='yourself', diff='中考',
  hint='主语 you 和被切的对象是同一个人——用反身代词 yourself。',
  icpt='空格跟在动词 <b>cut</b> 后面作<b>宾语</b>——切的主语 you 和被切的对象是同一个人。想想：主语和宾语是同一人时，代词用什么形式？',
  wrongs=[('you', '形式错', '主语和对象是同一人，用反身代词 yourself'),
          ('your', '形式错', 'your 是形容词性物主代词，后面要接名词；这里空格本身是宾语'),
          ('yours', '形式错', 'yours 是名词性物主代词，不作动词宾语指「你自己」')],
  clues=['主语与宾语同一人 → 反身代词', 'you → yourself'],
  cheat=[('代词', [4])])

# ============ 情态动词后接原形 ×1 ============
q(id='mod1', pre='May I ', post=' your dictionary? Mine is at home.',
  given='borrow', pos='动词', point='情态动词后接原形', answer='borrow', diff='基础',
  hint='may 是情态动词——它后面永远站动词原形：borrow 不变形。',
  icpt='空格前面是 <b>May</b>，空格在它后面充当谓语的核心，后面还带着宾语 your dictionary。想想：能站在情态动词后面的，是什么形式的动词？',
  wrongs=[('borrows', '形式错', 'may 后面接动词原形，不加 -s'),
          ('borrowing', '形式错', 'may 后面接动词原形，不加 -ing'),
          ('to borrow', '形式错', 'may 后面直接接原形，不加 to')],
  clues=['may 是情态动词 → 后接原形', 'borrow 保持原形'],
  cheat=[('动词', [0])])

# ============ 非谓语 4 叶各 ×1 ============
q(id='ger1', pre="Would you mind ", post=" the window? It's too hot inside.",
  given='open', pos='动词', point='动名词作宾语', answer='opening', diff='基础',
  hint='mind 后面固定接 doing——open 去 e 加 -ing。',
  icpt='空格跟在 <b>mind</b> 后面——mind 已是谓语，空格是它介意的动作，作<b>宾语</b>。想想：mind 后面安排动作时，用什么形式？',
  wrongs=[('open', '形式错', 'mind 后面接 doing：mind doing sth'),
          ('to open', '形式错', 'mind 后面不接 to do，接 doing'),
          ('opened', '形式错', 'mind 后面接 doing，不用过去式')],
  clues=['mind + doing', 'open → opening（去 e 加 -ing）'],
  cheat=[('非谓语', [0])],
  partPre=('pred', '请求句型'), blankLabel='宾语位置', postC='obj', postLabel='动名词的宾语')

q(id='pur1', pre='They got up very early ', post=' the sunrise on the mountain.',
  given='watch', pos='动词', point='表目的 to do', answer='to watch', diff='中考',
  hint='早起是手段、看日出是目的——表目的用带 to 的不定式。',
  icpt='空格跟在 <b>got up very early</b> 后面，说明早起是为了什么，是<b>目的状语</b>。想想：表示「为了做某事」，动词前该加什么？',
  wrongs=[('watch', '形式错', '表目的用带 to 的不定式：to watch'),
          ('watching', '形式错', '表目的不用 doing，用 to do'),
          ('to watching', '拼写错', 'to 后面接动词原形：to watch')],
  clues=['表目的 → to do', 'got up early to watch the sunrise'],
  cheat=[('非谓语', [1])],
  partPre=('pred', '主谓'), blankLabel='目的状语位置', postC='obj', postLabel='不定式的宾语')

q(id='pur2', pre='She reads English every morning ', post=' it well.',
  given='learn', pos='动词', point='表目的 to do', answer='to learn', diff='中考',
  hint='晨读是手段、学好是目的——表目的用带 to 的不定式。',
  icpt='空格跟在 <b>reads English every morning</b> 后面，说明晨读是为了什么，是<b>目的状语</b>。想想：表示「为了做某事」，动词前该加什么？',
  wrongs=[('learn', '形式错', '表目的用带 to 的不定式：to learn'),
          ('learning', '形式错', '表目的不用 doing，用 to do'),
          ('to learning', '拼写错', 'to 后面接动词原形：to learn')],
  clues=['表目的 → to do', 'reads English to learn it well'],
  cheat=[('非谓语', [1])],
  partPre=('pred', '主谓'), blankLabel='目的状语位置', postC='obj', postLabel='不定式的宾语')

q(id='i1', pre='Thank you for ', post=' the door for me. My hands are full.',
  given='open', pos='动词', point='介词后 doing', answer='opening', diff='中考',
  hint='for 是介词——介词后面接 doing，不是不定式。',
  icpt='空格跟在介词 <b>for</b> 后面，是感谢的对象，作介词的<b>宾语</b>。想想：介词后面安排动作时，用什么形式？',
  wrongs=[('open', '形式错', '介词 for 后面接 doing：opening'),
          ('to open', '形式错', '介词后面不接 to do，接 doing'),
          ('opened', '形式错', '介词后面接 doing，不用过去式')],
  clues=['介词 for + doing', 'open → opening（去 e 加 -ing）'],
  cheat=[('非谓语', [2])],
  partPre=('pred', '感谢句型'), blankLabel='介词宾语位置', postC='obj', postLabel='动名词的宾语')

assert len(Q) == 50, len(Q)

if __name__ == '__main__':
    recs = build_records('b12', 1201, Q)
    check(recs)
    dump(recs, 'batch-12.json')
