# 03: 首页三件套与焦点重排

**What to build:** 首页瘦成「摘要卡 + 两大入口 + 四小入口」：删头部设计说明注（「档案常驻右上角…改范围去设置页」）、两大入口功能清单段（「范围内随机、不重复…」「组卷跟着近期练习走…」）、出题算法说明卡（`index.html` 整卡 + `home.ts` 的 `ALGO_PRACTICE` / `algoQuiz` vm 字段随删 + 测试同步）、摘要口径注（「今日练 = …按…计」）。tile 尾缀删：「当前范围 · 设置页可改」→「当前范围」、「本轮进度 · 一轮制」→「本轮进度」。入口副行只留题数（删「一组十分钟内收尾」「模拟真实考试」）。CSS：两大入口做成唯一视觉重点（大按钮），摘要卡降为紧凑次级条。空态「今天还没练，来 N 题？」保留。

**Blocked by:** —

**Status:** done

- [x] 四块说明文字删（含 `HomeVm` 字段与引擎测试同步）
- [x] tile 尾缀与入口副行收敛（文案出自 `home.ts` vm，测试同步）
- [x] CSS 焦点重排：两大入口唯一视觉重点
- [x] `typecheck` + `npm test` + `npm run test:smoke` 过；附首页改前改后截图

## Comments

- 2026-12-14（实现）：`HomeVm.algoPractice` / `algoQuiz` 字段删除（types / home.ts / shell.ts 三处），`ALGO_PRACTICE` / `algoQuiz()` 文案与 `index.html` 出题说明卡整卡退场；头部设计说明注、摘要口径注、两大入口功能清单段同删。tile 尾缀收敛：「当前范围 · 设置页可改」→「当前范围」、「本轮进度 · 一轮制」→「本轮进度」；入口副行只留题数。
- CSS 焦点重排：`.today-card` 紧凑化（小标题灰阶、tile 20px 值/紧凑内距），`.big-entry` 升为唯一视觉重点（21px 标题、全宽 15px 主按钮、左侧色条加粗、轻投影）；`.algo-*` 与 `.big-entry p` 规则随删。
- 冒烟：出题说明卡两断言换为一根反证（`#home-algo-practice, .algo-row` 计数为 0）；`home.test.ts` 删说明卡 describe、标签/副行断言翻转。
- 验证：`typecheck` 过、`npm test` 321 过、`build` + `test:smoke` 201 通过 0 失败；实况截图 `screenshots/spot/03-home-data.png`（摘要 + 两大入口 + 四小入口，无任何说明段）。
