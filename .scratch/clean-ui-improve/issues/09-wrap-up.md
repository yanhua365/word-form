# 09: 收口——截图目检汇总、终验与标准落笔

**What to build:** 四批截图目检的最后一批收口：全量改前 / 改后截图清单汇总（按视图组织，供最终目检）；`npm run build` + 全流程冒烟 + 断网终验复跑（file:// 直开单文件产物、全程零外部请求）；本 spec 与九票 Status 行收尾（done）；`CODING_STANDARDS.md` 评审节补一行「作答界面零常驻说明」纪律（指 ADR-0002 与 GLOSSARY「常驻说明 / 触发时机提示 / 任务句」），评审时可查。发现回改项回对应票处理后再收口。

**Blocked by:** 01, 02, 03, 04, 05, 06, 07, 08

**Status:** done

- [x] 全量截图清单汇总、目检通过
- [x] 全流程冒烟 + 断网终验复跑零失败
- [x] `CODING_STANDARDS.md` 补纪律一行；spec / 票 Status 收尾
- [x] 分支可合（合并不在本票：用户确认目检后另行合并 master）

## Comments

- 2026-12-14（实现）：终验复跑——`npm run build` ✓（单文件产物 208 kB）+ `npm run test:smoke` 201 通过 0 失败（含全流程冒烟：选档案 → 答题含拦截 → 交卷出复盘；断网终验：file:// 直开、全程零外部请求、断网段无 console/page 错误）。九票 Status 全 done，spec 加 Status 行；`CODING_STANDARDS.md` 新增「作答界面纪律」节一行（指 ADR-0002 与 GLOSSARY 三词）。
- **截图目检清单汇总**（截图不入库，本地 `.scratch/clean-ui-improve/screenshots/`）：
  - 批一（01–02 视觉地基）与批二（03–05 首页/作答/方法页）：改前 = `before/`（01 票动工前 master 基线，21 张）；改后 = `after-batch1/`、`after-batch2/`（各 21 张）。
  - 批三（06–08）：改前 = `before-batch3/`（a4fd42b 采，21 张 + `22-delete-confirm.png` 为 07 动工前 c2acb9b 补拍）；改后 = `after-batch3/`（22 张）。用户已目检通过（2026-12-14）。
  - 镜头 → 视图对照：01 选择页 · 02 建档弹窗 · 03 首访引导 · 04 首页空态（含欢迎 toast）· 05 练习空态 · 06 练习第 1 步 · 07 拦截卡 · 08 第 2 步多选 · 09 第 3 步 · 10 判错盒（按钮主次）· 11 解析 · 12 组末小结 · 13 首页有数据 · 14 测验作答（quiz-bar）· 15 测验复盘 · 16 错题本 · 17 只练这个考点确认 · 18 学情报告 · 19 设置页 · 20 方法页 · 21 速查表浮层 · 22 删档两次确认第一弹（07 票起 shoot.mjs 新增镜头）。
  - 另有 `spot/` 1 张（批一期间单点抽查）。
- 分支可合：`feature/clean-ui-improve` 干净树、九票全 done、门槛全绿（typecheck / 321 单测 / build / 201 冒烟）；合并 master 由用户确认本清单后另行进行。
- 收口遗留（不影响合并）：练习 / 测验空态卡「一句」槽位空缺（08 票 Comments 已记，「不改文案」优先）；quiz-bar 宽屏折两行（交卷右对齐第二行，08 票 Comments 已记）。
