import type { Bank } from '../../src/data/types'
import { CHEAT } from '../../src/data/cheat'
import { SCOPE } from '../../src/data/scope'
import { LEGACY_QUESTIONS } from './legacy-questions'

/**
 * 旧内置库整库夹具（题目见 ./legacy-questions.ts 的文件头说明）：scope / cheat 与
 * 程序单源同用一份（本库当年就与它们一体校验），故整库仍过 validateBank——
 * 破坏性测试「先拿一份合法库再弄坏一处」的合法基线由它承载。
 */
export const LEGACY_BANK: Bank = {
  questions: LEGACY_QUESTIONS,
  cheat: CHEAT,
  scope: SCOPE,
}
