# 04: 壳交互 n/N 徽标 + 撤确定按钮 + 冒烟更新

**What to build:** UI 壳纵切（spec 交互规格，决策 2/3）。`src/ui/shell.ts` + `src/ui/shell.css`：
- 撤第 2 步「确定」按钮（#p-confirm）及其接线；考点 chips 点击改转发 `engine.pickPoint(...)`（不再 toggle/暂存）。
- 第 2 步步骤行加常驻计数徽标 n/N（视图模型 counter → 渲染；单考点题显示 1/1——统一显示，无计数器缺位信号）；徽标是状态标签，无说明文字（常驻说明为零纪律）。
- 错选 ✗ 锁定态沿用 missed 样式；选对 on 态沿用现有选中样式；CSS 增量限徽标。
- `scripts/smoke.mjs`：第 2 步交互断言更新（无确定按钮、点错即锁即出线索、n/N 徽标、选满自动进第 3 步）。

**Blocked by:** 03

**Status:** done

- [x] #p-confirm 撤除、chips 接 pickPoint、徽标渲染（.pt-count 胶囊，brand-soft 底）+ CSS；徽标随 done 收敛退场
- [x] `scripts/smoke.mjs` 断言更新并通过（`npm run build && npm run test:smoke`：216 通过 / 0 失败）——无确定按钮 + 徽标在场、集齐自动进第 3 步、done 徽标退场；completeStep2 驱动改「逐轮点第一枚未锁定 chip，4 轮内必集齐」
- [x] `npm run typecheck` / `npm test` 全绿

## Comments

- **2026-12-15 · 实现**：错选锁定（missed + disabled）的作答期形态由引擎单测覆盖（错选即判例），smoke 不再断言「必见错项」——不预知题面时错选路径非确定性，沿用第 1 步同款 missed 渲染（smoke 第 1 步拦截段已核）。驱动器仍返回 {hadHint, missedN} 备查。

## Comments
