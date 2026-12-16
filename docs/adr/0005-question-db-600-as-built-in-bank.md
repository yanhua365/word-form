# 内置题库替换为 question-db 600 题终库

question-db 二期终检通过（600 题，`.scratch/question-db/plan.md` §10.5 全项 ✓）后，2026-12-16 grilling 会话定稿合并方式：**旧 50 题种子库整体撤出，600 题终库上位为唯一内置题库**（程序未发布，无存量数据兼容负担）。合并机制四条：

1. **master 数据留在产线**：`.scratch/question-db/questions.json` 仍是唯一数据源（批次回炉、三期增产都在那里发生）；提交一个小生成脚本把 JSON 一键产出 `src/data/questions.ts`（文件头注明 generated 勿手改）。合并动作可重复、可审计。
2. **构建期内置、单包不拆**：600 题（~1MB 源码）打进主 bundle。运行时 fetch 本地 JSON 在 smoke 的 `file://` 离线零外部请求红线下被 CORS 拦死，构建期内置是被离线红线锁死的唯一解；懒加载拆 chunk 在本地离线场景纯负担。
3. **契约归一**：`qdbBankContract`（600 题 / 29 叶 / 每叶 ≥ 12 / 3:7±0.06）收编进 `src/engine/validate.ts`，替换旧 `BANK_CONTENT_CONTRACT`（50 题 / 遗留 23 叶）；`scripts/qdb-validate.ts` 改为 import 该契约（批次级 `batchBankContract` 留 scripts）；tests 断言内置终库过契约，防回归。这翻转 ADR-0004 的半个口径——bank 级断言当年因「内置库与量产库是两份承诺」撤出引擎；如今内置库**就是**那份量产库，契约回到引擎但仍走显式 `BankContentContract` + `bankContentIssues` 纯函数，`validateBank` 职责不变。
4. **source 进数据不进 UI**：每题来源（真题/模拟/专项/AI 生成 + raw/ 出处）随库进程序存档可回溯，界面不暴露——与 variantGroup 不暴露同口径。

**Considered Options**: 650 并存（旧 50 题保留——双库并存意味着两套契约、两套抽查口径，且旧库无法覆盖新 6 叶是 ADR-0004 已认定的结构性缺口）；运行时 fetch JSON（file:// 红线否决）；bankio 手动导入当主路径（不开箱即用，且它本就是可选补充而非本题主语）；一次性转换不留脚本（questions.json 将来重生成时合并不可重复）；契约两处各自维护（漂移风险）——均落选。

**Consequences**: 旧题 id（poss1/tri1 等）消失，按 id 记账的持久化数据（round.done / recent.ever / 错题本）对旧 id 失效——程序未发布不迁移，防御性降级（home redoCount 剔除库外 id、report/wrongbook byId 映射）已有；tests 对旧库的普查（count 50 / 基础 15:中考 35 / 逐词性答案普查 / 「50 题」文案）按新终库重写；`scripts/smoke.mjs` 的「数词 4/50 最稀词性」改从内置库动态计算最稀词性，消灭改库必改 smoke 的脆断言；questions.json 自带的 scope/cheat 段与 `src/data/scope.ts`/`cheat.ts` 内容逐字核对后以 src/data 为单源，JSON 段仅服务导入自洽；点选块（TILE_SETS）已在前序票扩到位，600 题过 `answer-unbuildable` 校验为既成事实。详见 `.scratch/question-db/issues/12-merge-into-app.md`。
