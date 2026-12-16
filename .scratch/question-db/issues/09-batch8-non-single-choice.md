# 09 · 批 8：完成句子 + 综合填空改编 50 题（非单选红线把关重点票）

Status: resolved
Type: task
来源: `.scratch/question-db/plan.md` §10.4（票表 09）；阻塞于 07（已 resolved）
备注: 人工抽查按用户指示跳过（同 05–08 口径）；10.2 红线逐题自检 + 清单留档

## 任务

batch-8.json 50 题，全部取自 07 票盘点的非单选改编池（综合填空抽空 + 完成句子"余部留句面"回收），
10.2 上下文自足性红线逐题把关，叶缺口优先（quota-matrix §3）。

## 验收

- [x] batch-8.json 50 题，CLI 批级校验 blockers 清零，warnings 逐条过目并记录处置 ✓
- [x] 10.2 红线逐题自检：零首字母残留、零中文提示残留、逐句脱语境自足（指代/承接改写见 source.ref）✓
- [x] 每题 source 齐全、出处可回溯到 raw/ 原文件 + 题型 + 题号 + 改编幅度 ✓
- [x] 防撞三重核验（source.ref / 句面规范形 / 来源档）对 batch-1..7 零撞题 ✓
- [x] 批内配比 基础：中考 0.3（15:35 恰达标）✓
- [x] hard / 双考点 / 语篇抽空题清单留档（人查跳过，见 Answer）✓

## Answer

**交付**：batch-8.json 50 题落盘（source 全部为「真题」，改编 100%——综合填空抽空 33 +
完成句子回收 17）；合并 questions.json **400 题**，终库契约 16 条阻断全部为预期进度信号
（bank/size 400/600 + 15 个低配叶 leaf-min），无 scope/answer-unbuildable 类真问题；
终库配比 120:280（0.300）。

**叶分布**（叶缺口优先、池到叶逐一复核后取 50）：一过 15、单复规 13、三单 5、过分 4、
派生 3、过进 3、现进 2、形变副 2、比较级 2、介后 doing 1。系动词后接形容词叶已达 12 上限
（excited 弃入留置）；ones 悬空代词无对应叶维持 07 票排除。

**2008-66 答案键复核**（quota-matrix §2 遗留项）：raw 答案区印作 "look through"，
语法应为三单 looks through——以语法为准，空格考 looks、through 留句面（b8-s5）。

**盘点勘误**（survey-2014-85）：原注"现在进行时"，句面已印 was、实为过去进行时，
按语法改挂过进叶（b8-pa3）——该叶恰是批 8 池可覆盖的高缺口叶。

**10.2 红线处置**：脱首字母 33 处逐空复核零残留；完成句子 17 处脱中文提示 +
"词块余部留句面"（up / on / out / down / to / for / at / round / home / friends / photos /
through / place / attention / take）逐题记入 source.ref；指代/承接改写 12 处
（they→Bill and Simon / David / Early people / The children / Farmers、he→Antonin、
she→Amelia、their groups→The towns、The wonder→The fun、other→many、this change→air pollution
[留置]、Besides this / First / So 承接词截去）；made friends / take photos 语义自足已复核放行
（quota-matrix §2 遗留核验项）。超纲实词改写 8 处均注明：wood / seeds / wild / forests /
kids / lifeboat / sink / individual / performance。

**tiles 扩表（09 票工程改动，tests 361/361 通过）**：
- 动词块补**不规则过去式全表** 83 整词块（went / ate / woke / came / grew 等——原过去分词全表
  只覆盖与过去式同形的子集，批 8 真题暴露缺口；词形与 vocab-1600.json irregularVerbs 逐条对应）；
- 动词块增动→名后缀 **-er**（own→owner 类派生题；y-to-i / drop-e / double 三通路）。

**warnings 处置**：批 8 out-of-vocab 45 条逐条核实，全部归入既有豁免类（屈折 / 派生注明 /
复合词粒度缺口 / 专名 / 缩写）；新发现词表粒度缺口 without（with+out 未单列，功能词豁免留档）。

**留档：hard 4 题**（人查跳过）：b8-pp3（并列被动 were designed and made）、
b8-pp4（完成时 have taken place）、b8-der3（-er 派生主语 owner）、b8-i1（介后 doing 与 getting 并列）。
**留档：双考点 0 题**——池内各空均为单变形考点，无复合判分面。
**留档：语篇抽空题** = 综合填空抽空 33 题全档（source.ref 逐题可回溯）。

**留置清单（21 项 → 批 9–12 或弃用）**：一过 7（explained / swam / got / punished / caused /
improved / failed——多为需补时间状语或准确 / crash 类超纲）；单复规 4（tears——tear 超纲 /
libraries / actions / journeys）；派生 4（pleased×2——cheat 表无动词→形容词行 / cloudy——
'-y' 块双写通路遇 ou 字母组误判 / personal——无 -al 块）；比较级 1（colder）；反身 2
（himself / themselves）；介后 doing 1（burning——coal 超纲）；形变副 1（Generally——
句首空格与 pre 非空校验冲突）；系动形 1（excited——该叶已满额）。

## Comments

- 2026-12-16 开工；池到叶逐一复核（含 survey 勘误 1 处）→ 50 题改编 → tiles 扩表 →
  批级校验阻断清零 → 合库终检（400/600 预期信号）→ 收票。
- 叶缺口推进：单复规 12→25 / 过进 7→10 / 三单 19→24 / 一过 17→32 / 过分 23→27 / 派生 21→24 /
  现进 14→16 / 形变副 18→20 / 比较级 19→21 / 介后 7→8。
- 剩余缺口（200 题）由批 9–12 AI 补产收口，留置 21 项池题届时可再核复用。
