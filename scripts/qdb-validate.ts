/**
 * question-db 题库校验（03 票）：对 .scratch/question-db/ 下的独立 JSON 题库跑两级校验。
 * 程序本身零改动、不参数化（Q8）：守门员复用引擎的 parseBankImport / validateBank /
 * bankContentIssues；题库的库级承诺（题数 / 全叶覆盖 / 3:7）以**本文件的契约**传给
 * 同一纯函数断言，另加本库特有断言（每叶下限、source 齐全、超纲警告）。
 * 二期（07 票）契约扩至 600 题（plan §10.3）：一期 200 题已达成留档（plan §8），
 * 本契约直接改常量——600 就是这版的目标库；每叶 ≥ 4 抬到 ≥ 12。
 * 批级模式（04 票 options.batch）：生产批次（如单批 50 题）未满 600 题——题数契约换
 * batchBankContract（恒过 + 批内配比）、每叶下限从阻断降为提示，其余照跑。
 * 本文件只含纯逻辑（可被 tests/ 直接 import）；argv / 打印 / 退出码在 qdb-validate-cli.ts。
 */
import type { Bank } from '../src/data/types'
import { bankContentIssues, validateBank, type BankContentContract, type BankIssue } from '../src/engine/validate'

/** 600 题库的内容契约（二期 plan §10.3）：600 题、基础:中考 ≈ 3:7（±0.06 = ±36 题）。
 * requiredLeaves 由题库自己的 scope 导出（validateBank 已把 scope 形状锁死在 10 组 29 叶），
 * 叶名不在此复制——内置库契约的 LEGACY_LEAVES 写法只服务 50 题那份承诺。 */
export function qdbBankContract(bank: Bank): BankContentContract {
  return {
    size: 600,
    requiredLeaves: bank.scope.flatMap((g) => g.leaves),
    ratioTarget: 0.3,
    ratioTolerance: 0.06,
  }
}

/** 批级契约（04 票 --batch）：单批不承诺 600 题数与全叶覆盖（那是最终 600 题契约的事），
 * 只承诺自身规模（恒过，用于打印）与批内配比。 */
export function batchBankContract(bank: Bank): BankContentContract {
  return {
    size: bank.questions.length,
    requiredLeaves: [],
    ratioTarget: 0.3,
    ratioTolerance: 0.06,
  }
}

/** 每叶（主考点）≥ minPerLeaf 题（一期 plan §7 每叶 ≥ 4 已达成；二期 plan §10.3 抬到 ≥ 12：
 * 600/29 ≈ 20.7，下限按比例抬高） */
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

/** 每题 source 标记齐全（plan §8 验收；省略 source 的题在此被拦——内置 50 题不走本脚本） */
export function sourceMissingIssues(bank: Bank): BankIssue[] {
  return bank.questions
    .filter((q) => q.source === undefined)
    .map((q) => ({
      code: 'qdb/source-missing',
      message: '未标来源（source）——量产题库每题必标：真题 / 模拟 / 专项 / AI 生成',
      questionId: q.id,
    }))
}

/**
 * 超纲词表（02 票 vocab-1600.json 的形状）：words[].w + vars（AmE/= 同义词）+ pl（不规则复数）、
 * 其余分区的字符串行（数词 / 月份 / 星期 / 地理 / 缩写 / 节日 / 专名）、不规则动词三态。
 */
export function buildVocabSet(doc: unknown): Set<string> {
  const set = new Set<string>()
  /** 词表行收词：逗号粘连的变体行（如 be 的过去式 "was, were"）拆开收；
   * 含括号/非字母的行（如缩写 "CPC (Communist Party of China)"）原样收 */
  const add = (w: unknown) => {
    if (typeof w !== 'string') return
    const word = w.trim().toLowerCase()
    if (!word) return
    if (/^[a-z]+(?:'[a-z]+)?(?:,\s*[a-z]+(?:'[a-z]+)?)*$/.test(word)) {
      for (const part of word.split(',')) set.add(part.trim())
    } else {
      set.add(word)
    }
  }
  const isObj = (x: unknown): x is Record<string, unknown> => typeof x === 'object' && x !== null
  if (!isObj(doc)) return set
  for (const [key, value] of Object.entries(doc)) {
    if (!Array.isArray(value)) continue
    if (key === 'words') {
      for (const entry of value) {
        if (!isObj(entry)) continue
        add(entry.w)
        if (Array.isArray(entry.vars)) entry.vars.forEach(add)
        add(entry.pl)
      }
    } else if (key === 'irregularVerbs') {
      for (const entry of value) {
        if (!isObj(entry)) continue
        add(entry.base)
        add(entry.past)
        add(entry.pp)
      }
    } else {
      value.forEach(add)
    }
  }
  return set
}

/** 题面英文词提取：pre + post + given（answer 是 given 的派生，超纲豁免由人工注明，不机器拦） */
export function extractEnglishWords(text: string): string[] {
  return text.toLowerCase().match(/[a-z]+(?:'[a-z]+)?/g) ?? []
}

/** 超纲检查（警告级，不阻断）：given 与题干词不在 1600 词表内的——派生词允许注明后豁免（人工过目） */
export function vocabIssues(bank: Bank, vocab: Set<string>): BankIssue[] {
  const issues: BankIssue[] = []
  for (const q of bank.questions) {
    const missing = new Set(
      extractEnglishWords(`${q.pre} ${q.post} ${q.given}`).filter((w) => !vocab.has(w)),
    )
    if (missing.size > 0) {
      issues.push({
        code: 'qdb/out-of-vocab',
        message: `题面出现 1600 词表外的词（派生词请人工确认并在备注注明）：${[...missing].join('、')}`,
        questionId: q.id,
      })
    }
  }
  return issues
}

/** 脚本级的一级校验组装：引擎两级（bank/* 降警告）+ 本库契约 + 特有断言（03 票） */
export interface QdbCheck {
  blockers: BankIssue[]
  warnings: BankIssue[]
}

export function checkQdbBank(
  bank: Bank,
  options: { vocab: Set<string>; minPerLeaf: number; batch?: boolean },
): QdbCheck {
  const blockers: BankIssue[] = []
  const warnings: BankIssue[] = []
  for (const issue of validateBank(bank).issues) {
    if (issue.code.startsWith('bank/')) warnings.push(issue)
    else blockers.push(issue)
  }
  // 题库的库级承诺走脚本自己的契约（与 bankio.checkImportable 的内置契约同函数、不同参数）；
  // 批级（--batch）换批契约——单批只有部分题，全叶覆盖与 600 题数不适用于单批（04 票）
  blockers.push(...bankContentIssues(bank, options.batch ? batchBankContract(bank) : qdbBankContract(bank)))
  // 每叶 ≥ minPerLeaf：终库是阻断；单批只覆盖部分叶 → 降为提示（覆盖进度逐条过目）
  const leafMin = leafMinIssues(bank, options.minPerLeaf)
  if (options.batch) warnings.push(...leafMin)
  else blockers.push(...leafMin)
  blockers.push(...sourceMissingIssues(bank))
  warnings.push(...vocabIssues(bank, options.vocab))
  return { blockers, warnings }
}
