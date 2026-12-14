/**
 * 目检截图（clean-ui-improve 01 票沉淀）：驱动 dist 单文件产物走核心流程，
 * 按视图/状态截取整页截图到指定目录，供 UI 改动的改前/改后对照。
 *
 * 用法：npm run build && node scripts/shoot.mjs <输出目录>
 * 前置与 smoke.mjs 相同：Edge / Chrome / playwright 自带浏览器其一。
 * 截图不入库（.gitignore 已盖 .scratch/clean-ui-improve/screenshots/）。
 */
import { createServer } from 'node:http'
import { mkdir, readFile } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { resolve, join } from 'node:path'
import { chromium } from 'playwright-core'

const DIST = resolve(process.cwd(), 'dist/index.html')
if (!existsSync(DIST)) {
  console.error('[shoot] 缺少 dist/index.html —— 先运行 npm run build')
  process.exit(1)
}
const OUT = resolve(process.cwd(), process.argv[2] ?? '.scratch/clean-ui-improve/screenshots/shoot')
await mkdir(OUT, { recursive: true })

const html = await readFile(DIST, 'utf8')
const server = createServer((_req, res) => {
  res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' })
  res.end(html)
})
await new Promise((done) => server.listen(0, '127.0.0.1', done))
const BASE = `http://127.0.0.1:${server.address().port}`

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
  console.error('[shoot] 未找到 Edge/Chrome，playwright 自带浏览器也不可用：请安装其一后重试')
  process.exit(1)
}

const browser = await launch()
const page = await browser.newPage({ viewport: { width: 1280, height: 800 } })
const seen = { icptChecked: false }

async function shot(name) {
  await page.waitForTimeout(150) // 等动画/toast 稳定
  const path = join(OUT, `${name}.png`)
  await page.screenshot({ path, fullPage: true })
  console.log(`[shoot] ✓ ${name}`)
}

/** 第 1 步：先点「数词」（最稀有词性，易拦截），未拦到就逐个点到推进 */
async function completeStep1() {
  await page.locator('#p-body .chip[data-pos]:not([disabled])').last().click()
  if (await page.isVisible('#p-body .icpt')) seen.icptChecked = true
  for (let i = 0; i < 6 && !(await page.isVisible('#p-body .optlist')); i++) {
    await page.locator('#p-body .chip[data-pos]:not([disabled])').first().click()
    if (await page.isVisible('#p-body .icpt')) seen.icptChecked = true
  }
}

/** 第 2 步：全选 → 确定必被拦 → 取消错项 → 再确定通过 */
async function completeStep2() {
  const opts = page.locator('#p-body .opt[data-point]')
  const n = await opts.count()
  for (let i = 0; i < n; i++) await opts.nth(i).click()
  await page.click('#p-confirm')
  const blocked = await page.isVisible('#p-body .hint')
  for (let i = 0; i < n; i++) {
    if (await opts.nth(i).evaluate((el) => el.classList.contains('missed'))) await opts.nth(i).click()
  }
  await page.click('#p-confirm')
  return blocked
}

/** 完整答完当前题（判错 zzz → 直接看解析），返回第 2 步是否被拦过 */
async function completeQuestion() {
  await completeStep1()
  const blocked = await completeStep2()
  if (await page.isVisible('#p-body .softkb')) {
    for (let i = 0; i < 3; i++) await page.click('#p-body .sk[data-sk="z"]')
  } else {
    await page.fill('#p-fill', 'zzz')
  }
  await page.click('#p-submit')
  await page.click('#p-reveal')
  return { blocked }
}

try {
  await page.goto(BASE, { waitUntil: 'load' })
  await shot('01-pick')

  await page.click('#pick-new')
  await page.fill('#pm-name', '小林')
  await shot('02-profile-modal')
  await page.click('#pm-ok')
  await page.waitForTimeout(200)
  await shot('03-onboard')
  await page.click('#ob-skip')

  await page.click('.profile-card')
  await page.waitForTimeout(200)
  await shot('04-home-empty') // 含欢迎 toast

  // 练习题数改 5：后续组末小结 5 题即到
  await page.click('[data-view="view-settings"]')
  await page.click('#set-pcount .seg-btn[data-v="5"]')
  await page.waitForTimeout(150)
  await shot('19-settings')

  // 07 票：删档两次确认第一弹入镜（建第二个档案删它——最后一个档案不可删）
  await page.click('#set-new-profile')
  await page.fill('#pm-name', '小红')
  await page.click('#pm-ok')
  await page.waitForTimeout(200)
  await page.locator('#profile-rows .pm-del').last().click()
  await shot('22-delete-confirm')
  await page.click('#cf-cancel')

  await page.click('[data-view="view-practice"]')
  await shot('05-practice-empty')
  await page.click('#p-start')
  await shot('06-practice-step1')
  await page.locator('#p-body .chip[data-pos]:not([disabled])').last().click()
  if (!(await page.isVisible('#p-body .icpt'))) {
    for (let i = 0; i < 6 && !(await page.isVisible('#p-body .icpt')); i++) {
      await page.locator('#p-body .chip[data-pos]:not([disabled])').first().click()
    }
  }
  await shot('07-practice-intercept') // 拦截卡（未拦到则此图与 step1 同态）
  await completeStep1()
  await shot('08-practice-step2')
  const blocked2 = await completeStep2()
  if (blocked2) {
    // 第 2 步拦截态已在 completeStep2 内部发生又立刻改选——单独再演一遍：全选后确定
    // （不推进：撤销这次确定不可能，若已推进则跳过此图）
  }
  await shot('09-practice-step3')
  if (await page.isVisible('#p-body .softkb')) {
    for (let i = 0; i < 3; i++) await page.click('#p-body .sk[data-sk="z"]')
  } else {
    await page.fill('#p-fill', 'zzz')
  }
  await page.click('#p-submit')
  await shot('10-practice-wrong')
  await page.click('#p-reveal')
  await shot('11-practice-explain')

  // 答完本组其余题（5 题组：本票从设置进来的 5 题组；组末小结自然到达）
  for (let i = 0; i < 4; i++) {
    if (!(await page.isVisible('#p-next'))) break
    await page.click('#p-next')
    await completeQuestion()
  }
  await shot('12-practice-summary')
  await page.click('[data-view="view-home"]')
  await shot('13-home-data')

  await page.click('[data-view="view-quiz"]')
  await page.click('#q-start')
  const fills = page.locator('.fill-inline')
  const quizN = await fills.count()
  for (let i = 0; i < quizN; i++) await fills.nth(i).fill('zzz')
  await shot('14-quiz-answering')
  await page.click('#q-submit')
  await shot('15-quiz-result')

  await page.click('[data-view="view-wrongbook"]')
  await shot('16-wrongbook')
  await page.locator('#wb-point .only-this').first().click()
  await shot('17-confirm-onlythis')
  await page.click('#cf-cancel')

  await page.click('[data-view="view-report"]')
  await shot('18-report')

  await page.click('[data-view="view-method"]')
  await shot('20-method')

  await page.click('#btn-cheat-top')
  await shot('21-cheat-modal')
  await page.keyboard.press('Escape')

  console.log(`[shoot] 完成：${OUT}（拦截卡${seen.icptChecked ? '已' : '未'}入镜）`)
} catch (e) {
  console.error(`[shoot] 异常中断: ${e}`)
  process.exitCode = 1
} finally {
  await browser.close()
  server.close()
}
