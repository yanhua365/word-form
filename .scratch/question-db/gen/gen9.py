#!/usr/bin/env python3
"""批 9（batch-9.json，10 票）：AI 补产 50 题，叶缺口优先（过去分词/将来时/派生/不规则复数等）。
批内配比 15 基础 : 35 中考。variantGroup 从 901 起。"""

import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import build_records, check, dump

Q = []


def q(**kw):
    Q.append(kw)


# ============ 过去分词（被动 / 完成）×4 ============
q(id='pp1', pre='These photos ', post=' by my father ten years ago.',
  given='take', pos='动词', point='过去分词（被动 / 完成）', answer='were taken', diff='中考',
  hint='photos 与 take 是被动关系（照片是"被拍"的），ten years ago 定了过去——be 的过去式 + 过去分词。',
  icpt='空格在主语 <b>These photos</b> 后面充当<b>谓语</b>，句末 by my father 点明了动作的执行者。想想：主语是动作的承受者时，谓语该是什么结构？',
  wrongs=[('took', '形式错', 'photos 与 take 是被动关系（照片被人拍），要用被动语态'),
          ('was taken', '形式错', 'photos 是复数，be 动词要用 were'),
          ('were taking', '形式错', '这是被动关系，不用进行时')],
  clues=['photos 是"被拍"的 → 被动 be + done', 'ten years ago → 一般过去时 → were taken'],
  cheat=[('动词', [6, 3])],
  parts=[('These photos', 'subj', '主语'), {'blank': True, 'label': '谓语位置'},
         ('by my father ten years ago.', 'adv', 'by 短语')])

q(id='pp2', pre='A new library ', post=' in our school last year.',
  given='build', pos='动词', point='过去分词（被动 / 完成）', answer='was built', diff='中考',
  hint='library 是"被建"的，last year 定了过去——was + built（build 的过去分词）。',  # noqa: E501
  icpt='空格在主语 <b>A new library</b> 后面充当<b>谓语</b>。想想：图书馆自己不会"建造"，主语是动作的承受者时，谓语该怎么搭？',
  wrongs=[('built', '拼写错', '漏了 be 动词：被动语态要 be + 过去分词'),
          ('was building', '形式错', '图书馆是被建的，这是被动关系，不用进行时'),
          ('is built', '形式错', 'last year 是过去时间，要用过去时的被动')],
  clues=['library 与 build 是被动关系 → be + built', 'last year → 一般过去时 → was built'],
  cheat=[('动词', [6, 3])])

q(id='pp3', pre='I have already ', post=' my homework.',
  given='finish', pos='动词', point='过去分词（被动 / 完成）', answer='finished', diff='中考',
  hint='have 后面站过去分词——"已经做完"作业了。',
  icpt='空格跟在 <b>have</b> 后面——have 已经站在谓语位置，空格里的动作跟它一起构成完成时。想想：have 后面该站着动词的哪一种形式？',
  wrongs=[('finish', '形式错', 'have 后面接过去分词，构成完成时'),
          ('finishing', '形式错', '完成时里不用 -ing 形式'),
          ('did', '形式错', 'have 后面不接过去式')],
  clues=['have + 过去分词 → 完成时', 'finish → finished'],
  cheat=[('动词', [6])])

q(id='pp4', pre='The Great Wall ', post=' by many foreign visitors every year.',
  given='visit', pos='动词', point='过去分词（被动 / 完成）', answer='is visited', diff='中考',
  hint='长城是"被参观"的，every year 是现在的习惯——is + visited。',
  icpt='空格在主语 <b>The Great Wall</b> 后面充当<b>谓语</b>，by many foreign visitors 点出动作执行者。想想：主语是动作的承受者、时间又是 every year 时，谓语该是什么结构？',
  wrongs=[('visits', '形式错', '长城与 visit 是被动关系（被人参观），要用被动语态'),
          ('is visiting', '形式错', '这是被动关系，不用进行时'),
          ('visited', '拼写错', '漏了 be 动词：被动语态要 be + 过去分词')],
  clues=['长城是被参观的 → 被动 be + done', 'every year → 一般现在时 → is + visited'],
  cheat=[('动词', [6])])

# ============ 一般将来时 ×4 ============
q(id='fut1', pre='There ', post=' a basketball match on TV tonight.',
  given='be', pos='动词', point='一般将来时', answer='will be', diff='基础',
  hint='tonight 是还没发生的时间——There be 句型搬进将来时：will be。',
  icpt='空格是 <b>There be</b> 句型的谓语位置，tonight 把这件事放在了还没发生的时间里。想想：will 后面的 be 该保持什么样子？',
  wrongs=[('is', '形式错', 'tonight 是将来时间，要用一般将来时'),
          ('will is', '拼写错', 'will 后面接动词原形 be：will be'),
          ('was', '形式错', 'tonight 是将来时间，不用过去时')],
  clues=['tonight → 一般将来时', 'will + be 原形 → will be'],
  cheat=[('动词', [4])])

q(id='fut2', pre='Look at the dark clouds in the sky. It ', post=' soon.',
  given='rain', pos='动词', point='一般将来时', answer='is going to rain', diff='中考',
  hint='乌云密布——眼看就要下雨，用 be going to 表示"有迹象、马上要发生"。',
  icpt='空格在主语 <b>It</b> 后面充当<b>谓语</b>，dark clouds 是判断的依据。想想：有迹象表明马上要发生的事，常用什么结构来说？',
  wrongs=[('rains', '形式错', '眼看就要下雨是将来的事，要用 be going to 结构'),
          ('is going to raining', '拼写错', 'going to 后面接动词原形：going to rain'),
          ('will raining', '拼写错', 'will 后面接动词原形：will rain')],
  clues=['有迹象（乌云密布）→ be going to do', 'It 三单 → is going to rain'],
  cheat=[('动词', [4])])

q(id='fut3', pre='—What are your plans for the summer holiday?—I ', post=' with them for two weeks.',
  given='stay', pos='动词', point='一般将来时', answer='am going to stay', diff='中考',
  hint='问句问的是 holiday plans——事先打算好的安排，用 be going to。',
  icpt='空格在主语 <b>I</b> 后面充当<b>谓语</b>，问句问的是 holiday plans——事先的打算。想想：打算好要做的事，常用什么结构？',
  wrongs=[('stay', '形式错', 'plans 是将来的安排，要用将来时'),
          ('stayed', '形式错', '假期还没开始，不用过去时'),
          ('am going to staying', '拼写错', 'going to 后面接动词原形：going to stay')],
  clues=['假期安排（事先打算）→ be going to do', 'I → am going to stay'],
  cheat=[('动词', [4])])

q(id='fut4', pre='Tom says he ', post=' me with my maths this weekend.',
  given='help', pos='动词', point='一般将来时', answer='will help', diff='基础',
  hint='this weekend 是还没到来的时间——will + 动词原形。',
  icpt='空格在主语 <b>he</b> 后面充当<b>谓语</b>，this weekend 把动作放在了将来。想想：表示"到时候会做"，动词前常加什么？',
  wrongs=[('helps', '形式错', 'this weekend 是将来时间，要用一般将来时'),
          ('helped', '形式错', '周末还没到，不用过去时'),
          ('will helps', '拼写错', 'will 后面接动词原形：will help')],
  clues=['this weekend → 一般将来时', 'will + help 原形 → will help'],
  cheat=[('动词', [4])])

# ============ 派生（名词↔动词↔形容词）×4 ============
q(id='der1', pre='Mo Yan is a famous ', post='. He has written many good books.',
  given='write', pos='动词', point='派生（名词↔动词↔形容词）', answer='writer', diff='中考',
  hint='空格在 a famous 后面站中心词，指"写书的人"——write 加 -er 变名词。',
  icpt='空格跟在 <b>a famous</b> 后面——famous 是形容词，它后面的词是这句话要说明的中心，指"写书的人"。想想：动词 write 要变成指"人"的名词，该走哪条派生路？',
  wrongs=[('write', '形式错', 'a famous 后面要站名词中心词，write 要变成名词'),
          ('writing', '形式错', '这里指"写书的人"，不用 -ing 形式'),
          ('written', '形式错', 'written 是过去分词，不能指"人"')],
  clues=['指"写书的人" → 动词变名词', 'write → writer（加 -er）'],
  cheat=[('词性转换', [1])],
  partPre=('pred', '主系表'), blankLabel='表语中心词',
  postLabel='补充说明', postC='pred')

q(id='der2', pre='Every child should get a good ', post='.',
  given='educate', pos='动词', point='派生（名词↔动词↔形容词）', answer='education', diff='中考',
  hint='空格在形容词 good 后面站中心词——"教育"，educate 去e 加 -ion 变名词。',
  icpt='空格跟在形容词 <b>good</b> 后面——形容词修饰的正是这个空格里的中心词。想想：形容词后面该站着什么词性的词？educate 变名词怎么拼？',
  wrongs=[('educate', '形式错', 'good 后面要站名词，educate 要变成名词'),
          ('educating', '形式错', '这里指"教育"这件事本身，用 -ion 名词'),
          ('educated', '形式错', '过去分词不作这句话的中心词')],
  clues=['good 后面接名词中心词', 'educate → education（去 e 加 -ion）'],
  cheat=[('词性转换', [1])])

q(id='der3', pre='We are proud of the ', post=' of our country in recent years.',
  given='develop', pos='动词', point='派生（名词↔动词↔形容词）', answer='development', diff='中考',
  hint='the 空格 of our country 中间站名词中心词——"发展"，develop 加 -ment 变名词。',
  icpt='空格前面是 <b>the</b>、后面跟着 of science——"the + 空格 + of" 结构里，空格要站一个名词中心词。想想：动词 develop 变名词，该加什么后缀？',
  wrongs=[('develop', '形式错', 'the 后面要站名词，develop 要变成名词'),
          ('developing', '形式错', '这里指"发展"这件事本身，用 -ment 名词'),
          ('developed', '形式错', '过去分词不作这句话的中心名词')],
  clues=['the + 名词 + of → develop 变名词', 'develop → development（加 -ment）'],
  cheat=[('词性转换', [1])],
  partPre=('pred', '状语'), blankLabel='名词中心词',
  postLabel='of 短语 + 主句', postC='adv')

q(id='der4', pre='It is ', post=' to swim in the river alone.',
  given='danger', pos='名词', point='派生（名词↔动词↔形容词）', answer='dangerous', diff='基础',
  hint='It is + 形容词 + to do 句型——空格站表语，说明"危险"。danger 加 -ous 变形容词。',
  icpt='空格紧跟在 <b>It is</b> 后面，后面又接 to swim——这个句型里空格站在表语位置，说明游泳"怎么样"。想想：名词 danger 变成说明性质的词，该怎么变？',
  wrongs=[('danger', '形式错', 'It is 后面要说明"什么样的"，danger 要变成形容词'),
          ('dangers', '形式错', '这里不用复数名词作表语'),
          ('dangerously', '形式错', '这里作表语说明性质，不用副词')],
  clues=['It is + 表语 + to do → 用形容词', 'danger → dangerous（加 -ous）'],
  cheat=[('词性转换', [0])],
  partPre=('pred', '主系表'), blankLabel='表语位置', postC='pred', postLabel='真正主语')

# ============ 单复数（不规则）×3 ============
q(id='irp1', pre='How many ', post=' doctors are there in that hospital?',
  given='woman', pos='名词', point='单复数（不规则）', answer='women', diff='中考',
  hint='woman 修饰复数 doctors 时也要用复数形——woman 的复数是不规则的 women。',
  icpt='空格在 <b>How many</b> 后面——many 修饰可数名词复数；空格修饰 doctors，跟着一起变复数。想想：woman 的复数怎么拼？',
  wrongs=[('womans', '拼写错', 'woman 的复数是不规则的：women，不是 womans'),
          ('woman', '形式错', 'How many 后面接复数；修饰复数 doctors 也要用复数形'),
          ('womens', '拼写错', 'women 本身已是复数，不再加 s')],
  clues=['How many → 复数', 'woman → women（不规则复数，修饰复数名词时也用它）'],
  cheat=[('名词', [4, 7])],
  partPre=('attrib', '定语'), blankLabel='定语（复数）')

q(id='irp2', pre='Brush your ', post=' twice a day to keep them white and strong.',
  given='tooth', pos='名词', point='单复数（不规则）', answer='teeth', diff='中考',
  hint='句末的 them 指的是刷牙的对象——不止一颗，tooth 的复数是不规则的 teeth。',
  icpt='空格是 <b>Brush</b> 这个动作的承受对象，句末 <b>them</b> 指代它——不止一颗牙。想想：tooth 的复数怎么拼？',
  wrongs=[('tooths', '拼写错', 'tooth 的复数是不规则的：teeth'),
          ('teeths', '拼写错', 'teeth 本身已是复数，不再加 s'),
          ('tooth', '形式错', '后面的 them 指复数——不止一颗牙')],
  clues=['them 指代刷牙对象 → 复数', 'tooth → teeth（不规则复数）'],
  cheat=[('名词', [7])],
  partPre=('pred', '谓语'), blankLabel='宾语中心词',
  postLabel='目的状语', postC='adv')

q(id='irp3', pre='How many ', post=' are there in your family?',
  given='person', pos='名词', point='单复数（不规则）', answer='people', diff='基础',
  hint='How many 后面接复数——person 的复数是特殊形式 people。',
  icpt='空格跟在 <b>How many</b> 后面——many 修饰可数名词复数，空格是 there be 句型的真正主语。想想：person 的复数是什么？',
  wrongs=[('persons', '形式错', 'person 的常用复数是特殊形式 people'),
          ('people', '形式错', 'people 本身就是复数，不再加 s')][:0] + [
      ('peoples', '拼写错', 'people 本身已是复数，不再加 s'),
      ('person', '形式错', 'How many 后面接复数名词')],
  clues=['How many → 复数名词', 'person → people（特殊复数）'],
  cheat=[('名词', [4, 7])],
  partPre=('attrib', '引导词'), blankLabel='真正主语')

# ============ 现在进行时 ×3 ============
q(id='pre1', pre='Listen! The girl over there ', post=' an English song.',
  given='sing', pos='动词', point='现在进行时', answer='is singing', diff='基础',
  hint='Listen! 提示此刻正在发生；the girl 是单数 → is + singing。',
  icpt='空格在主语 <b>The girl</b> 后面充当<b>谓语</b>，句首的 Listen! 把动作拉到了此刻。想想：正在发生的动作，谓语该是什么结构？',
  wrongs=[('sings', '形式错', 'Listen! 提示动作正在发生，要用进行时'),
          ('singing', '形式错', '进行时里缺 be 动词搭伴，不能只用 -ing 形式'),
          ('sang', '形式错', '听见的歌声是此刻正在唱的，不用过去时')],
  clues=['Listen! → 现在进行时', 'the girl 单数 → is + singing'],
  cheat=[('动词', [3])])

q(id='pre2', pre='—Where is Tom?—He ', post=' his bike in the garden.',
  given='wash', pos='动词', point='现在进行时', answer='is washing', diff='中考',
  hint='答句说的是 Tom 此刻正在做的事——is + washing。',
  icpt='空格在主语 <b>He</b> 后面充当<b>谓语</b>，问句问"在哪"，答句说的正是他此刻在做的事。想想：回答"正在做什么"，谓语该是什么结构？',
  wrongs=[('washes', '形式错', '答句说的是此刻正在做的事，要用进行时'),
          ('washed', '形式错', '问的是现在在哪、在做什么，不用过去时'),
          ('is wash', '拼写错', '进行时里动词要加 -ing：is washing')],
  clues=['此刻正在做 → 现在进行时', 'He 三单 → is + washing'],
  cheat=[('动词', [3])])

q(id='pre3', pre="It's six o'clock in the evening. The Greens ", post=' dinner in the kitchen.',
  given='cook', pos='动词', point='现在进行时', answer='are cooking', diff='中考',
  hint='The Greens 指 Green 一家人（复数），此刻正在做饭——are + cooking。',
  icpt='空格在主语 <b>The Greens</b> 后面充当<b>谓语</b>——The Greens 是"Green 一家人"，不是一个人。想想：正在发生、主语又是复数，谓语该是什么结构？',
  wrongs=[('cooks', '形式错', 'The Greens 是一家人（复数），be 用 are，动词加 -ing'),
          ('is cooking', '形式错', 'The Greens 是复数（一家人），be 用 are'),
          ('cooked', '形式错', "It's six o'clock 说的是此刻，不用过去时")],
  clues=['此刻（六点钟）→ 现在进行时', 'The Greens 复数 → are + cooking'],
  cheat=[('动词', [3])])

# ============ 一般现在时 ×3 ============
q(id='sim1', pre='We ', post=' two English classes every morning.',
  given='have', pos='动词', point='一般现在时', answer='have', diff='基础',
  hint='every morning 是平日的习惯——一般现在时；we 是复数，动词用原形。',
  icpt='空格在主语 <b>We</b> 后面充当<b>谓语</b>，every morning 说的是每日的常规。想想：习惯性的动作、主语又是复数，动词要变形吗？',
  wrongs=[('has', '形式错', 'we 是复数主语，动词用原形 have'),
          ('had', '形式错', 'every morning 是现在的习惯，不用过去时'),
          ('having', '形式错', '这里没有 be 动词搭伴，不能用 -ing 形式')],
  clues=['every morning → 一般现在时', 'we 复数 → have 原形'],
  cheat=[('动词', [3])])

q(id='sim2', pre='—What ', post=' those on the table?—Apples.',
  given='be', pos='动词', point='一般现在时', answer='are', diff='中考',
  hint='问的是眼前这些东西是什么——一般现在时；those 是复数 → are。',
  icpt='空格是问句的<b>谓语</b>，主语 <b>those</b> 指着桌上的东西、是复数。想想：those 后面的 be 该用哪一个？',
  wrongs=[('is', '形式错', 'those 是复数，be 用 are'),
          ('was', '形式错', '问的是眼前的东西，不用过去时'),
          ('be', '形式错', '主语 those 是复数，be 要变成 are')],
  clues=['一般现在时（问眼前事物）', 'those 复数 → are'],
  cheat=[('动词', [3])])

q(id='sim3', pre='I ', post=' lunch at school from Monday to Friday.',
  given='have', pos='动词', point='一般现在时', answer='have', diff='中考',
  hint='from Monday to Friday 说的是每周的常规——一般现在时；I 后面动词用原形。',
  icpt='空格在主语 <b>I</b> 后面充当<b>谓语</b>，from Monday to Friday 说的是每周的固定安排。想想：主语是 I 时，一般现在时的动词要变形吗？',
  wrongs=[('has', '形式错', '主语是 I，动词用原形 have'),
          ('had', '形式错', '说的是每周的常规，不用过去时'),
          ('am having', '形式错', '常规安排不用进行时')],
  clues=['from Monday to Friday → 一般现在时', 'I → have 原形'],
  cheat=[('动词', [3])])

# ============ 过去进行时 ×3 ============
q(id='pa1', pre='—I called you at eight last night, but you didn\'t pick it up.—Sorry, I ', post=' a shower then.',
  given='take', pos='动词', point='过去进行时', answer='was taking', diff='中考',
  hint='at eight last night 是过去的一个时间点——那一刻我正在洗澡。',
  icpt='空格在主语 <b>I</b> 后面充当<b>谓语</b>，then 回指 at eight last night 那一刻。想想：过去某一刻正在进行的动作，谓语该是什么结构？',
  wrongs=[('took', '形式错', '说的是那一刻"正在"洗澡，要用过去进行时'),
          ('am taking', '形式错', '时间在 last night，不用现在进行时'),
          ('was take', '拼写错', '过去进行时里动词加 -ing：was taking')],
  clues=['at eight last night（过去时点）→ 过去进行时', 'I → was + taking'],
  cheat=[('动词', [5])],
  parts=[('—I called you at eight last night, but you didn\'t pick it up.—Sorry, I', 'pred', '对话余部 + 主语'),
         {'blank': True, 'label': '谓语位置'},
         ('a shower then.', 'obj', '宾语 + 时点回指')])

q(id='pa2', pre='While my mother ', post=', I was doing my homework.',
  given='cook', pos='动词', point='过去进行时', answer='was cooking', diff='中考',
  hint='while 引导的从句说"做饭正在进行的过程中"——过去进行时。',
  icpt='空格在 <b>While</b> 引导的从句里充当从句的<b>谓语</b>——while 说的是"做饭进行的同时"。想想：主句动作发生时正在进行的另一件事，用什么时态？',
  wrongs=[('cooked', '形式错', 'while 强调"正在进行的过程中"，用过去进行时'),
          ('is cooking', '形式错', '主句是过去的事，从句跟着用过去进行时'),
          ('was cook', '拼写错', '过去进行时里动词加 -ing：was cooking')],
  clues=['while（正在进行的同时）→ 过去进行时', 'my mother 三单 → was + cooking'],
  cheat=[('动词', [5])],
  partPre=('subj', '从句主语'), blankLabel='从句谓语位置', postC='pred', postLabel='主句')

q(id='pa3', pre='They ', post=' for the school bus when it began to rain.',
  given='wait', pos='动词', point='过去进行时', answer='were waiting', diff='中考',
  hint='when it began to rain——雨下起来那一刻，他们正在等车。',
  icpt='空格在主语 <b>They</b> 后面充当<b>谓语</b>，when 从句点出了"雨下起来"那一刻。想想：过去某刻正在进行的动作，主语又是复数，谓语该是什么结构？',
  wrongs=[('waited', '形式错', 'when 从句点的是那一刻正在进行的动作，用过去进行时'),
          ('are waiting', '形式错', 'began 是过去的事，不用现在进行时'),
          ('were wait', '拼写错', '过去进行时里动词加 -ing：were waiting')],
  clues=['when it began to rain（过去时点）→ 过去进行时', 'They 复数 → were + waiting'],
  cheat=[('动词', [5])])

# ============ 不定式作宾语 ×3 ============
q(id='inf1', pre='The Greens decided ', post=' to Dalian for the summer holiday.',
  given='move', pos='动词', point='不定式作宾语', answer='to move', diff='中考',
  hint='decide 后面接带 to 的不定式作宾语——"决定搬到"大连。',
  icpt='空格跟在 <b>decided</b> 后面——decided 已是谓语，空格是它安排的另一个动作，作<b>宾语</b>。想想：decide 这类动词后面安排动作时，常用什么形式？',
  wrongs=[('move', '形式错', 'decide 后面接带 to 的不定式：decide to do'),
          ('moving', '形式错', 'decide 后面不接 doing，接 to do'),
          ('moved', '形式错', '不定式不作过去式')],
  clues=['decide → decide to do（不定式作宾语）', 'decided to move to Dalian'],
  cheat=[('非谓语', [3])],
  partPre=('pred', '谓语'), blankLabel='宾语位置', postC='adv', postLabel='目的 + 时间')

q(id='inf2', pre='The children are hoping ', post=' snow before the Spring Festival.',
  given='see', pos='动词', point='不定式作宾语', answer='to see', diff='中考',
  hint='hope 后面接带 to 的不定式作宾语——"盼着看到"雪。',
  icpt='空格跟在 <b>hoping</b> 后面——hope 已是谓语的核心，空格是它盼着的另一件事，作<b>宾语</b>。想想：hope 后面安排动作时，常用什么形式？',
  wrongs=[('see', '形式错', 'hope 后面接带 to 的不定式：hope to do'),
          ('seeing', '形式错', 'hope 后面不接 doing，接 to do'),
          ('saw', '形式错', '盼的是还没发生的事，不用过去式')],
  clues=['hope → hope to do（不定式作宾语）', 'hoping to see snow'],
  cheat=[('非谓语', [3])])

q(id='inf3', pre='Our teacher often tells us ', post=' more English after class.',
  given='speak', pos='动词', point='不定式作宾语', answer='to speak', diff='中考',
  hint='tell sb to do sth——"叫我们多说英语"，空格站不定式。',
  icpt='空格前面是 <b>tells us</b>——"叫某人做某事"的结构里，空格是那个被安排的动作。想想：tell sb 后面安排动作，用什么形式开头？',
  wrongs=[('speak', '形式错', 'tell sb to do sth：要加 to'),
          ('speaking', '形式错', 'tell sb 后面不接 doing，接 to do'),
          ('spoke', '形式错', 'often 说的是常规，也不是过去的事')],
  clues=['tell sb to do sth → to speak', 'tell us to speak more English'],
  cheat=[('非谓语', [3])],
  partPre=('pred', '谓语 + 宾语'), blankLabel='宾补位置')

# ============ 形容词变副词 ×2 ============
q(id='adv1', pre='It is ', post=' impossible to finish so much work in one day.',
  given='near', pos='形容词', point='形容词变副词', answer='nearly', diff='中考',
  hint='空格修饰的是形容词 impossible（"几乎不可能"的程度）——near 加 -ly 变副词。',
  icpt='空格紧跟在 <b>It is</b> 后面，但它修饰的不是主语——它说明的是后面 impossible 的程度。想想：修饰形容词该是什么词性的词？',
  wrongs=[('near', '形式错', '修饰形容词 impossible 要用副词：near → nearly'),
          ('nearlier', '拼写错', 'near 变副词直接加 -ly：nearly，不是比较级'),
          ('nearness', '形式错', '-ness 变出的是名词，这里要修饰形容词')],
  clues=['修饰形容词 impossible → 副词', 'near → nearly（直加 -ly）'],
  cheat=[('副词', [0])],
  partPre=('pred', '主系表'), blankLabel='状语位置',
  parts=[('It is', 'pred', '主系表'), {'blank': True, 'label': '状语位置'},
         ('impossible', 'obj', '表语中心词'),
         ('to finish so much work in one day.', 'adv', '真正主语')])

q(id='adv2', pre='He fell off the bike, but ', post=', he was not badly hurt.',
  given='lucky', pos='形容词', point='形容词变副词', answer='luckily', diff='中考',
  hint='空格修饰整个后半句（"幸运的是"）——lucky 变 y 为 i 加 -ly。',
  icpt='空格用逗号隔开、后面跟着整句话——它评论的是"他没伤得太重"这件整事。想想：修饰整句、表达"幸运的是"，lucky 该变成什么形式？',
  wrongs=[('lucky', '形式错', '修饰整句要用副词：lucky → luckily'),
          ('luck', '形式错', 'luck 是名词，这里要修饰整句'),
          ('luckyly', '拼写错', 'lucky 变 y 为 i 再加 -ly：luckily')],
  clues=['修饰整句 → 副词', 'lucky → luckily（变 y 为 i 加 -ly）'],
  cheat=[('副词', [0])],
  parts=[('He fell off the bike, but', 'pred', '转折 + 前半句'), {'blank': True, 'label': '句首状语'},
         (', he was not badly hurt.', 'pred', '被修饰的整句')])

# ============ 修饰实义动词 ×1 ============
q(id='man1', pre='Our new classmate always speaks ', post=' to both teachers and students.',
  given='polite', pos='形容词', point='修饰实义动词', answer='politely', diff='基础',
  hint='空格说明 speaks 说得怎么样——修饰动作，polite 加 -ly 变副词。',
  icpt='空格跟在谓语动词 <b>speaks</b> 后面，说明说话的方式。想想：修饰动作该是形容词还是别的词性的词？',
  wrongs=[('polite', '形式错', '修饰动词 speaks 要用副词：polite → politely'),
          ('politer', '形式错', '这里没有比较对象，不用比较级'),
          ('impolite', '形式错', '这里说明说话方式得体，不用否定前缀')],
  clues=['修饰动词 speaks → 副词', 'polite → politely（直加 -ly）'],
  cheat=[('副词', [0])],
  partPre=('subj', '主语 + 频度状语'), blankLabel='状语位置',
  postLabel='对象', postC='adv')

# ============ 比较级 ×2 ============
q(id='cmp1', pre='This shirt is too small for me. Could you show me a ', post=' one?',
  given='big', pos='形容词', point='比较级', answer='bigger', diff='基础',
  hint='"太小"是想换一件"更大"的——big 双写 g 加 -er。',
  icpt='空格紧贴在名词 <b>one</b> 前面作<b>定语</b>，前一句"太小"点出了比较的方向。想想：想表达"更大一点"，big 该怎么变？',
  wrongs=[('big', '形式错', '前一句说"太小"——想换更大的，用比较级 bigger'),
          ('biger', '拼写错', 'big 双写 g 再加 -er：bigger'),
          ('biggest', '形式错', '这里只和手边这件比，不用最高级')],
  clues=['想要"更大"的比较 → 比较级', 'big → bigger（双写 g 加 -er）'],
  cheat=[('形容词', [1, 2])],
  partPre=('pred', '请求 + 宾语'), blankLabel='定语位置', postC='obj', postLabel='宾语中心词')

q(id='cmp2', pre='In Tianjin spring is much ', post=' than summer.',
  given='cool', pos='形容词', point='比较级', answer='cooler', diff='中考',
  hint='than 点出比较对象——cool 直接加 -er。',
  icpt='空格站在 <b>is</b> 后面作<b>表语</b>，后面跟着 than summer——比较的标志词。想想：than 前面的形容词该用什么形式？',
  wrongs=[('cool', '形式错', 'than 点出比较，用比较级 cooler'),
          ('coolest', '形式错', 'than 是两两比较，不用最高级'),
          ('more cooler', '拼写错', 'cool 的比较级直接加 -er：cooler')],
  clues=['than → 比较级', 'cool → cooler（直加 -er）'],
  cheat=[('形容词', [2, 3])],
  partPre=('subj', '主语 + 地点'), blankLabel='表语位置')

# ============ 最高级 ×2 ============
q(id='sup1', pre='The Changjiang River is the ', post=' river in China.',
  given='long', pos='形容词', point='最高级', answer='longest', diff='基础',
  hint='the + 空格、in China 是比较范围（全国所有河）——用最高级 longest。',
  icpt='空格前面是 <b>the</b>、后面 in China 圈出了比较范围（全国所有的河）。想想："the + …"加范围，长 short 的形容词该用什么形式？',
  wrongs=[('long', '形式错', 'the + in China 范围，用最高级 longest'),
          ('longer', '形式错', 'in China 是三者以上的范围，用最高级不用比较级'),
          ('most long', '拼写错', 'long 的最高级直接加 -est：longest，不用 most')],
  clues=['the + in China 范围 → 最高级', 'long → longest（直接加 -est）'],
  cheat=[('形容词', [4])],
  partPre=('subj', '主语 + 系动词'), blankLabel='表语位置')

q(id='sup2', pre='December is the ', post=' month of the year in the north.',
  given='cold', pos='形容词', point='最高级', answer='coldest', diff='基础',
  hint='the + 空格、of the year 圈出十二个月的范围——用最高级 coldest。',
  icpt='空格前面是 <b>the</b>、后面 of the year 圈出了十二个月的比较范围。想想："the + …"加范围，cold 该用什么形式？',
  wrongs=[('colder', '形式错', 'of the year 是十二个月的范围，用最高级'),
          ('cold', '形式错', 'the + 范围里挑"最冷"的月份，用最高级 coldest'),
          ('most cold', '拼写错', 'cold 的最高级直接加 -est：coldest，不用 most')],
  clues=['the + of the year 范围 → 最高级', 'cold → coldest（直接加 -est）'],
  cheat=[('形容词', [4])],
  partPre=('subj', '主语 + 系动词'), blankLabel='定语位置')

# ============ 副词比较级 / 最高级 ×2 ============
q(id='acp1', pre='Tom gets up ', post=' than his brother, so he never misses the school bus.',
  given='early', pos='副词', point='副词比较级 / 最高级', answer='earlier', diff='中考',
  hint='than 前后比的是"起床"这个动作——early 是副词，变 y 为 i 加 -er。',
  icpt='空格说明 <b>gets up</b> 起床起得怎么样——修饰的是动作，后面还有 than 比出高下。想想：修饰动作、又两两相比，early 该用什么形式？',
  wrongs=[('early', '形式错', 'than 点出比较，副词用比较级 earlier'),
          ('earliest', '形式错', 'than 是两两比较，用比较级不用最高级'),
          ('more early', '拼写错', 'early 的副词比较级是变 y 为 i 加 -er：earlier')],
  clues=['修饰动作 gets up → 副词', 'than → 副词比较级', 'early → earlier（y → i 加 -er）'],
  cheat=[('副词', [2])],
  partPre=('subj', '主语 + 谓语'), blankLabel='状语位置')

q(id='acp2', pre='Lily did ', post=' than her older sister in the high jump.',
  given='well', pos='副词', point='副词比较级 / 最高级', answer='better', diff='中考',
  hint='修饰动作 did、又有 than——well 的比较级是不规则的 better。',
  icpt='空格说明 <b>did</b>（跳高跳得）怎么样——修饰动作，than 又点出比较对象。想想：well 比较时变成什么词？',
  wrongs=[('well', '形式错', 'than 点出比较，用比较级 better'),
          ('gooder', '拼写错', 'well / good 的比较级是不规则的 better'),
          ('best', '形式错', 'than 是两两比较，不用最高级')],
  clues=['修饰动作 did → 副词', 'than → 比较级', 'well → better（不规则）'],
  cheat=[('副词', [2])],
  partPre=('subj', '主语 + 谓语'), blankLabel='状语位置')

# ============ 基数词变序数词 ×2 ============
q(id='num1', pre="Today is my grandfather's ", post=' birthday. He is seventy years old.',
  given='seventy', pos='数词', point='基数词变序数词', answer='seventieth', diff='中考',
  hint='"第七十个生日"——seventy 变序数词：变 y 为 i 加 -eth。',
  icpt='空格紧贴在名词 <b>birthday</b> 前面，说明"第几个生日"，充当<b>定语</b>。想想：表示"第七十"这种顺序，seventy 怎么变？',
  wrongs=[('seventy', '形式错', '"第七十个生日"表顺序，用序数词 seventieth'),
          ('seventyth', '拼写错', 'seventy 变序数词要变 y 为 i 加 -eth：seventieth'),
          ('seventies', '形式错', '序数词不加 s')],
  clues=['"第七十个生日" → 序数词', 'seventy → seventieth（y → i 加 -eth）'],
  cheat=[('数词', [0, 2])],
  partPre=('pred', '系表结构 + 定语'), blankLabel='定语位置', postC='obj', postLabel='宾语中心词')

q(id='num2', pre='Anna won ', post=' prize in the school art show.',
  given='one', pos='数词', point='基数词变序数词', answer='first', diff='中考',
  hint='"得了一等奖/第一名"——one 变序数词是不规则的 first。',
  icpt='空格紧贴在名词 <b>prize</b> 前面，说明"第几名"的奖，充当<b>定语</b>。想想：表示"第一名"这种顺序，one 怎么变？',
  wrongs=[('one', '形式错', '"第一名"表顺序，用序数词 first'),
          ('oneth', '拼写错', 'one 的序数词是不规则的 first'),
          ('firstly', '拼写错', 'firstly 是副词"首先"，这里要序数词 first')],
  clues=['"第一名" → 序数词', 'one → first（不规则）'],
  cheat=[('数词', [0, 2])],
  partPre=('pred', '主谓结构'), blankLabel='定语位置', postC='obj', postLabel='宾语中心词')

# ============ the + 序数词表"第几" ×1 ============
q(id='ord1', pre='September is the ', post=' month of the year.',
  given='nine', pos='数词', point='the + 序数词表"第几"', answer='ninth', diff='中考',
  hint='the 后面表"第九个月"——nine 变序数词是不规则的 ninth（去 e 加 th）。',
  icpt='空格前面是 <b>the</b>——"the + 序数词"表示"第几"，空格紧贴在名词 month 前面作<b>定语</b>。想想：the 后面表顺序的词形，nine 怎么变？',
  wrongs=[('nine', '形式错', 'the 后面表"第九个"，用序数词 ninth'),
          ('nineth', '拼写错', 'nine 去 e 再加 th：ninth（不是 nineth）'),
          ('nines', '形式错', '序数词不加 s：ninth')],
  clues=['the + 序数词 = 第几', 'nine → ninth（去 e 加 th）'],
  cheat=[('数词', [0, 2])],
  partPre=('subj', '主语 + 系动词'), blankLabel='定语位置')

# ============ 三单（主谓一致）×1 ============
q(id='tri1', pre='My cousin ', post=' to school by bike every day.',
  given='go', pos='动词', point='三单（主谓一致）', answer='goes', diff='中考',
  hint='every day 是现在的习惯；my cousin 是第三人称单数——go 加 -es。',
  icpt='空格在主语 <b>My cousin</b> 后面充当<b>谓语</b>——every day 说的是每日习惯，主语是"他"。想想：第三人称单数做主语、一般现在时，动词怎么变？',
  wrongs=[('go', '形式错', 'my cousin 是第三人称单数，一般现在时动词加 -es'),
          ('gos', '拼写错', 'go 以 o 结尾，加 -es：goes'),
          ('went', '形式错', 'every day 是现在的习惯，不用过去时')],
  clues=['my cousin 三单 + 一般现在时 → 动词加 -es', 'go → goes'],
  cheat=[('动词', [2, 3])])

# ============ 单复数（规则）×1 ============
q(id='plu1', pre='How many ', post=' do you need for the picnic?',
  given='tomato', pos='名词', point='单复数（规则）', answer='tomatoes', diff='中考',
  hint='How many 后面接复数——tomato 以 o 结尾，复数加 -es。',
  icpt='空格跟在 <b>How many</b> 后面——many 修饰可数名词复数，空格是 need 的<b>宾语</b>中心词。想想：How many 后面该站着什么形式？tomato 的复数怎么拼？',
  wrongs=[('tomato', '形式错', 'How many 后面接复数名词'),
          ('tomatos', '拼写错', 'tomato 以 o 结尾，复数加 -es：tomatoes'),
          ('much tomatoes', '形式错', 'much 修饰不可数名词；How many 后面才接可数复数')],
  clues=['How many → 复数名词', 'tomato → tomatoes（o 结尾加 -es）'],
  cheat=[('名词', [4])],
  partPre=('attrib', '引导词'), blankLabel='宾语中心词')

# ============ 所有格 · 's/of ×1 ============
q(id='pos1', pre='Do you know the girl over there? She is a friend of my ', post='.',
  given='sister', pos='名词', point="所有格 · 's/of", answer="sister's", diff='中考',
  hint="「我姐姐的一位朋友」——a friend of my sister's，sister 加 's。",
  icpt='空格跟在 <b>of my</b> 后面——"a friend of + 某人的"结构里，"某人"要带上所有格的尾巴。想想："某某的"这种所属关系，名词该怎么变？',
  wrongs=[('sister', '形式错', "a friend of my … 结构里要用所有格：sister 加 's"),
          ('sisters', '形式错', "这里不是复数问题，是所属关系：sister 加 's"),
          ("sisters'", '拼写错', "sister 是单数，所有格直接加 's：sister's")],
  clues=['a friend of my … → 名词所有格', "sister → sister's"],
  cheat=[('名词', [8])],
  partPre=('pred', '问句 + 主系表'), blankLabel='of 短语内的所有格', postC='obj', postLabel='of 短语')

# ============ 代词 4 叶各 ×1 ============
q(id='pr11', pre='Miss Yang is very kind. She often helps ', post=' with our lessons.',
  given='we', pos='代词', point='主格 / 宾格', answer='us', diff='基础',
  hint='helps 是动词——动词后面的人称代词要用宾格：we → us。',
  icpt='空格跟在谓语动词 <b>helps</b> 后面，是"帮助"的对象，充当<b>宾语</b>。想想：动词后面的人称代词用什么格？',
  wrongs=[('we', '形式错', 'helps 后面作宾语，we 要变宾格 us'),
          ('our', '形式错', 'our 是形容词性物主代词，后面要接名词；这里空格本身是宾语'),
          ('ours', '形式错', 'ours 是名词性物主代词，不作动词宾语')],
  clues=['动词 helps 后 → 宾格', 'we → us'],
  cheat=[('代词', [0, 1])])

q(id='pr21', pre='The children are cleaning ', post=' classroom now.',
  given='they', pos='代词', point='形容词性物主', answer='their', diff='基础',
  hint='空格在名词 classroom 前面——"他们的"教室，they → their。',
  icpt='空格紧贴在名词 <b>classroom</b> 前面，说明这间教室属于谁。想想：名词前面表示"他们的"，they 该变成哪个词？',
  wrongs=[('them', '形式错', 'them 是宾格，作宾语用；这里要表示"他们的"'),
          ('theirs', '形式错', 'theirs 是名词性物主代词，后面不接名词'),
          ('they', '形式错', 'they 是主格，不作定语；表示「他们的」要变成 their')],
  clues=['名词 classroom 前面 → 形容词性物主', 'they → their'],
  cheat=[('代词', [2])],
  partPre=('subj', '主语 + 谓语'), blankLabel='定语位置', postC='obj', postLabel='宾语中心词')

q(id='pr31', pre='Your schoolbag is new, but ', post=' is old.',
  given='I', pos='代词', point='名词性物主', answer='mine', diff='基础',
  hint='空格后面没有名词、自己站主语位置——"我的（书包）"，I → mine。',
  icpt='空格自己站在<b>主语</b>位置、后面不再接名词——它要独自表示"我的书包"。想想：后面不带名词的"我的"，用哪个词？',
  wrongs=[('my', '形式错', 'my 是形容词性物主代词，后面必须接名词；这里空格独自站主语位置'),
          ('me', '形式错', 'me 是宾格，不作主语'),
          ('I', '形式错', 'I 是主格代词；后面无名词地表示「我的」，要用名词性物主 mine')],
  clues=['后面无名词、独自作主语 → 名词性物主', 'I → mine'],
  cheat=[('代词', [3])],
  partPre=('pred', '分句 + 转折'), blankLabel='主语位置')

q(id='pr41', pre='My little brother is only five, but he can dress ', post=' now.',
  given='he', pos='代词', point='反身代词', answer='himself', diff='基础',
  hint='"自己穿衣服"——主语 he 和动作对象是同一个人，用反身代词 himself。',
  icpt='空格跟在动词 <b>dress</b> 后面作<b>宾语</b>——穿衣服的主语 he 和被穿的对象是同一个人。想想：主语和宾语是同一人时，代词用什么形式？',
  wrongs=[('him', '形式错', '主语和对象是同一人，用反身代词 himself'),
          ('his', '形式错', 'his 是物主代词，后面接名词；这里空格是 dress 的宾语'),
          ('he', '形式错', 'he 是主格，不作宾语；主语与对象是同一人，用反身代词')],
  clues=['主语与宾语同一人 → 反身代词', 'he → himself'],
  cheat=[('代词', [4])],
  partPre=('subj', '主语 + 让步'), blankLabel='宾语位置')

# ============ 情态动词后接原形 ×1 ============
q(id='mod1', pre='Students must ', post=' their hands before meals.',
  given='wash', pos='动词', point='情态动词后接原形', answer='wash', diff='中考',
  hint='must 是情态动词——它后面永远站动词原形：wash 不变形。',
  icpt='空格前面是 <b>must</b>，空格在它后面充当谓语的核心，后面还带着宾语 their hands。想想：能站在情态动词后面的，是什么形式的动词？',
  wrongs=[('washes', '形式错', 'must 后面接动词原形，不加 -s'),
          ('washing', '形式错', 'must 后面接动词原形，不加 -ing'),
          ('to wash', '形式错', 'must 后面直接接原形，不加 to')],
  clues=['must 是情态动词 → 后接原形', 'wash 保持原形'],
  cheat=[('动词', [0])])

# ============ 非谓语 4 叶各 ×1 ============
q(id='ger1', pre='My grandfather enjoys ', post=' chess with his old friends.',
  given='play', pos='动词', point='动名词作宾语', answer='playing', diff='基础',
  hint='enjoy 后面固定接 doing——enjoy playing chess。',
  icpt='空格跟在 <b>enjoys</b> 后面——enjoys 已是谓语，空格是它享受的对象，作<b>宾语</b>。想想：enjoy 后面安排动作时，用什么形式？',
  wrongs=[('play', '形式错', 'enjoy 后面接 doing：enjoy doing sth'),
          ('to play', '形式错', 'enjoy 后面不接 to do，接 doing'),
          ('played', '形式错', 'enjoy 后面接 doing，不用过去式')],
  clues=['enjoy + doing', 'play → playing'],
  cheat=[('非谓语', [0])],
  partPre=('subj', '主语 + 谓语'), blankLabel='宾语位置', postC='obj', postLabel='动名词的宾语')

q(id='pur1', pre='Mike gets up early every morning ', post=' the first bus to school.',
  given='catch', pos='动词', point='表目的 to do', answer='to catch', diff='中考',
  hint='早起是手段、赶车是目的——表目的用带 to 的不定式。',
  icpt='空格跟在 <b>gets up early</b> 后面，说明早起是为了什么，是<b>目的状语</b>。想想：表示"为了做某事"，动词前该加什么？',
  wrongs=[('catch', '形式错', '表目的用带 to 的不定式：to catch'),
          ('catching', '形式错', '表目的不用 doing，用 to do'),
          ('to catching', '拼写错', 'to 后面接动词原形：to catch')],
  clues=['表目的 → to do', 'gets up early to catch the first bus'],
  cheat=[('非谓语', [1])],
  partPre=('pred', '主谓'), blankLabel='目的状语位置', postC='obj', postLabel='不定式的宾语')

q(id='i1', pre='Are you interested in ', post=' model planes?',
  given='make', pos='动词', point='介词后 doing', answer='making', diff='中考',
  hint='in 是介词——介词后面接 doing，不是不定式。',
  icpt='空格跟在介词 <b>in</b> 后面，是"感兴趣"的对象，作介词的<b>宾语</b>。想想：介词后面安排动作时，用什么形式？',
  wrongs=[('make', '形式错', '介词 in 后面接 doing：making'),
          ('to make', '形式错', '介词后面不接 to do，接 doing'),
          ('made', '形式错', '介词后面接 doing，不用过去式')],
  clues=['介词 in + doing', 'make → making（去 e 加 -ing）'],
  cheat=[('非谓语', [2])],
  partPre=('pred', '系表 + 介词'), blankLabel='介词宾语位置', postC='obj', postLabel='动名词的宾语')

assert len(Q) == 50, len(Q)

if __name__ == '__main__':
    recs = build_records('b9', 901, Q)
    check(recs)
    dump(recs, 'batch-9.json')
