# 05: 方向键 ←/→

**What to build:** 功能行加入 ←/→ 两键（行终态 `[←] [→] [撇号] [空格(宽)] [退格]`）：单击光标移动一格；光标在边界（0 / 串长）原地不动；无长按连发、无行首行尾跳转。纯 DOM 光标操作（`setSelectionRange`），**不经引擎**——光标是渲染间隙的 DOM 态，答案串零变化；沿用 `mousedown preventDefault` + `focus` 纪律。

**Blocked by:** 04

**Status:** done

- [x] 两键渲染入功能行 + 事件接线 + 边界行为
- [x] smoke 增方向键行为断言（移动 / 边界不动）
- [x] `typecheck` + `npm test` + `npm run test:smoke` 过；附键面终版截图

## Comments

- 2026-12-15（实现）：←/→ 是动作非字符，**不入 `SOFT_KEY_ROWS`**（混入即污染 `SOFT_KEYS` 可录入全集，与引擎注释预定一致），壳 `softKeyboardHtml` 渲染入功能行前两位（`data-sk-arrow="left|right"` + aria-label，class 沿 `.sk` 归入 `mousedown preventDefault` 纪律）。点击分支在软键逐键分支之前：单击自 `selectionStart` 移一格（`Math.max(0, −1)` / `Math.min(串长, +1)` 收边界）→ `setSelectionRange` → `focus` 兜底，引擎零改动；点键高亮反馈抽 `flashSoftKey` 小助手两支共用。CSS 零新增规则（←/→ 用字母键 36px 基准，功能行终态行宽 ≈ 354px 未超首行）；04 票行内恰 3 键断言升级为终态断言（恰 5 键 + ←/→ 居前两位、不入 data-sk 字符全集）。smoke 新增四条方向键断言：行首边界不动 / → 逐格右移 / 串尾边界不动 / ← 逐格回行首且移动零字变。vitest 329 + smoke 217（+4）全绿；截图 `screenshots/05-soft.png`（键面终版：三行纯字母 + 功能行 [← → 撇号 空格] ⌫）。
