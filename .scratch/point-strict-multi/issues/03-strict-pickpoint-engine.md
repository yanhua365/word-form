# 03: 引擎严格必选 + 逐项即判（pickPoint 替确定提交）

**What to build:** 练习第 2 步判分与命令纵切（spec 交互规格，决策 1/2/4）。`src/engine/practice.ts` + `src/engine/index.ts` + `src/engine/types.ts`：
- 命令替换：`togglePoint` + `confirmPoint` → `pickPoint(option)`——守卫（第 2 步未解决、option ∈ pointOrder、未选对未锁错）；option ∈ 判分集合 → 入已选对集合，集齐即 `stage=3`；∉ → 追加 `pointWrongPicks`（每项一次）。作答期绝不标出判分集合成员（防泄底纪律原样保留，专测沿用）。
- 会话态：`pointSelected` 语义改「已选对的考点」；`pointBlocked` 撤除，hint 门 = `pointWrongPicks.length > 0`（与第 1 步 intercept 门同构）。
- 视图模型：第 2 步活动时给 `counter: { picked, total }`（total = 判分集合大小）；活动态 picks 用 `lock: 'missed'`（错选锁定），done 重看形状不变（picked = 判分集合全集 + missed 错项，lock 'all'）。
- 文案：done 小结/被拦后小结的考点显示改「主、次」并列（`考点：修饰实义动词、形容词变副词`），撤 `pointLabel` 的「（副：…）」括注格式。
- 归因不动：`pointWrongPicks` 按项记账口径、错题本/学情报告按主考点归因，零改动；`isCleanPass` 语义不变（错选为空 = 干净）。

**Blocked by:** 02

**Status:** done

- [x] `pickPoint` 命令 + 守卫（脏输入 / 已选对重复 / 已锁错重复 / 非第 2 步拒绝，沿用 reject 语义）
- [x] 集齐自动进第 3 步；错选即记账即出 hint；`pointBlocked` 字面撤除、引用点清零（hint 门 = pointWrongPicks 非空）
- [x] StepVm 增 counter（仅 active 第 2 步非 null）；小结与解析考点改主次并列（`pointLabel` 改 join）；`judgingSetOf` 注释改严格口径；`PickLock` 撤 `'none'` 档（无使用方），`'missed'` 档扩为「错选与已选对都锁定」
- [x] `tests/practice.test.ts` 第 2 步块整体重写（10 例：计数徽标、已选对锁定、不锁序、错选即判即记账、重复点选拒、错后集齐仍过、双错各记、脏输入、泄底、done 主次并列）+ 守卫表 / 错因计数 / poss1 纵切 / 洗牌稳定性随新命令更新；全库「过第 2 步」惯用法批量改 pickPoint
- [x] `npm run typecheck` / `npm test` 全绿（325 例）

## Comments

- **2026-12-15 · 实现**：归因口径零改动专测（wrongbook 分组 / 报告薄弱考点 / 待重做按主考点）原样通过。泄露面复核：作答期 on 态只出现在学生自己点对的 chip 上（选对即判即知，非新增信息），未点过的标注考点恒 idle——泄底专测覆盖。

## Comments
