# 04 · Phase 2：文本素材提取与改编管线（首批 50 题试点）

Status: resolved
Type: task
来源: `.scratch/question-db/plan.md` §7（票表 04）；阻塞于 01–03（均已 resolved）

## 任务

按 plan §7 工序跑通**第一批 50 题**（试点批）：

1. **文本改编**：raw/ 赠品专项 doc（textutil 提取）→ 按叶子挑句 → 单选改填空（改编注明）→
   原句尽量保留。新 6 叶（将来时/过去进行时/过去分词/副词比较级/不定式作宾语/词性转换）
   优先从专项 doc 改编（§2.5：有现成对应材料）。
2. **AI 补元数据**：wrong 形、pointHint/icptWhy/clues、parts、pointOptions 干扰项、cheatRefs
   （plan §6：人工只抽查）。
3. **机器校验**：CLI 全量跑，blockers 清零，warnings 逐条过目。批级口径与 200 契约的
   关系开工时定稿（批 1 只有 50 题，200 契约/每叶 ≥4 不适用于单批）。
4. **人工抽查**：抽 20%（≥10 题）+ hard/双考点全查——**留给人**，产出物里点名抽查清单。

## 设计要点（开工时定稿）

- 承载：`.scratch/question-db/batch-1.json`（bankio 外壳 schemaVersion 1 + data 三段；
  cheat/scope 从内置库复制，保证 cheatRefs 指向真实行）。
- source：`专项` 档，ref 指 raw/ 文件 + 原题位置；单选→填空的改编幅度在 ref 或备注注明。
- 批级校验：CLI 增批级模式（200 契约不适用单批——validateBank 阻断项 + source 齐全照跑；
  叶覆盖/配比降为批级报告）。
- 批内配额（初稿，改编时按素材实况调整）：新 6 叶优先、真题高频叶（被动/完成/比较级/时态）
  多配，遗留叶至少均有分布；difficulty 基础:中考 ≈ 3:7。

## 验收

- [ ] `batch-1.json` 50 题：CLI 校验 blockers 清零、warnings 逐条过目并记录处置
- [ ] 每题 source 齐全（专项档带 raw/ 出处）；改编幅度注明
- [ ] 新 6 叶在批内各 ≥ 3 题（试点批口径，全库 ≥4 由后续批次补足）
- [ ] 基础:中考 ≈ 3:7（批级 ±0.06）
- [ ] hard/双考点清单 + 20% 抽查清单列出，交人工
- [ ] typecheck / npm test 全绿（如动 scripts/ 则带测试）

## Comments

- 2026-12-16 开工。
- 2026-12-16 人工抽查完成：hard/双考点 6 题全查 + 抽查 11 题全部通过——**批 1 放行**，50 题入库待合并（与批 2–4 汇成 200 题库，05/06 票）。

## Answer

交付 `batch-1.json`（50 题），CLI 批级校验 blockers 清零、warnings 逐条过目（处置见下）。

**产出**

1. `batch-1.json`：bankio 外壳 schemaVersion 1，scope/cheat 与内置库同源复制。提取管线：
   raw/ 专项 doc + 真题汇编单选 → textutil → 四路并行挑句改编 → 单选脱选项改空
   （改编幅度逐题注明在 source.ref）→ AI 补元数据。
2. 来源构成：真题 26（分类汇编-单选）、专项 13（赠品练习册）、AI 生成 11
   （the+序数词/系动词叶无现成材料、词性转换句自造——raw/ 确无对应练习）。
3. 叶覆盖：29 叶中 28 叶有题（一般现在时 0 题，由后续批次补）；新 6 叶均 ≥3
   （将来 4 / 过去进行 3 / 过去分词 4 / 副词比较级 3 / 不定式宾语 3 / 词性转换 4）。
   配比 基础 17 : 中考 33（0.34，容差内）。
4. CLI 批级模式（`--batch`）：qdb-validate.ts 增 `batchBankContract`（题数取实际值、
   不设必覆盖叶、配比仍阻断）+ `checkQdbBank` options.batch（每叶 ≥4 降为提示）；
   tests/qdb-validate.test.ts 增批级 describe 4 条。

**程序改动（01 票纪律：题目用到集合外的块被「可拼出」断言拦截 → 扩表）**

`src/data/tiles.ts` 四处：动词集合增 func `be`（will be done 型被动将来）、整词块 `lent`；
形容词/副词集合增后缀 `-ness`（形→名派生按所给词词性出块，-ness 原只在名词集合）+
不规则比较级/最高级整词块 `better/best/worse/worst`；名词集合增后缀 `-y`（sun→sunny、
health→healthy，double 通路覆盖双写）。typecheck ✓ / npm test 360 ✓ / smoke 225 ✓。

**机器校验处置记录（59 条提示）**

- `qdb/leaf-min` 26 条：批级覆盖进度（终库 200 题契约把关），无需处置。
- `qdb/out-of-vocab` 33 条，分类处置：
  - 屈折派生（表内基词）21：heavily / gets / cars / years / trees / decided / realized /
    looking / looks / teaches / teachers / entering / sitting / celebrating / enjoyed /
    eating / coming / sounds / developing / countries / hamburgers / cakes / others /
    quickly / loudly / ones——豁免。
  - 缩写 7：don't / didn't / it's / i'd / you'll / let's / where's——豁免。
  - 所有格 4：father's / lucy's / mary's / peter's——豁免。
  - 人名地名 8：mike / alice / eric / li / hua / nick / peter / rose——03 票纪律预期；beijing
    为词表粒度缺口（词表只以短语行收 Beijing opera/roast duck，裸词没进集合）——豁免。
  - **疑似词表转录缺漏 2**：`wet`（b1-p2）、`yourself/yourselves`（b1-irp2）——2022 课标
    1600 应收，50 页 vision 转录疑似漏行。**留待核 PDF 后给 02 票产物打补丁**（本票不动 vocab）。
  - 已消除 2：channel/programs、sporty/runner——题干实词超纲按 plan §6 改写
    （cmp2 → vegetables/market 句、sup1 → sports/boy 句，source 注明）。

**给 05/06 票的纪律（批 1 实作发现）**

1. 答案块序列 ≤ 3（Q7 设计上限）：「will + be + 规则动词过去分词」四块拼不出
   （will be produced 被 `answer-unbuildable` 拦）——将来×被动的产出交叉题须配
   不规则分词整词块（will be built 型，3 块恰满）；放开上限需单独设计票。
2. 拼装区出块按**所给词**词性（非答案词性）：词性转换题 given 的 pos 填原词词性
   （train 是动词、ill 是形容词）；-ness/-y 这类「反向派生」后缀须在给词词性的集合里。
3. variantGroup 按考点集合（point + subPoints）分组，副考点题单独编号。
4. 真题句含超纲实词时改写（plan §6），词表粒度缺口的豁免须在票里记录。

**人工抽查清单（20% ≥10 + hard/双考点全查——待人工执行）**

- hard / 双考点（全查 6）：b1-s2（主将从现+三单）、b1-fut4（将来+被动，双考点）、
  b1-pp3（for 时段完成时）、b1-pp4（already + 不规则 seen）、b1-i1（look forward to 介词）、
  b1-der3（ill→illness 作主语）
- 抽查 11：b1-p2、b1-n2、b1-pa1、b1-fut1、b1-pp1、b1-mod1、b1-inf3、b1-pur1、b1-plu2、
  b1-num2、b1-acp2（覆盖真题/专项/AI 三档 + 12 叶）
