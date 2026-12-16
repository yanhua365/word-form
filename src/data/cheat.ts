import type { CheatGroup } from './types'

/**
 * 速查表（按词性分组，每行 [线索, 结论]）。组名与范围树组名是同一套（question-db 01 票
 * 起为十组：独立「所有格」组折进名词组尾两行、新增「词性转换」组）。
 * 方法页、悬浮全表、题后相关条目三处共用这一份单一数据源（spec：数据模型）。
 * 行号被题目 cheatRefs 引用：只在组尾追加、不删不插，已有引用索引不变。
 */
export const CHEAT: CheatGroup[] = [
  {
    g: '形容词',
    rows: [
      ['be / look / sound / feel / smell / taste / get / become 后', '表语用形容词'],
      ['名词前面', '形容词修饰名词'],
      ['than', '比较级'],
      ['much / even / a little', '加强比较级'],
      ['the +（in / of…）范围', '最高级'],
    ],
  },
  {
    g: '副词',
    rows: [
      ['实义动词之后（修饰动作）', '用副词'],
      ['修饰整句（句首 / 句尾）', '用副词'],
      ['than 前后比动作（get up earlier）', '副词比较级（y → i 加 -er）'],
      ['the +（in / of…）范围比动作', '副词最高级'],
    ],
  },
  {
    g: '名词',
    rows: [
      ['a / an / the 后', '用名词'],
      ['介词后', '用名词'],
      ['one of …', '复数名词'],
      ['many / few 后', '复数'],
      ['数词 > 1（two / three…）后', '复数名词'],
      ['much / little 后', '不可数'],
      ['every / each 后', '单数'],
      ['man→men、child→children', '不规则复数'],
      ['"某某的"（人 / 有生命）', "名词加 's"],
      ['of + 名词（事物 / 无生命）', 'of 所有格'],
    ],
  },
  {
    g: '动词',
    rows: [
      ['情态动词 / to 后', '原形'],
      ['enjoy / finish / practise 后', 'doing'],
      ['主语三单 + 一般现在时', '动词加 s / es'],
      ['yesterday / last… / now / Look!', '先定时态再定形式'],
      ['tomorrow / next… / will 之后', '一般将来时 will / be going to do'],
      ['当时正在进行（was / were + doing）', '过去进行时'],
      ['have / has / had 之后；被动 be 之后', '动词用过去分词（done）'],
    ],
  },
  {
    g: '代词',
    rows: [
      ['作主语', '主格（I / he / they）'],
      ['动词、介词后', '宾格（me / him / them）'],
      ['名词前面', '形容词性物主（my / his）'],
      ['后面无名词', '名词性物主（mine / his）'],
      ['主语和宾语是同一人或物', '反身代词（myself / themselves）'],
    ],
  },
  {
    g: '数词',
    rows: [
      ['"第几" / the 后', '序数词'],
      ['表数量', '基数词'],
      ['nine→ninth、twelve→twelfth', '不规则拼写'],
    ],
  },
  {
    g: '否定前缀',
    rows: [
      ['构成反义', 'un- / im- / in- / dis-'],
      ['p / b / m 开头的词根', '用 im-（impolite）'],
    ],
  },
  {
    g: '非谓语',
    rows: [
      ['作主语、宾语', 'doing'],
      ['表目的', 'to do'],
      ['介词后', 'doing'],
      ['want / decide / hope 之后', 'to do（不定式作宾语）'],
    ],
  },
  {
    g: '词性转换',
    rows: [
      ['名词 → 形容词', '加 -ous / -ful（danger→dangerous、care→careful）'],
      ['动词 → 名词', '加 -ment / -tion / -ing（develop→development、educate→education、train→training）'],
      ['形容词 → 名词', '加 -ness（happy→happiness、kind→kindness）'],
    ],
  },
]
