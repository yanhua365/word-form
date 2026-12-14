# 03: 原形速插按钮——「插入原形」

**What to build:** 术语「原形速插」（GLOSSARY 已立）在软键盘 / 打字两式的实例。`.fillrow` 变三元素 `[插入原形（次级 mini）] [输入框] [提交答案（主）]`：输入框左侧新次级小按钮，静态文案「插入原形」，不随题显示具体词；**点选构造档隐藏**（原形块已在）。行为：在当前光标处插入 `canonicalForm(q.given)`，可重复按，光标停在插入内容之后，不覆盖已有内容；`mousedown preventDefault` 不抢焦点；**使 buildSeq 失效**（与软键盘编辑同规则，点块重新接管）；题目 resolved 后随输入框一并失效。同形词（cut→cut）一键即正确为接受行为——「判断无需变化」仍是用户的作答（防泄底不涉：词在题面，无题面外信息）。

**Blocked by:** 02

**Status:** ready-for-agent

- [ ] 引擎命令 + 纯函数（光标处插入、buildSeq 失效、stepGate(3) 守卫）+ vitest 用例
- [ ] 壳侧按钮渲染（build 隐藏、resolved 失效）+ 事件接线 + 光标后置
- [ ] `typecheck` + `npm test` + `npm run test:smoke` 过；附按钮三态（软键盘 / 打字 / build 隐藏）截图
