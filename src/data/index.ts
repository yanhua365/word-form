import type { Bank } from './types'
import { CHEAT } from './cheat'
import { SCOPE } from './scope'
import { QUESTIONS } from './questions'

export type {
  Bank,
  CheatGroup,
  CheatRef,
  CheatRow,
  Diagram,
  Difficulty,
  PartRole,
  Pos,
  QuestionRecord,
  ScopeGroup,
  SentencePart,
  WrongEntry,
  WrongType,
} from './types'
export { POS } from './pos'
export { CHEAT } from './cheat'
export { SCOPE } from './scope'
export { QUESTIONS } from './questions'
export { TILE_SETS } from './tiles'
export type { BuildTile, SuffixOp } from './tiles'

/** 内置题库（ADR-0005）：question-db 600 题终库（题目由 scripts/gen-bank.mjs 生成），
 * scope / cheat 单源在本目录；名字沿用引擎导入题库的缺省底座（deps.bank 注入可覆盖）。 */
export const BUILT_IN_BANK: Bank = {
  questions: QUESTIONS,
  cheat: CHEAT,
  scope: SCOPE,
}
