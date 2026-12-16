import type { Pos } from './types'

/**
 * 点选块集合（03 票）：练习第 3 步「填形式」拼装区的数据地基（拼装区 UI 在 04 票）。
 *
 * 集合按所给词**原形词性**（givenPos，ADR-0006）分组、固定全量——绝不按题面特征或学生
 * 历史裁剪排序（防泄底，设计文档 Q5）：到第 3 步词性判断已完成、块集合又是全量固定，
 * 出块依据本身不构成对答案的提示。
 * 数据层纪律：纯声明、零逻辑；拼装语义（功能词空格、词缀正字法合并）在
 * engine/tilebuild.ts，校验器「可拼出」断言在 engine/validate.ts。
 *
 * 块的面文本即拼进答案的表层串：后缀带前导 '-'、前缀带尾随 '-'（引擎拼装时剥掉）；
 * 功能词块与整词块是光杆词。所给词本身（原形）恒为可用块，不写进集合。
 */

/**
 * 后缀块参与的拼写路径（正字法变化的知识声明；引擎按所挂词干的词尾形状择一执行）：
 * - append    直加（slowly、gets、goes）
 * - drop-e    去末尾 e 再加（hoped、coming）
 * - y-to-i    辅音字母 + y 结尾 → 变 y 为 i 再加（heavily、happiest）
 * - replace-y 去尾变 y（family → families：块面 '-ies' 整体替换末尾 y）
 * - double    重读闭音节双写末辅音再加（stopped）
 */
export type SuffixOp = 'append' | 'drop-e' | 'y-to-i' | 'replace-y' | 'double'

/** 点选块：后缀 / 前缀 / 功能词（自成一词、点击自动带空格）/ 整词（全表类集合） */
export type BuildTile =
  | { kind: 'suffix'; text: string; ops: readonly SuffixOp[] }
  | { kind: 'prefix'; text: string }
  | { kind: 'func'; text: string }
  | { kind: 'word'; text: string }

/**
 * 动词块：进行/时态功能词 + 四类词缀 + 否定前缀 dis-（agree → disagree）。
 * 否定前缀跨词性出现（形容词/副词集合也有 un-/im-/dis-），动词集合按全量口径收录 dis-。
 * question-db 01 票增将来时 / 过去分词两叶的触发块：will、going to（is/am/are + going to
 * + 原形，恰三块不超上限）、完成时 have / has / had；过去分词走 -ed 通路 + 不规则分词
 * 全表（整词块，词干替换无法由词缀拼出，与名词复数全表同纪律——中考高频集，题目用到
 * 集合外的分词时「可拼出」断言会拦住缺口）。
 */
const VERB_TILES: readonly BuildTile[] = [
  { kind: 'func', text: 'to' },
  { kind: 'func', text: 'be' },
  { kind: 'func', text: 'is' },
  { kind: 'func', text: 'am' },
  { kind: 'func', text: 'are' },
  { kind: 'func', text: 'was' },
  { kind: 'func', text: 'were' },
  { kind: 'func', text: 'will' },
  { kind: 'func', text: 'going to' },
  { kind: 'func', text: 'have' },
  { kind: 'func', text: 'has' },
  { kind: 'func', text: 'had' },
  { kind: 'suffix', text: '-s', ops: ['append'] },
  // 三单 -es 含变 y 为 i 通路（study → studies、carry → carries）；动词集合没有 -ies 块，
  // 缺这条通路会把合法未来题误判拼不出
  { kind: 'suffix', text: '-es', ops: ['y-to-i', 'append'] },
  { kind: 'suffix', text: '-ed', ops: ['drop-e', 'y-to-i', 'double', 'append'] },
  { kind: 'suffix', text: '-ing', ops: ['drop-e', 'double', 'append'] },
  { kind: 'prefix', text: 'dis-' },
  // 动→名派生后缀（question-db 05 票：develop→development、educate→education 类题——
  // 01 票把这对后缀挂在名词组，但派生题按所给词词性出块、given 是动词，须在本集合；
  // -ing 的动→名通路（train→training）原本就有）
  { kind: 'suffix', text: '-ment', ops: ['append'] },
  { kind: 'suffix', text: '-ion', ops: ['drop-e', 'append'] },
  // 动→名 -er（question-db 09 票：own→owner 类真题派生题——worker / driver / runner 同族，
  // 三条拼写通路与人称名词 -er 正字法一致）
  { kind: 'suffix', text: '-er', ops: ['y-to-i', 'drop-e', 'double', 'append'] },
  { kind: 'word', text: 'done' },
  { kind: 'word', text: 'made' },
  { kind: 'word', text: 'built' },
  { kind: 'word', text: 'written' },
  { kind: 'word', text: 'taken' },
  { kind: 'word', text: 'given' },
  { kind: 'word', text: 'seen' },
  { kind: 'word', text: 'known' },
  { kind: 'word', text: 'spoken' },
  { kind: 'word', text: 'eaten' },
  { kind: 'word', text: 'forgotten' },
  { kind: 'word', text: 'sent' },
  { kind: 'word', text: 'met' },
  { kind: 'word', text: 'told' },
  { kind: 'word', text: 'sold' },
  { kind: 'word', text: 'bought' },
  { kind: 'word', text: 'brought' },
  { kind: 'word', text: 'thought' },
  { kind: 'word', text: 'caught' },
  { kind: 'word', text: 'taught' },
  { kind: 'word', text: 'kept' },
  { kind: 'word', text: 'found' },
  { kind: 'word', text: 'held' },
  { kind: 'word', text: 'lent' },
  // 不规则过去式全表（question-db 09 票：批 8 真题 went / ate / woke / came / grew 等题
  // 暴露出过去分词全表只覆盖了与过去式同形的子集——过去式与过去分词是两套词形，
  // 词干替换的过去式无法由 -ed 拼出，按过去分词全表同纪律整词块收全；
  // 词形来源与 vocab-1600.json irregularVerbs 逐条对应，情态动词与 be / have / do / go
  // 的时间形已由功能词块覆盖的不重复收）
  { kind: 'word', text: 'awoke' },
  { kind: 'word', text: 'bore' },
  { kind: 'word', text: 'beat' },
  { kind: 'word', text: 'became' },
  { kind: 'word', text: 'began' },
  { kind: 'word', text: 'bled' },
  { kind: 'word', text: 'blew' },
  { kind: 'word', text: 'broke' },
  { kind: 'word', text: 'burnt' },
  { kind: 'word', text: 'chose' },
  { kind: 'word', text: 'came' },
  { kind: 'word', text: 'cost' },
  { kind: 'word', text: 'cut' },
  { kind: 'word', text: 'dealt' },
  { kind: 'word', text: 'dug' },
  { kind: 'word', text: 'drew' },
  { kind: 'word', text: 'dreamt' },
  { kind: 'word', text: 'drank' },
  { kind: 'word', text: 'drove' },
  { kind: 'word', text: 'ate' },
  { kind: 'word', text: 'fell' },
  { kind: 'word', text: 'fed' },
  { kind: 'word', text: 'felt' },
  { kind: 'word', text: 'fought' },
  { kind: 'word', text: 'flew' },
  { kind: 'word', text: 'forgot' },
  { kind: 'word', text: 'froze' },
  { kind: 'word', text: 'got' },
  { kind: 'word', text: 'gave' },
  { kind: 'word', text: 'grew' },
  { kind: 'word', text: 'went' },
  { kind: 'word', text: 'hung' },
  { kind: 'word', text: 'heard' },
  { kind: 'word', text: 'hid' },
  { kind: 'word', text: 'hit' },
  { kind: 'word', text: 'hurt' },
  { kind: 'word', text: 'knew' },
  { kind: 'word', text: 'laid' },
  { kind: 'word', text: 'led' },
  { kind: 'word', text: 'learnt' },
  { kind: 'word', text: 'left' },
  { kind: 'word', text: 'let' },
  { kind: 'word', text: 'lay' },
  { kind: 'word', text: 'lit' },
  { kind: 'word', text: 'lost' },
  { kind: 'word', text: 'meant' },
  { kind: 'word', text: 'mistook' },
  { kind: 'word', text: 'paid' },
  { kind: 'word', text: 'put' },
  { kind: 'word', text: 'read' },
  { kind: 'word', text: 'rode' },
  { kind: 'word', text: 'rang' },
  { kind: 'word', text: 'rose' },
  { kind: 'word', text: 'ran' },
  { kind: 'word', text: 'said' },
  { kind: 'word', text: 'saw' },
  { kind: 'word', text: 'set' },
  { kind: 'word', text: 'shook' },
  { kind: 'word', text: 'shone' },
  { kind: 'word', text: 'shot' },
  { kind: 'word', text: 'showed' },
  { kind: 'word', text: 'shut' },
  { kind: 'word', text: 'sang' },
  { kind: 'word', text: 'sat' },
  { kind: 'word', text: 'slept' },
  { kind: 'word', text: 'smelt' },
  { kind: 'word', text: 'spoke' },
  { kind: 'word', text: 'sped' },
  { kind: 'word', text: 'spelt' },
  { kind: 'word', text: 'spent' },
  { kind: 'word', text: 'spread' },
  { kind: 'word', text: 'stood' },
  { kind: 'word', text: 'stole' },
  { kind: 'word', text: 'stuck' },
  { kind: 'word', text: 'swept' },
  { kind: 'word', text: 'swam' },
  { kind: 'word', text: 'took' },
  { kind: 'word', text: 'threw' },
  { kind: 'word', text: 'understood' },
  { kind: 'word', text: 'woke' },
  { kind: 'word', text: 'wore' },
  { kind: 'word', text: 'won' },
  { kind: 'word', text: 'wrote' },
]

/** 形容词 / 副词共用同一份集合（单源：两键引用同一数组，壳与引擎只消费不复制）。
 * question-db 01 票增词性转换叶的名→形派生后缀 -ous / -ful（danger→dangerous、care→careful）。
 */
const ADJ_ADV_TILES: readonly BuildTile[] = [
  { kind: 'suffix', text: '-er', ops: ['y-to-i', 'drop-e', 'double', 'append'] },
  { kind: 'suffix', text: '-est', ops: ['y-to-i', 'drop-e', 'double', 'append'] },
  { kind: 'suffix', text: '-ly', ops: ['y-to-i', 'append'] },
  { kind: 'suffix', text: '-ous', ops: ['drop-e', 'append'] },
  { kind: 'suffix', text: '-ful', ops: ['append'] },
  // 形→名派生后缀（question-db 04 票：ill→illness 类题；-ness 原只在名词集合、
  // 但派生题按所给词词性出块——形容词集合也需要它）
  { kind: 'suffix', text: '-ness', ops: ['y-to-i', 'append'] },
  // 不规则比较级 / 最高级整词块（good/well、bad/badly 系——词干替换无法由 -er/-est 拼出）
  { kind: 'word', text: 'better' },
  { kind: 'word', text: 'best' },
  { kind: 'word', text: 'worse' },
  { kind: 'word', text: 'worst' },
  { kind: 'func', text: 'more' },
  { kind: 'func', text: 'most' },
  { kind: 'prefix', text: 'un-' },
  { kind: 'prefix', text: 'im-' },
  { kind: 'prefix', text: 'dis-' },
]

/**
 * 名词块：单复数词缀（-ies 即「去尾变 y」）、两式所有格、of 结构块，
 * 加不规则复数全表（整词块，与人称代词全表同纪律）——men / children 这类词干替换
 * 无法由词缀拼出，靠全表覆盖；将来扩表按需。
 * question-db 01 票增词性转换叶的动→名 / 形→名派生后缀：-ment / -tion / -ing（动词→名词）
 * 与 -ness（形容词→名词，含辅音字母 + y 变 i 通路 happy→happiness）。
 * 后缀面取派生正字法的通用形：动→名用 -ion（-ment / -ing 同族），计划票里的 -tion 是它的 t 词干形态。
 */
const NOUN_TILES: readonly BuildTile[] = [
  { kind: 'suffix', text: '-s', ops: ['append'] },
  { kind: 'suffix', text: '-es', ops: ['append'] },
  { kind: 'suffix', text: '-ies', ops: ['replace-y'] },
  { kind: 'suffix', text: "'s", ops: ['append'] },
  { kind: 'suffix', text: "'", ops: ['append'] },
  { kind: 'suffix', text: '-ment', ops: ['append'] },
  // 动→名 -ion：直加（invent→invention、act→action）与去 e（educate→education、
  // celebrate→celebration）两条通路；discuss→discussion 的 -sion 是另一条通路，不声明
  { kind: 'suffix', text: '-ion', ops: ['drop-e', 'append'] },
  { kind: 'suffix', text: '-ness', ops: ['y-to-i', 'append'] },
  { kind: 'suffix', text: '-ing', ops: ['drop-e', 'double', 'append'] },
  // 名→形派生后缀 -y（question-db 04 票：sun→sunny、health→healthy 类题；
  // double 通路覆盖双写（sun→sunn+y），health 直加）
  { kind: 'suffix', text: '-y', ops: ['double', 'append'] },
  // 名→形派生后缀 -ous / -ful（question-db 05 票：danger→dangerous、care→careful 类题——
  // 01 票把这对后缀挂在形容词组，但派生题按所给词词性出块、given 是名词，须在本集合）
  { kind: 'suffix', text: '-ous', ops: ['drop-e', 'append'] },
  { kind: 'suffix', text: '-ful', ops: ['append'] },
  // 名→形派生后缀 -ly（question-db 10 票：friend→friendly、love→lovely 类题——
  // -ly 原只在形容词/副词集合，但派生题按所给词词性出块、given 是名词，须在本集合；
  // 直加通路：friend/love/month/week 等，无 y-to-i / drop-e 变体）
  { kind: 'suffix', text: '-ly', ops: ['append'] },
  { kind: 'func', text: 'of' },
  { kind: 'word', text: 'men' },
  { kind: 'word', text: 'women' },
  { kind: 'word', text: 'children' },
  { kind: 'word', text: 'feet' },
  { kind: 'word', text: 'teeth' },
  { kind: 'word', text: 'mice' },
  { kind: 'word', text: 'people' },
]

/** 代词块：人称代词全表（主格 / 宾格 / 形容词性物主 / 名词性物主 / 反身） */
const PRONOUN_TILES: readonly BuildTile[] = [
  { kind: 'word', text: 'I' },
  { kind: 'word', text: 'me' },
  { kind: 'word', text: 'my' },
  { kind: 'word', text: 'mine' },
  { kind: 'word', text: 'myself' },
  { kind: 'word', text: 'we' },
  { kind: 'word', text: 'us' },
  { kind: 'word', text: 'our' },
  { kind: 'word', text: 'ours' },
  { kind: 'word', text: 'ourselves' },
  { kind: 'word', text: 'you' },
  { kind: 'word', text: 'your' },
  { kind: 'word', text: 'yours' },
  { kind: 'word', text: 'yourself' },
  { kind: 'word', text: 'yourselves' },
  { kind: 'word', text: 'he' },
  { kind: 'word', text: 'him' },
  { kind: 'word', text: 'his' },
  { kind: 'word', text: 'himself' },
  { kind: 'word', text: 'she' },
  { kind: 'word', text: 'her' },
  { kind: 'word', text: 'hers' },
  { kind: 'word', text: 'herself' },
  { kind: 'word', text: 'it' },
  { kind: 'word', text: 'its' },
  { kind: 'word', text: 'itself' },
  { kind: 'word', text: 'they' },
  { kind: 'word', text: 'them' },
  { kind: 'word', text: 'their' },
  { kind: 'word', text: 'theirs' },
  { kind: 'word', text: 'themselves' },
]

/**
 * 数词块：序数词全表（整词块）。基数词变序数词的通路不规则（second / twelfth 无法
 * 由词缀拼出），与人称代词同纪律走全表；复合序数词（twenty-first 等）暂不收，
 * 题库出现时扩表（校验器「可拼出」断言会拦住缺口）。
 */
const ORDINAL_TILES: readonly BuildTile[] = [
  { kind: 'word', text: 'first' },
  { kind: 'word', text: 'second' },
  { kind: 'word', text: 'third' },
  { kind: 'word', text: 'fourth' },
  { kind: 'word', text: 'fifth' },
  { kind: 'word', text: 'sixth' },
  { kind: 'word', text: 'seventh' },
  { kind: 'word', text: 'eighth' },
  { kind: 'word', text: 'ninth' },
  { kind: 'word', text: 'tenth' },
  { kind: 'word', text: 'eleventh' },
  { kind: 'word', text: 'twelfth' },
  { kind: 'word', text: 'thirteenth' },
  { kind: 'word', text: 'fifteenth' },
  { kind: 'word', text: 'twentieth' },
  { kind: 'word', text: 'thirtieth' },
  { kind: 'word', text: 'fortieth' },
  { kind: 'word', text: 'fiftieth' },
  { kind: 'word', text: 'sixtieth' },
  { kind: 'word', text: 'seventieth' },
  { kind: 'word', text: 'eightieth' },
  { kind: 'word', text: 'ninetieth' },
  { kind: 'word', text: 'hundredth' },
]

/** 按词性分组的固定全量块集合（静态单源：不依赖任何题目或档案数据） */
export const TILE_SETS: Readonly<Record<Pos, readonly BuildTile[]>> = {
  动词: VERB_TILES,
  形容词: ADJ_ADV_TILES,
  副词: ADJ_ADV_TILES,
  名词: NOUN_TILES,
  代词: PRONOUN_TILES,
  数词: ORDINAL_TILES,
}
