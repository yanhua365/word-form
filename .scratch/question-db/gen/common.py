"""question-db 批 9–12 AI 补产生成器公共层（10 票）。

从紧凑记录展开为完整 QuestionRecord JSON：
- pointOptions 按叶固定选项集（主考点 + 三个真叶干扰项）
- variantGroup 按 (考点, given) 在批内分组编号（批 9: 901+，批 10: 1001+，批 11: 1101+，批 12: 1201+）
- parts 缺省 = [pre 片段, 空格, post 片段]（可逐题覆盖）
- 自检：answer/wrong 规范形、防撞（句面 vs 既有 400 题 + 批内）、批内配比 15:35
- scope/cheat 从 questions.json 原样拷贝（与引擎锁死的 10 组 29 叶同源）

用法：python3 gen9.py → 写 batch-9.json（含自检输出）。
"""

import json
import os
import re
import sys
from collections import Counter, OrderedDict

HERE = os.path.dirname(os.path.abspath(__file__))
QDB = os.path.dirname(HERE)
BANK = os.path.join(QDB, 'questions.json')
WORD_RE = re.compile(r"[a-z]+(?:'[a-z]+)?")

with open(BANK, encoding='utf-8') as f:
    FINAL = json.load(f)
SCOPE = FINAL['data']['scope']
CHEAT = FINAL['data']['cheat']
EXISTING_SENTS = [
    (q['pre'] + ' ' + q['answer'] + ' ' + q['post']).strip().lower()
    for q in FINAL['data']['questions']
]

# 每叶的 pointOptions 固定选项集（全部为真叶；主考点恒在首位）
LEAF_OPTIONS = {
    '比较级': ['比较级', '最高级', '形容词变副词', '系动词后接形容词'],
    '最高级': ['最高级', '比较级', '系动词后接形容词', '形容词变副词'],
    '形容词变副词': ['形容词变副词', '修饰实义动词', '副词比较级 / 最高级', '系动词后接形容词'],
    '修饰实义动词': ['修饰实义动词', '形容词变副词', '副词比较级 / 最高级', '最高级'],
    '副词比较级 / 最高级': ['副词比较级 / 最高级', '比较级', '最高级', '形容词变副词'],
    '单复数（规则）': ['单复数（规则）', '单复数（不规则）', "所有格 · 's/of", '派生（名词↔动词↔形容词）'],
    '单复数（不规则）': ['单复数（不规则）', '单复数（规则）', "所有格 · 's/of", '派生（名词↔动词↔形容词）'],
    "所有格 · 's/of": ["所有格 · 's/of", '单复数（规则）', '名词性物主', '派生（名词↔动词↔形容词）'],
    '一般现在时': ['一般现在时', '三单（主谓一致）', '一般过去时', '现在进行时'],
    '三单（主谓一致）': ['三单（主谓一致）', '一般现在时', '一般过去时', '现在进行时'],
    '一般过去时': ['一般过去时', '现在进行时', '过去进行时', '一般将来时'],
    '现在进行时': ['现在进行时', '一般现在时', '过去进行时', '一般将来时'],
    '一般将来时': ['一般将来时', '一般现在时', '一般过去时', '情态动词后接原形'],
    '过去进行时': ['过去进行时', '现在进行时', '一般过去时', '过去分词（被动 / 完成）'],
    '过去分词（被动 / 完成）': ['过去分词（被动 / 完成）', '一般过去时', '现在进行时', '情态动词后接原形'],
    '情态动词后接原形': ['情态动词后接原形', '一般现在时', '不定式作宾语', '动名词作宾语'],
    '主格 / 宾格': ['主格 / 宾格', '形容词性物主', '名词性物主', '反身代词'],
    '形容词性物主': ['形容词性物主', '名词性物主', '主格 / 宾格', '反身代词'],
    '名词性物主': ['名词性物主', '形容词性物主', '主格 / 宾格', '反身代词'],
    '反身代词': ['反身代词', '主格 / 宾格', '形容词性物主', '名词性物主'],
    '基数词变序数词': ['基数词变序数词', 'the + 序数词表"第几"', '单复数（规则）', '派生（名词↔动词↔形容词）'],
    'the + 序数词表"第几"': ['the + 序数词表"第几"', '基数词变序数词', '单复数（规则）', "所有格 · 's/of"],
    '动名词作宾语': ['动名词作宾语', '不定式作宾语', '介词后 doing', '表目的 to do'],
    '表目的 to do': ['表目的 to do', '不定式作宾语', '动名词作宾语', '介词后 doing'],
    '介词后 doing': ['介词后 doing', '动名词作宾语', '不定式作宾语', '表目的 to do'],
    '不定式作宾语': ['不定式作宾语', '动名词作宾语', '情态动词后接原形', '介词后 doing'],
    '派生（名词↔动词↔形容词）': ['派生（名词↔动词↔形容词）', '形容词变副词', '单复数（不规则）', '系动词后接形容词'],
}

ICPT_RE = re.compile(r'(填|用|选)(形容词|副词|名词|动词|代词|数词)')


def build_records(batch_id, vg_base, items):
    """items: 紧凑记录列表（dict，见 gen9.py），展开为完整题库记录列表。"""
    records = []
    vg_map = {}
    for it in items:
        point = it['point']
        opts = LEAF_OPTIONS[point]
        assert opts[0] == point, f"{it['id']}: pointOptions 首项必须是主考点"
        icpt = it['icpt']
        assert icpt.rstrip().endswith('？'), f"{it['id']}: icptWhy 应以问句收尾"
        assert not ICPT_RE.search(icpt), f"{it['id']}: icptWhy 出现词性结论：{it['id']}"
        assert it['answer'] == it['answer'].strip().lower(), f"{it['id']}: answer 非规范形"
        seen = set()
        for key, typ, rule in it['wrongs']:
            k = key.strip().lower()
            assert k not in seen, f"{it['id']}: wrong 键碰撞 {key}"
            seen.add(k)
            assert k != it['answer'], f"{it['id']}: wrong 键等于 answer"
        vkey = (point, it['given'])
        if vkey not in vg_map:
            vg_map[vkey] = vg_base + len(vg_map)
        parts = it.get('parts')
        if parts is None:
            pc, pl = it.get('partPre', ('pred', '谓语'))
            parts = [{'t': it['pre'].strip(), 'c': pc, 'label': pl},
                     {'blank': True, 'label': it.get('blankLabel', '空格')},
                     {'t': it['post'].strip(), 'c': it.get('postC', 'adv')}]
            if it.get('postLabel'):
                parts[-1]['label'] = it['postLabel']
        else:
            parts = [
                {'t': p[0], 'c': p[1] or 'adv',
                 **({'label': p[2]} if len(p) > 2 and p[2] else {})} if isinstance(p, tuple)
                else {'blank': True, 'label': p.get('label', '空格')}
                for p in parts
            ]
        rec = OrderedDict([
            ('id', f"{batch_id}-{it['id']}"),
            ('pre', it['pre']),
            ('post', it['post']),
            ('given', it['given']),
            ('pos', it['pos']),
            ('point', point),
            ('pointOptions', opts),
            ('pointHint', it['hint']),
            ('icptWhy', icpt),
            ('answer', it['answer']),
            ('wrong', OrderedDict(
                (k.strip().lower(), {'type': typ, 'rule': rule}) for k, typ, rule in it['wrongs'])),
            ('clues', it['clues']),
            ('cheatRefs', [{'g': g, 'rows': rows} for g, rows in it['cheat']]),
            ('parts', parts),
            ('hard', False),
            ('difficulty', it['diff']),
            ('variantGroup', vg_map[vkey]),
            ('source', {'kind': 'AI 生成'}),
        ])
        records.append(rec)
    return records


def check(records):
    """批内自检：防撞、配比、叶分布。"""
    errs = []
    seen = {}
    for r in records:
        s = (r['pre'] + ' ' + r['answer'] + ' ' + r['post']).strip().lower()
        if s in EXISTING_SENTS:
            errs.append(f"撞既有库：{r['id']} {s}")
        if s in seen:
            errs.append(f"批内撞题：{r['id']} 与 {seen[s]}")
        seen[s] = r['id']
    diff = Counter(r['difficulty'] for r in records)
    n = len(records)
    basics = diff.get('基础', 0)
    ratio = basics / n
    leaves = Counter(r['point'] for r in records)
    print(f"题数 {n} · 基础 {basics} / 中考 {n - basics}（配比 {ratio:.3f}）")
    print('叶分布:', dict(leaves))
    if abs(ratio - 0.3) > 0.06:
        errs.append(f"批内配比越界：基础 {basics}/{n}")
    if errs:
        for e in errs:
            print('!!', e)
        sys.exit(1)


def dump(records, out_name):
    path = os.path.join(QDB, out_name)
    doc = OrderedDict([
        ('//', f"question-db 批 {out_name.split('-')[1][0]}（10 票批 9–12 AI 补产收口）："
               f"{len(records)} 题全 AI 生成；scope/cheat 与内置题库同源；"
               "带 // 前缀的键是注释，校验器忽略。"),
        ('schemaVersion', 1),
        ('data', OrderedDict([('questions', records), ('cheat', CHEAT), ('scope', SCOPE)])),
    ])
    with open(path, 'w', encoding='utf-8') as f:
        json.dump(doc, f, ensure_ascii=False, indent=1)
        f.write('\n')
    print(f"已写入 {path}")
