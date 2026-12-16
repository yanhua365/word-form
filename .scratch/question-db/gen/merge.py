#!/usr/bin/env python3
"""把批文件合入 questions.json 终库（10 票）：python3 merge.py batch-9.json [batch-10.json ...]
重生成 data.questions（批 1..12 顺序拼接），重跑终库契约由 CLI 完成（预期过渡期信号见 plan §10.4）。"""

import json
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
QDB = os.path.dirname(HERE)
BANK = os.path.join(QDB, 'questions.json')

with open(BANK, encoding='utf-8') as f:
    doc = json.load(f)

merged = doc['data']['questions']
ids = {q['id'] for q in merged}
for path in sys.argv[1:]:
    with open(os.path.join(QDB, os.path.basename(path)), encoding='utf-8') as f:
        bq = json.load(f)['data']['questions']
    for q in bq:
        assert q['id'] not in ids, f"id 重复：{q['id']}"
        ids.add(q['id'])
    merged += bq

doc['data']['questions'] = merged
doc['//'] = ('question-db 终库（10 票批 9–12 合并推进）——'
             'batch-1..12 全量合并；scope/cheat 与内置题库同源；'
             '带 // 前缀的键是注释，校验器忽略。')
with open(BANK, 'w', encoding='utf-8') as f:
    json.dump(doc, f, ensure_ascii=False, indent=1)
    f.write('\n')
print(f"终库已更新：{len(merged)} 题")
