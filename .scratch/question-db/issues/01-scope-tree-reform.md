# 01 · Phase 0：范围树改造（撤冗余 + 增 6 叶 + 点选块 + 校验器契约 + 内置 50 题迁移）

Status: resolved
Type: task
来源: `.scratch/question-db/plan.md` §4（票表 01）

## 定稿叶子清单（10 组 29 叶）

改造依据 plan §2（审计结论：撤 3 并 1 组 + 增 6 叶）。

```
形容词   比较级 / 最高级 / 形容词变副词 / 系动词后接形容词            （4，不变）
副词     修饰实义动词 / 副词比较级 / 最高级                            （2，修饰整句并入形容词变副词）
名词     单复数（规则） / 单复数（不规则） / 所有格 · 's/of             （3，撤不可数名词；收编独立所有格组）
动词     一般现在时 / 三单（主谓一致） / 一般过去时 / 现在进行时 /
         一般将来时 / 过去进行时 / 过去分词（被动 / 完成） / 情态动词后接原形 （8，增 3 叶）
代词     主格 / 宾格 · 形容词性物主 · 名词性物主 · 反身代词             （4，不变）
数词     基数词变序数词 / the + 序数词表"第几"                         （2，不变）
否定前缀 un- / in- / dis-（im- 并回，不再单设）                        （1）
非谓语   动名词作宾语 / 表目的 to do / 介词后 doing / 不定式作宾语       （4，增 1 叶）
词性转换 派生（名词↔动词↔形容词）                                      （1，新组：名→形 -ous/-ful、动→名 -ment/-tion/-ing、形→名 -ness）
```

去重方向：保留名词组「所有格 · 's/of」（题目 pointOptions 已广泛引用、组合叶少一个
学生要分辨的近义考点），删除独立「所有格」组（'s 所有格 / of 结构 → 迁往组合叶）。

## 改动清单

1. `src/data/scope.ts`：新树（10 组 29 叶）。
2. `src/data/cheat.ts`：独立「所有格」组两行折进名词组尾（append，保既有行号索引）；
   动词/副词/非谓语组 append 新叶线索行；新增「词性转换」组。
3. `src/data/tiles.ts`：
   - 动词集合：func `will` / `going to` / `have` / `has` / `had`（将来时、过去分词两叶的触发块）
     + 过去分词不规则整词块（done/made/built/written/taken 等中考高频，全表纪律同名词复数）；
   - 形容词/副词集合：后缀 `-ous` / `-ful`（名→形）；
   - 名词集合：后缀 `-ment` / `-tion` / `-ness` / `-ing`（动→名、形→名）。
4. `src/engine/validate.ts`：
   - `SCOPE_SHAPE` 同步 10 组 29 叶；
   - **bank 级内容断言（50 题 / 叶覆盖 / 3:7）撤出 `validateBank`**：题数与覆盖承诺随范围
     扩张失效（新 6 叶的题在 200 题库、不回填内置库），plan §5 已定「库级约束由脚本断言」。
     改为导出 `BANK_CONTENT_CONTRACT`（内置库契约：50 题 / 遗留 23 叶覆盖 / 3:7±0.06）+
     纯函数 `bankContentIssues(bank, contract)`；导入路径（bankio checkImportable）行为不变
     （bank 级仍降为警告，ticket 03 的 CLI 脚本以自己的契约复用同一纯函数）。
5. `src/data/questions.ts` 迁移（内置 50 题保持 50 题 / 15:35）：
   - q4、imp1：point `im-（p / b / m 开头）` → `un- / in- / dis-`（vg20 签名一致）；
   - sen1、sen2：point `修饰整句` → `形容词变副词`，撤 subPoints（副考点叶已并入主考点），
     vg7 签名收敛一致；
   - ap1、ap2、ofp1：point `'s 所有格` / `of 结构` → `所有格 · 's/of`；ofp1 补入 vg18；
   - unc1（不可数名词，too much sugar）：撤叶无诚实归宿 → **删题**，新增等位替换题
     rul1（单复数（规则），box→boxes，基础档，入 vg1）；
   - 所有限叶 pointOptions 干扰项（不可数名词 ×6、修饰整句 ×2、im- ×4）换成真叶；
   - cheatRefs g '所有格' → g '名词'（新行号）。
6. `scripts/smoke.mjs`：goodBank 夹具 scope 换新树；范围摘要 28 → 29；
   8.4 拼装通过路径换锚（unc1 已删）→ 只勾「三单（主谓一致）」（唯一题 tri2，go→goes，
   点 `-es` 块提交，确定性不变）。
7. `tests/bank-validate.test.ts`：bank 级 describe 改写（三个 bank/* 用例 → 契约迁移说明 +
   数据承诺改「遗留 23 叶全覆盖、新 6 叶由 200 题库补」；副考点清单 13 → 11 题）。
8. `.scratch/word-trans-app/spec.md`：数据模型节追加修订注记（27/28 叶 → 29 叶、契约迁移）；
   `docs/adr/0004` 记录范围树改造决策；GLOSSARY 增「词性转换」术语行。

## 验收

- `npm run typecheck` / `npm test` / `npm run test:smoke` 全绿
- validateBank(内置库) ok；checkImportable 警告行为与改前一致（50 / 覆盖 / 配比仍提示）
- 遗留 23 叶在内置库全覆盖；新 6 叶合法存在、由后续 200 题库覆盖

## Comments

- 2026-12-16 开工。计划修订（素材盘点）已定稿于 plan.md §2.5。

## Answer

定稿清单即上文「10 组 29 叶」，与改动清单逐条落地；偏差两处（实施中修正）：

1. 派生后缀取通用形 **-ion**（drop-e + append）而非票面草案的 -tion——invention/education
   的正字法是接 -ion（直加或去 e），-tion 直加会拼出 invent**ttion** 错形；
2. 实施中新增了票面未列的两处配套：`solo` 同形词测试锚（unc1 删题后 practice.test 的
   「一键速插」用例改手工 SOLO_SAME_BANK）与 poss1 纵切改单题注入库（所有格组合叶 01 票起
   有 4 题、不再唯一）；ADR-0004 + spec 数据模型修订注记 + GLOSSARY（范围树 / 词性转换词条）。

验证：`npm run typecheck` ✓；`npm test` 337/337 ✓；`npm run build && npm run test:smoke`
225/0 ✓（含断网 file:// 终验）。遗留 23 叶内置库全覆盖、新 6 叶合法无题（由票 04/05 的
200 题库补）。
