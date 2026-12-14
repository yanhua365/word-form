/**
 * 首页视图模型（13 票；clean-ui-improve 03 票瘦身）：今日摘要五块 + 练习/测验大入口。
 * 一切随档案数据变化的文案（空态行、正确率、范围/本轮进度、入口题数）都在此成文——壳零派生计算。
 * 当日还没有做完的题时，今日两块（今日练/今日正确率）整体不出现、换空态行；
 * 待重做/当前范围/本轮进度常驻（v2 设计：待重做与当前范围始终可见）。
 */
import type { Bank } from '../data/types'
import type { ProfileRecords } from './practice'
import { todayCount } from './practice'
import { allLeaves, type Settings } from './settings'
import type { HomeTileVm, HomeVm } from './types'

/** 首页摘要的输入（buildVm 已为错题本/设置备好同一批数据，共用不重读） */
export interface HomeInput {
  records: ProfileRecords
  bank: Bank
  settings: Settings
  /** 本轮已做（wt.<id>.round.done，完成顺序无关） */
  roundDone: readonly string[]
  now: number
  /** 当前档案名（头部标签） */
  name: string
}

/** 今日正确率文案（百分制取整；done 为 0 时调用方走空态，不会要文案） */
function rateLabel(clean: number, done: number): string {
  return `${Math.round((clean / done) * 100)}%`
}

export function homeVm(input: HomeInput): HomeVm {
  const today = todayCount(input.records.daily, input.now)

  // 待重做数与错题本队列卡同口径：题库演进后已不存在的 qid 不数（11 票 wrongbookVm 同规则）
  const redoCount = input.records.redo.filter((r) => input.bank.questions.some((q) => q.id === r.qid)).length

  // 当前范围块：全选显示「全部 27 / 27」，部分勾选显示「13 / 27」
  const total = allLeaves(input.bank.scope).length
  const on = input.settings.scope.length
  const scopeTile: HomeTileVm = {
    value: on === total ? '全部' : String(on),
    unit: on === total ? `${total} / ${total}` : `/ ${total}`,
    label: '当前范围',
  }

  // 本轮进度块：池 = 范围内题目（与 drawRound 同过滤）；done 只数池内的（范围改窄后重算）
  const scopeSet = new Set(input.settings.scope)
  const pool = input.bank.questions.filter((q) => scopeSet.has(q.point))
  const doneSet = new Set(input.roundDone)
  const roundTile: HomeTileVm =
    pool.length > 0
      ? {
          value: String(pool.filter((q) => doneSet.has(q.id)).length),
          unit: `/ ${pool.length}`,
          label: '本轮进度',
        }
      : { value: '—', unit: null, label: '本轮进度' }

  const tiles: HomeTileVm[] = []
  if (today.done > 0) {
    tiles.push(
      { value: String(today.done), unit: '题', label: '今日练' },
      { value: rateLabel(today.clean, today.done), unit: null, label: '今日正确率' },
    )
  }
  tiles.push(
    { value: String(redoCount), unit: '题', label: '待重做' },
    scopeTile,
    roundTile,
  )

  return {
    titleTag: `${input.name}的主场`,
    todayEmpty: today.done === 0 ? `今天还没练，来 ${input.settings.pcount} 题？` : null,
    tiles,
    practiceEntry: { note: `${input.settings.pcount} 题`, action: '开始练习' },
    quizEntry: { note: `${input.settings.qcount} 题`, action: '开始测验' },
  }
}
