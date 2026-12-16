/**
 * 题库迁移：pos 语义翻转（question-db 13 票，ADR-0006）
 * —— pos 从「所给原形词性」翻转为「空格处需要的词性」，旧值迁入新字段 givenPos。
 *
 * 翻转名单 = 13 票逐题过句面人工复核的显式 id 表（判断依据见 issues/13 Comments）；
 * 叶子规则（形容词变副词 / 修饰实义动词 → 副词）与 id 表交叉校验，防漏防错。
 * 幂等：已在 v2 形状（题含 givenPos）时直接退出，不重复改写。
 *
 * 用法：node scripts/qdb-migrate-pos.mjs [题库 JSON 路径]（缺省产线 master）
 */
import { readFileSync, writeFileSync } from 'node:fs'

const DEFAULT_BANK = '.scratch/question-db/questions.json'
const [bankPath = DEFAULT_BANK] = process.argv.slice(2)

/** 派生（名词↔动词↔形容词）逐题复核：答案词在空格里的词性（b8-der1 run→running 动名词归动词，不翻） */
const DERIV_POS = {
  形容词: ['b1-der1', 'b1-der4', 'b2-der1', 'b3-der1', 'b3-der4', 'b4-der1', 'b4-der4', 'b6-der2', 'b6-der3', 'b6-der4', 'b6-der5', 'b6-der6', 'b7-der1', 'b9-der4', 'b10-der1', 'b10-der2', 'b11-der2', 'b11-der3', 'b12-der2'],
  名词: ['b1-der2', 'b1-der3', 'b3-der2', 'b3-der3', 'b4-der2', 'b4-der3', 'b6-der1', 'b7-der2', 'b8-der2', 'b8-der3', 'b9-der1', 'b9-der2', 'b9-der3', 'b10-der3', 'b10-der4', 'b11-der1', 'b11-der4', 'b12-der1', 'b12-der3'],
}
/** 副词比较级 / 最高级里空格修饰实义动词的 10 题 → 副词（b6-acp1 looks better 系动词后表语，不翻） */
const ADV_COMP_IDS = ['b1-acp1', 'b2-acp1', 'b3-acp1', 'b4-acp1', 'b4-acp2', 'b5-acp1', 'b5-acp2', 'b6-acp4', 'b11-acp1', 'b12-acp2']

const derivPos = new Map()
for (const [pos, ids] of Object.entries(DERIV_POS)) for (const id of ids) derivPos.set(id, pos)
const advComp = new Set(ADV_COMP_IDS)

let doc
try {
  doc = JSON.parse(readFileSync(bankPath, 'utf8'))
} catch {
  console.error(`读不到题库文件：${bankPath}`)
  process.exit(2)
}
const questions = doc?.data?.questions
if (!Array.isArray(questions) || questions.length === 0) {
  console.error(`数据不合外壳（缺 data.questions 数组）：${bankPath}`)
  process.exit(1)
}
if (questions.every((q) => q.givenPos)) {
  console.log('题库已是 v2 形状（题目自带 givenPos），跳过迁移')
  process.exit(0)
}

const flipped = []
for (const q of questions) {
  q.givenPos = q.pos // 旧口径（原形词性）迁入 givenPos——拼装块出块依据不变
  let pos = q.pos
  if (derivPos.has(q.id)) pos = derivPos.get(q.id)
  else if (advComp.has(q.id)) pos = '副词'
  else if (q.point === '形容词变副词' || q.point === '修饰实义动词') pos = '副词'
  if (pos !== q.pos) {
    flipped.push(`${q.id} ${q.pos}→${pos}（${q.given}→${q.answer}）`)
    q.pos = pos
  }
}

// 交叉校验：叶子规则期望的翻转量必须与 id 表驱动的实际翻转量一致
const expect =
  questions.filter((q) => q.point === '形容词变副词' || q.point === '修饰实义动词').length +
  advComp.size +
  DERIV_POS['形容词'].length +
  DERIV_POS['名词'].length
if (flipped.length !== expect) {
  console.error(`翻转量不符：实际 ${flipped.length}，叶子规则期望 ${expect}——拒绝写回，人工核对`)
  process.exit(1)
}

doc.schemaVersion = 2
writeFileSync(bankPath, JSON.stringify(doc, null, 2) + '\n', 'utf8')
const byPos = {}
for (const q of questions) byPos[q.pos] = (byPos[q.pos] ?? 0) + 1
console.log(`已迁移 ${bankPath}：schemaVersion 2；翻转 ${flipped.length} 题`)
console.log('翻转明细：\n' + flipped.join('\n'))
console.log('翻转后词性分布：' + JSON.stringify(byPos))
