# 词汇表提取与交叉校验报告（票 02）

日期：2026-12-16

## 1. 交付物

| 文件 | 内容 |
|------|------|
| `vocab-1600.json` | 结构化词表（主交付）：`words[]`（词头 + vars 变体 + pl 不规则复数 + lv2 小学标记）、数词/月份/星期/地理/组织/节日/景点/文化专名分区、`irregularVerbs[]`（原形/过去式/过去分词 106 组） |
| `vocab-1600.txt` | 扁平词列表（词头+变体+专名+不规则动词原形，一行一词，1772 行，供脚本 grep） |
| `vocab-extraction/*.txt` | 逐页 vision 转录 raw（二级表 / 三级表 4 段 / 不规则动词表），出处可回溯 |

## 2. 提取方式

- 课标 PDF 为**扫描件、零文本层**（`Image Conversion Plug-in` 生成）——plan 假设的"提取"实为逐页 vision 转录。
- 附录 3 = PDF p94–144（正文 p87–137，偏移 +6）。二级词汇表（505 词）正文 88–97；三级词汇表正文 98–127（1600 = 含二级 505 带 `*` + 初中新增 1095）；其后单列：数词表、月份星期表、地理名称、组织缩写、节日与中国文化专名、不规则动词表。
- OCR（macOS Vision framework）试跑丢词 >20%，弃用；全部 50 页由 vision 逐页转录。

## 3. 数量口径核对

- 核心词表：1572 词头 + 41 变体 = **1613 ≈ 官方 1600**（差 +13 来自斜杠组合词拆分如 actor / actress → 2 词、括注变体计数口径，meta 已注明）。
- 单列区另计：数词 58（基数 30 + 序数 28）、月份 12、星期 7、地理 40、组织缩写 7、节日 13、景点 8、文化专名 11、不规则动词 106 组。
- 二级表转录 504 词 vs 说明 505：差 1 词未定位（低风险：缺词只会把合法词误判超纲，宁缺勿滥；后续抽查时可顺带核对）。

## 4. 与本地 doc 词表交叉校验

参照源：`raw/天津中考真题/赠品/初中英语资料/超完整版中考英语1600词汇对照表-(带音标).doc`（textutil 提取，格式混乱：词条粘连词性释义、全半角括号混用、`=变体` 写法、含 HYPERLINK 噪音与录入错误如 rusia/guesture）。

**结论：以课标为准，差异均已解释，无需改课标转录。**

1. **课标新增词（doc 缺 ~300 真实词）**：新课标扩充与时代词（AI, app, online, download, badminton, chore, click, website…）+ 单列区全部（数词序数词部分、专名）——doc 为旧考试大纲口径，符合预期。
2. **doc 遗留词（课标已删 ~60 真实词）**：zebra, frog, soap, wine, wheat, supper, towel, ham, ink, iron, lamb, penny, pupil, rat, camel, church, coal, coke, drum, goose, granny, granddaughter, grandson, airplane, airline, behaviour, bitter, blanket, cd, dvd, chairman, deaf→(课标有), dozen, drug, furniture, gymnasium, handbag, monitor, motorcycle, overcoat, raincoat, recorder, riddle, rubber, sail, secretary, servant, stair, steam, steel, stranger, stream, stupid, suggestion, swing, tale, telephone, thread, tongue, toothache, toothbrush, toothpaste, visitor, zebra 等——2022 课标删减词。**出题避免使用**（given/题干都不得用，除非作为可由构词法推导的普通词）。
3. **doc 解析噪音**：变形词碎片（books, called, showed）、词性标记碎片（nvi, auxv）、录入错误（rusia→Russia, guesture→gesture）——不影响比对结论。
4. 课标侧初轮可疑缺词（best/better/happen/most/really/learn/library 等）逐一到 doc 原文核实：均为 doc 格式问题（`good (better, best)` 括注变形、词条行粘连中文释义被过滤），**非课标转录缺词**。

## 5. 对后续票的接口约定（票 03/04/05 使用）

- 超纲判断：given 词与题干实词 ∈ `vocab-1600.json` words 词头 ∪ vars ∪ 单列区 ∪ 不规则动词原形，或为其规则派生（课标说明 10：不列可由构词法推导的词——un-/in-/dis- 否定、-er/-est、-ing/-ed 形式、复数等不算超纲）。
- 不规则动词表直接支撑「一般过去时」「过去分词」叶出题（answer 词形即表内 pp 列）。
- 派生链选料（succeed→success→successful）优先取词表内同族（如 danger→dangerous、train→training 均为表内词头）。
