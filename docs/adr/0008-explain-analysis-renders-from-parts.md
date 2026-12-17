# 解析成分分析单源 parts（骨架式 diagram 渲染退场）

题卡「标成分」与解析「成分图解」是两个互不校验的数据源：前者 `parts`（校验器强制拼回 pre/post），后者手写 `diagram`（`{subj, link?, blank, blankLabel, obj?, why}`，无交叉校验）。用户报告解析成分标记错误/丢失（2026-12-17，截图题 b5-i3：骨架渲染成 `father driving .`）。全库 50 道 hard 题实测：**link/obj 使用率 0/50**——连设计支持的「主系表」都没落地（`It better .` 丢系动词、`the sun biggest .`、`His illness illness .` 空格即主语被塞进 subj）；约 16 题的空格是谓语/状语/定语/介词宾语/主语位置，四槽 schema 结构上表达不了正确骨架。逐题手修数据救不了全部。question-db 用户裁决（2026-12-17）：改用 parts 渲染。

**Decision**：练习解析与测验复盘的成分分析改由壳按同一题的 `parts` 渲染（`explainDiagramHtml`，与题卡「标成分」同函数同数据，讲解形态填正确形式），`diagram` 数据只消费其 `why` 作判定依据（引擎 VM 字段 `diagram → diagramWhy`，复盘行补 `parts`）。`diagramHtml` 与骨架 CSS（`.dg-sentence/.dg-sub/.dg-link/.dg-blank/.dg-obj/.dg-legend`）删除。

**Considered Options**: 骨架图解修数据（需扩 schema 槽位 + 产线 50 题手修 + 迁移流程，且谓语/状语/定语/空格即主语等结构仍表达不了）、「标成分开关」全句着色（采纳）——落选理由：手修是持续的失真源，parts 有校验器兜底永不漂移。

**Consequences**: 解析从「骨架示范」升级为完整成分着色（spec 故事 26「主系表/主谓宾着色图解」的超集）；`Diagram` 的 subj/link/blank/blankLabel 沦为写而不读的数据（短期不动，避免产线 schema 迁移；若后续做题库编辑器再考虑瘦身）；50 题解析呈现一次性修正，着色/图例的正确性由既有 parts 校验兜底。GLOSSARY 无词条变化（「图解档」语义 = 解析带成分分析，载体换了）。
