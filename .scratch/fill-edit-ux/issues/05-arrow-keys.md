# 05: 方向键 ←/→

**What to build:** 功能行加入 ←/→ 两键（行终态 `[←] [→] [撇号] [空格(宽)] [退格]`）：单击光标移动一格；光标在边界（0 / 串长）原地不动；无长按连发、无行首行尾跳转。纯 DOM 光标操作（`setSelectionRange`），**不经引擎**——光标是渲染间隙的 DOM 态，答案串零变化；沿用 `mousedown preventDefault` + `focus` 纪律。

**Blocked by:** 04

**Status:** ready-for-agent

- [ ] 两键渲染入功能行 + 事件接线 + 边界行为
- [ ] smoke 增方向键行为断言（移动 / 边界不动）
- [ ] `typecheck` + `npm test` + `npm run test:smoke` 过；附键面终版截图
