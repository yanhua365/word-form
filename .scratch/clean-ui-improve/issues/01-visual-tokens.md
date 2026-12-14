# 01: 视觉地基——弱化文字样式收敛 + 弹层按钮主次

**What to build:** `src/ui/shell.css` 里的弱化文字样式收敛为一套：现状 8 种混用（`.note` 12px、`.sub` 14px、`.sub-tag` 11.5px、`.sr-note` 12.5px、`.icpt .note` 11.5px、`.wb-foot`、`.method-foot`、`.big-entry p` 等），定一个统一字级与灰阶，全部现存弱化文字改挂统一样式（保留类名统一其值或收敛类名，以改动最小为准）；后续票删掉大部分常驻说明后，幸存者已在该体系上。弹层（confirm / profile / onboard / cheat）按钮主次统一：确认类 = 主色、取消类 = 次级。**只动样式不动文案**——文案删除归 02–07 票。动工前先从当前 master 状态采集全视图改前截图到 `.scratch/clean-ui-improve/screenshots/before/`（截图不入库）。

**Blocked by:** —

**Status:** done

- [x] 弱化文字样式单一定义，全仓引用统一；grep 无游离的灰色小字 `font-size` 散值
- [x] 弹层确认 / 取消按钮主次样式统一且视觉可区分
- [x] `[hidden] { display: none }` 兜底纪律不破坏（见 CODING_STANDARDS UI 壳机制）
- [x] `typecheck` + `npm test` + `npm run test:smoke` 过；附首页 / 练习题卡 / 设置页 / 一个弹层的改前改后截图

## Comments

- 2026-12-14（实现）：定两级字阶 token——`--note-size: 13px`（说明注族：`.note`/`.sub`/`.pick-sub`/`.pick-empty`/`.sr-note`/`.err-log`/`.big-entry p`/`.bank-issues`/`.step3 p`）与 `--micro-size: 12px`（组件内微型元数据族：`.sub-tag`/`.pc-sub`/`.cnt`/`.sl-step`/`.sl-chev`/`.given`/`.wb-cnt`/`.wb-date`/`.tile .t-label`/`.dg-title`/`.cheat-mini-head`/footer），原 12/12.5/13.5/11.5px 散值全部收敛；标签胶囊（`.tag*`）属标签族不在此列。
- 按钮主次：primary 实心主色 + hover 加深、次级描边 hover 只加深描边（不抢主色权重）、danger 红描边 hover 补底色；新增 `:focus-visible` 焦点环。`.icpt .note` 11.5px 覆盖未动（02 票随标记删除一并清）。
- 改前截图 21 张（`.scratch/clean-ui-improve/screenshots/before/`，含拦截卡入镜）；`scripts/shoot.mjs` 沉淀为目检基建，`.gitignore` 盖住截图目录。
- 验证：`typecheck` 过、`npm test` 322 过、`build` + `test:smoke` 202 通过 0 失败。
