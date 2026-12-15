# 01: 原形词醒目——题面所给词升出小灰字

**What to build:** `givenHtml`（`src/ui/components.ts:67`）现整段「所给词 xxx（原形）」是一个微字号灰 span（`.given`，`shell.css:294`）。拆层：**只 xxx 醒目**——字号提至与句子同级（17.5px）+ 粗体 + 主题色（`--brand`）；「所给词」「（原形）」前后缀保持现小灰字零改动。纯句子（`questionHtml`）与「标成分」（`partsSentenceHtml`）两种题面变体同享同一 `givenHtml`，自然一致；练习与测验同一题面组件，全部生效。零文案改动。醒目感不足时在截图终验上调（整段升级或再放大），不预设。

**Status:** done

- [x] `givenHtml` 词与前后缀分层，新样式类落 `shell.css`
- [x] 练习 + 测验题面生效；标成分变体同享
- [x] `typecheck` + `npm test` + `npm run test:smoke` 过；附题面改前改后截图

## Comments

- 2026-12-15（实现）：`givenHtml` 词升出 `<b class="given-word">`（`components.ts`），前后缀留在 `.given` 小灰字零改动；新样式 `.given-word`（粗体 + `--brand`）落 `shell.css`。普通句 / 标成分 / 拦截卡 / 方法页例题共用同一函数，一处生效。
- 评审回合（双轴 sub-agent 评审）：Spec 轴指出 Q8「练习 + 测验…全部生效，不为测验做减法」要求测验卷面同享醒目三要素，且给 `(given)` 的词加醒目层不改一字、不违零文案改动——补 `quizCardHtml` 卷面词升出（复盘行 `.rq` 是讲解语境非题面，不动）；字号单源化：`--sentence-size` 落 `:root`（17.5px），`.sentence` / `.given-word` 消费，`.icpt`（16px）/ `.quiz-card`（16.5px）改为变量降档——顺带修复拦截卡里词反大于句身的偏差（Standards 轴同报）。smoke 加「卷面所给词升出醒目层」断言。
- 测试：ui-components 三处断言跟随新标记；321 过、smoke 202 过、typecheck 过。
- 题面改前改后截图：`screenshots/01-before-{plain,parts,icpt,quiz}.png` / `01-after-{plain,parts,icpt,quiz}.png`（拍法见 `shoot.mjs`）。
