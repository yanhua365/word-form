# 01: 视觉地基——弱化文字样式收敛 + 弹层按钮主次

**What to build:** `src/ui/shell.css` 里的弱化文字样式收敛为一套：现状 8 种混用（`.note` 12px、`.sub` 14px、`.sub-tag` 11.5px、`.sr-note` 12.5px、`.icpt .note` 11.5px、`.wb-foot`、`.method-foot`、`.big-entry p` 等），定一个统一字级与灰阶，全部现存弱化文字改挂统一样式（保留类名统一其值或收敛类名，以改动最小为准）；后续票删掉大部分常驻说明后，幸存者已在该体系上。弹层（confirm / profile / onboard / cheat）按钮主次统一：确认类 = 主色、取消类 = 次级。**只动样式不动文案**——文案删除归 02–07 票。动工前先从当前 master 状态采集全视图改前截图到 `.scratch/clean-ui-improve/screenshots/before/`（截图不入库）。

**Blocked by:** —

**Status:** claimed

- [ ] 弱化文字样式单一定义，全仓引用统一；grep 无游离的灰色小字 `font-size` 散值
- [ ] 弹层确认 / 取消按钮主次样式统一且视觉可区分
- [ ] `[hidden] { display: none }` 兜底纪律不破坏（见 CODING_STANDARDS UI 壳机制）
- [ ] `typecheck` + `npm test` + `npm run test:smoke` 过；附首页 / 练习题卡 / 设置页 / 一个弹层的改前改后截图

## Comments
