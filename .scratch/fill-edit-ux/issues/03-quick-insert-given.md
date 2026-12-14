# 03: 原形速插按钮——「插入原形」

**What to build:** 术语「原形速插」（GLOSSARY 已立）在软键盘 / 打字两式的实例。`.fillrow` 变三元素 `[插入原形（次级 mini）] [输入框] [提交答案（主）]`：输入框左侧新次级小按钮，静态文案「插入原形」，不随题显示具体词；**点选构造档隐藏**（原形块已在）。行为：在当前光标处插入 `canonicalForm(q.given)`，可重复按，光标停在插入内容之后，不覆盖已有内容；`mousedown preventDefault` 不抢焦点；**使 buildSeq 失效**（与软键盘编辑同规则，点块重新接管）；题目 resolved 后随输入框一并失效。同形词（cut→cut）一键即正确为接受行为——「判断无需变化」仍是用户的作答（防泄底不涉：词在题面，无题面外信息）。

**Blocked by:** 02

**Status:** done

- [x] 引擎命令 + 纯函数（光标处插入、buildSeq 失效、stepGate(3) 守卫）+ vitest 用例
- [x] 壳侧按钮渲染（build 隐藏、resolved 失效）+ 事件接线 + 光标后置
- [x] `typecheck` + `npm test` + `npm run test:smoke` 过；附按钮三态（软键盘 / 打字 / build 隐藏）截图

## Comments

- 2026-12-15（实现）：纯函数 `insertGiven(prog, given, base?, cursor?)`——内容取 `canonicalForm(given)`（与拼装区原形块同一取值，引擎成文），委托 `softInsert` 复用 02 票的光标插入与 buildSeq 失效语义；命令层守卫与 softBackspace 同款（stepGate(3) + 现文类型 + `cursorOutOfBounds`），无「空草稿」拒绝（一键即原形是主用例）。壳侧 `#p-insert-given` 次级 mini 按钮进 fillrow 首位（build 档不渲染，resolved 随面板退场）；命中走软键同款局部更新（不整段重画），光标前进 = 新旧串长差（02 票评审「多字勿沿用 +1」的落实）；`mousedown preventDefault` 纪律扩到 `.sk, #p-insert-given`。smoke 七条新断言（首部插入非恒追加 / 光标停在插入内容之后 + 焦点留框 / 可重复按 / ⌫ 删净还原 / 打字在场 / build 隐藏 / resolved 退场）；截图 `screenshots/03-{soft,type,build}.png`（build 档原形块居首、按钮消失，'polite' 跨方式不丢）。
- 排障记录：smoke 还原草稿曾用 `page.fill` ——物理打字不写引擎草稿（单向同步），全量重渲染后旧草稿复活，三处「草稿不丢」断言连坐失败；改走真实机制（连按 ⌫ 逐字符删回 'zz'，顺带压中段删除路径）即消。冒烟排障同 02 票教训：改 smoke 前先 `npm run build`（test:smoke 不自建）。
- 测验卷面不涉：测验无 `.fillrow` / 三式（`FillMode` 类型注释明示「测验不受影响」，卷面纯打字），速插按钮无落点；spec Q8「练习 + 测验同一题面」由 01 票卷面醒目层承接，本票边界与 soft-keyboard 02 票一致。
- 评审回合（双轴 sub-agent 评审）：Spec 轴零发现（三条验收 + 沿既有语义顺延全落实）；Standards 轴两条 Duplicated Code 判断题，采纳其一——softKey / softBackspace / insertGiven 三命令守卫同形（stepGate → 现文类型 → 光标界）提取共享骨架 `draftEditGate`（沿 02 票「提取共享守卫」先例；各命令特有守卫留在原位，拒绝语义不变，typecheck + 329 vitest + 212 smoke 重跑全过）。不采纳：壳侧局部更新块双份（02 票评审已对同款裁决过壳侧保留，两 handler 光标算术与反馈动画本就不同）；测试样板五连（同文件 poss1 纵切先例一致即纪律）。
