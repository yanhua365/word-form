# 01: 引擎·输入方式设置字段与设置页旋钮

**What to build:** 档案设置（`Settings`）新增枚举字段 `fillMode: FillMode`（`'soft' | 'build' | 'type'`，即软键盘 / 点选构造 / 打字），档位常量与中文标签单源导出（`FILL_MODES` / `FILL_MODE_DEFAULT = 'soft'`，对齐 `PRACTICE_COUNT_OPTIONS` 先例）。`defaultSettings` / `loadSettings`（缺键、脏值一律回落 `'soft'`）/ `applyPatch`（档位外整单拒绝、状态不变，拒绝文案出自引擎）/ `settingsVm` 全链路补齐。设置页新增「第 3 步输入方式」三档分段选择（沿用档位 seg 模式），随状态变化的文案（含「只进练习，测验保持打字」注）出自引擎 vm；壳只渲染与转发 `updateSettings({ fillMode })`。测验不受此字段影响。

**Blocked by:** —

**Status:** done

- [x] `Settings.fillMode` 三档枚举、默认 `'soft'`；`loadSettings` 缺键/脏值回落默认（专测覆盖：无键档案、越档值、合法值往返）
- [x] `applyPatch` 档位校验：非法值整单拒绝、状态不变、文案出自引擎（专测）
- [x] `settingsVm` 出三档现值与标签、注文案「只进练习，测验保持打字」；壳零派生计算
- [x] 设置页三档分段选择可点选、转发 `updateSettings({ fillMode })` 并持久化到 `wt.<id>.settings`（冒烟断言换档后重进档案仍保持）
- [x] 旧档案（无 `fillMode` 键）读档即得软键盘，设置页与练习页一致呈现（冒烟；练习页半边随 02 票落地——切换器在本票尚不存在，无从断言）

## Comments

- 2026-12-14（实现）：引擎侧 `Settings.fillMode` + `FILL_MODES` / `FILL_MODE_DEFAULT` / `FILL_MODE_LABELS` 单源（`src/engine/settings.ts`）；`loadSettings` 缺键/越档回落软键盘、`applyPatch` 越档整单拒绝（文案「输入方式档位是 软键盘 / 点选构造 / 打字」）、`settingsVm` 出 `fillModes`（mode / label / on）与 `fillModeNote`。备份导入同步收敛：`parseBackup` 旧备份无此键回落软键盘、不拒绝导入（report.ts）。
- 设置页「第 3 步输入方式」seg：三档标签与现值全出自 vm，壳只渲染与转发。冒烟 5 断言：默认软键盘 / 注文案出自引擎 / 点选构造可选中 / 重进档案仍保持 / 旧备份回落软键盘——冒烟先换到「点选构造」不还原，8.9 导入无 `fillMode` 键的手写旧备份后回落到软键盘，非默认先值才能证明回落真的发生。
- 第 5 项的「练习页一致呈现」半边属 02 票：练习页切换器 02 才落地，「进题停在档案默认上」成立后练习页才有可断言的呈现；本票冒烟覆盖设置页半边。
- `scripts/smoke.mjs` 顺手兑现 launch() 注释早已承诺的 playwright 自带浏览器回退（系统无 Edge/Chrome 也可跑冒烟；需先 `npx playwright-core install chromium-headless-shell`）。属共享测试基建改动、与本票功能无关，独立成一个 commit。
- 评审（双轴并行）收尾：`SettingsPatch` 移入接缝 `types.ts`、`Engine.updateSettings` 改用之（消除与内联签名的重复声明）；`report.test.ts` 补「旧备份无 fillMode 键可导入、解析落档即收敛软键盘」专测（封住冒烟分不清 parseBackup 收敛与 loadSettings 兜底的口子）。评审结论：两轴均无硬违规。
- 验证：`npm run typecheck` 过、`npm test` 312 过（settings.test.ts 新增 4 条、report.test.ts 新增 1 条）、`npm run build && npm run test:smoke` 0 失败（通过计数随全流程拦截重试路径浮动）。
