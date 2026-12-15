# 01: 拆叶「一般现在时（三单）」+ 校验器重整 + tri1/tri2 重标注

**What to build:** 范围树动词组拆叶与校验器纵切（spec 决策 5/6/7）。`src/data/scope.ts` 动词组 4→5 叶：`'一般现在时（三单）'` → `'一般现在时'` + `'三单（主谓一致）'`；`src/engine/validate.ts` 的叶子数规格动词组 4→5、「9 组 27 叶」承诺改 28。副考点断言重整：撤 `change-signature-missing`（变化签名表覆盖门）与 `subpoint-not-crossing`（产出交叉两等式判据）——产出交叉与结构依赖皆可标（ADR-0003）；保留 ∈ pointOptions、≠ 主、彼此互异；pointOptions 规则注释改「主 + 副（如有）+ 互异干扰项，共 4 项」。tri1/tri2 重标注（叶名消失，题目必须同票改，否则 point 指向不存在叶子）：tri1 [一般现在时(主), 三单（主谓一致）(次)]、tri2 [三单（主谓一致）(主), 一般现在时(次)]——tri2 主次翻转给新叶覆盖（每叶有主，validate.ts 全覆盖按 q.point 检查）；两题 pointOptions = 主 + 次 + 一般过去时 + 现在进行时；pointHint 双考点覆盖，tri2 以主谓一致为主线。

**Blocked by:** None (can start immediately).

**Status:** done

- [x] `src/data/scope.ts`：动词组拆叶，注释「9 组 27 叶」改 28
- [x] `src/engine/validate.ts`：expected 动词 4→5、27 叶承诺改 28；撤两断言（`change-signature-missing` / `subpoint-not-crossing`）；`point-changes.ts` 经 grep 确认零消费（「可拼出」断言走 tiles）整体退役，`SurfaceChange`/`PointChangeEntry` 类型随撤；变式组规则改按标注集合签名比对（tri1/tri2 同组主次互换合法）；pointOptions 规则注释与副考点段注释同步新口径
- [x] tri1：point='一般现在时'、subPoints=['三单（主谓一致）']、pointOptions=[一般现在时, 三单（主谓一致）, 一般过去时, 现在进行时]、pointHint 覆盖双考点
- [x] tri2：point='三单（主谓一致）'、subPoints=['一般现在时']、pointOptions=[三单（主谓一致）, 一般现在时, 一般过去时, 现在进行时]、pointHint 重写以主谓一致为主线
- [x] `tests/bank-validate.test.ts`：三例「结构交叉冒充拒标」撤除，换正例「结构依赖过校验」（sup2 注入，摘 variantGroup 隔离变式签名）；poss1/tri1/tri2 过校验；注入面保留 ∈options / =主 / 重复三断言；「仅 poss1 标注」数据承诺改 13 题清单
- [x] `npm run typecheck` / `npm test` 全绿；作答界面零改动（判分仍是宽容口径，03 票才翻）

## Comments

- **2026-12-15 · 实现**：随 grill 收口同分支落地。三处票外发现：① 动词组 6 题的 pointOptions 以旧叶名作干扰项，批量改「一般现在时」；② 变式组规则（`variant-group-mismatch`）按主考点单值比对，tri1/tri2 同组不同主被误拦——改按 `[point, ...subPoints]` 排序签名；③ smoke.mjs 范围计数断言 27→28、导入 fixture 动词组随新规格（smoke 交互断言留 04 票）。

## Comments
