import { describe, expect, it } from 'vitest'
import { createEngine } from '../src/engine'
import type { BankContentContract } from '../src/engine'
import { bankContentIssues, BUILT_IN_BANK_CONTRACT, BUILT_IN_MIN_PER_LEAF, leafMinIssues } from '../src/engine'
import { assemblableByTiles } from '../src/engine/tilebuild'
import { POS, BUILT_IN_BANK, TILE_SETS } from '../src/data'
import type { Bank, Pos } from '../src/data'
import { LEGACY_BANK } from './fixtures/legacy-bank'
import { fixedClock, memoryStorage, seededRng } from './helpers/doubles'

// 02 票：题库校验器。被测接缝 = 引擎命令 validateBank()（题库经构造注入，默认内置终库）。
// 好数据全绿只是基线；校验器存在的意义由「人为注入坏数据 → 变红」的用例族证明
// （标注错误是本项目最大的数据风险，见 spec Further Notes）。

/** 合法夹具库（12 票前的旧内置库，结构全绿；见 tests/fixtures/legacy-questions.ts 文件头）
 * 深拷贝 + 人为破坏：模拟扩题/改题时的标注错误 */
function sabotagedBank(mutate: (bank: Bank) => void): Bank {
  const bank = structuredClone(LEGACY_BANK)
  mutate(bank)
  return bank
}

/** 在被破坏的题库上构造引擎并执行校验命令 */
function validateSabotaged(mutate: (bank: Bank) => void) {
  const engine = createEngine({
    storage: memoryStorage(),
    clock: fixedClock(0),
    rng: seededRng(1),
    bank: sabotagedBank(mutate),
  })
  return engine.validateBank()
}

/** 报告里的问题码清单（断言「某个守门检查确实拦住了这类坏数据」） */
const codes = (report: { issues: Array<{ code: string }> }) => report.issues.map((i) => i.code)

/** 按 id 定位题目：注入目标不依赖题目排序 */
const byId = (b: Bank, id: string) => b.questions.find((q) => q.id === id)!

describe('题库校验：数据全绿（基线）', () => {
  it('默认引擎用内置终库（600 题）校验通过、零问题', () => {
    const engine = createEngine({
      storage: memoryStorage(),
      clock: fixedClock(0),
      rng: seededRng(7),
    })
    const report = engine.validateBank()
    expect(report.ok).toBe(true)
    expect(report.issues).toEqual([])
  })

  it('题库可经构造注入：夹具库的深拷贝同样全绿', () => {
    const report = validateSabotaged(() => {})
    expect(report.ok).toBe(true)
    expect(report.issues).toEqual([])
  })
})

describe('题库校验：范围树与速查表结构', () => {
  it('删掉一个叶子 → scope/leaf-count 变红（29 叶规格被破坏）', () => {
    const report = validateSabotaged((b) => {
      b.scope.find((g) => g.g === '名词')!.leaves.pop()
    })
    expect(report.ok).toBe(false)
    expect(codes(report)).toContain('scope/leaf-count')
  })

  it('多出规格外的组 → scope/unexpected-group', () => {
    const report = validateSabotaged((b) => {
      b.scope.push({ g: '连词', leaves: ['because'] })
    })
    expect(report.ok).toBe(false)
    expect(codes(report)).toContain('scope/unexpected-group')
  })

  it('缺少规格组 → scope/missing-group', () => {
    const report = validateSabotaged((b) => {
      b.scope = b.scope.filter((g) => g.g !== '副词') // 连带触发速查表组漂移等码，断言含目标码即可
    })
    expect(report.ok).toBe(false)
    expect(codes(report)).toContain('scope/missing-group')
  })

  it('叶子名重复 → scope/duplicate-leaf（point 必须唯一定位一个叶子）', () => {
    const report = validateSabotaged((b) => {
      const adverbs = b.scope.find((g) => g.g === '副词')!
      adverbs.leaves[1] = adverbs.leaves[0]
    })
    expect(report.ok).toBe(false)
    expect(codes(report)).toContain('scope/duplicate-leaf')
  })

  it('速查表组名与范围树组名漂移 → cheat/group-not-in-scope', () => {
    const report = validateSabotaged((b) => {
      b.cheat.find((c) => c.g === '副词')!.g = '副词组'
    })
    expect(report.ok).toBe(false)
    expect(codes(report)).toContain('cheat/group-not-in-scope')
  })
})

describe('题库校验：考点与速查引用（逐题）', () => {
  it('考点不在范围树叶子里 → question/point-not-leaf', () => {
    const report = validateSabotaged((b) => {
      byId(b, 'p1').point = '系动词接形容词' // 少个"后"，抽题会找不到考点
    })
    expect(report.ok).toBe(false)
    expect(codes(report)).toContain('question/point-not-leaf')
  })

  it('cheatRefs 指向不存在的速查表组 → question/cheatref-unknown-group', () => {
    const report = validateSabotaged((b) => {
      byId(b, 'p2').cheatRefs[0].g = '语法'
    })
    expect(report.ok).toBe(false)
    expect(codes(report)).toContain('question/cheatref-unknown-group')
  })

  it('cheatRefs 行号越界 → question/cheatref-row-out-of-range', () => {
    const report = validateSabotaged((b) => {
      byId(b, 'p1').cheatRefs[0].rows = [99]
    })
    expect(report.ok).toBe(false)
    expect(codes(report)).toContain('question/cheatref-row-out-of-range')
  })
})

describe('题库校验：wrong 映射与 pointOptions', () => {
  it('wrong 键与 answer 规范相等 → question/wrong-key-equals-answer（错误形不能就是答案）', () => {
    const report = validateSabotaged((b) => {
      byId(b, 'q1').wrong['Families'] = { type: '形式错', rule: '误标' } // canonical = families = answer
    })
    expect(report.ok).toBe(false)
    expect(codes(report)).toContain('question/wrong-key-equals-answer')
  })

  it('wrong 键规范形互相碰撞 → question/wrong-keys-collide（判分查表会歧义）', () => {
    const report = validateSabotaged((b) => {
      byId(b, 'q2').wrong['READ'] = { type: '形式错', rule: '误标' } // canonical = read，与既有键碰撞
    })
    expect(report.ok).toBe(false)
    expect(codes(report)).toContain('question/wrong-keys-collide')
  })

  it('wrong 键未存成规范形 → question/wrong-key-not-canonical（判分按规范形查表会漏）', () => {
    const report = validateSabotaged((b) => {
      byId(b, 'p2').wrong['Heavily'] = { type: '形式错', rule: '误标' }
    })
    expect(report.ok).toBe(false)
    expect(codes(report)).toContain('question/wrong-key-not-canonical')
  })

  it('answer 未存成规范形 → question/answer-not-canonical', () => {
    const report = validateSabotaged((b) => {
      byId(b, 'p2').answer = 'Heavily '
    })
    expect(report.ok).toBe(false)
    expect(codes(report)).toContain('question/answer-not-canonical')
  })

  it('pointOptions 缺正确考点 → question/pointoptions-missing-point', () => {
    const report = validateSabotaged((b) => {
      byId(b, 'p2').pointOptions = ['比较级', '最高级', '单复数（规则）', '不可数名词']
    })
    expect(report.ok).toBe(false)
    expect(codes(report)).toContain('question/pointoptions-missing-point')
  })

  it('pointOptions 出现重复选项 → question/pointoptions-duplicate', () => {
    const report = validateSabotaged((b) => {
      byId(b, 'p2').pointOptions = ['形容词变副词', '比较级', '比较级', '单复数（规则）']
    })
    expect(report.ok).toBe(false)
    expect(codes(report)).toContain('question/pointoptions-duplicate')
  })

  it('pointOptions 干扰项不是范围树叶子 → question/pointoptions-non-leaf（选项必须是真考点）', () => {
    const report = validateSabotaged((b) => {
      byId(b, 'p2').pointOptions = ['形容词变副词', '比较级', '最高级', '名词单复数']
    })
    expect(report.ok).toBe(false)
    expect(codes(report)).toContain('question/pointoptions-non-leaf')
  })

  it('pointOptions 不是 4 项 → question/pointoptions-size（正确考点 + 3 个干扰项）', () => {
    const report = validateSabotaged((b) => {
      byId(b, 'p2').pointOptions = ['形容词变副词', '比较级', '最高级']
    })
    expect(report.ok).toBe(false)
    expect(codes(report)).toContain('question/pointoptions-size')
  })
})

describe('题库校验：parts 拼回 / 图解 / 词性 / 杂项', () => {
  it('考点选错的线索被清空 → question/field-empty（pointHint 是选错时的唯一抓手）', () => {
    const report = validateSabotaged((b) => {
      byId(b, 'p1').pointHint = ''
    })
    expect(report.ok).toBe(false)
    expect(codes(report)).toContain('question/field-empty')
  })

  it('parts 拼不回 pre 文本 → question/parts-mismatch（着色句会与原句对不上）', () => {
    const report = validateSabotaged((b) => {
      byId(b, 'p1').pre = 'The flowers look '
    })
    expect(report.ok).toBe(false)
    expect(codes(report)).toContain('question/parts-mismatch')
  })

  it('parts 拼不回 post 文本 → question/parts-mismatch', () => {
    const report = validateSabotaged((b) => {
      byId(b, 'p2').post = ' last night'
    })
    expect(report.ok).toBe(false)
    expect(codes(report)).toContain('question/parts-mismatch')
  })

  it('parts 缺空格片段 → question/parts-blank-count（拦截卡靠它标注空格成分）', () => {
    const report = validateSabotaged((b) => {
      byId(b, 'p1').parts = byId(b, 'p1').parts.filter((p) => !('blank' in p))
    })
    expect(report.ok).toBe(false)
    expect(codes(report)).toContain('question/parts-blank-count')
  })

  it('非 hard 题带成分图解 → question/diagram-without-hard（图解仅图解档难题有）', () => {
    const report = validateSabotaged((b) => {
      byId(b, 'p2').diagram = structuredClone(byId(b, 'p1').diagram)
    })
    expect(report.ok).toBe(false)
    expect(codes(report)).toContain('question/diagram-without-hard')
  })

  it('hard 题缺成分图解 → question/hard-without-diagram（难题解析默认展开图解）', () => {
    const report = validateSabotaged((b) => {
      delete byId(b, 'p1').diagram
    })
    expect(report.ok).toBe(false)
    expect(codes(report)).toContain('question/hard-without-diagram')
  })

  it('词性不在六词性里 → question/pos-invalid', () => {
    const report = validateSabotaged((b) => {
      // 类型系统拦不住的坏数据（外部导入/手改 JSON），正是校验器的职责
      ;(byId(b, 'p1') as { pos: string }).pos = '介词'
    })
    expect(report.ok).toBe(false)
    expect(codes(report)).toContain('question/pos-invalid')
  })

  it('所给词词性（givenPos，ADR-0006）不在六词性里 → question/pos-invalid', () => {
    const report = validateSabotaged((b) => {
      ;(byId(b, 'p2') as { givenPos: string }).givenPos = '介词'
    })
    expect(report.ok).toBe(false)
    expect(codes(report)).toContain('question/pos-invalid')
  })

  it('「可拼出」断言按 givenPos 出块（ADR-0006）：heavily 只有形容词集合拼得出，标错词性即拦截', () => {
    // 夹具 p2（heavy → heavily，givenPos 形容词）本就全绿；把 givenPos 改成名词集合即拼不出
    const ok = validateSabotaged((b) => {
      byId(b, 'p2').givenPos = '形容词'
    })
    expect(ok.ok).toBe(true)
    const bad = validateSabotaged((b) => {
      ;(byId(b, 'p2') as { givenPos: Pos }).givenPos = '名词'
    })
    expect(bad.ok).toBe(false)
    expect(codes(bad)).toContain('question/answer-unbuildable')
  })

  it('题目 id 重复 → question/dup-id（错题本/统计都以 id 记账）', () => {
    const report = validateSabotaged((b) => {
      byId(b, 'p2').id = byId(b, 'p1').id
    })
    expect(report.ok).toBe(false)
    expect(codes(report)).toContain('question/dup-id')
  })

  it('难度不合法 → question/difficulty-invalid（仅 基础/中考 两档，供 3:7 配比）', () => {
    const report = validateSabotaged((b) => {
      ;(byId(b, 'p1') as { difficulty: string }).difficulty = '困难'
    })
    expect(report.ok).toBe(false)
    expect(codes(report)).toContain('question/difficulty-invalid')
  })
})

describe('题库校验：bank 级内容断言（question-db 01 票起撤出 validateBank，契约显式化）', () => {
  // 题数 / 叶覆盖 / 配比是**每份题库各自的承诺**，不是普适语法：validateBank 只管结构与
  // 逐题标注；内容契约走 bankContentIssues(bank, 契约)——内置库契约 BUILT_IN_BANK_CONTRACT
  //（ADR-0005 起即 600 题终库契约，导入路径降为警告），question-db CLI 脚本对产线题库
  // 传自己的契约。
  it('validateBank 不再产出 bank/* 码（删题 / 改配比都不红——那是内容契约的领域）', () => {
    const report = validateSabotaged((b) => {
      b.questions.pop()
      b.questions.forEach((q) => (q.difficulty = '中考'))
    })
    expect(codes(report)).not.toContain('bank/size')
    expect(codes(report)).not.toContain('bank/ratio')
    expect(codes(report)).not.toContain('bank/coverage')
  })

  it('bankContentIssues：题数漂移 → bank/size（内置契约 600 题）', () => {
    const bank = sabotagedBank((b) => {
      b.questions.pop()
    })
    expect(codes({ issues: bankContentIssues(bank, BUILT_IN_BANK_CONTRACT) })).toContain('bank/size')
  })

  it('bankContentIssues：覆盖名单里的叶没题 → bank/coverage（契约名单逐叶点名）', () => {
    const bank = sabotagedBank((b) => {
      b.questions = b.questions.filter((q) => q.point !== '介词后 doing')
    })
    const issues = bankContentIssues(bank, BUILT_IN_BANK_CONTRACT)
    expect(codes({ issues })).toContain('bank/coverage')
    // 夹具库只覆盖遗留 23 叶，契约（29 叶）会点名多叶——断言被删的那叶在其中
    expect(issues.filter((i) => i.code === 'bank/coverage').map((i) => i.message).join('\n')).toContain(
      '介词后 doing',
    )
  })

  it('bankContentIssues：配比超容差 → bank/ratio；换成别的契约就按那份契约判（脚本复用口）', () => {
    const bank = sabotagedBank((b) => {
      b.questions.forEach((q) => (q.difficulty = '中考'))
    })
    expect(codes({ issues: bankContentIssues(bank, BUILT_IN_BANK_CONTRACT) })).toContain('bank/ratio')
    const tiny: BankContentContract = { ...BUILT_IN_BANK_CONTRACT, size: 200, ratioTarget: 0.2, ratioTolerance: 0.02 }
    expect(codes({ issues: bankContentIssues(bank, tiny) })).toContain('bank/size')
    expect(codes({ issues: bankContentIssues(bank, tiny) })).toContain('bank/ratio')
  })

  it('icptWhy 说出词性结论 → question/icpt-conclusion（判定依据只说到成分位置为止）', () => {
    const report = validateSabotaged((b) => {
      byId(b, 'p1').icptWhy = '空格在系动词后面，要用形容词作表语。'
    })
    expect(codes(report)).toContain('question/icpt-conclusion')
  })

  it('icptWhy 不以问句收尾 → question/icpt-form（最后一跳留给学生）', () => {
    const report = validateSabotaged((b) => {
      byId(b, 'p2').icptWhy = '空格修饰动词 rained，充当状语。'
    })
    expect(codes(report)).toContain('question/icpt-form')
  })

  it('pointHint 给出答案词形 → question/pointhint-leak（提示只讲规则，词形留给学生——探索性测试 01 · 17 号）', () => {
    const report = validateSabotaged((b) => {
      byId(b, 'p2').pointHint = '空格修饰动词 rained——heavy 的副词是 heavily。'
    })
    expect(codes(report)).toContain('question/pointhint-leak')
  })

  it('pointHint 提到所给词本身不拦（given == answer 的题豁免：词面题面可见）', () => {
    const report = validateSabotaged((b) => {
      byId(b, 'p1').pointHint = 'sweet 本身就是形容词原形，敢不敢不变？'
    })
    expect(codes(report)).not.toContain('question/pointhint-leak')
  })

  it('最高级题句面没有 the → question/sup-the-missing（最高级天生带限定词——探索性测试 01 · 16 号）', () => {
    const report = validateSabotaged((b) => {
      byId(b, 'sup1').pre = 'Lucy is '
    })
    expect(codes(report)).toContain('question/sup-the-missing')
  })

  it('解析声称「the 已站在空格前」但句面不以 the 结尾 → question/claim-mismatch（声称与句面一致——探索性测试 01 · 16 号）', () => {
    const report = validateSabotaged((b) => {
      const q = byId(b, 'sup1')
      q.pre = 'Lucy is ' // 句面撤走 the，声称即成谎言
      q.pointHint = 'the 已站在空格前、in our class 圈出范围——用最高级。'
    })
    expect(codes(report)).toContain('question/claim-mismatch')
  })

  it('无声称不拦：mother 里的 the 子串不误报（词边界）', () => {
    const report = validateSabotaged((b) => {
      byId(b, 'p3').icptWhy = '空格前面是 My mother，one of the best 圈定范围。想想：该是什么词性的词？'
    })
    expect(codes(report)).not.toContain('question/claim-mismatch')
  })

  it('variantGroup 非正整数 → question/variant-group-invalid（同考点变式组号）', () => {
    const report = validateSabotaged((b) => {
      byId(b, 'p3').variantGroup = 0
    })
    expect(codes(report)).toContain('question/variant-group-invalid')
  })

  it('同一变式组混入不同考点 → question/variant-group-mismatch（变式组 = 同考点变式）', () => {
    const report = validateSabotaged((b) => {
      byId(b, 'q1').variantGroup = 2 // 组 2 是比较级组；q1 是单复数（规则）
    })
    expect(codes(report)).toContain('question/variant-group-mismatch')
  })
})

describe('题库校验：副考点标注（ADR-0003：成员合法性，产出/结构皆可标）', () => {
  it('poss1 真标注过校验（child → children\'s = 不规则复数 × 所有格）', () => {
    const report = validateSabotaged((b) => {
      byId(b, 'poss1').subPoints = ['单复数（不规则）']
    })
    expect(report.ok).toBe(true)
    expect(report.issues).toEqual([])
  })

  it('结构依赖过校验：sup2 标「单复数（规则）」（festivals 复数在句面——ADR-0003 起合法，人工把关）', () => {
    const report = validateSabotaged((b) => {
      const sup2 = byId(b, 'sup2')
      sup2.subPoints = ['单复数（规则）']
      delete sup2.variantGroup // 单改 sup2 的标注集合会牵动变式组签名，与本断言无关，摘掉隔离
    })
    expect(report.ok).toBe(true)
    expect(report.issues).toEqual([])
  })

  it('副考点不在 pointOptions → question/subpoint-not-in-options', () => {
    const report = validateSabotaged((b) => {
      byId(b, 'q1').subPoints = ['比较级']
    })
    expect(report.ok).toBe(false)
    expect(codes(report)).toContain('question/subpoint-not-in-options')
  })

  it('副考点等于主考点 → question/subpoint-equals-point', () => {
    const report = validateSabotaged((b) => {
      byId(b, 'q1').subPoints = ['单复数（规则）']
    })
    expect(report.ok).toBe(false)
    expect(codes(report)).toContain('question/subpoint-equals-point')
  })

  it('副考点彼此重复 → question/subpoint-duplicate', () => {
    const report = validateSabotaged((b) => {
      byId(b, 'poss1').subPoints = ['单复数（规则）', '单复数（规则）']
    })
    expect(report.ok).toBe(false)
    expect(codes(report)).toContain('question/subpoint-duplicate')
  })
})

// 直测数据承诺、而非只依赖校验器断言：内容契约撤出 validateBank 后（question-db 01 票），
// 内置终库的 600 题 / 全叶覆盖 / 3:7 / 每叶 ≥ 12 承诺由本块独立锚定——契约常量被误改时这里仍会红。
describe('题库内容承诺（question-db 12 票 ADR-0005：600 题终库 / 29 叶全覆盖 / 3:7 / 每叶 ≥ 12）', () => {
  it('恰 600 题，基础 185 题、中考 415 题（≈3:7，0.308 在 ±0.06 容差内）', () => {
    expect(BUILT_IN_BANK.questions.length).toBe(600)
    const basics = BUILT_IN_BANK.questions.filter((q) => q.difficulty === '基础').length
    expect(basics).toBe(185)
  })

  it('范围树 10 组 29 叶；29 叶全部有题覆盖（量产库上位为内置库，库库归一）', () => {
    const leaves = BUILT_IN_BANK.scope.flatMap((g) => g.leaves)
    expect(leaves).toHaveLength(29)
    const covered = new Set(BUILT_IN_BANK.questions.map((q) => q.point))
    expect(BUILT_IN_BANK_CONTRACT.requiredLeaves.filter((leaf) => !covered.has(leaf))).toEqual([])
    expect(covered.size).toBe(29)
  })

  it('内置库内容契约全绿（bankContentIssues 按 BUILT_IN_BANK_CONTRACT + 每叶 ≥ 12 零问题）', () => {
    expect(bankContentIssues(BUILT_IN_BANK, BUILT_IN_BANK_CONTRACT)).toEqual([])
    expect(leafMinIssues(BUILT_IN_BANK, BUILT_IN_MIN_PER_LEAF)).toEqual([])
  })

  it('副考点标注共 88 题、每题至少一叶副考点（17 票「构成依赖」判据全库落地；二期 16 题 + T/A/B/C 四族 72 题）', () => {
    const annotated = BUILT_IN_BANK.questions.filter((q) => q.subPoints !== undefined)
    expect(annotated).toHaveLength(88)
    for (const q of annotated) expect(q.subPoints!.length).toBeGreaterThanOrEqual(1)
  })

  it('构成依赖判据锚（17 票 ADR-0007）：三单题全带一般现在时副考点；b2-s3 判分集 = 三单 + 一般现在时', () => {
    const san = BUILT_IN_BANK.questions.filter((q) => q.point === '三单（主谓一致）')
    expect(san.length).toBe(27)
    for (const q of san) expect(q.subPoints).toContain('一般现在时')
    const s3 = BUILT_IN_BANK.questions.find((q) => q.id === 'b2-s3')!
    expect(s3.subPoints).toEqual(['一般现在时'])
    const adv1 = BUILT_IN_BANK.questions.find((q) => q.id === 'b3-adv1')!
    expect(adv1.subPoints).toEqual(['形容词变副词'])
  })

  it('pos 语义 = 空格处需要的词性（13 票 ADR-0006）：跨词性题恰 90 道、词性分布锚定', () => {
    const cross = BUILT_IN_BANK.questions.filter((q) => q.pos !== q.givenPos)
    expect(cross).toHaveLength(90)
    // 旗舰样本：b5-adv1（—How ___ it rained…）given heavy → 填 heavily
    const adv1 = BUILT_IN_BANK.questions.find((q) => q.id === 'b5-adv1')!
    expect([adv1.pos, adv1.givenPos, adv1.answer]).toEqual(['副词', '形容词', 'heavily'])
    const byPos = new Map<string, number>()
    for (const q of BUILT_IN_BANK.questions) byPos.set(q.pos, (byPos.get(q.pos) ?? 0) + 1)
    expect(Object.fromEntries(byPos)).toEqual({ 动词: 292, 形容词: 92, 名词: 85, 代词: 48, 数词: 24, 副词: 59 })
  })
})

// ---- 03 票：点选块集合 ----
// 集合按所给词词性分组、固定全量：不读题面特征、不读学生历史——防泄底由结构保证
// （模块级纯常量、零参数，与题库/档案数据无 import 关系），本块锚定数据形状。
describe('点选块集合（03 票：按词性分组的静态全量）', () => {
  const texts = (pos: Pos) => TILE_SETS[pos].map((t) => t.text)

  it('六个词性各有一份块集合（键集与六词性完全一致）', () => {
    expect(Object.keys(TILE_SETS).sort()).toEqual([...POS].sort())
  })

  it('形容词与副词引用同一份数组（共用集合单源，壳与引擎只消费不复制）', () => {
    expect(TILE_SETS['形容词']).toBe(TILE_SETS['副词'])
  })

  it('动词集合含锁定的功能词与词缀块，及否定前缀 dis-', () => {
    expect(texts('动词')).toEqual(
      expect.arrayContaining(['-s', '-es', '-ed', '-ing', 'to', 'is', 'am', 'are', 'was', 'were', 'dis-']),
    )
  })

  it('名词集合含 -s / -es / -ies（去尾变 y）与两式所有格、of 结构块', () => {
    expect(texts('名词')).toEqual(expect.arrayContaining(['-s', '-es', '-ies', "'s", "'", 'of']))
  })

  it('形容词/副词集合含锁定的词缀与程度功能词', () => {
    expect(texts('形容词')).toEqual(
      expect.arrayContaining(['-er', '-est', '-ly', 'more', 'most', 'un-', 'im-', 'dis-']),
    )
  })

  it('question-db 01 票新块：将来时 / 完成时触发词 + 不规则过去分词整词块（动词集合）', () => {
    expect(texts('动词')).toEqual(expect.arrayContaining(['will', 'going to', 'have', 'has', 'had', 'done', 'written']))
  })

  it('question-db 01 票新块：派生后缀（名→形 -ous/-ful；动→名 -ment/-tion/-ing；形→名 -ness）', () => {
    expect(texts('形容词')).toEqual(expect.arrayContaining(['-ous', '-ful']))
    expect(texts('名词')).toEqual(expect.arrayContaining(['-ment', '-ion', '-ness', '-ing']))
  })

  it('新派生后缀可拼出对应答案：danger→dangerous、train→training、happy→happiness 不被「可拼出」误拒', () => {
    expect(assemblableByTiles('danger', 'dangerous', '形容词')).toBe(true)
    expect(assemblableByTiles('train', 'training', '名词')).toBe(true)
    expect(assemblableByTiles('happy', 'happiness', '名词')).toBe(true)
    expect(assemblableByTiles('invent', 'invention', '名词')).toBe(true)
    expect(assemblableByTiles('educate', 'education', '名词')).toBe(true)
    expect(assemblableByTiles('go', 'goes', '动词')).toBe(true)
  })

  it('question-db 05 票新块：-ous/-ful 进名词集合、-ment/-ion 进动词集合（派生题按所给词词性出块，04 票纪律）', () => {
    expect(texts('名词')).toEqual(expect.arrayContaining(['-ous', '-ful']))
    expect(texts('动词')).toEqual(expect.arrayContaining(['-ment', '-ion']))
    expect(assemblableByTiles('care', 'careful', '名词')).toBe(true)
    expect(assemblableByTiles('danger', 'dangerous', '名词')).toBe(true)
    expect(assemblableByTiles('develop', 'development', '动词')).toBe(true)
    expect(assemblableByTiles('educate', 'education', '动词')).toBe(true)
  })

  it('代词集合是人称代词全表：题库全部代词答案都是集合里的整词块', () => {
    const answers = BUILT_IN_BANK.questions.filter((q) => q.pos === '代词').map((q) => q.answer)
    expect(answers.length).toBeGreaterThan(0)
    for (const a of answers) expect(texts('代词')).toContain(a)
  })

  it('数词集合含序数词整词块：题库全部数词答案都在集合里', () => {
    const answers = BUILT_IN_BANK.questions.filter((q) => q.pos === '数词').map((q) => q.answer)
    expect(answers.length).toBeGreaterThan(0)
    for (const a of answers) expect(texts('数词')).toContain(a)
  })
})

// ---- 03 票：点选块「可拼出」断言（坏题注入族，沿用 02 票纪律） ----
// 全部答案（含多词答案）可由所给词 + 所属词性集合的块拼出，这一基线由上面的「数据全绿」
// 两用例承载（内置终库 600 题 + 夹具库 50 题，validateBank 的 answer-unbuildable 全量把关）；
// 本族证明拼不出的坏题确实被拒。
describe('题库校验：点选块「可拼出」断言（03 票）', () => {
  it('答案无法由所给词 + 词性块集合拼出 → question/answer-unbuildable', () => {
    const report = validateSabotaged((b) => {
      byId(b, 'p2').answer = 'xyz' // 副词集合拼不出的串
    })
    expect(report.ok).toBe(false)
    expect(codes(report)).toContain('question/answer-unbuildable')
  })

  it('块集合按词性把关：动词题拼 un- 前缀被拒（un- 只在形容词/副词集合里）', () => {
    const report = validateSabotaged((b) => {
      byId(b, 'neg1').answer = 'unagree'
    })
    expect(report.ok).toBe(false)
    expect(codes(report)).toContain('question/answer-unbuildable')
  })

  it('数词靠序数词整词块把关：nineth 不是集合里的块 → 拒（连带 wrong 键与 answer 相等）', () => {
    const report = validateSabotaged((b) => {
      byId(b, 'q3').answer = 'nineth'
    })
    expect(codes(report)).toContain('question/answer-unbuildable')
  })

  it('动词 -es 含变 y 为 i 通路：study → studies 这类合法未来题不误拒（code-review 修复）', () => {
    const report = validateSabotaged((b) => {
      byId(b, 'tri2').given = 'study'
      byId(b, 'tri2').answer = 'studies'
    })
    expect(codes(report)).not.toContain('question/answer-unbuildable')
  })
})

describe('题库校验：来源 source（question-db 03 票）', () => {
  it('夹具库不带 source → 合法（source 可省略，外来导入库不强制）', () => {
    expect(codes(validateSabotaged(() => {}))).toEqual([])
  })

  it('内置终库每题带 source（ADR-0005：量产终库上位，出处可回溯是其验收线）', () => {
    const missing = BUILT_IN_BANK.questions.filter((q) => q.source === undefined)
    expect(missing.map((q) => q.id)).toEqual([])
  })

  it('素材三档带 raw/ 出处 → 合法', () => {
    const report = validateSabotaged((b) => {
      byId(b, 'p1').source = { kind: '真题', ref: 'raw/天津中考真题/2019年天津中考英语.docx · 单项填空第 37 题' }
      byId(b, 'p2').source = { kind: '专项', ref: 'raw/天津中考真题/赠品/初中英语资料/被动语态练习题.doc · 一、用所给词的适当形式填空 第 3 题' }
    })
    expect(codes(report)).toEqual([])
  })

  it('kind 不在四档 → question/source-kind-invalid', () => {
    const report = validateSabotaged((b) => {
      byId(b, 'p1').source = { kind: '自编' } as never
    })
    expect(codes(report)).toContain('question/source-kind-invalid')
  })

  it('素材档缺 raw/ 出处（ref 空串）→ question/source-ref-missing', () => {
    const report = validateSabotaged((b) => {
      byId(b, 'p1').source = { kind: '模拟' }
    })
    expect(codes(report)).toContain('question/source-ref-missing')
  })

  it('AI 生成不带 ref → 合法；带 ref → question/source-ref-foreign', () => {
    const clean = validateSabotaged((b) => {
      byId(b, 'p1').source = { kind: 'AI 生成' }
    })
    expect(codes(clean)).toEqual([])
    const report = validateSabotaged((b) => {
      byId(b, 'p1').source = { kind: 'AI 生成', ref: 'raw/哪里来的' }
    })
    expect(codes(report)).toContain('question/source-ref-foreign')
  })
})
