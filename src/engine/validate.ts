import type { Bank, QuestionRecord, SourceKind } from '../data/types'
import { POS } from '../data/pos'
import { SCOPE } from '../data/scope'
import { canonicalForm } from './normalize'
import { assemblableByTiles } from './tilebuild'

/** 一条校验问题：码（机器可读，测试/工具用）+ 人读信息 + 涉及题目 */
export interface BankIssue {
  code: string
  message: string
  questionId?: string
}

/** 校验报告：ok = 零问题；issues 是视图模型，UI/CLI 可直接呈现 */
export interface BankValidationReport {
  ok: boolean
  issues: BankIssue[]
}

/** 范围树结构规格（spec 数据模型 + question-db 01 票修订）：10 组 29 叶，各组叶子数锁定 */
const SCOPE_SHAPE: Record<string, number> = {
  形容词: 4,
  副词: 2,
  名词: 3,
  动词: 8,
  代词: 4,
  数词: 2,
  否定前缀: 1,
  非谓语: 4,
  词性转换: 1,
}

/**
 * bank 级内容契约（question-db 01 票起撤出 validateBank，改为显式契约 + 纯函数）：
 * validateBank 只管「结构合法 + 逐题标注合法」——叶覆盖/题数/配比是**每份题库各自的承诺**，
 * 不是普适语法。12 票（ADR-0005）起内置库就是 question-db 600 题终库，承诺归一：
 * BUILT_IN_BANK_CONTRACT 即当年量产库契约收编（题数 / 全 29 叶 / 配比 / 每叶下限），
 * 叶名单从 src/data/scope.ts 单源导出、不在引擎复制。
 */
export interface BankContentContract {
  /** 目标题数（恰等） */
  size: number
  /** 必须有题覆盖的叶子考点名（覆盖名单；缺任一即记 bank/coverage） */
  requiredLeaves: readonly string[]
  /** 基础题占比目标与容差（按占比给、不随题量缩放；600 题时 ±0.06 相当于 ±36 题） */
  ratioTarget: number
  ratioTolerance: number
}

/** 内置题库的内容承诺（question-db 二期终库）：600 题、29 叶全覆盖、基础:中考 ≈ 3:7 */
export const BUILT_IN_BANK_CONTRACT: BankContentContract = {
  size: 600,
  requiredLeaves: SCOPE.flatMap((g) => g.leaves),
  ratioTarget: 0.3,
  ratioTolerance: 0.06,
}

/** 内置库每叶（主考点）题数下限（question-db 二期 plan §10.3：600/29 ≈ 20.7 → ≥ 12） */
export const BUILT_IN_MIN_PER_LEAF = 12

/** 每叶（主考点）≥ minPerLeaf 题（question-db plan §7 起；计数只按主考点，副考点不参与配额） */
export function leafMinIssues(bank: Bank, minPerLeaf: number): BankIssue[] {
  const counts = new Map<string, number>()
  for (const q of bank.questions) counts.set(q.point, (counts.get(q.point) ?? 0) + 1)
  const issues: BankIssue[] = []
  for (const group of bank.scope) {
    for (const leaf of group.leaves) {
      const n = counts.get(leaf) ?? 0
      if (n < minPerLeaf) {
        issues.push({
          code: 'qdb/leaf-min',
          message: `叶子考点 "${leaf}"（${group.g}组）只有 ${n} 题，应 ≥ ${minPerLeaf} 题`,
        })
      }
    }
  }
  return issues
}

/** 按契约对一份题库跑 bank 级内容断言（题数 / 覆盖 / 配比）——CLI 校验新题库时传自己的契约 */
export function bankContentIssues(bank: Bank, contract: BankContentContract): BankIssue[] {
  const issues: BankIssue[] = []
  if (bank.questions.length !== contract.size) {
    issues.push({
      code: 'bank/size',
      message: `题库应为 ${contract.size} 题（内容契约），实际 ${bank.questions.length} 题`,
    })
  }
  const covered = new Set(bank.questions.map((q) => q.point))
  const leafOwner = new Map<string, string>()
  for (const group of bank.scope) for (const leaf of group.leaves) leafOwner.set(leaf, group.g)
  for (const leaf of contract.requiredLeaves) {
    if (!covered.has(leaf)) {
      issues.push({
        code: 'bank/coverage',
        message: `叶子考点 "${leaf}"（${leafOwner.get(leaf) ?? '规格外'}组）没有任何题目覆盖`,
      })
    }
  }
  if (bank.questions.length > 0) {
    const basics = bank.questions.filter((q) => q.difficulty === '基础').length
    const ratio = basics / bank.questions.length
    if (Math.abs(ratio - contract.ratioTarget) > contract.ratioTolerance) {
      issues.push({
        code: 'bank/ratio',
        message: `基础:中考 配比应 ≈ ${contract.ratioTarget}:${1 - contract.ratioTarget}（容差 ±${contract.ratioTolerance}），实际 基础 ${basics} / 共 ${bank.questions.length}`,
      })
    }
  }
  return issues
}

/**
 * icptWhy 词性结论越界检测：「填/用/选 + 六词性」直接说出了该填什么词性。
 * 描述句中已有成分（系动词 / 谓语动词 / 数词 Two…）不算越界——它们说的是别的词。
 */
const ICPT_CONCLUSION_RE = /(填|用|选)(形容词|副词|名词|动词|代词|数词)/

/**
 * pointHint 泄底检测（探索性测试 01 · 17 号）：答案词面（规范形、词边界、忽略大小写）
 * 出现在考点线索里即泄底——照抄提示就能过第 3 步等于代答（spec 18/19/21、GLOSSARY 防泄底）。
 * given 即答案的题豁免：所给词本身在题面可见，提示提到它不构成泄底。
 */
function hintLeaksAnswer(answer: string, given: string, hint: string): boolean {
  const ans = canonicalForm(answer)
  if (!ans || ans === canonicalForm(given)) return false
  const escaped = ans.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  return new RegExp(`(?<![a-z])${escaped}(?![a-z])`, 'i').test(hint)
}

/**
 * 「the 已站在空格前」类声称（探索性测试 01 · 16 号）：pointHint / icptWhy 里声称
 * the 站在空格前，句面就必须真的如此——只查成分拼回、不查语法槽的校验盲区补上了。
 * 四种声称句式：空格前是 the ／ 空格前有（站/摆）the ／ the 已（站）在空格前 ／ 前面有 the。
 * 词边界匹配（My mother 的 the 子串、以及「空格前面是主语 The boys」这类描述主语的句子
 * 都不误报——the 后面还跟着别的英文词的不算声称）；HTML 先剥（同 icptWhy 检查）。
 */
const THE_BEFORE_BLANK_CLAIM_RE = new RegExp(
  '空格前面?是\\s*(?<![a-z])the(?![a-z])(?!\\s*[a-z])' +
    '|空格前(已)?(站|有|摆)[^。；？]{0,3}(?<![a-z])the(?![a-z])(?!\\s*[a-z])' +
    '|(?<![a-z])the(?![a-z])(?!\\s*[a-z])[^。；？]{0,6}已(经)?(站(在)?|在)空格前' +
    '|前面有\\s*(?<![a-z])the(?![a-z])(?!\\s*[a-z])',
  'i',
)

/** 最高级题（主考点或副考点）句面必须有 the：最高级天生带限定词，句面缺 the 即病句（16 号） */
const SUPERLATIVE_LEAF = '最高级'

/** 来源档全集（question-db 03 票；bankio 导入解析同用这一份，勿各自复制） */
export const SOURCE_KINDS: readonly SourceKind[] = ['真题', '模拟', '专项', 'AI 生成']

/**
 * 题库校验器（02 票）：后续扩题（12 号票）与一切抽题逻辑的守门员。
 * 校验范围树/速查表结构与逐题标注（point、pointOptions、wrong、cheatRefs、parts、
 * diagram、pos、difficulty、id；01 票起含 subPoints 的成员合法性口径——ADR-0003 起
 * 产出交叉与结构依赖皆可标，标注纪律人工把关，校验器只查成员合法）。
 * 坏数据的用例族见 tests/bank-validate.test.ts。
 */
export function validateBank(bank: Bank): BankValidationReport {
  const issues: BankIssue[] = []
  const push = (code: string, message: string, questionId?: string) =>
    issues.push({ code, message, questionId })

  // ---- 范围树结构：10 组 29 叶、叶子名全局唯一（题目 point 靠叶子名唯一定位） ----
  const expected = new Map(Object.entries(SCOPE_SHAPE))
  const leafOwner = new Map<string, string>() // 叶子名 → 组名
  for (const group of bank.scope) {
    const want = expected.get(group.g)
    if (want === undefined) {
      push('scope/unexpected-group', `范围树出现规格外的组："${group.g}"`)
    } else {
      if (group.leaves.length !== want) {
        push('scope/leaf-count', `范围树组 "${group.g}" 应有 ${want} 个叶子，实际 ${group.leaves.length} 个`)
      }
      expected.delete(group.g)
    }
    for (const leaf of group.leaves) {
      if (leafOwner.has(leaf)) push('scope/duplicate-leaf', `叶子考点 "${leaf}" 在多个组里重复出现`)
      else leafOwner.set(leaf, group.g)
    }
  }
  for (const missing of expected.keys()) push('scope/missing-group', `范围树缺少规格组 "${missing}"`)

  // ---- 速查表结构：组名与范围树组名同一套、组内有行、行内线索与结论非空 ----
  const scopeGroups = new Set(bank.scope.map((g) => g.g))
  const cheatGroupRows = new Map<string, number>() // 组名 → 行数（cheatRefs 行号上界）
  for (const cg of bank.cheat) {
    if (!scopeGroups.has(cg.g)) {
      push('cheat/group-not-in-scope', `速查表组 "${cg.g}" 不在范围树组名里（两套分组发生漂移）`)
    }
    cheatGroupRows.set(cg.g, cg.rows.length)
    if (cg.rows.length === 0) push('cheat/empty-rows', `速查表组 "${cg.g}" 没有任何行`)
    cg.rows.forEach((row, i) => {
      if (!row[0]?.trim() || !row[1]?.trim()) {
        push('cheat/empty-row', `速查表组 "${cg.g}" 第 ${i} 行的线索或结论为空`)
      }
    })
  }

  // ---- 逐题校验 ----
  const seenIds = new Set<string>()
  const variantPoint = new Map<number, string>() // 变式组号 → 组内已见的考点集合签名
  for (const q of bank.questions) {
    if (seenIds.has(q.id)) push('question/dup-id', `题目 id 重复："${q.id}"`, q.id)
    seenIds.add(q.id)
    validateQuestion(q, { push, leafOwner, cheatGroupRows })
    // 变式组（预留字段）：同组必须同一组考点——待重做的「变式优先」靠它换题不换考点。
    // 多考点题（ADR-0003）同组可主次互换（如 tri1/tri2），按标注集合（主 + 副排序）比对
    if (q.variantGroup !== undefined) {
      if (!Number.isInteger(q.variantGroup) || q.variantGroup < 1) {
        push(
          'question/variant-group-invalid',
          `variantGroup "${q.variantGroup}" 应为正整数（同考点变式组号）`,
          q.id,
        )
      } else {
        const sig = [q.point, ...(q.subPoints ?? [])].sort().join('|')
        const known = variantPoint.get(q.variantGroup)
        if (known === undefined) variantPoint.set(q.variantGroup, sig)
        else if (known !== sig) {
          push(
            'question/variant-group-mismatch',
            `变式组 ${q.variantGroup} 混入了不同考点集合："${known}" 与 "${sig}"`,
            q.id,
          )
        }
      }
    }
  }

  // ---- bank 级内容承诺已撤出（question-db 01 票）：题数 / 叶覆盖 / 3:7 是每份题库各自的
  // 契约，走 bankContentIssues(bank, 契约)——内置库契约在 BUILT_IN_BANK_CONTRACT（ADR-0005
  // 起即量产终库契约），导入路径（bankio.checkImportable）以它降级为警告，CLI 脚本对新
  // 题库传自己的契约。

  return { ok: issues.length === 0, issues }
}

/** 逐题校验的上下文：结构检查产出的叶子全集与速查表行数 */
interface QuestionCtx {
  push: (code: string, message: string, questionId?: string) => void
  leafOwner: Map<string, string>
  cheatGroupRows: Map<string, number>
}

function validateQuestion(q: QuestionRecord, ctx: QuestionCtx): void {
  const { push, leafOwner, cheatGroupRows } = ctx
  const at = (code: string, message: string) => push(code, message, q.id)

  // 必填字段非空（标注错误最常见的形态：整段忘写）
  const emptyFields = (['id', 'pre', 'post', 'given', 'answer', 'point', 'pointHint', 'icptWhy'] as const)
    .filter((f) => !String(q[f] ?? '').trim())
    .join('、')
  if (emptyFields) at('question/field-empty', `必填字段为空：${emptyFields}`)
  if (!q.clues || q.clues.length === 0 || q.clues.some((c) => !c.trim())) {
    at('question/field-empty', '解析线索清单（clues）为空或含空条目')
  }

  // 词性 ∈ 六词性（pos = 空格处需要的词性、givenPos = 所给原形的词性，ADR-0006）
  if (!POS.includes(q.pos)) at('question/pos-invalid', `词性 "${q.pos}" 不在六词性（${POS.join(' / ')}）里`)
  if (!POS.includes(q.givenPos)) at('question/pos-invalid', `所给词词性 "${q.givenPos}" 不在六词性（${POS.join(' / ')}）里`)

  // 点选块「可拼出」断言（03 票）：答案必须能由所给词 + 其词性（givenPos，ADR-0006）集合的块拼出——
  // 新词形进了题却不在集合（如将来加 -ies 题）在这里被机械拦截，不等到拼装区当场翻车
  if (POS.includes(q.givenPos) && q.given.trim() && q.answer.trim() && !assemblableByTiles(q.given, q.answer, q.givenPos)) {
    at(
      'question/answer-unbuildable',
      `answer "${q.answer}" 无法由所给词 "${q.given}" + ${q.givenPos}词性的点选块集合拼出（块集合与题库演进脱节）`,
    )
  }

  // 考点 = 范围树叶子
  if (!leafOwner.has(q.point)) at('question/point-not-leaf', `考点 "${q.point}" 不是范围树叶子`)

  // pointOptions：恰含主考点 + 副考点（如有）+ 互异干扰项，共 4 项（均为真实叶子——学生看到的选项必须是真考点）
  const opts = q.pointOptions ?? []
  if (opts.length !== 4) {
    at('question/pointoptions-size', `pointOptions 应为 4 项（主考点 + 副考点（如有）+ 干扰项），实际 ${opts.length} 项`)
  }
  if (!opts.includes(q.point)) {
    at('question/pointoptions-missing-point', `pointOptions 不含主考点 "${q.point}"`)
  }
  if (new Set(opts).size !== opts.length) {
    at('question/pointoptions-duplicate', 'pointOptions 存在重复选项')
  }
  for (const o of opts) {
    if (o !== q.point && !leafOwner.has(o)) {
      at('question/pointoptions-non-leaf', `干扰项 "${o}" 不是范围树叶子`)
    }
  }

  // 副考点（01 票 schema；ADR-0003 起严格必选）：判分集合 = { 主考点 } ∪ subPoints。
  // ∈ pointOptions 即自动保证是真叶子（上面对 pointOptions 把过关），故这里不再查叶子。
  const subs = q.subPoints ?? []
  if (subs.length > 0) {
    for (const sp of subs) {
      if (!opts.includes(sp)) {
        at('question/subpoint-not-in-options', `副考点 "${sp}" 不在 pointOptions 里（多选界面按它给选项）`)
      }
      if (sp === q.point) {
        at('question/subpoint-equals-point', `副考点 "${sp}" 与主考点相同（主考点本就在判分集合里）`)
      }
    }
    if (new Set(subs).size !== subs.length) {
      at('question/subpoint-duplicate', '副考点彼此重复')
    }
    // 产出交叉与结构依赖皆可标（ADR-0003）——变化是否真实参与由人工命题把关，
    // 校验器只守成员合法（∈ options / ≠ 主 / 互异），不再做变化签名表机械判据。
  }

  // answer 与 wrong 的键：一律规范形；错误形不能就是答案、彼此不能碰撞
  if (q.answer !== canonicalForm(q.answer)) {
    at('question/answer-not-canonical', `answer "${q.answer}" 不是规范形（小写、内部单空格）`)
  }
  const answerCanon = canonicalForm(q.answer)
  const canonSeen = new Set<string>()
  for (const key of Object.keys(q.wrong ?? {})) {
    const canon = canonicalForm(key)
    if (key !== canon) at('question/wrong-key-not-canonical', `wrong 键 "${key}" 未存成规范形`)
    if (canon === answerCanon) at('question/wrong-key-equals-answer', `wrong 键 "${key}" 与 answer 规范相等（错误形不能就是答案）`)
    if (canonSeen.has(canon)) at('question/wrong-keys-collide', `wrong 键 "${key}" 与另一键规范相等（判分查表歧义）`)
    canonSeen.add(canon)
  }

  // cheatRefs 指向真实组与行号
  if (!q.cheatRefs || q.cheatRefs.length === 0) {
    at('question/cheatrefs-empty', '没有相关速查条目引用（解析内嵌相关条目依赖它）')
  }
  for (const ref of q.cheatRefs ?? []) {
    const rowCount = cheatGroupRows.get(ref.g)
    if (rowCount === undefined) {
      at('question/cheatref-unknown-group', `cheatRefs 指向不存在的速查表组 "${ref.g}"`)
    } else if (ref.rows.length === 0) {
      at('question/cheatrefs-empty', `cheatRefs 组 "${ref.g}" 未引用任何行`)
    } else {
      for (const r of ref.rows) {
        if (!Number.isInteger(r) || r < 0 || r >= rowCount) {
          at('question/cheatref-row-out-of-range', `cheatRefs 组 "${ref.g}" 行号 ${r} 越界（该组共 ${rowCount} 行）`)
        }
      }
    }
  }

  // parts：恰含一个空格片段，且能拼回 pre/post（拦截卡着色、成分图解都依赖这份切分）
  const parts = q.parts ?? []
  const blankParts = parts.filter((p): p is Extract<typeof p, { blank: true }> => 'blank' in p && p.blank === true)
  if (blankParts.length !== 1) {
    at('question/parts-blank-count', `parts 应恰含一个空格片段，实际 ${blankParts.length} 个`)
  } else {
    const blankIdx = parts.indexOf(blankParts[0])
    const preBuilt = [...parts.slice(0, blankIdx), blankParts[0]]
      .map((p) => p.t ?? '')
      .filter((t) => t !== '')
      .join(' ')
    const postBuilt = parts
      .slice(blankIdx + 1)
      .map((p) => p.t ?? '')
      .join(' ')
    if (canonicalForm(preBuilt) !== canonicalForm(q.pre)) {
      at('question/parts-mismatch', `parts 拼不回 pre："${preBuilt}" ≠ "${q.pre}"`)
    }
    if (canonicalForm(postBuilt) !== canonicalForm(q.post)) {
      at('question/parts-mismatch', `parts 拼不回 post："${postBuilt}" ≠ "${q.post}"`)
    }
  }

  // 图解与 hard 互为充要（图解档难题：解析默认展开成分图解）
  if (q.diagram !== undefined && !q.hard) {
    at('question/diagram-without-hard', '非 hard 题不应带成分图解（图解仅图解档难题有）')
  }
  if (q.diagram === undefined && q.hard) {
    at('question/hard-without-diagram', 'hard 题缺成分图解')
  }
  if (q.diagram !== undefined) {
    const d = q.diagram
    if (!d.subj?.trim() || !d.blank?.trim() || !d.blankLabel?.trim() || !d.why?.trim()) {
      at('question/field-empty', 'diagram 必填字段（subj / blank / blankLabel / why）为空')
    }
  }

  // 难度仅两档（只进 基础:中考 ≈ 3:7 配比统计，任何界面不渲染）
  if (q.difficulty !== '基础' && q.difficulty !== '中考') {
    at('question/difficulty-invalid', `难度 "${q.difficulty}" 应为 基础 或 中考`)
  }

  // icptWhy 纪律（spec 故事 18）：判定依据只说到成分位置为止——
  // 不得替学生说出"因此要填什么词性"，且以问句收尾把最后一跳留给他
  //（先剥 HTML 标签再测，防止"用<b>形容词"这类标签隔断绕过正则）
  if (ICPT_CONCLUSION_RE.test(q.icptWhy.replace(/<[^>]+>/g, ''))) {
    at('question/icpt-conclusion', 'icptWhy 出现词性结论（"填/用/选 + 词性"）——判定依据只说到成分位置为止')
  }
  if (q.icptWhy && !q.icptWhy.endsWith('？')) {
    at('question/icpt-form', 'icptWhy 应以问句收尾（把"该填什么词性"这一跳留给学生自己走）')
  }

  // pointHint 纪律（探索性测试 01 · 17 号）：只讲规则与线索，不给答案词形
  if (hintLeaksAnswer(q.answer, q.given, q.pointHint)) {
    at('question/pointhint-leak', `pointHint 出现答案词形 "${q.answer}"——提示只讲规则与线索，把词形这一跳留给学生`)
  }

  // 题面与解析声称一致（探索性测试 01 · 16 号）
  if (q.point === SUPERLATIVE_LEAF || (q.subPoints ?? []).includes(SUPERLATIVE_LEAF)) {
    const theInPre = /(?<![a-z])the(?![a-z])/i.test(q.pre)
    const theInAnswer = /(?<![a-z])the(?![a-z])/i.test(q.answer)
    if (!theInPre && !theInAnswer) {
      at('question/sup-the-missing', '最高级题句面（pre）没有 the、答案里也没有——最高级天生带限定词，句面缺 the 即病句')
    }
  }
  const claimTexts = [q.pointHint, q.icptWhy.replace(/<[^>]+>/g, '')]
  if (claimTexts.some((t) => THE_BEFORE_BLANK_CLAIM_RE.test(t)) && !/(?<![a-z])the\s*$/i.test(q.pre.trim())) {
    at('question/claim-mismatch', 'pointHint / icptWhy 声称「the 已站在空格前」，但句面（pre）不以 the 结尾')
  }

  // 来源（question-db 03 票）：可省略（外来题库可不标）；填了则三态把关——
  // kind ∈ 四档；素材三档须带 raw/ 出处；AI 生成不带出处（出处属于改编题）
  // （ADR-0005 起内置库即量产终库，每题必标；省略合法性只为外来导入库保留）
  const source = q.source
  if (source !== undefined) {
    if (!SOURCE_KINDS.includes(source.kind)) {
      at(
        'question/source-kind-invalid',
        `来源档 "${source.kind}" 不在四档（${SOURCE_KINDS.join(' / ')}）里`,
      )
    } else if (source.kind === 'AI 生成') {
      if (source.ref?.trim()) {
        at('question/source-ref-foreign', 'AI 生成题不应带出处 ref（出处属于真题 / 模拟 / 专项改编题）')
      }
    } else if (!source.ref?.trim()) {
      at('question/source-ref-missing', `来源档 "${source.kind}" 须附 raw/ 出处（文件 + 原题位置）`)
    }
  }
}
