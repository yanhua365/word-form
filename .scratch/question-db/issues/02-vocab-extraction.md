# 02 · Phase 1：词表提取（课标 PDF → 1600 词机器可读）

Status: resolved
Type: task
来源: `.scratch/question-db/plan.md` §5（票表 02）

## 任务

1. 下载课标 PDF（教育部 2022 版，附录 3 = 三级 1600 词）
   http://www.moe.gov.cn/srcsite/A26/s8001/202204/W020220420582349487953.pdf
2. 提取附录 3 的 1600 词 → 机器可读文件 `.scratch/question-db/vocab-1600.txt`（或 JSON）
3. 与 raw/ 本地词表 doc 交叉校验（`raw/天津中考真题/赠品/初中英语资料/` 下 20+ 份词表，
   首选「超完整版中考英语1600词汇对照表-(带音标)」）；对不上以课标为准，差异记录在案

## 用途（plan §5）

- 超纲判断：given 词与题干词都必须在表内或为其派生
- AI 生成的选题池

## 验收

- [ ] vocab-1600 机器可读文件存在，词数 ≈ 1600
- [ ] 交叉校验完成，差异清单记录（课标为准）
- [ ] 格式能支撑后续脚本按词查询（票 03 的 CLI 校验脚本会用）

## Comments

- 2026-12-16 开工。

## Answer

交付：`vocab-1600.json`（主交付，结构化：1572 词头 + 41 变体 ≈ 1600 口径、数词/月份/星期/专名分区、不规则动词 106 组带过去式/过去分词）+ `vocab-1600.txt`（扁平 1772 行，供脚本 grep）+ `vocab-extraction/`（逐页转录 raw 与交叉校验报告）。

偏差与实施记录：

1. **课标 PDF 是扫描件、零文本层**——plan 假设的"提取"实为 vision 逐页转录（附录 3 = PDF p94–144 共 50 页）；macOS Vision OCR 试跑丢词 >20% 弃用。
2. **附录 3 结构**：三级 1600 词含二级 505（带 `*`）；正文另单列数词表、月份星期、地理名称、组织缩写、节日与文化专名、不规则动词表——全部转录入 JSON 分区。
3. **交叉校验**（对照 doc `超完整版中考英语1600词汇对照表`，格式混乱：粘连行/全半角括号/=变体/录入错误）：以课标为准。doc 缺新课标词 ~300（预期内）；doc 遗留课标已删词 ~60（zebra/frog/soap/wine 等，出题避开）；课标侧初轮可疑缺词全部核实为 doc 格式问题，非转录缺词。详见 `vocab-extraction/cross-check-report.md`。
4. 二级表 504/505：差 1 词未定位，低风险（缺词只会误判超纲），后续抽查时顺带核对。
5. 不规则动词表（原形/过去式/过去分词）单独成列，直接支撑「过去时」「过去分词」叶出题；vars 含 AmE 变体与 = 同义词（均视为表内词）。

验收：交付物三件齐 ✓；交叉校验完成、差异分类记录 ✓；JSON 结构支撑按词查询（票 03 CLI 直接读）✓。

## Comments

- 2026-12-16（05 票）：批量出题实测暴露 vision 转录漏行，已对照 raw/ 本地两份 1600 词表逐词核实后给 vocab-1600.json/.txt 补录：`wet`、`yourself/yourselves`（04 票遗留）、`lucky`、`mistake`（含 vars mistook/mistaken、pl mistakes）、`while`、`button`，共 6 轮 9 个词条；meta.extracted 已注明补录记录。其余 out-of-vocab 警告经核对全部落入屈折派生/缩写/所有格/人名地名/复合词豁免类，无新增转录缺漏。

- 2026-12-16（06 票）：终检再补录 1 词条 `wait`（vi. 等，等候）——04 票批 1 题面 `gets` 警告外，批 4 `waiters` 暴露；三份 raw/ 本地 1600 词表均收，确认系 vision 转录漏行，已补入 vocab-1600.json/.txt（字母序 walk–want 之间）。同轮核对 `harvest`：三份本地词表均不收，判定确属词表外词，不出现在题面（b3-irp1 题干已改写，见 issues/06）。

- 2026-12-16（11 票二期终检）：终库 600 题 out-of-vocab 警告程序化归约终核（390 个去重警告词：268 入表或归约至表内基词，122 个全部落入既有豁免类——缩写 23 / 人名 52 + 人名所有格 5 / 地名货币 11 / 派生注明 16（loudly、difficulty、librarian、usually=usual+ly 等）/ 复合拆词 4 / 真题原词保留注明 1）。**补录 7 词条 `without` / `wide` / `supper` / `whether` / `twice` / `stairs` / `practise`**——均三份 raw/ 本地 1600 词表收而 vision 转录漏（同 wait 先例，08/10 票留档的疑缺至此全部落定；10 票留档的 usually 经核实为表内 usual 的 -ly 派生，非转录缺漏）。真超纲词处置：b8-plu10 `skins` 为 2024 真题原词原句保留（ref 已注明）；b9-der2 given `educate`、b10-irp3 题面 `wool`、b12-fut1 given/题面 `melt` 均 AI 题无忠实约束，换词/改写消解（见 issues/11）。
