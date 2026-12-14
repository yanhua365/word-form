# 02: 软键盘光标处写入与退格——引擎接口扩光标

**What to build:** 软键盘从「末尾追加 / 末尾删除」改为真实文本框模型：点按输入框任意位置即定位光标；字符 / 撇号 / 空格写入**光标处**；⌫ 删光标前一字符。引擎（`appendSoftKey` / `softBackspace` 纯函数 `src/engine/practice.ts:351`，命令 `src/engine/index.ts:625`，base 参语义 `types.ts:690`）：`base` 参扩为 `base + 光标位置`，在光标处插入 / 删除；光标越界按既有守卫拒绝路径处理。壳（`shell.ts:1049` 软键盘事件段）：点键时传 `fill.selectionStart`（无值回落串长），成功后本地更新 `fill.value` 并 `setSelectionRange` 复位光标（插入一位 +1、退格 −1、空格 / 撇号同理）；`mousedown preventDefault` + `focus` 纪律原样保留。打字模式物理键盘原生行为不变；全量重渲染（如切换输入方式）后光标回末尾——接受。

**Status:** ready-for-agent

- [ ] 引擎纯函数 + 命令扩光标参；vitest 套件扩光标用例（中段插入 / 中段退格 / 首尾边界 / 既有守卫拒绝不回归）
- [ ] 壳侧传光标 + `setSelectionRange` 复位；点按定位可用；焦点纪律保持
- [ ] 既有 smoke 键面断言（全量在、无裁剪、录入不回归）仍过；`typecheck` + `npm test` + `npm run test:smoke` 过
