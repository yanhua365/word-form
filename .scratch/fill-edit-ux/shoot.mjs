/**
 * 一次性截图脚本（fill-edit-ux 01 票终验用）：驱动到练习题面，拍普通句与标成分两种变体。
 * fill-edit-ux 03 票追加：推进到第 3 步，拍速插按钮三态（软键盘 / 打字 / build 隐藏）。
 * fill-edit-ux 04 票复用：拍键面改前（`04-before`）/ 改后（`04`）——只取 soft 张入库存证。
 * 用法：npm run build && node .scratch/fill-edit-ux/shoot.mjs <输出目录前缀>
 */
import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { resolve, join } from 'node:path'
import { chromium } from 'playwright-core'

const PREFIX = process.argv[2] ?? 'shot'
const DIST = resolve(process.cwd(), 'dist/index.html')
if (!existsSync(DIST)) {
  console.error('[shoot] 缺少 dist/index.html —— 先运行 npm run build')
  process.exit(1)
}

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
  return await chromium.launch({ headless: true })
}

const browser = await launch()
const page = await browser.newPage({ viewport: { width: 1280, height: 800 } })
try {
  await page.goto(BASE, { waitUntil: 'load' })
  await page.click('#pick-new')
  await page.fill('#pm-name', '小林')
  await page.click('#pm-ok')
  await page.waitForTimeout(200)
  const onboard = page.locator('#onboard-modal')
  if (await onboard.isVisible()) await page.click('#ob-skip')
  await page.click('.profile-card')
  await page.waitForTimeout(200)
  await page.click('[data-view="view-practice"]')
  await page.click('#p-start')
  await page.waitForSelector('#p-body .q-card')
  await page.locator('#p-body .q-card').screenshot({ path: `${PREFIX}-plain.png` })
  await page.click('#p-mark')
  await page.waitForTimeout(100)
  await page.locator('#p-body .q-card').screenshot({ path: `${PREFIX}-parts.png` })
  await page.click('#p-mark')
  await page.locator('#p-body .chip[data-pos]:not([disabled])').last().click() // 数词最稀有：大概率出拦截卡
  await page.waitForTimeout(300)
  if (await page.isVisible('#p-body .icpt')) {
    await page.locator('#p-body .icpt').screenshot({ path: `${PREFIX}-icpt.png` })
  } else {
    console.log('[shoot] 未拦到拦截卡（首点恰为正确词性），跳过 icpt 张')
  }

  // fill-edit-ux 03 票：推进到第 3 步（不预知题目：第 1 步点到 optlist 出现；第 2 步逐个单选试
  // 到进入填形式——被拦提交保留暂存集合，先取消遗留再换下一个），拍速插按钮三态
  for (let i = 0; i < 8 && !(await page.isVisible('#p-body .optlist')); i++) {
    await page.locator('#p-body .chip[data-pos]:not([disabled])').first().click()
  }
  const opts = page.locator('#p-body .opt[data-point]')
  const optN = await opts.count()
  for (let i = 0; i < optN && !(await page.isVisible('#p-fill')); i++) {
    for (let j = 0; j < optN; j++) {
      if (await opts.nth(j).evaluate((el) => el.classList.contains('on'))) await opts.nth(j).click()
    }
    await opts.nth(i).click()
    await page.click('#p-confirm')
  }
  const panel = page.locator('#p-body .step-panel').first()
  await page.waitForSelector('#p-insert-given')
  await page.click('#p-insert-given') // 点一下：输入框即现所给词——速插行为留证
  await panel.screenshot({ path: `${PREFIX}-soft.png` })
  await page.click('#p-fillmode [data-fillmode="type"]')
  await panel.screenshot({ path: `${PREFIX}-type.png` })
  await page.click('#p-fillmode [data-fillmode="build"]')
  await panel.screenshot({ path: `${PREFIX}-build.png` })
  await page.click('[data-view="view-quiz"]')
  await page.click('#q-start')
  await page.waitForSelector('#q-body .quiz-card')
  await page.locator('#q-body .quiz-card').first().screenshot({ path: `${PREFIX}-quiz.png` })
  console.log('[shoot] done')
} finally {
  await browser.close()
  server.close()
}
