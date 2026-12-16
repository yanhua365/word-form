# 06 · Phase 4：终检与验收

Status: resolved
Type: task
来源: `.scratch/question-db/plan.md` §8（票表 06）；阻塞于 05（已 resolved）
备注: **人工抽查按用户指示跳过**（含 hard/双考点全查）——清单留档本文件，后续如需人查可直接取用

## 任务

200 题终库（batch-1..4 合并）按 plan §8 验收清单逐项核验：CLI 终库契约、逐条过目
warnings、source/出处可回溯、词表覆盖；hard + 双考点人工全查按用户指示跳过。

## 验收

- [x] 合并终库 `questions.json`（200 题）落盘；CLI 终库契约跑通：**blockers 0 条** ✓
- [x] 29 叶全部按主考点覆盖，每叶 ≥ 4（最少 4：系动词后接形容词/修饰实义动词等 13 叶；
      最多 15：过去分词（被动/完成））✓
- [x] 基础：中考 = 61:139（0.305，容差 ±0.06 内）✓
- [x] source 标记齐全 200/200；改编题 38 题（真题 30 + 专项 8）全部带 ref 可回溯到
      raw/ 文件 + 原题位置（单选改编注明改编幅度）✓
- [x] 词表覆盖：145 条 out-of-vocab 警告逐条过目，159 个词全部落入既定豁免类——
      屈折派生（表内基词程序化归约核实）/缩写/所有格/人名地名/复合拆词/yours/yuan；
      **两个实际问题已修复**（见 Answer）✓
- [ ] hard（21 题）+ 双考点（6 题）人工全查——**按用户指示跳过**

## Answer

终检通过。产物：`.scratch/question-db/questions.json`（终库合并基线，200 题，scope/cheat
与内置库同源）。

**发现并修复的两处实际问题**

1. `wait` 为 1600 表内词而转录缺失（三份 raw/ 本地词表均收）→ vocab-1600.json/.txt
   补录（02 票已加评论）。`waiters` 由此成为表内合法派生。
2. b3-irp1 题干含 `harvesting`——harvest 在三份本地 1600 词表均不收，判定超纲，
   AI 生成题无忠实约束 → 题干改写 "They are harvesting rice." → "They are growing
   rice."（parts 第 3 块同步，answer/clues 不变，batch-3.json 与终库均已更新）。

**留档：hard 21 题**（人查跳过，后续需要时取用）

- 批 1：b1-s2、b1-fut4、b1-pp3、b1-pp4、b1-i1、b1-der3
- 批 2：b2-cmp3、b2-fua4、b2-p3、b2-fut3*、b2-pp3（* 双考点）
- 批 3：b3-cmp3、b3-lv3、b3-p4、b3-fut3*、b3-pp3*
- 批 4：b4-cmp4、b4-sup4、b4-p5、b4-fut4*、b4-pp5*

**留档：双考点 6 题**：b2-fut3、b2-pp2、b3-fut3、b3-pp3、b4-fut4、b4-pp5
（主将从现 ×2、被动×一般现在 ×2、被动×一般过去、将来×被动）

**记录性观察（不阻塞）**

- 定稿范围树实际为 **9 组 29 叶**（票表/commit 记作"10 组 29 叶"）；以 `src/data/scope.ts`
  为准，validateBank 锁定该形状，四批 scope 与其完全一致。
- 真题/模拟/专项/AI 生成四档枚举中「模拟」零使用（素材里无区级模拟卷）。
- 词表文件字母序有转录期遗留的局部乱序（wallet/war 在 water/way 之后），不影响 Set 查询，
  未整理。

## Comments

- 2026-12-16 开工；终库契约 0 阻断 + 警告全类核实 + 出处回溯审计通过后收票。
  200 题合并进程序（src/data/）为后续独立决策，本票不涉及。
