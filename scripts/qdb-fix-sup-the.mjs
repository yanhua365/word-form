/**
 * 探索性测试 01 修复（16 / 18 号 issue）：题面与声称的一致性。
 *
 * 16 号——最高级题句面缺 the，解析却声称「the 已站在空格前」：
 *   - b2-sup1 / b4-sup4：句面补 the（pre 与 parts 同步改，保持「parts 拼回 pre」断言成立），
 *     补上后 pointHint / icptWhy / diagram 里的声称即为真。
 *   - b7-sup1：并列最高级共享 the lightest 里的 the（句面合法），但 icptWhy 说
 *     「the 已站在空格前」措辞不准（空格前是 and）——改成如实的并列共享表述。
 *
 * 18 号——b7-fut5 进行表将来题：will leave 语法同正确却被判错。判分模型没有
 * 「可接受变体」概念（短期不动架构），改题面强制语境：句首加 Look! 圈定此刻画面，
 * will 的读法被语境排除；同时把 will leave 登记进 wrong 表给出精确归因
 * （学生真填了它，得到的不再是通用规则提示）。
 *
 * 幂等：每处修改前断言旧值符合预期，已是新值则跳过。
 * 用法：node scripts/qdb-fix-sup-the.mjs [题库 JSON 路径]（缺省产线 master）
 */
import { readFileSync, writeFileSync } from 'node:fs'

const DEFAULT_BANK = '.scratch/question-db/questions.json'
const [bankPath = DEFAULT_BANK] = process.argv.slice(2)

const doc = JSON.parse(readFileSync(bankPath, 'utf8'))
const questions = doc?.data?.questions
if (!Array.isArray(questions)) {
  console.error('数据不合外壳（缺 data.questions 数组）')
  process.exit(1)
}
const byId = new Map(questions.map((q) => [q.id, q]))

/** 替换期望表：id → [{path: [层…], was: 旧值, now: 新值}]；was 不匹配即拒绝（防漂移） */
const EDITS = [
  {
    id: 'b2-sup1',
    edits: [
      { path: ['pre'], was: 'Winter is ', now: 'Winter is the ' },
      { path: ['parts', 0, 't'], was: 'Winter is', now: 'Winter is the' },
    ],
  },
  {
    id: 'b4-sup4',
    edits: [
      { path: ['pre'], was: '—Which is ', now: '—Which is the ' },
      { path: ['parts', 0, 't'], was: '—Which is', now: '—Which is the' },
    ],
  },
  {
    id: 'b7-sup1',
    edits: [
      {
        path: ['icptWhy'],
        was: 'the 已站在空格前、of all the books 圈出比较范围——所有书里比。想想：三者以上相比，表示"最……"的，是什么词性的词？thin 的最高级怎么拼？',
        now: 'the lightest and ___ 是并列的两个最高级，共享 the lightest 里的那个 the；of all the books 圈出比较范围——所有书里比。想想：三者以上相比，表示"最……"的，是什么词性的词？thin 的最高级怎么拼？',
      },
    ],
  },
  {
    id: 'b7-fut5',
    edits: [
      { path: ['pre'], was: 'Jack is busy packing. He ', now: 'Look! Jack is busy packing. He ' },
      { path: ['parts', 0, 't'], was: 'Jack is busy packing.', now: 'Look! Jack is busy packing.' },
      {
        path: ['pointHint'],
        was: '按计划即将动身——位置转移动词的现在进行时可表将来：is leaving。',
        now: 'Look! 圈出此刻的画面：他正忙着收拾行李，"动身"已是安排好的事——位置转移动词的现在进行时可表将来：be 该用哪个形式？leave 怎么变？',
      },
      {
        path: ['icptWhy'],
        was: '前半句说他正忙着收拾行李，"动身"已是安排好的事，空格在谓语位置。想想：眼下的安排用什么形式表达？',
        now: 'Look! 把画面拉到此刻：他正忙着收拾行李，"动身"已是安排好的事，空格在谓语位置。想想：眼下的安排用什么形式表达？',
      },
      { path: ['clues'], was: ['正忙 packing → 即将动身', 'leave → is leaving（进行表将来）'], now: ['Look! + 正忙 packing → 眼下的安排', 'leave → is leaving（进行表将来）'] },
      {
        path: ['diagram', 'why'],
        was: '正忙着收拾行李说明动身是安排好的事；位置转移动词 leave 用现在进行 is leaving 表按计划的将来。',
        now: 'Look! 定了此刻的画面：正忙着收拾行李说明动身是安排好的事；位置转移动词 leave 用现在进行 is leaving 表按计划的将来。',
      },
    ],
  },
]

const problems = []
let changed = 0
for (const { id, edits } of EDITS) {
  const q = byId.get(id)
  if (!q) {
    problems.push(`${id}：题不存在`)
    continue
  }
  for (const { path: path, was, now } of edits) {
    const parent = path.slice(0, -1).reduce((o, k) => o[k], q)
    const leaf = path[path.length - 1]
    const cur = parent[leaf]
    const same = (a, b) => JSON.stringify(a) === JSON.stringify(b) // 数组/对象按值比较
    if (same(cur, now)) continue // 幂等：已是新值
    if (!same(cur, was)) {
      problems.push(`${id}：${path.join('.')} 现值与预期旧值不符（拒绝盲改）\n  现值：${JSON.stringify(cur)}`)
      continue
    }
    parent[leaf] = now
    changed++
  }
}

// 18 号附带：把 will leave 登记进 wrong 表——精确归因（答错后的反馈，不属泄底）
const fut5 = byId.get('b7-fut5')
let wrongAdded = false
if (fut5 && !fut5.wrong['will leave']) {
  fut5.wrong['will leave'] = {
    type: '形式错',
    rule: 'Look! 圈出眼下的安排——位置转移动词用进行表将来，不走 will',
  }
  wrongAdded = true
}

if (problems.length > 0) {
  console.error('以下题未按预期修复（拒绝写回）：\n' + problems.join('\n'))
  process.exit(1)
}

// 复扫：两道补 the 题的 pre 必须真以 the 结尾
const supThe = ['b2-sup1', 'b4-sup4', 'b7-sup1'].map((id) => byId.get(id))
const badPre = supThe.filter((q) => !/the\s*$/i.test(q.pre.trim()) && !q.pre.includes('the lightest'))
if (badPre.length > 0) {
  console.error('修复后句面仍无 the（拒绝写回）：' + badPre.map((q) => q.id).join('、'))
  process.exit(1)
}

writeFileSync(bankPath, JSON.stringify(doc, null, 2) + '\n', 'utf8')
console.log(`已修复 ${EDITS.length} 题共 ${changed} 处字段；will leave 错因登记：${wrongAdded ? 'b7-fut5 ✓' : '（已登记，跳过）'}`)
console.log('句面 the 复扫：3 题全部通过 ✓')
