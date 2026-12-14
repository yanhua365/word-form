# 08: 交互小改进余项——进度合并、空态统一、拦截卡与 quiz-bar

**What to build:** 交互项 3（★）：练习进度行与步骤条合并为一行紧凑状态条（02 票已删 `railNote`，本票做布局合并：进度、拦截数、组内序号一行呈现）。交互项 6：各视图空态卡统一结构（标题 + 一句 + 主按钮）与单一 class（含练习 / 测验 / 错题本 / 报告 / 选择页空态）。交互项 8：拦截卡按钮层级——「再试一次」主按钮、「直接看解析（记为错）」次级样式。交互项 5 布局半边：quiz-bar 布局瘦身（02 票已删文案尾缀，本票收紧排版：建议用时 / 已答 / 交卷一线）。只动样式与布局，不改文案。

**Blocked by:** 02

**Status:** done

- [x] 练习进度状态条合并成一行（含拦截数、组内序号）
- [x] 空态卡统一结构与 class
- [x] 拦截卡按钮主次样式；quiz-bar 排版收紧
- [x] `typecheck` + `npm test` + `npm run test:smoke` 过；附练习题卡（含拦截态）+ quiz-bar + 两个空态的改前改后截图

## Comments

- 2026-12-14（实现）：进度合并（交互项 3）——卡顶新 `.q-status` 一行：`progressLabel`（第 N / M 题，引擎文案原样）+ 拦截数 tag（`拦截 N`，仅 >0 时现形，词面沿拦截卡 hint-tag）+ `.steprail`（margin 归零入行）+ `sessionNote`，行尾 `标成分` 按钮（margin-left:auto）；卡外 `#p-progress` 行与卡内 `.q-meta`「第 N 题」（重复序号）随合并退场，`.mark-row` / `.p-progress` 孤儿 CSS 删。
- 空态统一（交互项 6）——新 `emptyCardHtml` 三槽骨架（标题 / 一句 / 主按钮，缺槽不渲染），练习 / 测验 / 错题本两态 / 报告五处全走它，单一 class = `.card.empty`；选择页空态保持 hint 行 + 相邻「＋ 新建档案」按钮原样（pick 页无卡语境，06 票已裁定 pickHint 保留；字阶与 `.note` 同一弱化档，未另立卡）。**未补缺失槽位的文案**——「不改文案」约束优先于「标题 + 一句 + 主按钮」全满形态（练习 / 测验空态本无一句子，未杜撰）。
- 拦截卡按钮（交互项 8）——「再试一次」升 `btn mini primary`，「直接看解析（记为错）」保持次级 mini。
- quiz-bar（交互项 5 布局半边）——交卷簇（`#q-submit-note` + `#q-submit`）移入 `#q-bar` 行尾（`.quiz-submit` 改 margin-left:auto，sheet 让出 auto），底部独立 `#q-submitbar` 删；宽屏下信息位 + 答题卡 + 交卷自然折两行（第一行计时 / 建议用时 / 已答 / 锁 / 答题卡，第二行差额注 + 交卷右对齐），交卷不再沉到卷底。
- 断言同步——smoke「推进到下一题」改 `#p-body .q-status:has-text("第 2 /")`（状态条新家；总数不写死，冒烟 10 题组 / shoot 5 题组都命中）；`#p-retry` / `#p-reveal` / `#q-submit` / `#q-submit-note` id 全保留，其余冒烟断言零改动。
- 验证：`typecheck` 过、`npm test` 321 过、`build` + `test:smoke` 201 通过 0 失败（首跑曾 200/1，即上条断言写死总数所致，已修）；改前 `before-batch3/`（06/08/09/10/14 等），改后 `after-batch3/` 批三收口统一出。
