/**
 * 题库迁移：考点判据「构成依赖」全库落地（question-db 17 票，ADR-0007）
 * ——答案构成依赖几叶就标几叶：学生填空时真实执行的构成推理步（时态判断 / 主谓一致 /
 *   词形变化 / 句法角色）每步都标；「陷阱定位」旧实践（信号词白拿的时态不标、
 *   角色叶与变形叶互相拆台）废除。判据依据与逐题复核见 issues/17。
 *
 * 名单 = 17 票逐题过句面人工复核的显式 id 表（T/A/B/C 四族 + 8 题边界单标留档）；
 * 与主考点叶子做交叉校验，防漏防错。幂等：已含目标副考点的题跳过。
 * master（questions.json）整文件重排序列化；batch-*.json 是紧凑数组风格，
 * 逐题文本插入保格式。
 *
 * 用法：node scripts/qdb-migrate-subpoints.mjs [题库 JSON 路径…]（缺省产线 master + batch-1..12）
 */
import { readFileSync, writeFileSync, existsSync } from 'node:fs'

const DEFAULT_BANKS = [
  '.scratch/question-db/questions.json',
  ...Array.from({ length: 12 }, (_, i) => `.scratch/question-db/batch-${i + 1}.json`),
]
const bankPaths = process.argv.slice(2).length ? process.argv.slice(2) : DEFAULT_BANKS

/** T 族：三单（主谓一致）× 一般现在时——三单只存在于现在时，构成必依赖两叶（b1-s2 已标，跳过） */
const T_IDS = [
  'b1-s1', 'b2-s1', 'b2-s2', 'b2-s3', 'b3-s1', 'b3-s2', 'b4-s1', 'b4-s2', 'b5-s1', 'b5-s2',
  'b6-s1', 'b6-s2', 'b6-s3', 'b7-s1', 'b7-s2', 'b7-s3', 'b7-s4', 'b7-s5', 'b8-s1', 'b8-s2',
  'b8-s3', 'b8-s4', 'b8-s5', 'b9-tri1', 'b10-tri1', 'b12-tri1',
]
/** A 族：形容词变副词 × 修饰实义动词——空格修饰实义动词的 26 题（排除修饰整句 b2-fua4 / b9-adv2、
 *  修饰形容词 b1-fua1 / b9-adv1；b6-lv5 已标，跳过） */
const A_IDS = [
  'b1-fua2', 'b2-fua1', 'b2-fua2', 'b2-fua3', 'b3-fua1', 'b3-fua2', 'b4-fua1', 'b4-fua2',
  'b6-fua1', 'b6-fua2', 'b6-fua3', 'b6-fua4', 'b6-fua5', 'b6-fua6', 'b7-fua1', 'b7-fua2',
  'b8-fua1', 'b8-fua2', 'b10-adv1', 'b10-adv2', 'b10-adv3', 'b11-adv1', 'b11-adv2',
  'b12-adv1', 'b12-adv2', 'b12-adv3',
]
/** B 族：修饰实义动词 × 形容词变副词——12 题 given 形容词、答案 -ly 副词，构成全同 A 族 */
const B_IDS = ['b1-adv1', 'b2-adv1', 'b3-adv1', 'b4-adv1', 'b5-adv1', 'b5-adv2', 'b5-adv3', 'b6-adv1', 'b6-adv2', 'b6-adv3', 'b6-adv4', 'b9-man1']
/** C 族：否定前缀题——系表位 7 题依赖「系动词后接形容词」（不写 impolitely）；b4-neg1 依赖三单
 *  （the picture → disappears 加 -s）；b3-neg1（disagree 动词）/ b6-neg2 / b6-neg5（修饰名词
 *  ——范围树无此叶，17 票留档待叶子扩组）不标 */
const C_LV_IDS = ['b1-neg1', 'b2-neg1', 'b5-neg1', 'b5-neg2', 'b5-neg3', 'b6-neg1', 'b6-neg4']
const C_TRI_IDS = ['b4-neg1']

/** 变式组重分组：判据落地后考题集合真变了的题退出原组（变式组语义 = 同考点变式组，
 *  validate.ts / wrongbook 重做均按此消费）。9000+ 系新组号，避开既有 1..1250。
 *  b1-fua1（修饰形容词）、b2-fua4（修饰整句）单题成组；b6-neg2/3/5 同集合成组互为变式。 */
const REGROUP = { 'b1-fua1': 9001, 'b2-fua4': 9002, 'b6-neg2': 9003, 'b6-neg3': 9003, 'b6-neg5': 9003 }

/** 交叉校验锚：各族主考点（id 表错挂主考点即拒迁） */
const MAIN_OF = new Map([
  ...T_IDS.map((id) => [id, '三单（主谓一致）']),
  ...A_IDS.map((id) => [id, '形容词变副词']),
  ...B_IDS.map((id) => [id, '修饰实义动词']),
  ...C_LV_IDS.map((id) => [id, 'un- / in- / dis-']),
  ...C_TRI_IDS.map((id) => [id, 'un- / in- / dis-']),
])
const SUB_OF = new Map([
  ...T_IDS.map((id) => [id, '一般现在时']),
  ...A_IDS.map((id) => [id, '修饰实义动词']),
  ...B_IDS.map((id) => [id, '形容词变副词']),
  ...C_LV_IDS.map((id) => [id, '系动词后接形容词']),
  ...C_TRI_IDS.map((id) => [id, '三单（主谓一致）']),
])

let total = 0
for (const path of bankPaths) {
  if (!existsSync(path)) continue
  const raw = readFileSync(path, 'utf8')
  const doc = JSON.parse(raw)
  const questions = doc?.data?.questions
  if (!Array.isArray(questions)) {
    console.error(`数据不合外壳（缺 data.questions 数组）：${path}`)
    process.exit(1)
  }
  let changed = 0
  const changedIds = new Set()
  const isMaster = !path.includes('batch-')
  for (const [idx, q] of questions.entries()) {
    const sub = SUB_OF.get(q.id)
    if (!sub) continue
    if (q.point !== MAIN_OF.get(q.id)) {
      console.error(`主考点不符：${q.id} 应为「${MAIN_OF.get(q.id)}」，实际「${q.point}」——拒绝迁移`)
      process.exit(1)
    }
    q.subPoints ??= []
    if (q.subPoints.includes(sub)) continue
    q.subPoints.push(sub)
    // subPoints 须 ∈ pointOptions（校验器红线）——17 票迁移前已程序化核过全员在列
    if (!q.pointOptions.includes(sub)) {
      console.error(`副考点 "${sub}" 不在 ${q.id} 的 pointOptions 里——拒绝迁移`)
      process.exit(1)
    }
    if (isMaster) {
      // 键序归位：subPoints 紧随 point（schema 顺序），重建对象替换回数组
      const rebuilt = {}
      for (const [k, v] of Object.entries(q)) {
        rebuilt[k] = v
        if (k === 'point') rebuilt.subPoints = q.subPoints
      }
      questions[idx] = rebuilt
    }
    changedIds.add(q.id)
    changed++
  }
  // 相位二：变式组重分组（判据落地后考点集合真变了的题退出原组）
  let regrouped = 0
  for (const q of questions) {
    const to = REGROUP[q.id]
    if (to === undefined || q.variantGroup === to) continue
    if (!isMaster) {
      // batch：校验组内旧值与内存一致（防文本错位），文本替换保格式
      const idAt = raw.indexOf(`"id": "${q.id}"`)
      if (idAt < 0) throw new Error(`batch 文件里找不到 ${q.id}：${path}`)
      const nextId = raw.indexOf('"id": "', idAt + 1)
      const block = raw.slice(idAt, nextId < 0 ? raw.length : nextId)
      if (!block.includes(`"variantGroup": ${q.variantGroup}`)) {
        throw new Error(`${q.id} 在 batch 里 variantGroup 与预期不符：${path}`)
      }
    }
    q.variantGroup = to
    regrouped++
  }
  if (changed === 0 && regrouped === 0) continue
  if (isMaster) {
    writeFileSync(path, JSON.stringify(doc, null, 2) + '\n', 'utf8')
  } else {
    // batch 紧凑格式：逐题文本编辑（只动本次真正改动的题），保原格式
    let out = raw
    for (const id of changedIds) {
      const sub = SUB_OF.get(id)
      const idAt = out.indexOf(`"id": "${id}"`)
      if (idAt < 0) throw new Error(`batch 文件里找不到 ${id}：${path}`)
      const nextId = out.indexOf('"id": "', idAt + 1)
      const block = out.slice(idAt, nextId < 0 ? out.length : nextId)
      if (block.includes('"subPoints"')) throw new Error(`${id} 在 batch 里已有 subPoints（会双重插入）：${path}`)
      const pointAt = block.indexOf('"point": "')
      if (pointAt < 0) throw new Error(`${id} 在 batch 里缺 point：${path}`)
      const lineEnd = block.indexOf('\n', pointAt)
      const indent = block.slice(block.lastIndexOf('\n', pointAt) + 1, pointAt)
      out = out.slice(0, idAt) + block.slice(0, lineEnd + 1) + `${indent}"subPoints": ["${sub}"],\n` + block.slice(lineEnd + 1) + out.slice(idAt + block.length)
    }
    for (const [id, to] of Object.entries(REGROUP)) {
      const idAt = out.indexOf(`"id": "${id}"`)
      if (idAt < 0) continue // 该题不在此 batch 里
      const nextId = out.indexOf('"id": "', idAt + 1)
      const block = out.slice(idAt, nextId < 0 ? out.length : nextId)
      const from = block.match(/"variantGroup": (\d+)/)
      if (from && Number(from[1]) !== to) {
        out = out.slice(0, idAt) + block.replace(`"variantGroup": ${from[1]}`, `"variantGroup": ${to}`) + out.slice(idAt + block.length)
      }
    }
    writeFileSync(path, out, 'utf8')
  }
  total += changed + regrouped
  console.log(`${path}：${changed} 题已标副考点、${regrouped} 题重分组`)
}
console.log(total === 0 ? '无改动（幂等退出）' : `共 ${total} 处迁移完成`)
