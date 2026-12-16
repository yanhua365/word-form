/**
 * 内置题库生成器（question-db 12 票，ADR-0005）：读产线 master JSON，产出
 * src/data/questions.ts——程序只消费这个生成物，改题回产线改 JSON 后重跑本脚本。
 *
 * 用法：npm run qdb:gen [题库 JSON 路径]（缺省 .scratch/question-db/questions.json）
 *
 * JSON 自带的 scope / cheat 段不进产物——单源在 src/data/scope.ts / cheat.ts
 * （12 票已程序化核对逐字一致；JSON 段只为 bankio 导入自洽存在）。
 * 退出码：0 生成成功；1 数据不合外壳；2 读文件失败。
 */
import { readFileSync, writeFileSync } from 'node:fs'

const DEFAULT_BANK = '.scratch/question-db/questions.json'
const OUT = new URL('../src/data/questions.ts', import.meta.url)

const [bankPath = DEFAULT_BANK] = process.argv.slice(2)

let doc
try {
  doc = JSON.parse(readFileSync(bankPath, 'utf8'))
} catch {
  console.error(`读不到题库文件：${bankPath}（用法：npm run qdb:gen [题库 JSON 路径]）`)
  process.exit(2)
}

const questions = doc?.data?.questions
if (!Array.isArray(questions) || questions.length === 0) {
  console.error(`数据不合外壳（缺 data.questions 数组）：${bankPath}`)
  process.exit(1)
}
const ids = new Set()
for (const q of questions) {
  if (typeof q.id !== 'string' || !q.id.trim()) {
    console.error('存在缺 id 的题目，拒绝生成')
    process.exit(1)
  }
  if (ids.has(q.id)) {
    console.error(`题目 id 重复："${q.id}"，拒绝生成`)
    process.exit(1)
  }
  ids.add(q.id)
}

const header = `/**
 * 内置题库（question-db ${questions.length} 题终库，ADR-0005）——由 scripts/gen-bank.mjs 生成，勿手改。
 * 数据源：${bankPath}（产线 master；改题回产线改 JSON 后重跑 npm run qdb:gen）。
 * scope / cheat 不在本文件——单源在 src/data/scope.ts / cheat.ts（与 JSON 自带段
 * 逐字一致，question-db 12 票核对）。
 */
import type { QuestionRecord } from './types'

export const QUESTIONS: QuestionRecord[] = `

writeFileSync(OUT, header + JSON.stringify(questions, null, 2) + '\n', 'utf8')
console.log(`已生成 src/data/questions.ts：${questions.length} 题（id 唯一核过）`)
