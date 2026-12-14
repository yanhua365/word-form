# 02: 软键盘光标处写入与退格——引擎接口扩光标

**What to build:** 软键盘从「末尾追加 / 末尾删除」改为真实文本框模型：点按输入框任意位置即定位光标；字符 / 撇号 / 空格写入**光标处**；⌫ 删光标前一字符。引擎（`appendSoftKey` / `softBackspace` 纯函数 `src/engine/practice.ts:351`，命令 `src/engine/index.ts:625`，base 参语义 `types.ts:690`）：`base` 参扩为 `base + 光标位置`，在光标处插入 / 删除；光标越界按既有守卫拒绝路径处理。壳（`shell.ts:1049` 软键盘事件段）：点键时传 `fill.selectionStart`（无值回落串长），成功后本地更新 `fill.value` 并 `setSelectionRange` 复位光标（插入一位 +1、退格 −1、空格 / 撇号同理）；`mousedown preventDefault` + `focus` 纪律原样保留。打字模式物理键盘原生行为不变；全量重渲染（如切换输入方式）后光标回末尾——接受。

**Status:** done

- [x] 引擎纯函数 + 命令扩光标参；vitest 套件扩光标用例（中段插入 / 中段退格 / 首尾边界 / 既有守卫拒绝不回归）
- [x] 壳侧传光标 + `setSelectionRange` 复位；点按定位可用；焦点纪律保持
- [x] 既有 smoke 键面断言（全量在、无裁剪、录入不回归）仍过；`typecheck` + `npm test` + `npm run test:smoke` 过

## Comments

- 2026-12-15（实现）：纯函数 `appendSoftKey` 更名 `softInsert` 并扩 `cursor` 参（语义已非「追加」，术语纪律；`softBackspace` 同扩，不给 cursor 落末尾即旧行为，既有用例零改动全过）；命令层守卫 `cursorOutOfBounds`（越界 / 非整数 / NaN 拒绝，退格另有光标在首拒绝）。壳侧点键传 `selectionStart`（无值回落串长），成功后本地写 `fill.value` 并 `setSelectionRange`（插入 +1 / 退格 −1）；`renderPractice` 全量重渲染后显式光标归末尾——spec「接受」项做成确定性保证：判错重画（草稿非空）后不归位则 ⌫ 读到 0 被拒（smoke 的 zzz→判错→⌫ 路径压着这一点）。vitest 三条新用例 + smoke 三断言（点按定位 / 首部插入 azz / 删光标前字非恒删末尾）。
- 评审回合（双轴 sub-agent 评审）：Standards 轴指两命令重复光标越界谓词——提取共享守卫 `cursorOutOfBounds`（唯一采纳项）；`(base?, cursor?)` 捆类型与壳侧 caret +1/−1 推演两条不采纳（工单明文规定参数形状与壳侧本地复位——03 票「速插」多字前进时须自带光标语义，勿沿用 +1）。Spec 轴指「真实文本框」可再延伸到选区替换（双击选词后写入应替换选区）——裁决豁免：grill 定稿的光标模型只含点按定位 / 光标处写入 / ⌫ 删光标前字 / ←→ 移动，引擎接口只收单点光标，选区替换不在票内，留作后续票明示再做。
- 排障记录：smoke 曾现 `zza`（恒末尾追加）假象——`test:smoke` 自身不构建，跑的是改前旧 dist；先 `npm run build` 再跑即消。另 smoke 「拦截卡…」断言位置逐 run 漂移属既有随机抽题结构（`noteIntercept` 拦到当下才核验），非本票引入。
