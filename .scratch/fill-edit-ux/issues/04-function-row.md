# 04: 键面重排——第四行功能行

**What to build:** 第三行回归纯字母 z–m（10 键）；新增第四行功能行，本票先含 `[撇号] [空格(宽)] [退格]`——撇号 / 空格自第三行迁入，⌫ 自第三行行尾迁入；←/→ 键位由 05 票加入（本票不渲染死键）。键面字母全集不变（`SOFT_KEYS` 同集，绝不按答案裁剪）；键面仍引擎单源：功能行成员并入 `SOFT_KEY_ROWS`（`practice.ts:35`）或其伴生常量，实现时定。CSS：`.sk-space` / `.sk-back` 等随迁（`shell.css:393-406`），功能行键位视觉分级（退格窄键、空格宽键居中）。

**Status:** ready-for-agent

- [ ] 键面常量重排 + `softKeyboardHtml` 四行渲染 + CSS 随迁
- [ ] 既有 smoke 键面断言（全量在、无裁剪）仍过；撇号 / 空格 / 退格录入行为不回归
- [ ] `typecheck` + `npm test` + `npm run test:smoke` 过；附键面改前改后截图
