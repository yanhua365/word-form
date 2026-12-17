/**
 * UI 壳冒烟（03 票弹窗 bug 后沉淀；04 票加练习三步闭环；07 票加设置页范围树与档位；08 票加测验闭环；11 票加错题本机制；13 票加首页摘要与大入口；14 票加报告与数据出口；15 票加方法页、首访引导、全流程含拦截与断网终验；point-multi 02 票加第 2 步多选确定与拦截/重交两路径；point-multi 04 票加第 3 步拼装区与拼错/拼对两路径；soft-keyboard 01 票加输入方式三档 seg 与旧档回落软键盘；soft-keyboard 02 票加第 3 步三式互斥切换器与软键盘键面、草稿跨方式共享、切换写回档案设置；fill-edit-ux 01 票加卷面所给词醒目层断言；fill-edit-ux 02 票加软键盘光标模型断言（点按定位 / 光标处写入 / ⌫ 删光标前字）；fill-edit-ux 03 票加原形速插按钮三态断言（软键盘 / 打字在场、点选构造隐藏）与速插行为（光标处插入、可重复按、光标停在插入内容之后、resolved 退场）；fill-edit-ux 05 票加功能行方向键 ←/→ 断言（单击移一格 / 两端边界原地不动 / 纯 DOM 移动零字变）；point-strict-multi 04 票改第 2 步逐项即判断言（无确定按钮、n/N 徽标、集齐自动进第 3 步）；input-button-improve 票改第 3 步作答行工具组断言（方式循环按钮 / 三档恒显速插 / 三档统一清空与实时置灰 / 切档草稿跟随 / build 档速插走词块）。
 *
 * 用法：npm run build && npm run test:smoke
 * 前置：本机装有 Edge 或 Chrome（playwright-core 经 channel 驱动系统浏览器，不下载浏览器）。
 *
 * 断言的是壳层机制，不承接业务断言（那是引擎测试的职责）：
 * 加载即选择页、全部弹层加载时不可见（display 压过 [hidden] 的 bug 类）、
 * 建档后编辑器关闭、取消/Esc 关闭、进入档案显示欢迎语、chip 回选择页、重载仍从选择页开始；
 * 练习闭环靠「点到对为止」驱动（不预知题目——正确项的判定在引擎，壳不泄底）；
 * 设置页断言范围树组态（半选/全选/清空守卫）与档位按钮机制。
 * 全流程含拦截：第 1 步先点「数词」（题库最稀有的词性，24/600，13 票翻转后口径）再逐个点到推进——
 * 首点即正确的概率 4%，连败四题 < 0.00003%，未拦到就答下一题再试（最多四题）。
 * 断网终验（15 票）：file:// 直开 dist 单文件产物走核心全流程，全程追踪请求——
 * 不得出现任何非 file: 请求（等价于「断网双击走通全流程」的可自动判定）。
 */
import { createServer } from 'node:http'
import { readFile, writeFile } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { resolve, join } from 'node:path'
import { pathToFileURL } from 'node:url'
import { chromium } from 'playwright-core'

const DIST = resolve(process.cwd(), 'dist/index.html')
if (!existsSync(DIST)) {
  console.error('[smoke] 缺少 dist/index.html —— 先运行 npm run build')
  process.exit(1)
}

/** 最小静态服务：单文件产物，任意路径都回 HTML（含 favicon 请求，200 即无声） */
const html = await readFile(DIST, 'utf8')
const server = createServer((_req, res) => {
  res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' })
  res.end(html)
})
await new Promise((done) => server.listen(0, '127.0.0.1', done))
const BASE = `http://127.0.0.1:${server.address().port}`

/** 依次尝试系统 Edge / Chrome，最后退回 playwright 自带浏览器（npx playwright-core install chromium-headless-shell 可装） */
async function launch() {
  for (const channel of ['msedge', 'chrome']) {
    try {
      return await chromium.launch({ channel, headless: true })
    } catch {
      /* 试下一个 */
    }
  }
  try {
    return await chromium.launch({ headless: true })
  } catch {
    /* 自带浏览器也没装 */
  }
  console.error('[smoke] 未找到 Edge/Chrome，playwright 自带浏览器也不可用：请安装其一后重试')
  process.exit(1)
}

const browser = await launch()
const page = await browser.newPage({ viewport: { width: 1280, height: 800 }, acceptDownloads: true })
await page.context().grantPermissions(['clipboard-read', 'clipboard-write']) // 题卡复制按钮断言用（7.2 段）

// 14 票导入恢复用的手工备份（范围只留「比较级」——导入后设置页摘要应变为 1 / 29；
// 学习数据与题库是两套独立 schema——这里的 schemaVersion 是学习文档的，不随题库升 2）
const backupPath = join(tmpdir(), 'word-form-smoke-backup.json')
await writeFile(
  backupPath,
  JSON.stringify({
    schemaVersion: 1,
    data: {
      profile: { name: '小林', sub: '', av: 0 },
      settings: { scope: ['比较级'], pcount: 10, qcount: 10, recent: 3 },
      records: { causes: { 词性判错: 0, 考点判错: 0, 形式错: 0, 拼写错: 0 }, wrongbook: [], redo: [] },
      round: { done: [], bias: [] },
      recent: { ever: [], groups: [] },
    },
  }),
  'utf8',
)

// 06 票题库导入用的两份文件：坏题库（范围树整段缺失 → 结构性阻断）与
// 好题库（2 题的个人小题库：题级断言全过，题数 / 配比 / 覆盖全套降为形态提示——不阻断）
const badBankPath = join(tmpdir(), 'word-form-smoke-bank-bad.json')
await writeFile(
  badBankPath,
  JSON.stringify({ schemaVersion: 2, data: { questions: [], cheat: [], scope: [] } }),
  'utf8',
)
const goodBankPath = join(tmpdir(), 'word-form-smoke-bank-good.json')
// 8.4 拼装通过路径用的单题题库（question-db 12 票：内置终库 600 题下三单叶不再是唯一题，
// 确定性改由「导入已知答案的单题库」承载——题库导入路径本就是应用的正式机制）
const singleBankPath = join(tmpdir(), 'word-form-smoke-bank-single.json')
const smokeScope = [
  { g: '形容词', leaves: ['比较级', '最高级', '形容词变副词', '系动词后接形容词'] },
  { g: '副词', leaves: ['修饰实义动词', '副词比较级 / 最高级'] },
  { g: '名词', leaves: ['单复数（规则）', '单复数（不规则）', "所有格 · 's/of"] },
  {
    g: '动词',
    leaves: [
      '一般现在时',
      '三单（主谓一致）',
      '一般过去时',
      '现在进行时',
      '一般将来时',
      '过去进行时',
      '过去分词（被动 / 完成）',
      '情态动词后接原形',
    ],
  },
  { g: '代词', leaves: ['主格 / 宾格', '形容词性物主', '名词性物主', '反身代词'] },
  { g: '数词', leaves: ['基数词变序数词', 'the + 序数词表"第几"'] },
  { g: '否定前缀', leaves: ['un- / in- / dis-'] },
  { g: '非谓语', leaves: ['动名词作宾语', '表目的 to do', '介词后 doing', '不定式作宾语'] },
  { g: '词性转换', leaves: ['派生（名词↔动词↔形容词）'] },
]
const smokeCheat = [
  { g: '形容词', rows: [['句中出现 than / much / even', '往往是比较级信号']] },
  { g: '数词', rows: [['nine → ninth', '基数词变序数词（去 e 加 th）']] },
  { g: '动词', rows: [['主语是第三人称单数、说现在的一般情况', '动词加 -s / -es']] },
]
await writeFile(
  goodBankPath,
  JSON.stringify({
    schemaVersion: 2,
    data: {
      scope: smokeScope,
      cheat: smokeCheat,
      questions: [
        {
          id: 'smoke1',
          pre: 'Tom is ',
          post: ' than Mike.',
          given: 'tall',
          pos: '形容词',
          givenPos: '形容词',
          point: '比较级',
          pointOptions: ['比较级', '最高级', '形容词变副词', '系动词后接形容词'],
          pointHint: '句里有 than，两个人比着说。',
          icptWhy:
            '空格在 <b>is</b> 后面充当<b>表语</b>，后面还连着 than——想想：能被 very 修饰、又表示两个人谁更怎样的，是什么词性的词？',
          answer: 'taller',
          wrong: {},
          clues: ['句中有 than——比较级信号词', 'tall 是单音节词，比较级直接加 -er'],
          cheatRefs: [{ g: '形容词', rows: [0] }],
          parts: [
            { t: 'Tom', c: 'subj' },
            { t: 'is', c: 'pred' },
            { blank: true, label: '表语位置' },
            { t: 'than Mike.', c: 'adv' },
          ],
          hard: false,
          difficulty: '基础',
        },
        {
          id: 'smoke2',
          pre: 'Today is her ',
          post: ' birthday.',
          given: 'nine',
          pos: '数词',
          givenPos: '数词',
          point: '基数词变序数词',
          pointOptions: ['基数词变序数词', 'the + 序数词表"第几"', '主格 / 宾格', '修饰实义动词'],
          pointHint: 'her 后面说的是第几个生日。',
          icptWhy:
            '空格贴在名词 <b>birthday</b> 前面、跟在 her 后面，说的是"第几个生日"——想想：能放在物主词后面表示"第几"的，是什么词性的词？',
          answer: 'ninth',
          wrong: {},
          clues: ['nine 变序数词 ninth（去 e 加 th）'],
          cheatRefs: [{ g: '数词', rows: [0] }],
          parts: [
            { t: 'Today', c: 'subj' },
            { t: 'is', c: 'pred' },
            { t: 'her', c: 'attrib' },
            { blank: true, label: '定语位置' },
            { t: 'birthday.', c: 'obj' },
          ],
          hard: false,
          difficulty: '中考',
        },
      ],
    },
  }),
  'utf8',
)
await writeFile(
  singleBankPath,
  JSON.stringify({
    schemaVersion: 2,
    data: {
      scope: smokeScope,
      cheat: smokeCheat,
      questions: [
        {
          id: 'smoke3',
          pre: 'He ',
          post: ' to school every day.',
          given: 'go',
          pos: '动词',
          givenPos: '动词',
          point: '三单（主谓一致）',
          pointOptions: ['三单（主谓一致）', '一般现在时', '一般过去时', '情态动词后接原形'],
          pointHint: 'he 是第三人称单数，句子说的是现在的一般情况——动词要跟主语的"数"一致。',
          icptWhy:
            '空格前面是主语 <b>He</b>，空格本身是这句话的<b>谓语</b>，后面还带着 to school——想想：能作谓语的，是什么词性的词？',
          answer: 'goes',
          wrong: { go: { type: '形式错', rule: 'he 是第三人称单数，一般现在时的动词要加 -s / -es' } },
          clues: ['he 是第三人称单数', '一般现在时的动词要跟主语的"数"一致'],
          cheatRefs: [{ g: '动词', rows: [0] }],
          parts: [
            { t: 'He', c: 'subj' },
            { blank: true, label: '谓语位置' },
            { t: 'to school every day.', c: 'adv' },
          ],
          hard: false,
          difficulty: '基础',
        },
      ],
    },
  }),
  'utf8',
)
const consoleErrors = []
page.on('pageerror', (e) => consoleErrors.push(`pageerror: ${e}`))
page.on('console', (m) => {
  if (m.type() === 'error') consoleErrors.push(`console: ${m.text()}`)
})

let passed = 0
const failures = []
const toSec = (t) => {
  const [m, s] = String(t).split(':').map(Number)
  return m * 60 + s
}
async function check(label, cond) {
  if (cond) {
    passed++
    console.log(`[smoke] ✓ ${label}`)
  } else {
    failures.push(label)
    console.error(`[smoke] ✗ ${label}`)
  }
}

/**
 * 拦截卡出现时核验其内部结构（06 票机制：成分着色句 + 查全表入口）。
 * 必须在拦到的**当下**核验——下一题整卡重画，DOM 里就没有这张拦截卡了。
 * 每段（HTTP / 断网）只报一次（seen.icptChecked）；返回本次是否见到拦截卡。
 */
async function noteIntercept(target, seen) {
  const hit = await target.isVisible('#p-body .icpt')
  if (hit && !seen.icptChecked) {
    seen.icptChecked = true
    await check(
      '拦截卡带成分着色句与查全表入口',
      (await target.locator('#p-body .icpt .sentence.parts .pc').count()) > 0 &&
        (await target.locator('#p-body .icpt [data-cheat]').count()) > 0,
    )
  }
  return hit
}

/**
 * 第 2 步逐项即判驱动（ADR-0003）：无「确定」按钮，逐枚点可点 chips——选对计入徽标（on 且锁定）、
 * 错选标 missed 并锁定、集齐全部标注考点自动进第 3 步。不预知题目也确定性走通：
 * 每轮点「第一枚未锁定的 chip」，点满 4 轮内必集齐；返回是否见到文字线索与错项数（命中与否随题）。
 */
async function completeStep2(target) {
  let hadHint = false
  let missedN = 0
  for (let i = 0; i < 4; i++) {
    if (!(await target.isVisible('#p-body .optlist'))) break
    const next = target.locator('#p-body .opt[data-point]:not([disabled])')
    if ((await next.count()) === 0) break
    await next.first().click()
    hadHint ||= await target.isVisible('#p-body .hint')
    missedN = await target.locator('#p-body .opt.missed').count()
  }
  return { hadHint, missedN }
}

/**
 * 第 1 步驱动（不预知题目）：先点「数词」——内置终库最稀有的词性（24/600，13 票
 * 翻转后普查），首点即拦截概率 ~96%；未拦到（该题恰好考数词）就逐个点到推进。
 * 返回是否见过拦截卡。
 */
async function completeStep1(target, seen) {
  let saw = false
  await target.locator('#p-body .chip[data-pos="数词"]:not([disabled])').first().click()
  if (await noteIntercept(target, seen)) saw = true
  for (let i = 0; i < 6 && !(await target.isVisible('#p-body .optlist')); i++) {
    await target.locator('#p-body .chip[data-pos]:not([disabled])').first().click()
    if (await noteIntercept(target, seen)) saw = true
  }
  return saw
}

/**
 * 第 3 步判错驱动（soft-keyboard 02 票三式互斥）：当前档是软键盘就逐键点错串，
 * 有输入框的方式（点选构造 / 打字）直接 fill。zzz 必错。
 */
async function wrongFillStep3(target) {
  if (await target.isVisible('#p-body .softkb')) {
    for (let i = 0; i < 3; i++) await target.click('#p-body .sk[data-sk="z"]')
  } else {
    await target.fill('#p-fill', 'zzz')
  }
  await target.click('#p-submit')
}

/**
 * 完整答完当前练习题（不预知题目：点到对为止 → 判错 → 直接看解析），返回是否见过拦截卡。
 */
async function completePracticeQuestion(target, seen) {
  const saw = await completeStep1(target, seen)
  // 第 2 步：多选 + 确定两段式（拦截 → 改选重交通过）
  await completeStep2(target)
  // 第 3 步：判错（zzz 必错）→ 直接看解析（本题 resolved）
  await wrongFillStep3(target)
  await target.click('#p-reveal')
  return saw
}

try {
  await page.goto(BASE, { waitUntil: 'load' })

  // 1. 加载即档案选择页，主区视图隐藏
  await check('加载落在档案选择页', await page.isVisible('#view-pick'))
  await check('首页在加载时隐藏', !(await page.isVisible('#view-home')))

  // 2. 全部弹层加载时不可见（03 票 bug 类：作者 display 压过 [hidden]）
  const modalsHiddenAtLoad = await page.evaluate(() =>
    Array.from(document.querySelectorAll('.modal-backdrop')).every(
      (m) => m.hidden && getComputedStyle(m).display === 'none',
    ),
  )
  await check('全部弹层加载时不可见', modalsHiddenAtLoad)

  // 3. 新建档案 → 编辑器弹出 → 创建 → 关闭 + 卡片 + toast
  await page.click('#pick-new')
  await check('新建时编辑器弹出', await page.isVisible('#profile-modal'))
  await page.fill('#pm-name', '小林')
  await page.click('#pm-ok')
  await page.waitForTimeout(200)
  await check('创建后编辑器关闭', !(await page.isVisible('#profile-modal')))
  await check('创建成功 toast', await page.isVisible('#toast:has-text("已创建档案")'))

  // 3.5 首访引导（15 票）：创建第一个档案后出现一次；跳过后关闭
  await check('首访创建第一个档案后出现方法页引导', await page.isVisible('#onboard-modal'))
  await check('引导弹窗带方法页说明文案', await page.isVisible('#ob-body:has-text("步骤链")'))
  // 建档即进入（探索性测试 01 · 19 号）：引导盖在首页上——两个出口之后都已在自己的档案里，
  // 不会再出现「刚建完档点开始练习却被拒」的懵点
  await check('建档即进入：引导出口落在首页（而非无档案的选择页）', await page.isVisible('#view-home'))
  await page.click('#ob-skip')
  await check('跳过后引导弹窗关闭', !(await page.isVisible('#onboard-modal')))
  await check('跳过后仍停在首页（档案已进入）', await page.isVisible('#view-home'))

  // 回选择页（顶栏档案 chip）再继续下面两段选择页机制验证
  await page.click('#chip')
  await page.waitForTimeout(200)
  await check('档案卡片出现', await page.isVisible('.profile-card:has-text("小林")'))

  // 4. 重开编辑器 → 取消 / Esc 都能关闭
  await page.click('#pick-new')
  await page.click('#pm-cancel')
  await check('取消能关闭编辑器', !(await page.isVisible('#profile-modal')))
  await page.click('#pick-new')
  await page.press('#pm-name', 'Escape')
  await check('Esc 能关闭编辑器', !(await page.isVisible('#profile-modal')))

  // 5. 点卡片进入档案 → 首页 + 欢迎语；chip 回选择页
  await page.click('.profile-card')
  await page.waitForTimeout(200)
  await check('进入档案后到首页', await page.isVisible('#view-home'))
  await check('欢迎语出现', await page.isVisible('#toast:has-text("欢迎回来")'))

  // 5.5 首页首日空态（13 票）：空态行 + 常驻三块，今日两块不出现；说明卡与小入口齐备
  await check('首日空态行出现（今天还没练）', await page.isVisible('#home-today-empty:has-text("今天还没练，来 10 题？")'))
  await check('空态只有常驻三块（不出空仪表）', (await page.locator('#home-tiles .tile').count()) === 3)
  await check('空态不出今日练/正确率块', !(await page.isVisible('#home-tiles .tile .t-label:has-text("今日练")')))
  await check('头部标签点名档案', await page.isVisible('#home-title-tag:has-text("小林")'))
  await check('出题说明卡退场（clean-ui-improve 03 票）', (await page.locator('#home-algo-practice, .algo-row').count()) === 0)
  await check('练习大入口副注带题数', await page.isVisible('#home-practice-note:has-text("10 题")'))
  await check('测验大入口副注带题数', await page.isVisible('#home-quiz-note:has-text("10 题")'))
  await check('四个小入口齐备（方法/错题本/学情报告/设置）', (await page.locator('.home-small [data-view]').count()) === 4)
  await check('首日错题本小入口无 badge', !(await page.isVisible('#home-wb-badge')))
  await page.click('#chip')
  await check('chip 回到选择页', await page.isVisible('#view-pick'))

  // 6. 速查表全表浮层（05 票）：顶栏打开 → 全表无按题高亮 → Esc / 点遮罩关闭
  await page.click('.profile-card') // 重新进入档案
  await page.waitForTimeout(200)
  await page.click('#btn-cheat-top')
  await check('顶栏速查表按钮打开浮层', await page.isVisible('#cheat-modal'))
  await check('浮层为全表：速查分组卡出现', await page.isVisible('#cheat-modal .cheat-g:has-text("形容词")'))
  await check('浮层无任何按题高亮行', (await page.locator('#cheat-modal tr.hl').count()) === 0)
  await page.keyboard.press('Escape')
  await check('Esc 关闭浮层', !(await page.isVisible('#cheat-modal')))
  await page.click('#btn-cheat-top')
  await page.click('#cheat-modal', { position: { x: 8, y: 8 } }) // 点在遮罩上（弹体居中，左上角是遮罩）
  await check('点遮罩关闭浮层', !(await page.isVisible('#cheat-modal')))

  // 7. 练习三步闭环（04 票）：开始 → 判词性 → 选考点 → 判错 → 看解析 → 下一题
  await page.click('[data-view="view-practice"]')
  await check('练习页显示开始入口', await page.isVisible('#p-start'))
  await page.click('#p-start')
  await check('题卡出现（三步引导）', await page.isVisible('#p-body .q-card'))
  await check('作答期不出现考点标签', !(await page.isVisible('#p-body .tag.kp')))

  // 7.1 「标成分」开关（06 票）：即时切换着色句 / 图例，收起回到普通挖空句
  await page.click('#p-mark')
  await check(
    '标成分后出着色句与成分图例',
    (await page.isVisible('#p-body .sentence.parts')) && (await page.isVisible('#p-body .pc-legend')),
  )
  await check('标成分 toast 只说结果', await page.isVisible('#toast:has-text("已标出句子成分")'))
  await page.click('#p-mark')
  await check('收起成分回到普通挖空句', !(await page.isVisible('#p-body .sentence.parts')))

  // 7.2 题卡复制按钮：点击写剪贴板（ID + 题干 + 所给词原形，空格 ____ 占位不泄底）
  const qid = await page.getAttribute('#p-copy', 'data-qid')
  await page.click('#p-copy')
  const copied = await page.evaluate(() => navigator.clipboard.readText())
  await check(
    '复制按钮把 ID + 题干 + 所给词写进剪贴板',
    typeof qid === 'string' &&
      qid.length > 0 &&
      copied.startsWith(qid) &&
      copied.includes('____') &&
      copied.includes('原形'),
  )

  // 7.5 作答期打开浮层仍只有全表、无「本题相关」高亮（q6）
  await page.click('#btn-cheat-top')
  await check('作答期浮层仍无高亮行', (await page.locator('#cheat-modal tr.hl').count()) === 0)
  await page.keyboard.press('Escape')
  await check('作答期 Esc 关闭浮层', !(await page.isVisible('#cheat-modal')))

  // 第 1 步：点词性 chip 直到推进（错选出拦截卡并禁用该 chip；对选收敛进第 2 步）
  const seenHttp = { icptChecked: false }
  let sawIntercept = await completeStep1(page, seenHttp)
  await check('第 1 步过后第 2 步考点选项出现', await page.isVisible('#p-body .optlist'))
  await check('已完成第 1 步收敛为一行小结', await page.isVisible('#p-body .step-line'))

  // 第 2 步（ADR-0003 逐项即判）：无「确定」按钮、n/N 徽标在场；点满自动进第 3 步
  await check(
    '第 2 步逐项即判：无确定按钮、计数徽标出现',
    (await page.locator('#p-confirm').count()) === 0 && (await page.isVisible('#p-body .pt-count')),
  )
  await completeStep2(page)
  await check('集齐考点自动进第 3 步（第 3 步面板出现）', await page.isVisible('#p-fill'))
  await check('第 2 步徽标退场（done 收敛）', (await page.locator('#p-body .pt-count').count()) === 0)

  // 第 3 步（input-button-improve 票作答行工具组）：[方式循环|插入原形|清空] 同行居中，进题停在档案默认「软键盘」
  await check(
    '作答行工具组出现：循环按钮停在默认档软键盘、插入原形与清空 icon 同行在场',
    (await page.locator('#p-cycle-mode').count()) === 1 &&
      ((await page.getAttribute('#p-cycle-mode', 'aria-label')) ?? '').includes('软键盘') &&
      (await page.isVisible('#p-insert-given')) &&
      (await page.isVisible('#p-clear')),
  )
  await check(
    '旧三档 seg 退场（一次只渲染一种方式）+ 清空键空草稿置灰',
    (await page.locator('#p-fillmode').count()) === 0 && (await page.locator('#p-clear[disabled]').count()) === 1,
  )
  await check(
    '软键盘键面出现且一次只渲染一种方式（无拼装区）',
    (await page.isVisible('#p-body .softkb')) && (await page.locator('#p-body .build-zone').count()) === 0,
  )
  // 键面全量固定（防泄底）：26 个小写字母不重不漏 + 撇号 + 空格（28 键）+ ⌫ 动作键，不随本题答案裁剪
  const skChars = await page
    .locator('#p-body .sk[data-sk]')
    .evaluateAll((els) => els.map((e) => e.dataset.sk))
  await check(
    '键面全量固定：26 字母 + 撇号 + 空格（28 键）+ ⌫，无按题裁剪',
    skChars.length === 28 &&
      new Set(skChars.filter((c) => /[a-z]/.test(c))).size === 26 &&
      skChars.includes("'") &&
      skChars.includes(' ') &&
      (await page.locator('#p-body .sk-back').count()) === 1,
  )
  // 键面四行（fill-edit-ux 04 票重排、05 票功能行终态）：第三行纯字母 z–m，第四行功能行
  // [← → 撇号 空格] 尾缀 ⌫（行内按钮恰 5 枚，←/→ 动作键居前两位、不入 data-sk 字符全集）
  const skRowChars = await page
    .locator('#p-body .sk-row')
    .evaluateAll((rows) => rows.map((row) => [...row.querySelectorAll('.sk[data-sk]')].map((e) => e.dataset.sk).join('')))
  const fnRow = page.locator('#p-body .sk-row').last()
  await check(
    '键面四行：第三行纯字母 z–m，第四行功能行 [← → 撇号 空格] 尾缀 ⌫',
    skRowChars.length === 4 &&
      skRowChars[2] === 'zxcvbnm' &&
      skRowChars[3] === "' " &&
      (await fnRow.locator('.sk').count()) === 5 &&
      (await fnRow.locator('.sk').first().evaluate((el) => el.dataset.skArrow)) === 'left' &&
      (await fnRow.locator('.sk').nth(1).evaluate((el) => el.dataset.skArrow)) === 'right',
  )
  await check(
    '键面无答案指向高亮形态（防泄底）',
    (await page.locator('#p-body .sk.on, #p-body .sk.hl, #p-body .sk.picked, #p-body .sk[disabled]').count()) === 0,
  )
  await check(
    '软键盘方式输入框可编辑、刚进第 3 步焦点落在输入框（三式统一焦点纪律）',
    (await page.locator('#p-fill[readonly]').count()) === 0 &&
      (await page.evaluate(() => document.activeElement?.id)) === 'p-fill',
  )
  // 物理打字与按键并用：先物理打一半再点软键——按键以输入框现文为基础追加（不吞已打的字）
  await page.fill('#p-fill', 'z')
  await page.click('#p-body .sk[data-sk="z"]')
  await check('物理打字与软键盘并用（点键不吞已打的字）', (await page.inputValue('#p-fill')) === 'zz')
  await check(
    '点键光标留在输入框 + 按键高亮反馈（局部更新，不整段重画）',
    (await page.evaluate(() => document.activeElement?.id)) === 'p-fill' &&
      (await page.evaluate(() => document.querySelector('#p-body .sk-hit') !== null)),
  )
  await page.click('#p-body .sk[data-sk="z"]') // 再点一键凑成错串 zzz
  await check('逐键追加进输入框', (await page.inputValue('#p-fill')) === 'zzz')
  await check('清空键随草稿点亮（实时置灰随输入框现文走）', (await page.locator('#p-clear[disabled]').count()) === 0)
  await page.click('#p-submit')
  await check('软键盘拼错进 wrong 归因（判错横幅，与打字同口径）', await page.isVisible('#p-body .banner.bad'))
  await check('判错后错串保留', (await page.inputValue('#p-fill')) === 'zzz')
  await check('再试一次 / 看解析出口出现（三式统一）', (await page.isVisible('#p-retry')) && (await page.isVisible('#p-reveal')))
  await page.click('#p-body .sk-back') // ⌫ 删末字符（错串可删改）
  await check('⌫ 删末字符（错串可删改）', (await page.inputValue('#p-fill')) === 'zz')

  // 清空键（input-button-improve 票三档统一 clearDraft）：软键盘档草稿一体清，随空串回落置灰
  await page.click('#p-clear')
  await check(
    '清空键清净草稿并随空串回落置灰',
    (await page.inputValue('#p-fill')) === '' && (await page.locator('#p-clear[disabled]').count()) === 1,
  )
  await page.fill('#p-fill', 'zz') // 还原草稿给下游光标模型块（现文 'zz'；引擎草稿由下块软键 base 重新同步）

  // 光标模型（fill-edit-ux 02 票）：点按输入框定位光标；字符写入光标处；⌫ 删光标前一字符（非恒删末尾）。
  // 末态回到 zz，下游（跨方式切换 / 点选构造接管）期望不变
  await page.locator('#p-fill').click({ position: { x: 2, y: 10 } }) // 点按左端（10px 内边距内）：光标定位 0
  await check(
    '点按输入框定位光标（真实文本框模型）',
    (await page.evaluate(() => document.getElementById('p-fill')?.selectionStart)) === 0,
  )
  await page.click('#p-body .sk[data-sk="a"]') // 光标 0 处写入：zz → azz（非恒追加末尾）
  await check('字符写入光标处（首部插入）', (await page.inputValue('#p-fill')) === 'azz')
  await page.click('#p-body .sk-back') // ⌫ 删光标前一字符（写入后光标在 1，删 a）：azz → zz
  await check('⌫ 删光标前一字符（删写入位前字，非恒删末尾）', (await page.inputValue('#p-fill')) === 'zz')

  // 方向键 ←/→（fill-edit-ux 05 票）：功能行前两位，纯 DOM 光标移动不经引擎（光标是渲染间隙的
  // DOM 态，答案串零变化）。进块光标在 0（上块 ⌫ 删净后）：先验行首边界，再验逐格移动与串尾
  // 边界，末态回光标 0 交下游速插块
  await page.click('#p-body [data-sk-arrow="left"]') // 行首边界：原地不动
  await check(
    '← 在行首边界原地不动（光标 0 不越界）',
    (await page.evaluate(() => document.getElementById('p-fill')?.selectionStart)) === 0,
  )
  await page.click('#p-body [data-sk-arrow="right"]') // 0 → 1
  await check(
    '→ 单击右移一格（0 → 1）',
    (await page.evaluate(() => document.getElementById('p-fill')?.selectionStart)) === 1,
  )
  await page.click('#p-body [data-sk-arrow="right"]') // 1 → 2（到串尾）
  await page.click('#p-body [data-sk-arrow="right"]') // 串尾边界：原地不动
  await check(
    '→ 在串尾边界原地不动（光标停串长 2）',
    (await page.evaluate(() => document.getElementById('p-fill')?.selectionStart)) === 2,
  )
  await page.click('#p-body [data-sk-arrow="left"]') // 2 → 1
  await page.click('#p-body [data-sk-arrow="left"]') // 1 → 0（末态交下游速插块：光标 0）
  await check(
    '← 单击左移一格逐格回行首（2 → 1 → 0）且移动零字变（答案串仍 zz）',
    (await page.evaluate(() => document.getElementById('p-fill')?.selectionStart)) === 0 &&
      (await page.inputValue('#p-fill')) === 'zz',
  )

  // 原形速插（fill-edit-ux 03 票）：软键盘档按钮在场；此刻光标在 0——点一下原形写进首部（非恒末尾追加）
  const givenWord = ((await page.textContent('#p-body .given-word')) ?? '').trim()
  await page.click('#p-insert-given')
  await check('速插把原形写入光标处（首部插入，非恒末尾追加）', (await page.inputValue('#p-fill')) === `${givenWord}zz`)
  await check(
    '速插后光标停在插入内容之后 + 焦点留在输入框（mousedown 不抢焦点纪律）',
    (await page.evaluate(() => document.getElementById('p-fill')?.selectionStart)) === givenWord.length &&
      (await page.evaluate(() => document.activeElement?.id)) === 'p-fill',
  )
  await page.click('#p-insert-given') // 可重复按：光标已后移，第二份插在其后
  await check('速插可重复按（再按再插一份，不覆盖已有内容）', (await page.inputValue('#p-fill')) === `${givenWord}${givenWord}zz`)
  // 还原草稿给下游（跨方式切换 / 点选构造接管）：物理打字不写引擎草稿（单向同步），
  // 只能走真实机制——连按 ⌫ 把两份原形与 zz 逐字符删回 'zz'（顺带压 ⌫ 的中段删除路径）
  for (let i = 0; i < 2 * givenWord.length; i++) await page.click('#p-body .sk-back')
  await check('速插产物可被 ⌫ 逐字符删净还原', (await page.inputValue('#p-fill')) === 'zz')

  // 切换器 → 打字（input-button-improve 票方式循环按钮：soft → build → type 两跳）：
  // 草稿跨方式共享不丢；切换即写回档案设置（与设置页同一字段，一个状态源）。
  // 验证写回走设置页 tab（纯视图切换，不进选择页——重进档案会作废会话）
  await page.click('#p-cycle-mode') // 软键盘 → 点选构造
  await page.click('#p-cycle-mode') // 点选构造 → 打字
  await check(
    '切到打字：只渲染输入框（无键盘无拼装区）、草稿不丢',
    (await page.locator('#p-body .softkb, #p-body .build-zone').count()) === 0 &&
      (await page.inputValue('#p-fill')) === 'zz',
  )
  await check('打字档速插按钮在场（三档恒显）', await page.isVisible('#p-insert-given'))
  await page.click('[data-view="view-settings"]')
  await check('切换器写回档案设置（设置页同一字段选中打字）', await page.isVisible('#set-fillmode .seg-btn.on:has-text("打字")'))
  await page.click('[data-view="view-practice"]')
  await check('回练习页会话仍在（同题同草稿同方式）', (await page.inputValue('#p-fill')) === 'zz')

  // 切档草稿跟随（input-button-improve 票）：打字档物理打字不入引擎草稿，切档时壳交现文同步——切档不丢字
  await page.fill('#p-fill', 'zzq')
  await page.click('#p-cycle-mode') // 打字 → 软键盘（循环绕回首档）
  await check(
    '切档草稿跟随：打字档现文（引擎未见过的物理打字）带到软键盘档',
    (await page.inputValue('#p-fill')) === 'zzq',
  )
  await page.click('#p-body .sk-back') // ⌫ 删 q：草稿回 'zz'（引擎同步路径，交下游点选构造块）
  await check('⌫ 删末字符还原下游草稿', (await page.inputValue('#p-fill')) === 'zz')

  // 切换器 → 点选构造：拼装区机制照旧（04 票断言平移到本档）；点块重新接管草稿
  await page.click('#p-cycle-mode') // 软键盘 → 点选构造
  await check(
    '切到点选构造：拼装区出现、软键盘退场、草稿不丢',
    (await page.isVisible('#p-body .build-zone')) &&
      (await page.locator('#p-body .softkb').count()) === 0 &&
      (await page.inputValue('#p-fill')) === 'zz',
  )
  await check('点选构造档速插按钮在场（input-button-improve 票三档恒显）', await page.isVisible('#p-insert-given'))
  await check('⌫ 退格空序列置灰（icon-only，贴拼块行）', (await page.locator('#p-back[disabled]').count()) === 1)
  // build 档速插走词块本币（input-button-improve 票）：等效点原形块（居首）追加进块序列——非文本插入（会被下次点块吞）
  await page.click('#p-insert-given')
  await check('build 档速插追加原形词块（折算串接管输入框）', (await page.inputValue('#p-fill')) === givenWord)
  await page.click('#p-back')
  await check('⌫ 退格撤掉速插块（回空草稿）', (await page.inputValue('#p-fill')) === '')
  await check(
    '拼装块按词性全量出（>3 块）且无答案高亮形态（防泄底）',
    (await page.locator('#p-body .bt[data-tile]').count()) > 3 &&
      (await page.locator('#p-body .bt.picked, #p-body .bt.hl').count()) === 0,
  )
  await page.locator('#p-body .bt[data-tile]:not([disabled])').first().click() // 原形块（居首，恒可点）：点块重新接管
  const tookOver = await page.inputValue('#p-fill')
  await check('点块重新接管草稿（软键盘草稿让位块折算串）', tookOver !== 'zz' && tookOver.trim().length > 0)
  await page.locator('#p-body .bt-func:not([disabled]), #p-body .bt-word:not([disabled])').nth(1).click() // 再点一个功能词/整词块
  const builtVal = await page.inputValue('#p-fill')
  await check('点块折算进输入框，多词块自动带空格', builtVal.includes(' ') && builtVal.trim().length > 0)
  await page.click('#p-submit')
  await check('点选拼错的串提交可见归因（判错横幅，同口径）', await page.isVisible('#p-body .banner.bad'))
  await page.click('#p-back') // ⌫ 退格删末块
  await check('⌫ 退格删末块（输入框随之收敛为单块）', !(await page.inputValue('#p-fill')).includes(' '))
  await page.click('#p-clear') // 清空重拼
  await check('清空后输入框为空（草稿一并清）', (await page.inputValue('#p-fill')) === '')

  // 切回打字档（方式循环一跳：点选构造 → 打字；循环序 soft → build → type → soft）：先判错（zzz 必错），有输入框的方式保留「再试一次」，再走「直接看解析」
  await page.click('#p-cycle-mode')
  await page.fill('#p-fill', 'zzz')
  await page.click('#p-submit')
  await check('判错横幅出现', await page.isVisible('#p-body .banner.bad'))
  await check(
    '其余方式焦点纪律不变（判错刚发生焦点回落输入框，04 票语义）',
    (await page.evaluate(() => document.activeElement?.id)) === 'p-fill',
  )
  await check('再试一次 / 看解析出口出现', (await page.isVisible('#p-retry')) && (await page.isVisible('#p-reveal')))
  await page.click('#p-reveal')
  await check('解析出现并点名考点（讲解时才留）', await page.isVisible('#p-body .tag.kp'))
  await check('题目 resolved 后速插按钮随输入框一并退场', (await page.locator('#p-insert-given').count()) === 0)
  const blankText = (await page.textContent('#p-body .blank')) ?? ''
  await check('解析后空格展示正确形式', blankText.trim().length > 0)
  // 解析组装（06 票）：档位标签 + 相关速查 mini（hl 行，答完即解锁）+ 打开速查表入口
  // 档位标签两态：图解档渲染 .tag.hard、线索档渲染 .tag.neutral（抽到哪档由浏览器 rng 定，两态都合法）
  await check(
    '解析带档位标签（图解/线索档）',
    (await page.isVisible('#p-body .explain .tag.hard:has-text("图解档")')) ||
      (await page.isVisible('#p-body .explain .tag.neutral:has-text("线索档")')),
  )
  await check('解析内嵌相关速查 mini 且引用行高亮', (await page.locator('#p-body .cheat-mini tr.hl').count()) > 0)
  await page.click('#p-body .explain [data-cheat]')
  await check('解析里的打开速查表按钮开全表浮层', await page.isVisible('#cheat-modal'))
  await page.keyboard.press('Escape')
  await check('Esc 关闭浮层回到解析', !(await page.isVisible('#cheat-modal')))
  await page.click('#p-next')
  await check('推进到下一题', await page.isVisible('#p-body .q-status:has-text("第 2 /")'))

  // 7.9 全流程要「答一题含拦截」：首题没拦到（首点恰为正确词性）就答下一题再试（最多四题）
  let practiceDone = 1 // 今日练动态计数：第 7 段已答完 1 题，重试每答一题 +1（8.8 首页断言按此核对）
  for (let extra = 0; extra < 3 && !sawIntercept; extra++) {
    sawIntercept = (await completePracticeQuestion(page, seenHttp)) || sawIntercept
    practiceDone += 1
    if (!sawIntercept && extra < 2) await page.click('#p-next')
  }
  await check('完整答完练习题且见过拦截卡（词性拦截）', sawIntercept)

  // 8. 设置页机制（07 票）：范围树默认全部、组头半选、清空守卫提示、档位按钮
  await page.click('[data-view="view-settings"]')
  await check('设置页范围摘要默认全部', await page.isVisible('#scope-summary:has-text("29 / 29 个考点")'))
  const firstLeaf = page.locator('#scope-tree .leaf input').first()
  await firstLeaf.uncheck()
  await check('取消一个叶子后摘要递减', await page.isVisible('#scope-summary:has-text("28 / 29 个考点")'))
  const firstGroupChk = page.locator('#scope-tree .gchk').first()
  await check('组头转半选（indeterminate）', await firstGroupChk.evaluate((el) => el.indeterminate))
  await firstGroupChk.click() // 半选 → 全选（反转规则在引擎）
  await check('组头点回全选', await firstGroupChk.evaluate((el) => el.checked && !el.indeterminate))
  await page.click('#scope-none')
  await check('全不选出现空范围守卫提示', await page.isVisible('#scope-empty'))
  await check('空范围摘要为 0', await page.isVisible('#scope-summary:has-text("0 / 29 个考点")'))
  await page.click('#scope-all')
  await check('全选恢复 29 / 29', await page.isVisible('#scope-summary:has-text("29 / 29 个考点")'))
  await page.click('#set-pcount .seg-btn[data-v="5"]')
  await check('练习题数档位选中 5', await page.isVisible('#set-pcount .seg-btn.on[data-v="5"]'))
  await check('档位保存提示出现', await page.isVisible('#toast:has-text("已保存")'))

  // 8.1 第 3 步输入方式（soft-keyboard 01/02 票）：三档 seg 机制 + 换档持久化。
  // 练习页切换器 7 段最后停在「打字」——此处设置页应选中打字（切换器写回档案设置的持久化证据）。
  // 随后换到「点选构造」不还原——8.9 导入旧备份（无 fillMode 键）后设置页应回落软键盘，
  // 换档值非出厂默认才能证明回落真的发生了（而不是本来就停在软键盘）
  await check('设置页与练习切换器同一字段（7 段切到打字已写回）', await page.isVisible('#set-fillmode .seg-btn.on:has-text("打字")'))
  await check('输入方式注文案出自引擎', await page.isVisible('#set-fillmode-note:has-text("测验保持打字")'))
  await page.click('#set-fillmode .seg-btn:has-text("点选构造")')
  await check('点选构造可选中', await page.isVisible('#set-fillmode .seg-btn.on:has-text("点选构造")'))
  await page.click('#chip') // 重进档案验证持久化（重进作废挂着的练习会话——8.4 本就要重开新组）
  await page.waitForTimeout(200)
  await page.click('.profile-card')
  await page.click('[data-view="view-settings"]')
  await check('重进档案后输入方式仍保持', await page.isVisible('#set-fillmode .seg-btn.on:has-text("点选构造")'))

  // 8.4 拼装通过路径（04 票；question-db 12 票改法）：内置终库 600 题下三单叶不再是唯一题，
  //     确定性改由「导入已知答案的单题库」承载——smoke3（go → goes）→ 第 3 步点原形块再点
  //     -es 块提交即正确答案，驱动「点选拼出正确答案提交通过」；用完恢复内置题库。
  //     7.9 段的练习会话还挂着（未推进），重进档案作废后再开新组，导入的题库才生效
  await page.click('#scope-none')
  // 动词组默认收起（范围树只展开第 0 组）：先展开再勾叶子，否则 input 不可见。
  // 按组头精确过滤——子串会撞「人称代词 / 动名词」的叶子
  await page
    .locator('#scope-tree .tree-group')
    .filter({ has: page.locator('.glabel b', { hasText: '动词' }) })
    .locator('.chev')
    .click()
  await page.locator('#scope-tree .leaf input[data-leaf="三单（主谓一致）"]').check()
  await page.setInputFiles('#bank-import-file', singleBankPath)
  await page.waitForSelector('#confirm-modal #cf-title:has-text("导入这份题库")', { state: 'visible', timeout: 3000 })
  await page.click('#cf-ok')
  await check('单题库导入生效（拼装路径确定性锚）', await page.isVisible('#toast:has-text("已导入题库")'))
  await page.click('#chip')
  await page.click('.profile-card')
  await page.waitForTimeout(200)
  await page.click('[data-view="view-practice"]')
  await page.click('#p-start')
  await completeStep1(page, { icptChecked: true }) // 第 1 步点到推进（拦截核验已在第 7 段做过）
  await completeStep2(page) // 第 2 步逐项即判：点满自动进第 3 步
  // 重进练习停在最后用的方式（02 票：切换器写回的档案默认随新组生效；循环按钮 aria 随档）
  await check(
    '重进练习停在最后用的方式（点选构造档）',
    ((await page.getAttribute('#p-cycle-mode', 'aria-label')) ?? '').includes('点选构造'),
  )
  await check(
    '其余方式焦点纪律不变（刚进第 3 步焦点落在输入框，04 票语义）',
    (await page.evaluate(() => document.activeElement?.id)) === 'p-fill',
  )
  await page.locator('#p-body .bt[data-tile]:not([disabled])').first().click() // 原形块（居首）go
  await page.locator('#p-body .bt[data-tile]:not([disabled])', { hasText: /^-es$/ }).click() // -es → goes
  await page.click('#p-submit')
  await check('点选拼出正确答案提交通过（解析出现）', await page.isVisible('#p-body .explain .tag.kp'))
  practiceDone += 1 // 今日练动态计数：本节又答完一题（8.8 首页断言按此核对）
  await page.click('[data-view="view-settings"]') // 恢复内置题库与全范围，后续测验组卷不受影响
  await page.click('#bank-restore')
  await page.waitForSelector('#confirm-modal #cf-title:has-text("恢复内置题库")', { state: 'visible', timeout: 3000 })
  await page.click('#cf-ok')
  await page.click('#scope-all')
  await check('全选恢复 29 / 29', await page.isVisible('#scope-summary:has-text("29 / 29 个考点")'))

  // 8.5 测验闭环（08 票）：锁定 → 实时已答 → 门禁 → 计时起停/冻结 → 交卷出分 → 解锁
  await page.click('[data-view="view-quiz"]')
  await check('测验页显示开始入口', await page.isVisible('#q-start'))
  await check('开考前速查表按钮可点', !(await page.locator('#btn-cheat-top').isDisabled()))
  await page.click('#q-start')
  await check('卷面题卡出现（连续作答）', await page.isVisible('#q-body .quiz-card'))
  await check('作答期无考点标签', !(await page.isVisible('#q-body .tag.kp')))
  await check('卷面所给词升出醒目层（fill-edit-ux 01 票）', await page.isVisible('#q-body .quiz-card .given-word'))
  await check(
    '测验卷面无切换器无软键盘无拼装区（纯打字不变，soft-keyboard 02 票边界）',
    (await page.locator('#q-body .build-zone, #q-body .bt[data-tile], #q-body .softkb, #q-body .sk, #q-body [data-fillmode]').count()) === 0,
  )
  await check('测验中速查表按钮置灰', await page.locator('#btn-cheat-top').isDisabled())
  await check('锁定标签可见', await page.isVisible('#q-lock:has-text("锁定")'))
  await check('建议用时提示出现', await page.isVisible('#q-suggest:has-text("建议用时")'))
  await check('计时器走动', await page
    .waitForFunction(() => document.getElementById('q-timer')?.textContent !== '00:00', null, { timeout: 4000 })
    .then(() => true, () => false))
  await check('未答完交卷禁用', await page.locator('#q-submit').isDisabled())
  await check('差额说明出现', await page.isVisible('#q-submit-note:has-text("还差")'))

  const fills = page.locator('.fill-inline')
  const quizN = await fills.count()
  await fills.nth(0).fill('zzz')
  await check('答题卡格子点亮', await page.isVisible('#q-sheet .cell.answered'))
  await check('已答计数实时推进', await page.isVisible('#q-answered:has-text("已答 1 /")'))
  for (let i = 1; i < quizN; i++) await fills.nth(i).fill('zzz')
  await check('答完全部后交卷解锁', !(await page.locator('#q-submit').isDisabled()))
  await check('答完说明切换', await page.isVisible('#q-submit-note:has-text("可以交卷")'))

  // 计时按引擎起点连续累计：离开视图期间不暂停、回视图后不回退（考试语义）
  await page.click('[data-view="view-home"]')
  const beforeLeave = toSec(await page.textContent('#q-timer'))
  await page.waitForTimeout(1300)
  await page.click('[data-view="view-quiz"]')
  await check('离开视图期间计时照算（不暂停不回退）', toSec(await page.textContent('#q-timer')) >= beforeLeave + 1)

  await page.click('#q-submit')
  await check('交卷出分（分数 + 对/题数 + 用时）', await page.isVisible('#q-body .hero-side:has-text("答对")'))
  await check('复盘行齐卷面题数', (await page.locator('#q-body .rrow').count()) === quizN)
  await check('交卷后速查表解锁', !(await page.locator('#btn-cheat-top').isDisabled()))
  await check('解锁标签切换', await page.isVisible('#q-lock:has-text("已解锁")'))
  const frozen = await page.textContent('#q-timer')
  await page.waitForTimeout(1300)
  await check('交卷后计时冻结', (await page.textContent('#q-timer')) === frozen)
  await check('重新测验入口出现', await page.isVisible('#q-again'))

  // 8.6 复盘讲解（10 票）：错题默认展开（本卷全错）、行可点收起/再展开；讲解带考点与相关速查 mini
  await check('复盘行默认全部展开（错题展开态）', (await page.locator('#q-body .rv-detail:not([hidden])').count()) === quizN)
  await check('复盘讲解带考点标签（讲解时才出现）', (await page.locator('#q-body .rv-detail .tag.kp').count()) === quizN)
  await check('复盘按题内嵌相关速查 mini', (await page.locator('#q-body .cheat-mini').count()) === quizN)
  await check('错题行头带错因短标签', (await page.locator('#q-body .rrow .err-tag').count()) === quizN)
  const firstRow = page.locator('#q-body .rrow').first()
  await firstRow.click()
  await check('点复盘行收起该行讲解', (await page.locator('#q-body .rv-detail:not([hidden])').count()) === quizN - 1)
  await check('收起后行尾提示「展开」', (await firstRow.locator('.chev').textContent()) === '▾ 展开')
  await firstRow.click()
  await check('再点重新展开', (await page.locator('#q-body .rv-detail:not([hidden])').count()) === quizN)
  await page.click('#q-body [data-cheat]')
  await check('复盘里的速查表入口开全表浮层', await page.isVisible('#cheat-modal .cheat-g'))
  await page.keyboard.press('Escape')
  await check('Esc 关闭浮层回到复盘', !(await page.isVisible('#cheat-modal')))
  await page.click('#btn-cheat-top')
  await check('交卷后顶栏速查表可打开全表', await page.isVisible('#cheat-modal .cheat-g'))
  await page.keyboard.press('Escape')
  await page.click('#q-tobook')
  await check('「去看错题本」导航到错题本页', await page.isVisible('#view-wrongbook'))
  await page.click('[data-view="view-quiz"]')
  await check('回到测验页复盘仍在', (await page.locator('#q-body .rrow').count()) === quizN)
  // 8.7 错题本（11 票）：判错的题自动入本——badge、双维度视图、当日不可重做、只练确认（机制面）
  await page.click('[data-view="view-wrongbook"]')
  check('错题本 tab badge 出现', await page.isVisible('#wb-badge'))
  const queueRows = await page.locator('#wb-queue .queue-row').count()
  check('badge 数与队列条目一致（同源）', Number((await page.textContent('#wb-badge')) ?? '') === queueRows)
  check('队列条目不少于卷面错题数', queueRows >= quizN)
  check('当日错题给隔天说明（不出重做按钮）', await page.isVisible('#wb-queue .wb-gate'))
  check('队列行无重做按钮', (await page.locator('#wb-queue .wb-redo').count()) === 0)
  check('按考点分组出现分组卡', (await page.locator('#wb-point .group').count()) > 0)
  await page.click('#wb-toggle [data-wb="word"]')
  check('切到按单词列表出表格', await page.isVisible('#wb-word .wb-table'))
  check('分组视图随之隐藏', !(await page.isVisible('#wb-point .group')))
  await page.click('#wb-toggle [data-wb="point"]')
  check('切回按考点分组', await page.isVisible('#wb-point .group'))
  await page.locator('#wb-point .only-this').first().click()
  check('只练这个考点弹确认框', await page.isVisible('#confirm-modal'))
  await page.click('#cf-ok')
  check('确认后以临时范围进入练习（横幅出现）', await page.isVisible('#p-temp-banner'))
  check('临时范围横幅点名仅本次生效', await page.isVisible('#p-temp-banner:has-text("仅本次")'))

  // 8.8 首页摘要刷新与大入口直达（13 票）：练习/测验做完后回首页即刷新；大入口直接开组/开卷
  await page.click('[data-view="view-home"]')
  await check('回首页摘要出今日两块', (await page.locator('#home-tiles .tile .t-label:has-text("今日练")').count()) === 1)
  await check('空态行隐去', !(await page.isVisible('#home-today-empty')))
  // 今日练按 7.9 的实际答题数动态核对（拦截重试会多答练习题，不能写死 1 题）
  await check(
    '今日练 = 练习全部答完 + 测验整卷（练习后回首页即刷新）',
    await page.isVisible(`#home-tiles .tile:has-text("今日练") .t-val:has-text("${practiceDone + quizN}")`),
  )
  await check('错题本小入口 badge 出现', await page.isVisible('#home-wb-badge'))
  await page.click('#home-go-practice')
  await check('练习大入口直达开组（题卡出现）', await page.isVisible('#p-body .q-card'))
  await check('直达落在练习视图', await page.isVisible('#view-practice:not([hidden])'))
  await page.click('[data-view="view-home"]')
  await page.click('#home-go-quiz')
  await check('测验大入口直达开卷（卷面出现）', await page.isVisible('#q-body .quiz-card'))
  await check('直达落在测验视图', await page.isVisible('#view-quiz:not([hidden])'))

  // 8.9 学情报告与数据出口（14 票）：五节卡片、备份提醒常驻、导出刷新提醒、导入恢复机制。
  // （排在 13 票小节之后：本节的导入会覆盖学习记录——13 票的 badge / 今日摘要断言要先跑）
  await page.click('[data-view="view-report"]')
  check('报告页总体卡出现', await page.isVisible('#rep-overview'))
  check('薄弱考点卡出现', await page.isVisible('#rep-points'))
  check('错因分布卡出现', await page.isVisible('#rep-causes'))
  check('高频错词卡出现', await page.isVisible('#rep-words'))
  check('待重做卡出现', await page.isVisible('#rep-redo'))
  check('备份提醒常驻（未备份文案）', await page.isVisible('#rep-backup:has-text("还没备份过")'))
  await page.click('#rep-export-json')
  check('导出 JSON 备份后提醒更新为时间', await page.isVisible('#rep-backup:has-text("上次备份")'))
  check('导出成功提示出现', await page.isVisible('#toast:has-text("JSON 备份")'))
  await page.click('#rep-export-txt')
  check('文本报告导出提示出现', await page.isVisible('#toast:has-text("文本报告")'))
  // 题库导出（clean-ui-improve 05 票入口移设置页）：同一 vm.file → 下载机制；导出题库不刷新备份提醒
  const backupLabelBefore = await page.textContent('#rep-backup .rep-backup')
  await page.click('[data-view="view-settings"]')
  await page.click('#bank-export-json')
  check('题库导出提示出现', await page.isVisible('#toast:has-text("题库 JSON")'))
  await page.click('[data-view="view-report"]')
  check(
    '导出题库后备份提醒原样不动（不当作备份）',
    (await page.textContent('#rep-backup .rep-backup')) === backupLabelBefore,
  )
  // 导入恢复：选文件 → 引擎文案的确认框 → 确认后范围恢复为备份里的 1 个考点
  await page.setInputFiles('#rep-import-file', backupPath)
  // 文件读取是异步的（file.text()）：等确认框出现而不是立即断言
  await page.waitForSelector('#confirm-modal #cf-title:has-text("导入备份")', { state: 'visible', timeout: 3000 })
  check('导入前确认框出现', await page.isVisible('#confirm-modal'))
  await page.click('#cf-ok')
  check('导入成功提示出现', await page.isVisible('#toast:has-text("已导入恢复")'))
  await page.click('[data-view="view-settings"]')
  check('导入恢复的范围生效', await page.isVisible('#scope-summary:has-text("1 / 29 个考点")'))
  // 旧备份无 fillMode 键（soft-keyboard 01 票）：读档回落软键盘——8.1 的换档值随导入被覆盖
  check('旧备份无输入方式键回落软键盘', await page.isVisible('#set-fillmode .seg-btn.on:has-text("软键盘")'))

  // 8.95 题库导入（06 票）：导入即校验的两条路径 + 打开应用优先加载 + 恢复内置。
  // （排在 8.9 之后；clean-ui-improve 05 票起题库卡在设置页——本节以「恢复内置」收尾，净效果回到内置题库）
  await page.click('[data-view="view-settings"]')
  // 失败路径：结构性阻断 → 校验报告视图呈现、不过不落库
  await page.setInputFiles('#bank-import-file', badBankPath)
  // 文件读取是异步的（file.text()）：等校验报告出现而不是立即断言
  await page.waitForSelector('#bank-import-report', { state: 'visible', timeout: 3000 })
  check('坏题库：校验报告出现（不过不落库）', await page.isVisible('#bank-import-report:has-text("校验未过")'))
  check('坏题库：报告点名具体阻断问题', await page.isVisible('#bank-import-report:has-text("范围树缺少规格组")'))
  check('坏题库：来源行仍为内置题库', await page.isVisible('#set-bank .bank-source:has-text("内置题库 · 600 题")'))
  // 成功路径：题级全过（bank 级只提示）→ 确认框 → 落库生效
  await page.setInputFiles('#bank-import-file', goodBankPath)
  await page.waitForSelector('#confirm-modal #cf-title:has-text("导入这份题库")', { state: 'visible', timeout: 3000 })
  check('好题库：校验通过才出确认框（文案带形态提示口径）', await page.isVisible('#confirm-modal #cf-body:has-text("形态提示")'))
  await page.click('#cf-ok')
  check('导入成功提示出现', await page.isVisible('#toast:has-text("已导入题库")'))
  check('来源行切换为导入的题库', await page.isVisible('#set-bank .bank-source:has-text("导入的题库 · 2 题")'))
  check('bank 级形态提示常驻题库卡（不阻断）', await page.isVisible('#set-bank .note:has-text("形态提示")'))
  // 重开应用：优先加载导入的题库
  await page.reload({ waitUntil: 'load' })
  await page.click('.profile-card:has-text("小林")')
  await page.click('[data-view="view-settings"]')
  check('重新打开优先加载导入的题库', await page.isVisible('#set-bank .bank-source:has-text("导入的题库 · 2 题")'))
  // 恢复内置题库（同样先确认）
  await page.click('#bank-restore')
  await page.waitForSelector('#confirm-modal #cf-title:has-text("恢复内置题库")', { state: 'visible', timeout: 3000 })
  await page.click('#cf-ok')
  check('恢复内置成功提示', await page.isVisible('#toast:has-text("已恢复内置题库")'))
  check('来源行回到内置题库', await page.isVisible('#set-bank .bank-source:has-text("内置题库 · 600 题")'))
  check('恢复入口随内置生效消失', !(await page.isVisible('#bank-restore')))

  // 8.10 方法页（15 票）：三要素齐；速查表与浮层同源同渲染（同一数据、同一渲染函数）。
  // （排在 8.9 之后：方法页无档案数据依赖，与导入恢复互不影响）
  await page.click('[data-view="view-method"]')
  await check('方法页总纲三卡出现（判词性/定考点/套规则）', (await page.locator('#view-method .step3').count()) === 3)
  const methodCards = await page.locator('#method-cheat .cheat-card').count()
  await check('方法页速查表渲染全部词性分组（9 组）', methodCards === 9)
  await check(
    '方法页图解例题带成分着色句与图例（拦截卡同形态）',
    (await page.isVisible('#method-example .sentence.parts')) && (await page.isVisible('#method-example .pc-legend')),
  )
  await check('例题空格展示正确形式（讲解形态）', await page.isVisible('#method-example .pc-blank b:has-text("beautiful")'))
  await check('例题三步走查齐（判词性/定考点/定形式）', (await page.locator('#method-example .demo-steps li').count()) === 3)
  await check('例题跨页导览尾注退场（clean-ui-improve 04 票）', (await page.locator('#method-example .note').count()) === 0)
  await page.click('#btn-cheat-method')
  await check('方法页按钮打开同一速查浮层', await page.isVisible('#cheat-modal .cheat-g'))
  await check(
    '浮层与方法页速查表同源同渲染（分组卡数一致）',
    (await page.locator('#cheat-modal .cheat-card').count()) === methodCards,
  )
  await page.keyboard.press('Escape')
  await check('Esc 关闭浮层回到方法页', !(await page.isVisible('#cheat-modal')))

  // 9. 重载：仍从选择页开始（不自动进入上次档案），档案数据仍在；练习会话随刷新作废
  await page.reload({ waitUntil: 'load' })
  await check('重载仍从选择页开始', await page.isVisible('#view-pick'))
  await check('重载后档案仍在', await page.isVisible('.profile-card:has-text("小林")'))

  // 9.5 第二个档案不再出现首访引导（重载后新建 = 老档案语义；之前那次提示已落档）；
  // 建档即进入：新档案直接落首页（chip 显示新名字），回选择页卡片仍在
  await page.click('#pick-new')
  await page.fill('#pm-name', '小红')
  await page.click('#pm-ok')
  await page.waitForTimeout(200)
  await check('第二个档案创建后不再出现方法页引导', !(await page.isVisible('#onboard-modal')))
  await check('第二个档案建档即进入：落在首页且 chip 显示新档案', await page.isVisible('#view-home') && (await page.textContent('#chip')).includes('小红'))
  await page.click('#chip')
  await page.waitForTimeout(200)
  await check('第二个档案卡片出现', await page.isVisible('.profile-card:has-text("小红")'))

  await check('HTTP 段无 console/page 错误', consoleErrors.length === 0)

  // 10. 断网双击终验（15 票）：file:// 直开 dist 单文件产物（等价于断网双击），
  //     走核心全流程（选档案 → 完整答完一道练习题 → 交一张小卷出复盘）；
  //     全程追踪请求——任何非 file: 请求都算失败（产物必须零外部依赖）。
  const externalRefs = html.match(/(?:src|href)="https?:\/\/[^"]+"/g) ?? []
  await check('单文件产物无外部 src/href 引用（静态扫描）', externalRefs.length === 0)

  const offlineReqs = []
  const off = await browser.newPage({ viewport: { width: 1280, height: 800 } })
  off.on('request', (r) => offlineReqs.push(r.url()))
  off.on('pageerror', (e) => consoleErrors.push(`[offline] pageerror: ${e}`))
  off.on('console', (m) => {
    if (m.type() === 'error') consoleErrors.push(`[offline] console: ${m.text()}`)
  })
  try {
    await off.goto(pathToFileURL(DIST).href, { waitUntil: 'load' })
    await check('断网双击：加载即档案选择页', await off.isVisible('#view-pick'))

    // 建档 → 首访引导 → 看方法页（顺带覆盖断网路径上的三要素）→ 回选择页进入档案
    await off.click('#pick-new')
    await off.fill('#pm-name', '离线')
    await off.click('#pm-ok')
    await off.waitForTimeout(200)
    await check('断网：首访引导出现', await off.isVisible('#onboard-modal'))
    await off.click('#ob-view')
    await check('断网：看方法页——引导按钮导航到方法页', await off.isVisible('#view-method'))
    await check('断网：方法页三要素齐', (await off.locator('#view-method .step3').count()) === 3 && (await off.locator('#method-cheat .cheat-card').count()) === 9)
    await off.click('#chip')
    await off.click('.profile-card')
    await off.waitForTimeout(200)
    await check('断网：进入档案到首页', await off.isVisible('#view-home'))

    // 指定题试做（图解档-rework）：首页输入题目 id 直开一题；借固定题 b5-i3（hard，答案 driving）
    // 把「图解档解析成分分析走 parts 着色」在真机上全链路回归一遍（与题库数据耦合——换库需同步改此 id/答案）
    await off.fill('#home-probe-id', 'b5-i3')
    await off.click('#home-probe-go')
    await check('断网：指定题试做题卡直开', await off.isVisible('#p-body .q-card'))
    await check('断网：试做横幅随会话出现', await off.isVisible('#p-temp-banner:has-text("指定题试做")'))
    await completeStep1(off, { icptChecked: false })
    await completeStep2(off)
    await off.fill('#p-fill', 'driving') // 答对出 clean 解析
    await off.click('#p-submit')
    await check(
      '断网：图解档解析带成分图解（parts 着色句 + 判定依据）',
      (await off.isVisible('#p-body .diagram .sentence.parts')) && (await off.isVisible('#p-body .dg-why')),
    )
    // 会话复位：重进档案总是全新开始——下游流程仍从空练习入口起
    await off.click('#chip')
    await off.click('.profile-card')
    await off.waitForTimeout(200)

    // 完整答完一道练习题（点到对为止 → 判错 → 看解析；机制同第 7 段）。
    // 离线档案是全新档案：进题第 3 步应停在出厂默认软键盘（02 票「进题停在档案默认」的冒烟半边）
    await off.click('[data-view="view-practice"]')
    await off.click('#p-start')
    await check('断网：题卡出现（三步引导）', await off.isVisible('#p-body .q-card'))
    await completeStep1(off, { icptChecked: false })
    await completeStep2(off)
    await check(
      '断网：全新档案进题第 3 步停在出厂默认软键盘',
      ((await off.getAttribute('#p-cycle-mode', 'aria-label')) ?? '').includes('软键盘'),
    )
    for (let i = 0; i < 3; i++) await off.click('#p-body .sk[data-sk="z"]') // 软键盘逐键点错串（zzz）
    await off.click('#p-submit')
    await off.click('#p-reveal')
    await check('断网：完整答完一道练习题（出解析）', await off.isVisible('#p-body .tag.kp'))

    // 交一张小卷：全答 → 交卷出分 → 复盘行
    await off.click('[data-view="view-quiz"]')
    await off.click('#q-start')
    const offFills = off.locator('.fill-inline')
    const offN = await offFills.count()
    for (let i = 0; i < offN; i++) await offFills.nth(i).fill('zzz')
    await off.click('#q-submit')
    await check('断网：交卷出复盘（行数齐卷面）', (await off.locator('#q-body .rrow').count()) === offN)

    // 本地持久化在 file:// 下可用：重载后档案仍在（数据没丢）
    await off.reload({ waitUntil: 'load' })
    await check('断网：重载后档案仍在（file:// localStorage 可用）', await off.isVisible('.profile-card:has-text("离线")'))
  } finally {
    await off.close()
  }
  await check('断网全程零外部请求（全部 file:）', offlineReqs.every((u) => u.startsWith('file:')))
  if (offlineReqs.some((u) => !u.startsWith('file:'))) {
    console.error('[smoke] 外部请求明细:', offlineReqs.filter((u) => !u.startsWith('file:')))
  }
  await check('断网段无 console/page 错误', consoleErrors.length === 0)
} catch (e) {
  failures.push(`异常中断: ${e}`)
} finally {
  if (failures.length > 0) {
    const shot = join(tmpdir(), 'word-form-smoke-failure.png')
    await page.screenshot({ path: shot, fullPage: true }).catch(() => {})
    console.error(`[smoke] 失败现场截图: ${shot}`)
  }
  await browser.close()
  server.close()
}

console.log(`[smoke] ${passed} 通过 / ${failures.length} 失败`)
for (const f of failures) console.error(`[smoke] 失败项: ${f}`)
process.exit(failures.length > 0 ? 1 : 0)
