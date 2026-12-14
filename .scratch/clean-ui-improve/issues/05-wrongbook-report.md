# 05: 错题本与学情报告——复述收敛 + 题库卡移设置页

**What to build:** 错题本按 spec「错题本」节：删视图头两句规则（「每条错题按…才移出」）、「只练这个考点」预解释（单落点 = 确认弹窗）、队列卡算法尾缀（「重做优先出没做过的…」）、wb-foot 三句；`redoGateNote` 压短「今天的错题要过一晚才能重做——明天再来」（删「隔天回忆才有效」）；空态压一句；确认弹窗压短「将以临时范围只练【{point}】，设置页的长期范围不变」。报告页按 spec「学情报告」节：删视图头「同源」句、四节口径注（`pointsNote` / `causesNote` / `wordsNote` / `redo.note`）、「同源」「练习口径」sub-tag；`backup.hint` 压一句；`lastLabel` 保留。题库卡整卡移设置页（导出 / 导入 / 恢复三按钮 + 校验报告显示位），说明压一行「导入自动校验，不过不落库」，删「给改题的人」「不需要读源码」段；`bankio.ts` 导出文件内注释模板**保留**。导出文本报告保留口径一行（收件人是老师，导出产物例外）。以上引擎文案改动全部同步测试断言。

**Blocked by:** —

**Status:** done

- [x] 错题本四处复述删 + gate 压短 + 空态压一句 + 确认弹窗压短（`wrongbook.ts` / `shell.ts`，测试同步）
- [x] 报告页口径注删、`backup.hint` 压短（`report.ts`，测试同步）
- [x] 题库卡迁设置页 + 说明压一行；报告页只留备份恢复
- [x] 导出文本报告口径行保留（`report.test.ts` 断言不回退）
- [x] `typecheck` + `npm test` + `npm run test:smoke` 过；附错题本（有题 / 空态）+ 报告页 + 设置页题库卡改前改后截图

## Comments

- 2026-12-14（实现）：错题本——视图头规则句、「只练这个考点」预解释、队列卡算法尾缀、wb-foot 全删；`redoGateNote` →「今天的错题要过一晚才能重做——明天再来」（门槛处即落点）、`queueEmptyNote` / `emptyHint` 各压一句、确认弹窗 body 压为「将以临时范围开一组练习，设置页的长期范围不变。」（测试断言翻转 + 新文案）。
- 报告——`ReportVm.pointsNote` / `causesNote` / `wordsNote` / `redo.note` 字段删除（types / report.ts / shell.ts 三处），「同源」「练习口径」sub-tag 与总体口径 span 随删；`backup.hint` 压一句。**导出文本报告保留口径**：`reportText` 改为模块内自成语径行（做过 = 练过 ∪ 记错并集、低于 60% 标薄弱；错因按最近一次计；待重做一行），页脚「同源」句删——数字口径随文件带走给老师，测试断言翻转并补口径行断言。
- 题库卡迁移：静态壳落 `index.html` 设置页末（`#set-bank` + 一行「导入自动校验，不过不落库。」），`bankCardHtml` 去三句规格注、按钮 id 改 `bank-export-json` / `bank-import-file` / `bank-restore`，事件委托从 `#rep-body` 分拆到 `#bank-body`；报告页只剩备份恢复。「导出题库不当作备份」的守卫保留（smoke 跨页核对备份提醒原样不动）；`bankio.ts` 导出文件注释模板不动。
- 孤儿 CSS：`.wb-foot` 规则随删。验证：`typecheck` 过、`npm test` 321 过、`build` + `test:smoke` 201 通过 0 失败；改后截图 `screenshots/after-batch2/`（16 错题本 / 18 报告 / 19 设置含题库卡）。
