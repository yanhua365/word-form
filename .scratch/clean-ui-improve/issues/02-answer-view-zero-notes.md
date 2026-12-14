# 02: 作答界面零常驻说明（练习 + 测验题卡与结果页）

**What to build:** 按 spec「练习 / 测验作答界面」节逐条删：壳层每题重复静态注（输入方式切换器注、done 态口径注、step2 尾缀、step2 判分口径、fillrow 口径注、拼装区注、step3 拼写尾缀、题卡模式标签、标成分说明）；vm 常驻字段与文案（`railNote` 字段随删、`sessionNote` 尾缀删进度本体保留、拦截卡元注、判错盒口径注、解析区「考点：做题时藏、讲解时留」、错因括注）；测验侧（交卷 4 句长注、`miniNote` →「相关速查」、`suggestLabel` 删「自控节奏，不强制」）；组件层（图解标题括注、「做题时藏、讲解时留」同款 ×3、相关速查头默认注简化）。step1 任务句「—— 空格处需要什么词性？」**保留**。删掉的文案出自引擎的（`practice.ts` / `quiz.ts`），字段删除并同步改测试断言；`icptWhy` 与拦截卡判定依据**不动**（教学闭环）。拼写规则与判分口径两句暂从界面消失，04 票落进方法页。

**Blocked by:** —

**Status:** done

- [x] shell.ts 静态注九处删（spec 清单为准）；step1 任务句保留
- [x] practice.ts：`railNote` 字段删、`sessionNote` 尾缀删、拦截卡元注删、错因括注删；quiz.ts：结果长注删、`miniNote` 简化、`suggestLabel` 尾缀删
- [x] components.ts：图解括注、「做题时藏、讲解时留」×3、相关速查头默认注「相关速查」
- [x] 引擎 / 组件测试断言同步；新断言：vm 不再输出被删字段
- [x] `typecheck` + `npm test` + `npm run test:smoke` 过；附练习三步全流程 + 测验交卷复盘改前改后截图

## Comments

- 2026-12-14（实现）：壳层删九处每题静态注（切换器注、done 态口径注、step2 尾缀、step2 判分口径、fillrow 注、拼装区注、step3 拼写尾缀、练习/测验题卡模式标签、标成分说明）+ 拦截卡元注、判错盒口径注、解析区「做题时藏」注、错因括注；「打开速查表（全表）/（交卷后解锁）」去括注、拦截 tag「拦截 · 成分着色」→「拦截」。step1 任务句「—— 空格处需要什么词性？」保留。练习/测验视图头两句 `.sub` 说明一并删（与题内逐步提示重复）；两侧空态卡说明句删、组末小结只留计数行。
- vm 收敛：`PracticeQuestionVm.railNote` 字段删除（types/practice/shell 三处）；`sessionNote` 收敛为状态短注——`临时范围` / `重做 · 队列 N 题` / `本轮进度 x / y`，规则子句（仅本次生效、不受范围影响、一轮制复述）一并退场（落点见 spec 单一落点表）；`PracticeSummaryVm.note` 删；`QuizResultVm.note` / `miniNote` 删、`suggestLabel` 去「自控节奏，不强制」。`cheatMiniHtml` 去注参、头部固定「相关速查」（交互项 4 随票完成）；`reviewDetailHtml` 去 `miniNote` 参；`diagramHtml` 默认标题「成分图解」。
- 孤儿 CSS 随删：`.sr-note` / `.icpt .note` / `.banner .w` 规则。
- 测试：practice（键形清单去 railNote、拦截计数断言保留）、round / wrongbook / quiz 断言翻转为 `not.toContain` 与 `'字段' in vm` 反证；ui-components 五处签名跟随。322 过、smoke 202 过（`只标成分` toast 是 07 票对象，未动）。
- 改后截图 21 张（`screenshots/after-batch1/`），与 `before/` 成对供批一目检。
