/**
 * 档案设置（07 票）：两层树范围勾选 + 题数档位 + 近期练习次数。
 * 按档案命名空间持久化（wt.<id>.settings）；档位常量单源导出，壳只消费不复制。
 */
import type { ScopeGroup } from '../data/types'
import { profileKey, readDoc, writeDoc } from './persistence'
import type { StorageAdapter } from './types'
import type { FillMode, SettingsPatch, SettingsVm } from './types'

/** 练习题数档位（spec 故事 58：5/10/15/20，默认 10） */
export const PRACTICE_COUNT_OPTIONS: readonly number[] = [5, 10, 15, 20]

/** 测验题数档位（spec 故事 58：10/15/20，默认 10；组卷消费在 08 票） */
export const QUIZ_COUNT_OPTIONS: readonly number[] = [10, 15, 20]

/** 练习默认题数 */
export const PRACTICE_COUNT_DEFAULT = 10

/** 测验默认题数 */
export const QUIZ_COUNT_DEFAULT = 10

/** 近期练习次数（spec 故事 59：1~5，默认 3；测验组卷消费在 09 票） */
export const RECENT_MIN = 1
export const RECENT_MAX = 5
export const RECENT_DEFAULT = 3

/** 第 3 步输入方式档位（soft-keyboard 01 票，spec 决策 Q1/Q4）：软键盘 / 点选构造 / 打字 */
export const FILL_MODES: readonly FillMode[] = ['soft', 'build', 'type']

/** 出厂默认软键盘（spec 决策 Q4：老档案读档无此键同样回落软键盘） */
export const FILL_MODE_DEFAULT: FillMode = 'soft'

/** 档位中文标签单源（GLOSSARY：软键盘 / 点选构造 / 打字）；壳与设置页只消费不复制 */
export const FILL_MODE_LABELS: Record<FillMode, string> = {
  soft: '软键盘',
  build: '点选构造',
  type: '打字',
}

/** 档案设置（一切出题参数的唯一来源） */
export interface Settings {
  /** 勾选的叶子考点名（默认 = 范围树全部叶子） */
  scope: string[]
  /** 一次练习题数（档位内） */
  pcount: number
  /** 一次测验题数（档位内） */
  qcount: number
  /** 近期练习次数（1~5） */
  recent: number
  /** 第 3 步输入方式默认档（练习第 3 步消费在 soft-keyboard 02 票；测验不受影响） */
  fillMode: FillMode
}

const SETTINGS_LEAF = 'settings'

/** 范围树全部叶子名（保序去重——叶子名全局唯一由题库校验器把关） */
export function allLeaves(scopeTree: readonly ScopeGroup[]): string[] {
  return [...new Set(scopeTree.flatMap((g) => g.leaves))]
}

export function defaultSettings(scopeTree: readonly ScopeGroup[]): Settings {
  return {
    scope: allLeaves(scopeTree),
    pcount: PRACTICE_COUNT_DEFAULT,
    qcount: QUIZ_COUNT_DEFAULT,
    recent: RECENT_DEFAULT,
    fillMode: FILL_MODE_DEFAULT,
  }
}

/** 档位校验：不在档位内的值是脏数据，一律回落默认（读入与命令共用） */
function validCount(value: unknown, options: readonly number[], fallback: number): number {
  return typeof value === 'number' && options.includes(value) ? value : fallback
}

/** 输入方式档位谓词（命令侧校验：越档即拒绝） */
function isValidFillMode(value: unknown): value is FillMode {
  return typeof value === 'string' && (FILL_MODES as readonly string[]).includes(value)
}

/** 读入侧的输入方式档位收敛：缺键 / 越档一律回落默认（设置文档与旧备份共用） */
export function validFillMode(value: unknown): FillMode {
  return isValidFillMode(value) ? value : FILL_MODE_DEFAULT
}

/** 近期练习次数的档位边界（读入回落与命令校验共用同一谓词） */
function isValidRecent(value: unknown): value is number {
  return typeof value === 'number' && Number.isInteger(value) && value >= RECENT_MIN && value <= RECENT_MAX
}

function validRecent(value: unknown): number {
  return isValidRecent(value) ? value : RECENT_DEFAULT
}

/** 读档案设置：缺键/损坏/版本超前/未知叶子/档位外值 → 逐字段回落默认 */
export function loadSettings(storage: StorageAdapter, profileId: string, scopeTree: readonly ScopeGroup[]): Settings {
  const doc = readDoc<Partial<Settings>>(storage, key(profileId))
  if (!doc) return defaultSettings(scopeTree)
  const known = new Set(allLeaves(scopeTree))
  const base = defaultSettings(scopeTree)
  return {
    scope: Array.isArray(doc.scope) ? [...new Set(doc.scope.filter((l) => known.has(l)))] : base.scope,
    pcount: validCount(doc.pcount, PRACTICE_COUNT_OPTIONS, base.pcount),
    qcount: validCount(doc.qcount, QUIZ_COUNT_OPTIONS, base.qcount),
    recent: validRecent(doc.recent),
    fillMode: validFillMode(doc.fillMode),
  }
}

export function saveSettings(storage: StorageAdapter, profileId: string, settings: Settings): void {
  writeDoc(storage, key(profileId), settings)
}

function key(profileId: string): string {
  return profileKey(profileId, SETTINGS_LEAF)
}

/** 范围清空时的出题守卫文案（练习与测验共用；测验入口在 08 票接入） */
export function emptyScopeNotice(mode: '练习' | '测验'): string {
  return `${mode}范围里还没有勾选的考点——先去「设置」勾选，再回来开始${mode}`
}

/** 设置页视图模型：组态/计数/摘要行/空范围警示全部成文出自引擎 */
export function settingsVm(settings: Settings, scopeTree: readonly ScopeGroup[]): SettingsVm {
  const on = new Set(settings.scope)
  const groups = scopeTree.map((g) => {
    const count = g.leaves.filter((l) => on.has(l)).length
    return {
      g: g.g,
      state: count === g.leaves.length ? ('on' as const) : count === 0 ? ('off' as const) : ('part' as const),
      count: `${count} / ${g.leaves.length} 个考点`,
      leaves: g.leaves.map((name) => ({ name, on: on.has(name) })),
    }
  })
  const totalOn = settings.scope.length
  const total = allLeaves(scopeTree).length
  return {
    groups,
    scopeSummary: `当前范围：${totalOn} / ${total} 个考点 —— 练习和测验都只在勾选的考点里出题`,
    emptyWarning: totalOn === 0 ? '范围是空的：练习 / 测验都会提示先来勾选考点，不会静默空转' : null,
    pcount: settings.pcount,
    qcount: settings.qcount,
    recent: settings.recent,
    fillModes: FILL_MODES.map((mode) => ({ mode, label: FILL_MODE_LABELS[mode], on: settings.fillMode === mode })),
    fillModeNote: '练习第 3 步按所选方式作答；只进练习，测验保持打字',
  }
}

/** 逐字段校验补丁（SettingsPatch 定义在接缝 types.ts）：合法则返回应用后的设置，非法返回拒绝文案 */
export function applyPatch(settings: Settings, patch: SettingsPatch): Settings | string {
  const next: Settings = { ...settings }
  if (patch.pcount !== undefined) {
    if (!PRACTICE_COUNT_OPTIONS.includes(patch.pcount)) return '练习题数档位是 5 / 10 / 15 / 20'
    next.pcount = patch.pcount
  }
  if (patch.qcount !== undefined) {
    if (!QUIZ_COUNT_OPTIONS.includes(patch.qcount)) return '测验题数档位是 10 / 15 / 20'
    next.qcount = patch.qcount
  }
  if (patch.recent !== undefined) {
    if (!isValidRecent(patch.recent)) {
      return `近期练习次数要在 ${RECENT_MIN} ~ ${RECENT_MAX} 档位内`
    }
    next.recent = patch.recent
  }
  if (patch.fillMode !== undefined) {
    if (!isValidFillMode(patch.fillMode)) return `输入方式档位是 ${FILL_MODES.map((m) => FILL_MODE_LABELS[m]).join(' / ')}`
    next.fillMode = patch.fillMode
  }
  return next
}
