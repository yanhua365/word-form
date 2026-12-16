/**
 * question-db 题库校验 CLI（03 票；纯逻辑在 qdb-validate.ts）。
 * 用法：npm run qdb:validate -- [--batch] [题库 JSON 路径] [词表 JSON 路径]
 *   路径缺省分别为 .scratch/question-db/questions.json 与同目录 vocab-1600.json。
 *   --batch（04 票）：生产批次校验——题库未满 600 题时的批级口径（题数契约恒过、
 *   每叶 ≥ 12 降为提示、批内配比仍阻断）；不带该旗标按 600 题终库契约跑
 *   （07 票二期扩容：一期 200 题契约已达成留档，常量直接改 600/12，不参数化）。
 *   合批中途（200→600 过渡期）终库跑会带 bank/size + leaf-min 阻断，属预期进度信号。
 * 退出码：0 通过（含警告）；1 有阻断或解析拒绝；2 用法/读文件失败。
 */
import { readFileSync } from 'node:fs'
import { parseBankImport } from '../src/engine/bankio'
import { BUILT_IN_MIN_PER_LEAF } from '../src/engine/validate'
import { buildVocabSet, checkQdbBank } from './qdb-validate'

const DEFAULT_BANK = '.scratch/question-db/questions.json'
const DEFAULT_VOCAB = '.scratch/question-db/vocab-1600.json'
/** 每叶（主考点）最少题数：单源在引擎 BUILT_IN_MIN_PER_LEAF（一期 plan §7 为 4；
 * 二期 plan §10.3 抬到 12：600/29 ≈ 20.7），CLI 不复制数值 */
const MIN_PER_LEAF = BUILT_IN_MIN_PER_LEAF

function main(argv: readonly string[]): number {
  const batch = argv.includes('--batch')
  const rest = argv.filter((a) => a !== '--batch')
  const [bankPath = DEFAULT_BANK, vocabPath = DEFAULT_VOCAB] = rest
  if (rest.length > 2) {
    console.error('用法：npm run qdb:validate -- [--batch] [题库 JSON 路径] [词表 JSON 路径]')
    return 2
  }

  let bankText: string
  try {
    bankText = readFileSync(bankPath, 'utf8')
  } catch {
    console.error(`读不到题库文件：${bankPath}（用法：npm run qdb:validate -- [题库 JSON 路径]）`)
    return 2
  }

  const parsed = parseBankImport(bankText)
  if (typeof parsed === 'string') {
    console.error(`题库读不进来：${parsed}`)
    return 1
  }

  let vocab = new Set<string>()
  try {
    vocab = buildVocabSet(JSON.parse(readFileSync(vocabPath, 'utf8')))
  } catch {
    console.warn(`（词表读不到（${vocabPath}），跳过超纲检查）`)
  }

  const { blockers, warnings } = checkQdbBank(parsed, { vocab, minPerLeaf: MIN_PER_LEAF, batch })

  console.log(
    `== question-db 题库校验：${bankPath}（${parsed.questions.length} 题${batch ? ' · 批级 --batch' : ' · 600 题终库契约'}）`,
  )
  for (const [label, issues] of [
    [`阻断（${blockers.length} 条，必须清零）`, blockers],
    [`提示（${warnings.length} 条，逐条过目）`, warnings],
  ] as const) {
    console.log(`\n${label}`)
    for (const issue of issues) {
      const at = issue.questionId ? `（${issue.questionId}）` : ''
      console.log(`  [${issue.code}]${at} ${issue.message}`)
    }
    if (issues.length === 0) console.log('  （无）')
  }
  console.log(`\n结果：${blockers.length === 0 ? '通过 ✓' : `未通过（${blockers.length} 条阻断）`}`)
  return blockers.length === 0 ? 0 : 1
}

process.exit(main(process.argv.slice(2)))
