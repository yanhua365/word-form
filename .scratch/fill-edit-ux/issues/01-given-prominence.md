# 01: 原形词醒目——题面所给词升出小灰字

**What to build:** `givenHtml`（`src/ui/components.ts:67`）现整段「所给词 xxx（原形）」是一个微字号灰 span（`.given`，`shell.css:294`）。拆层：**只 xxx 醒目**——字号提至与句子同级（17.5px）+ 粗体 + 主题色（`--brand`）；「所给词」「（原形）」前后缀保持现小灰字零改动。纯句子（`questionHtml`）与「标成分」（`partsSentenceHtml`）两种题面变体同享同一 `givenHtml`，自然一致；练习与测验同一题面组件，全部生效。零文案改动。醒目感不足时在截图终验上调（整段升级或再放大），不预设。

**Status:** ready-for-agent

- [ ] `givenHtml` 词与前后缀分层，新样式类落 `shell.css`
- [ ] 练习 + 测验题面生效；标成分变体同享
- [ ] `typecheck` + `npm test` + `npm run test:smoke` 过；附题面改前改后截图
