# 03 · Phase 1：CLI 校验脚本 + `source` 字段 schema 扩展

Status: resolved
Type: task
来源: `.scratch/question-db/plan.md` §5（票表 03）

## 任务

1. **schema 扩展**：`QuestionRecord` 增可选 `source` 字段——`真题` / `模拟` / `专项` / `AI 生成`
   四档；真题/模拟/专项须附 raw/ 出处（文件 + 原题位置）；内置 50 题不回填（Q15）。
   `bankio` 导出模板与导入解析同步支持。
2. **CLI 校验脚本**：复用 `bankio.parseBankImport` + `validateBank` + `bankContentIssues`，
   对独立 JSON 题库跑 blockers/warnings。程序本身零改动、不参数化（Q8）——200 题库的
   库级约束（目标题数 / 全 29 叶覆盖 / 3:7）由脚本传自己的契约断言；另加本库特有断言：
   每叶（主考点）≥ 4 题、每题 source 齐全、超纲检查（given 与题干词对照 02 票 vocab-1600，
   警告级——派生词允许注明后豁免）。

## 设计要点（开工时定稿）

- `source?: { kind: '真题'|'模拟'|'专项'|'AI 生成'; ref?: string }` 单字段结构；
  kind ∈ 四档由校验器把关，ref 仅素材三档必填、AI 生成不带。
- CLI 运行器：tsx devDep（node_modules 现无 tsx/vite-node 直跑入口，引擎全为无扩展名
  ESM 导入，Node 原生 strip-types 解析不了）；脚本拆两文件——纯逻辑（导出契约与
  断言纯函数，测试可 import）+ 薄 CLI（argv / 打印 / exit code）。
- schemaVersion 保持 1：可选字段双向兼容（旧文件无 source 可导入，新字段被旧应用忽略）。
- typecheck include 增 `scripts`（CLI 薄文件一并受查）。

## 验收

- [ ] `npm run typecheck` / `npm test` / `npm run test:smoke` 全绿
- [ ] source 三态校验齐：kind 非法 / 素材档缺 ref / AI 生成带 ref，均被 validateBank 拦截；
      bankio 导入导出 roundtrip
- [ ] CLI 对样例题库跑通：blockers（200 题 / 全叶覆盖 / 配比 / 每叶 ≥4 / source 齐全）、
      warnings（超纲）分级正确，退出码随 blockers
- [ ] spec 数据模型修订注记 + GLOSSARY 词条

## Comments

- 2026-12-16 开工。

## Answer

交付按「设计要点」逐条落地，验收全过。实现清单：

1. **schema**（`src/data/types.ts`）：`SourceKind` 四档 + `QuestionSource { kind, ref? }` + 可选
   `source` 字段；内置 50 题不回填（Q15）。
2. **校验器**（`src/engine/validate.ts`）：导出 `SOURCE_KINDS` 单源（bankio/CLI 同用）；
   三态把关 `question/source-kind-invalid`（kind 非四档）/ `question/source-ref-missing`
   （素材档缺 raw/ 出处）/ `question/source-ref-foreign`（AI 生成带 ref）。
3. **bankio**（`src/engine/bankio.ts`）：模板加 `source` + `//source`（示例「真题」带 ref；
   `Required<QuestionRecord>` 钉死模板跟进）；导入解析 `{kind, ref?}` 形状，坏形状拒绝点名字段；
   schemaVersion 保持 1（可选字段双向兼容）。
4. **CLI**：`scripts/qdb-validate.ts`（纯逻辑：`qdbBankContract` 200 题契约——requiredLeaves
   由题库自身 scope 导出，validateBank 已锁 10 组 29 叶形状 + `leafMinIssues` 每叶 ≥4（主考点计）
   + `sourceMissingIssues` + `buildVocabSet`/`extractEnglishWords`/`vocabIssues` 超纲警告）
   + `scripts/qdb-validate-cli.ts`（薄 CLI：argv / 分级打印 / 退出码 0/1/2）；
   `npm run qdb:validate`（tsx 运行）。typecheck include 增 `scripts`、devDeps 增 tsx + @types/node。
5. **02 票交付物口径补丁**（`vocab-1600.json`）：be/do/have 词条补 vars 变位
   （am/is/are/being/was/were；does/doing；has/having）——原转录只收原形，is/are 被误报表外；
   配套 `buildVocabSet` 拆逗号粘连行（be 的过去式原为 "was, were" 一行）。修补后内置库样例的
   超纲警告从 39 → 33 条，余量为真派生词/人名/缩写（设计内人工豁免类）。
   **给 04/05 票的纪律**：题干人名尽量取课标表内（Lucy/Tom/Mike/李明拼音均会报警告）；
   屈折派生（复数 / -ing / -ed）报警告属预期，抽查时注明豁免即可。
6. **测试**：`bank-validate` source 用例族 5 条；`bank-import` roundtrip/坏形状/无 source 兼容 3 条；
   `bank-export` FIELDS 增 `source`（模板断言自动覆盖）；新建 `tests/qdb-validate.test.ts`
   （leaf-min 主考点计数 / source 齐全 / 词表收集与逗号拆分 / 词提取 / 200 契约接线 / checkQdbBank
   组装分级）。

验证：`npm run typecheck` ✓；`npm test` 356/356 ✓；`npm run build && npm run test:smoke` 225/0 ✓。
CLI 端到端实跑（内置 50 题库导出为样例输入）：83 条阻断（200 契约 / 新 6 叶 coverage / 每叶 ≥4 /
source 齐全）+ 33 条超纲警告，退出码 1，分级与文案符合预期。
