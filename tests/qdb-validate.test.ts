import { describe, expect, it } from 'vitest'
import type { Bank, QuestionRecord } from '../src/data/types'
import { bankContentIssues, leafMinIssues } from '../src/engine/validate'
import {
  batchBankContract,
  buildVocabSet,
  checkQdbBank,
  extractEnglishWords,
  qdbBankContract,
  sourceMissingIssues,
  vocabIssues,
} from '../scripts/qdb-validate'

/**
 * question-db 03 票：CLI 校验脚本的脚本级断言（每叶下限 / source 齐全 / 超纲警告）与
 * 题库契约的接线（07 票二期扩容：契约目标 600 题、每叶 ≥ 12——本文件只测接线与机制，
 * 下限数值传参注入，用例仍用小数值驱动）。被测接缝 = scripts/qdb-validate.ts 的导出纯函数——
 * CLI 薄文件（argv / 打印 / 退出码）不在此测。
 */

/** 极简题目夹具：脚本级断言只读 point / source / pre / post / given / id */
function q(partial: Partial<QuestionRecord> & Pick<QuestionRecord, 'id' | 'point'>): QuestionRecord {
  return {
    pre: '',
    post: '',
    given: '',
    pos: '名词',
    pointHint: '',
    icptWhy: '',
    answer: '',
    wrong: {},
    clues: [],
    cheatRefs: [],
    parts: [],
    hard: false,
    difficulty: '中考',
    ...partial,
  } as QuestionRecord
}

/** 双叶极简 scope：脚本级断言按题库自己的 scope 计数 */
function miniBank(questions: QuestionRecord[]): Bank {
  return {
    questions,
    cheat: [],
    scope: [
      { g: '名词', leaves: ['单复数（规则）', '单复数（不规则）'] },
      { g: '形容词', leaves: ['比较级'] },
    ],
  } as Bank
}

describe('每叶 ≥ 4 题（qdb/leaf-min）', () => {
  it('主考点计数：4 题的叶过、3 题与 0 题的叶被点名（组名带出）', () => {
    const bank = miniBank([
      ...Array.from({ length: 4 }, (_, i) => q({ id: `a${i}`, point: '单复数（规则）' })),
      ...Array.from({ length: 3 }, (_, i) => q({ id: `b${i}`, point: '比较级' })),
    ])
    const messages = leafMinIssues(bank, 4).map((i) => i.message)
    expect(messages).toHaveLength(2)
    expect(messages[0]).toContain('单复数（不规则）')
    expect(messages[0]).toContain('名词')
    expect(messages[1]).toContain('比较级')
    expect(leafMinIssues(bank, 3)).toHaveLength(1) // 放宽到 3：只有 0 题的叶被点名
  })

  it('计数按主考点（副考点不参与配额）', () => {
    const bank = miniBank([
      q({ id: 'x1', point: '单复数（规则）' }),
      q({ id: 'x2', point: '单复数（规则）', subPoints: ['单复数（不规则）'] }),
    ])
    const messages = leafMinIssues(bank, 2).map((i) => i.message)
    expect(messages).toHaveLength(2) // 不规则组只有 1 题主考点、比较级 0 题
    expect(messages.join('\n')).not.toContain('"单复数（规则）"')
  })
})

describe('source 齐全（qdb/source-missing）', () => {
  it('缺 source 的题逐题点名；带四档任一来源的题不拦', () => {
    const bank = miniBank([
      q({ id: 'm1', point: '比较级' }),
      q({ id: 'm2', point: '比较级', source: { kind: 'AI 生成' } }),
      q({ id: 'm3', point: '比较级', source: { kind: '专项', ref: 'raw/…/被动语态练习题.doc · 第 3 题' } }),
    ])
    const issues = sourceMissingIssues(bank)
    expect(issues.map((i) => i.questionId)).toEqual(['m1'])
  })
})

describe('超纲检查（qdb/out-of-vocab，警告级）', () => {
  /** 02 票 vocab-1600.json 同构的最小词表（连虚词 the/is 也要在表内才不误报） */
  const vocabDoc = {
    words: [
      { w: 'Room', vars: ['bicycle'], pl: 'children' },
      { w: 'study' },
      { w: 'the' },
      { w: 'is' },
      { w: 'big' },
      { w: 'she' },
      { w: 'hard' },
      { w: 'yesterday' },
    ],
    irregularVerbs: [{ base: 'go', past: 'went', pp: 'gone' }],
    月份: ['January'],
  }

  it('词表收集：词头 / 变体 / 不规则复数 / 不规则动词三态 / 其余分区字符串行', () => {
    const set = buildVocabSet(vocabDoc)
    for (const w of ['room', 'bicycle', 'children', 'go', 'went', 'gone', 'january']) {
      expect(set.has(w), w).toBe(true)
    }
    expect(set.has('elephant')).toBe(false)
  })

  it('逗号粘连行拆开收（be 的过去式 "was, were"）；含括号的缩写行原样收', () => {
    const set = buildVocabSet({
      words: [{ w: 'be', vars: ['am'] }],
      irregularVerbs: [{ base: 'be', past: 'was, were', pp: 'been' }],
      '国家、组织机构缩写': ['CPC (Communist Party of China)'],
    })
    for (const w of ['was', 'were', 'am', 'been']) expect(set.has(w), w).toBe(true)
    expect(set.has('cpc (communist party of china)')).toBe(true)
    expect(set.has('was, were')).toBe(false)
  })

  it('题干词提取：pre + post + given 三处合并、小写归一', () => {
    expect(extractEnglishWords("Look at the blackboard, Lucy.' don't")).toEqual([
      'look',
      'at',
      'the',
      'blackboard',
      'lucy',
      "don't",
    ])
  })

  it('表内词不拦；表外词逐题点名（派生词由人工注明豁免）', () => {
    const bank = miniBank([
      q({ id: 'v1', point: '比较级', pre: 'The ', post: ' is big.', given: 'room' }),
      q({ id: 'v2', point: '比较级', pre: 'She ', post: ' hard.', given: 'study' }),
      q({ id: 'v3', point: '比较级', pre: '', post: ' yesterday.', given: 'elephant' }),
    ])
    const issues = vocabIssues(bank, buildVocabSet(vocabDoc))
    expect(issues.map((i) => i.questionId)).toEqual(['v3'])
    expect(issues[0].message).toContain('elephant')
  })
})

describe('600 题库契约接线（qdbBankContract → bankContentIssues，07 票二期扩容）', () => {
  it('契约目标 600 题：非 600 记 bank/size、文案带 600', () => {
    const issues = bankContentIssues(miniBank([]), qdbBankContract(miniBank([])))
    const size = issues.find((i) => i.code === 'bank/size')!
    expect(size.message).toContain('600')
  })

  it('requiredLeaves 从题库自己的 scope 导出：缺叶即 bank/coverage', () => {
    const bank = miniBank([q({ id: 'c1', point: '比较级' })])
    const issues = bankContentIssues(bank, qdbBankContract(bank))
    const coverage = issues.filter((i) => i.code === 'bank/coverage')
    expect(coverage.map((i) => i.message).join('\n')).toContain('单复数（规则）')
  })
})

describe('checkQdbBank 组装（引擎断言与脚本断言进阻断、超纲进警告）', () => {
  it('scope 形状坏 → 引擎结构断言进阻断；200 契约进阻断；缺 source 进阻断；超纲进警告', () => {
    const bank = miniBank([q({ id: 'z1', point: '比较级', pre: 'A ', post: '.', given: 'elephant' })])
    const { blockers, warnings } = checkQdbBank(bank, { vocab: buildVocabSet({ words: [] }), minPerLeaf: 4 })
    const codes = blockers.map((i) => i.code)
    expect(codes).toContain('scope/leaf-count') // 引擎结构断言（scope 应为 10 组 29 叶）
    expect(codes).toContain('bank/size') // 600 题库契约（bankContentIssues 按脚本契约跑，进阻断）
    expect(codes).toContain('qdb/source-missing')
    expect(codes).toContain('qdb/leaf-min')
    expect(warnings.map((i) => i.code)).toContain('qdb/out-of-vocab')
  })

  it('内置库契约（BUILT_IN_BANK_CONTRACT）不参与：600 题/29 叶的承诺是 bankio 导入路径的事，脚本按自己的契约跑', () => {
    const bank = miniBank([]) // 非 600：只要 bankContentIssues 没被内置契约跑就只有脚本契约的 600 的 size
    const { blockers } = checkQdbBank(bank, { vocab: new Set(), minPerLeaf: 4 })
    expect(blockers.filter((i) => i.code === 'bank/size')).toHaveLength(1)
    expect(blockers.find((i) => i.code === 'bank/size')!.message).toContain('600')
  })
})

describe('批级模式（04 票 options.batch：--batch 生产批次校验）', () => {
  it('batchBankContract：size 取题库自身题数（恒过）、不设必覆盖叶、配比仍按 3:7 断', () => {
    const bank = miniBank(
      Array.from({ length: 10 }, (_, i) => q({ id: `b${i}`, point: '比较级', difficulty: i < 3 ? '基础' : '中考' })),
    )
    expect(bankContentIssues(bank, batchBankContract(bank))).toHaveLength(0) // 10 题、3 基础 = 0.3，在容差内
  })

  it('配比出容差照样阻断（批级只豁免题数与覆盖，不豁免配比）', () => {
    const bank = miniBank(Array.from({ length: 50 }, (_, i) => q({ id: `r${i}`, point: '比较级' })))
    const issues = bankContentIssues(bank, batchBankContract(bank))
    expect(issues.map((i) => i.code)).toEqual(['bank/ratio']) // 全中考：0 基础，0.7 偏差出 ±0.06
  })

  it('batch=true：题数契约恒过、leaf-min 降为提示（qdb/leaf-min 进 warnings）；source 齐全仍阻断', () => {
    const bank = miniBank([q({ id: 'z1', point: '比较级', given: 'elephant' })])
    const { blockers, warnings } = checkQdbBank(bank, {
      vocab: new Set(),
      minPerLeaf: 4,
      batch: true,
    })
    const codes = blockers.map((i) => i.code)
    expect(codes).not.toContain('bank/size') // 批级契约 size = 实际题数
    expect(codes).not.toContain('qdb/leaf-min') // 降级
    expect(codes).not.toContain('bank/coverage') // 不设必覆盖叶
    expect(codes).toContain('qdb/source-missing') // 批级不豁免
    expect(warnings.map((i) => i.code)).toContain('qdb/leaf-min')
    expect(warnings.map((i) => i.code)).toContain('qdb/out-of-vocab')
  })

  it('不带 batch：leaf-min 仍在阻断（终库口径不回归）', () => {
    const bank = miniBank([q({ id: 'z1', point: '比较级' })])
    const { blockers } = checkQdbBank(bank, { vocab: new Set(), minPerLeaf: 4 })
    expect(blockers.map((i) => i.code)).toContain('qdb/leaf-min')
    expect(blockers.map((i) => i.code)).toContain('bank/size')
  })
})
