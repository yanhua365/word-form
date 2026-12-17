import { describe, expect, it } from 'vitest'
import { fixedClock, memoryStorage, seededRng } from './helpers/doubles'
import { createEngine, SOFT_KEY_ROWS } from '../src/engine'
import type { Engine } from '../src/engine'
import { TILE_SETS } from '../src/data'
import { dayKey } from '../src/engine/practice'
import { LEGACY_BANK } from './fixtures/legacy-bank'
import type { Bank, Pos, QuestionRecord } from '../src/data'
import type { MemoryStorage } from './helpers/doubles'

/**
 * 04 票引擎接缝测试：练习状态机（三步作答、判分、记档）。
 * 只发命令、断言返回的视图模型与注入 storage 的副作用（CODING_STANDARDS 测试放置）。
 * 题库注入手工小题库（哨兵串标记文案），断言不依赖题库内部顺序。
 */

const T0 = Date.parse('2026-12-06T08:00:00+08:00')

/** 手工题：副词 / 比较级，双词答案 more carefully（覆盖内部空格折叠），wrong 映射含一个 形式错 条目 */
const T1: QuestionRecord = {
  id: 't1',
  pre: 'Lucy draws ',
  post: ' than Lily.',
  given: 'carefully',
  pos: '副词',
  givenPos: '副词',
  point: '比较级',
  pointOptions: ['比较级', '最高级', '形容词变副词', '单复数（规则）'],
  pointHint: 'HINT-POINT',
  icptWhy: 'WHY-POS',
  answer: 'more carefully',
  wrong: {
    'much carefully': { type: '形式错', rule: 'RULE-FORM' },
    'more carefulli': { type: '拼写错', rule: 'RULE-SPELL' },
  },
  clues: ['CLUE-1', 'CLUE-2'],
  cheatRefs: [{ g: '副词', rows: [0] }],
  parts: [
    { t: 'Lucy', c: 'subj', label: '主语' },
    { t: 'draws', c: 'pred', label: '谓语' },
    { t: '', blank: true, label: '状语位置' },
    { t: 'than Lily.', c: 'adv', label: '比较状语' },
  ],
  hard: false,
  difficulty: '基础',
}

/**
 * 手工题三（02 票 point-multi）：副考点标注题，形状对齐题库 poss1（child → children's）。
 * 判分集合 = { 主考点「所有格 · 's/of」} ∪ { 副考点「单复数（不规则）」}，其余两项为未标注项。
 */
const T3: QuestionRecord = {
  ...T1,
  id: 't3',
  pre: "It's ",
  post: ' Day.',
  given: 'child',
  pos: '名词',
  givenPos: '名词',
  point: "所有格 · 's/of",
  subPoints: ['单复数（不规则）'],
  pointOptions: ["所有格 · 's/of", '单复数（规则）', '单复数（不规则）', '不可数名词'],
  answer: "children's",
  wrong: {},
  clues: ['CLUE-3-1'],
  cheatRefs: [{ g: '名词', rows: [0] }],
  hard: false,
}

/** 手工题二：与 T1 不同考点/词性，供组题推进与小结断言；图解档难题（解析默认带成分图解） */
const T2: QuestionRecord = {
  ...T1,
  id: 't2',
  pre: 'Lucy is one of the best ',
  post: ' in our class.',
  given: 'student',
  pos: '名词',
  givenPos: '名词',
  point: '单复数（规则）',
  pointOptions: ['单复数（规则）', '不可数名词', '比较级', '最高级'],
  answer: 'students',
  wrong: {},
  clues: ['CLUE-2-1'],
  cheatRefs: [{ g: '名词', rows: [0] }],
  diagram: {
    subj: 'Lucy',
    link: 'is',
    blank: 'students',
    blankLabel: '表语（名词复数）',
    why: 'DIAGRAM-WHY：one of the best 后接复数名词。',
  },
  hard: true,
  difficulty: '中考', // 图解档难题对齐真实题库档位语义（hard 一律中考）
}

// 范围树覆盖两题考点（07 票起抽题按范围过滤；组结构与真实 SCOPE 一致性由题库校验器把守）
const TEST_BANK: Bank = {
  questions: [T1, T2],
  cheat: [],
  scope: [
    { g: '形容词', leaves: ['比较级'] },
    { g: '名词', leaves: ['单复数（规则）'] },
  ],
}

/** 单题库：判分与状态机分支测试用（当前题恒为 T1，消除随机顺序） */
const SOLO_BANK: Bank = { ...TEST_BANK, questions: [T1] }

/** 单题库（图解档难题）：解析组装的 hard 分支测试用（当前题恒为 T2） */
const SOLO_HARD_BANK: Bank = { ...TEST_BANK, questions: [T2] }

/** 单题库（副考点标注题）：多选判分测试用（当前题恒为 T3） */
const SOLO_CROSS_BANK: Bank = {
  questions: [T3],
  cheat: [],
  scope: [{ g: '所有格', leaves: ["所有格 · 's/of"] }],
}

/**
 * 单题库（同形词）：所给词原形即答案（slow → slow）——「判断无需变化」的一键速插路径。
 * 原锚内置库 unc1（sugar → sugar），question-db 01 票撤「不可数名词」叶后改手工小题。
 */
const SOLO_SAME_BANK: Bank = {
  questions: [
    {
      ...T1,
      id: 'same1',
      given: 'slow',
      point: '修饰实义动词',
      pointOptions: ['修饰实义动词', '形容词变副词', '副词比较级 / 最高级', '比较级'],
      answer: 'slow',
      wrong: {},
      clues: ['CLUE-SAME'],
    },
  ],
  cheat: [],
  scope: [{ g: '副词', leaves: ['修饰实义动词'] }],
}

/**
 * 手工题四（04 票）：动词三块拼装——are + play + -ing = are playing
 * （功能词前导自成一词 + 词缀合并进末词，票面点名的多词答案形态之一）
 */
const T4: QuestionRecord = {
  ...T1,
  id: 't4',
  pre: 'Look! The children ',
  post: ' football now.',
  given: 'play',
  pos: '动词',
  givenPos: '动词',
  point: '现在进行时',
  pointOptions: ['现在进行时', '一般过去时', '动词不定式', '情态动词后接原形'],
  answer: 'are playing',
  wrong: {},
  clues: ['CLUE-4-1'],
  cheatRefs: [{ g: '动词', rows: [0] }],
}

/** 单题库（动词三块拼装题）：当前题恒为 T4 */
const SOLO_VERB_BANK: Bank = {
  questions: [T4],
  cheat: [],
  scope: [{ g: '动词', leaves: ['现在进行时'] }],
}

/**
 * 手工题五（13 票 ADR-0006）：跨词性派生题——given heavy（形容词）→ 填 heavily，
 * pos = 空格处需要的词性（副词，第 1 步判分对象）、givenPos = 所给词词性（形容词，出块依据）。
 */
const T5: QuestionRecord = {
  ...T1,
  id: 't5',
  pre: '—How ',
  post: ' it rained this early morning!',
  given: 'heavy',
  pos: '副词',
  givenPos: '形容词',
  point: '修饰实义动词',
  pointOptions: ['修饰实义动词', '形容词变副词', '系动词后接形容词', '比较级'],
  answer: 'heavily',
  wrong: {},
  clues: ['CLUE-5-1'],
  cheatRefs: [{ g: '副词', rows: [0] }],
  parts: [
    { t: '—How', c: 'pred', label: '感叹句引导词' },
    { t: '', blank: true, label: '状语位置' },
    { t: 'it rained this early morning!', c: 'pred', label: '感叹句余部' },
  ],
}

/** 单题库（跨词性派生题）：当前题恒为 T5 */
const SOLO_DERIV_BANK: Bank = {
  questions: [T5],
  cheat: [],
  scope: [{ g: '词性转换', leaves: ['修饰实义动词'] }],
}

function newEngine(storage: MemoryStorage, bank: Bank = TEST_BANK): Engine {
  return createEngine({ storage, clock: fixedClock(T0), rng: seededRng(20261206), bank })
}

/** 以给定种子构造并进入档案 p1 的引擎（显示序/抽题不变量用可变种子） */
function enterWith(seed: number, bank: Bank = TEST_BANK) {
  const storage = memoryStorage()
  const engine = createEngine({ storage, clock: fixedClock(T0), rng: seededRng(seed), bank })
  engine.openApp()
  engine.createProfile({ name: '小林', av: 0 })
  engine.selectProfile('p1')
  return { engine, storage }
}

/** 已进入档案 p1 的引擎（练习命令的前置） */
function entered(bank: Bank = TEST_BANK) {
  return enterWith(20261206, bank)
}

describe('开始练习（startPractice）', () => {
  it('未进入档案时拒绝，不产生练习会话', () => {
    const storage = memoryStorage()
    const engine = newEngine(storage)
    engine.openApp()
    const vm = engine.startPractice()
    expect(vm.ok).toBe(false)
    expect(vm.practice).toBeNull()
    expect(vm.nav).toBeNull()
  })

  it('开出一组题：导航去练习页、进度第 1 题、题面来自题库且不含考点/答案', () => {
    const { engine } = entered()
    const vm = engine.startPractice()
    expect(vm.ok).toBe(true)
    expect(vm.nav).toBe('practice')
    expect(vm.practice?.summary).toBeNull()
    const q = vm.practice?.question
    expect(q).toBeDefined()
    expect(q!.no).toBe(1)
    expect(q!.total).toBe(2)
    expect([T1.pre, T2.pre]).toContain(q!.pre)
    expect(q!.given).toBe(q!.pre === T1.pre ? T1.given : T2.given)
    expect(q!.resolved).toBe(false)
    // 做题界面不泄底：作答期题面 VM 没有考点/答案/难度字段（讲解时才出现）；
    // markLabel/marked/parts 是「标成分」求助的数据（06 票）——只含成分标注，不含词性/考点/答案
    expect(Object.keys(q!).sort()).toEqual([
      'answer',
      'explain',
      'fillMode',
      'fillModes',
      'given',
      'id',
      'intercepts',
      'markLabel',
      'marked',
      'nextLabel',
      'no',
      'parts',
      'post',
      'pre',
      'resolved',
      'stage',
      'steps',
      'total',
    ])
    expect(q!.answer).toBeNull()
    expect(q!.explain).toBeNull()
  })

  it('注入空题库时拒绝开始，不产生会话', () => {
    const { engine } = entered({ questions: [], cheat: [], scope: [] })
    const vm = engine.startPractice()
    expect(vm.ok).toBe(false)
    expect(vm.practice).toBeNull()
  })
})

/** 当前题对应的题库记录（经题面 pre 对回题库——不触碰引擎内部） */
function currentRecord(vm: ReturnType<Engine['startPractice']>, bank: Bank = TEST_BANK): QuestionRecord {
  const q = vm.practice!.question!
  return bank.questions.find((b) => b.pre === q.pre)!
}

/** 与当前题词性不同的一个错选项 */
function wrongPosOf(q: QuestionRecord): Pos {
  const all: readonly Pos[] = ['名词', '动词', '形容词', '副词', '代词', '数词']
  return all.find((p) => p !== q.pos)!
}

/** 单题库下走到第 2 步（当前题恒为 T1；第 1 步点对即进） */
function toStage2(engine: Engine): QuestionRecord {
  const rec = currentRecord(engine.startPractice(), SOLO_BANK)
  engine.pickPos(rec.pos)
  return rec
}

/** 单题库下走到第 3 步（当前题恒为 T1；两处 describe 共用） */
function toStage3(engine: Engine): QuestionRecord {
  const rec = toStage2(engine)
  engine.pickPoint(rec.point)
  return rec
}

describe('第 1 步 · 判词性', () => {
  it('错选记拦截：计数+1、出文字版判定依据、停在第 1 步、错选项标 missed 而正确项不标', () => {
    const { engine } = entered()
    const start = engine.startPractice()
    const rec = currentRecord(start)
    const wrong = wrongPosOf(rec)

    const vm = engine.pickPos(wrong)
    expect(vm.ok).toBe(true)
    const q = vm.practice!.question!
    expect(q.stage).toBe(1)
    expect(q.resolved).toBe(false)
    expect(q.intercepts).toBe(1)
    const s1 = q.steps[0]
    expect(s1.state).toBe('active')
    expect(s1.intercept).toEqual({ wrongPick: wrong, why: rec.icptWhy })
    expect(s1.picks!.find((p) => p.label === wrong)!.state).toBe('missed')
    expect(s1.picks!.find((p) => p.label === rec.pos)!.state).toBe('idle') // 正确项绝不提前标出
    expect(q.steps[1].state).toBe('ghost')
    expect(q.steps[1].picks).toBeNull()
    expect(q.steps[2].state).toBe('ghost')
  })

  it('对选进第 2 步：第 1 步收敛为一行小结（正确项此时才标出），第 2 步展开四个考点选项', () => {
    const { engine } = entered()
    const rec = currentRecord(engine.startPractice())
    const vm = engine.pickPos(rec.pos)
    expect(vm.ok).toBe(true)
    const q = vm.practice!.question!
    expect(q.stage).toBe(2)
    const s1 = q.steps[0]
    expect(s1.state).toBe('done')
    expect(s1.summary).toEqual({ ok: true, text: `词性：${rec.pos}` })
    expect(s1.picks!.find((p) => p.label === rec.pos)!.state).toBe('picked')
    const s2 = q.steps[1]
    expect(s2.state).toBe('active')
    expect([...s2.picks!.map((p) => p.label)].sort()).toEqual([...rec.pointOptions].sort()) // 显示序洗牌，集合不变
    expect(s2.picks!.every((p) => p.state === 'idle')).toBe(true) // 考点正确项同样不提前标出
    expect(q.steps[2].state).toBe('ghost')
  })

  it('有错选后完成：小结点名错选与正确项（ok=false）', () => {
    const { engine } = entered()
    const rec = currentRecord(engine.startPractice())
    const wrong = wrongPosOf(rec)
    engine.pickPos(wrong)
    const vm = engine.pickPos(rec.pos)
    const s1 = vm.practice!.question!.steps[0]
    expect(s1.state).toBe('done')
    expect(s1.summary!.ok).toBe(false)
    expect(s1.summary!.text).toBe(`选了${wrong} → 正确：${rec.pos}`)
    expect(s1.intercept).toEqual({ wrongPick: wrong, why: rec.icptWhy }) // 展开重看仍可回看拦截
    expect(vm.practice!.question!.intercepts).toBe(1)
  })
})

describe('第 2 步 · 选考点严格必选与逐项即判（ADR-0003）', () => {
  /** 副考点标注题走到第 2 步（当前题恒为 T3；点对词性即进） */
  function crossStage2(engine: Engine) {
    engine.startPractice()
    engine.pickPos(T3.pos)
  }

  it('作答期计数徽标 n/N：单考点 0/1、双考点 0/2；选对一枚即 1/2（统一显示，不作缺位信号）', () => {
    const solo = entered(SOLO_BANK)
    solo.engine.startPractice()
    const s1 = solo.engine.pickPos('副词').practice!.question!.steps[1]
    expect(s1.counter).toEqual({ picked: 0, total: 1 })

    const cross = entered(SOLO_CROSS_BANK)
    crossStage2(cross.engine)
    const vm = cross.engine.pickPoint(T3.point)
    const s2 = vm.practice!.question!.steps[1]
    expect(s2.counter).toEqual({ picked: 1, total: 2 })
    expect(vm.practice!.question!.stage).toBe(2) // 双考点题选对一枚不推进
    expect(s2.summary).toBeNull() // 作答期无小结
  })

  it('双考点题已选对标 on 且锁定；集齐主 + 副自动进第 3 步，小结主次并列', () => {
    const { engine } = entered(SOLO_CROSS_BANK)
    crossStage2(engine)
    const vm = engine.pickPoint(T3.point)
    const s2 = vm.practice!.question!.steps[1]
    expect(s2.picks!.find((p) => p.label === T3.point)).toEqual({
      label: T3.point,
      state: 'idle',
      on: true,
      disabled: true, // 已选对锁定，点不出第二次
    })

    const vm2 = engine.pickPoint(T3.subPoints![0]!)
    expect(vm2.practice!.question!.stage).toBe(3)
    expect(vm2.practice!.question!.steps[1].summary).toEqual({
      ok: true,
      text: `考点：${T3.point}、单复数（不规则）`,
    })
  })

  it('任意顺序选对同样通过（不锁序）：先副后主', () => {
    const { engine } = entered(SOLO_CROSS_BANK)
    crossStage2(engine)
    engine.pickPoint(T3.subPoints![0]!)
    const vm = engine.pickPoint(T3.point)
    expect(vm.practice!.question!.stage).toBe(3)
    expect(vm.practice!.question!.steps[1].summary!.ok).toBe(true)
  })

  it('错选即判：✗ 锁定禁用、即刻记「考点判错」一次、pointHint 出现', () => {
    const { engine } = entered(SOLO_CROSS_BANK)
    crossStage2(engine)
    const vm = engine.pickPoint('单复数（规则）')
    const q = vm.practice!.question!
    expect(q.stage).toBe(2)
    expect(q.intercepts).toBe(1)
    const s2 = q.steps[1]
    expect(s2.hint).toBe(T3.pointHint) // 线索门 = 错选项非空（与第 1 步 intercept 同构）
    expect(s2.picks!.find((p) => p.label === '单复数（规则）')).toEqual({
      label: '单复数（规则）',
      state: 'missed',
      on: false,
      disabled: true, // 错选锁定，点不出第二次
    })
  })

  it('错选不可重复记账：锁定后重复点选被拒绝，记账仍 1 次', () => {
    const { engine } = entered(SOLO_CROSS_BANK)
    crossStage2(engine)
    engine.pickPoint('单复数（规则）')
    const vm = engine.pickPoint('单复数（规则）')
    expect(vm.ok).toBe(false)
    expect(vm.practice!.question!.intercepts).toBe(1)
  })

  it('错选后集齐全部标注考点仍通过：记账保留，小结如实点名错项', () => {
    const { engine } = entered(SOLO_CROSS_BANK)
    crossStage2(engine)
    engine.pickPoint('单复数（规则）')
    engine.pickPoint(T3.point)
    const vm = engine.pickPoint(T3.subPoints![0]!)
    const q = vm.practice!.question!
    expect(q.stage).toBe(3)
    expect(q.intercepts).toBe(1) // 记账保留（与第 1 步连错连记同粒度）
    expect(q.steps[1].summary).toEqual({
      ok: false,
      text: `选了单复数（规则） → 正确：${T3.point}、单复数（不规则）`,
    })
  })

  it('两个错选各记一次：两枚错项都锁定；集齐前不可能过关（剩余可点 = 全部标注考点）', () => {
    const { engine } = entered(SOLO_CROSS_BANK)
    crossStage2(engine)
    engine.pickPoint('单复数（规则）')
    const vm = engine.pickPoint('不可数名词')
    const q = vm.practice!.question!
    expect(q.stage).toBe(2)
    expect(q.intercepts).toBe(2)
    const s2 = q.steps[1]
    expect(s2.picks!.filter((p) => p.state === 'missed')).toHaveLength(2)
    expect(s2.picks!.filter((p) => !p.disabled)).toHaveLength(2)
  })

  it('点不在选项里的考点被拒绝（脏输入不改状态）', () => {
    const { engine } = entered(SOLO_CROSS_BANK)
    crossStage2(engine)
    const vm = engine.pickPoint('不存在的考点')
    expect(vm.ok).toBe(false)
    expect(vm.practice!.question!.steps[1].picks!.every((p) => p.state === 'idle' && !p.on)).toBe(true)
  })

  it('泄底专测：作答期只标 错项(missed) 与已选对(on)；未点过的标注考点绝不标出（线索出后也一样）', () => {
    const { engine } = entered(SOLO_CROSS_BANK)
    engine.startPractice()
    // 作答期（尚无任何点选）：选项全 idle、无线索、无答案、无解析
    const pristine = engine.pickPos(T3.pos).practice!.question!
    expect(pristine.steps[1].picks!.every((p) => p.state === 'idle')).toBe(true)
    expect(pristine.steps[1].hint).toBeNull()
    expect(pristine.answer).toBeNull()
    expect(pristine.explain).toBeNull()
    // 错选发生后：只有记过账的错项标 missed；主/副考点仍是 idle（绝不标出）
    const after = engine.pickPoint('单复数（规则）').practice!.question!
    const s2 = after.steps[1]
    expect(s2.picks!.find((p) => p.label === T3.point)!.state).toBe('idle')
    expect(s2.picks!.find((p) => p.label === T3.subPoints![0])!.state).toBe('idle')
    expect(s2.picks!.find((p) => p.label === '单复数（规则）')!.state).toBe('missed')
  })

  it('done 小结与解析点名标注考点（主次并列）；无标注题就是主考点', () => {
    const { engine } = entered(SOLO_CROSS_BANK)
    crossStage2(engine)
    engine.pickPoint(T3.point)
    engine.pickPoint(T3.subPoints![0]!)
    const vm = engine.submitFill(T3.answer)
    const e = vm.practice!.question!.explain!
    expect(e.point).toBe(`${T3.point}、单复数（不规则）`) // 讲解时才点名，主次并列
    expect(e.causeLine).toBe('词性判错 ×0 · 考点判错 ×0 · 形式/拼写错 ×0')

    const plain = entered(SOLO_BANK) // T1 无副考点
    const rec = toStage3(plain.engine)
    const vm2 = plain.engine.submitFill(rec.answer)
    expect(vm2.practice!.question!.explain!.point).toBe(rec.point) // 无标注：就是主考点
  })

  it('归因口径不动：错题本分组 / 学情报告薄弱考点与错因分布 / 待重做仍按主考点（专测）', () => {
    const { engine } = entered(SOLO_CROSS_BANK)
    crossStage2(engine)
    engine.pickPoint('单复数（规则）') // 考点判错 ×1（错选即记账）
    engine.pickPoint(T3.point)
    engine.pickPoint(T3.subPoints![0]!) // 集齐通过
    engine.submitFill('zzz') // 形式错 ×1
    engine.revealAnswer() // flawed 落档
    const vm = engine.startPractice() // 任意命令的返回都携带 wrongbook / report
    // 错题本按主考点分组（副考点不开组）；待重做条目落本题
    expect(vm.wrongbook!.groups.map((g) => g.point)).toEqual([T3.point])
    expect(vm.wrongbook!.queue.map((r) => r.qid)).toEqual([T3.id])
    // 学情报告薄弱考点按主考点出行；错因分布「考点判错」按记账次数计数
    expect(vm.report!.points.map((p) => p.point)).toEqual([T3.point])
    const cause = vm.report!.causes.find((c) => c.label === '考点判错')!
    expect(cause.count).toBe(1)
  })
})

describe('「标成分」开关（toggleMark · 主动求助，只标成分）', () => {
  it('无进行中的题目（未开组）时拒绝', () => {
    const { engine } = entered()
    expect(engine.toggleMark().ok).toBe(false)
  })

  it('开题默认关闭；开启后开关态与按钮文案切换、题面携带成分数组，并提示已标出', () => {
    const { engine } = entered(SOLO_BANK)
    const q0 = engine.startPractice().practice!.question!
    expect(q0.marked).toBe(false)
    expect(q0.markLabel).toBe('标成分')

    const vm = engine.toggleMark()
    expect(vm.ok).toBe(true)
    expect(vm.notice).toBe('已标出句子成分')
    const q = vm.practice!.question!
    expect(q.marked).toBe(true)
    expect(q.markLabel).toBe('收起成分')
    // 着色数据源：成分数组与题库一致（透传，壳零派生计算）
    expect(q.parts).toEqual(T1.parts)
  })

  it('再点关闭：开关态与文案回到初始；不动作答步与拦截计数', () => {
    const { engine } = entered(SOLO_BANK)
    engine.startPractice()
    engine.toggleMark()
    const vm = engine.toggleMark()
    expect(vm.ok).toBe(true)
    expect(vm.notice).toBeNull()
    const q = vm.practice!.question!
    expect(q.marked).toBe(false)
    expect(q.markLabel).toBe('标成分')
    expect(q.stage).toBe(1)
    expect(q.intercepts).toBe(0)
  })

  it('标注不泄底：开启标成分的作答期，答案与解析仍缺席（空格留洞由壳出图）', () => {
    const { engine } = entered(SOLO_BANK)
    engine.startPractice()
    const vm = engine.toggleMark()
    const q = vm.practice!.question!
    expect(q.answer).toBeNull()
    expect(q.explain).toBeNull()
  })

  it('resolved 后仍可切换（讲解形态的着色句由壳按 vm.answer 出图）', () => {
    const { engine } = entered(SOLO_BANK)
    const rec = toStage3(engine)
    engine.submitFill(rec.answer)
    const vm = engine.toggleMark()
    expect(vm.ok).toBe(true)
    expect(vm.practice!.question!.marked).toBe(true)
  })
})

describe('词性拦截卡完整形态（06 票：着色图 + 判定依据；记档在先）', () => {
  it('错选的同一条命令里：拦截计数已 +1、拦截视图带判定依据与最近错选、题面携带着色所需数据', () => {
    const { engine } = entered(SOLO_BANK)
    engine.startPractice()
    const wrong = wrongPosOf(T1)

    const vm = engine.pickPos(wrong)
    const q = vm.practice!.question!
    // 记档在先：出拦截卡的这条命令里计数照增（乱选骗提示占不到便宜）
    expect(q.intercepts).toBe(1)
    expect(q.steps[0].intercept).toEqual({ wrongPick: wrong, why: T1.icptWhy })
    // 拦截卡自动成分着色的数据源：成分数组与所给词（空格留洞，不含答案）
    expect(q.parts).toEqual(T1.parts)
    expect(q.given).toBe(T1.given)
    expect(q.answer).toBeNull()
  })

  it('连续乱选：每次错选拦截计数照增、拦截视图点名最近一次错选', () => {
    const { engine } = entered(SOLO_BANK)
    engine.startPractice()
    const wrongs = (['名词', '动词', '形容词', '副词', '代词', '数词'] as const).filter((p) => p !== T1.pos)
    engine.pickPos(wrongs[0])
    const vm = engine.pickPos(wrongs[1])
    const q = vm.practice!.question!
    expect(q.intercepts).toBe(2)
    expect(q.steps[0].intercept!.wrongPick).toBe(wrongs[1])
    expect(q.steps[0].intercept!.why).toBe(T1.icptWhy) // 判定依据不随错选变化（逐题书写，非逐错选）
  })
})

describe('状态机守卫（非法命令不改状态）', () => {
  it('不在对应步骤的作答命令被拒绝：第 1 步时点选/确定考点、提交填空，第 2 步时判词性', () => {
    const { engine } = entered()
    const rec = currentRecord(engine.startPractice())
    expect(engine.pickPoint(rec.point).ok).toBe(false)
    expect(engine.submitFill('x').ok).toBe(false)
    engine.pickPos(rec.pos)
    expect(engine.pickPos(rec.pos).ok).toBe(false)
  })

  it('未答完时的推进/揭示/展开被拒绝：revealAnswer 需先有判错、nextQuestion 需先 resolved', () => {
    const { engine } = entered()
    const rec = currentRecord(engine.startPractice())
    expect(engine.nextQuestion().ok).toBe(false)
    expect(engine.revealAnswer().ok).toBe(false)
    engine.pickPos(rec.pos)
    expect(engine.revealAnswer().ok).toBe(false) // 第 3 步还没到
    expect(engine.toggleStepDetail(2).ok).toBe(false) // 未完成步骤不可展开重看
  })

  it('无会话时任何练习命令都被拒绝', () => {
    const { engine } = entered()
    expect(engine.pickPos('名词').ok).toBe(false)
    expect(engine.submitFill('x').ok).toBe(false)
    expect(engine.nextQuestion().ok).toBe(false)
  })
})

describe('第 3 步 · 填形式与判分（与考试同口径）', () => {
  it('空提交被拒绝且不记任何错因', () => {
    const { engine } = entered(SOLO_BANK)
    toStage3(engine)
    const vm = engine.submitFill('   ')
    expect(vm.ok).toBe(false)
    const q = vm.practice!.question!
    expect(q.steps[2].fillWrong).toBeNull()
    expect(q.intercepts).toBe(0)
  })

  it('规范化等价判对：忽略大小写、首尾空格、内部连续空格 → 首填即对 = 一次过关', () => {
    const { engine } = entered(SOLO_BANK)
    const rec = toStage3(engine)
    const vm = engine.submitFill('  More   CAREFULLY  ')
    expect(vm.ok).toBe(true)
    const q = vm.practice!.question!
    expect(q.resolved).toBe(true)
    expect(q.explain).toEqual({
      outcome: 'clean',
      banner: '一次过关 · 全链路正确，无拦截',
      point: rec.point,
      modeTag: '线索档 · 关键词线索',
      clues: rec.clues,
      diagramWhy: null,
      cheatRefs: rec.cheatRefs,
      causeLine: '词性判错 ×0 · 考点判错 ×0 · 形式/拼写错 ×0',
    })
    expect(q.steps[2].summary).toEqual({ ok: true, text: '形式：more carefully' })
    expect(q.answer).toBe('more carefully') // 解析后才给出答案
    expect(q.nextLabel).toBe('本组小结') // 单题组：答完即组末
    // resolved 后不再受理作答命令
    expect(engine.submitFill('more carefully').ok).toBe(false)
  })

  it('判错查 wrong 映射归因：规范化后命中「形式错」点名具体规则，停在第 3 步可再试', () => {
    const { engine } = entered(SOLO_BANK)
    toStage3(engine)
    const vm = engine.submitFill('Much   CAREFULLY') // 规范化 → much carefully，命中映射
    expect(vm.ok).toBe(true)
    const q = vm.practice!.question!
    expect(q.resolved).toBe(false)
    expect(q.stage).toBe(3)
    const s3 = q.steps[2]
    expect(s3.state).toBe('active')
    expect(s3.lastFill).toBe('Much   CAREFULLY')
    expect(s3.fillWrong).toEqual({ attempt: 'Much   CAREFULLY', type: '形式错', rule: 'RULE-FORM' })
  })

  it('查不到映射默认「形式错」并给通用规则提示（点名考点）', () => {
    const { engine } = entered(SOLO_BANK)
    const rec = toStage3(engine)
    const vm = engine.submitFill('zzz')
    const s3 = vm.practice!.question!.steps[2]
    expect(s3.fillWrong!.type).toBe('形式错')
    expect(s3.fillWrong!.rule).toContain(rec.point)
  })

  it('其余任何差异判错：改一个字母不行，换正确答案的词序也不行', () => {
    const { engine } = entered(SOLO_BANK)
    toStage3(engine)
    for (const bad of ['more carefullyy', 'carefully more']) {
      const vm = engine.submitFill(bad)
      expect(vm.ok).toBe(true)
      const q = vm.practice!.question!
      expect(q.resolved).toBe(false)
      expect(q.steps[2].fillWrong).not.toBeNull()
    }
  })
})

describe('揭示与记档（错题本 / 待重做 / 错因四类按档案持久化）', () => {
  const RECORDS_KEY = 'wt.p1.records'

  /** 直读持久化的学习记录文档（副作用断言） */
  function readRecords(storage: MemoryStorage) {
    const doc = JSON.parse(storage.get(RECORDS_KEY)!) as {
      schemaVersion: number
      data: {
        causes: Record<string, number>
        wrongbook: Array<{ qid: string; times: number; causes: string[]; lastWrong: string }>
        redo: Array<{ qid: string }>
        daily: Record<string, { done: number; clean: number }>
      }
    }
    expect(doc.schemaVersion).toBe(1)
    return doc.data
  }

  it('一次过关只记今日计数（错因计数/错题本/待重做都不动）', () => {
    const { engine, storage } = entered(SOLO_BANK)
    toStage3(engine)
    engine.submitFill('more carefully')
    const data = readRecords(storage)
    expect(data.causes).toEqual({ 词性判错: 0, 考点判错: 0, 形式错: 0, 拼写错: 0 })
    expect(data.wrongbook).toEqual([])
    expect(data.redo).toEqual([])
    // 13 票起今日摘要需要数据源：一次过关唯一落档的是当日计数（键 = 本地日历日，断言值不断言键）
    expect(Object.values(data.daily)).toEqual([{ done: 1, clean: 1 }])
  })

  it('中途错最终对（flawed）：解析点名「最终填对」，错因计数/错题本/待重做一次原子落档', () => {
    const { engine, storage } = entered(SOLO_BANK)
    toStage3(engine)
    engine.submitFill('zzz')
    const vm = engine.submitFill('more carefully')
    const q = vm.practice!.question!
    expect(q.explain!.outcome).toBe('flawed')
    expect(q.explain!.banner).toContain('最终填对')
    expect(q.explain!.causeLine).toBe('词性判错 ×0 · 考点判错 ×0 · 形式/拼写错 ×1')
    expect(q.steps[2].summary!.ok).toBe(false)
    expect(q.steps[2].summary!.text).toBe('填了zzz → 正确：more carefully')

    const data = readRecords(storage)
    expect(data.causes).toEqual({ 词性判错: 0, 考点判错: 0, 形式错: 1, 拼写错: 0 })
    expect(data.wrongbook).toEqual([{ qid: 't1', times: 1, lastAt: T0, causes: ['形式错'], lastWrong: 'zzz' }])
    expect(data.redo).toEqual([{ qid: 't1', queuedAt: T0 }])
  })

  it('揭示路径（failed）：记为错并落档；无判错提交时不可揭示', () => {
    const { engine, storage } = entered(SOLO_BANK)
    toStage3(engine)
    expect(engine.revealAnswer().ok).toBe(false) // 没判过错，不给「看解析」出口
    engine.submitFill('zzz')
    const vm = engine.revealAnswer()
    expect(vm.ok).toBe(true)
    const q = vm.practice!.question!
    expect(q.resolved).toBe(true)
    expect(q.explain!.outcome).toBe('failed')
    expect(q.explain!.banner).toContain('本题记错')
    expect(q.steps[2].summary!.text).toBe('填了zzz、（看解析） → 正确：more carefully')
    const data = readRecords(storage)
    expect(data.wrongbook).toHaveLength(1)
    expect(data.redo).toHaveLength(1)
  })

  it('一题内四类错因按次累计：词性判错×2、考点判错×1、形式错×1、拼写错×1', () => {
    const { engine, storage } = entered(SOLO_BANK)
    const rec = currentRecord(engine.startPractice(), SOLO_BANK)
    const wrong = (['名词', '动词', '形容词', '副词', '代词', '数词'] as const).filter((p) => p !== rec.pos)
    engine.pickPos(wrong[0])
    engine.pickPos(wrong[1])
    engine.pickPos(rec.pos)
    engine.pickPoint(rec.pointOptions.find((o) => o !== rec.point)!) // 错选：记 考点判错 ×1
    engine.pickPoint(rec.point) // 再选对的：单考点题自动通过
    engine.pickPoint(rec.point) // 改选重交通过
    engine.submitFill('much carefully') // 形式错（映射）
    engine.submitFill('more carefulli') // 拼写错（映射）
    const vm = engine.revealAnswer()
    expect(vm.practice!.question!.explain!.causeLine).toBe('词性判错 ×2 · 考点判错 ×1 · 形式/拼写错 ×2')

    const data = readRecords(storage)
    expect(data.causes).toEqual({ 词性判错: 2, 考点判错: 1, 形式错: 1, 拼写错: 1 })
    expect(data.wrongbook[0]!.causes).toEqual(['词性判错', '考点判错', '形式错', '拼写错'])
  })

  it('刷新后仍在：新引擎同 storage 继续练习，计数累计、错题 times 递增、队列不重复入队', () => {
    const { engine, storage } = entered(SOLO_BANK)
    toStage3(engine)
    engine.submitFill('zzz')
    engine.submitFill('more carefully') // flawed 落档

    // 模拟刷新：新引擎实例读同一 storage，重新进入档案再练一题（同题库；旧种子掩盖过库不匹配）
    const engine2 = newEngine(storage, SOLO_BANK)
    engine2.openApp()
    engine2.selectProfile('p1')
    const rec = currentRecord(engine2.startPractice(), SOLO_BANK)
    engine2.pickPos(rec.pos)
    engine2.pickPoint(rec.point)
    engine2.submitFill('zzz')
    engine2.revealAnswer()

    const data = readRecords(storage)
    expect(data.causes.形式错).toBe(2) // 跨会话累计
    expect(data.wrongbook[0]!.times).toBe(2)
    expect(data.redo).toHaveLength(1) // 同题不重复入队
  })

  it('档案隔离：p1 的错题记录不出现在 p2 的命名空间', () => {
    const { engine, storage } = entered(SOLO_BANK)
    toStage3(engine)
    engine.submitFill('zzz')
    engine.revealAnswer()
    expect(storage.get('wt.p2.records')).toBeNull()
  })
})

describe('展开重看与组推进（组末小结 / 再来一组）', () => {
  it('已完成步骤可展开重看：toggle 只切换该步', () => {
    const { engine } = entered(SOLO_BANK)
    toStage2(engine)
    const vm1 = engine.toggleStepDetail(1)
    expect(vm1.ok).toBe(true)
    expect(vm1.practice!.question!.steps[0].expanded).toBe(true)
    const vm2 = engine.toggleStepDetail(1)
    expect(vm2.practice!.question!.steps[0].expanded).toBe(false)
  })

  it('nextQuestion 推进：新题作答轨迹清零、进度 2/2、上一题小结不再出现', () => {
    const { engine } = entered()
    const rec1 = currentRecord(engine.startPractice())
    engine.pickPos(rec1.pos)
    engine.pickPoint(rec1.point)
    engine.submitFill(rec1.answer)
    const vm = engine.nextQuestion()
    expect(vm.ok).toBe(true)
    const q = vm.practice!.question!
    expect(q.no).toBe(2)
    expect(q.total).toBe(2)
    expect(q.stage).toBe(1)
    expect(q.intercepts).toBe(0)
    expect(q.steps[0].state).toBe('active')
    expect(q.steps[0].summary).toBeNull()
  })

  it('最后一题答完进组末小结：一次过关/记错计数正确；再来一组重开新组', () => {
    const { engine } = entered()
    // 第 1 题：一次过关
    const rec1 = currentRecord(engine.startPractice())
    engine.pickPos(rec1.pos)
    engine.pickPoint(rec1.point)
    expect(engine.submitFill(rec1.answer).practice!.question!.nextLabel).toBe('下一题')
    engine.nextQuestion()
    // 第 2 题（末题）：中途错最终对 → 记错；末题的推进按钮是「本组小结」
    const rec2 = TEST_BANK.questions.find((b) => b.id !== rec1.id)!
    engine.pickPos(rec2.pos)
    engine.pickPoint(rec2.point)
    engine.submitFill('zzz')
    expect(engine.submitFill(rec2.answer).practice!.question!.nextLabel).toBe('本组小结')

    const vm = engine.nextQuestion()
    expect(vm.practice!.question).toBeNull()
    expect(vm.practice!.summary).toMatchObject({ total: 2, clean: 1, flawed: 1, line: '共 2 题：一次过关 1 题、记错 1 题' })
    expect(vm.practice!.summary!.title).toBe('这一组练完了') // 07 票：小结标题/附注入 vm（临时范围组会点名）
    expect('note' in vm.practice!.summary!).toBe(false) // 常驻说明纪律：组末规则复述退场（clean-ui-improve 02 票）
    expect(vm.practice!.progressLabel).toBeNull()

    // 再来一组：重开新组回到第 1 题
    const again = engine.startPractice()
    expect(again.ok).toBe(true)
    expect(again.practice!.question!.no).toBe(1)
    expect(again.practice!.question!.intercepts).toBe(0)
  })
})

describe('抽题不变量与作废', () => {
  /** n 道互异题的变式题库（同考点同词性，pre 互异） */
  function variantBank(n: number): Bank {
    return {
      questions: Array.from({ length: n }, (_, i) => ({ ...T1, id: `v${i + 1}`, pre: `S${i + 1} ` })),
      cheat: [],
      scope: [{ g: '形容词', leaves: ['比较级'] }],
    }
  }

  /** 走完一整组（每题走揭示路径最快），返回按作答顺序的题目 id */
  function driveGroup(storage: MemoryStorage, bank: Bank, seed: number): string[] {
    const engine = createEngine({ storage, clock: fixedClock(T0), rng: seededRng(seed), bank })
    engine.openApp()
    engine.createProfile({ name: '小林', av: 0 })
    engine.selectProfile('p1')
    const ids: string[] = []
    let vm = engine.startPractice()
    // 上界保险：组题数不会超过题库规模（推进命令若失守，宁可断言失败也不许死循环）
    for (let guard = 0; guard <= bank.questions.length + 1 && vm.practice?.question; guard++) {
      const rec = bank.questions.find((b) => b.pre === vm.practice!.question!.pre)!
      ids.push(rec.id)
      engine.pickPos(rec.pos)
      engine.pickPoint(rec.point)
      engine.submitFill('zzz')
      vm = engine.revealAnswer()
      vm = engine.nextQuestion()
    }
    return ids
  }

  it('多种子下：组题数 = min(默认题数, 题库规模)，组内同题不重复', () => {
    const bank = variantBank(12)
    for (const seed of [1, 7, 42, 2026, 99991]) {
      const ids = driveGroup(memoryStorage(), bank, seed)
      expect(ids).toHaveLength(10) // 默认一组 10 题，题库 12 道 → 取 10
      expect(new Set(ids).size).toBe(10)
    }
  })

  it('题库不足一组时整组更短且全覆盖', () => {
    const bank = variantBank(3)
    const ids = driveGroup(memoryStorage(), bank, 5)
    expect(ids).toHaveLength(3)
    expect(new Set(ids).size).toBe(3)
  })

  it('重新进入档案（含重进同一档案）作废进行中的练习会话', () => {
    const { engine } = entered(SOLO_BANK)
    const rec = currentRecord(engine.startPractice(), SOLO_BANK)
    engine.pickPos(rec.pos)
    const vm = engine.selectProfile('p1')
    expect(vm.practice).toBeNull()
    expect(engine.pickPos(rec.pos).ok).toBe(false) // 会话已弃，作答命令一律拒绝
  })
})

describe('解析组装（06 票：考点讲解时才点名 + 图解/线索分档 + 相关速查内嵌）', () => {
  it('resolved 前：解析缺席、速查浮层提示仍是全表口径（任何界面查不到本题考点）', () => {
    const { engine } = entered(SOLO_BANK)
    const vm = engine.startPractice()
    expect(vm.practice!.question!.explain).toBeNull()
    expect(vm.practice!.question!.steps.every((s) => !JSON.stringify(s).includes(T1.point))).toBe(true)
    expect(vm.cheatNote).toContain('全表')
  })

  it('线索档（简单题）：解析无图解、档位标签为关键词线索，线索清单/相关速查引用/错因记录行齐备', () => {
    const { engine } = entered(SOLO_BANK)
    const rec = toStage3(engine)
    const vm = engine.submitFill(rec.answer)
    const e = vm.practice!.question!.explain!
    expect(e.diagramWhy).toBeNull()
    expect(e.modeTag).toBe('线索档 · 关键词线索')
    expect(e.clues).toEqual(rec.clues)
    expect(e.cheatRefs).toEqual(rec.cheatRefs) // 相关条目引用随解析给出（答完即解锁）
    expect(e.causeLine).toBe('词性判错 ×0 · 考点判错 ×0 · 形式/拼写错 ×0')
  })

  it('图解档（难题）：解析带判定依据（diagram.why）与「图解档 · 成分分析」标签（着色句由壳按 parts 渲染）', () => {
    const { engine } = entered(SOLO_HARD_BANK)
    const rec = currentRecord(engine.startPractice(), SOLO_HARD_BANK)
    engine.pickPos(rec.pos)
    engine.pickPoint(rec.point)
    const vm = engine.submitFill(rec.answer)
    const e = vm.practice!.question!.explain!
    expect(e.modeTag).toBe('图解档 · 成分分析')
    expect(e.diagramWhy).toBe(T2.diagram!.why)
    expect(e.point).toBe(T2.point) // 讲解时才点名考点
  })
})

describe('速查表浮层提示（05 票：答题期间只有全表；clean-ui-improve 04 票压一句）', () => {
  it('非作答态：提示为通用说明（按词性分组）', () => {
    const { engine } = entered()
    const vm = engine.selectProfile('p1')
    expect(vm.cheatNote).toBe('按词性分组')
    expect(vm.cheatNote).not.toContain('答题期间')
  })

  it('作答期：提示说明只有全表、无「本题相关」高亮', () => {
    const { engine } = entered(SOLO_BANK)
    engine.startPractice()
    const vm = engine.pickPos(wrongPosOf(T1)) // 停在第 1 步，仍在作答
    expect(vm.cheatNote).toBe('作答期间只显示全表')
  })

  it('题目 resolved 后回落为通用提示；下一题开题又回到作答期提示', () => {
    const { engine } = entered(SOLO_BANK)
    const rec = toStage3(engine)
    engine.submitFill(rec.answer)
    const resolved = engine.toggleStepDetail(1)
    expect(resolved.cheatNote).not.toContain('作答期间')
    engine.nextQuestion() // 单题库 → 组末小结，无进行中题目
    const summary = engine.startPractice() // 再开一组，回到作答期
    expect(summary.cheatNote).toContain('作答期间')
  })
})

describe('第 3 步 · 点选构造拼装区（04 票）', () => {
  /** 名词题走到第 3 步（当前题恒为 T2：student → students，名词块集合） */
  function nounStage3(engine: Engine) {
    const rec = currentRecord(engine.startPractice(), SOLO_HARD_BANK)
    engine.pickPos(rec.pos)
    engine.pickPoint(rec.point)
    return rec
  }

  it('拼装区按所给词词性出块：原形块居首 + 与 TILE_SETS 单源一致的固定全量（不裁剪不排序）', () => {
    const { engine } = entered(SOLO_BANK) // T1 副词
    toStage3(engine)
    const s3 = engine.toggleMark().practice!.question!.steps[2] // 任意命令的 vm 都带拼装区
    expect(s3.build).not.toBeNull()
    expect(s3.build!.built).toBe('')
    expect(s3.build!.canBackspace).toBe(false)
    expect(s3.build!.tiles[0]).toEqual({ kind: 'word', text: 'carefully', disabled: false })
    // 单源：vm 块与数据模块 TILE_SETS 逐块一致（壳只消费不复制）
    expect(s3.build!.tiles.slice(1).map(({ kind, text }) => ({ kind, text }))).toEqual(
      TILE_SETS['副词'].map(({ kind, text }) => ({ kind, text })),
    )
    // 其余步骤与已完成的第 3 步重看都不带拼装区
    expect(engine.toggleMark().practice!.question!.steps[0].build ?? null).toBeNull()
    expect(engine.toggleMark().practice!.question!.steps[1].build ?? null).toBeNull()

    const { engine: e2 } = entered(SOLO_HARD_BANK) // T2 名词
    nounStage3(e2)
    const tiles = e2.toggleMark().practice!.question!.steps[2].build!.tiles
    expect(tiles.slice(1).map(({ kind, text }) => ({ kind, text }))).toEqual(
      TILE_SETS['名词'].map(({ kind, text }) => ({ kind, text })),
    )
  })

  it('点块线性追加、多词块自动带空格：more + carefully 折算出「more carefully」', () => {
    const { engine } = entered(SOLO_BANK)
    toStage3(engine)
    const more = engine.toggleMark().practice!.question!.steps[2].build!.tiles.findIndex((t) => t.text === 'more')
    const root = 0
    let vm = engine.tapBuildTile(more)
    expect(vm.ok).toBe(true)
    let s3 = vm.practice!.question!.steps[2]
    expect(s3.build!.built).toBe('more')
    expect(s3.build!.canBackspace).toBe(true)
    expect(s3.lastFill).toBe('more') // 拼装同步输入草稿（单源恢复值）

    vm = engine.tapBuildTile(root)
    s3 = vm.practice!.question!.steps[2]
    expect(s3.build!.built).toBe('more carefully') // 功能词块点击自动带空格
    expect(s3.lastFill).toBe('more carefully')
  })

  it('词缀块走正字法合并：carefully + -er 折算「carefullier」（变 y 为 i），不可接的块在 vm 标禁用', () => {
    const { engine } = entered(SOLO_BANK)
    toStage3(engine)
    engine.tapBuildTile(0) // 原形块先挂上词干（空串上后缀无处可挂）
    const er = engine.toggleMark().practice!.question!.steps[2].build!.tiles.findIndex((t) => t.text === '-er')
    const vm = engine.tapBuildTile(er)
    expect(vm.practice!.question!.steps[2].build!.built).toBe('carefullier')

    // 名词题：非 y 结尾词干上「-ies」（去尾变 y）接不上 → vm 禁用；点它被引擎拒绝
    const { engine: e2 } = entered(SOLO_HARD_BANK)
    nounStage3(e2)
    let s3 = e2.toggleMark().practice!.question!.steps[2]
    const ies = s3.build!.tiles.findIndex((t) => t.text === '-ies')
    expect(s3.build!.tiles[ies]!.disabled).toBe(true)
    expect(e2.tapBuildTile(ies).ok).toBe(false)

    // 名词原形 + -s 直加：students
    const s = s3.build!.tiles.findIndex((t) => t.text === '-s')
    const vm2 = e2.tapBuildTile(0) // 原形块：当帧折算出原形
    expect(vm2.practice!.question!.steps[2].build!.built).toBe('student')
    e2.tapBuildTile(s)
    expect(e2.toggleMark().practice!.question!.steps[2].build!.built).toBe('students')
  })

  it('⌫ 退格删末块、清空重拼；清到零块时输入草稿一并清空', () => {
    const { engine } = entered(SOLO_BANK)
    toStage3(engine)
    const more = engine.toggleMark().practice!.question!.steps[2].build!.tiles.findIndex((t) => t.text === 'more')
    engine.tapBuildTile(more)
    engine.tapBuildTile(0)
    let vm = engine.backspaceBuild()
    expect(vm.ok).toBe(true)
    expect(vm.practice!.question!.steps[2].build!.built).toBe('more')
    expect(vm.practice!.question!.steps[2].lastFill).toBe('more')

    vm = engine.backspaceBuild()
    expect(vm.practice!.question!.steps[2].build!.built).toBe('')
    expect(vm.practice!.question!.steps[2].lastFill).toBeNull() // 草稿随清零而清（空串渲染为 null，输入框随之清空）
    expect(vm.practice!.question!.steps[2].build!.canBackspace).toBe(false)
    expect(engine.backspaceBuild().ok).toBe(false) // 无块可退

    engine.tapBuildTile(more)
    const cleared = engine.clearDraft()
    expect(cleared.practice!.question!.steps[2].build!.built).toBe('')
    expect(cleared.practice!.question!.steps[2].lastFill).toBeNull() // 草稿一并清空
    expect(engine.clearDraft().ok).toBe(false) // 无块可清
  })

  it('守卫：不在第 3 步 / 越界下标 / 未拼时接词缀块，一律拒绝且状态不变', () => {
    const { engine } = entered(SOLO_BANK)
    engine.startPractice()
    expect(engine.tapBuildTile(0).ok).toBe(false) // 第 1 步
    expect(engine.backspaceBuild().ok).toBe(false)
    expect(engine.clearDraft().ok).toBe(false)
    const rec = toStage3(engine)
    expect(engine.tapBuildTile(99).ok).toBe(false)
    const suffix = engine.toggleMark().practice!.question!.steps[2].build!.tiles.findIndex((t) => t.kind === 'suffix')
    expect(engine.tapBuildTile(suffix).ok).toBe(false) // 空串上接后缀：无处可挂
    expect(engine.submitFill(rec.answer).practice!.question!.resolved).toBe(true)
    expect(engine.tapBuildTile(0).ok).toBe(false) // resolved 后不再受理
  })

  it('拼出正确答案提交通过：more + carefully 走同一条 submitFill，一次过关', () => {
    const { engine } = entered(SOLO_BANK)
    toStage3(engine)
    const more = engine.toggleMark().practice!.question!.steps[2].build!.tiles.findIndex((t) => t.text === 'more')
    engine.tapBuildTile(more)
    engine.tapBuildTile(0)
    const built = engine.toggleMark().practice!.question!.steps[2].build!.built
    const vm = engine.submitFill(built)
    const q = vm.practice!.question!
    expect(q.resolved).toBe(true)
    expect(q.explain!.outcome).toBe('clean') // 与打字提交同口径：无拦截无判错
    expect(q.intercepts).toBe(0)
  })

  it('拼错的串可见归因：carefullier 判「形式错」停在第 3 步可重拼（判分规则零改动）', () => {
    const { engine } = entered(SOLO_BANK)
    toStage3(engine)
    engine.tapBuildTile(0)
    const er = engine.toggleMark().practice!.question!.steps[2].build!.tiles.findIndex((t) => t.text === '-er')
    engine.tapBuildTile(er)
    const built = engine.toggleMark().practice!.question!.steps[2].build!.built
    const vm = engine.submitFill(built)
    const q = vm.practice!.question!
    expect(q.resolved).toBe(false)
    const s3 = q.steps[2]
    expect(s3.fillWrong!.attempt).toBe('carefullier')
    expect(s3.fillWrong!.type).toBe('形式错') // 查不到映射的默认归因——与打字同一条 gradeFill
    expect(s3.build).not.toBeNull() // 判错后拼装区仍在，可改拼重交
  })

  it('resolved 后第 3 步重看不带拼装区（讲解形态只有填空对照与错因）', () => {
    const { engine } = entered(SOLO_BANK)
    const rec = toStage3(engine)
    engine.submitFill(rec.answer)
    expect(engine.toggleMark().practice!.question!.steps[2].build ?? null).toBeNull()
  })

  it('动词三块拼装：are + 原形 + -ing = are playing（功能词前导、词缀合并末词），提交一次过关', () => {
    const { engine } = entered(SOLO_VERB_BANK)
    engine.startPractice()
    engine.pickPos(T4.pos)
    engine.pickPoint(T4.point)
    const tileOf = (text: string) =>
      engine.toggleMark().practice!.question!.steps[2].build!.tiles.findIndex((t) => t.text === text)
    engine.tapBuildTile(tileOf('are'))
    engine.tapBuildTile(tileOf('play')) // 原形块（居首）
    engine.tapBuildTile(tileOf('-ing')) // 词缀块合并进末词 play → playing
    const built = engine.toggleMark().practice!.question!.steps[2].build!.built
    expect(built).toBe('are playing')
    const vm = engine.submitFill(built)
    expect(vm.practice!.question!.resolved).toBe(true)
    expect(vm.practice!.question!.explain!.outcome).toBe('clean')
  })
})

describe('第 3 步 · 软键盘与三式互斥切换器（soft-keyboard 02 票）', () => {
  it('进题第 3 步停在档案默认（出厂软键盘）：vm 出三档档位、中文标签与现值态', () => {
    const { engine } = entered(SOLO_BANK)
    toStage3(engine)
    const q = engine.toggleMark().practice!.question!
    expect(q.fillMode).toBe('soft')
    expect(q.fillModes.map((f) => [f.mode, f.label, f.on])).toEqual([
      ['soft', '软键盘', true],
      ['build', '点选构造', false],
      ['type', '打字', false],
    ])

    // 档案默认是别的档时进题停在那一档（设置页与切换器同一字段）
    const { engine: e2 } = entered(SOLO_BANK)
    e2.updateSettings({ fillMode: 'build' })
    toStage3(e2)
    expect(e2.toggleMark().practice!.question!.fillMode).toBe('build')
  })

  it('切换器写回档案设置（与设置页同一字段）：当帧即换、落盘持久、重进档案保持；越档拒绝', () => {
    const { engine, storage } = entered(SOLO_BANK)
    toStage3(engine) // 作答中切换
    const vm = engine.setFillMode('type')
    expect(vm.ok).toBe(true)
    expect(vm.practice!.question!.fillMode).toBe('type') // 当帧换面板
    expect(vm.settings!.fillModes.filter((f) => f.on).map((f) => f.mode)).toEqual(['type'])
    expect(storage.get('wt.p1.settings')).toContain('"fillMode":"type"')

    // 重进档案（刷新模拟）：停在最后用的方式
    const engine2 = newEngine(storage, SOLO_BANK)
    engine2.openApp()
    engine2.selectProfile('p1')
    expect(engine2.selectProfile('p1').settings!.fillModes.filter((f) => f.on).map((f) => f.mode)).toEqual(['type'])

    // 越档整单拒绝（与设置页同一条 applyPatch）：状态不变
    const dirtyMode = 'keyboard' as unknown as Parameters<Engine['setFillMode']>[0]
    const refused = engine.setFillMode(dirtyMode)
    expect(refused.ok).toBe(false)
    expect(refused.notice).toContain('输入方式')
    expect(refused.practice!.question!.fillMode).toBe('type')
  })

  it('键面全量固定（防泄底）：26 个小写字母不重不漏 + 撇号 + 空格，与题无关的静态常量', () => {
    const flat = SOFT_KEY_ROWS.flat()
    const letters = flat.filter((c) => /[a-z]/.test(c))
    expect(letters).toHaveLength(26)
    expect(new Set(letters).size).toBe(26)
    expect(flat.filter((c) => !/[a-z]/.test(c))).toEqual(["'", ' '])
    // 四行 QWERTY 排布（fill-edit-ux 04 票）：三行纯字母（第三行 'zxcvbnm'）+ 第四行功能行
    // （撇号 / 空格）；⌫ 是动作不是字符，由壳渲染在功能行尾，不入本常量（壳照抄渲染，不重排不裁剪）
    expect(SOFT_KEY_ROWS.map((row) => row.join(''))).toEqual(['qwertyuiop', 'asdfghjkl', 'zxcvbnm', "' "])
  })

  it('软键盘逐键点出 children\'s（撇号入草稿）：判对过关、一次过关', () => {
    const { engine } = entered(SOLO_CROSS_BANK)
    const rec = currentRecord(engine.startPractice(), SOLO_CROSS_BANK)
    engine.pickPos(rec.pos)
    engine.pickPoint(rec.point)
    engine.pickPoint(rec.subPoints![0]!) // 严格必选：双考点集齐才进第 3 步
    for (const ch of [..."children's"]) expect(engine.softKey(ch).ok).toBe(true)
    const q = engine.toggleMark().practice!.question!
    expect(q.steps[2].lastFill).toBe("children's")
    const vm = engine.submitFill(q.steps[2].lastFill!)
    expect(vm.practice!.question!.resolved).toBe(true)
    expect(vm.practice!.question!.explain!.outcome).toBe('clean')
  })

  it('软键盘逐键点出 are playing（空格入草稿）：多词答案判对过关', () => {
    const { engine } = entered(SOLO_VERB_BANK)
    engine.startPractice()
    engine.pickPos(T4.pos)
    engine.pickPoint(T4.point)
    for (const ch of [...'are playing']) engine.softKey(ch)
    const q = engine.toggleMark().practice!.question!
    expect(q.steps[2].lastFill).toBe('are playing')
    const vm = engine.submitFill(q.steps[2].lastFill!)
    expect(vm.practice!.question!.resolved).toBe(true)
    expect(vm.practice!.question!.explain!.outcome).toBe('clean')
  })

  it('软键盘编辑使拼装块序列失效（built 清空）；点块经 setBuild 重新接管草稿', () => {
    const { engine } = entered(SOLO_BANK)
    toStage3(engine)
    const more = engine.toggleMark().practice!.question!.steps[2].build!.tiles.findIndex((t) => t.text === 'more')
    engine.tapBuildTile(more) // 拼装接管：built='more'、lastFill='more'
    engine.softKey('z') // 软键盘一编辑：块序列失效
    const q = engine.toggleMark().practice!.question!
    expect(q.steps[2].lastFill).toBe('morez') // 草稿接在原串末尾
    expect(q.steps[2].build!.built).toBe('')
    expect(q.steps[2].build!.canBackspace).toBe(false)

    const vm = engine.tapBuildTile(0) // 点块重新接管：setBuild 覆写草稿
    const s3 = vm.practice!.question!.steps[2]
    expect(s3.build!.built).toBe('carefully')
    expect(s3.lastFill).toBe('carefully')
  })

  it('草稿进会话态、跨方式共享：软键盘打一半，切点选构造 / 打字再切回都不丢', () => {
    const { engine } = entered(SOLO_BANK)
    toStage3(engine)
    engine.softKey('c')
    engine.softKey('a')
    expect(engine.setFillMode('build').practice!.question!.steps[2].lastFill).toBe('ca')
    expect(engine.setFillMode('type').practice!.question!.steps[2].lastFill).toBe('ca')
    expect(engine.setFillMode('soft').practice!.question!.steps[2].lastFill).toBe('ca')
  })

  it('判错与打字同口径：映射「形式错 / 拼写错」逐次归因；错串保留可 ⌫ 删改重交', () => {
    const { engine, storage } = entered(SOLO_BANK)
    toStage3(engine)
    for (const ch of [...'much carefully']) engine.softKey(ch)
    let q = engine.submitFill(engine.toggleMark().practice!.question!.steps[2].lastFill!).practice!.question!
    expect(q.steps[2].fillWrong).toMatchObject({ attempt: 'much carefully', type: '形式错' })
    expect(q.steps[2].lastFill).toBe('much carefully') // 错串保留

    // ⌫ 删净重录（可删改）：'more carefulli' → 拼写错
    for (let i = 0; i < 'much carefully'.length; i++) engine.softBackspace()
    expect(engine.toggleMark().practice!.question!.steps[2].lastFill).toBeNull() // 空草稿 vm 渲染为 null（输入框随之清空）
    for (const ch of [...'more carefulli']) engine.softKey(ch)
    q = engine.submitFill(engine.toggleMark().practice!.question!.steps[2].lastFill!).practice!.question!
    expect(q.steps[2].fillWrong).toMatchObject({ attempt: 'more carefulli', type: '拼写错' })

    // 删掉末字符补 y 重交：判对（flawed——中途有错）
    engine.softBackspace()
    engine.softKey('y')
    const vm = engine.submitFill(engine.toggleMark().practice!.question!.steps[2].lastFill!)
    q = vm.practice!.question!
    expect(q.resolved).toBe(true)
    expect(q.explain!.outcome).toBe('flawed')
    // 判错归因保留供展开重看（与打字路径同一 vm 语义）；解析小结算总账
    expect(q.steps[2].fillWrong).toMatchObject({ attempt: 'more carefulli', type: '拼写错' })

    const data = JSON.parse(storage.get('wt.p1.records')!) as {
      data: { causes: Record<string, number> }
    }
    expect(data.data.causes).toEqual({ 词性判错: 0, 考点判错: 0, 形式错: 1, 拼写错: 1 })
  })

  it('按键以输入框现文为基础追加/删除（base 语义）：物理打字与软键盘并用不互吞', () => {
    const { engine } = entered(SOLO_BANK)
    toStage3(engine)
    engine.softKey('c') // 纯按键流：基于会话草稿
    const vm = engine.softKey('a', 'Xy') // base = 物理打字后的输入框现文：覆写过期草稿再追加
    expect(vm.practice!.question!.steps[2].lastFill).toBe('Xya')
    const cut = engine.softBackspace('Xya') // ⌫ 同语义：删现文末字符
    expect(cut.practice!.question!.steps[2].lastFill).toBe('Xy')
    // base 给空串：等价清稿再录入
    expect(engine.softKey('z', '').practice!.question!.steps[2].lastFill).toBe('z')
    expect(engine.softBackspace('').ok).toBe(false) // 现文为空无可删
    // 拼装接管后软键编辑仍使块序列失效（base 不变式）
    const more = engine.toggleMark().practice!.question!.steps[2].build!.tiles.findIndex((t) => t.text === 'more')
    engine.tapBuildTile(more)
    const after = engine.softKey('z', 'more')
    expect(after.practice!.question!.steps[2].lastFill).toBe('morez')
    expect(after.practice!.question!.steps[2].build!.built).toBe('')
    expect(after.practice!.question!.steps[2].build!.canBackspace).toBe(false)
  })

  it('光标写入（fill-edit-ux 02 票）：字符写入光标处——中段插入、首部插入、尾界等价追加', () => {
    const { engine } = entered(SOLO_BANK)
    toStage3(engine)
    const lastFill = () => engine.toggleMark().practice!.question!.steps[2].lastFill
    // 中段插入：'more' 光标在 2，点 z → 'mozre'
    expect(engine.softKey('z', 'more', 2).practice!.question!.steps[2].lastFill).toBe('mozre')
    // 首部插入：光标 0 → 插在最前
    expect(engine.softKey('z', 'more', 0).practice!.question!.steps[2].lastFill).toBe('zmore')
    // 尾界：光标 = 串长，等价旧行为（追加末尾）
    expect(engine.softKey('z', 'more', 4).practice!.question!.steps[2].lastFill).toBe('morez')
    expect(lastFill()).toBe('morez')
  })

  it('光标退格（fill-edit-ux 02 票）：⌫ 删光标前一字符——中段删除、尾界等价删末、光标在首拒绝', () => {
    const { engine } = entered(SOLO_BANK)
    toStage3(engine)
    const lastFill = () => engine.toggleMark().practice!.question!.steps[2].lastFill
    // 中段退格：'more' 光标在 2，删 o → 'mre'
    expect(engine.softBackspace('more', 2).practice!.question!.steps[2].lastFill).toBe('mre')
    // 尾界：光标 = 串长，等价旧行为（删末字符）
    expect(engine.softBackspace('more', 4).practice!.question!.steps[2].lastFill).toBe('mor')
    expect(lastFill()).toBe('mor')
    // 光标在首：前面没有字符可删 → 拒绝
    expect(engine.softBackspace('more', 0).ok).toBe(false)
  })

  it('光标越界与非法值拒绝且状态不变（fill-edit-ux 02 票）；纯按键流按光标写会话草稿；光标编辑同样使拼装失效', () => {
    const { engine } = entered(SOLO_BANK)
    toStage3(engine)
    const lastFill = () => engine.toggleMark().practice!.question!.steps[2].lastFill
    // 越界 / 非整数 / NaN：一律拒绝（'more' 合法区间 [0,4]）
    for (const bad of [-1, 5, 1.5, Number.NaN]) {
      expect(engine.softKey('z', 'more', bad).ok).toBe(false)
      expect(engine.softBackspace('more', bad).ok).toBe(false)
    }
    expect(lastFill()).toBeNull() // 拒绝路径状态不变（会话草稿未被触碰）
    // 纯按键流（无 base）同样按光标写：草稿 'c' 光标 1 → 'cz'
    engine.softKey('c')
    expect(engine.softKey('z', undefined, 1).practice!.question!.steps[2].lastFill).toBe('cz')
    // 光标编辑与末尾追加同规则：拼装块序列失效
    const more = engine.toggleMark().practice!.question!.steps[2].build!.tiles.findIndex((t) => t.text === 'more')
    engine.tapBuildTile(more)
    const after = engine.softKey('z', 'more', 2)
    expect(after.practice!.question!.steps[2].lastFill).toBe('mozre')
    expect(after.practice!.question!.steps[2].build!.built).toBe('')
    expect(after.practice!.question!.steps[2].build!.canBackspace).toBe(false)
  })

  it('守卫：不在第 3 步 / 键面外字符 / 空草稿退格 / 已解题，一律拒绝且状态不变', () => {
    const { engine } = entered(SOLO_BANK)
    engine.startPractice() // 第 1 步
    expect(engine.softKey('z').ok).toBe(false)
    expect(engine.softBackspace().ok).toBe(false)
    const rec = toStage3(engine)
    expect(engine.softKey('Z').ok).toBe(false) // 大写不在键面（判分忽略大小写，录入只收小写）
    expect(engine.softKey('3').ok).toBe(false)
    expect(engine.softKey('zz').ok).toBe(false) // 非单字符
    expect(engine.softBackspace().ok).toBe(false) // 空草稿无可删
    expect(engine.softKey('z').ok).toBe(true) // 守卫通过后照常录入
    expect(engine.toggleMark().practice!.question!.steps[2].lastFill).toBe('z')
    expect(engine.submitFill(rec.answer).practice!.question!.resolved).toBe(true)
    expect(engine.softKey('z').ok).toBe(false) // resolved 后不再受理
  })
})

describe('第 3 步 · 原形速插（fill-edit-ux 03 票，GLOSSARY：原形速插）', () => {
  it('在光标处插入题面所给词（原形）：中段插入、首部插入、尾界等价追加、空草稿一键即原形', () => {
    const { engine } = entered(SOLO_BANK)
    const rec = toStage3(engine)
    // 中段：'more' 光标 2 → mo + given + re
    expect(engine.insertGiven('more', 2).practice!.question!.steps[2].lastFill).toBe(`mo${rec.given}re`)
    // 首部：现文 'more' 光标 0 → given 在最前
    expect(engine.insertGiven('more', 0).practice!.question!.steps[2].lastFill).toBe(`${rec.given}more`)
    // 尾界：光标 = 串长，等价末尾追加
    expect(engine.insertGiven('more', 4).practice!.question!.steps[2].lastFill).toBe(`more${rec.given}`)
    // 空草稿（base 给空串）：一键即原形——主用例
    expect(engine.insertGiven('').practice!.question!.steps[2].lastFill).toBe(rec.given)
  })

  it('可重复按：再按再插一份（草稿接着长，不覆盖已有内容）', () => {
    const { engine } = entered(SOLO_BANK)
    const rec = toStage3(engine)
    engine.insertGiven() // 第一按：空草稿 → 原形
    const vm = engine.insertGiven() // 第二按：在末尾（上一按后光标语义）再插一份
    expect(vm.practice!.question!.steps[2].lastFill).toBe(`${rec.given}${rec.given}`)
  })

  it('速插使拼装块序列失效（built 清空）；点块经 setBuild 重新接管草稿', () => {
    const { engine } = entered(SOLO_BANK)
    toStage3(engine)
    const more = engine.toggleMark().practice!.question!.steps[2].build!.tiles.findIndex((t) => t.text === 'more')
    engine.tapBuildTile(more) // 拼装接管：built='more'、lastFill='more'
    const vm = engine.insertGiven('more', 4) // 速插一编辑：块序列失效（与软键盘编辑同规则）
    const s3 = vm.practice!.question!.steps[2]
    expect(s3.lastFill).toBe(`more${T1.given}`)
    expect(s3.build!.built).toBe('')
    expect(s3.build!.canBackspace).toBe(false)
    const after = engine.tapBuildTile(0) // 点块重新接管：setBuild 覆写草稿
    expect(after.practice!.question!.steps[2].build!.built).toBe(T1.given)
    expect(after.practice!.question!.steps[2].lastFill).toBe(T1.given)
  })

  it('守卫：不在第 3 步 / 光标越界与非法值 / 已解题，一律拒绝且状态不变（resolved 后随输入框一并失效）', () => {
    const { engine } = entered(SOLO_BANK)
    engine.startPractice() // 第 1 步
    expect(engine.insertGiven('more', 2).ok).toBe(false)
    const rec = toStage3(engine)
    // 越界 / 非整数 / NaN：一律拒绝（'more' 合法区间 [0,4]）
    for (const bad of [-1, 5, 1.5, Number.NaN]) {
      expect(engine.insertGiven('more', bad).ok).toBe(false)
    }
    expect(engine.toggleMark().practice!.question!.steps[2].lastFill).toBeNull() // 拒绝路径状态不变
    expect(engine.insertGiven().ok).toBe(true) // 守卫通过后照常插入
    expect(engine.submitFill(rec.answer).practice!.question!.resolved).toBe(true)
    expect(engine.insertGiven().ok).toBe(false) // resolved 后不再受理
  })

  it('同形词一键即正确（slow → slow）：速插一按提交即一次过关——「判断无需变化」是用户的作答', () => {
    const storage = memoryStorage()
    const engine = createEngine({ storage, clock: fixedClock(T0), rng: seededRng(7), bank: SOLO_SAME_BANK })
    engine.openApp()
    engine.createProfile({ name: '小林', av: 0 })
    engine.selectProfile('p1')
    engine.startPractice('修饰实义动词') // 单题库：临时范围锁定唯一题
    engine.pickPos('副词')
    engine.pickPoint('修饰实义动词')
    const vm = engine.insertGiven() // 一键：所给词原形即正确形式
    const s3 = vm.practice!.question!.steps[2]
    expect(s3.lastFill).toBe('slow')
    const done = engine.submitFill(s3.lastFill!)
    expect(done.practice!.question!.resolved).toBe(true)
    expect(done.practice!.question!.explain!.outcome).toBe('clean')
  })
})

describe('第 3 步 · 作答行工具组命令（input-button-improve 票：三档统一清空 / 循环切换草稿跟随 / build 档速插走词块）', () => {
  it('clearDraft 三档统一：build 档清块序列与草稿；soft/type 档以 base 现文为准清文本草稿；全空拒绝', () => {
    const { engine } = entered(SOLO_BANK)
    toStage3(engine)
    const more = engine.toggleMark().practice!.question!.steps[2].build!.tiles.findIndex((t) => t.text === 'more')
    engine.tapBuildTile(more)
    engine.softKey('z') // 软编辑使块序列失效：草稿 'morez'、块序列已空
    const vmText = engine.clearDraft('morez') // 现文交引擎（打字草稿活在 DOM）：有内容可清
    expect(vmText.practice!.question!.steps[2].lastFill).toBeNull()
    expect(vmText.practice!.question!.steps[2].build!.built).toBe('')

    engine.tapBuildTile(more)
    engine.tapBuildTile(0) // 块序列两块：build 档清空（base 不给，看草稿折算）
    const vmBuild = engine.clearDraft()
    expect(vmBuild.practice!.question!.steps[2].build!.built).toBe('')
    expect(vmBuild.practice!.question!.steps[2].build!.canBackspace).toBe(false)
    expect(vmBuild.practice!.question!.steps[2].lastFill).toBeNull()
    expect(engine.clearDraft('').ok).toBe(false) // 空草稿（现文空串）拒绝：还没有可清的内容
    expect(engine.toggleMark().practice!.question!.steps[2].lastFill).toBeNull() // 拒绝路径状态不变
  })

  it('切档草稿跟随：type 目标把 DOM 现文同步进草稿（物理打字不入引擎的缺口补上）；现文同草稿则块序列保留', () => {
    const { engine } = entered(SOLO_BANK)
    toStage3(engine)
    // 现文 'zz'（引擎草稿 'ca' 之外的物理打字态）：切 soft 同步——切档不丢字
    const carried = engine.setFillMode('type', 'zz')
    expect(carried.practice!.question!.steps[2].lastFill).toBe('zz')

    // 现文与草稿一致：不动（块序列原样保留，已拼块跨切换不散）
    const more = engine.toggleMark().practice!.question!.steps[2].build!.tiles.findIndex((t) => t.text === 'more')
    engine.tapBuildTile(more) // built='more'、lastFill='more'
    const kept = engine.setFillMode('soft', 'more')
    expect(kept.practice!.question!.steps[2].lastFill).toBe('more')
    expect(kept.practice!.question!.steps[2].build!.built).toBe('more')

    // 进 build 不带：点块即接管（现文不写入草稿）
    const intoBuild = engine.setFillMode('build', 'zz')
    expect(intoBuild.practice!.question!.steps[2].lastFill).toBe('more')
  })

  it('cycleFillMode 按 FILL_MODES 档位序循环一圈并写回档案默认；草稿跟随与 setFillMode 同路径', () => {
    const { engine, storage } = entered(SOLO_BANK)
    toStage3(engine)
    expect(engine.cycleFillMode().practice!.question!.fillMode).toBe('build') // soft → build
    expect(engine.cycleFillMode().practice!.question!.fillMode).toBe('type') // build → type
    const wrap = engine.cycleFillMode('zz') // type → soft（绕回），现文随切同步进草稿
    expect(wrap.practice!.question!.fillMode).toBe('soft')
    expect(wrap.practice!.question!.steps[2].lastFill).toBe('zz')
    expect(storage.get('wt.p1.settings')).toContain('"fillMode":"soft"') // 循环也写回档案默认
    expect(engine.cycleFillMode().practice!.question!.fillMode).toBe('build') // soft → build（循环闭合）
  })

  it('build 档速插走词块本币：等效点原形块（居首）追加进块序列；soft 档照旧文本插入', () => {
    const { engine } = entered(SOLO_BANK)
    const rec = toStage3(engine)
    engine.setFillMode('build')
    expect(engine.insertGiven().practice!.question!.steps[2].build!.built).toBe(rec.given) // 原形块折算进串
    // 追加的块真实在序列里：⌫ 退格撤掉（块序列而非文本编辑）
    expect(engine.backspaceBuild().practice!.question!.steps[2].build!.built).toBe('')
    // soft 档回归文本插入语义
    expect(engine.setFillMode('soft', '').practice!.question!.steps[2].lastFill).toBeNull() // 空草稿渲染为 null
    expect(engine.insertGiven().practice!.question!.steps[2].lastFill).toBe(rec.given)
  })
})

describe('poss1 纵切（旧库夹具副考点标注题：child → children\'s；纵切走单题注入库锁定）', () => {
  it('临时范围锁定 poss1：只主过、主+副过、含未标注项拦且按项记账（真实标注驱动判分集合）', () => {
    const storage = memoryStorage()
    const poss1 = LEGACY_BANK.questions.find((q) => q.id === 'poss1')!
    const engine = createEngine({
      storage,
      clock: fixedClock(T0),
      rng: seededRng(7),
      // 只注 poss1 一题（cheat/范围树沿用程序单源：相关条目行号与考点名都真实）
      bank: { questions: [poss1], cheat: LEGACY_BANK.cheat, scope: LEGACY_BANK.scope },
    })
    engine.openApp()
    engine.createProfile({ name: '小林', av: 0 })
    engine.selectProfile('p1')

    // 只选主考点「所有格 · 's/of」：严格必选下不推进（计数 1/2，停在第 2 步）
    engine.startPractice(poss1.point)
    engine.pickPos(poss1.pos)
    const onlyMain = engine.pickPoint(poss1.point)
    expect(onlyMain.practice!.question!.stage).toBe(2)
    expect(onlyMain.practice!.question!.steps[1].counter).toEqual({ picked: 1, total: 2 })

    // 主 + 副都选：集齐自动进第 3 步，小结主次并列
    engine.startPractice(poss1.point)
    engine.pickPos(poss1.pos)
    engine.pickPoint(poss1.point)
    const vm2 = engine.pickPoint(poss1.subPoints![0]!)
    expect(vm2.practice!.question!.stage).toBe(3)
    expect(vm2.practice!.question!.steps[1].summary!.text).toBe(`考点：${poss1.point}、${poss1.subPoints![0]}`)

    // 错选未标注项「单复数（规则）」：即判即记账、锁定、出文字线索；随后集齐仍通过
    engine.startPractice(poss1.point)
    engine.pickPos(poss1.pos)
    engine.pickPoint('单复数（规则）')
    const q3 = engine.pickPoint(poss1.point).practice!.question!
    expect(q3.intercepts).toBe(1)
    expect(q3.steps[1].hint).toBe(poss1.pointHint)
    const done = engine.pickPoint(poss1.subPoints![0]!)
    expect(done.practice!.question!.stage).toBe(3)
    expect(done.practice!.question!.steps[1].summary!.ok).toBe(false)
  })
})

describe('考点显示序（开题洗牌，防「选第一个」猜对）', () => {
  it('选项恒为题库 pointOptions 的排列，且同题内跨命令稳定', () => {
    for (const seed of [3, 11, 88, 2027]) {
      const { engine } = enterWith(seed, SOLO_BANK)
      const rec = currentRecord(engine.startPractice(), SOLO_BANK)
      const first = engine.pickPos(rec.pos)
      const wrong1 = rec.pointOptions.find((o) => o !== rec.point)!
      const picks1 = first.practice!.question!.steps[1].picks!
      expect([...picks1.map((p) => p.label)].sort()).toEqual([...rec.pointOptions].sort())

      const wrong2 = rec.pointOptions.find((o) => o !== rec.point && o !== wrong1)!
      const picks2 = engine.pickPoint(wrong2).practice!.question!.steps[1].picks!
      expect(picks2.map((p) => p.label)).toEqual(picks1.map((p) => p.label)) // 只在开题时洗一次
    }
  })

  it('正确考点不恒居首：多种子下显示位置会变化（题库存储序正确项全部居首）', () => {
    const positions = new Set<number>()
    for (const seed of [1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144, 233]) {
      const { engine } = enterWith(seed, SOLO_BANK)
      const rec = currentRecord(engine.startPractice(), SOLO_BANK)
      const picks = engine.pickPos(rec.pos).practice!.question!.steps[1].picks!
      positions.add(picks.findIndex((p) => p.label === rec.point))
    }
    expect(positions.size).toBeGreaterThan(1)
  })
})

describe('第 1 步判分口径 = 空格处需要的词性（13 票 ADR-0006）', () => {
  it('跨词性派生题：选「副词」（空格词性）进第 2 步，原形词性「形容词」反而记错选', () => {
    const { engine } = entered(SOLO_DERIV_BANK) // T5：given heavy → 填 heavily
    const rec = currentRecord(engine.startPractice(), SOLO_DERIV_BANK)
    expect(rec.pos).toBe('副词') // 判分对象 = 空格词性，≠ 原形词性
    expect(rec.givenPos).toBe('形容词')

    // 照句子成分推理出的「副词」是正确项：直接进第 2 步，小结点名空格词性
    const vm = engine.pickPos('副词')
    expect(vm.ok).toBe(true)
    expect(vm.practice!.question!.stage).toBe(2)
    expect(vm.practice!.question!.steps[0].summary).toEqual({ ok: true, text: '词性：副词' })

    // 换新引擎：选原形词性「形容词」是错选——记档 + 出拦截，不推进
    const { engine: e2 } = entered(SOLO_DERIV_BANK)
    e2.startPractice()
    const vm2 = e2.pickPos('形容词')
    expect(vm2.practice!.question!.stage).toBe(1)
    expect(vm2.practice!.question!.intercepts).toBe(1)
    expect(vm2.practice!.question!.steps[0].picks!.find((p) => p.label === '形容词')!.state).toBe('missed')
  })

  it('拼装区按 givenPos（原形词性）出块：heavy 题出形容词集合，-ly 块可拼出 heavily', () => {
    const { engine } = entered(SOLO_DERIV_BANK)
    const rec = currentRecord(engine.startPractice(), SOLO_DERIV_BANK)
    engine.pickPos(rec.pos)
    engine.pickPoint(rec.point)
    const tiles = engine.toggleMark().practice!.question!.steps[2].build!.tiles
    expect(tiles[0]).toEqual({ kind: 'word', text: 'heavy', disabled: false })
    expect(tiles.slice(1).map(({ kind, text }) => ({ kind, text }))).toEqual(
      TILE_SETS['形容词'].map(({ kind, text }) => ({ kind, text })), // 出块依据 = givenPos，与 pos 无关
    )
    const ly = tiles.findIndex((t) => t.text === '-ly')
    engine.tapBuildTile(0) // 原形块挂词干
    const vm = engine.tapBuildTile(ly)
    expect(vm.practice!.question!.steps[2].build!.built).toBe('heavily')
  })
})

describe('指定题试做（startPracticeById）', () => {
  it('未进入档案拒绝；未知 id 拒绝并给指引文案', () => {
    const storage = memoryStorage()
    const engine = newEngine(storage)
    engine.openApp()
    expect(engine.startPracticeById('t1').ok).toBe(false)
    const { engine: e2 } = entered()
    const vm = e2.startPracticeById('no-such-id')
    expect(vm.ok).toBe(false)
    expect(vm.notice).toContain('no-such-id')
  })

  it('按 id 开一题试做组：题面即该题、带试做横幅与模式注（不受范围档位影响）', () => {
    const { engine } = entered()
    const vm = engine.startPracticeById('t2')
    expect(vm.ok).toBe(true)
    expect(vm.nav).toBe('practice')
    const q = vm.practice!.question!
    expect(q.id).toBe('t2')
    expect(q.total).toBe(1)
    expect(vm.practice!.probeScope?.qid).toBe('t2')
    expect(vm.practice!.probeScope?.banner).toContain('指定题试做')
    expect(vm.practice!.sessionNote).toBe('指定题试做')
  })

  it('试做结算不落档：中途错只进会话小结，错题本 / 今日计数 / 本轮零写入', () => {
    const { engine, storage } = entered()
    engine.startPracticeById('t1')
    // 中途错：词性错选一次 + 考点错选一次 + 填错一次，最后填对（resolved flawed）
    engine.pickPos('名词')
    engine.pickPos('副词')
    engine.pickPoint('最高级')
    engine.pickPoint('比较级')
    engine.submitFill('much carefully')
    engine.submitFill('more carefully')
    const vm = engine.nextQuestion()
    expect(vm.practice!.summary!.title).toBe('指定题试做完成')
    expect(vm.practice!.summary!.flawed).toBe(1)
    expect(vm.practice!.probeScope).not.toBeNull() // 横幅全程随会话（小结也带）
    // 零写入：错题本 badge 不动、records 无错题无今日计数、round / recent 无痕
    expect(vm.wrongbook?.badge ?? 0).toBe(0)
    const unwrap = (leaf: string): any => JSON.parse(storage.get(`wt.p1.${leaf}`) ?? 'null')?.data ?? null
    const records = unwrap('records')
    expect(records?.wrongbook ?? []).toEqual([])
    expect(records?.daily ?? {}).toEqual({})
    expect(unwrap('round')?.done ?? []).toEqual([])
    expect(unwrap('recent')?.groups ?? []).toEqual([])
  })

  it('对照组：普通练习同样错法落档——错题本记 1、今日计数 +1、本轮记已做（试做豁免只属 probe 会话）', () => {
    const { engine, storage } = entered()
    engine.startPractice()
    engine.pickPos('名词')
    engine.pickPos('副词')
    engine.pickPoint('最高级')
    engine.pickPoint('比较级')
    engine.submitFill('much carefully')
    engine.submitFill('more carefully')
    const vm = engine.nextQuestion()
    expect(vm.wrongbook?.badge ?? 0).toBe(1)
    const unwrap = (leaf: string): any => JSON.parse(storage.get(`wt.p1.${leaf}`) ?? 'null')?.data ?? null
    expect(unwrap('records').daily[dayKey(T0)]?.done ?? 0).toBe(1)
    expect(unwrap('round').done).toEqual(['t1'])
  })
})
