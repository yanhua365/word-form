# 02: 作答界面零常驻说明（练习 + 测验题卡与结果页）

**What to build:** 按 spec「练习 / 测验作答界面」节逐条删：壳层每题重复静态注（输入方式切换器注、done 态口径注、step2 尾缀、step2 判分口径、fillrow 口径注、拼装区注、step3 拼写尾缀、题卡模式标签、标成分说明）；vm 常驻字段与文案（`railNote` 字段随删、`sessionNote` 尾缀删进度本体保留、拦截卡元注、判错盒口径注、解析区「考点：做题时藏、讲解时留」、错因括注）；测验侧（交卷 4 句长注、`miniNote` →「相关速查」、`suggestLabel` 删「自控节奏，不强制」）；组件层（图解标题括注、「做题时藏、讲解时留」同款 ×3、相关速查头默认注简化）。step1 任务句「—— 空格处需要什么词性？」**保留**。删掉的文案出自引擎的（`practice.ts` / `quiz.ts`），字段删除并同步改测试断言；`icptWhy` 与拦截卡判定依据**不动**（教学闭环）。拼写规则与判分口径两句暂从界面消失，04 票落进方法页。

**Blocked by:** —

**Status:** claimed

- [ ] shell.ts 静态注九处删（spec 清单为准）；step1 任务句保留
- [ ] practice.ts：`railNote` 字段删、`sessionNote` 尾缀删、拦截卡元注删、错因括注删；quiz.ts：结果长注删、`miniNote` 简化、`suggestLabel` 尾缀删
- [ ] components.ts：图解括注、「做题时藏、讲解时留」×3、相关速查头默认注「相关速查」
- [ ] 引擎 / 组件测试断言同步；新断言：vm 不再输出被删字段
- [ ] `typecheck` + `npm test` + `npm run test:smoke` 过；附练习三步全流程 + 测验交卷复盘改前改后截图

## Comments
