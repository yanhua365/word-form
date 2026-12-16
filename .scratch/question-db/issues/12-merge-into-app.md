# 12 · 600 题终库合并进程序（ADR-0005）

Status: resolved
Type: task
来源: grilling 会话定稿（2026-12-16，两轮问答前沿清空）；阻塞于 11（已 resolved）
备注: 决策记录在 `docs/adr/0005-question-db-600-as-built-in-bank.md`；GLOSSARY「来源（source）」词条同步修订

## 任务

600 题终库上位为程序内置题库，替换旧 50 题种子库（程序未发布，不做存量数据迁移）。
合并机制四条（grilling 定稿）：

1. master 数据留在产线（.scratch/question-db/questions.json），生成脚本一键产出 src/data/questions.ts
2. 构建期内置、单包不拆（smoke 的 file:// 离线红线锁死构建期内置）
3. 契约归一：qdbBankContract（600/29 叶/12/0.3）收编进 src/engine/validate.ts，tests 断言内置终库过契约
4. source 进数据不进 UI

## 验收

- [x] 旧 50 题撤出 src/data（整体迁 tests/fixtures 作校验破坏性夹具），600 题生成物上位 ✓
- [x] 生成脚本 npm run qdb:gen 提交、可重复（id 唯一核过；JSON 自带 scope/cheat 段与 src/data 单源逐字一致，程序化核对） ✓
- [x] 契约单源引擎：BUILT_IN_BANK_CONTRACT + BUILT_IN_MIN_PER_LEAF + leafMinIssues 在 validate.ts；bankio 导入警告与 CLI 同参 ✓
- [x] tests 全绿（362/362，含内置终库内容承诺块重写与来源必标断言） ✓
- [x] smoke 全绿（226/226；拼装通过路径改走单题库导入机制，最稀词性改副词 7/600） ✓
- [x] qdb CLI 终库契约仍 0 阻断（产线服务不受影响） ✓

## Answer

合并完成，四条机制全部落地：

- **数据层**：`scripts/gen-bank.mjs` 读产线 master JSON → 生成 `src/data/questions.ts`
  （600 题，文件头注明 generated 勿手改）；旧 50 题经 git mv 迁 `tests/fixtures/legacy-questions.ts`
  + `legacy-bank.ts` 整库夹具（结构全绿，40 余处坏题注入夹具锚定其 id，仅测试可见不进 bundle）。
  JSON 自带 scope/cheat 段与 src/data 单源逐字一致（程序化核对），单源不动。
- **契约归一**：`BUILT_IN_BANK_CONTRACT`（600 / 全 29 叶 / 0.3 ±0.06，叶名单从 SCOPE 单源导出）
  + `BUILT_IN_MIN_PER_LEAF`（12）+ `leafMinIssues` 收编 `src/engine/validate.ts`；
  bankio.checkImportable 导入警告按内置契约跑；scripts/qdb-validate.ts 与 CLI 改 import 单源，
  批级契约留 scripts。ADR-0004「bank 级断言撤出引擎」的半个口径被翻转（内置库即量产库），
  但仍走显式契约 + 纯函数，validateBank 职责不变。
- **测试重写**：内置终库内容承诺块（600 题 / 基础 185:中考 415 / 29 叶全覆盖 / 每叶 ≥ 12 /
  副考点 16 题 / source 每题必标）；bank-import 的「50/49/48 题」文案与 p1/p2/p3/poss1 锚
  全部重锚新库 id；SEED_BANK 更名 BUILT_IN_BANK。全库导入校验 ~1s/遍（真机可接受，
  两个全量导入用例超时放宽 30s）。
- **smoke**：拼装通过路径原锚「三单叶唯一题 tri2」失效（600 库下该叶几十题）——改走
  题库导入机制：导入已知答案单题库（smoke3 go→goes）驱动点选拼装，用完恢复内置；
  最稀词性从数词（4/50）变副词（7/600），拦截驱动与注释同步。
- **构建**：dist/index.html 854KB 单文件（gzip 186KB），file:// 离线红线检查全过。
