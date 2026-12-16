# 13 票：pos 语义翻转——第 1 步判「空格处需要的词性」（givenPos 承接拼装机制）

Status: resolved

## 背景（用户报告）

用户以 b5-adv1（—How ___ it rained…，given heavy，answer heavily）质询：界面第 1 步问「空格处需要什么词性？」、拦截文案也把学生往「副词」上引（「修饰实义动词，该是形容词还是别的词性的词？」），但引擎只认 `pos = 形容词`（原形 heavy 的词性）——**照提示正确推理的学生被判错**。

## 根因

`pos` 的语义被 04 票的机制决定悄悄劫持了（04 票：「词性转换题 given 的 pos 填原词词性」——本意只是给拼装块定出块依据）。但 spec 初衷（word-trans-app spec.md 问题陈述与用户故事 17/18/20）与 UI 问句、icptWhy 文案全程都是「判断**空格处**需要什么词性」——机制字段与教学语义混在一格，跨词性派生题（ Glossary 第十组，given 与答案词性不同）全部踩中。

## 决定（ADR-0006）

- `pos` 字段语义翻转：= **空格处需要的词性**（答案词在空格里的词性；第 1 步判分对象、第 1 步小结「词性：X」显示值）。
- 新增 `givenPos` 字段：= **所给原形的词性**（第 3 步拼装块 TILE_SETS 出块依据、校验器「可拼出」断言依据）。旧 pos 值迁入 givenPos。
- 拼装块行为**零变化**（出块依据值不变）；引擎行为唯一变化 = 第 1 步判分对象；UI 问句与 icptWhy 文案从此与判分一致，零文案改动。
- 跨词性翻转的「答案词词性」判定**人工把关**（无词性词表可机械化；逐题过句面）。

## 数据迁移（master JSON v1 → v2，90 题翻转，逐题过句面复核）

- 形→副 52：形容词变副词 30 + 修饰实义动词 12 + 副词比较级/最高级里 given 形容词、空格修饰实义动词的 10 题（b1-acp1、b2-acp1、b3-acp1、b4-acp1、b4-acp2、b5-acp1、b5-acp2、b6-acp4、b11-acp1、b12-acp2）→ 副词。
- 派生 38：名→形 19（sunny/funny/careful/healthy/useful/dangerous/rainy/helpful/friendly/interesting/harmful…）→ 形容词；形→名 5（illness/happiness/sadness/kindness）→ 名词；动→名 14（training/development/invention/owner/writer/runners/teacher/driver）→ 名词。
- 复核不翻：b6-acp1（shirt **looks** much better——系动词后表语，保持形容词）；b8-der1（run→running，动名词按本应用口径归动词）；比较级 30 / 最高级 21 / un- 12 / 系动词后接形容词 12 全部空格词性 = 原形词性，逐一过句面确认。
- 迁移后词性分布（复核用）：动词 292 / 形容词 92 / 名词 85 / 代词 48 / 数词 24 / 副词 59 = 600（名→形 19 里含 b11-der2 interest→interesting 的 given 是动词 interest）。

## 程序改动

- `src/data/types.ts`：`pos` 注释改口径 + 新增 `givenPos: Pos`。
- `src/engine/practice.ts`：`buildTilesOf` 出块改 `TILE_SETS[q.givenPos]`（pickPos 判分、小结、picks 全不动——翻转后 `q.pos` 天然就是正确判分对象）。
- `src/engine/validate.ts`：必填字段、POS 六值检查、可拼出断言全部加上/改用 `givenPos`。
- `src/engine/bankio.ts`：`BANK_SCHEMA_VERSION` 1→2（旧 v1 批次留档文件随之不可导入——历史批次非产线，预期）；解析必填、注释模板跟进。
- `scripts/smoke.mjs`：夹具库补 givenPos + schemaVersion 2；第 1 步「先点副词」的最稀词性口径改数词（翻转后副词 59/600 不再最稀）。
- 旧 50 题夹具（tests/fixtures）随 v2 形状迁移（givenPos = 旧 pos 值）。

## 观察（不在本票修）

- b6-acp1（looks better，系动词后表语形容词）挂在「副词比较级 / 最高级」叶下——叶子归属疑错，归「比较级」叶更准；等叶子配额重排时一并处理。

## 完成口径

typecheck ✓ / tests ✓ / test:smoke ✓；600 题翻转清单逐题留痕于本票 Comments。

## Comments

### 实施留痕（2026-12-16，agent）

- 程序：types.ts（pos 注释 + givenPos）/ practice.ts buildTilesOf→TILE_SETS[q.givenPos] / validate.ts（givenPos 六值 + 可拼出按 givenPos）/ bankio.ts（schemaVersion 2、必填、模板）/ smoke.mjs（夹具 v2 + 数词最稀口径）/ tiles.ts 与 point-multi 设计文档防泄底理由更新。
- 数据：scripts/qdb-migrate-pos.mjs（幂等、显式 id 表 + 叶子规则交叉校验）→ questions.json v2 → npm run qdb:gen 重生成 questions.ts。
- 复核不翻：b6-acp1（looks better 系动词后表语）、b8-der1（run→running 动名词归动词）、比较级 30 / 最高级 21 / un- 12 / 系动词后接形容词 12 逐一过句面。
- 门禁：typecheck ✓ / tests 368/368 ✓ / test:smoke 226/226 ✓（含 file:// 断网红线）/ qdb:validate 通过 ✓。
- 文档：ADR-0006、GLOSSARY（空格词性 / 原形词性两词条）、spec.md（字段注记 + 修订行）。
- 观察项仍开放：b6-acp1 叶子归属疑错（挂在副词比较级叶），待叶子配额重排一并处理。

### 跨词性翻转清单（90 题，逐题复核）

- b1-der1｜sun→sunny｜名词→形容词｜It was a _ day yesterday, so we went to the park.
- b1-der2｜train→training｜动词→名词｜You need more _ if you want to play for the school team.
- b1-der3｜ill→illness｜形容词→名词｜His _ kept him in hospital for two weeks.
- b1-fua1｜real→really｜形容词→副词｜Her mother was _ happy when she heard the good news.
- b1-fua2｜quick→quickly｜形容词→副词｜He ran to the bus stop _ because the last bus was coming.
- b1-adv1｜careful→carefully｜形容词→副词｜We should listen to our teachers _ .
- b1-acp1｜fast→fastest｜形容词→副词｜China is developing _ of all the countries in the world.
- b1-der4｜health→healthy｜名词→形容词｜My grandpa is over seventy, but he is still very _ .
- b2-fua1｜careful→carefully｜形容词→副词｜Please write _ in the exam, or you will lose marks.
- b2-fua2｜heavy→heavily｜形容词→副词｜It rained _ last night, and the streets are still wet this morning.
- b2-fua3｜bad→badly｜形容词→副词｜Our team played _ in the match and lost it at last.
- b2-fua4｜lucky→luckily｜形容词→副词｜He worked hard all month. _ , he passed the exam at last.
- b2-adv1｜slow→slowly｜形容词→副词｜Grandpa takes a walk _ after dinner every day.
- b2-acp1｜high→higher｜形容词→副词｜Mike jumps _ than any other boy in his class.
- b2-der1｜fun→funny｜名词→形容词｜The monkeys in the zoo are so _ that everyone laughs.
- b3-fua1｜quiet→quietly｜形容词→副词｜Please speak _ in the library. Others are reading.
- b3-fua2｜careful→carefully｜形容词→副词｜He did his homework _ , so he made few mistakes.
- b3-adv1｜beautiful→beautifully｜形容词→副词｜My grandmother is seventy, but she still dances _ at the party.
- b3-acp1｜fast→faster｜形容词→副词｜—Who runs _ , Mike or Jim?—Mike. He is stronger than Jim.
- b3-der1｜care→careful｜名词→形容词｜Be _ , or you'll make the same mistake again.
- b3-der2｜develop→development｜动词→名词｜With the _ of science, our life is getting better and better.
- b3-der3｜happy→happiness｜形容词→名词｜Money can buy medicine, but it can't buy _ .
- b3-der4｜danger→dangerous｜名词→形容词｜It's _ to swim in the river alone.
- b4-fua1｜quick→quickly｜形容词→副词｜He finished the work _ and went out to play.
- b4-fua2｜polite→politely｜形容词→副词｜—What do you think of the food in this restaurant?—Delicious! And the waiters treat us _ .
- b4-adv1｜angry→angrily｜形容词→副词｜He shouted _ at his son because he told a lie.
- b4-acp1｜good→better｜形容词→副词｜—Who draws _ , Tom or Jim?—Jim. He practises every day.
- b4-acp2｜careful→more carefully｜形容词→副词｜He did his homework _ than before, so the teacher praised him.
- b4-der1｜rain→rainy｜名词→形容词｜It's a _ day today. Let's go for a picnic.
- b4-der2｜invent→invention｜动词→名词｜The _ of the computer has changed the world a lot.
- b4-der3｜sad→sadness｜形容词→名词｜He misses his hometown, and the _ in his eyes tells us everything.
- b4-der4｜help→helpful｜名词→形容词｜This dictionary is _ to middle school students.
- b5-adv1｜heavy→heavily｜形容词→副词｜—How _ it rained this early morning!—Yes. But none of the students in our class was late for school.
- b5-adv2｜happy→happily｜形容词→副词｜The children are playing _ on the playground after class.
- b5-adv3｜quiet→quietly｜形容词→副词｜Please close the door _ . The baby is sleeping in the next room.
- b5-acp1｜early→earlier｜形容词→副词｜You should get up _ tomorrow morning, or you won't catch the first train.
- b5-acp2｜slow→more slowly｜形容词→副词｜Could you please speak _ ? We can't follow you.
- b6-adv1｜hard→hardly｜形容词→副词｜—Do you think yesterday's math problem was difficult?—Yes. I could _ work it out.
- b6-adv2｜heavy→heavily｜形容词→副词｜Look, your clothes are wet through. It must be raining _ .
- b6-adv3｜quick→quickly｜形容词→副词｜The little monkey climbed up the tree _ . We all watched it from the window.
- b6-adv4｜quiet→quietly｜形容词→副词｜Grandma is sleeping, so Mary walks into the room _ .
- b6-fua1｜heavy→heavily｜形容词→副词｜Sometimes it rains _ in Xi'an in summer.
- b6-fua2｜easy→easily｜形容词→副词｜The Internet is very useful for us. We can _ find information on it.
- b6-fua3｜careful→carefully｜形容词→副词｜—Don't worry. My mother will look after your baby _ .—Thanks a lot.
- b6-fua4｜slow→slowly｜形容词→副词｜The old woman runs very _ along the river at 6:00 every morning.
- b6-fua5｜angry→angrily｜形容词→副词｜The boy lost the football game again, so he left the playground _ and didn't say a word.
- b6-fua6｜happy→happily｜形容词→副词｜The children are singing and dancing _ at the birthday party.
- b6-acp4｜good→better｜形容词→副词｜—Which color do you like _ , blue or green?—Blue.
- b6-der1｜kind→kindness｜形容词→名词｜Thank you for helping me with my math. Your _ makes me feel warm.
- b6-der2｜care→careful｜名词→形容词｜Be _ when you walk across the bridge.
- b6-der3｜danger→dangerous｜名词→形容词｜It's _ to swim in the river alone, so don't do that.
- b6-der4｜health→healthy｜名词→形容词｜Doing morning exercises every day can keep you _ .
- b6-der5｜use→useful｜名词→形容词｜This English book is very _ for us, and we all like it.
- b6-der6｜sun→sunny｜名词→形容词｜What a _ day! Let's go to the park for a picnic.
- b7-der1｜care→careful｜名词→形容词｜Mr. Green is a _ driver. He never drives too fast.
- b7-der2｜invent→invention｜动词→名词｜The _ of the computer has changed our life.
- b7-fua1｜careful→carefully｜形容词→副词｜The boy is too young. Please look after him _ .
- b7-fua2｜polite→politely｜形容词→副词｜Old people must be spoken to _ .
- b8-der2｜train→training｜动词→名词｜There should be more safety _ at schools in our country.
- b8-der3｜own→owner｜动词→名词｜Antonin knocked on the door of a restaurant where the _ needed a helper.
- b8-fua1｜quick→quickly｜形容词→副词｜Bill and Simon _ jumped into the small boat before it went under.
- b8-fua2｜quick→quickly｜形容词→副词｜Soldiers and doctors _ arrived in the area, saving people and rebuilding homes.
- b9-der1｜write→writer｜动词→名词｜Mo Yan is a famous _ . He has written many good books.
- b9-der2｜develop→development｜动词→名词｜Reading is good for the healthy _ of children.
- b9-der3｜develop→development｜动词→名词｜We are proud of the _ of our country in recent years.
- b9-der4｜danger→dangerous｜名词→形容词｜It is _ to swim in the river alone.
- b9-adv1｜near→nearly｜形容词→副词｜It is _ impossible to finish so much work in one day.
- b9-adv2｜lucky→luckily｜形容词→副词｜He fell off the bike, but _ , he was not badly hurt.
- b9-man1｜polite→politely｜形容词→副词｜Our new classmate always speaks _ to both teachers and students.
- b10-der1｜care→careful｜名词→形容词｜Be _ with the glass, or you may cut yourself.
- b10-der2｜rain→rainy｜名词→形容词｜What a _ day! Let's stay at home and read.
- b10-der3｜ill→illness｜形容词→名词｜Too much work and too little rest may lead to _ .
- b10-der4｜own→owner｜动词→名词｜The _ of the bookshop is a friend of mine.
- b10-adv1｜bad→badly｜形容词→副词｜He was hurt _ in the football match yesterday.
- b10-adv2｜bright→brightly｜形容词→副词｜The moon is shining _ in the sky tonight.
- b10-adv3｜sudden→suddenly｜形容词→副词｜The lights went out _ , and the room became dark.
- b11-der1｜run→runners｜动词→名词｜Li Ming is one of the best _ in our school. He runs fastest.
- b11-der2｜interest→interesting｜动词→形容词｜The story sounds _ , and we all like it.
- b11-der3｜friend→friendly｜名词→形容词｜Our teacher gave us a _ talk about future plans.
- b11-der4｜teach→teacher｜动词→名词｜Mr Wang is a good _ . He teaches us maths.
- b11-adv1｜wide→widely｜形容词→副词｜English is _ used around the world.
- b11-adv2｜clear→clearly｜形容词→副词｜Our teacher explains the rules _ , so everyone understands them.
- b11-acp1｜careful→more carefully｜形容词→副词｜You should do everything _ than before.
- b12-der1｜teach→teacher｜动词→名词｜Zhang Guimei is a great _ . She helps many girls go to school.
- b12-der2｜harm→harmful｜名词→形容词｜Reading in the sun is _ to your eyes.
- b12-der3｜drive→driver｜动词→名词｜His father is a taxi _ . He drives for ten hours a day.
- b12-adv1｜easy→easily｜形容词→副词｜He could _ speak French when he was five.
- b12-adv2｜happy→happily｜形容词→副词｜The old man lives _ in the countryside, but he never feels lonely.
- b12-adv3｜slow→slowly｜形容词→副词｜The door opened _ , and everyone looked at it.
- b12-acp2｜fast→faster｜形容词→副词｜Who runs _ , Tom or Jack?

### 收口（2026-12-16）

人工验收通过（用户实做跨词性题确认：形→副题第 1 步判「副词」、派生题判目标词性、拦截文案问而不答）。Status: resolved。观察项 b6-acp1 叶子归属移交 15 票（needs-triage）。
