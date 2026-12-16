#!/usr/bin/env python3
"""批 11（batch-11.json，10 票）：AI 补产 50 题。批内配比 15 基础 : 35 中考。variantGroup 从 1101 起。"""

import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import build_records, check, dump

Q = []


def q(**kw):
    Q.append(kw)


# ============ 过去分词 ×5 ============
q(id='pp1', pre='The school sports meeting ', post=' last Friday afternoon.',
  given='hold', pos='动词', point='过去分词（被动 / 完成）', answer='was held', diff='中考',
  hint='运动会是"被举行"的，last Friday 定了过去——was + held（hold 的过去分词）。',
  icpt='空格在主语 <b>The school sports meeting</b> 后面充当<b>谓语</b>。想想：运动会自己不会"举行"，主语是动作的承受者时，谓语该怎么搭？',
  wrongs=[('held', '拼写错', '漏了 be 动词：被动语态要 be + 过去分词'),
          ('was holding', '形式错', '运动会是被举行的，不用进行时'),
          ('is held', '形式错', 'last Friday 是过去时间')],
  clues=['运动会与 hold 是被动关系 → be + held', 'last Friday → 一般过去时 → was held'],
  cheat=[('动词', [6, 3])])

q(id='pp2', pre='Someone ', post=' the windows already, and the room looks bright.',
  given='clean', pos='动词', point='过去分词（被动 / 完成）', answer='has cleaned', diff='中考',
  hint='already + 看得见的明亮结果——have/has + 过去分词。',
  icpt='空格在主语 <b>Someone</b> 后面充当<b>谓语</b>，already 和窗明几亮的结果都指向"已经擦完"。想想：说明"已经做完、现在看得见结果"，谓语该是什么结构？',
  wrongs=[('clean', '形式错', 'already 说的是"已经擦了"，用完成时 have + 过去分词'),
          ('cleaned', '拼写错', '主语 someone 是三单，且漏了 has'),
          ('is cleaning', '形式错', '强调的是擦完的结果，不是正在擦')],
  clues=['already + 结果 → has + 过去分词', 'clean → cleaned（已完成）'],
  cheat=[('动词', [6])])

q(id='pp3', pre='Trees ', post=' in our city every spring.',
  given='plant', pos='动词', point='过去分词（被动 / 完成）', answer='are planted', diff='基础',
  hint='树是"被种"的，every spring 是现在的习惯——are + planted。',
  icpt='空格在主语 <b>Trees</b> 后面充当<b>谓语</b>，every spring 圈出每年春天的时间。想想：主语是动作承受者、又是每年的惯例，谓语该是什么结构？',
  wrongs=[('plant', '形式错', '树与 plant 是被动关系（被人种），要用被动语态'),
          ('are planting', '形式错', '这是被动关系，不用进行时'),
          ('planted', '拼写错', '漏了 be 动词：被动语态要 be + 过去分词')],
  clues=['树是被种的 → 被动 be + done', 'every spring → 一般现在时 → are + planted'],
  cheat=[('动词', [6])])

q(id='pp4', pre='My uncle has ', post=' this factory for ten years.',
  given='run', pos='动词', point='过去分词（被动 / 完成）', answer='run', diff='中考',
  hint='for ten years 站在完成时里——run 的过去分词与原形同形。',
  icpt='空格跟在 <b>has</b> 后面，空格里的动作从十年前延续到现在。想想：run 的过去分词怎么拼？',
  wrongs=[('runned', '拼写错', 'run 的过去式和过去分词都是 run，拼法不变'),
          ('ran', '形式错', 'have 后面接过去分词，不接过去式'),
          ('running', '形式错', '完成时里不用 -ing 形式')],
  clues=['has + 过去分词（for ten years 延续）', 'run → run（过去分词同形）'],
  cheat=[('动词', [6])])

q(id='pp5', pre='These machines ', post=' in that factory last year.',
  given='make', pos='动词', point='过去分词（被动 / 完成）', answer='were made', diff='基础',
  hint='机器是"被造"的，last year 定了过去——were + made（make 的过去分词）。',
  icpt='空格在主语 <b>These machines</b> 后面充当<b>谓语</b>，last year 定了过去。想想：主语是动作承受者时，谓语该是什么结构？',
  wrongs=[('made', '拼写错', '漏了 be 动词：被动语态要 be + 过去分词'),
          ('were making', '形式错', '机器是被制造的，不用进行时'),
          ('are made', '形式错', 'last year 是过去时间')],
  clues=['机器与 make 是被动关系 → be + made', 'last year → 一般过去时 → were made'],
  cheat=[('动词', [6, 3])])

# ============ 一般将来时 ×4 ============
q(id='fut1', pre='There ', post=' a class meeting next Monday afternoon.',
  given='be', pos='动词', point='一般将来时', answer='will be', diff='基础',
  hint='next Monday 还没到来——There be 句型搬进将来时：will be。',
  icpt='空格是 <b>There be</b> 句型的谓语位置，next Monday 把班会放在了还没发生的时间里。想想：will 后面的 be 该保持什么样子？',
  wrongs=[('is', '形式错', 'next Monday 是将来时间，要用一般将来时'),
          ('will has', '拼写错', 'There be 句型用 be，不用 has'),
          ('was', '形式错', 'next Monday 是将来时间')],
  clues=['next Monday → 一般将来时', 'will + be 原形 → will be'],
  cheat=[('动词', [4])])

q(id='fut2', pre='The workers ', post=' a new bridge over the river next year.',
  given='build', pos='动词', point='一般将来时', answer='will build', diff='中考',
  hint='next year 还没到来——will + 动词原形。',
  icpt='空格在主语 <b>The workers</b> 后面充当<b>谓语</b>，next year 把工程放在了将来。想想：表示"到时候会建"，动词前常加什么？',
  wrongs=[('built', '形式错', 'next year 还没到，不用过去式'),
          ('builds', '形式错', '说的是将来的事，用一般将来时'),
          ('will built', '拼写错', 'will 后面接动词原形：will build')],
  clues=['next year → 一般将来时', 'will + build 原形 → will build'],
  cheat=[('动词', [4])])

q(id='fut3', pre='Tony is practising hard these days. He ', post=' the game next week.',
  given='win', pos='动词', point='一般将来时', answer='is going to win', diff='中考',
  hint='苦练是有迹象的打算——be going to 表示"计划好、有把握要发生"。',
  icpt='空格在主语 <b>He</b> 后面充当<b>谓语</b>，practising hard 是判断的依据。想想：有迹象、打算好的事，常用什么结构来说？',
  wrongs=[('wins', '形式错', 'next week 是将来的事，用 be going to'),
          ('is going to winning', '拼写错', 'going to 后面接动词原形：going to win'),
          ('will winning', '拼写错', 'will 后面接动词原形：will win')],
  clues=['有迹象（苦练）→ be going to do', 'He 三单 → is going to win'],
  cheat=[('动词', [4])])

q(id='fut4', pre='—The box is too heavy for me.—I ', post=' you carry it.',
  given='help', pos='动词', point='一般将来时', answer='will help', diff='中考',
  hint='看到对方有困难，当场答应帮忙——will 表示"临时决定要帮"。',
  icpt='空格在主语 <b>I</b> 后面充当<b>谓语</b>，这是听到求助后的当场应答。想想：临时决定帮对方做的事，用什么来说？',
  wrongs=[('help', '形式错', '这是当场答应的将来动作，用 will help'),
          ('helped', '形式错', '帮忙的事还没发生'),
          ('will helping', '拼写错', 'will 后面接动词原形：will help')],
  clues=['当场答应 → will do', 'will + help 原形 → will help'],
  cheat=[('动词', [4])])

# ============ 派生 ×4 ============
q(id='der1', pre='Li Ming is one of the best ', post=' in our school. He runs fastest.',
  given='run', pos='动词', point='派生（名词↔动词↔形容词）', answer='runners', diff='中考',
  hint='one of the + 复数名词——指"运动员们"，run 加 -er 变名词，双写 n。',
  icpt='空格跟在 <b>one of the best</b> 后面——"one of + 复数名词"里，空格要站指"人"的复数名词。想想：动词 run 变成"跑步的人"，该怎么变？',
  wrongs=[('runner', '形式错', 'one of 后面接复数名词：runners'),
          ('running', '形式错', '指"跑步的人"用 -er，不用 -ing'),
          ('runer', '拼写错', 'run 重读闭音节，双写 n 加 -er：runner')],
  clues=['one of the + 复数名词', 'run → runner（双写 n 加 -er）'],
  cheat=[('词性转换', [1])],
  partPre=('pred', '主系表'), blankLabel='表语中心词', postC='pred', postLabel='补充说明')

q(id='der2', pre='The story sounds ', post=', and we all like it.',
  given='interest', pos='动词', point='派生（名词↔动词↔形容词）', answer='interesting', diff='基础',
  hint='sounds 后面站形容词表语——"有趣"，interest 加 -ing 变形容词。',
  icpt='空格跟在系动词 <b>sounds</b> 后面作<b>表语</b>，说明故事"怎么样"。想想：系动词后面该站什么词性的词？interest 变形容词怎么拼？',
  wrongs=[('interest', '形式错', 'sounds 后面要站形容词表语：interest → interesting'),
          ('interested', '形式错', 'interested 说明"人感兴趣"，故事要用 -ing 形式'),
          ('interestingly', '形式错', 'sounds 后面站形容词表语，不用副词')],
  clues=['sounds + 表语 → 形容词', 'interest → interesting（加 -ing）'],
  cheat=[('词性转换', [1])],
  partPre=('subj', '主语 + 系动词'), blankLabel='表语位置')

q(id='der3', pre='Our teacher gave us a ', post=' talk about future plans.',
  given='friend', pos='名词', point='派生（名词↔动词↔形容词）', answer='friendly', diff='中考',
  hint='空格在名词 talk 前面作定语——friend 加 -ly 变形容词（-ly 不只变副词）。',
  icpt='空格紧贴在名词 <b>talk</b> 前面——修饰名词、说明"怎样的谈话"，充当<b>定语</b>。想想：friend 变成"友好的"该怎么拼？',
  wrongs=[('friend', '形式错', '修饰名词 talk 要用形容词：friend → friendly'),
          ('friendship', '形式错', '-ship 变出的是名词，这里要修饰名词'),
          ('friendlily', '拼写错', '这里要形容词"友好的"，friend 直接加 -ly')],
  clues=['修饰名词 talk → 用形容词', 'friend → friendly（加 -ly 变形容词）'],
  cheat=[('词性转换', [0])],
  partPre=('pred', '谓语'), blankLabel='定语位置', postC='obj', postLabel='宾语中心词')

q(id='der4', pre='Mr Wang is a good ', post='. He teaches us maths.',
  given='teach', pos='动词', point='派生（名词↔动词↔形容词）', answer='teacher', diff='基础',
  hint='指"教书的人"——teach 加 -er 变名词 teacher。',
  icpt='空格跟在 <b>a good</b> 后面，后面还说他教书——空格指"教书的人"。想想：动词 teach 变成指"人"的名词，该怎么变？',
  wrongs=[('teach', '形式错', 'a good 后面要站名词中心词，teach 要变成名词'),
          ('teaching', '形式错', '指"教书的人"用 -er，不用 -ing'),
          ('taught', '形式错', '过去式不能指"人"')],
  clues=['指"教书的人" → teach + er', 'teach → teacher（加 -er）'],
  cheat=[('词性转换', [1])],
  partPre=('pred', '主系表'), blankLabel='表语中心词', postC='pred', postLabel='补充说明')

# ============ 单复数（不规则）×4 ============
q(id='irp1', pre='The ', post=' over there are watering the flowers.',
  given='woman', pos='名词', point='单复数（不规则）', answer='women', diff='基础',
  hint='后面谓语是 are、浇花的不止一位——woman 的复数是不规则的 women。',
  icpt='空格自己站在<b>主语</b>位置，后面谓语 are 说明主语是复数。想想：woman 的复数怎么拼？',
  wrongs=[('womans', '拼写错', 'woman 的复数是不规则的：women'),
          ('womens', '拼写错', 'women 本身已是复数，不再加 s'),
          ('woman', '形式错', '谓语 are 说明主语是复数')],
  clues=['主语复数（谓语 are）→ 复数名词', 'woman → women（不规则复数）'],
  cheat=[('名词', [7])],
  partPre=('subj', '主语'), blankLabel='主语中心词', postC='pred', postLabel='谓语余部')

q(id='irp2', pre='Open your mouth wide and show me your ', post='.',
  given='tooth', pos='名词', point='单复数（不规则）', answer='teeth', diff='基础',
  hint='张嘴给医生看的是满口牙——tooth 的复数是不规则的 teeth。',
  icpt='空格跟在 <b>your</b> 后面作 show 的<b>宾语</b>中心词——张嘴露出的是一整口牙。想想：tooth 的复数怎么拼？',
  wrongs=[('tooths', '拼写错', 'tooth 的复数是不规则的：teeth'),
          ('teeths', '拼写错', 'teeth 本身已是复数，不再加 s'),
          ('tooth', '形式错', '张嘴露出的是一整口牙，用复数')],
  clues=['一整口牙 → 复数', 'tooth → teeth（不规则复数）'],
  cheat=[('名词', [7])],
  partPre=('pred', '祈使谓语'), blankLabel='宾语中心词')

q(id='irp3', pre='There are a few ', post=' in the old house, and the cat often catches them.',
  given='mouse', pos='名词', point='单复数（不规则）', answer='mice', diff='中考',
  hint='a few 后面接复数——mouse 的复数是不规则的 mice。',
  icpt='空格跟在 <b>a few</b> 后面——few 修饰可数名词复数；后面的 them 也在指代它。想想：mouse 的复数怎么拼？',
  wrongs=[('mouses', '拼写错', 'mouse 的复数是不规则的：mice'),
          ('mices', '拼写错', 'mice 本身已是复数，不再加 s'),
          ('mouse', '形式错', 'a few 后面接复数名词')],
  clues=['a few → 复数', 'mouse → mice（不规则复数）'],
  cheat=[('名词', [3, 7])],
  partPre=('pred', 'There be 句型'), blankLabel='真正主语', postC='pred', postLabel='补充说明')

q(id='irp4', pre='The ', post=' in that factory often play basketball after work.',
  given='man', pos='名词', point='单复数（不规则）', answer='men', diff='中考',
  hint='后面谓语 play 用原形、说的是这群工人——man 的复数是不规则的 men。',
  icpt='空格自己站在<b>主语</b>位置，后面谓语 play 说明主语是复数。想想：man 的复数怎么拼？',
  wrongs=[('mans', '拼写错', 'man 的复数是不规则的：men'),
          ('mens', '拼写错', 'men 本身已是复数，不再加 s'),
          ('man', '形式错', '后面的谓语 play 说明主语是复数')],
  clues=['主语复数（谓语 play）→ 复数名词', 'man → men（不规则复数）'],
  cheat=[('名词', [7])],
  partPre=('subj', '主语'), blankLabel='主语中心词', postC='pred', postLabel='谓语余部')

# ============ 现在进行时 ×4 ============
q(id='pre1', pre='—Please be quick! The taxi ', post=' for us downstairs.',
  given='wait', pos='动词', point='现在进行时', answer='is waiting', diff='中考',
  hint='出租车此刻正在楼下等——is + waiting。',
  icpt='空格在主语 <b>The taxi</b> 后面充当<b>谓语</b>，"快点"的催促说明等车正在此刻发生。想想：正在发生的动作，谓语该是什么结构？',
  wrongs=[('waits', '形式错', '催促说明等待正在进行，要用进行时'),
          ('waited', '形式错', '说的是此刻，不用过去时'),
          ('is wait', '拼写错', '进行时里动词要加 -ing：is waiting')],
  clues=['此刻正在等 → 现在进行时', 'The taxi 三单 → is + waiting'],
  cheat=[('动词', [3])])

q(id='pre2', pre="It's twelve o'clock. The workers ", post=' lunch in the factory now.',
  given='have', pos='动词', point='现在进行时', answer='are having', diff='基础',
  hint='now + 十二点——工人们正在吃午饭：are + having（去 e 加 -ing）。',
  icpt='空格在主语 <b>The workers</b> 后面充当<b>谓语</b>，十二点加 now 把吃饭拉到了此刻。想想：正在发生、主语又是复数，谓语该是什么结构？',
  wrongs=[('have', '形式错', 'now 提示动作正在进行，要用进行时'),
          ('has', '形式错', 'the workers 是复数，be 用 are'),
          ('are have', '拼写错', '进行时里动词要加 -ing：are having')],
  clues=['now → 现在进行时', 'The workers 复数 → are + having'],
  cheat=[('动词', [3])])

q(id='pre3', pre='Look! The children ', post=' games over there.',
  given='play', pos='动词', point='现在进行时', answer='are playing', diff='基础',
  hint='Look! 提示动作正在发生；the children 是复数 → are + playing。',
  icpt='空格在主语 <b>The children</b> 后面充当<b>谓语</b>，句首的 Look! 把动作拉到了此刻。想想：正在发生、主语又是复数，谓语该是什么结构？',
  wrongs=[('plays', '形式错', 'Look! 提示动作正在发生，要用进行时'),
          ('are play', '拼写错', '进行时里动词要加 -ing：are playing'),
          ('play', '形式错', 'Look! 提示动作正在进行，要 are + playing')],
  clues=['Look! → 现在进行时', 'The children 复数 → are + playing'],
  cheat=[('动词', [3])])

q(id='pre4', pre="Don't turn on the TV. Grandpa ", post=' in the next room.',
  given='sleep', pos='动词', point='现在进行时', answer='is sleeping', diff='中考',
  hint='别开电视——爷爷此刻正在睡觉：is + sleeping（双写 p）。',
  icpt='空格在主语 <b>Grandpa</b> 后面充当<b>谓语</b>，"别开电视"正说明睡觉这件事此刻正在进行。想想：正在发生的动作，谓语该是什么结构？',
  wrongs=[('sleeps', '形式错', "Don't turn on the TV 说明爷爷正在睡，要用进行时"),
          ('slept', '形式错', '说的是此刻，不用过去时'),
          ('is sleep', '拼写错', '进行时里动词要加 -ing：is sleeping（双写 p）')],
  clues=['别开电视 → 此刻正在睡 → 现在进行时', 'Grandpa 三单 → is + sleeping'],
  cheat=[('动词', [3])])

# ============ 一般现在时 ×4 ============
q(id='sim1', pre='His family ', post=' a big one, and they live happily together.',
  given='be', pos='动词', point='一般现在时', answer='is', diff='中考',
  hint='后面 a big one 把家庭当作"一个整体"——family 用单数 is。',
  icpt='空格是<b>谓语</b>，主语 <b>His family</b> 后面的 a big one 把它当作一个整体来说。想想：家庭当作整体时，be 跟着单数还是复数走？',
  wrongs=[('are', '形式错', 'a big one 把 family 当作一个整体，be 用 is'),
          ('was', '形式错', '后面 live 用原形，说的是现在的一般情况'),
          ('be', '形式错', '陈述句里 be 要跟着主语变成 is')],
  clues=['family 当整体 → is', '一般现在时 → is a big one'],
  cheat=[('动词', [3])],
  partPre=('subj', '主语'), blankLabel='谓语位置', postC='pred', postLabel='表语 + 补充')

q(id='sim2', pre='My parents ', post=' breakfast together every morning.',
  given='have', pos='动词', point='一般现在时', answer='have', diff='基础',
  hint='every morning 是平日的习惯——一般现在时；parents 是复数，动词用原形。',
  icpt='空格在主语 <b>My parents</b> 后面充当<b>谓语</b>，every morning 说的是每日的常规。想想：习惯性的动作、主语又是复数，动词要变形吗？',
  wrongs=[('has', '形式错', 'parents 是复数主语，动词用原形 have'),
          ('had', '形式错', 'every morning 是现在的习惯，不用过去时'),
          ('having', '形式错', '这里没有 be 动词搭伴，不能用 -ing 形式')],
  clues=['every morning → 一般现在时', 'parents 复数 → have 原形'],
  cheat=[('动词', [3])])

q(id='sim3', pre='There ', post=' two libraries in our school.',
  given='be', pos='动词', point='一般现在时', answer='are', diff='中考',
  hint='说的是学校现在的情况；two libraries 是复数 → are。',
  icpt='空格是 <b>There be</b> 句型的谓语位置，真正的主语 <b>two libraries</b> 不止一个。想想：There be 里的 be 跟着谁变？',
  wrongs=[('is', '形式错', '真正主语 two libraries 是复数，be 用 are'),
          ('was', '形式错', '说的是现在的情况，不用过去时'),
          ('be', '形式错', '陈述句里 be 要跟着主语变成 are')],
  clues=['一般现在时（现状）', 'two libraries 复数 → There are'],
  cheat=[('动词', [3])],
  partPre=('pred', 'There be 句型'), blankLabel='谓语位置', postC='subj', postLabel='真正主语 + 地点')

q(id='sim4', pre='We ', post=' a film in the school hall every month.',
  given='watch', pos='动词', point='一般现在时', answer='watch', diff='基础',
  hint='every month 是平日的惯例——一般现在时；we 是复数，动词用原形。',
  icpt='空格在主语 <b>We</b> 后面充当<b>谓语</b>，every month 说的是每月的惯例。想想：主语是 we 时，一般现在时的动词要变形吗？',
  wrongs=[('watches', '形式错', 'we 是复数主语，动词用原形 watch'),
          ('watched', '形式错', 'every month 是现在的惯例，不用过去时'),
          ('watching', '形式错', '这里没有 be 动词搭伴，不能用 -ing 形式')],
  clues=['every month → 一般现在时', 'we 复数 → watch 原形'],
  cheat=[('动词', [3])])

# ============ 过去进行时 ×2 ============
q(id='pa1', pre='My father ', post=' newspapers while my mother was cooking yesterday evening.',
  given='read', pos='动词', point='过去进行时', answer='was reading', diff='中考',
  hint='while 说的是"做饭进行的同时"——爸爸当时正在读报：was + reading。',
  icpt='空格在主语 <b>My father</b> 后面充当<b>谓语</b>，while 从句点出"做饭进行的同时"。想想：过去某段时间里正在进行的动作，谓语该是什么结构？',
  wrongs=[('read', '形式错', 'while 强调"正在进行的过程中"，用过去进行时'),
          ('is reading', '形式错', '时间在昨天晚上，不用现在进行时'),
          ('was read', '拼写错', '过去进行时里动词加 -ing：was reading')],
  clues=['while（正在进行的同时）→ 过去进行时', 'My father 三单 → was + reading'],
  cheat=[('动词', [5])],
  partPre=('subj', '主语'), blankLabel='谓语位置', postC='adv', postLabel='while 时间状语从句')

q(id='pa2', pre='When I saw her, she ', post=' a red dress.',
  given='wear', pos='动词', point='过去进行时', answer='was wearing', diff='中考',
  hint='看见她那一刻，她正穿着红裙子——was + wearing。',
  icpt='空格在主语 <b>she</b> 后面充当<b>谓语</b>，when I saw her 点出"我看见她"那一刻。想想：过去某刻正在进行的动作，谓语该是什么结构？',
  wrongs=[('wore', '形式错', 'when I saw her 点的是那一刻正在穿着的状态，用过去进行时'),
          ('is wearing', '形式错', 'saw 是过去的事，不用现在进行时'),
          ('was wear', '拼写错', '过去进行时里动词加 -ing：was wearing')],
  clues=['when I saw her（过去时点）→ 过去进行时', 'she 三单 → was + wearing'],
  cheat=[('动词', [5])])

# ============ 不定式作宾语 ×2 ============
q(id='inf1', pre='Alice wants ', post=' a doctor when she grows up.',
  given='be', pos='动词', point='不定式作宾语', answer='to be', diff='基础',
  hint='want 后面接带 to 的不定式作宾语——"想成为"一名医生。',
  icpt='空格跟在 <b>wants</b> 后面——wants 已是谓语，空格是它想要的另一件事，作<b>宾语</b>。想想：want 后面安排"成为什么"，用什么形式？',
  wrongs=[('be', '形式错', 'want 后面接带 to 的不定式：want to be'),
          ('being', '形式错', 'want 后面不接 doing，接 to do'),
          ('was', '形式错', '说的是将来的理想，不用过去式')],
  clues=['want → want to do（不定式作宾语）', 'wants to be a doctor'],
  cheat=[('非谓语', [3])])

q(id='inf2', pre='They hope ', post=' their English by talking with foreigners.',
  given='improve', pos='动词', point='不定式作宾语', answer='to improve', diff='中考',
  hint='hope 后面接带 to 的不定式作宾语——"希望提高"英语。',
  icpt='空格跟在 <b>hope</b> 后面——hope 已是谓语，空格是它盼着的另一件事，作<b>宾语</b>。想想：hope 后面安排动作时，常用什么形式？',
  wrongs=[('improve', '形式错', 'hope 后面接带 to 的不定式：hope to do'),
          ('improving', '形式错', 'hope 后面不接 doing，接 to do'),
          ('improved', '形式错', '盼的是还没实现的事，不用过去式')],
  clues=['hope → hope to do（不定式作宾语）', 'hope to improve their English'],
  cheat=[('非谓语', [3])])

# ============ 形容词变副词 ×2 ============
q(id='adv1', pre='English is ', post=' used around the world.',
  given='wide', pos='形容词', point='形容词变副词', answer='widely', diff='中考',
  hint='空格修饰动作 used（用得怎么样）——wide 加 -ly 变副词。',
  icpt='空格跟在谓语 <b>is used</b> 后面，说明"使用"的范围广——修饰的是动作。想想：修饰动作该是形容词还是别的词性的词？',
  wrongs=[('wide', '形式错', '修饰动作 used 要用副词：wide → widely'),
          ('wider', '形式错', '这里没有比较对象，不用比较级'),
          ('wideness', '形式错', '-ness 变出的是名词，这里要修饰动作')],
  clues=['修饰动作 used → 副词', 'wide → widely（直加 -ly）'],
  cheat=[('副词', [0])],
  partPre=('subj', '主语 + 被动谓语'), blankLabel='状语位置', postC='adv', postLabel='范围状语')

q(id='adv2', pre='Our teacher explains the rules ', post=', so everyone understands them.',
  given='clear', pos='形容词', point='形容词变副词', answer='clearly', diff='中考',
  hint='空格说明讲解讲得怎么样——修饰动作，clear 加 -ly 变副词。',
  icpt='空格跟在谓语动词 <b>explains</b> 后面，说明讲解的方式。想想：修饰动作该是形容词还是别的词性的词？',
  wrongs=[('clear', '形式错', '修饰动词 explains 要用副词：clear → clearly'),
          ('clearer', '形式错', '这里没有比较对象，不用比较级'),
          ('clearing', '形式错', '-ing 是动词形式，这里要修饰动作')],
  clues=['修饰动词 explains → 副词', 'clear → clearly（直加 -ly）'],
  cheat=[('副词', [0])],
  partPre=('subj', '主语 + 谓语'), blankLabel='状语位置', postC='pred', postLabel='结果分句')

# ============ 比较级 ×2 ============
q(id='cmp1', pre='Health is ', post=' than anything else.',
  given='important', pos='形容词', point='比较级', answer='more important', diff='中考',
  hint='than 点出比较对象——多音节的 important 用 more 构成比较级。',
  icpt='空格站在 <b>is</b> 后面作<b>表语</b>，后面跟着 than anything else——比较的标志词。想想：important 这样的多音节词，比较级怎么搭？',
  wrongs=[('important', '形式错', 'than 点出比较，用比较级 more important'),
          ('importanter', '拼写错', 'important 是多音节词，比较级用 more：more important'),
          ('most important', '形式错', 'than 是两两比较，不用最高级')],
  clues=['than → 比较级', 'important → more important（多音节加 more）'],
  cheat=[('形容词', [2, 3])],
  partPre=('subj', '主语 + 系动词'), blankLabel='表语位置')

q(id='cmp2', pre='After the illness, she looks ', post=' than before.',
  given='thin', pos='形容词', point='比较级', answer='thinner', diff='中考',
  hint='than 点出比较对象——thin 双写 n 加 -er。',
  icpt='空格站在系动词 <b>looks</b> 后面作<b>表语</b>，than before 点出比较对象。想想：thin 的比较级怎么拼？',
  wrongs=[('thin', '形式错', 'than 点出比较，用比较级 thinner'),
          ('thiner', '拼写错', 'thin 重读闭音节，双写 n 加 -er：thinner'),
          ('thinnest', '形式错', 'than 是两两比较，不用最高级')],
  clues=['than → 比较级', 'thin → thinner（双写 n 加 -er）'],
  cheat=[('形容词', [0, 2])],
  partPre=('pred', '状语 + 主系表'), blankLabel='表语位置')

# ============ 最高级 ×2 ============
q(id='sup1', pre='I think English is the ', post=' subject of all.',
  given='easy', pos='形容词', point='最高级', answer='easiest', diff='基础',
  hint='the + 空格、of all 圈出所有科目的范围——用最高级 easiest。',
  icpt='空格前面是 <b>the</b>、后面 of all 圈出了所有科目的比较范围。想想："the + …"加范围，easy 该用什么形式？',
  wrongs=[('easy', '形式错', 'the + of all 范围，用最高级 easiest'),
          ('easier', '形式错', 'of all 是全部科目的范围，用最高级不用比较级'),
          ('most easy', '拼写错', 'easy 的最高级是变 y 为 i 加 -est：easiest')],
  clues=['the + of all 范围 → 最高级', 'easy → easiest（y → i 加 -est）'],
  cheat=[('形容词', [4])],
  partPre=('pred', '插入语 + 主系表'), blankLabel='表语位置')

q(id='sup2', pre='July and August are the ', post=' months in Tianjin.',
  given='hot', pos='形容词', point='最高级', answer='hottest', diff='中考',
  hint='the + 空格、在十二个月里挑——用最高级 hottest（双写 t）。',
  icpt='空格前面是 <b>the</b>——在一年十二个月里挑"最热"的月份，空格站最高级定语。想想：hot 的最高级怎么拼？',
  wrongs=[('hot', '形式错', 'the + 挑"最热"的月份，用最高级 hottest'),
          ('hotter', '形式错', '在十二个月里挑一个，用最高级不用比较级'),
          ('most hot', '拼写错', 'hot 重读闭音节，双写 t 加 -est：hottest')],
  clues=['the + 范围 → 最高级', 'hot → hottest（双写 t 加 -est）'],
  cheat=[('形容词', [4])],
  partPre=('subj', '主语 + 系动词'), blankLabel='定语位置')

# ============ 副词比较级 / 最高级 ×2 ============
q(id='acp1', pre='You should do everything ', post=' than before.',
  given='careful', pos='形容词', point='副词比较级 / 最高级', answer='more carefully', diff='中考',
  hint='修饰动作 do、又有 than——carefully 的比较级用 more 构成：more carefully。',
  icpt='空格说明 <b>do</b> 做得怎么样——修饰动作，than 又点出比较对象。想想：多音节副词的比较级怎么搭？',
  wrongs=[('careful', '形式错', '修饰动作 do 要用副词，且 than 要比较级：more carefully'),
          ('carefullier', '拼写错', '多音节副词的比较级用 more：more carefully'),
          ('more careful', '形式错', '修饰动作 do 要用副词形式：more carefully')],
  clues=['修饰动作 do → 副词', 'than → 副词比较级', 'careful → more carefully'],
  cheat=[('副词', [2])],
  partPre=('subj', '主语 + 情态谓语'), blankLabel='状语位置')

q(id='acp2', pre='The students are working ', post=' than usual because the exam is coming.',
  given='hard', pos='副词', point='副词比较级 / 最高级', answer='harder', diff='中考',
  hint='than 前后比的是"学习"这个动作——hard 加 -er 变比较级。',
  icpt='空格说明 <b>working</b> 学得怎么样——修饰动作，than usual 又点出比较。想想：修饰动作、又两两相比，hard 该用什么形式？',
  wrongs=[('hard', '形式错', 'than usual 点出比较，用比较级 harder'),
          ('hardly', '形式错', 'hardly 意为"几乎不"，词义大变；比较级是 harder'),
          ('hardest', '形式错', 'than 是两两比较，不用最高级')],
  clues=['修饰动作 working → 副词', 'than usual → 副词比较级', 'hard → harder（直加 -er）'],
  cheat=[('副词', [2])],
  partPre=('subj', '主语 + 谓语'), blankLabel='状语位置', postC='adv', postLabel='原因状语从句')

# ============ 基数词变序数词 ×2 ============
q(id='num1', pre='The city held its ', post=' sports meeting thirty years ago.',
  given='nine', pos='数词', point='基数词变序数词', answer='ninth', diff='中考',
  hint='"第九届运动会"——nine 变序数词是不规则的 ninth（去 e 加 th）。',
  icpt='空格紧贴在名词 <b>sports meeting</b> 前面，说明"第几届"，充当<b>定语</b>。想想：表示"第九届"这种顺序，nine 怎么变？',
  wrongs=[('nine', '形式错', '"第九届"表顺序，用序数词 ninth'),
          ('nineth', '拼写错', 'nine 去 e 再加 th：ninth（不是 nineth）'),
          ('nines', '形式错', '序数词不加 s')],
  clues=['"第九届" → 序数词', 'nine → ninth（去 e 加 th）'],
  cheat=[('数词', [0, 2])],
  partPre=('pred', '主谓'), blankLabel='定语位置', postC='obj', postLabel='宾语中心词')

q(id='num2', pre='The winner ran so fast that nobody could get ', post=' place.',
  given='two', pos='数词', point='基数词变序数词', answer='second', diff='中考',
  hint='"得到第二名"——two 变序数词是不规则的 second。',
  icpt='空格紧贴在名词 <b>place</b> 前面，说明"第几名"，充当<b>定语</b>。想想：表示"第二名"这种顺序，two 怎么变？',
  wrongs=[('two', '形式错', '"第二名"表顺序，用序数词 second'),
          ('twoth', '拼写错', 'two 的序数词是不规则的 second'),
          ('seconds', '形式错', '序数词不加 s')],
  clues=['"第二名" → 序数词', 'two → second（不规则）'],
  cheat=[('数词', [0, 2])],
  partPre=('pred', '结果从句'), blankLabel='定语位置', postC='obj', postLabel='宾语中心词')

# ============ the + 序数词表"第几" ×2 ============
q(id='ord1', pre='The ', post=' unit is about festivals around the world.',
  given='five', pos='数词', point='the + 序数词表"第几"', answer='fifth', diff='中考',
  hint='the 后面表"第五单元"——five 变序数词是不规则的 fifth。',
  icpt='空格前面是 <b>The</b>——"the + 序数词"表示"第几"，空格紧贴在名词 unit 前面作<b>定语</b>。想想：the 后面表顺序的词形，five 怎么变？',
  wrongs=[('five', '形式错', 'the 后面表"第五个"，用序数词 fifth'),
          ('fiveth', '拼写错', 'five 变序数词是 ve 变 f 加 th：fifth'),
          ('fifths', '形式错', '序数词不加 s')],
  clues=['the + 序数词 = 第几', 'five → fifth（不规则）'],
  cheat=[('数词', [0, 2])],
  partPre=('subj', '主语'), blankLabel='定语位置', postC='pred', postLabel='谓语余部')

q(id='ord2', pre="The ", post=" Sunday of May is Mother's Day.",
  given='two', pos='数词', point='the + 序数词表"第几"', answer='second', diff='中考',
  hint='the 后面表"第二个星期日"——two 变序数词是不规则的 second。',
  icpt='空格前面是 <b>The</b>——"the + 序数词"表示"第几"，空格紧贴在名词 Sunday 前面作<b>定语</b>。想想：the 后面表顺序的词形，two 怎么变？',
  wrongs=[('two', '形式错', 'the 后面表"第二个"，用序数词 second'),
          ('twoth', '拼写错', 'two 的序数词是不规则的 second'),
          ('seconds', '形式错', '序数词不加 s')],
  clues=['the + 序数词 = 第几', 'two → second（不规则）'],
  cheat=[('数词', [0, 2])],
  partPre=('subj', '主语'), blankLabel='定语位置', postC='pred', postLabel='谓语 + 表语')

# ============ 所有格 ×1 ============
q(id='pos1', pre='June the first is ', post=' Day.',
  given='child', pos='名词', point="所有格 · 's/of", answer="children's", diff='中考',
  hint="「孩子们的节日」——children 加 's（不规则复数的所有格）。",
  icpt='空格紧贴在 <b>Day</b> 前面，说明这个节日属于谁。想想：复数 children 的「孩子们的」，所有格该怎么拼？',
  wrongs=[('children', '形式错', "表示所属要加 's：children's Day"),
          ('childs', '拼写错', "child 的复数是 children；所有格为 children's"),
          ("childrens'", '拼写错', "children 本身已是复数，所有格直接加 's")],
  clues=['「孩子们的」节日 → 复数名词所有格', "children → children's"],
  cheat=[('名词', [8])],
  partPre=('pred', '主系表'), blankLabel='定语位置', postC='obj', postLabel='中心词')


# ============ 代词 4 叶各 ×1 ============
q(id='pr21', pre='The baby bird opened ', post=' mouth for food.',
  given='it', pos='代词', point='形容词性物主', answer='its', diff='中考',
  hint='空格在名词 mouth 前面——"它的"嘴，it → its。',
  icpt='空格紧贴在名词 <b>mouth</b> 前面，说明这张嘴属于谁。想想：名词前面表示"它的"，it 该变成哪个词？',
  wrongs=[('it', '形式错', 'it 是主格或宾格，不能作定语；表示「它的」要用 its'),
          ("it's", '拼写错', "it's 是 it is 的缩写；「它的」用 its"),
          ('theirs', '形式错', 'theirs 是名词性物主代词，后面不接名词')],
  clues=['名词 mouth 前面 → 形容词性物主', 'it → its'],
  cheat=[('代词', [2])],
  partPre=('subj', '主语 + 谓语'), blankLabel='定语位置', postC='obj', postLabel='宾语中心词')

q(id='pr31', pre='My coat is black, and ', post=' is red.',
  given='she', pos='代词', point='名词性物主', answer='hers', diff='基础',
  hint='空格后面没有名词、自己站主语位置——"她的（外套）"，she → hers。',
  icpt='空格自己站在<b>主语</b>位置、后面不再接名词——它要独自表示"她的外套"。想想：后面不带名词的"她的"，用哪个词？',
  wrongs=[('her', '形式错', 'her 是形容词性物主代词，后面必须接名词；这里空格独自站主语位置'),
          ('she', '形式错', 'she 是主格代词，指"她"这个人；这里要表示"她的外套"'),
          ('hers', '形式错', 'hers 正是答案——想想 she 怎么变出它')][:2] and [
      ('her', '形式错', 'her 是形容词性物主代词，后面必须接名词；这里空格独自站主语位置'),
      ('she', '形式错', 'she 是主格代词，指"她"这个人；这里要表示"她的外套"'),
      ('her coat', '形式错', '空格要独自作主语，用名词性物主 hers')],
  clues=['后面无名词、独自作主语 → 名词性物主', 'she → hers'],
  cheat=[('代词', [3])],
  partPre=('pred', '分句 + 并列'), blankLabel='主语位置')

q(id='pr41', pre='I taught ', post=' how to use the computer.',
  given='I', pos='代词', point='反身代词', answer='myself', diff='中考',
  hint='教的对象就是主语 I 自己——用反身代词 myself。',
  icpt='空格跟在动词 <b>taught</b> 后面作<b>宾语</b>——教的主语 I 和被教的对象是同一个人。想想：主语和宾语是同一人时，代词用什么形式？',
  wrongs=[('me', '形式错', '主语和对象是同一人，用反身代词 myself'),
          ('my', '形式错', 'my 是形容词性物主代词，后面要接名词；这里空格本身是宾语'),
          ('mine', '形式错', 'mine 是名词性物主代词，不作动词宾语指"我自己"')],
  clues=['主语与宾语同一人 → 反身代词', 'I → myself'],
  cheat=[('代词', [4])])

q(id='pr11', pre='Please call ', post=' when you get home.',
  given='I', pos='代词', point='主格 / 宾格', answer='me', diff='基础',
  hint='call 是动词——动词后面的人称代词要用宾格：I → me。',
  icpt='空格跟在动词 <b>call</b> 后面，是"打电话"的对象，充当<b>宾语</b>。想想：动词后面的人称代词用什么格？',
  wrongs=[('I', '形式错', 'call 后面作宾语，I 要变宾格 me'),
          ('my', '形式错', 'my 是形容词性物主代词，后面要接名词'),
          ('mine', '形式错', 'mine 是名词性物主代词，不作动词宾语')],
  clues=['动词 call 后 → 宾格', 'I → me'],
  cheat=[('代词', [0, 1])])

# ============ 情态动词后接原形 ×1 ============
q(id='mod1', pre='Can you ', post=' English, Tom?',
  given='speak', pos='动词', point='情态动词后接原形', answer='speak', diff='基础',
  hint='can 是情态动词——它后面永远站动词原形：speak 不变形。',
  icpt='空格前面是 <b>Can</b>，空格在它后面充当谓语的核心，后面还带着宾语 English。想想：能站在情态动词后面的，是什么形式的动词？',
  wrongs=[('speaks', '形式错', 'can 后面接动词原形，不加 -s'),
          ('speaking', '形式错', 'can 后面接动词原形，不加 -ing'),
          ('to speak', '形式错', 'can 后面直接接原形，不加 to')],
  clues=['can 是情态动词 → 后接原形', 'speak 保持原形'],
  cheat=[('动词', [0])])

# ============ 非谓语 3 叶各 ×1 ============
q(id='ger1', pre='He finished ', post=' the book in two days.',
  given='read', pos='动词', point='动名词作宾语', answer='reading', diff='基础',
  hint='finish 后面固定接 doing——finish reading the book。',
  icpt='空格跟在 <b>finished</b> 后面——finished 已是谓语，空格是它完成的动作，作<b>宾语</b>。想想：finish 后面安排动作时，用什么形式？',
  wrongs=[('read', '形式错', 'finish 后面接 doing：finish doing sth'),
          ('to read', '形式错', 'finish 后面不接 to do，接 doing'),
          ('reads', '形式错', 'finish 后面接 doing，不用三单')],
  clues=['finish + doing', 'read → reading'],
  cheat=[('非谓语', [0])],
  partPre=('subj', '主语 + 谓语'), blankLabel='宾语位置', postC='obj', postLabel='动名词的宾语')

q(id='pur1', pre='The boy jumped into the river ', post=' the ball.',
  given='get', pos='动词', point='表目的 to do', answer='to get', diff='中考',
  hint='跳水是手段、捞球是目的——表目的用带 to 的不定式。',
  icpt='空格跟在 <b>jumped into the river</b> 后面，说明跳水是为了什么，是<b>目的状语</b>。想想：表示"为了做某事"，动词前该加什么？',
  wrongs=[('get', '形式错', '表目的用带 to 的不定式：to get'),
          ('getting', '形式错', '表目的不用 doing，用 to do'),
          ('to getting', '拼写错', 'to 后面接动词原形：to get')],
  clues=['表目的 → to do', 'jumped into the river to get the ball'],
  cheat=[('非谓语', [1])],
  partPre=('pred', '主谓'), blankLabel='目的状语位置', postC='obj', postLabel='不定式的宾语')

q(id='i1', pre='What about ', post=' the door open for the cat?',
  given='leave', pos='动词', point='介词后 doing', answer='leaving', diff='中考',
  hint='about 是介词——介词后面接 doing，不是不定式。',
  icpt='空格跟在介词 <b>about</b> 后面，是提议的内容，作介词的<b>宾语</b>。想想：介词后面安排动作时，用什么形式？',
  wrongs=[('leave', '形式错', '介词 about 后面接 doing：leaving'),
          ('to leave', '形式错', '介词后面不接 to do，接 doing'),
          ('left', '形式错', '介词后面接 doing，不用过去式')],
  clues=['介词 about + doing', 'leave → leaving（去 e 加 -ing）'],
  cheat=[('非谓语', [2])],
  partPre=('pred', '提议句型'), blankLabel='介词宾语位置', postC='obj', postLabel='动名词的宾语')

assert len(Q) == 50, len(Q)

if __name__ == '__main__':
    recs = build_records('b11', 1101, Q)
    check(recs)
    dump(recs, 'batch-11.json')
