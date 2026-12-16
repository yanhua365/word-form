# 05 · Phase 3：AI 补产批次 2–4（凑齐 200 题）+ 批级校验

Status: resolved
Type: task
来源: `.scratch/question-db/plan.md` §7（票表 05）；阻塞于 01–04（均已 resolved）
备注: 人工抽查按用户指示跳过——hard/双考点清单（下）移交 06 终检的「全部 hard 题人查」

## 任务

AI 补产批次 2–4 各 50 题（批 1 已由 04 票交付），合并成 200 题库：全 29 叶按主考点覆盖、
每叶 ≥ 4、基础:中考 ≈ 3:7；逐批跑 CLI 批级校验（blockers 清零、warnings 逐条过目），
终库跑 200 题契约（非 --batch）核验。

## 验收

- [x] batch-2/3/4.json 各 50 题：CLI 批级校验 blockers 清零
- [x] 合并 200 题跑终库契约：题数 / 全叶 ≥ 4 / 配比全过（基础 61:139 = 0.305，容差内）
- [x] 每题 source 齐全（新 150 题全标 `AI 生成`，无 ref）
- [x] typecheck / npm test / npm run test:smoke 全绿（动了 tiles 与 bank-validate 测试）
- [ ] 人工抽查——**本票跳过**（用户指示），清单移交 06

## Answer

交付 `batch-2/3/4.json`（各 50 题，共 150 题 AI 生成）。四批合并 200 题，
终库契约核验通过：29 叶全覆盖、每叶 ≥ 4（最少 4：系动词/修饰实义动词/所有格/主宾格/
形物主/名物主/反身/基数/the 序数/否定前缀/动名/目的/介 doing；最多 15：过去分词）、
配比 0.305。批次构成：批 2 基础 15、批 3 基础 15、批 4 基础 14。

**程序改动（04 票纪律：派生题按所给词词性出块，后缀须在给词词性的集合里）**

`src/data/tiles.ts` 两处：名词集合增 `-ous` / `-ful`（care→careful、danger→dangerous——
01 票把这对挂在形容词组，但 given 是名词、够不着）；动词集合增 `-ment` / `-ion`
（develop→development、educate→education——同理，cheat 表词性转换行 1 的通路此前
只有名词组挂着）。`tests/bank-validate.test.ts` 增 1 条 describe 锚定新通路
（按 given 词性拼出四组派生）。typecheck ✓ / npm test 361 ✓ / smoke 225 ✓。

**02 票产物补丁（vision 转录漏行，raw/ 本地 1600 词表均收，逐词核对后补录）**

`vocab-1600.json` / `vocab-1600.txt` 六轮补录：`wet`、`yourself/yourselves`（04 票遗留），
`lucky`、`mistake`（补 vars mistook/mistaken + pl mistakes），`while`、`button`。
issue 02 已加评论。

**机器校验处置记录**

- `qdb/leaf-min`：批级覆盖进度（终库契约把关），无需处置。
- `qdb/out-of-vocab`（终库合并 145 条，全部落入 04 票已立的豁免类）：
  屈折派生（表内基词，如 teachers/gets/heavily/stronger/nearest/praised）、
  缩写（don't/it's/we'll/needn't/yuan 等）、所有格（father's 等）、
  人名地名（li/lei/mike/tom/wang/beijing 等）、复合词（classmates/ping-pong 的
  连字符拆词 ping、pong）、物主动词形（yours——代词全表词，词表粒度缺口）。
  **无新增疑似转录缺漏**（button/while 两个存疑词已核实补录）。

**批次设计口径**

- 配额：13 个缺口叶（批 3 终只剩 1 题/叶者）在批 4 补足；其余按 plan §7 向高频叶倾斜
  （过去分词 15、派生 13、一般将来 12、一般过去 11、现在进行 10、比较级/形变副各 10）。
- 双考点每批 2 题：主将从现 ×2（b2-fut3、b3-fut3）、被动×一般现在 ×2（b2-pp2、b4-pp5）、
  被动×一般过去（b3-pp3）、将来×被动（b4-fut4）；variantGroup 按考点集合分号段
  （2xx / 3xx / 4xx），同集合同号。
- 题目语句与批 1 零重复（given/答案对可复用、句子全新；如 enjoy 后接 doing 换了
  watch→reading 等不同 given）。

**hard / 双考点清单（15 hard + 6 双考点——06 终检人工全查）**

- 批 2 hard：b2-cmp3、b2-fua4、b2-p3、b2-fut3*、b2-pp3（* 双考点）
- 批 3 hard：b3-cmp3、b3-lv3、b3-p4、b3-fut3*、b3-pp3*（good/well 陷阱、主将从现、
  过去被动）
- 批 4 hard：b4-cmp4、b4-sup4、b4-p5、b4-fut4*、b4-pp5*（比较级语境比、三者最高级、
  had 不规则、将来被动、一般现在被动）
- 批 2 双考点另含：b2-pp2（被动×一般现在）

## Comments

- 2026-12-16 开工；人工抽查按用户指示跳过，逐批机器校验 + 终库契约核验通过后收票。
