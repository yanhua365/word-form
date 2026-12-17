/**
 * 内置题库（question-db 600 题终库，ADR-0005）——由 scripts/gen-bank.mjs 生成，勿手改。
 * 数据源：.scratch/question-db/questions.json（产线 master；改题回产线改 JSON 后重跑 npm run qdb:gen）。
 * scope / cheat 不在本文件——单源在 src/data/scope.ts / cheat.ts（与 JSON 自带段
 * 逐字一致，question-db 12 票核对）。
 */
import type { QuestionRecord } from './types'

export const QUESTIONS: QuestionRecord[] = [
  {
    "id": "b1-s1",
    "pre": "Mike is from America. He ",
    "post": " English.",
    "given": "speak",
    "pos": "动词",
    "point": "三单（主谓一致）",
    "subPoints": [
      "一般现在时"
    ],
    "pointOptions": [
      "三单（主谓一致）",
      "一般现在时",
      "一般过去时",
      "情态动词后接原形"
    ],
    "pointHint": "he 是第三人称单数，句子说的是现在的一般情况——动词要跟主语的\"数\"一致。",
    "icptWhy": "空格前面是主语 <b>He</b>，空格本身是这句话的<b>谓语</b>，后面还带着宾语 English。想想：能作谓语的，是什么词性的词？",
    "answer": "speaks",
    "wrong": {
      "speak": {
        "type": "形式错",
        "rule": "he 是第三人称单数，一般现在时的动词要加 -s"
      },
      "spoke": {
        "type": "形式错",
        "rule": "句子说现在的一般情况（来自美国、说英语），不用过去式"
      },
      "speaking": {
        "type": "形式错",
        "rule": "这里缺谓语动词，不能用 -ing 形式"
      }
    },
    "clues": [
      "he 是第三人称单数 → 动词加 -s",
      "speak → speaks"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          2
        ]
      }
    ],
    "parts": [
      {
        "t": "Mike is from America. He",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": "English.",
        "c": "obj",
        "label": "宾语"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 101,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/赠品/初中英语资料/中考英语试题分类汇编-单选.txt · 动词的时态（2010·湖北省武汉市，26）；单选改编"
    },
    "givenPos": "动词"
  },
  {
    "id": "b1-s2",
    "pre": "—Alice, please tell Eric to call me when he ",
    "post": " back.—No problem.",
    "given": "come",
    "pos": "动词",
    "point": "三单（主谓一致）",
    "subPoints": [
      "一般现在时"
    ],
    "pointOptions": [
      "三单（主谓一致）",
      "一般现在时",
      "一般将来时",
      "一般过去时"
    ],
    "pointHint": "when 引导的时间状语从句：主句说将来的事，从句要用一般现在时；he 又是三单——两个考点一起考。",
    "icptWhy": "空格在 <b>when</b> 引导的从句里充当<b>谓语</b>，主语是 <b>he</b>，后面带着方向词 back。想想：从句谓语的位置该站什么词性的词？",
    "answer": "comes",
    "wrong": {
      "come": {
        "type": "形式错",
        "rule": "he 是第三人称单数，动词要加 -s"
      },
      "will come": {
        "type": "形式错",
        "rule": "when 引导的时间状语从句用一般现在时表将来（主将从现）"
      },
      "came": {
        "type": "形式错",
        "rule": "说的是还没发生（将来）的事，不用过去式"
      }
    },
    "clues": [
      "when 从句：主将从现 → 用一般现在时",
      "he 三单 → come 加 -s：comes"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          2,
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "—Alice, please tell Eric to call me",
        "c": "pred",
        "label": "祈使主句"
      },
      {
        "t": "when he",
        "c": "adv",
        "label": "时间状语从句"
      },
      {
        "blank": true,
        "label": "从句谓语位置"
      },
      {
        "t": "back.—No problem.",
        "c": "adv"
      }
    ],
    "hard": true,
    "diagram": {
      "subj": "he",
      "blank": "comes",
      "blankLabel": "从句谓语位置（主将从现 + 三单）",
      "why": "when 引导的时间状语从句用一般现在时表将来（主将从现）；主语 he 是三单，come 要加 -s：comes。"
    },
    "difficulty": "中考",
    "variantGroup": 130,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/赠品/初中英语资料/中考英语试题分类汇编-单选.txt · 动词的时态（2010·山东省莱芜市，26）；单选改编"
    },
    "givenPos": "动词"
  },
  {
    "id": "b1-p1",
    "pre": "I ",
    "post": " a mistake. Please don't be angry with me.",
    "given": "make",
    "pos": "动词",
    "point": "一般过去时",
    "pointOptions": [
      "一般过去时",
      "现在进行时",
      "一般将来时",
      "过去分词（被动 / 完成）"
    ],
    "pointHint": "说话人在为已经发生的事道歉——错误是刚才犯下的。",
    "icptWhy": "空格在主语 <b>I</b> 后面充当<b>谓语</b>，后面带着宾语 a mistake。想想：能带上宾语的谓语位置，是什么词性的词？",
    "answer": "made",
    "wrong": {
      "make": {
        "type": "形式错",
        "rule": "错误已经发生（说话人在道歉），用一般过去时"
      },
      "maked": {
        "type": "拼写错",
        "rule": "make 是不规则动词，过去式是 made"
      },
      "have made": {
        "type": "形式错",
        "rule": "句中没有完成时的暗示（for / since / already），直接用过去式"
      }
    },
    "clues": [
      "道歉语境 → 事已发生 → 一般过去时",
      "make → made（不规则）"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "I",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": "a mistake.",
        "c": "obj",
        "label": "宾语"
      },
      {
        "t": "Please don't be angry with me.",
        "c": "pred"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 102,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/赠品/初中英语资料/中考英语试题分类汇编-单选.txt · 动词的时态（2010·河北省卷，39）；单选改编"
    },
    "givenPos": "动词"
  },
  {
    "id": "b1-p2",
    "pre": "He ",
    "post": " his umbrella to me yesterday, so I didn't get wet.",
    "given": "lend",
    "pos": "动词",
    "point": "一般过去时",
    "pointOptions": [
      "一般过去时",
      "一般现在时",
      "现在进行时",
      "情态动词后接原形"
    ],
    "pointHint": "yesterday 把时间定死在昨天——发生在过去的一次动作。",
    "icptWhy": "空格在主语 <b>He</b> 后面充当<b>谓语</b>，后面接 his umbrella / to me。想想：能带宾语的谓语位置，是什么词性的词？",
    "answer": "lent",
    "wrong": {
      "lend": {
        "type": "形式错",
        "rule": "yesterday 是过去时间，用一般过去时"
      },
      "lended": {
        "type": "拼写错",
        "rule": "lend 是不规则动词，过去式是 lent"
      }
    },
    "clues": [
      "yesterday → 一般过去时",
      "lend → lent（不规则）"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "He",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": "his umbrella",
        "c": "obj",
        "label": "宾语"
      },
      {
        "t": "to me yesterday, so I didn't get wet.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 102,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/赠品/初中英语资料/中考英语试题分类汇编-单选.txt · 动词的时态（2010·江苏省盐城市，5）；单选改编"
    },
    "givenPos": "动词"
  },
  {
    "id": "b1-n1",
    "pre": "—Where's Li Hua?—Look! He ",
    "post": " tennis on the playground.",
    "given": "play",
    "pos": "动词",
    "point": "现在进行时",
    "pointOptions": [
      "现在进行时",
      "一般现在时",
      "一般过去时",
      "过去进行时"
    ],
    "pointHint": "Look! 提示动作正在发生；he 是单数 → be 动词用 is。",
    "icptWhy": "空格前面是主语 <b>He</b>，空格本身就是这句话的<b>谓语</b>位置，后面还带着宾语 tennis。想想：能作谓语的，是什么词性的词？",
    "answer": "is playing",
    "wrong": {
      "plays": {
        "type": "形式错",
        "rule": "Look! 提示动作正在进行，要用现在进行时"
      },
      "playing": {
        "type": "形式错",
        "rule": "缺 be 动词：进行时要用 be + doing"
      },
      "are playing": {
        "type": "形式错",
        "rule": "he 是第三人称单数，be 动词用 is，不用 are"
      },
      "played": {
        "type": "形式错",
        "rule": "Look! 提示此刻正在打，不是过去打的"
      }
    },
    "clues": [
      "Look! → 动作正在进行 → 现在进行时",
      "he 三单 → be 用 is → is playing"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "—Where's Li Hua?—Look! He",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": "tennis",
        "c": "obj",
        "label": "宾语"
      },
      {
        "t": "on the playground.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 103,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/赠品/初中英语资料/中考英语试题分类汇编-单选.txt · 动词的时态（2010·青海省、宁夏，32）；单选改编"
    },
    "givenPos": "动词"
  },
  {
    "id": "b1-n2",
    "pre": "Today is Father's Day. My mother ",
    "post": " a special dinner for my grandpa now.",
    "given": "prepare",
    "pos": "动词",
    "point": "现在进行时",
    "pointOptions": [
      "现在进行时",
      "一般现在时",
      "一般过去时",
      "一般将来时"
    ],
    "pointHint": "now 提示此刻正在做饭；prepare 变 -ing 要先去 e。",
    "icptWhy": "空格前面是主语 <b>My mother</b>，空格本身是这句话的<b>谓语</b>位置，后面带着宾语 a special dinner。想想：能作谓语的，是什么词性的词？",
    "answer": "is preparing",
    "wrong": {
      "prepares": {
        "type": "形式错",
        "rule": "now 提示动作正在进行，用现在进行时"
      },
      "is prepareing": {
        "type": "拼写错",
        "rule": "prepare 以 e 结尾，要先去 e 再加 -ing：preparing"
      },
      "prepared": {
        "type": "形式错",
        "rule": "now 是现在，不是过去"
      }
    },
    "clues": [
      "now → 现在进行时",
      "prepare → preparing（去 e 加 -ing）"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "Today is Father's Day. My mother",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": "a special dinner",
        "c": "obj",
        "label": "宾语"
      },
      {
        "t": "for my grandpa now.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 103,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/赠品/初中英语资料/中考英语试题分类汇编-单选.txt · 动词的时态（2010·上海市，39）；单选改编"
    },
    "givenPos": "动词"
  },
  {
    "id": "b1-pa1",
    "pre": "It ",
    "post": " heavily when I left the cinema.",
    "given": "rain",
    "pos": "动词",
    "point": "过去进行时",
    "pointOptions": [
      "过去进行时",
      "一般过去时",
      "现在进行时",
      "过去分词（被动 / 完成）"
    ],
    "pointHint": "when I left 是过去的一个时间点——那一刻雨正在下。",
    "icptWhy": "空格在主语 <b>It</b> 后面充当<b>谓语</b>，后面是 when 引导的时间状语从句。想想：能作谓语的，是什么词性的词？",
    "answer": "was raining",
    "wrong": {
      "rained": {
        "type": "形式错",
        "rule": "when I left 强调\"那一刻正在下\"，要用过去进行时"
      },
      "is raining": {
        "type": "形式错",
        "rule": "left 是过去式——说的是过去的场景，不用现在进行时"
      },
      "was rained": {
        "type": "形式错",
        "rule": "rain 是不及物动词，没有被动语态"
      }
    },
    "clues": [
      "when I left（过去时点）→ 过去进行时",
      "It 三单 → was + raining"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          5
        ]
      }
    ],
    "parts": [
      {
        "t": "It",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": "heavily",
        "c": "adv",
        "label": "状语"
      },
      {
        "t": "when I left the cinema.",
        "c": "adv",
        "label": "时间状语从句"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 104,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/赠品/初中英语资料/中考英语试题分类汇编-单选.txt · 动词的时态（2010·北京市，33）；单选改编"
    },
    "givenPos": "动词"
  },
  {
    "id": "b1-pa2",
    "pre": "I ",
    "post": " my clothes, and the phone rang.",
    "given": "wash",
    "pos": "动词",
    "point": "过去进行时",
    "pointOptions": [
      "过去进行时",
      "一般过去时",
      "现在进行时",
      "情态动词后接原形"
    ],
    "pointHint": "the phone rang 是插进来的那一刻——那时洗衣服正在发生。",
    "icptWhy": "空格在主语 <b>I</b> 后面充当<b>谓语</b>，后面带着宾语 my clothes。想想：能作谓语的，是什么词性的词？",
    "answer": "was washing",
    "wrong": {
      "washed": {
        "type": "形式错",
        "rule": "the phone rang 打断的是\"正在进行的动作\"，用过去进行时"
      },
      "am washing": {
        "type": "形式错",
        "rule": "rang 是过去式——整个场景在过去"
      },
      "were washing": {
        "type": "形式错",
        "rule": "主语 I 搭配 was，不用 were"
      }
    },
    "clues": [
      "and the phone rang（过去插入）→ 过去进行时",
      "I → was + washing"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          5
        ]
      }
    ],
    "parts": [
      {
        "t": "I",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": "my clothes,",
        "c": "obj",
        "label": "宾语"
      },
      {
        "t": "and the phone rang.",
        "c": "pred"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 104,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/赠品/初中英语资料/中考英语试题分类汇编-单选.txt · 动词的时态（2010·河北省卷，44）；单选改编"
    },
    "givenPos": "动词"
  },
  {
    "id": "b1-pa3",
    "pre": "I ",
    "post": " my breakfast at half past six yesterday morning.",
    "given": "have",
    "pos": "动词",
    "point": "过去进行时",
    "pointOptions": [
      "过去进行时",
      "一般过去时",
      "现在进行时",
      "情态动词后接原形"
    ],
    "pointHint": "昨天六点半那个时刻——吃早饭的动作正在进行。",
    "icptWhy": "空格在主语 <b>I</b> 后面充当<b>谓语</b>，后面带着宾语 my breakfast。想想：能作谓语的，是什么词性的词？",
    "answer": "was having",
    "wrong": {
      "had": {
        "type": "形式错",
        "rule": "at half past six 是过去的具体时刻——强调\"那时正在吃\"，用过去进行时"
      },
      "was haveing": {
        "type": "拼写错",
        "rule": "have 以 e 结尾，去 e 再加 -ing：having"
      },
      "am having": {
        "type": "形式错",
        "rule": "yesterday morning 是过去时间"
      }
    },
    "clues": [
      "at half past six yesterday morning → 过去时刻正在进行 → 过去进行时",
      "have → having（去 e 加 -ing）"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          5
        ]
      }
    ],
    "parts": [
      {
        "t": "I",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": "my breakfast",
        "c": "obj",
        "label": "宾语"
      },
      {
        "t": "at half past six yesterday morning.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 104,
    "source": {
      "kind": "专项",
      "ref": "raw/天津中考真题/赠品/初中英语资料/初中英语8种时态分类练习及答案.doc · 过去进行时专练·用动词的适当形式填空（二）第 1 题"
    },
    "givenPos": "动词"
  },
  {
    "id": "b1-fut1",
    "pre": "Mary's birthday is next Monday, her mother ",
    "post": " her a present.",
    "given": "give",
    "pos": "动词",
    "point": "一般将来时",
    "pointOptions": [
      "一般将来时",
      "一般现在时",
      "一般过去时",
      "情态动词后接原形"
    ],
    "pointHint": "next Monday 是将来时间——礼物还没送。",
    "icptWhy": "空格前面是主语 <b>her mother</b>，空格本身是这句话的<b>谓语</b>位置，后面带着双宾语 her / a present。想想：能作谓语的，是什么词性的词？",
    "answer": "will give",
    "wrong": {
      "gives": {
        "type": "形式错",
        "rule": "next Monday 是将来时间，用一般将来时"
      },
      "will gives": {
        "type": "拼写错",
        "rule": "will 后面接动词原形，不加 -s：will give"
      },
      "gave": {
        "type": "形式错",
        "rule": "生日在 next Monday——还没发生"
      }
    },
    "clues": [
      "next Monday → 一般将来时",
      "will + give 原形 → will give"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          4
        ]
      }
    ],
    "parts": [
      {
        "t": "Mary's birthday is next Monday, her mother",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": "her",
        "c": "obj",
        "label": "间接宾语"
      },
      {
        "t": "a present.",
        "c": "obj",
        "label": "直接宾语"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 105,
    "source": {
      "kind": "专项",
      "ref": "raw/天津中考真题/赠品/初中英语资料/初中一般将来时讲解练习及答案.doc · 用所给动词的一般将来时填空 第 4 题"
    },
    "givenPos": "动词"
  },
  {
    "id": "b1-fut2",
    "pre": "He ",
    "post": " to us as soon as he gets there.",
    "given": "write",
    "pos": "动词",
    "point": "一般将来时",
    "pointOptions": [
      "一般将来时",
      "一般现在时",
      "一般过去时",
      "过去进行时"
    ],
    "pointHint": "as soon as he gets there 说的是将来的事——主句的动作还没发生。",
    "icptWhy": "空格前面是主语 <b>He</b>，空格本身是主句的<b>谓语</b>位置，后面带着 to us。想想：能作谓语的，是什么词性的词？",
    "answer": "will write",
    "wrong": {
      "writes": {
        "type": "形式错",
        "rule": "as soon as he gets there 说的是将来的事——主句用一般将来时（主将从现）"
      },
      "will writes": {
        "type": "拼写错",
        "rule": "will 后面接动词原形：will write"
      },
      "wrote": {
        "type": "形式错",
        "rule": "gets 用一般现在时说明整件事还没发生，不用过去式"
      }
    },
    "clues": [
      "as soon as 从句用现在时 → 主句用一般将来时",
      "will + write 原形 → will write"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          4
        ]
      }
    ],
    "parts": [
      {
        "t": "He",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": "to us",
        "c": "adv"
      },
      {
        "t": "as soon as he gets there.",
        "c": "adv",
        "label": "时间状语从句"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 105,
    "source": {
      "kind": "专项",
      "ref": "raw/天津中考真题/赠品/初中英语资料/初中一般将来时讲解练习及答案.doc · 单项选择 第 12 题；单选改编"
    },
    "givenPos": "动词"
  },
  {
    "id": "b1-fut3",
    "pre": "Most of us don't think their team ",
    "post": ".",
    "given": "win",
    "pos": "动词",
    "point": "一般将来时",
    "pointOptions": [
      "一般将来时",
      "一般现在时",
      "情态动词后接原形",
      "过去分词（被动 / 完成）"
    ],
    "pointHint": "don't think 后面的从句说的是没打的比赛——将来会赢还是不会赢。",
    "icptWhy": "空格在 <b>think</b> 后面的从句里充当<b>谓语</b>，主语是 their team，没有别的动词撑着它。想想：从句谓语的位置该站什么词性的词？",
    "answer": "will win",
    "wrong": {
      "wins": {
        "type": "形式错",
        "rule": "比赛还没打——从句说的是将来的结果，用一般将来时"
      },
      "will wins": {
        "type": "拼写错",
        "rule": "will 后面接动词原形：will win"
      },
      "won": {
        "type": "形式错",
        "rule": "don't think 说明这是对将来的判断，不是过去的事实"
      }
    },
    "clues": [
      "比赛尚未进行 → 一般将来时",
      "will + win 原形 → will win"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          4
        ]
      }
    ],
    "parts": [
      {
        "t": "Most of us don't think",
        "c": "pred",
        "label": "主句"
      },
      {
        "t": "their team",
        "c": "subj",
        "label": "从句主语"
      },
      {
        "blank": true,
        "label": "从句谓语位置"
      },
      {
        "t": ".",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 105,
    "source": {
      "kind": "专项",
      "ref": "raw/天津中考真题/赠品/初中英语资料/初中一般将来时讲解练习及答案.doc · 用所给动词的一般将来时填空 第 10 题"
    },
    "givenPos": "动词"
  },
  {
    "id": "b1-fut4",
    "pre": "It is said that a new library ",
    "post": " in our school next year.",
    "given": "build",
    "pos": "动词",
    "point": "一般将来时",
    "subPoints": [
      "过去分词（被动 / 完成）"
    ],
    "pointOptions": [
      "一般将来时",
      "过去分词（被动 / 完成）",
      "一般过去时",
      "现在进行时"
    ],
    "pointHint": "next year 是将来；library 是\"被建\"的——will 后面还要接 be + 过去分词（built）。",
    "icptWhy": "空格在主语 <b>a new library</b> 后面充当从句的<b>谓语</b>，library 自己不会\"修建\"东西——它是被修的对象。想想：主语是动作的承受者时，谓语该是什么结构？",
    "answer": "will be built",
    "wrong": {
      "will build": {
        "type": "形式错",
        "rule": "library 是被建的（承受者），漏了被动：will be built"
      },
      "is built": {
        "type": "形式错",
        "rule": "next year 是将来时间，要用 will"
      },
      "will built": {
        "type": "拼写错",
        "rule": "被动结构要 be + 过去分词：will be built"
      }
    },
    "clues": [
      "next year → 一般将来时",
      "library 与 build 是被动关系 → will be + built（不规则分词）"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          4,
          6
        ]
      }
    ],
    "parts": [
      {
        "t": "It is said that",
        "c": "pred",
        "label": "主句"
      },
      {
        "t": "a new library",
        "c": "subj",
        "label": "从句主语"
      },
      {
        "blank": true,
        "label": "从句谓语位置"
      },
      {
        "t": "in our school next year.",
        "c": "adv"
      }
    ],
    "hard": true,
    "diagram": {
      "subj": "a new library",
      "blank": "will be built",
      "blankLabel": "从句谓语位置（一般将来时 + 被动）",
      "why": "next year 表将来用 will；library 与 build 是被动关系，will 后接 be + 过去分词（built 是不规则分词）：will be built。"
    },
    "difficulty": "中考",
    "variantGroup": 131,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b1-pp1",
    "pre": "English ",
    "post": " in Canada.",
    "given": "speak",
    "pos": "动词",
    "point": "过去分词（被动 / 完成）",
    "pointOptions": [
      "过去分词（被动 / 完成）",
      "一般现在时",
      "三单（主谓一致）",
      "现在进行时"
    ],
    "pointHint": "English 是\"被说\"的——be 后面接过去分词：被动语态。",
    "icptWhy": "空格在主语 <b>English</b> 后面充当<b>谓语</b>，English 自己不会\"说\"——它是被说的对象。想想：主语是动作的承受者时，谓语该是什么结构？",
    "answer": "is spoken",
    "wrong": {
      "speaks": {
        "type": "形式错",
        "rule": "English 与 speak 是被动关系（语言被人说），用被动语态"
      },
      "is speaking": {
        "type": "形式错",
        "rule": "这是被动关系，不是正在进行的动作"
      },
      "spoken": {
        "type": "形式错",
        "rule": "漏了 be 动词：被动语态要 be + 过去分词"
      }
    },
    "clues": [
      "English 与 speak 是被动关系 → be + done",
      "一般现在时 → is + spoken"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          6
        ]
      }
    ],
    "parts": [
      {
        "t": "English",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": "in Canada.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 106,
    "source": {
      "kind": "专项",
      "ref": "raw/天津中考真题/赠品/初中英语资料/初中被动语态练习题.doc · 大题一 第 2 题"
    },
    "givenPos": "动词"
  },
  {
    "id": "b1-pp2",
    "pre": "The road ",
    "post": " last year.",
    "given": "build",
    "pos": "动词",
    "point": "过去分词（被动 / 完成）",
    "pointOptions": [
      "过去分词（被动 / 完成）",
      "一般过去时",
      "现在进行时",
      "情态动词后接原形"
    ],
    "pointHint": "路是\"被修\"的——be 后面接过去分词；last year 定了过去。",
    "icptWhy": "空格在主语 <b>The road</b> 后面充当<b>谓语</b>，路自己不会\"修建\"——它是被修的对象。想想：主语是动作的承受者时，谓语该是什么结构？",
    "answer": "was built",
    "wrong": {
      "built": {
        "type": "形式错",
        "rule": "漏了 be 动词：被动语态要 be + 过去分词"
      },
      "is built": {
        "type": "形式错",
        "rule": "last year 是过去时间，be 用 was"
      },
      "builds": {
        "type": "形式错",
        "rule": "road 与 build 是被动关系，且 last year 是过去"
      }
    },
    "clues": [
      "road 与 build 是被动关系 → be + done",
      "last year → was built"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          6
        ]
      }
    ],
    "parts": [
      {
        "t": "The road",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": "last year.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 106,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/赠品/初中英语资料/中考英语试题分类汇编-单选.txt · 动词的语态（2010·北京市，34）；单选改编"
    },
    "givenPos": "动词"
  },
  {
    "id": "b1-pp3",
    "pre": "Rose came to Beijing in 2002. She ",
    "post": " here for eight years.",
    "given": "live",
    "pos": "动词",
    "point": "过去分词（被动 / 完成）",
    "pointOptions": [
      "过去分词（被动 / 完成）",
      "一般过去时",
      "一般将来时",
      "现在进行时"
    ],
    "pointHint": "for eight years 是\"延续到现在的一段时间\"——完成时的标志。",
    "icptWhy": "空格在主语 <b>She</b> 后面充当<b>谓语</b>，后面带着 for 引导的时间段。想想：能跟 for 八年这种\"延续至今的时段\"搭配的，是什么结构？",
    "answer": "has lived",
    "wrong": {
      "lived": {
        "type": "形式错",
        "rule": "for eight years 表示延续到现在的一段时间，用现在完成时"
      },
      "have lived": {
        "type": "形式错",
        "rule": "主语 she 是第三人称单数，助动词用 has"
      },
      "is living": {
        "type": "形式错",
        "rule": "进行时不表示\"延续至今的时段\"——for + 时段要用完成时"
      }
    },
    "clues": [
      "for eight years（延续至今的时段）→ 现在完成时",
      "she 三单 → has + lived"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          6
        ]
      }
    ],
    "parts": [
      {
        "t": "Rose came to Beijing in 2002. She",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": "here",
        "c": "adv"
      },
      {
        "t": "for eight years.",
        "c": "adv"
      }
    ],
    "hard": true,
    "diagram": {
      "subj": "She",
      "blank": "has lived",
      "blankLabel": "谓语位置（现在完成时）",
      "why": "for eight years 表延续到现在的时段，用 have/has + 过去分词；she 是三单 → has lived。"
    },
    "difficulty": "中考",
    "variantGroup": 106,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/赠品/初中英语资料/中考英语试题分类汇编-单选.txt · 动词的时态（2010·北京市，32）；单选改编"
    },
    "givenPos": "动词"
  },
  {
    "id": "b1-pp4",
    "pre": "—Would you like to see the film with me tonight?—Thank you very much, but I ",
    "post": " it already.",
    "given": "see",
    "pos": "动词",
    "point": "过去分词（被动 / 完成）",
    "pointOptions": [
      "过去分词（被动 / 完成）",
      "一般过去时",
      "一般将来时",
      "现在进行时"
    ],
    "pointHint": "already 是完成时的标志词——\"已经看过\"所以不去。",
    "icptWhy": "空格在主语 <b>I</b> 后面充当<b>谓语</b>，后面跟着 already。想想：already 这种\"已经\"的语境常搭配什么结构？",
    "answer": "have seen",
    "wrong": {
      "saw": {
        "type": "形式错",
        "rule": "already 是完成时的标志词，用现在完成时"
      },
      "have saw": {
        "type": "拼写错",
        "rule": "see 的过去分词是 seen（不规则）：have seen"
      },
      "has seen": {
        "type": "形式错",
        "rule": "主语 I 搭配 have，不用 has"
      }
    },
    "clues": [
      "already → 现在完成时",
      "see → seen（不规则）"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          6
        ]
      }
    ],
    "parts": [
      {
        "t": "—Would you like to see the film with me tonight?—Thank you very much, but I",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": "it already.",
        "c": "obj",
        "label": "宾语"
      }
    ],
    "hard": true,
    "diagram": {
      "subj": "I",
      "blank": "have seen",
      "blankLabel": "谓语位置（现在完成时）",
      "why": "already 是完成时的标志词；see 的过去分词是 seen，主语 I 用 have：have seen。"
    },
    "difficulty": "中考",
    "variantGroup": 106,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/赠品/初中英语资料/中考英语试题分类汇编-单选.txt · 动词的时态（2010·天津市，43）；单选改编（Avatar→the film）"
    },
    "givenPos": "动词"
  },
  {
    "id": "b1-mod1",
    "pre": "Everyone must ",
    "post": " through the gate when entering the park.",
    "given": "go",
    "pos": "动词",
    "point": "情态动词后接原形",
    "pointOptions": [
      "情态动词后接原形",
      "一般现在时",
      "不定式作宾语",
      "动名词作宾语"
    ],
    "pointHint": "must 是情态动词——它后面永远站动词原形：敢不敢不变。",
    "icptWhy": "空格前面是 <b>must</b>，空格在它后面充当谓语的核心，后面还带着 through the gate。想想：能站在情态动词后面的，是什么词性的词？",
    "answer": "go",
    "wrong": {
      "goes": {
        "type": "形式错",
        "rule": "must 是情态动词，后面接动词原形，不加 -s"
      },
      "to go": {
        "type": "形式错",
        "rule": "must 后面不加 to（不是 must to go）"
      },
      "going": {
        "type": "形式错",
        "rule": "must 后面不接 doing，用原形"
      }
    },
    "clues": [
      "must 是情态动词 → 后接原形",
      "go 保持原形（考点在\"敢不敢不变\"）"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          0
        ]
      }
    ],
    "parts": [
      {
        "t": "Everyone must",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": "through the gate",
        "c": "adv"
      },
      {
        "t": "when entering the park.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 107,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/赠品/初中英语资料/中考英语试题分类汇编-单选.txt · 情态动词和系动词（2010·上海市，45）；单选改编（security check/Expo→gate/park）"
    },
    "givenPos": "动词"
  },
  {
    "id": "b1-mod2",
    "pre": "You must ",
    "post": " the library book on time.",
    "given": "return",
    "pos": "动词",
    "point": "情态动词后接原形",
    "pointOptions": [
      "情态动词后接原形",
      "一般现在时",
      "不定式作宾语",
      "动名词作宾语"
    ],
    "pointHint": "must 是情态动词——它后面永远站动词原形。",
    "icptWhy": "空格前面是 <b>must</b>，空格在它后面充当谓语的核心，后面还带着宾语 the library book。想想：能站在情态动词后面的，是什么词性的词？",
    "answer": "return",
    "wrong": {
      "returns": {
        "type": "形式错",
        "rule": "must 后面接动词原形，不加 -s"
      },
      "to return": {
        "type": "形式错",
        "rule": "must 后面不加 to"
      },
      "returning": {
        "type": "形式错",
        "rule": "must 后面不接 doing，用原形"
      }
    },
    "clues": [
      "must 是情态动词 → 后接原形",
      "return 保持原形（考点在\"敢不敢不变\"）"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          0
        ]
      }
    ],
    "parts": [
      {
        "t": "You must",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": "the library book",
        "c": "obj",
        "label": "宾语"
      },
      {
        "t": "on time.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 107,
    "source": {
      "kind": "专项",
      "ref": "raw/天津中考真题/赠品/初中英语资料/初中英语情态动词详解练习题.doc · 巩固练习一 第 1 句"
    },
    "givenPos": "动词"
  },
  {
    "id": "b1-inf1",
    "pre": "We decided ",
    "post": " some trees on the hill.",
    "given": "plant",
    "pos": "动词",
    "point": "不定式作宾语",
    "pointOptions": [
      "不定式作宾语",
      "动名词作宾语",
      "情态动词后接原形",
      "介词后 doing"
    ],
    "pointHint": "decide 后面要接带 to 的不定式作宾语——\"决定去做某事\"。",
    "icptWhy": "空格跟在 <b>decided</b> 后面——decided 本身已是谓语，空格是它安排的另一个动作，作<b>宾语</b>。想想：decide 这类动词后面安排动作时，常用什么形式？",
    "answer": "to plant",
    "wrong": {
      "plant": {
        "type": "形式错",
        "rule": "decide 后面接带 to 的不定式：decide to do"
      },
      "planting": {
        "type": "形式错",
        "rule": "decide 后面不接 doing，接 to do"
      }
    },
    "clues": [
      "decide → decide to do（不定式作宾语）",
      "decided to plant some trees"
    ],
    "cheatRefs": [
      {
        "g": "非谓语",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "We decided",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "宾语位置"
      },
      {
        "t": "some trees",
        "c": "obj",
        "label": "不定式的宾语"
      },
      {
        "t": "on the hill.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 108,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b1-inf2",
    "pre": "Just before the Chinese class, I realized that I forgot ",
    "post": " my Chinese text book.",
    "given": "bring",
    "pos": "动词",
    "point": "不定式作宾语",
    "pointOptions": [
      "不定式作宾语",
      "动名词作宾语",
      "介词后 doing",
      "表目的 to do"
    ],
    "pointHint": "forget to do 表示\"忘了要做的事\"（还没做）——课本还没带来。",
    "icptWhy": "空格跟在 <b>forgot</b> 后面——forgot 已是谓语，空格是它安排的另一个动作，作<b>宾语</b>。想想：forget 后面安排\"还没做的事\"时，常用什么形式？",
    "answer": "to bring",
    "wrong": {
      "bringing": {
        "type": "形式错",
        "rule": "forget doing 是\"忘了做过的事\"；本句课本还没带来，要用 forget to do"
      },
      "bring": {
        "type": "形式错",
        "rule": "forgot 后面接带 to 的不定式：forget to do"
      }
    },
    "clues": [
      "forget to do = 忘了要做的事",
      "forgot to bring my text book"
    ],
    "cheatRefs": [
      {
        "g": "非谓语",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "Just before the Chinese class, I realized that I forgot",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "宾语位置"
      },
      {
        "t": "my Chinese text book.",
        "c": "obj",
        "label": "不定式的宾语"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 108,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/赠品/初中英语资料/中考英语试题分类汇编-单选.txt · 非谓语动词（2010·四川省眉山市，33）；单选改编（去 suddenly）"
    },
    "givenPos": "动词"
  },
  {
    "id": "b1-inf3",
    "pre": "—What would you like for breakfast?—I like hamburgers. But now I'd like ",
    "post": " some cakes.",
    "given": "eat",
    "pos": "动词",
    "point": "不定式作宾语",
    "pointOptions": [
      "不定式作宾语",
      "动名词作宾语",
      "情态动词后接原形",
      "表目的 to do"
    ],
    "pointHint": "would like 后接 to do——\"想要做某事\"；like doing 是另一回事。",
    "icptWhy": "空格跟在 <b>would like</b> 后面——would like 表\"想要\"，后面安排的动作作<b>宾语</b>。想想：would like 后面安排动作时，常用什么形式？",
    "answer": "to eat",
    "wrong": {
      "eating": {
        "type": "形式错",
        "rule": "would like 后接 to do（would like to do）；like doing 才接 doing"
      },
      "eat": {
        "type": "形式错",
        "rule": "would like 后面要带 to：would like to eat"
      },
      "to eating": {
        "type": "形式错",
        "rule": "to 后面用动词原形：to eat"
      }
    },
    "clues": [
      "would like to do = 想要做",
      "I'd like to eat some cakes"
    ],
    "cheatRefs": [
      {
        "g": "非谓语",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "—What would you like for breakfast?—I like hamburgers. But now I'd like",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "宾语位置"
      },
      {
        "t": "some cakes.",
        "c": "obj",
        "label": "不定式的宾语"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 108,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/赠品/初中英语资料/中考英语试题分类汇编-单选.txt · 非谓语动词（2010·湖北省黄石市，26）；单选改编"
    },
    "givenPos": "动词"
  },
  {
    "id": "b1-g1",
    "pre": "Why not join an English club to practice ",
    "post": " English?",
    "given": "speak",
    "pos": "动词",
    "point": "动名词作宾语",
    "pointOptions": [
      "动名词作宾语",
      "不定式作宾语",
      "情态动词后接原形",
      "介词后 doing"
    ],
    "pointHint": "practice 后面固定接 doing。",
    "icptWhy": "空格跟在 <b>practice</b> 后面——practice 已是目的里的动作，空格是它安排的对象，作<b>宾语</b>。想想：practice 后面安排动作时，常用什么形式？",
    "answer": "speaking",
    "wrong": {
      "speak": {
        "type": "形式错",
        "rule": "practice 后面固定接 doing：practice doing"
      },
      "to speak": {
        "type": "形式错",
        "rule": "practice 后面不接 to do，接 doing"
      }
    },
    "clues": [
      "practice 后接 doing",
      "practice speaking English"
    ],
    "cheatRefs": [
      {
        "g": "非谓语",
        "rows": [
          0
        ]
      }
    ],
    "parts": [
      {
        "t": "Why not join an English club to practice",
        "c": "adv",
        "label": "目的"
      },
      {
        "blank": true,
        "label": "宾语位置"
      },
      {
        "t": "English?",
        "c": "obj",
        "label": "动名词的宾语"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 109,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/赠品/初中英语资料/中考英语试题分类汇编-单选.txt · 固定搭配和主谓一致（2010·四川达州，24）；单选改编（双空只挖 speaking）"
    },
    "givenPos": "动词"
  },
  {
    "id": "b1-i1",
    "pre": "The boy is looking forward to ",
    "post": " a good time after the exam.",
    "given": "have",
    "pos": "动词",
    "point": "介词后 doing",
    "pointOptions": [
      "介词后 doing",
      "不定式作宾语",
      "动名词作宾语",
      "情态动词后接原形"
    ],
    "pointHint": "look forward to 里的 to 是介词——介词后面接 doing，不是不定式。",
    "icptWhy": "空格跟在 <b>look forward to</b> 的 to 后面——这个 to 不是不定式符号，而是<b>介词</b>，空格作它的宾语。想想：介词后面安排动作时，用什么形式？",
    "answer": "having",
    "wrong": {
      "to have": {
        "type": "形式错",
        "rule": "look forward to 的 to 是介词，介词后接 doing：having"
      },
      "has": {
        "type": "形式错",
        "rule": "介词后面不作谓语，不用三单形式"
      },
      "have": {
        "type": "形式错",
        "rule": "介词后面接 doing，不用原形"
      }
    },
    "clues": [
      "look forward to 的 to 是介词",
      "介词后 → doing: having"
    ],
    "cheatRefs": [
      {
        "g": "非谓语",
        "rows": [
          2
        ]
      }
    ],
    "parts": [
      {
        "t": "The boy is looking forward to",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "介词宾语位置"
      },
      {
        "t": "a good time",
        "c": "obj",
        "label": "动名词的宾语"
      },
      {
        "t": "after the exam.",
        "c": "adv"
      }
    ],
    "hard": true,
    "diagram": {
      "subj": "The boy",
      "blank": "having",
      "blankLabel": "介词宾语位置（介词后 doing）",
      "why": "look forward to 的 to 是介词，介词后面接 doing 作宾语：having。"
    },
    "difficulty": "中考",
    "variantGroup": 110,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/赠品/初中英语资料/中考英语试题分类汇编-单选.txt · 非谓语动词（2010·广西定西市，四.3）；单选改编"
    },
    "givenPos": "动词"
  },
  {
    "id": "b1-pur1",
    "pre": "They will come to the city ",
    "post": " for a job.",
    "given": "look",
    "pos": "动词",
    "point": "表目的 to do",
    "pointOptions": [
      "表目的 to do",
      "不定式作宾语",
      "介词后 doing",
      "动名词作宾语"
    ],
    "pointHint": "空格说明\"来城里是为了什么\"——用带 to 的不定式表目的。",
    "icptWhy": "空格跟在 <b>come to the city</b> 后面，说明来的<b>目的</b>，是目的状语。想想：表示\"为了做某事\"，常用什么形式开头？",
    "answer": "to look",
    "wrong": {
      "looking": {
        "type": "形式错",
        "rule": "表目的用带 to 的不定式，不用 doing"
      },
      "for looking": {
        "type": "形式错",
        "rule": "表目的直接用 to do，不加 for"
      },
      "look": {
        "type": "形式错",
        "rule": "目的状语要带 to：to look"
      }
    },
    "clues": [
      "\"为了找工作\" → 目的 → to do",
      "come to the city to look for a job"
    ],
    "cheatRefs": [
      {
        "g": "非谓语",
        "rows": [
          1
        ]
      }
    ],
    "parts": [
      {
        "t": "They will come to the city",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "目的状语位置"
      },
      {
        "t": "for a job.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 111,
    "source": {
      "kind": "专项",
      "ref": "raw/天津中考真题/赠品/初中英语资料/中考非谓语动词考点.doc · 不定式作目的状语例句（They will come to the city to look for a job）"
    },
    "givenPos": "动词"
  },
  {
    "id": "b1-der1",
    "pre": "It was a ",
    "post": " day yesterday, so we went to the park.",
    "given": "sun",
    "pos": "形容词",
    "point": "派生（名词↔动词↔形容词）",
    "pointOptions": [
      "派生（名词↔动词↔形容词）",
      "形容词变副词",
      "系动词后接形容词",
      "比较级"
    ],
    "pointHint": "空格在名词 day 前面作定语——sun 要变成形容词（双写 n 加 -y）。",
    "icptWhy": "空格紧贴在名词 <b>day</b> 前面——修饰名词、说明\"什么样的 day\"，充当<b>定语</b>。想想：名词前面该站什么词性的词？",
    "answer": "sunny",
    "wrong": {
      "sun": {
        "type": "形式错",
        "rule": "修饰名词 day 要用形容词：sun → sunny"
      },
      "suny": {
        "type": "拼写错",
        "rule": "sun 双写 n 再加 -y：sunny"
      },
      "sunnily": {
        "type": "形式错",
        "rule": "这里修饰名词，不用副词"
      }
    },
    "clues": [
      "修饰名词 day → 用形容词",
      "sun → sunny（双写 n 加 -y）"
    ],
    "cheatRefs": [
      {
        "g": "词性转换",
        "rows": [
          0
        ]
      }
    ],
    "parts": [
      {
        "t": "It was a",
        "c": "pred",
        "label": "主系表"
      },
      {
        "blank": true,
        "label": "定语位置"
      },
      {
        "t": "day",
        "c": "obj",
        "label": "表语中心词"
      },
      {
        "t": "yesterday, so we went to the park.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 112,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "名词"
  },
  {
    "id": "b1-der2",
    "pre": "You need more ",
    "post": " if you want to play for the school team.",
    "given": "train",
    "pos": "名词",
    "point": "派生（名词↔动词↔形容词）",
    "pointOptions": [
      "派生（名词↔动词↔形容词）",
      "动名词作宾语",
      "不定式作宾语",
      "介词后 doing"
    ],
    "pointHint": "more 后面要接名词——train 要变成它的名词形式（直接加 -ing）。",
    "icptWhy": "空格跟在 <b>more</b> 后面——more 修饰的是名词（more + 名词），空格是 <b>need</b> 的宾语。想想：more 后面该站什么词性的词？",
    "answer": "training",
    "wrong": {
      "train": {
        "type": "形式错",
        "rule": "more 后面接名词：train → training（动词加 -ing 变名词）"
      },
      "trainning": {
        "type": "拼写错",
        "rule": "train 直接加 -ing，不双写 n：training"
      },
      "trains": {
        "type": "形式错",
        "rule": "training 是不可数的\"训练\"，不加 -s"
      }
    },
    "clues": [
      "need more + 名词",
      "train → training（动词加 -ing 变名词）"
    ],
    "cheatRefs": [
      {
        "g": "词性转换",
        "rows": [
          1
        ]
      }
    ],
    "parts": [
      {
        "t": "You need",
        "c": "pred",
        "label": "谓语"
      },
      {
        "t": "more",
        "c": "attrib",
        "label": "定语"
      },
      {
        "blank": true,
        "label": "宾语位置"
      },
      {
        "t": "if you want to play for the school team.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 112,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b1-der3",
    "pre": "His ",
    "post": " kept him in hospital for two weeks.",
    "given": "ill",
    "pos": "名词",
    "point": "派生（名词↔动词↔形容词）",
    "pointOptions": [
      "派生（名词↔动词↔形容词）",
      "系动词后接形容词",
      "形容词变副词",
      "动名词作宾语"
    ],
    "pointHint": "空格是主语、后面紧跟谓语 kept——ill 要变成名词（加 -ness）。",
    "icptWhy": "空格在句首、后面紧跟谓语 <b>kept</b>——它就是这句话的<b>主语</b>。想想：能作主语的，是什么词性的词？",
    "answer": "illness",
    "wrong": {
      "ill": {
        "type": "形式错",
        "rule": "ill 是形容词，不能作主语；要加 -ness 变名词：illness"
      },
      "illnes": {
        "type": "拼写错",
        "rule": "ill + ness = illness，别丢一个 s"
      },
      "illment": {
        "type": "形式错",
        "rule": "形容词变名词用 -ness：illness"
      }
    },
    "clues": [
      "空格作主语 → 名词",
      "ill → illness（加 -ness）"
    ],
    "cheatRefs": [
      {
        "g": "词性转换",
        "rows": [
          2
        ]
      }
    ],
    "parts": [
      {
        "t": "His",
        "c": "attrib",
        "label": "定语"
      },
      {
        "blank": true,
        "label": "主语位置"
      },
      {
        "t": "kept",
        "c": "pred",
        "label": "谓语"
      },
      {
        "t": "him",
        "c": "obj",
        "label": "宾语"
      },
      {
        "t": "in hospital for two weeks.",
        "c": "adv"
      }
    ],
    "hard": true,
    "diagram": {
      "subj": "His illness",
      "blank": "illness",
      "blankLabel": "主语位置（形容词→名词）",
      "why": "空格在谓语 kept 前面作主语，ill 是形容词、要加 -ness 变名词：illness。"
    },
    "difficulty": "中考",
    "variantGroup": 112,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b1-neg1",
    "pre": "It's ",
    "post": " to talk loudly in class.",
    "given": "polite",
    "pos": "形容词",
    "point": "un- / in- / dis-",
    "subPoints": [
      "系动词后接形容词"
    ],
    "pointOptions": [
      "un- / in- / dis-",
      "派生（名词↔动词↔形容词）",
      "系动词后接形容词",
      "形容词变副词"
    ],
    "pointHint": "在教室里大声说话是不礼貌的——polite 要加否定前缀（p 开头用 im-）。",
    "icptWhy": "空格在 <b>It's</b> 后面充当<b>表语</b>，说明主语 it 的性质——\"大声说话\"这种行为怎么样。想想：句意说要\"不礼貌\"，该往哪个方向变？",
    "answer": "impolite",
    "wrong": {
      "polite": {
        "type": "形式错",
        "rule": "在教室大声说话是不礼貌的——句意需要否定：加前缀 im-"
      },
      "unpolite": {
        "type": "拼写错",
        "rule": "polite 以 p 开头，否定前缀用 im-：impolite"
      },
      "impolitely": {
        "type": "形式错",
        "rule": "这里是表语位置，用形容词，不用副词"
      }
    },
    "clues": [
      "大声说话不礼貌 → 否定前缀",
      "polite 以 p 开头 → im-：impolite"
    ],
    "cheatRefs": [
      {
        "g": "否定前缀",
        "rows": [
          0,
          1
        ]
      }
    ],
    "parts": [
      {
        "t": "It's",
        "c": "pred",
        "label": "主系表"
      },
      {
        "blank": true,
        "label": "表语位置"
      },
      {
        "t": "to talk loudly in class.",
        "c": "subj",
        "label": "真正主语"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 113,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b1-plu1",
    "pre": "I saw many ",
    "post": " eating grass on the hill.",
    "given": "horse",
    "pos": "名词",
    "point": "单复数（规则）",
    "pointOptions": [
      "单复数（规则）",
      "单复数（不规则）",
      "派生（名词↔动词↔形容词）",
      "所有格 · 's/of"
    ],
    "pointHint": "many 后面要接复数名词——horse 直接加 -s。",
    "icptWhy": "空格跟在 <b>many</b> 后面——many 修饰可数名词复数，空格是 saw 的<b>宾语</b>中心词。想想：many 后面该站什么词性的词、几个？",
    "answer": "horses",
    "wrong": {
      "horse": {
        "type": "形式错",
        "rule": "many 后面接复数名词：horse → horses"
      },
      "sheep": {
        "type": "形式错",
        "rule": "sheep 是别的词——所给词是 horse，它的复数直接加 -s"
      }
    },
    "clues": [
      "many → 复数名词",
      "horse → horses（规则加 -s）"
    ],
    "cheatRefs": [
      {
        "g": "名词",
        "rows": [
          3,
          4
        ]
      }
    ],
    "parts": [
      {
        "t": "I saw",
        "c": "pred",
        "label": "谓语"
      },
      {
        "t": "many",
        "c": "attrib",
        "label": "定语"
      },
      {
        "blank": true,
        "label": "宾语中心词"
      },
      {
        "t": "eating grass on the hill.",
        "c": "adv",
        "label": "后置定语"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 120,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/赠品/初中英语资料/中考英语试题分类汇编-单选.txt · 名词（2010·浙江东阳，17）；单选改编"
    },
    "givenPos": "名词"
  },
  {
    "id": "b1-plu2",
    "pre": "If you work hard, you'll get good ",
    "post": ".",
    "given": "grade",
    "pos": "名词",
    "point": "单复数（规则）",
    "pointOptions": [
      "单复数（规则）",
      "单复数（不规则）",
      "所有格 · 's/of",
      "派生（名词↔动词↔形容词）"
    ],
    "pointHint": "泛指\"好成绩\"——好成绩不止一个，grade 要用复数。",
    "icptWhy": "空格跟在形容词 <b>good</b> 后面，充当 get 的<b>宾语</b>中心词。想想：泛指一类事物、说的不止一个时，名词用什么形式？",
    "answer": "grades",
    "wrong": {
      "grade": {
        "type": "形式错",
        "rule": "泛指好成绩（不止一个），用复数：grades"
      },
      "grads": {
        "type": "拼写错",
        "rule": "grade 直接加 s：grades，别丢 e"
      }
    },
    "clues": [
      "泛指\"好成绩\" → 复数",
      "grade → grades"
    ],
    "cheatRefs": [
      {
        "g": "名词",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "If you work hard, you'll get",
        "c": "pred",
        "label": "谓语"
      },
      {
        "t": "good",
        "c": "attrib",
        "label": "定语"
      },
      {
        "blank": true,
        "label": "宾语中心词"
      },
      {
        "t": ".",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 120,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/赠品/初中英语资料/中考英语试题分类汇编-单选.txt · 名词（2010·天津，31）；单选改编（标点规范化）"
    },
    "givenPos": "名词"
  },
  {
    "id": "b1-irp1",
    "pre": "How many ",
    "post": " can you see in the picture?",
    "given": "child",
    "pos": "名词",
    "point": "单复数（不规则）",
    "pointOptions": [
      "单复数（不规则）",
      "单复数（规则）",
      "所有格 · 's/of",
      "派生（名词↔动词↔形容词）"
    ],
    "pointHint": "child 的复数是不规则的——不是加 s。",
    "icptWhy": "空格跟在 <b>How many</b> 后面——many 修饰可数名词复数，空格是 see 的<b>宾语</b>中心词。想想：many 后面该站什么词性的词？child 的复数怎么拼？",
    "answer": "children",
    "wrong": {
      "childs": {
        "type": "拼写错",
        "rule": "child 的复数是不规则的：children，不是 childs"
      },
      "childrens": {
        "type": "拼写错",
        "rule": "children 本身已是复数，不再加 s"
      },
      "child": {
        "type": "形式错",
        "rule": "How many 后面接复数名词"
      }
    },
    "clues": [
      "How many → 复数名词",
      "child → children（不规则复数）"
    ],
    "cheatRefs": [
      {
        "g": "名词",
        "rows": [
          7
        ]
      }
    ],
    "parts": [
      {
        "t": "How many",
        "c": "attrib",
        "label": "定语"
      },
      {
        "blank": true,
        "label": "宾语中心词"
      },
      {
        "t": "can you see in the picture?",
        "c": "pred"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 121,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/赠品/初中英语资料/中考英语试题分类汇编-单选.txt · 名词（2010·黑龙江鸡西，21）；单选改编"
    },
    "givenPos": "名词"
  },
  {
    "id": "b1-irp2",
    "pre": "Come on, ",
    "post": "! Help yourselves to some chicken.",
    "given": "child",
    "pos": "名词",
    "point": "单复数（不规则）",
    "pointOptions": [
      "单复数（不规则）",
      "单复数（规则）",
      "所有格 · 's/of",
      "派生（名词↔动词↔形容词）"
    ],
    "pointHint": "yourselves（你们自己）说明叫的是一群孩子——child 用不规则复数。",
    "icptWhy": "空格是称呼语，后面 <b>yourselves</b> 说明对象不止一个——空格指一群孩子，充当呼唤的<b>对象</b>。想想：child 指一群时怎么拼？",
    "answer": "children",
    "wrong": {
      "child": {
        "type": "形式错",
        "rule": "yourselves 说明叫的是一群孩子，用复数"
      },
      "childs": {
        "type": "拼写错",
        "rule": "child 的复数是不规则的：children"
      },
      "childrens": {
        "type": "拼写错",
        "rule": "children 本身已是复数，不再加 s"
      }
    },
    "clues": [
      "yourselves → 对象是复数",
      "child → children（不规则复数）"
    ],
    "cheatRefs": [
      {
        "g": "名词",
        "rows": [
          7
        ]
      }
    ],
    "parts": [
      {
        "t": "Come on,",
        "c": "pred"
      },
      {
        "blank": true,
        "label": "称呼语位置"
      },
      {
        "t": "! Help yourselves to some chicken.",
        "c": "pred"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 121,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/赠品/初中英语资料/中考英语试题分类汇编-单选.txt · 名词（2010·四川巴中，36）；单选改编"
    },
    "givenPos": "名词"
  },
  {
    "id": "b1-pos1",
    "pre": "Next Sunday is my ",
    "post": " birthday.",
    "given": "father",
    "pos": "名词",
    "point": "所有格 · 's/of",
    "pointOptions": [
      "所有格 · 's/of",
      "单复数（规则）",
      "形容词性物主",
      "单复数（不规则）"
    ],
    "pointHint": "\"谁的生日\"——名词后面要加 's 表所属。",
    "icptWhy": "空格紧贴在名词 <b>birthday</b> 前面，和 my 一起说明\"这是谁的生日\"，充当<b>定语</b>。想想：能带上\"……的\"意思、贴在名词前面的，是什么形式？",
    "answer": "father's",
    "wrong": {
      "father": {
        "type": "形式错",
        "rule": "\"爸爸的生日\"要用名词所有格：father + 's"
      },
      "fathers": {
        "type": "拼写错",
        "rule": "名词所有格要加 's，不是只加 s：father's"
      }
    },
    "clues": [
      "\"谁的生日\" → 名词所有格",
      "father → father's"
    ],
    "cheatRefs": [
      {
        "g": "名词",
        "rows": [
          8
        ]
      }
    ],
    "parts": [
      {
        "t": "Next Sunday is",
        "c": "pred",
        "label": "主系表"
      },
      {
        "t": "my",
        "c": "attrib",
        "label": "定语"
      },
      {
        "blank": true,
        "label": "定语位置"
      },
      {
        "t": "birthday.",
        "c": "obj",
        "label": "表语中心词"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 122,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "名词"
  },
  {
    "id": "b1-pro1",
    "pre": "Is the woman a teacher?—Yes. She teaches ",
    "post": " English.",
    "given": "we",
    "pos": "代词",
    "point": "主格 / 宾格",
    "pointOptions": [
      "主格 / 宾格",
      "形容词性物主",
      "名词性物主",
      "反身代词"
    ],
    "pointHint": "teaches 是动词——动词后面的人称代词要用宾格。",
    "icptWhy": "空格跟在谓语动词 <b>teaches</b> 后面，是\"教\"的对象，充当<b>宾语</b>。想想：动词后面的人称代词用什么格？",
    "answer": "us",
    "wrong": {
      "we": {
        "type": "形式错",
        "rule": "teaches 后面作宾语，we 要变宾格 us"
      },
      "our": {
        "type": "形式错",
        "rule": "our 是形容词性物主代词，后面要接名词；这里空格本身是宾语"
      },
      "ours": {
        "type": "形式错",
        "rule": "ours 是名词性物主代词，不作宾语"
      }
    },
    "clues": [
      "动词 teaches 后 → 宾格",
      "we → us"
    ],
    "cheatRefs": [
      {
        "g": "代词",
        "rows": [
          0,
          1
        ]
      }
    ],
    "parts": [
      {
        "t": "Is the woman a teacher?—Yes. She teaches",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "间接宾语"
      },
      {
        "t": "English.",
        "c": "obj",
        "label": "直接宾语"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 123,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/赠品/初中英语资料/中考英语试题分类汇编-单选.txt · 代词（2010·湖北荆州，16）；单选改编"
    },
    "givenPos": "代词"
  },
  {
    "id": "b1-pro2",
    "pre": "This is ",
    "post": " classroom, but where is ours?",
    "given": "they",
    "pos": "代词",
    "point": "形容词性物主",
    "pointOptions": [
      "形容词性物主",
      "主格 / 宾格",
      "名词性物主",
      "反身代词"
    ],
    "pointHint": "空格后面跟着名词 classroom——\"他们的\"要用形容词性物主代词。",
    "icptWhy": "空格紧贴在名词 <b>classroom</b> 前面，说明\"谁的教室\"，充当<b>定语</b>。想想：贴在名词前面表\"谁的\"，是什么形式的物主代词？",
    "answer": "their",
    "wrong": {
      "they": {
        "type": "形式错",
        "rule": "they 是主格，不能作定语；\"他们的教室\"用 their"
      },
      "them": {
        "type": "形式错",
        "rule": "them 是宾格，不作定语"
      },
      "theirs": {
        "type": "形式错",
        "rule": "theirs 是名词性物主代词，后面不再接名词；classroom 在后面 → 用 their"
      }
    },
    "clues": [
      "名词 classroom 前面 → 形容词性物主",
      "they → their"
    ],
    "cheatRefs": [
      {
        "g": "代词",
        "rows": [
          2
        ]
      }
    ],
    "parts": [
      {
        "t": "This is",
        "c": "pred",
        "label": "主系表"
      },
      {
        "blank": true,
        "label": "定语位置"
      },
      {
        "t": "classroom,",
        "c": "obj",
        "label": "表语中心词"
      },
      {
        "t": "but where is ours?",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 124,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/赠品/初中英语资料/中考英语试题分类汇编-单选.txt · 代词（2010·陕西，21）；单选改编"
    },
    "givenPos": "代词"
  },
  {
    "id": "b1-pro3",
    "pre": "—Excuse me, is this Lucy's book?—No, this is mine. ",
    "post": " is over there.",
    "given": "she",
    "pos": "代词",
    "point": "名词性物主",
    "pointOptions": [
      "名词性物主",
      "形容词性物主",
      "主格 / 宾格",
      "反身代词"
    ],
    "pointHint": "空格后面没有名词、自己当主语——\"她的（书）\"要用名词性物主代词。",
    "icptWhy": "空格本身是句子的<b>主语</b>，后面没有跟着名词。想想：后面不带名词、自己就能代表\"某人的东西\"的，是什么形式的物主代词？",
    "answer": "hers",
    "wrong": {
      "her": {
        "type": "形式错",
        "rule": "空格后面没有名词——\"她的（书）\"要用名词性物主代词 hers"
      },
      "she": {
        "type": "形式错",
        "rule": "she 是人称主格，不表\"她的\"；这里说的是她的书"
      },
      "herself": {
        "type": "形式错",
        "rule": "herself 是反身代词，不表\"她的东西\""
      }
    },
    "clues": [
      "后面无名词 → 名词性物主代词",
      "she → hers"
    ],
    "cheatRefs": [
      {
        "g": "代词",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "—Excuse me, is this Lucy's book?—No, this is mine.",
        "c": "pred",
        "label": "前句"
      },
      {
        "blank": true,
        "label": "主语位置"
      },
      {
        "t": "is over there.",
        "c": "pred",
        "label": "谓语"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 125,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/赠品/初中英语资料/中考英语试题分类汇编-单选.txt · 代词（2010·贵州铜仁，22）；单选改编"
    },
    "givenPos": "代词"
  },
  {
    "id": "b1-pro4",
    "pre": "—How was your visit to the World Park in Beijing?—Wonderful! We enjoyed ",
    "post": " very much.",
    "given": "we",
    "pos": "代词",
    "point": "反身代词",
    "pointOptions": [
      "反身代词",
      "主格 / 宾格",
      "形容词性物主",
      "名词性物主"
    ],
    "pointHint": "主语和宾语是同一批人（我们玩得开心）——enjoy oneself 固定搭配，用反身代词。",
    "icptWhy": "空格跟在动词 <b>enjoyed</b> 后面作<b>宾语</b>，而主语也是 we——动作的发出者和承受者是同一批人。想想：这种\"自己享受自己\"的场合，用什么代词？",
    "answer": "ourselves",
    "wrong": {
      "us": {
        "type": "形式错",
        "rule": "enjoy oneself 是固定搭配——主语和宾语是同一批人时用反身代词"
      },
      "our": {
        "type": "形式错",
        "rule": "our 后面要接名词，这里空格本身是宾语"
      },
      "ourself": {
        "type": "拼写错",
        "rule": "we 的反身代词是 ourselves（复数形式）"
      }
    },
    "clues": [
      "enjoy + 反身代词 = 玩得开心",
      "we → ourselves"
    ],
    "cheatRefs": [
      {
        "g": "代词",
        "rows": [
          4
        ]
      }
    ],
    "parts": [
      {
        "t": "—How was your visit to the World Park in Beijing?—Wonderful! We enjoyed",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "宾语位置"
      },
      {
        "t": "very much.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 126,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/赠品/初中英语资料/中考英语试题分类汇编-单选.txt · 代词（2010·江苏盐城，2）；单选改编"
    },
    "givenPos": "代词"
  },
  {
    "id": "b1-num1",
    "pre": "—Do you know the boy who is sitting next to Peter?—Yes. He is Peter's friend. They are celebrating his ",
    "post": " birthday.",
    "given": "nine",
    "pos": "数词",
    "point": "基数词变序数词",
    "pointOptions": [
      "基数词变序数词",
      "the + 序数词表\"第几\"",
      "单复数（规则）",
      "派生（名词↔动词↔形容词）"
    ],
    "pointHint": "\"第九个生日\"——基数词 nine 要变成序数词（去 e 加 th）。",
    "icptWhy": "空格紧贴在名词 <b>birthday</b> 前面，说明\"第几个生日\"，充当<b>定语</b>。想想：表示\"第九\"这种顺序，用什么词形？",
    "answer": "ninth",
    "wrong": {
      "nine": {
        "type": "形式错",
        "rule": "\"第九个生日\"表顺序，用序数词 ninth"
      },
      "nineth": {
        "type": "拼写错",
        "rule": "nine 去 e 再加 th：ninth（不是 nineth）"
      },
      "nines": {
        "type": "形式错",
        "rule": "序数词不加 s：ninth"
      }
    },
    "clues": [
      "\"第九个生日\" → 序数词",
      "nine → ninth（去 e 加 th）"
    ],
    "cheatRefs": [
      {
        "g": "数词",
        "rows": [
          0,
          2
        ]
      }
    ],
    "parts": [
      {
        "t": "—Do you know the boy who is sitting next to Peter?—Yes. He is Peter's friend. They are celebrating",
        "c": "pred",
        "label": "谓语"
      },
      {
        "t": "his",
        "c": "attrib",
        "label": "定语"
      },
      {
        "blank": true,
        "label": "定语位置"
      },
      {
        "t": "birthday.",
        "c": "obj",
        "label": "宾语中心词"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 127,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/赠品/初中英语资料/中考英语试题分类汇编-单选.txt · 数词（2010·四川眉山，22）；单选改编"
    },
    "givenPos": "数词"
  },
  {
    "id": "b1-num2",
    "pre": "The ",
    "post": " month of a year is December.",
    "given": "twelve",
    "pos": "数词",
    "point": "the + 序数词表\"第几\"",
    "pointOptions": [
      "the + 序数词表\"第几\"",
      "基数词变序数词",
      "单复数（规则）",
      "所有格 · 's/of"
    ],
    "pointHint": "the 后面表\"第十二个\"——twelve 变序数词是不规则拼法（去 ve 加 fth）。",
    "icptWhy": "空格前面是 <b>The</b>——\"the + 序数词\"表示\"第几\"，空格紧贴在名词 month 前面作<b>定语</b>。想想：the 后面表顺序的词形怎么拼？",
    "answer": "twelfth",
    "wrong": {
      "twelve": {
        "type": "形式错",
        "rule": "the 后面表\"第十二个\"，用序数词 twelfth"
      },
      "twelveth": {
        "type": "拼写错",
        "rule": "twelve 变 twelfth 是不规则拼法：去 ve 加 fth（twelfth）"
      }
    },
    "clues": [
      "the + 序数词 = 第几",
      "twelve → twelfth（去 ve 加 fth，不规则拼写）"
    ],
    "cheatRefs": [
      {
        "g": "数词",
        "rows": [
          0,
          2
        ]
      }
    ],
    "parts": [
      {
        "t": "The",
        "c": "attrib",
        "label": "定语"
      },
      {
        "blank": true,
        "label": "定语位置"
      },
      {
        "t": "month",
        "c": "obj",
        "label": "主语中心词"
      },
      {
        "t": "of a year is December.",
        "c": "pred"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 128,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "数词"
  },
  {
    "id": "b1-cmp1",
    "pre": "—How can I get well along with others, father?—Try to smile to others, boy. That will make it much ",
    "post": ".",
    "given": "easy",
    "pos": "形容词",
    "point": "比较级",
    "pointOptions": [
      "比较级",
      "最高级",
      "形容词变副词",
      "系动词后接形容词"
    ],
    "pointHint": "much 修饰比较级——\"让它更容易\"，easy 要变成比较级。",
    "icptWhy": "空格在 <b>make it</b> 后面充当<b>宾语补足语</b>，说明 it（与人相处）变得更怎么样。想想：much 后面常跟什么形式的形容词？",
    "answer": "easier",
    "wrong": {
      "easy": {
        "type": "形式错",
        "rule": "much 后面修饰比较级：easy → easier"
      },
      "more easy": {
        "type": "形式错",
        "rule": "easy 的比较级直接变 y 为 i 加 -er：easier，不用 more"
      },
      "easiest": {
        "type": "形式错",
        "rule": "句中没有比较范围（the / of / in），不用最高级"
      }
    },
    "clues": [
      "much + 比较级",
      "easy → easier（变 y 为 i 加 -er）"
    ],
    "cheatRefs": [
      {
        "g": "形容词",
        "rows": [
          2,
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "—How can I get well along with others, father?—Try to smile to others, boy. That will make",
        "c": "pred",
        "label": "谓语"
      },
      {
        "t": "it",
        "c": "obj",
        "label": "宾语"
      },
      {
        "t": "much",
        "c": "adv",
        "label": "修饰比较级"
      },
      {
        "blank": true,
        "label": "宾语补足语位置"
      },
      {
        "t": ".",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 114,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/赠品/初中英语资料/中考英语试题分类汇编-单选.txt · 代词（2010·湖北宜昌，31）；单选改编"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b1-cmp2",
    "pre": "—Grandpa, why do you always buy vegetables in that market?—Because the vegetables there are ",
    "post": " than the ones near our home.",
    "given": "good",
    "pos": "形容词",
    "point": "比较级",
    "pointOptions": [
      "比较级",
      "最高级",
      "形容词变副词",
      "派生（名词↔动词↔形容词）"
    ],
    "pointHint": "than 引出比较对象——\"（比家门口那家的）更好\"：good 的比较级是不规则变化，不加 more，怎么拼？",
    "icptWhy": "空格在 <b>are</b> 后面充当<b>表语</b>，后面跟着 than 引出的比较对象——句子里两处的蔬菜在作比较。想想：两者相比，表示\"更……\"的，是什么词性的词？",
    "answer": "better",
    "wrong": {
      "good": {
        "type": "形式错",
        "rule": "than 引出比较对象，用比较级：good → better"
      },
      "more good": {
        "type": "拼写错",
        "rule": "good 的比较级是不规则的 better，不用 more"
      },
      "best": {
        "type": "形式错",
        "rule": "只是比较两者，用比较级，不用最高级"
      }
    },
    "clues": [
      "than 引出比较对象 → 比较级",
      "good → better（不规则）"
    ],
    "cheatRefs": [
      {
        "g": "形容词",
        "rows": [
          2
        ]
      }
    ],
    "parts": [
      {
        "t": "—Grandpa, why do you always buy vegetables in that market?—Because the vegetables there are",
        "c": "pred",
        "label": "主系表"
      },
      {
        "blank": true,
        "label": "表语位置"
      },
      {
        "t": "than the ones near our home.",
        "c": "adv",
        "label": "比较对象"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 114,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/赠品/初中英语资料/中考英语试题分类汇编-单选.txt · 副词（2010·山东泰安，29）；单选改编（channel/programs 超纲 → vegetables/market 改写）"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b1-sup1",
    "pre": "—Peter is good at sports.—Yes. He is the ",
    "post": " boy in my class.",
    "given": "fast",
    "pos": "形容词",
    "point": "最高级",
    "pointOptions": [
      "最高级",
      "比较级",
      "形容词变副词",
      "系动词后接形容词"
    ],
    "pointHint": "the + in my class（范围）——\"班里（跑得）最快的男孩\"，fast 要用最高级。",
    "icptWhy": "空格前面是 <b>the</b>，后面跟名词 <b>boy</b> 和范围 in my class——三者以上的比较范围。想想：the + 范围里表\"最\"的，是什么形式？",
    "answer": "fastest",
    "wrong": {
      "fast": {
        "type": "形式错",
        "rule": "the + in my class 是比较范围，用最高级：fastest"
      },
      "faster": {
        "type": "形式错",
        "rule": "in my class 是三者以上范围，用最高级不用比较级"
      },
      "most fast": {
        "type": "拼写错",
        "rule": "fast 的最高级直接加 -est：fastest"
      }
    },
    "clues": [
      "the + in my class 范围 → 最高级",
      "fast → fastest"
    ],
    "cheatRefs": [
      {
        "g": "形容词",
        "rows": [
          4
        ]
      }
    ],
    "parts": [
      {
        "t": "—Peter is good at sports.—Yes. He is",
        "c": "pred",
        "label": "主系表"
      },
      {
        "t": "the",
        "c": "attrib",
        "label": "定语"
      },
      {
        "blank": true,
        "label": "定语位置"
      },
      {
        "t": "boy",
        "c": "obj",
        "label": "表语中心词"
      },
      {
        "t": "in my class.",
        "c": "adv",
        "label": "比较范围"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 115,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/赠品/初中英语资料/中考英语试题分类汇编-单选.txt · 副词（2010·江苏盐城，4）；单选改编（sporty/runner 超纲 → sports/boy 改写）"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b1-lv1",
    "pre": "The song sounds ",
    "post": ". Let's listen to it again.",
    "given": "beautiful",
    "pos": "形容词",
    "point": "系动词后接形容词",
    "pointOptions": [
      "系动词后接形容词",
      "形容词变副词",
      "比较级",
      "最高级"
    ],
    "pointHint": "sounds 在这里是\"听起来\"——系动词后面接形容词原形，不接副词。",
    "icptWhy": "<b>sounds</b> 在这里不是\"发出声音\"的动作，而是\"听起来\"——它和 look、smell 是同一类<b>系动词</b>。空格就在系动词后面，充当句子的<b>表语</b>。想想：能站上表语位置的，是什么词性的词？",
    "answer": "beautiful",
    "wrong": {
      "beautifully": {
        "type": "形式错",
        "rule": "beautifully 是副词，副词不能作表语；主系表结构必须用形容词 beautiful——这正是这题的陷阱"
      },
      "more beautiful": {
        "type": "形式错",
        "rule": "句中没有比较对象，不用比较级"
      }
    },
    "clues": [
      "sounds 是系动词（同 look / smell / feel）→ 后接形容词作表语",
      "beautiful 保持原形——考点在\"敢不敢填原形\""
    ],
    "cheatRefs": [
      {
        "g": "形容词",
        "rows": [
          0
        ]
      }
    ],
    "parts": [
      {
        "t": "The song",
        "c": "subj",
        "label": "主语"
      },
      {
        "t": "sounds",
        "c": "pred",
        "label": "系动词"
      },
      {
        "blank": true,
        "label": "表语位置"
      },
      {
        "t": ". Let's listen to it again.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 117,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b1-fua1",
    "pre": "Her mother was ",
    "post": " happy when she heard the good news.",
    "given": "real",
    "pos": "副词",
    "point": "形容词变副词",
    "pointOptions": [
      "形容词变副词",
      "派生（名词↔动词↔形容词）",
      "修饰实义动词",
      "系动词后接形容词"
    ],
    "pointHint": "空格修饰的是形容词 happy——real 要变成副词（直加 -ly）。",
    "icptWhy": "空格紧挨在形容词 <b>happy</b> 前面——修饰\"高兴\"的程度，充当<b>状语</b>。想想：修饰形容词要变成什么词性的词？",
    "answer": "really",
    "wrong": {
      "real": {
        "type": "形式错",
        "rule": "修饰形容词 happy 要用副词：real → really"
      },
      "realy": {
        "type": "拼写错",
        "rule": "real 直接加 -ly，l 保留：really（不是 realy）"
      }
    },
    "clues": [
      "修饰形容词 happy → 副词",
      "real → really（直加 -ly）"
    ],
    "cheatRefs": [
      {
        "g": "副词",
        "rows": [
          0
        ]
      }
    ],
    "parts": [
      {
        "t": "Her mother was",
        "c": "pred",
        "label": "主系表"
      },
      {
        "blank": true,
        "label": "状语位置"
      },
      {
        "t": "happy",
        "c": "obj",
        "label": "表语"
      },
      {
        "t": "when she heard the good news.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 9001,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b1-fua2",
    "pre": "He ran to the bus stop ",
    "post": " because the last bus was coming.",
    "given": "quick",
    "pos": "副词",
    "point": "形容词变副词",
    "subPoints": [
      "修饰实义动词"
    ],
    "pointOptions": [
      "形容词变副词",
      "修饰实义动词",
      "比较级",
      "派生（名词↔动词↔形容词）"
    ],
    "pointHint": "空格修饰的是动作 ran——quick 要变成副词（直加 -ly）。",
    "icptWhy": "空格紧挨在谓语动词 <b>ran</b> 后面——ran 是句子的<b>谓语动词</b>，空格修饰这个动作，充当<b>状语</b>。想想：修饰动作的，是什么词性的词？",
    "answer": "quickly",
    "wrong": {
      "quick": {
        "type": "形式错",
        "rule": "修饰动词 ran 要用副词：quick → quickly"
      },
      "quicky": {
        "type": "拼写错",
        "rule": "quick 直接加 -ly：quickly（不是 quicky）"
      },
      "quicker": {
        "type": "形式错",
        "rule": "句中没有比较，不用比较级"
      }
    },
    "clues": [
      "修饰动词 ran → 副词",
      "quick → quickly（直加 -ly）"
    ],
    "cheatRefs": [
      {
        "g": "副词",
        "rows": [
          0
        ]
      }
    ],
    "parts": [
      {
        "t": "He ran",
        "c": "pred",
        "label": "谓语"
      },
      {
        "t": "to the bus stop",
        "c": "adv"
      },
      {
        "blank": true,
        "label": "状语位置"
      },
      {
        "t": "because the last bus was coming.",
        "c": "adv",
        "label": "原因状语从句"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 116,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b1-adv1",
    "pre": "We should listen to our teachers ",
    "post": ".",
    "given": "careful",
    "pos": "副词",
    "point": "修饰实义动词",
    "subPoints": [
      "形容词变副词"
    ],
    "pointOptions": [
      "修饰实义动词",
      "形容词变副词",
      "系动词后接形容词",
      "副词比较级 / 最高级"
    ],
    "pointHint": "空格修饰的是动作 listen——careful 要变成副词（直加 -ly，双 l 保留）。",
    "icptWhy": "空格紧挨在谓语动词 <b>listen</b> 后面（to the teacher 是听的对象）——listen 是句子的<b>谓语动词</b>，空格修饰这个动作，充当<b>状语</b>。想想：修饰动作的，是什么词性的词？",
    "answer": "carefully",
    "wrong": {
      "careful": {
        "type": "形式错",
        "rule": "修饰动词 listen 要用副词形式"
      },
      "carefull": {
        "type": "拼写错",
        "rule": "careful 变副词直接加 -ly，双 l 保留：carefully（不是 carefull）"
      },
      "more careful": {
        "type": "形式错",
        "rule": "空格不在名词前、也不在系动词后——它修饰动作，不用比较级"
      }
    },
    "clues": [
      "修饰动词 listen → 副词",
      "careful → carefully，直接加 -ly，双 l 保留"
    ],
    "cheatRefs": [
      {
        "g": "副词",
        "rows": [
          0
        ]
      }
    ],
    "parts": [
      {
        "t": "We should listen to our teachers",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "状语位置"
      },
      {
        "t": ".",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 118,
    "source": {
      "kind": "专项",
      "ref": "raw/天津中考真题/赠品/初中英语资料/初中英语十大词性详解和练习.doc · 四、副词例句（We should listen to our teachers carefully.）"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b1-acp1",
    "pre": "China is developing ",
    "post": " of all the countries in the world.",
    "given": "fast",
    "pos": "副词",
    "point": "副词比较级 / 最高级",
    "pointOptions": [
      "副词比较级 / 最高级",
      "比较级",
      "最高级",
      "形容词变副词"
    ],
    "pointHint": "空格修饰动作 developing，of all the countries 是三者以上的比较范围——fast 用副词最高级。",
    "icptWhy": "空格修饰谓语动词 <b>is developing</b>（发展的动作），后面还有 of all 的比较范围。想想：修饰动作、又在 of all 范围里表\"最\"的，是什么形式？",
    "answer": "fastest",
    "wrong": {
      "fast": {
        "type": "形式错",
        "rule": "of all the countries 是比较范围，用最高级：fastest"
      },
      "faster": {
        "type": "形式错",
        "rule": "of all 是三者以上范围，用最高级不用比较级"
      },
      "the most fast": {
        "type": "拼写错",
        "rule": "fast 的副词最高级直接加 -est：fastest"
      }
    },
    "clues": [
      "修饰动作 developing → 副词",
      "of all 范围 → 副词最高级 fastest"
    ],
    "cheatRefs": [
      {
        "g": "副词",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "China is developing",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "状语位置"
      },
      {
        "t": "of all the countries in the world.",
        "c": "adv",
        "label": "比较范围"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 119,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/赠品/初中英语资料/中考英语试题分类汇编-单选.txt · 副词（2010·山东潍坊，25）；单选改编"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b1-acp2",
    "pre": "—Would you please drive ",
    "post": ", Nick? It's a little late.—I'd like to, but safety must come first.",
    "given": "quickly",
    "pos": "副词",
    "point": "副词比较级 / 最高级",
    "pointOptions": [
      "副词比较级 / 最高级",
      "修饰实义动词",
      "形容词变副词",
      "比较级"
    ],
    "pointHint": "迟到了，请对方\"开得再快一点\"——两者相比，副词 quickly 的比较级怎么搭？",
    "icptWhy": "空格修饰谓语动词 <b>drive</b>（开车的动作），句意是要比现在\"更快一点\"。想想：表示\"更……\"地修饰动作的，是什么词性的词？",
    "answer": "more quickly",
    "wrong": {
      "quickly": {
        "type": "形式错",
        "rule": "句意是\"再快一点\"（与现在比），用比较级 more quickly"
      },
      "quicklier": {
        "type": "拼写错",
        "rule": "quickly 的比较级是 more quickly，不用 quicklier"
      },
      "most quickly": {
        "type": "形式错",
        "rule": "只是\"再快一点\"，不用最高级"
      }
    },
    "clues": [
      "修饰动作 drive → 副词",
      "\"再快一点\" → 副词比较级 more quickly"
    ],
    "cheatRefs": [
      {
        "g": "副词",
        "rows": [
          2
        ]
      }
    ],
    "parts": [
      {
        "t": "—Would you please drive",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "状语位置"
      },
      {
        "t": ", Nick?",
        "c": "adv"
      },
      {
        "t": "It's a little late.—I'd like to, but safety must come first.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 119,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/赠品/初中英语资料/中考英语试题分类汇编-单选.txt · 副词（2010·福建三明，24）；单选改编（Nick/quickly 超纲豁免）"
    },
    "givenPos": "副词"
  },
  {
    "id": "b1-der4",
    "pre": "My grandpa is over seventy, but he is still very ",
    "post": ".",
    "given": "health",
    "pos": "形容词",
    "point": "派生（名词↔动词↔形容词）",
    "pointOptions": [
      "派生（名词↔动词↔形容词）",
      "系动词后接形容词",
      "形容词变副词",
      "比较级"
    ],
    "pointHint": "very 后面要形容词——health 变成形容词直接加 -y（别丢 l）。",
    "icptWhy": "空格在 <b>is</b> 后面充当<b>表语</b>，由 very 修饰，说明爷爷的身体状况。想想：very 后面该站什么词性的词？",
    "answer": "healthy",
    "wrong": {
      "health": {
        "type": "形式错",
        "rule": "very 后面接形容词：health → healthy（名词加 -y 变形容词）"
      },
      "heathy": {
        "type": "拼写错",
        "rule": "health 加 y 时保留 l：healthy（不是 heathy）"
      },
      "healthily": {
        "type": "形式错",
        "rule": "这里作表语，用形容词，不用副词"
      }
    },
    "clues": [
      "very + 形容词",
      "health → healthy（名词加 -y）"
    ],
    "cheatRefs": [
      {
        "g": "词性转换",
        "rows": [
          0
        ]
      }
    ],
    "parts": [
      {
        "t": "My grandpa is",
        "c": "pred",
        "label": "主系表"
      },
      {
        "t": "over seventy,",
        "c": "adv"
      },
      {
        "t": "but he is still",
        "c": "pred"
      },
      {
        "t": "very",
        "c": "adv",
        "label": "修饰表语"
      },
      {
        "blank": true,
        "label": "表语位置"
      },
      {
        "t": ".",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 112,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "名词"
  },
  {
    "id": "b2-cmp1",
    "pre": "It is ",
    "post": " today than yesterday, so put on fewer clothes.",
    "given": "hot",
    "pos": "形容词",
    "point": "比较级",
    "pointOptions": [
      "比较级",
      "最高级",
      "系动词后接形容词",
      "形容词变副词"
    ],
    "pointHint": "than 前后两样东西在比，形容词用比较级；hot 重读闭音节，双写 t 再加 -er。",
    "icptWhy": "than 把今天和昨天放在两边比，空格站在表语位置、被 than 引出。想想：两者相比，表示\"更……\"的，是什么词性的词？hot 的比较级怎么拼？",
    "answer": "hotter",
    "wrong": {
      "hot": {
        "type": "形式错",
        "rule": "than 表比较，要用比较级 hotter"
      },
      "more hot": {
        "type": "形式错",
        "rule": "hot 是单音节词，比较级加 -er，不加 more"
      },
      "hottest": {
        "type": "形式错",
        "rule": "最高级是三者以上比较，这里是两相比较"
      }
    },
    "clues": [
      "than → 比较级",
      "hot → hotter（双写 t 加 -er）"
    ],
    "cheatRefs": [
      {
        "g": "形容词",
        "rows": [
          2
        ]
      }
    ],
    "parts": [
      {
        "t": "It is",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "表语位置"
      },
      {
        "t": "today than yesterday, so put on fewer clothes.",
        "c": "pred"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 201,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b2-cmp2",
    "pre": "Football is ",
    "post": " than table tennis in our school. More boys play it.",
    "given": "popular",
    "pos": "形容词",
    "point": "比较级",
    "pointOptions": [
      "比较级",
      "最高级",
      "系动词后接形容词",
      "形容词变副词"
    ],
    "pointHint": "popular 是多音节形容词，比较级在前面加 more。",
    "icptWhy": "than 把足球和乒乓球放在两边比，空格站在表语位置。想想：多音节的形容词，比较级走加 -er 那条路吗？",
    "answer": "more popular",
    "wrong": {
      "popularer": {
        "type": "拼写错",
        "rule": "popular 是多音节词，比较级不能加 -er，要在前面加 more"
      },
      "most popular": {
        "type": "形式错",
        "rule": "两者之间比较用比较级，不用最高级"
      },
      "popular": {
        "type": "形式错",
        "rule": "两样东西相比要用比较级"
      }
    },
    "clues": [
      "than → 比较级",
      "多音节词 → more popular"
    ],
    "cheatRefs": [
      {
        "g": "形容词",
        "rows": [
          2
        ]
      }
    ],
    "parts": [
      {
        "t": "Football is",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "表语位置"
      },
      {
        "t": "than table tennis in our school. More boys play it.",
        "c": "pred"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 201,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b2-cmp3",
    "pre": "With the teacher's help, Li Lei's English is getting ",
    "post": " than before.",
    "given": "good",
    "pos": "形容词",
    "point": "比较级",
    "pointOptions": [
      "比较级",
      "最高级",
      "系动词后接形容词",
      "形容词变副词"
    ],
    "pointHint": "than 前要站比较级；good 的比较级是不规则变化，不加 more——怎么拼？",
    "icptWhy": "空格跟在 getting 后面的表语位置、被 than 引出——李雷的英语和它自己以前比。想想：good 的比较级还走加 -er 那条路吗？",
    "answer": "better",
    "wrong": {
      "gooder": {
        "type": "拼写错",
        "rule": "good 的比较级是不规则的 better"
      },
      "more good": {
        "type": "形式错",
        "rule": "good 的比较级是 better，不是 more good"
      },
      "best": {
        "type": "形式错",
        "rule": "than 是两者比较，要用比较级 better，不用最高级"
      }
    },
    "clues": [
      "than → 比较级",
      "good → better（不规则）"
    ],
    "cheatRefs": [
      {
        "g": "形容词",
        "rows": [
          2
        ]
      }
    ],
    "parts": [
      {
        "t": "With the teacher's help, Li Lei's English is getting",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "表语位置"
      },
      {
        "t": "than before.",
        "c": "pred"
      }
    ],
    "hard": true,
    "diagram": {
      "subj": "Li Lei's English",
      "blank": "better",
      "blankLabel": "表语位置（不规则比较级）",
      "why": "空格在系动词 getting 后作表语，than 引出比较对象；good 的比较级不规则，要换成整词 better。"
    },
    "difficulty": "中考",
    "variantGroup": 201,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b2-sup1",
    "pre": "Winter is the ",
    "post": " season of the year in the north of China.",
    "given": "cold",
    "pos": "形容词",
    "point": "最高级",
    "pointOptions": [
      "最高级",
      "比较级",
      "系动词后接形容词",
      "形容词变副词"
    ],
    "pointHint": "空格前有 the、后面有 of the year 的范围——一年四季里比出最冷的，用最高级。",
    "icptWhy": "the 已站在空格前、of the year 圈出比较范围——一年四季里比出最冷的一季。想想：三者以上相比，表示\"最……\"的，是什么词性的词？",
    "answer": "coldest",
    "wrong": {
      "colder": {
        "type": "形式错",
        "rule": "一年四季里比较，用最高级 coldest"
      },
      "more cold": {
        "type": "形式错",
        "rule": "cold 单音节，最高级加 -est"
      },
      "cold": {
        "type": "形式错",
        "rule": "有比较范围 of the year，要用最高级"
      }
    },
    "clues": [
      "the + 比较范围 → 最高级",
      "cold → coldest"
    ],
    "cheatRefs": [
      {
        "g": "形容词",
        "rows": [
          4
        ]
      }
    ],
    "parts": [
      {
        "t": "Winter is the",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "表语位置"
      },
      {
        "t": "season of the year in the north of China.",
        "c": "pred"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 202,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b2-sup2",
    "pre": "—Who is the ",
    "post": " of the three, Mary, Linda or Alice?—Linda. She never makes mistakes.",
    "given": "careful",
    "pos": "形容词",
    "point": "最高级",
    "pointOptions": [
      "最高级",
      "比较级",
      "系动词后接形容词",
      "形容词变副词"
    ],
    "pointHint": "careful 是多音节词——多音节形容词表示\"最……\"靠哪条路变出来？",
    "icptWhy": "the 已站在空格前、of the three 圈出三人——比出三人之中最仔细的一个。想想：三人之中比出\"最……\"的那个，该是什么词性的词？多音节的词，最高级靠哪条路变出来？",
    "answer": "most careful",
    "wrong": {
      "carefulest": {
        "type": "拼写错",
        "rule": "careful 多音节，最高级加 most：the most careful"
      },
      "carefuller": {
        "type": "拼写错",
        "rule": "careful 多音节，比较级/最高级都要加 more / most"
      },
      "careful": {
        "type": "形式错",
        "rule": "of the three 是三者比较，要用最高级"
      }
    },
    "clues": [
      "the + of the three → 最高级",
      "多音节词 → most careful"
    ],
    "cheatRefs": [
      {
        "g": "形容词",
        "rows": [
          4
        ]
      }
    ],
    "parts": [
      {
        "t": "—Who is the",
        "c": "pred",
        "label": "主系表"
      },
      {
        "blank": true,
        "label": "表语位置"
      },
      {
        "t": "of the three, Mary, Linda or Alice?—Linda. She never makes mistakes.",
        "c": "adv",
        "label": "比较范围"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 202,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b2-sup3",
    "pre": "Li Ming is one of the ",
    "post": " students in our class. We all like him.",
    "given": "good",
    "pos": "形容词",
    "point": "最高级",
    "pointOptions": [
      "最高级",
      "比较级",
      "系动词后接形容词",
      "形容词变副词"
    ],
    "pointHint": "one of the + 最高级 + 复数名词——全班里比出\"最好的一批\"：good 的最高级是不规则变化，怎么拼？",
    "icptWhy": "one of the 后面站的是定语位置、跟着复数 students——全班几十人里挑最好的。想想：good 的最高级怎么拼？",
    "answer": "best",
    "wrong": {
      "goodest": {
        "type": "拼写错",
        "rule": "good 的最高级不规则：best"
      },
      "better": {
        "type": "形式错",
        "rule": "one of the 后接最高级，不用比较级"
      },
      "bests": {
        "type": "拼写错",
        "rule": "最高级不加 s"
      }
    },
    "clues": [
      "one of the + 最高级 + 复数名词",
      "good → best（不规则）"
    ],
    "cheatRefs": [
      {
        "g": "形容词",
        "rows": [
          4
        ]
      }
    ],
    "parts": [
      {
        "t": "Li Ming is one of the",
        "c": "pred",
        "label": "主系表"
      },
      {
        "blank": true,
        "label": "定语位置"
      },
      {
        "t": "students in our class. We all like him.",
        "c": "obj",
        "label": "表语中心词"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 202,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b2-fua1",
    "pre": "Please write ",
    "post": " in the exam, or you will lose marks.",
    "given": "careful",
    "pos": "副词",
    "point": "形容词变副词",
    "subPoints": [
      "修饰实义动词"
    ],
    "pointOptions": [
      "形容词变副词",
      "修饰实义动词",
      "系动词后接形容词",
      "副词比较级 / 最高级"
    ],
    "pointHint": "空格修饰动词 write——修饰动作的词该是什么词性？careful 要怎么变？",
    "icptWhy": "空格说明 write 这件事做得怎么样——修饰的是动作。想想：修饰实义动词，该站什么词性的词？",
    "answer": "carefully",
    "wrong": {
      "careful": {
        "type": "形式错",
        "rule": "修饰动词要用副词 carefully"
      },
      "carelessness": {
        "type": "形式错",
        "rule": "-ness 构成名词，不能修饰动词"
      },
      "carefuller": {
        "type": "拼写错",
        "rule": "句中没有比较，不用比较级"
      }
    },
    "clues": [
      "修饰动词 write → 副词",
      "careful → carefully"
    ],
    "cheatRefs": [
      {
        "g": "副词",
        "rows": [
          0
        ]
      }
    ],
    "parts": [
      {
        "t": "Please write",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "状语位置"
      },
      {
        "t": "in the exam, or you will lose marks.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 203,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b2-fua2",
    "pre": "It rained ",
    "post": " last night, and the streets are still wet this morning.",
    "given": "heavy",
    "pos": "副词",
    "point": "形容词变副词",
    "subPoints": [
      "修饰实义动词"
    ],
    "pointOptions": [
      "形容词变副词",
      "修饰实义动词",
      "系动词后接形容词",
      "副词比较级 / 最高级"
    ],
    "pointHint": "修饰动词 rained，heavy 变副词：辅音字母 + y 结尾，变 y 为 i 加 -ly。",
    "icptWhy": "空格跟在 rained 后面，说的是下雨这件事下得怎么样。想想：修饰实义动词的词是什么词性的词？heavy 又怎么变？",
    "answer": "heavily",
    "wrong": {
      "heavy": {
        "type": "形式错",
        "rule": "修饰动词要用副词 heavily"
      },
      "heavly": {
        "type": "拼写错",
        "rule": "辅音字母 + y 结尾要先变 y 为 i 再加 -ly：heavily"
      },
      "heavier": {
        "type": "形式错",
        "rule": "句中没有比较对象，不用比较级"
      }
    },
    "clues": [
      "修饰动词 rained → 副词",
      "heavy → heavily（变 y 为 i 加 -ly）"
    ],
    "cheatRefs": [
      {
        "g": "副词",
        "rows": [
          0
        ]
      }
    ],
    "parts": [
      {
        "t": "It",
        "c": "subj",
        "label": "主语"
      },
      {
        "t": "rained",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "状语位置"
      },
      {
        "t": "last night, and the streets are still wet this morning.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 203,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b2-fua3",
    "pre": "Our team played ",
    "post": " in the match and lost it at last.",
    "given": "bad",
    "pos": "副词",
    "point": "形容词变副词",
    "subPoints": [
      "修饰实义动词"
    ],
    "pointOptions": [
      "形容词变副词",
      "修饰实义动词",
      "系动词后接形容词",
      "副词比较级 / 最高级"
    ],
    "pointHint": "修饰动词 played——bad 走哪条路变成副词？",
    "icptWhy": "空格说明打比赛打得怎么样——修饰的是 played 这个动作。想想：修饰实义动词的词该是什么词性的词？",
    "answer": "badly",
    "wrong": {
      "bad": {
        "type": "形式错",
        "rule": "修饰动词 played 要用副词 badly"
      },
      "worse": {
        "type": "形式错",
        "rule": "句中没有比较对象，不用比较级"
      },
      "badness": {
        "type": "形式错",
        "rule": "-ness 构成名词，不能修饰动词"
      }
    },
    "clues": [
      "修饰动词 played → 副词",
      "bad → badly"
    ],
    "cheatRefs": [
      {
        "g": "副词",
        "rows": [
          0
        ]
      }
    ],
    "parts": [
      {
        "t": "Our team",
        "c": "subj",
        "label": "主语"
      },
      {
        "t": "played",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "状语位置"
      },
      {
        "t": "in the match and lost it at last.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 203,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b2-fua4",
    "pre": "He worked hard all month. ",
    "post": ", he passed the exam at last.",
    "given": "lucky",
    "pos": "副词",
    "point": "形容词变副词",
    "pointOptions": [
      "形容词变副词",
      "修饰实义动词",
      "系动词后接形容词",
      "副词比较级 / 最高级"
    ],
    "pointHint": "空格在句首修饰整个句子：形容词 lucky 变 y 为 i 加 -ly。",
    "icptWhy": "空格站在句首、后面跟着完整句子——它修饰的是他考过了这件事整体。想想：修饰整句的词该是什么词性的词？",
    "answer": "luckily",
    "wrong": {
      "lucky": {
        "type": "形式错",
        "rule": "修饰整句要用副词 luckily"
      },
      "luck": {
        "type": "形式错",
        "rule": "luck 是名词，不能修饰句子"
      },
      "unluckily": {
        "type": "形式错",
        "rule": "与后文他考过了的语境矛盾"
      }
    },
    "clues": [
      "句首修饰整句 → 副词",
      "lucky → luckily（变 y 为 i 加 -ly）"
    ],
    "cheatRefs": [
      {
        "g": "副词",
        "rows": [
          1
        ]
      }
    ],
    "parts": [
      {
        "t": "He worked hard all month.",
        "c": "pred",
        "label": "前句"
      },
      {
        "blank": true,
        "label": "句首状语位置"
      },
      {
        "t": ", he passed the exam at last.",
        "c": "pred",
        "label": "主句"
      }
    ],
    "hard": true,
    "diagram": {
      "subj": "he",
      "blank": "luckily",
      "blankLabel": "句首状语（修饰整句）",
      "why": "空格在句首、后面接完整句子，修饰整个命题；lucky 要变成副词 luckily。"
    },
    "difficulty": "中考",
    "variantGroup": 9002,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b2-adv1",
    "pre": "Grandpa takes a walk ",
    "post": " after dinner every day.",
    "given": "slow",
    "pos": "副词",
    "point": "修饰实义动词",
    "subPoints": [
      "形容词变副词"
    ],
    "pointOptions": [
      "修饰实义动词",
      "形容词变副词",
      "系动词后接形容词",
      "副词比较级 / 最高级"
    ],
    "pointHint": "空格修饰 take a walk 这个动作——slow 要走哪条路变成修饰动作的词？",
    "icptWhy": "空格说明散步走得怎么样——修饰的是动作。想想：修饰实义动词，该是形容词还是别的词性的词？",
    "answer": "slowly",
    "wrong": {
      "slow": {
        "type": "形式错",
        "rule": "修饰动词要用副词 slowly"
      },
      "slower": {
        "type": "形式错",
        "rule": "句中没有比较，不用比较级"
      },
      "slowness": {
        "type": "形式错",
        "rule": "-ness 构成名词，不能修饰动词"
      }
    },
    "clues": [
      "修饰动作 → 副词",
      "slow → slowly"
    ],
    "cheatRefs": [
      {
        "g": "副词",
        "rows": [
          0
        ]
      }
    ],
    "parts": [
      {
        "t": "Grandpa",
        "c": "subj",
        "label": "主语"
      },
      {
        "t": "takes a walk",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "状语位置"
      },
      {
        "t": "after dinner every day.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 204,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b2-acp1",
    "pre": "Mike jumps ",
    "post": " than any other boy in his class.",
    "given": "high",
    "pos": "副词",
    "point": "副词比较级 / 最高级",
    "pointOptions": [
      "副词比较级 / 最高级",
      "比较级",
      "最高级",
      "形容词变副词"
    ],
    "pointHint": "空格修饰动词 jumps、又有 than 摆出两方——副词的比较级怎么搭？",
    "icptWhy": "空格修饰跳这个动作，than 又把他和班里其他男生比。想想：修饰动作的词要比高低时，该走原形还是比较级？",
    "answer": "higher",
    "wrong": {
      "high": {
        "type": "形式错",
        "rule": "than 表比较，要用比较级 higher"
      },
      "highly": {
        "type": "形式错",
        "rule": "highly 意为高度地，跳得高不用它"
      },
      "highest": {
        "type": "形式错",
        "rule": "两者比较用比较级，不用最高级"
      }
    },
    "clues": [
      "than → 比较级",
      "high → higher"
    ],
    "cheatRefs": [
      {
        "g": "副词",
        "rows": [
          2
        ]
      }
    ],
    "parts": [
      {
        "t": "Mike",
        "c": "subj",
        "label": "主语"
      },
      {
        "t": "jumps",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "状语位置"
      },
      {
        "t": "than any other boy in his class.",
        "c": "adv",
        "label": "比较对象"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 205,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b2-plu1",
    "pre": "We still have a few ",
    "post": " at home, so Mum doesn't buy any today.",
    "given": "tomato",
    "pos": "名词",
    "point": "单复数（规则）",
    "pointOptions": [
      "单复数（规则）",
      "单复数（不规则）",
      "所有格 · 's/of",
      "派生（名词↔动词↔形容词）"
    ],
    "pointHint": "a few 后接可数名词复数；tomato 以 o 结尾，复数加 -es。",
    "icptWhy": "a few 圈定数量不止一个，空格站在宾语中心词位置。想想：few 后面可数名词用什么数？tomato 的复数怎么拼？",
    "answer": "tomatoes",
    "wrong": {
      "tomatos": {
        "type": "拼写错",
        "rule": "以 o 结尾的名词复数加 -es：tomatoes"
      },
      "tomato": {
        "type": "形式错",
        "rule": "a few 后接复数名词"
      },
      "tomato's": {
        "type": "拼写错",
        "rule": "'s 是所有格，表复数直接加 -es"
      }
    },
    "clues": [
      "a few → 复数名词",
      "tomato → tomatoes（加 -es）"
    ],
    "cheatRefs": [
      {
        "g": "名词",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "We still have",
        "c": "pred",
        "label": "谓语"
      },
      {
        "t": "a few",
        "c": "attrib",
        "label": "定语"
      },
      {
        "blank": true,
        "label": "宾语中心词"
      },
      {
        "t": "at home, so Mum doesn't buy any today.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 206,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "名词"
  },
  {
    "id": "b2-plu2",
    "pre": "—How many ",
    "post": " have you been to, Uncle Wang?—Three, all in the south of China.",
    "given": "city",
    "pos": "名词",
    "point": "单复数（规则）",
    "pointOptions": [
      "单复数（规则）",
      "单复数（不规则）",
      "所有格 · 's/of",
      "派生（名词↔动词↔形容词）"
    ],
    "pointHint": "How many 后接复数名词；辅音字母 + y 结尾，变 y 为 i 加 -es。",
    "icptWhy": "How many 问的是数量、答句说去了三个，空格站在宾语中心词位置。想想：city 以辅音字母加 y 结尾，复数怎么变？",
    "answer": "cities",
    "wrong": {
      "citys": {
        "type": "拼写错",
        "rule": "辅音字母 + y 结尾变 y 为 i 加 -es：cities"
      },
      "city": {
        "type": "形式错",
        "rule": "How many 后接复数名词"
      },
      "city's": {
        "type": "拼写错",
        "rule": "'s 是所有格，表复数要变 y 为 i 加 -es"
      }
    },
    "clues": [
      "How many → 复数名词",
      "city → cities（变 y 为 i）"
    ],
    "cheatRefs": [
      {
        "g": "名词",
        "rows": [
          3,
          4
        ]
      }
    ],
    "parts": [
      {
        "t": "—How many",
        "c": "pred",
        "label": "疑问词组"
      },
      {
        "blank": true,
        "label": "宾语中心词"
      },
      {
        "t": "have you been to, Uncle Wang?—Three, all in the south of China.",
        "c": "pred"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 206,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "名词"
  },
  {
    "id": "b2-plu3",
    "pre": "We took lots of ",
    "post": " on the Great Wall last month.",
    "given": "photo",
    "pos": "名词",
    "point": "单复数（规则）",
    "pointOptions": [
      "单复数（规则）",
      "单复数（不规则）",
      "所有格 · 's/of",
      "派生（名词↔动词↔形容词）"
    ],
    "pointHint": "lots of 后接复数名词；photo 是元音字母 + o 结尾，复数只加 -s。",
    "icptWhy": "lots of 圈出数量、拍的当然不止一张，空格站在宾语中心词位置。想想：photo 以 o 结尾，它的复数加 -es 还是加 -s？",
    "answer": "photos",
    "wrong": {
      "photoes": {
        "type": "拼写错",
        "rule": "photo 元音字母 + o 结尾，复数只加 -s：photos"
      },
      "photo": {
        "type": "形式错",
        "rule": "lots of 后接复数"
      },
      "photo's": {
        "type": "拼写错",
        "rule": "'s 是所有格，表复数只加 -s"
      }
    },
    "clues": [
      "lots of → 复数名词",
      "photo → photos（只加 -s）"
    ],
    "cheatRefs": [
      {
        "g": "名词",
        "rows": [
          4
        ]
      }
    ],
    "parts": [
      {
        "t": "We",
        "c": "subj",
        "label": "主语"
      },
      {
        "t": "took lots of",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "宾语中心词"
      },
      {
        "t": "on the Great Wall last month.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 206,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "名词"
  },
  {
    "id": "b2-irp1",
    "pre": "Look! The ",
    "post": " are playing games on the playground.",
    "given": "child",
    "pos": "名词",
    "point": "单复数（不规则）",
    "pointOptions": [
      "单复数（不规则）",
      "单复数（规则）",
      "主格 / 宾格",
      "所有格 · 's/of"
    ],
    "pointHint": "child 的复数不走\"加 s\"那条路——是不规则变化，后面谓语用了 are。怎么拼？",
    "icptWhy": "后面的谓语是 are，说明主语不止一个，空格正是这批人的名字。想想：child 的复数是加 s 吗？",
    "answer": "children",
    "wrong": {
      "childs": {
        "type": "拼写错",
        "rule": "child 的复数不规则：children"
      },
      "childrens": {
        "type": "拼写错",
        "rule": "children 本身已是复数，不再加 s"
      },
      "child": {
        "type": "形式错",
        "rule": "谓语 are 说明主语是复数"
      }
    },
    "clues": [
      "谓语 are → 复数主语",
      "child → children（不规则）"
    ],
    "cheatRefs": [
      {
        "g": "名词",
        "rows": [
          7
        ]
      }
    ],
    "parts": [
      {
        "t": "Look! The",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "主语中心词"
      },
      {
        "t": "are playing games on the playground.",
        "c": "pred"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 207,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "名词"
  },
  {
    "id": "b2-irp2",
    "pre": "All the ",
    "post": " teachers in our school are young and patient.",
    "given": "woman",
    "pos": "名词",
    "point": "单复数（不规则）",
    "pointOptions": [
      "单复数（不规则）",
      "单复数（规则）",
      "主格 / 宾格",
      "所有格 · 's/of"
    ],
    "pointHint": "woman 修饰复数 teachers 时要同步变复数——woman 的复数是不规则变化，怎么拼？",
    "icptWhy": "后面的谓语是 are、teachers 又是复数，前面修饰它的名词也要用复数。想想：woman 的复数怎么变？",
    "answer": "women",
    "wrong": {
      "womans": {
        "type": "拼写错",
        "rule": "woman 的复数不规则：women"
      },
      "womens": {
        "type": "拼写错",
        "rule": "women 已是复数，不再加 s"
      },
      "woman": {
        "type": "形式错",
        "rule": "谓语 are 与复数 teachers 都说明要用复数"
      }
    },
    "clues": [
      "are + teachers → 复数",
      "woman → women（不规则）"
    ],
    "cheatRefs": [
      {
        "g": "名词",
        "rows": [
          7
        ]
      }
    ],
    "parts": [
      {
        "t": "All the",
        "c": "attrib",
        "label": "定语"
      },
      {
        "blank": true,
        "label": "定语位置"
      },
      {
        "t": "teachers in our school are young and patient.",
        "c": "pred"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 207,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "名词"
  },
  {
    "id": "b2-pos1",
    "pre": "The ",
    "post": " bag is still in the classroom. Nobody has taken it away.",
    "given": "girl",
    "pos": "名词",
    "point": "所有格 · 's/of",
    "pointOptions": [
      "所有格 · 's/of",
      "单复数（规则）",
      "形容词性物主",
      "名词性物主"
    ],
    "pointHint": "表示某某的：单数名词加 's 构成所有格。",
    "icptWhy": "空格后面跟着名词 bag——它说明 bag 属于谁。想想：表示\"某某的\"这个所属的意思，空格里的词该变成什么形？",
    "answer": "girl's",
    "wrong": {
      "girls": {
        "type": "形式错",
        "rule": "girls 只是复数，说明不了属于谁；要用 girl's"
      },
      "girl": {
        "type": "形式错",
        "rule": "光秃秃的 girl 表示不出那个女孩的"
      },
      "girls'": {
        "type": "形式错",
        "rule": "' 表复数所有格，这里 bag 只是一个女孩的"
      }
    },
    "clues": [
      "名词 + bag → 所有格",
      "girl → girl's"
    ],
    "cheatRefs": [
      {
        "g": "名词",
        "rows": [
          8
        ]
      }
    ],
    "parts": [
      {
        "t": "The",
        "c": "attrib",
        "label": "定语"
      },
      {
        "blank": true,
        "label": "定语位置"
      },
      {
        "t": "bag is still in the classroom. Nobody has taken it away.",
        "c": "pred"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 208,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "名词"
  },
  {
    "id": "b2-t1",
    "pre": "My parents usually ",
    "post": " TV after dinner in the evening.",
    "given": "watch",
    "pos": "动词",
    "point": "一般现在时",
    "pointOptions": [
      "一般现在时",
      "三单（主谓一致）",
      "现在进行时",
      "一般过去时"
    ],
    "pointHint": "usually 表平日的习惯，用一般现在时；parents 是复数，动词用原形。",
    "icptWhy": "usually 说的是平日习惯，主语 parents 又是复数，空格站在谓语位置。想想：这时站在谓语位置的词要变形吗？",
    "answer": "watch",
    "wrong": {
      "watches": {
        "type": "形式错",
        "rule": "parents 是复数，动词不加 s"
      },
      "watched": {
        "type": "形式错",
        "rule": "usually 表习惯，不用过去式"
      },
      "watching": {
        "type": "形式错",
        "rule": "这里缺谓语动词，不能用 -ing 形式"
      }
    },
    "clues": [
      "usually → 一般现在时",
      "parents 复数 → watch 原形"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "My parents",
        "c": "subj",
        "label": "主语"
      },
      {
        "t": "usually",
        "c": "adv",
        "label": "频度状语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": "TV after dinner in the evening.",
        "c": "obj"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 209,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b2-t2",
    "pre": "Don't worry. There ",
    "post": " still some milk in the fridge.",
    "given": "be",
    "pos": "动词",
    "point": "一般现在时",
    "pointOptions": [
      "一般现在时",
      "三单（主谓一致）",
      "现在进行时",
      "一般过去时"
    ],
    "pointHint": "说的是现在的情况，用一般现在时；milk 不可数——There be 里的 be 该用哪个形式？",
    "icptWhy": "别担心说的是现在冰箱里有没有——时态定了，主语 milk 又不可数。想想：There be 句型里 be 跟着谁变？",
    "answer": "is",
    "wrong": {
      "are": {
        "type": "形式错",
        "rule": "milk 不可数，be 用单数 is"
      },
      "was": {
        "type": "形式错",
        "rule": "说的是现在的情况，不用过去式"
      },
      "be": {
        "type": "形式错",
        "rule": "be 要随主语变成具体形式"
      }
    },
    "clues": [
      "一般现在时",
      "milk 不可数 → is"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "Don't worry. There",
        "c": "pred",
        "label": "There be 句型"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": "still some milk in the fridge.",
        "c": "subj",
        "label": "真正主语"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 209,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b2-t3",
    "pre": "—How much ",
    "post": " these trousers?—Ninety yuan.",
    "given": "be",
    "pos": "动词",
    "point": "一般现在时",
    "pointOptions": [
      "一般现在时",
      "三单（主谓一致）",
      "现在进行时",
      "一般过去时"
    ],
    "pointHint": "问现在的价格用一般现在时；trousers 本身是复数——be 该用哪个形式？",
    "icptWhy": "问的是眼下的价钱、答句给的也是现在，主语 trousers 是成双成对的词。想想：be 该变成什么？",
    "answer": "are",
    "wrong": {
      "is": {
        "type": "形式错",
        "rule": "trousers 是复数，be 用 are"
      },
      "was": {
        "type": "形式错",
        "rule": "问的是现在的价格，不用过去式"
      },
      "be": {
        "type": "形式错",
        "rule": "be 要随主语和时态变成具体形式"
      }
    },
    "clues": [
      "一般现在时",
      "trousers 复数 → are"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "—How much",
        "c": "pred",
        "label": "疑问词组"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": "these trousers?—Ninety yuan.",
        "c": "subj",
        "label": "主语"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 209,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b2-s1",
    "pre": "The little girl ",
    "post": " her teeth every morning and evening.",
    "given": "brush",
    "pos": "动词",
    "point": "三单（主谓一致）",
    "subPoints": [
      "一般现在时"
    ],
    "pointOptions": [
      "三单（主谓一致）",
      "一般现在时",
      "一般过去时",
      "现在进行时"
    ],
    "pointHint": "主语 the little girl 是第三人称单数，一般现在时动词加 -es。",
    "icptWhy": "主语是第三人称单数、句子说的是天天如此的习惯，空格站在谓语位置。想想：这时候谓语位置的词，尾巴该怎么变？brush 以什么音结尾？",
    "answer": "brushes",
    "wrong": {
      "brush": {
        "type": "形式错",
        "rule": "主语三单，动词要加 -es"
      },
      "brushs": {
        "type": "拼写错",
        "rule": "brush 以 sh 结尾，加 -es：brushes"
      },
      "brushing": {
        "type": "形式错",
        "rule": "这里缺谓语动词，不能用 -ing 形式"
      }
    },
    "clues": [
      "主语三单 → 动词加 -es",
      "brush → brushes"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          2
        ]
      }
    ],
    "parts": [
      {
        "t": "The little girl",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": "her teeth every morning and evening.",
        "c": "obj"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 210,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b2-s2",
    "pre": "Nobody ",
    "post": " the answer to this question. It's too hard.",
    "given": "know",
    "pos": "动词",
    "point": "三单（主谓一致）",
    "subPoints": [
      "一般现在时"
    ],
    "pointOptions": [
      "三单（主谓一致）",
      "一般现在时",
      "一般过去时",
      "现在进行时"
    ],
    "pointHint": "nobody 这类不定代词作主语按第三人称单数对待，动词加 -s。",
    "icptWhy": "主语 nobody 指的是一个人都不，它按第几人称对待？句子说的又是现在的一般情况——谓语位置的词，尾巴该怎么变？",
    "answer": "knows",
    "wrong": {
      "know": {
        "type": "形式错",
        "rule": "nobody 作主语按三单对待，动词加 -s"
      },
      "knew": {
        "type": "形式错",
        "rule": "句子说现在的一般情况，不用过去式"
      },
      "knowing": {
        "type": "形式错",
        "rule": "这里缺谓语动词，不能用 -ing 形式"
      }
    },
    "clues": [
      "nobody → 第三人称单数",
      "know → knows"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          2
        ]
      }
    ],
    "parts": [
      {
        "t": "Nobody",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": "the answer to this question. It's too hard.",
        "c": "obj"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 210,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b2-s3",
    "pre": "Tim with his friends often ",
    "post": " in the river near his home in summer.",
    "given": "swim",
    "pos": "动词",
    "point": "三单（主谓一致）",
    "subPoints": [
      "一般现在时"
    ],
    "pointOptions": [
      "三单（主谓一致）",
      "一般现在时",
      "一般过去时",
      "现在进行时"
    ],
    "pointHint": "主语是 Tim，with his friends 只是伴随；动词跟 Tim 走：三单加 -s。",
    "icptWhy": "真正的主语在句首——with his friends 只说明谁陪着他。想想：谓语动词该跟着谁的单复数变？",
    "answer": "swims",
    "wrong": {
      "swim": {
        "type": "形式错",
        "rule": "主语是 Tim，动词加 -s"
      },
      "swam": {
        "type": "形式错",
        "rule": "often 表习惯，用一般现在时"
      },
      "swimming": {
        "type": "形式错",
        "rule": "这里缺谓语动词，不能用 -ing 形式"
      }
    },
    "clues": [
      "主语 Tim 三单 → swims",
      "often → 一般现在时"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          2,
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "Tim with his friends",
        "c": "subj",
        "label": "主语（含伴随）"
      },
      {
        "t": "often",
        "c": "adv",
        "label": "频度状语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": "in the river near his home in summer.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 210,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b2-p1",
    "pre": "We ",
    "post": " the museum last Sunday and learned a lot.",
    "given": "visit",
    "pos": "动词",
    "point": "一般过去时",
    "pointOptions": [
      "一般过去时",
      "一般现在时",
      "过去分词（被动 / 完成）",
      "过去进行时"
    ],
    "pointHint": "last Sunday 是过去的时间，动词用过去式：visit 加 -ed。",
    "icptWhy": "last Sunday 把参观钉在过去，空格是这句话的谓语。想想：动作发生在过去，站在谓语位置的词该用什么形式？",
    "answer": "visited",
    "wrong": {
      "visit": {
        "type": "形式错",
        "rule": "last Sunday 表过去，动词加 -ed"
      },
      "visits": {
        "type": "形式错",
        "rule": "既非三单也非现在时"
      },
      "visiting": {
        "type": "形式错",
        "rule": "这里缺谓语动词，不能用 -ing 形式"
      }
    },
    "clues": [
      "last Sunday → 一般过去时",
      "visit → visited"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "We",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": "the museum last Sunday and learned a lot.",
        "c": "obj"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 211,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b2-p2",
    "pre": "Uncle Li ",
    "post": " this bike two years ago. It still works well.",
    "given": "buy",
    "pos": "动词",
    "point": "一般过去时",
    "pointOptions": [
      "一般过去时",
      "一般现在时",
      "过去分词（被动 / 完成）",
      "过去进行时"
    ],
    "pointHint": "two years ago 把动作定在过去；buy 的过去式不规则——怎么拼？",
    "icptWhy": "two years ago 把买车钉在过去，空格是这句话的谓语。想想：buy 的过去式还按规则加 -ed 吗？",
    "answer": "bought",
    "wrong": {
      "buyed": {
        "type": "拼写错",
        "rule": "buy 的过去式不规则：bought"
      },
      "buys": {
        "type": "形式错",
        "rule": "两年前的事不用一般现在时"
      },
      "buying": {
        "type": "形式错",
        "rule": "这里缺谓语动词，不能用 -ing 形式"
      }
    },
    "clues": [
      "two years ago → 一般过去时",
      "buy → bought（不规则）"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "Uncle Li",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": "this bike two years ago. It still works well.",
        "c": "obj"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 211,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b2-p3",
    "pre": "I ",
    "post": " my dictionary to Jack yesterday, but he forgot to return it.",
    "given": "lend",
    "pos": "动词",
    "point": "一般过去时",
    "pointOptions": [
      "一般过去时",
      "一般现在时",
      "过去分词（被动 / 完成）",
      "过去进行时"
    ],
    "pointHint": "yesterday 把动作定在过去；lend 的过去式不规则——怎么拼？",
    "icptWhy": "yesterday 定了时间在过去、后半句还交代了结局，空格是主句的谓语。想想：lend 的过去式怎么拼？",
    "answer": "lent",
    "wrong": {
      "lended": {
        "type": "拼写错",
        "rule": "lend 的过去式不规则：lent"
      },
      "lends": {
        "type": "形式错",
        "rule": "yesterday 表过去，不用一般现在时"
      },
      "lending": {
        "type": "形式错",
        "rule": "这里缺谓语动词，不能用 -ing 形式"
      }
    },
    "clues": [
      "yesterday → 一般过去时",
      "lend → lent（不规则）"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "I",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": "my dictionary to Jack yesterday, but he forgot to return it.",
        "c": "obj"
      }
    ],
    "hard": true,
    "diagram": {
      "subj": "I",
      "blank": "lent",
      "blankLabel": "谓语位置（不规则过去式）",
      "why": "yesterday 表明动作发生在过去，主句缺谓语；lend 的过去式不规则，要换成整词 lent。"
    },
    "difficulty": "中考",
    "variantGroup": 211,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b2-n1",
    "pre": "Listen! Someone ",
    "post": " in the next room.",
    "given": "sing",
    "pos": "动词",
    "point": "现在进行时",
    "pointOptions": [
      "现在进行时",
      "一般现在时",
      "过去进行时",
      "一般过去时"
    ],
    "pointHint": "Listen! 提示动作此刻正在进行：is + singing。",
    "icptWhy": "句首的 Listen! 是此刻正听着的信号，空格是这句话的谓语。想想：正在发生的动作，谓语位置的词用什么形式？",
    "answer": "is singing",
    "wrong": {
      "sings": {
        "type": "形式错",
        "rule": "Listen! 类提示动作正在进行，用现在进行时"
      },
      "sang": {
        "type": "形式错",
        "rule": "动作此刻正在进行，不用过去式"
      },
      "sing": {
        "type": "形式错",
        "rule": "缺了 be，表达不了进行"
      }
    },
    "clues": [
      "Listen! → 现在进行时",
      "sing → is singing"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "Listen! Someone",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": "in the next room.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 212,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b2-n2",
    "pre": "Be quiet! The baby ",
    "post": " in the bedroom.",
    "given": "sleep",
    "pos": "动词",
    "point": "现在进行时",
    "pointOptions": [
      "现在进行时",
      "一般现在时",
      "过去进行时",
      "一般过去时"
    ],
    "pointHint": "Be quiet! 说明孩子此刻正睡着——is + sleeping。",
    "icptWhy": "Be quiet! 是此刻别吵的信号，空格是谓语、动作正在发生。想想：进行时的两块积木是什么？sleep 要不要双写？",
    "answer": "is sleeping",
    "wrong": {
      "sleeps": {
        "type": "形式错",
        "rule": "Be quiet! 提示动作正在进行"
      },
      "slept": {
        "type": "形式错",
        "rule": "此刻正发生，不用过去式"
      },
      "is sleep": {
        "type": "形式错",
        "rule": "进行时 be 之后要用 -ing 形式"
      }
    },
    "clues": [
      "Be quiet! → 现在进行时",
      "sleep → is sleeping"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "Be quiet! The baby",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": "in the bedroom.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 212,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b2-n3",
    "pre": "It's six o'clock in the evening. The Greens ",
    "post": " dinner in the kitchen.",
    "given": "have",
    "pos": "动词",
    "point": "现在进行时",
    "pointOptions": [
      "现在进行时",
      "一般现在时",
      "过去进行时",
      "一般过去时"
    ],
    "pointHint": "钟点 + 此刻的场景 → 现在进行时；the Greens 指一家人，用 are。",
    "icptWhy": "六点钟加具体场景——说的一家人此刻正在做的事，主语 the Greens 是一家人。想想：be 该用 is 还是 are？have 的 -ing 怎么拼？",
    "answer": "are having",
    "wrong": {
      "is having": {
        "type": "形式错",
        "rule": "the Greens 是复数，be 用 are"
      },
      "are have": {
        "type": "形式错",
        "rule": "进行时 be 之后要用 -ing"
      },
      "has": {
        "type": "形式错",
        "rule": "时态是进行，不是三单现在时"
      }
    },
    "clues": [
      "It's six o'clock + 场景 → 现在进行时",
      "the Greens 复数 → are having"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "It's six o'clock in the evening. The Greens",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": "dinner in the kitchen.",
        "c": "obj"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 212,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b2-fut1",
    "pre": "There ",
    "post": " a football match in our school tomorrow afternoon.",
    "given": "be",
    "pos": "动词",
    "point": "一般将来时",
    "pointOptions": [
      "一般将来时",
      "一般现在时",
      "现在进行时",
      "情态动词后接原形"
    ],
    "pointHint": "tomorrow afternoon 表将来——There be 句型搬进将来时：要加上哪个助动词？be 怎么放？",
    "icptWhy": "tomorrow afternoon 把事情放到了明天，There 句型里的 be 还站在谓语位置。想想：将来的有该怎么表达？",
    "answer": "will be",
    "wrong": {
      "is": {
        "type": "形式错",
        "rule": "tomorrow 表将来，要用将来时"
      },
      "was": {
        "type": "形式错",
        "rule": "明天的事不用过去式"
      },
      "will": {
        "type": "形式错",
        "rule": "光有 will 缺了 be，There 句型里 be 不能丢"
      }
    },
    "clues": [
      "tomorrow afternoon → 一般将来时",
      "There be 的将来式 → will be"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          4
        ]
      }
    ],
    "parts": [
      {
        "t": "There",
        "c": "adv",
        "label": "引导词"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": "a football match in our school tomorrow afternoon.",
        "c": "subj",
        "label": "真正主语"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 213,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b2-fut2",
    "pre": "Look at those dark clouds. It ",
    "post": " soon.",
    "given": "rain",
    "pos": "动词",
    "point": "一般将来时",
    "pointOptions": [
      "一般将来时",
      "一般现在时",
      "现在进行时",
      "情态动词后接原形"
    ],
    "pointHint": "乌云密布是眼看要发生的事：is going to + 动词原形。",
    "icptWhy": "乌云在天上摆着——眼看就要下雨，不是计划表上的事，是马上要发生的。想想：表示眼看要发生，将来时用哪副积木？",
    "answer": "is going to rain",
    "wrong": {
      "rains": {
        "type": "形式错",
        "rule": "眼看要发生的事要用将来时"
      },
      "rained": {
        "type": "形式错",
        "rule": "还没发生，不用过去式"
      },
      "rain": {
        "type": "形式错",
        "rule": "将来时需要 is going to 引出"
      }
    },
    "clues": [
      "dark clouds → is going to",
      "rain 原形照抄"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          4
        ]
      }
    ],
    "parts": [
      {
        "t": "Look at those dark clouds. It",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": "soon.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 213,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b2-fut3",
    "pre": "If you work harder, you ",
    "post": " the exam next time.",
    "given": "pass",
    "pos": "动词",
    "point": "一般将来时",
    "subPoints": [
      "一般现在时"
    ],
    "pointOptions": [
      "一般将来时",
      "一般现在时",
      "一般过去时",
      "情态动词后接原形"
    ],
    "pointHint": "主句的事发生在下次，用 will；if 从句虽说将来，却要用一般现在时 work——主将从现。",
    "icptWhy": "if 从句里的 work 没跟 will，主句的事却发生在下次，空格是主句的谓语。想想：主句将来的事用什么形式？从句又为什么用现在时？",
    "answer": "will pass",
    "wrong": {
      "pass": {
        "type": "形式错",
        "rule": "主句的事发生在将来，缺 will"
      },
      "passed": {
        "type": "形式错",
        "rule": "还没考，不用过去式"
      },
      "will passes": {
        "type": "形式错",
        "rule": "will 之后接动词原形"
      }
    },
    "clues": [
      "主句 next time → will pass",
      "if 从句用一般现在时（主将从现）"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          4,
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "If you work harder,",
        "c": "adv",
        "label": "条件从句"
      },
      {
        "t": "you",
        "c": "subj",
        "label": "主句主语"
      },
      {
        "blank": true,
        "label": "主句谓语位置"
      },
      {
        "t": "the exam next time.",
        "c": "obj"
      }
    ],
    "hard": true,
    "diagram": {
      "subj": "you",
      "blank": "will pass",
      "blankLabel": "主句谓语位置（主将从现）",
      "why": "if 引导的条件从句用一般现在时表将来，主句的事发生在下次，要用 will + 原形：will pass。"
    },
    "difficulty": "中考",
    "variantGroup": 214,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b2-pa1",
    "pre": "I ",
    "post": " dinner in the kitchen when the phone rang.",
    "given": "cook",
    "pos": "动词",
    "point": "过去进行时",
    "pointOptions": [
      "过去进行时",
      "一般过去时",
      "现在进行时",
      "过去分词（被动 / 完成）"
    ],
    "pointHint": "was + doing 表示当时正在做；when the phone rang 是那一刻的打断点。",
    "icptWhy": "when the phone rang 把镜头对准那一刻——做饭在那会儿正进行着。想想：过去某刻正在进行的动作，用什么形式？",
    "answer": "was cooking",
    "wrong": {
      "cooked": {
        "type": "形式错",
        "rule": "过去进行时强调当时正在进行，不是单纯过去"
      },
      "am cooking": {
        "type": "形式错",
        "rule": "事情发生在过去，be 用 was"
      },
      "was cook": {
        "type": "形式错",
        "rule": "be 之后要用 -ing 形式"
      }
    },
    "clues": [
      "when + 过去动作 → 过去进行时",
      "cook → was cooking"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          5
        ]
      }
    ],
    "parts": [
      {
        "t": "I",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": "dinner in the kitchen",
        "c": "obj"
      },
      {
        "t": "when the phone rang.",
        "c": "adv",
        "label": "时间从句"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 215,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b2-pp1",
    "pre": "Paper ",
    "post": " from trees, so we should use both sides of it.",
    "given": "make",
    "pos": "动词",
    "point": "过去分词（被动 / 完成）",
    "pointOptions": [
      "过去分词（被动 / 完成）",
      "一般过去时",
      "现在进行时",
      "一般现在时"
    ],
    "pointHint": "纸是被制造出来的：is + 过去分词 made 构成被动。",
    "icptWhy": "paper 自己不会动手做东西——它是被造出来的，空格在谓语位置。想想：被怎么样，谓语位置的词该站成什么形？",
    "answer": "is made",
    "wrong": {
      "makes": {
        "type": "形式错",
        "rule": "paper 不能自己制造，要用被动"
      },
      "made": {
        "type": "形式错",
        "rule": "缺了 be，被动的骨架不完整"
      },
      "is making": {
        "type": "形式错",
        "rule": "这里是客观事实的被动，不是正在进行的动作"
      }
    },
    "clues": [
      "paper 被 make → 被动 is made",
      "make → made（不规则分词）"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          6
        ]
      }
    ],
    "parts": [
      {
        "t": "Paper",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": "from trees, so we should use both sides of it.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 216,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b2-pp2",
    "pre": "English ",
    "post": " by more and more people around the world now.",
    "given": "speak",
    "pos": "动词",
    "point": "过去分词（被动 / 完成）",
    "subPoints": [
      "一般现在时"
    ],
    "pointOptions": [
      "过去分词（被动 / 完成）",
      "一般现在时",
      "一般过去时",
      "现在进行时"
    ],
    "pointHint": "英语是被说的，now 定了一般现在时：is + spoken。",
    "icptWhy": "English 自己不会说话——它被人说，now 又把时态定在现在。想想：被动加一般现在，谓语该怎么拼？",
    "answer": "is spoken",
    "wrong": {
      "speaks": {
        "type": "形式错",
        "rule": "English 是被说的，要用被动"
      },
      "spoke": {
        "type": "形式错",
        "rule": "缺了 be；spoke 是过去式不是分词"
      },
      "is spoke": {
        "type": "形式错",
        "rule": "被动 be 之后要用过去分词 spoken"
      }
    },
    "clues": [
      "now → 一般现在时",
      "被动 → is + spoken（不规则分词）"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          6,
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "English",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": "by more and more people around the world now.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 217,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b2-pp3",
    "pre": "These photos ",
    "post": " by my father on the Great Wall last May.",
    "given": "take",
    "pos": "动词",
    "point": "过去分词（被动 / 完成）",
    "pointOptions": [
      "过去分词（被动 / 完成）",
      "一般过去时",
      "现在进行时",
      "一般现在时"
    ],
    "pointHint": "照片是被拍的；主语复数、时间是过去：were + taken。",
    "icptWhy": "照片自己不会拍照——它们被拍下；last May 定在过去、these photos 是复数。想想：被动的 be 该用哪个形式？take 的分词怎么拼？",
    "answer": "were taken",
    "wrong": {
      "were took": {
        "type": "形式错",
        "rule": "被动 be 之后要用过去分词 taken"
      },
      "was taken": {
        "type": "形式错",
        "rule": "photos 是复数，be 用 were"
      },
      "took": {
        "type": "形式错",
        "rule": "缺了 were，被动骨架不完整"
      }
    },
    "clues": [
      "these photos 复数 + last May → were taken",
      "take → taken（不规则分词）"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          6
        ]
      }
    ],
    "parts": [
      {
        "t": "These photos",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": "by my father on the Great Wall last May.",
        "c": "adv"
      }
    ],
    "hard": true,
    "diagram": {
      "subj": "These photos",
      "blank": "were taken",
      "blankLabel": "谓语位置（一般过去被动）",
      "why": "主语 photos 是被拍的对象，last May 定了过去、复数定 were；被动 be + 过去分词：were taken。"
    },
    "difficulty": "中考",
    "variantGroup": 216,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b2-mod1",
    "pre": "You must ",
    "post": " the library book on time, or you can't borrow another one.",
    "given": "return",
    "pos": "动词",
    "point": "情态动词后接原形",
    "pointOptions": [
      "情态动词后接原形",
      "三单（主谓一致）",
      "动名词作宾语",
      "不定式作宾语"
    ],
    "pointHint": "must 之后动词一律用原形。",
    "icptWhy": "must 已站在空格前面，它后面跟着的动词是这句话真正的谓语。想想：情态动词后面的动词要变尾巴吗？",
    "answer": "return",
    "wrong": {
      "returns": {
        "type": "形式错",
        "rule": "must 后接动词原形"
      },
      "returned": {
        "type": "形式错",
        "rule": "must 后接动词原形，不加 -ed"
      },
      "returning": {
        "type": "形式错",
        "rule": "must 后接动词原形，不用 -ing"
      }
    },
    "clues": [
      "must + 原形",
      "return 照抄"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          0
        ]
      }
    ],
    "parts": [
      {
        "t": "You must",
        "c": "pred",
        "label": "情态动词"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": "the library book on time, or you can't borrow another one.",
        "c": "obj"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 218,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b2-pro1",
    "pre": "My uncle often takes ",
    "post": " to the park on Sundays.",
    "given": "we",
    "pos": "代词",
    "point": "主格 / 宾格",
    "pointOptions": [
      "主格 / 宾格",
      "形容词性物主",
      "名词性物主",
      "反身代词"
    ],
    "pointHint": "takes 是动词、后面的人是动作的对象——动词后面的人称代词该用哪一格？we 要变成什么形？",
    "icptWhy": "空格站在动词 takes 后面、是被带去公园的对象。想想：动词后面的人称代词用主格还是宾格？",
    "answer": "us",
    "wrong": {
      "we": {
        "type": "形式错",
        "rule": "动词后面要用宾格 us"
      },
      "our": {
        "type": "形式错",
        "rule": "our 是我们的，后面还得接名词"
      },
      "ours": {
        "type": "形式错",
        "rule": "ours 是名词性物主代词，此处是动作对象"
      }
    },
    "clues": [
      "动词 takes 后 → 宾格",
      "we → us"
    ],
    "cheatRefs": [
      {
        "g": "代词",
        "rows": [
          0,
          1
        ]
      }
    ],
    "parts": [
      {
        "t": "My uncle",
        "c": "subj",
        "label": "主语"
      },
      {
        "t": "often takes",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "宾语位置"
      },
      {
        "t": "to the park on Sundays.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 219,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "代词"
  },
  {
    "id": "b2-pw1",
    "pre": "Lily lost ",
    "post": " pen yesterday and looked for it everywhere.",
    "given": "she",
    "pos": "代词",
    "point": "形容词性物主",
    "pointOptions": [
      "形容词性物主",
      "名词性物主",
      "主格 / 宾格",
      "反身代词"
    ],
    "pointHint": "后面跟着名词 pen——\"她的\"后面带了名词，该用哪一类物主代词？she 要变成什么形？",
    "icptWhy": "空格后面紧跟着名词 pen——它说明 pen 归谁。想想：名词前面的物主代词用哪一种？",
    "answer": "her",
    "wrong": {
      "she": {
        "type": "形式错",
        "rule": "主格 she 不能直接修饰名词"
      },
      "hers": {
        "type": "形式错",
        "rule": "hers 后面不接名词，这里后面有 pen"
      },
      "herself": {
        "type": "形式错",
        "rule": "herself 是反身代词，此处是她的笔"
      }
    },
    "clues": [
      "名词 pen 前 → 形容词性物主",
      "she → her"
    ],
    "cheatRefs": [
      {
        "g": "代词",
        "rows": [
          2
        ]
      }
    ],
    "parts": [
      {
        "t": "Lily",
        "c": "subj",
        "label": "主语"
      },
      {
        "t": "lost",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "定语位置"
      },
      {
        "t": "pen yesterday and looked for it everywhere.",
        "c": "obj"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 220,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "代词"
  },
  {
    "id": "b2-nw1",
    "pre": "—Whose kites are these in the sky?—They are ",
    "post": ". They flew them here this morning.",
    "given": "they",
    "pos": "代词",
    "point": "名词性物主",
    "pointOptions": [
      "名词性物主",
      "形容词性物主",
      "主格 / 宾格",
      "反身代词"
    ],
    "pointHint": "后面没有名词——\"他们的风筝\"这个\"他们的\"该用哪一类物主代词？they 要变成什么形？",
    "icptWhy": "空格站在 are 后面收尾、后面不再跟名词。想想：后面没名词时，他们的该用哪种物主代词？",
    "answer": "theirs",
    "wrong": {
      "their": {
        "type": "形式错",
        "rule": "their 后面必须跟名词，此处后面没有名词"
      },
      "them": {
        "type": "形式错",
        "rule": "them 是宾格，此处说的是属于谁"
      },
      "themselves": {
        "type": "形式错",
        "rule": "themselves 是反身代词，此处是物主"
      }
    },
    "clues": [
      "后面无名词 → 名词性物主",
      "they → theirs"
    ],
    "cheatRefs": [
      {
        "g": "代词",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "—Whose kites are these in the sky?—They are",
        "c": "pred",
        "label": "主系表"
      },
      {
        "blank": true,
        "label": "表语位置"
      },
      {
        "t": ". They flew them here this morning.",
        "c": "pred"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 221,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "代词"
  },
  {
    "id": "b2-rf1",
    "pre": "My sister is old enough to look after ",
    "post": ".",
    "given": "she",
    "pos": "代词",
    "point": "反身代词",
    "pointOptions": [
      "反身代词",
      "主格 / 宾格",
      "形容词性物主",
      "名词性物主"
    ],
    "pointHint": "主语和宾语是同一个人——这时该用哪一类代词？she 要变成什么形？",
    "icptWhy": "照顾的人是 my sister，被照顾的还是她自己——主语和空格指的是同一个人。想想：这时候宾语用什么代词？",
    "answer": "herself",
    "wrong": {
      "her": {
        "type": "形式错",
        "rule": "主语宾语同指一人，要用反身代词 herself"
      },
      "hers": {
        "type": "形式错",
        "rule": "hers 是物主代词，此处是照顾她本人"
      },
      "she": {
        "type": "形式错",
        "rule": "动词后不用主格"
      }
    },
    "clues": [
      "主语宾语同指一人 → 反身代词",
      "she → herself"
    ],
    "cheatRefs": [
      {
        "g": "代词",
        "rows": [
          4
        ]
      }
    ],
    "parts": [
      {
        "t": "My sister",
        "c": "subj",
        "label": "主语"
      },
      {
        "t": "is old enough to look after",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "宾语位置"
      },
      {
        "t": ".",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 222,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "代词"
  },
  {
    "id": "b2-num1",
    "pre": "Next month we'll hold a party for my mother's ",
    "post": " birthday.",
    "given": "forty",
    "pos": "数词",
    "point": "基数词变序数词",
    "pointOptions": [
      "基数词变序数词",
      "the + 序数词表\"第几\"",
      "单复数（规则）",
      "一般过去时"
    ],
    "pointHint": "第几十个生日用序数词；forty 变 y 为 i 加 -eth。",
    "icptWhy": "空格后面是 birthday——过生日过的是第几个。想想：forty 的序数词怎么拼？",
    "answer": "fortieth",
    "wrong": {
      "forty": {
        "type": "形式错",
        "rule": "表第几十个要用序数词"
      },
      "fourtieth": {
        "type": "拼写错",
        "rule": "forty 的序数词是 fortieth，不是 fourtieth"
      },
      "fortyth": {
        "type": "拼写错",
        "rule": "变 y 为 i 加 -eth：fortieth"
      }
    },
    "clues": [
      "第几个生日 → 序数词",
      "forty → fortieth"
    ],
    "cheatRefs": [
      {
        "g": "数词",
        "rows": [
          0,
          2
        ]
      }
    ],
    "parts": [
      {
        "t": "Next month we'll hold a party for",
        "c": "pred",
        "label": "谓语"
      },
      {
        "t": "my mother's",
        "c": "attrib",
        "label": "定语"
      },
      {
        "blank": true,
        "label": "定语位置"
      },
      {
        "t": "birthday.",
        "c": "obj",
        "label": "宾语中心词"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 223,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "数词"
  },
  {
    "id": "b2-nx1",
    "pre": "September is the ",
    "post": " month of the year, and Teachers' Day is in it.",
    "given": "nine",
    "pos": "数词",
    "point": "the + 序数词表\"第几\"",
    "pointOptions": [
      "the + 序数词表\"第几\"",
      "基数词变序数词",
      "比较级",
      "所有格 · 's/of"
    ],
    "pointHint": "the + 序数词表\"第九个\"——nine 的序数词是不规则变化（去 e 加 th），怎么拼？",
    "icptWhy": "the 已站在空格前、后面跟着单数 month——一年十二个月里排第几。想想：nine 的序数词怎么拼？",
    "answer": "ninth",
    "wrong": {
      "nine": {
        "type": "形式错",
        "rule": "the 后表第几要用序数词"
      },
      "nineth": {
        "type": "拼写错",
        "rule": "nine 去e加th：ninth"
      },
      "nineteen": {
        "type": "形式错",
        "rule": "nineteen 是十九，不是第九"
      }
    },
    "clues": [
      "the + 第几 → 序数词",
      "nine → ninth"
    ],
    "cheatRefs": [
      {
        "g": "数词",
        "rows": [
          0,
          2
        ]
      }
    ],
    "parts": [
      {
        "t": "September is the",
        "c": "pred",
        "label": "主系表"
      },
      {
        "blank": true,
        "label": "定语位置"
      },
      {
        "t": "month of the year, and Teachers' Day is in it.",
        "c": "obj",
        "label": "表语中心词"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 224,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "数词"
  },
  {
    "id": "b2-neg1",
    "pre": "Mr. Green looked ",
    "post": " because his wallet was lost on the bus.",
    "given": "happy",
    "pos": "形容词",
    "point": "un- / in- / dis-",
    "subPoints": [
      "系动词后接形容词"
    ],
    "pointOptions": [
      "un- / in- / dis-",
      "派生（名词↔动词↔形容词）",
      "系动词后接形容词",
      "形容词变副词"
    ],
    "pointHint": "丢了钱包当然高兴不起来：happy 前加否定前缀 un-。",
    "icptWhy": "looked 后面是表语位置、说明格林先生的神情，后文交代了原因。想想：高兴不起来，happy 前面该添什么？",
    "answer": "unhappy",
    "wrong": {
      "happy": {
        "type": "形式错",
        "rule": "与钱包丢了、神情低落的语境相反，要加否定前缀"
      },
      "happily": {
        "type": "形式错",
        "rule": "look 在这里是系动词，后面接形容词"
      },
      "inhappy": {
        "type": "拼写错",
        "rule": "happy 的否定前缀是 un-：unhappy"
      }
    },
    "clues": [
      "语境反义 → 否定前缀",
      "happy → unhappy"
    ],
    "cheatRefs": [
      {
        "g": "否定前缀",
        "rows": [
          0
        ]
      }
    ],
    "parts": [
      {
        "t": "Mr. Green",
        "c": "subj",
        "label": "主语"
      },
      {
        "t": "looked",
        "c": "pred",
        "label": "系动词"
      },
      {
        "blank": true,
        "label": "表语位置"
      },
      {
        "t": "because his wallet was lost on the bus.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 225,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b2-g1",
    "pre": "My father enjoys ",
    "post": " football matches on TV at weekends.",
    "given": "watch",
    "pos": "动词",
    "point": "动名词作宾语",
    "pointOptions": [
      "动名词作宾语",
      "介词后 doing",
      "不定式作宾语",
      "表目的 to do"
    ],
    "pointHint": "enjoy 之后接什么形式？watch 要怎么变？",
    "icptWhy": "enjoy 已站在空格前面，后面跟着的词是它享受的对象。想想：enjoy 后面的动词要以什么形式出现？",
    "answer": "watching",
    "wrong": {
      "watch": {
        "type": "形式错",
        "rule": "enjoy 后接 doing"
      },
      "to watch": {
        "type": "形式错",
        "rule": "enjoy 不接 to do，接 doing"
      },
      "watched": {
        "type": "形式错",
        "rule": "enjoy 后接 doing"
      }
    },
    "clues": [
      "enjoy + doing",
      "watch → watching"
    ],
    "cheatRefs": [
      {
        "g": "非谓语",
        "rows": [
          0
        ]
      }
    ],
    "parts": [
      {
        "t": "My father",
        "c": "subj",
        "label": "主语"
      },
      {
        "t": "enjoys",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "宾语位置"
      },
      {
        "t": "football matches on TV at weekends.",
        "c": "obj",
        "label": "动名词的宾语"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 226,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b2-pur1",
    "pre": "He got up early this morning ",
    "post": " the first bus to school.",
    "given": "catch",
    "pos": "动词",
    "point": "表目的 to do",
    "pointOptions": [
      "表目的 to do",
      "不定式作宾语",
      "动名词作宾语",
      "介词后 doing"
    ],
    "pointHint": "早起是为了赶车：表目的用 to do。",
    "icptWhy": "早起和赶车是两件事——前面一件是手段、后面一件是目的。想想：说明为了做什么，动词前该加什么？",
    "answer": "to catch",
    "wrong": {
      "catch": {
        "type": "形式错",
        "rule": "表目的要用 to catch"
      },
      "catching": {
        "type": "形式错",
        "rule": "表目的不用 doing，用 to do"
      },
      "to catching": {
        "type": "形式错",
        "rule": "to 之后接动词原形"
      }
    },
    "clues": [
      "表目的 → to do",
      "catch 照抄"
    ],
    "cheatRefs": [
      {
        "g": "非谓语",
        "rows": [
          1
        ]
      }
    ],
    "parts": [
      {
        "t": "He",
        "c": "subj",
        "label": "主语"
      },
      {
        "t": "got up early this morning",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "目的状语位置"
      },
      {
        "t": "the first bus to school.",
        "c": "obj"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 227,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b2-i1",
    "pre": "Thank you for ",
    "post": " me with my English all these years.",
    "given": "help",
    "pos": "动词",
    "point": "介词后 doing",
    "pointOptions": [
      "介词后 doing",
      "动名词作宾语",
      "不定式作宾语",
      "表目的 to do"
    ],
    "pointHint": "介词 for 之后的动词要用什么形式？help 要怎么变？",
    "icptWhy": "for 是介词、后面跟着的动作是感谢的对象。想想：介词后面的动词要以什么形式出现？",
    "answer": "helping",
    "wrong": {
      "help": {
        "type": "形式错",
        "rule": "介词后接 doing"
      },
      "to help": {
        "type": "形式错",
        "rule": "介词后不接 to do，接 doing"
      },
      "helped": {
        "type": "形式错",
        "rule": "介词后接 doing"
      }
    },
    "clues": [
      "介词 for + doing",
      "help → helping"
    ],
    "cheatRefs": [
      {
        "g": "非谓语",
        "rows": [
          2
        ]
      }
    ],
    "parts": [
      {
        "t": "Thank you for",
        "c": "pred",
        "label": "介词短语"
      },
      {
        "blank": true,
        "label": "介词宾语位置"
      },
      {
        "t": "me with my English all these years.",
        "c": "obj",
        "label": "动名词的宾语"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 228,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b2-inf1",
    "pre": "My parents hope ",
    "post": " to the countryside this summer holiday.",
    "given": "travel",
    "pos": "动词",
    "point": "不定式作宾语",
    "pointOptions": [
      "不定式作宾语",
      "表目的 to do",
      "动名词作宾语",
      "介词后 doing"
    ],
    "pointHint": "hope 之后接 to do——travel 怎么放？",
    "icptWhy": "hope 已站在空格前面——盼望的就是后面这件事。想想：hope 后面安排的这个动作，该以什么形式出现？",
    "answer": "to travel",
    "wrong": {
      "travel": {
        "type": "形式错",
        "rule": "hope 后接 to do"
      },
      "traveling": {
        "type": "形式错",
        "rule": "hope 后接 to do，不接 doing"
      },
      "travelled": {
        "type": "形式错",
        "rule": "hope 后接 to do；过去式也不行"
      }
    },
    "clues": [
      "hope + to do",
      "travel 照抄"
    ],
    "cheatRefs": [
      {
        "g": "非谓语",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "My parents",
        "c": "subj",
        "label": "主语"
      },
      {
        "t": "hope",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "宾语位置"
      },
      {
        "t": "to the countryside this summer holiday.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 229,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b2-der1",
    "pre": "The monkeys in the zoo are so ",
    "post": " that everyone laughs.",
    "given": "fun",
    "pos": "形容词",
    "point": "派生（名词↔动词↔形容词）",
    "pointOptions": [
      "派生（名词↔动词↔形容词）",
      "形容词变副词",
      "系动词后接形容词",
      "un- / in- / dis-"
    ],
    "pointHint": "so 后面接形容词描述猴子的样子——fun 走哪条派生路？要双写哪个字母？",
    "icptWhy": "so 圈住了空格、后面还接了 that 从句说结果——它在表语位置描述猴子。想想：fun 作有趣的讲时该变成什么形？",
    "answer": "funny",
    "wrong": {
      "fun": {
        "type": "形式错",
        "rule": "描述性形容词是 funny，不是 fun"
      },
      "funness": {
        "type": "形式错",
        "rule": "有趣的用 funny，-ness 构不成这个词"
      },
      "funnier": {
        "type": "形式错",
        "rule": "句中没有比较，不用比较级"
      }
    },
    "clues": [
      "so + 形容词",
      "fun → funny（双写 n 加 y）"
    ],
    "cheatRefs": [
      {
        "g": "词性转换",
        "rows": [
          0
        ]
      }
    ],
    "parts": [
      {
        "t": "The monkeys in the zoo",
        "c": "subj",
        "label": "主语"
      },
      {
        "t": "are so",
        "c": "pred",
        "label": "主系表"
      },
      {
        "blank": true,
        "label": "表语位置"
      },
      {
        "t": "that everyone laughs.",
        "c": "adv",
        "label": "结果状语从句"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 230,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "名词"
  },
  {
    "id": "b3-cmp1",
    "pre": "My room is much ",
    "post": " than yours. Let me tidy it up.",
    "given": "clean",
    "pos": "形容词",
    "point": "比较级",
    "pointOptions": [
      "比较级",
      "最高级",
      "系动词后接形容词",
      "形容词变副词"
    ],
    "pointHint": "much 加强比较级；clean 加 -er。",
    "icptWhy": "than 把我的房间和你的房间放两边比，much 又加强了程度，空格在表语位置。想想：much 后面跟的形容词该是什么形？",
    "answer": "cleaner",
    "wrong": {
      "clean": {
        "type": "形式错",
        "rule": "than 表比较，要用比较级 cleaner"
      },
      "more clean": {
        "type": "形式错",
        "rule": "clean 单音节，比较级加 -er，不加 more"
      },
      "cleanest": {
        "type": "形式错",
        "rule": "两者比较用比较级，不用最高级"
      }
    },
    "clues": [
      "much + than → 比较级",
      "clean → cleaner"
    ],
    "cheatRefs": [
      {
        "g": "形容词",
        "rows": [
          2,
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "My room is much",
        "c": "pred",
        "label": "主系表"
      },
      {
        "blank": true,
        "label": "表语位置"
      },
      {
        "t": "than yours. Let me tidy it up.",
        "c": "adv",
        "label": "比较对象"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 301,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b3-cmp3",
    "pre": "It takes much ",
    "post": " to get there on foot than by bus.",
    "given": "long",
    "pos": "形容词",
    "point": "比较级",
    "pointOptions": [
      "比较级",
      "最高级",
      "系动词后接形容词",
      "形容词变副词"
    ],
    "pointHint": "than 前后两种交通方式在比，long 加 -er。",
    "icptWhy": "than 把走路和坐车放两边比——比的是花的时间，空格在被比较的位置。想想：两者相比，表示\"更……\"的，是什么词性的词？",
    "answer": "longer",
    "wrong": {
      "long": {
        "type": "形式错",
        "rule": "than 表比较，要用比较级 longer"
      },
      "longest": {
        "type": "形式错",
        "rule": "两种方式比较用比较级，不用最高级"
      },
      "more long": {
        "type": "形式错",
        "rule": "long 单音节，比较级加 -er"
      }
    },
    "clues": [
      "on foot than by bus → 比较级",
      "long → longer"
    ],
    "cheatRefs": [
      {
        "g": "形容词",
        "rows": [
          2
        ]
      }
    ],
    "parts": [
      {
        "t": "It takes much",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "宾语补足语位置"
      },
      {
        "t": "to get there on foot than by bus.",
        "c": "adv",
        "label": "比较对象"
      }
    ],
    "hard": true,
    "diagram": {
      "subj": "It",
      "blank": "longer",
      "blankLabel": "比较对象位置（比较级）",
      "why": "than 引出比较对象 on foot / by bus，much 加强程度；long 要变成比较级 longer。"
    },
    "difficulty": "中考",
    "variantGroup": 301,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b3-sup1",
    "pre": "Summer is the ",
    "post": " season of the year. I like swimming in the sea.",
    "given": "hot",
    "pos": "形容词",
    "point": "最高级",
    "pointOptions": [
      "最高级",
      "比较级",
      "系动词后接形容词",
      "形容词变副词"
    ],
    "pointHint": "the + 最高级：一年四季里比出最热的一季，hot 双写 t 加 -est。",
    "icptWhy": "the 已站在空格前、of the year 圈出四季——比出最热的一季。想想：hot 的最高级怎么拼？",
    "answer": "hottest",
    "wrong": {
      "hotter": {
        "type": "形式错",
        "rule": "一年四季里比较，用最高级 hottest"
      },
      "hot": {
        "type": "形式错",
        "rule": "有比较范围 of the year，要用最高级"
      },
      "most hot": {
        "type": "形式错",
        "rule": "hot 单音节，最高级加 -est"
      }
    },
    "clues": [
      "the + 比较范围 → 最高级",
      "hot → hottest（双写 t 加 -est）"
    ],
    "cheatRefs": [
      {
        "g": "形容词",
        "rows": [
          4
        ]
      }
    ],
    "parts": [
      {
        "t": "Summer is the",
        "c": "pred",
        "label": "主系表"
      },
      {
        "blank": true,
        "label": "表语位置"
      },
      {
        "t": "season of the year. I like swimming in the sea.",
        "c": "obj",
        "label": "表语中心词"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 302,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b3-fua1",
    "pre": "Please speak ",
    "post": " in the library. Others are reading.",
    "given": "quiet",
    "pos": "副词",
    "point": "形容词变副词",
    "subPoints": [
      "修饰实义动词"
    ],
    "pointOptions": [
      "形容词变副词",
      "修饰实义动词",
      "系动词后接形容词",
      "副词比较级 / 最高级"
    ],
    "pointHint": "修饰动词 speak——quiet 走哪条路变成副词？",
    "icptWhy": "空格说明说话这件事该说得怎么样——修饰的是动作。想想：修饰实义动词的词该是什么词性的词？",
    "answer": "quietly",
    "wrong": {
      "quiet": {
        "type": "形式错",
        "rule": "修饰动词 speak 要用副词 quietly"
      },
      "quite": {
        "type": "形式错",
        "rule": "quite 意为相当，安静的是 quiet：quietly"
      },
      "quieter": {
        "type": "形式错",
        "rule": "句中没有比较，不用比较级"
      }
    },
    "clues": [
      "修饰动词 speak → 副词",
      "quiet → quietly"
    ],
    "cheatRefs": [
      {
        "g": "副词",
        "rows": [
          0
        ]
      }
    ],
    "parts": [
      {
        "t": "Please speak",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "状语位置"
      },
      {
        "t": "in the library. Others are reading.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 303,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b3-fua2",
    "pre": "He did his homework ",
    "post": " , so he made few mistakes.",
    "given": "careful",
    "pos": "副词",
    "point": "形容词变副词",
    "subPoints": [
      "修饰实义动词"
    ],
    "pointOptions": [
      "形容词变副词",
      "修饰实义动词",
      "系动词后接形容词",
      "副词比较级 / 最高级"
    ],
    "pointHint": "修饰动词短语 did his homework——careful 变副词，怎么变？",
    "icptWhy": "空格说明做作业这件事做得怎么样——修饰的是动作 did。想想：修饰实义动词，该站什么词性的词？",
    "answer": "carefully",
    "wrong": {
      "careful": {
        "type": "形式错",
        "rule": "修饰动词要用副词 carefully"
      },
      "careless": {
        "type": "形式错",
        "rule": "与后文没出什么错矛盾"
      },
      "care": {
        "type": "形式错",
        "rule": "care 是名词或动词，不能修饰动作"
      }
    },
    "clues": [
      "修饰 did → 副词",
      "careful → carefully"
    ],
    "cheatRefs": [
      {
        "g": "副词",
        "rows": [
          0
        ]
      }
    ],
    "parts": [
      {
        "t": "He",
        "c": "subj",
        "label": "主语"
      },
      {
        "t": "did his homework",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "状语位置"
      },
      {
        "t": " , so he made few mistakes.",
        "c": "adv",
        "label": "结果"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 303,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b3-lv1",
    "pre": "These new sofas in the shop are very ",
    "post": ". I'd like to buy one for my parents.",
    "given": "comfortable",
    "pos": "形容词",
    "point": "系动词后接形容词",
    "pointOptions": [
      "系动词后接形容词",
      "形容词变副词",
      "修饰实义动词",
      "最高级"
    ],
    "pointHint": "be 后面的表语用形容词：comfortable 本身就是形容词，不再变形。",
    "icptWhy": "空格站在 are 后面的表语位置、说明沙发的样子。想想：be 后面的词该是形容词还是别的词性的词？",
    "answer": "comfortable",
    "wrong": {
      "comfortably": {
        "type": "形式错",
        "rule": "be 后面的表语要用形容词"
      },
      "comfort": {
        "type": "形式错",
        "rule": "舒服的用形容词 comfortable"
      },
      "best": {
        "type": "形式错",
        "rule": "句中没有比较范围，不用最高级"
      }
    },
    "clues": [
      "be + 形容词",
      "comfortable 照抄"
    ],
    "cheatRefs": [
      {
        "g": "形容词",
        "rows": [
          0
        ]
      }
    ],
    "parts": [
      {
        "t": "These new sofas in the shop are very",
        "c": "pred",
        "label": "主系表"
      },
      {
        "blank": true,
        "label": "表语位置"
      },
      {
        "t": ". I'd like to buy one for my parents.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 304,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b3-lv3",
    "pre": "The fish your mother cooked yesterday tasted ",
    "post": ". I ate a lot of it.",
    "given": "good",
    "pos": "形容词",
    "point": "系动词后接形容词",
    "pointOptions": [
      "系动词后接形容词",
      "修饰实义动词",
      "形容词变副词",
      "副词比较级 / 最高级"
    ],
    "pointHint": "taste 在这里是系动词，后面接形容词；good 本身就是形容词，不再变形。",
    "icptWhy": "空格站在 tasted 后面的表语位置、说明鱼的味道。想想：系动词后面的词该是形容词还是副词？given 的 good 要不要变形？",
    "answer": "good",
    "wrong": {
      "well": {
        "type": "形式错",
        "rule": "taste 是系动词，后面接形容词 good；well 是副词"
      },
      "goodly": {
        "type": "形式错",
        "rule": "没有这个词，此处就用 good"
      },
      "badly": {
        "type": "形式错",
        "rule": "与后文我吃了很多矛盾"
      }
    },
    "clues": [
      "taste 系动词 + 形容词",
      "good 照抄"
    ],
    "cheatRefs": [
      {
        "g": "形容词",
        "rows": [
          0
        ]
      }
    ],
    "parts": [
      {
        "t": "The fish your mother cooked yesterday tasted",
        "c": "pred",
        "label": "主系表"
      },
      {
        "blank": true,
        "label": "表语位置"
      },
      {
        "t": ". I ate a lot of it.",
        "c": "adv"
      }
    ],
    "hard": true,
    "diagram": {
      "subj": "The fish",
      "blank": "good",
      "blankLabel": "表语位置（系动词后接形容词）",
      "why": "taste 在这里是系动词，后面接说明味道的形容词；good 本身是形容词，不再变形，别误写成副词 well。"
    },
    "difficulty": "中考",
    "variantGroup": 304,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b3-adv1",
    "pre": "My grandmother is seventy, but she still dances ",
    "post": " at the party.",
    "given": "beautiful",
    "pos": "副词",
    "point": "修饰实义动词",
    "subPoints": [
      "形容词变副词"
    ],
    "pointOptions": [
      "修饰实义动词",
      "形容词变副词",
      "系动词后接形容词",
      "副词比较级 / 最高级"
    ],
    "pointHint": "修饰动词 dances——beautiful 要怎么变才能修饰动作？",
    "icptWhy": "空格说明跳舞跳得怎么样——修饰的是动作。想想：修饰实义动词，该是形容词还是别的词性的词？",
    "answer": "beautifully",
    "wrong": {
      "beautiful": {
        "type": "形式错",
        "rule": "修饰动词要用副词 beautifully"
      },
      "beauty": {
        "type": "形式错",
        "rule": "beauty 是名词，不能修饰动作"
      },
      "more beautifully": {
        "type": "形式错",
        "rule": "句中没有比较，不用比较级"
      }
    },
    "clues": [
      "修饰 dances → 副词",
      "beautiful → beautifully"
    ],
    "cheatRefs": [
      {
        "g": "副词",
        "rows": [
          0
        ]
      }
    ],
    "parts": [
      {
        "t": "My grandmother is seventy, but she still dances",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "状语位置"
      },
      {
        "t": "at the party.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 305,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b3-acp1",
    "pre": "—Who runs ",
    "post": " , Mike or Jim?—Mike. He is stronger than Jim.",
    "given": "fast",
    "pos": "副词",
    "point": "副词比较级 / 最高级",
    "pointOptions": [
      "副词比较级 / 最高级",
      "比较级",
      "最高级",
      "形容词变副词"
    ],
    "pointHint": "空格修饰动词 runs、又有 than——副词 fast 的比较级怎么搭？",
    "icptWhy": "空格修饰跑这个动作，than 把迈克和吉姆放两边比。想想：修饰动作的词作比较时该用什么形？",
    "answer": "faster",
    "wrong": {
      "fast": {
        "type": "形式错",
        "rule": "than 表比较，要用比较级 faster"
      },
      "fastest": {
        "type": "形式错",
        "rule": "两者比较用比较级，不用最高级"
      },
      "more fast": {
        "type": "形式错",
        "rule": "fast 单音节，比较级加 -er"
      }
    },
    "clues": [
      "修饰 runs + than → 副词比较级",
      "fast → faster"
    ],
    "cheatRefs": [
      {
        "g": "副词",
        "rows": [
          2
        ]
      }
    ],
    "parts": [
      {
        "t": "—Who runs",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "状语位置"
      },
      {
        "t": " , Mike or Jim?—Mike. He is stronger than Jim.",
        "c": "adv",
        "label": "比较对象"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 306,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b3-plu1",
    "pre": "There are sixty ",
    "post": " in an hour.",
    "given": "minute",
    "pos": "名词",
    "point": "单复数（规则）",
    "pointOptions": [
      "单复数（规则）",
      "单复数（不规则）",
      "所有格 · 's/of",
      "派生（名词↔动词↔形容词）"
    ],
    "pointHint": "数词 sixty > 1，后接复数名词：minute 加 -s。",
    "icptWhy": "sixty 说的是数量不止一个，空格站在主语中心词位置。想想：数词大于 1 时名词用什么数？",
    "answer": "minutes",
    "wrong": {
      "minute": {
        "type": "形式错",
        "rule": "sixty 后接复数名词"
      },
      "minute's": {
        "type": "拼写错",
        "rule": "'s 是所有格，表复数只加 -s"
      },
      "minutes'": {
        "type": "拼写错",
        "rule": "复数名词不需要撇号"
      }
    },
    "clues": [
      "sixty → 复数名词",
      "minute → minutes"
    ],
    "cheatRefs": [
      {
        "g": "名词",
        "rows": [
          4
        ]
      }
    ],
    "parts": [
      {
        "t": "There are sixty",
        "c": "pred",
        "label": "There be 句型"
      },
      {
        "blank": true,
        "label": "主语中心词"
      },
      {
        "t": "in an hour.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 307,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "名词"
  },
  {
    "id": "b3-plu2",
    "pre": "—What are those in the sky?—They're ",
    "post": " flying south for the winter.",
    "given": "bird",
    "pos": "名词",
    "point": "单复数（规则）",
    "pointOptions": [
      "单复数（规则）",
      "单复数（不规则）",
      "所有格 · 's/of",
      "派生（名词↔动词↔形容词）"
    ],
    "pointHint": "Those 表复数，bird 只加 -s。",
    "icptWhy": "those 指着天上一群东西、谓语又是 are——数量不止一个。想想：bird 的复数怎么拼？",
    "answer": "birds",
    "wrong": {
      "bird": {
        "type": "形式错",
        "rule": "those 和 are 都说明主语是复数"
      },
      "bird's": {
        "type": "拼写错",
        "rule": "'s 是所有格，表复数只加 -s"
      },
      "birds'": {
        "type": "拼写错",
        "rule": "复数名词不需要撇号"
      }
    },
    "clues": [
      "those + are → 复数",
      "bird → birds"
    ],
    "cheatRefs": [
      {
        "g": "名词",
        "rows": [
          4
        ]
      }
    ],
    "parts": [
      {
        "t": "—What are those in the sky?—They're",
        "c": "pred",
        "label": "主系表"
      },
      {
        "blank": true,
        "label": "表语中心词"
      },
      {
        "t": " flying south for the winter.",
        "c": "adv",
        "label": "后置定语"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 307,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "名词"
  },
  {
    "id": "b3-irp1",
    "pre": "Those ",
    "post": " are working on the farm. They are growing rice.",
    "given": "man",
    "pos": "名词",
    "point": "单复数（不规则）",
    "pointOptions": [
      "单复数（不规则）",
      "单复数（规则）",
      "主格 / 宾格",
      "所有格 · 's/of"
    ],
    "pointHint": "man 的复数不走\"加 s\"那条路——后面谓语用了 are。怎么拼？",
    "icptWhy": "those 和谓语 are 都说明主语不止一个人。想想：man 的复数是加 s 吗？",
    "answer": "men",
    "wrong": {
      "mans": {
        "type": "拼写错",
        "rule": "man 的复数不规则：men"
      },
      "mens": {
        "type": "拼写错",
        "rule": "men 已是复数，不再加 s"
      },
      "man": {
        "type": "形式错",
        "rule": "those 和 are 说明主语是复数"
      }
    },
    "clues": [
      "those + are → 复数",
      "man → men（不规则）"
    ],
    "cheatRefs": [
      {
        "g": "名词",
        "rows": [
          7
        ]
      }
    ],
    "parts": [
      {
        "t": "Those",
        "c": "attrib",
        "label": "定语"
      },
      {
        "blank": true,
        "label": "主语中心词"
      },
      {
        "t": " are working on the farm. They are growing rice.",
        "c": "pred"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 308,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "名词"
  },
  {
    "id": "b3-irp2",
    "pre": "—What's wrong with you, madam?—My ",
    "post": " hurt. I want to see the dentist.",
    "given": "tooth",
    "pos": "名词",
    "point": "单复数（不规则）",
    "pointOptions": [
      "单复数（不规则）",
      "单复数（规则）",
      "所有格 · 's/of",
      "派生（名词↔动词↔形容词）"
    ],
    "pointHint": "tooth 的复数是不规则变化，谓语 hurt 用原形也说明主语是复数。怎么拼？",
    "icptWhy": "谓语 hurt 没加 s——它跟着的是一颗还是一排牙？想想：tooth 的复数怎么变？",
    "answer": "teeth",
    "wrong": {
      "tooths": {
        "type": "拼写错",
        "rule": "tooth 的复数不规则：teeth"
      },
      "tooth": {
        "type": "形式错",
        "rule": "谓语 hurt 说明主语是复数"
      },
      "teeths": {
        "type": "拼写错",
        "rule": "teeth 已是复数，不再加 s"
      }
    },
    "clues": [
      "谓语 hurt 原形 → 复数主语",
      "tooth → teeth（不规则）"
    ],
    "cheatRefs": [
      {
        "g": "名词",
        "rows": [
          7
        ]
      }
    ],
    "parts": [
      {
        "t": "—What's wrong with you, madam?—My",
        "c": "attrib",
        "label": "定语"
      },
      {
        "blank": true,
        "label": "主语中心词"
      },
      {
        "t": " hurt. I want to see the dentist.",
        "c": "pred"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 308,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "名词"
  },
  {
    "id": "b3-irp3",
    "pre": "—How many ",
    "post": " are there in your family, Lucy?—Four.",
    "given": "person",
    "pos": "名词",
    "point": "单复数（不规则）",
    "pointOptions": [
      "单复数（不规则）",
      "单复数（规则）",
      "主格 / 宾格",
      "所有格 · 's/of"
    ],
    "pointHint": "How many 后接复数；person 的复数是特殊形式——怎么拼？",
    "icptWhy": "How many 问的是数量、答句说了四位，空格站在主语中心词位置。想想：person 的复数是加 s 吗？",
    "answer": "people",
    "wrong": {
      "persons": {
        "type": "形式错",
        "rule": "谈论人的数量时，复数用 people"
      },
      "person": {
        "type": "形式错",
        "rule": "How many 后接复数"
      },
      "peoples": {
        "type": "形式错",
        "rule": "peoples 意为民族，不是人的复数"
      }
    },
    "clues": [
      "How many → 复数",
      "person → people（不规则）"
    ],
    "cheatRefs": [
      {
        "g": "名词",
        "rows": [
          3,
          7
        ]
      }
    ],
    "parts": [
      {
        "t": "—How many",
        "c": "pred",
        "label": "疑问词组"
      },
      {
        "blank": true,
        "label": "主语中心词"
      },
      {
        "t": "are there in your family, Lucy?—Four.",
        "c": "pred"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 308,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "名词"
  },
  {
    "id": "b3-pos1",
    "pre": "My ",
    "post": " school bag was lost on the bus yesterday. He is looking for it.",
    "given": "brother",
    "pos": "名词",
    "point": "所有格 · 's/of",
    "pointOptions": [
      "所有格 · 's/of",
      "单复数（规则）",
      "形容词性物主",
      "名词性物主"
    ],
    "pointHint": "表示某某的：单数名词加 's。",
    "icptWhy": "空格后面跟着名词 school bag——它说明书包属于谁，后文的 he 也提示是一个人。想想：表示\"某某的\"这个所属的意思，空格里的词该变成什么形？",
    "answer": "brother's",
    "wrong": {
      "brother": {
        "type": "形式错",
        "rule": "光秃秃的 brother 表示不出哥哥的"
      },
      "brothers": {
        "type": "形式错",
        "rule": "brothers 只是复数，说明不了属于谁"
      },
      "brothers'": {
        "type": "形式错",
        "rule": "' 表复数所有格，后文的 he 说明只有一个哥哥"
      }
    },
    "clues": [
      "名词 + school bag → 所有格",
      "brother → brother's"
    ],
    "cheatRefs": [
      {
        "g": "名词",
        "rows": [
          8
        ]
      }
    ],
    "parts": [
      {
        "t": "My",
        "c": "attrib",
        "label": "定语"
      },
      {
        "blank": true,
        "label": "定语位置"
      },
      {
        "t": "school bag was lost on the bus yesterday. He is looking for it.",
        "c": "pred"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 309,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "名词"
  },
  {
    "id": "b3-t1",
    "pre": "—What do you do on Sundays?—We ",
    "post": " ping-pong in the park.",
    "given": "play",
    "pos": "动词",
    "point": "一般现在时",
    "pointOptions": [
      "一般现在时",
      "三单（主谓一致）",
      "现在进行时",
      "一般过去时"
    ],
    "pointHint": "问的是平日的活动，用一般现在时；we 是复数，动词用原形。",
    "icptWhy": "What do you do 问的是平日习惯，主语 we 又是复数，空格站在谓语位置。想想：这时站在谓语位置的词要变形吗？",
    "answer": "play",
    "wrong": {
      "plays": {
        "type": "形式错",
        "rule": "we 是复数，动词不加 s"
      },
      "played": {
        "type": "形式错",
        "rule": "问的是平日的活动，不用过去式"
      },
      "playing": {
        "type": "形式错",
        "rule": "这里缺谓语动词，不能用 -ing 形式"
      }
    },
    "clues": [
      "on Sundays → 一般现在时",
      "we 复数 → play 原形"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "—What do you do on Sundays?—We",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": " ping-pong in the park.",
        "c": "obj"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 310,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b3-t2",
    "pre": "—Excuse me. Where ",
    "post": " the nearest hospital, please?—Go down this street and turn left.",
    "given": "be",
    "pos": "动词",
    "point": "一般现在时",
    "pointOptions": [
      "一般现在时",
      "三单（主谓一致）",
      "现在进行时",
      "一般过去时"
    ],
    "pointHint": "问现在的位置用一般现在时；主语 hospital 是单数——be 该用哪个形式？",
    "icptWhy": "问的是此刻的方位，主语 hospital 是单数，空格站在谓语位置。想想：be 该变成什么？",
    "answer": "is",
    "wrong": {
      "are": {
        "type": "形式错",
        "rule": "hospital 是单数，be 用 is"
      },
      "was": {
        "type": "形式错",
        "rule": "问的是现在的位置，不用过去式"
      },
      "be": {
        "type": "形式错",
        "rule": "be 要随主语变成具体形式"
      }
    },
    "clues": [
      "一般现在时",
      "hospital 单数 → is"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "—Excuse me. Where",
        "c": "pred",
        "label": "疑问词"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": " the nearest hospital, please?—Go down this street and turn left.",
        "c": "subj",
        "label": "主语"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 310,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b3-t3",
    "pre": "My classmates all ",
    "post": " me when I have trouble with my lessons.",
    "given": "help",
    "pos": "动词",
    "point": "一般现在时",
    "pointOptions": [
      "一般现在时",
      "三单（主谓一致）",
      "现在进行时",
      "一般过去时"
    ],
    "pointHint": "从句 when I have 是一般现在时，主句也是一般现在时；classmates 是复数，动词用原形。",
    "icptWhy": "when 从句用的是一般现在时、主语 classmates 是复数，空格是主句的谓语。想想：这时站在谓语位置的词要变形吗？",
    "answer": "help",
    "wrong": {
      "helps": {
        "type": "形式错",
        "rule": "classmates 是复数，动词不加 s"
      },
      "helped": {
        "type": "形式错",
        "rule": "when I have 定了一般现在时"
      },
      "helping": {
        "type": "形式错",
        "rule": "这里缺谓语动词，不能用 -ing 形式"
      }
    },
    "clues": [
      "一般现在时",
      "classmates 复数 → help 原形"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "My classmates",
        "c": "subj",
        "label": "主语"
      },
      {
        "t": "all",
        "c": "adv",
        "label": "范围状语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": " me when I have trouble with my lessons.",
        "c": "obj",
        "label": "宾语 + 时间从句"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 310,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b3-s1",
    "pre": "Ben ",
    "post": " the news on TV every evening.",
    "given": "watch",
    "pos": "动词",
    "point": "三单（主谓一致）",
    "subPoints": [
      "一般现在时"
    ],
    "pointOptions": [
      "三单（主谓一致）",
      "一般现在时",
      "一般过去时",
      "现在进行时"
    ],
    "pointHint": "主语 Ben 是第三人称单数，every evening 定了一般现在时，watch 加 -es。",
    "icptWhy": "主语是第三人称单数、every evening 说的是天天如此的习惯。想想：这时候谓语位置的词，尾巴该怎么变？watch 以什么音结尾？",
    "answer": "watches",
    "wrong": {
      "watch": {
        "type": "形式错",
        "rule": "主语三单，动词要加 -es"
      },
      "watchs": {
        "type": "拼写错",
        "rule": "watch 以 ch 结尾，加 -es：watches"
      },
      "watching": {
        "type": "形式错",
        "rule": "这里缺谓语动词，不能用 -ing 形式"
      }
    },
    "clues": [
      "主语三单 → 动词加 -es",
      "watch → watches"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          2
        ]
      }
    ],
    "parts": [
      {
        "t": "Ben",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": " the news on TV every evening.",
        "c": "obj"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 311,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b3-s2",
    "pre": "Everyone in my class ",
    "post": " English very much.",
    "given": "like",
    "pos": "动词",
    "point": "三单（主谓一致）",
    "subPoints": [
      "一般现在时"
    ],
    "pointOptions": [
      "三单（主谓一致）",
      "一般现在时",
      "一般过去时",
      "现在进行时"
    ],
    "pointHint": "everyone 这类不定代词作主语按第三人称单数对待，动词加 -s。",
    "icptWhy": "主语 everyone 说的是每一个人——它按第几人称对待？句子说的又是现在的一般喜好，谓语位置的词，尾巴该怎么变？",
    "answer": "likes",
    "wrong": {
      "like": {
        "type": "形式错",
        "rule": "everyone 作主语按三单对待，动词加 -s"
      },
      "liked": {
        "type": "形式错",
        "rule": "句子说现在的一般喜好，不用过去式"
      },
      "liking": {
        "type": "形式错",
        "rule": "这里缺谓语动词，不能用 -ing 形式"
      }
    },
    "clues": [
      "everyone → 第三人称单数",
      "like → likes"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          2
        ]
      }
    ],
    "parts": [
      {
        "t": "Everyone in my class",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": " English very much.",
        "c": "obj"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 311,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b3-p1",
    "pre": "My family ",
    "post": " at home and watched TV last night.",
    "given": "stay",
    "pos": "动词",
    "point": "一般过去时",
    "pointOptions": [
      "一般过去时",
      "一般现在时",
      "过去分词（被动 / 完成）",
      "过去进行时"
    ],
    "pointHint": "last night 是过去的时间，动词用过去式：stay 加 -ed。",
    "icptWhy": "last night 把待在家钉在过去，后半句 watched 也是过去式。想想：空格里的词该用什么形式？",
    "answer": "stayed",
    "wrong": {
      "stay": {
        "type": "形式错",
        "rule": "last night 表过去，动词加 -ed"
      },
      "stays": {
        "type": "形式错",
        "rule": "昨晚的事不用一般现在时"
      },
      "staying": {
        "type": "形式错",
        "rule": "这里缺谓语动词，不能用 -ing 形式"
      }
    },
    "clues": [
      "last night → 一般过去时",
      "stay → stayed"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "My family",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": " at home and watched TV last night.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 312,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b3-p2",
    "pre": "She ",
    "post": " her homework an hour ago and went out to play.",
    "given": "finish",
    "pos": "动词",
    "point": "一般过去时",
    "pointOptions": [
      "一般过去时",
      "一般现在时",
      "过去分词（被动 / 完成）",
      "过去进行时"
    ],
    "pointHint": "an hour ago 表过去；finish 加 -ed。",
    "icptWhy": "an hour ago 把写作业钉在过去、后半句 went out 也是过去的事。想想：空格里的词该用什么形式？",
    "answer": "finished",
    "wrong": {
      "finish": {
        "type": "形式错",
        "rule": "an hour ago 表过去，动词加 -ed"
      },
      "finishes": {
        "type": "形式错",
        "rule": "一小时前的事不用一般现在时"
      },
      "finishing": {
        "type": "形式错",
        "rule": "这里缺谓语动词，不能用 -ing 形式"
      }
    },
    "clues": [
      "an hour ago → 一般过去时",
      "finish → finished"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "She",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": " her homework an hour ago and went out to play.",
        "c": "obj"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 312,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b3-p3",
    "pre": "I ",
    "post": " a wonderful film on TV yesterday evening.",
    "given": "watch",
    "pos": "动词",
    "point": "一般过去时",
    "pointOptions": [
      "一般过去时",
      "一般现在时",
      "过去分词（被动 / 完成）",
      "现在进行时"
    ],
    "pointHint": "yesterday evening 表过去；watch 加 -ed。",
    "icptWhy": "yesterday evening 把看电影钉在过去，空格是这句话的谓语。想想：动作发生在过去，站在谓语位置的词该用什么形式？",
    "answer": "watched",
    "wrong": {
      "watch": {
        "type": "形式错",
        "rule": "yesterday evening 表过去，动词加 -ed"
      },
      "watchs": {
        "type": "拼写错",
        "rule": "既不是三单也不是过去式；过去式是 watched"
      },
      "watching": {
        "type": "形式错",
        "rule": "这里缺谓语动词，不能用 -ing 形式"
      }
    },
    "clues": [
      "yesterday evening → 一般过去时",
      "watch → watched"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "I",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": " a wonderful film on TV yesterday evening.",
        "c": "obj"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 312,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b3-p4",
    "pre": "Our school ",
    "post": " a sports meeting last Friday. Li Lei did very well in it.",
    "given": "hold",
    "pos": "动词",
    "point": "一般过去时",
    "pointOptions": [
      "一般过去时",
      "一般现在时",
      "过去分词（被动 / 完成）",
      "过去进行时"
    ],
    "pointHint": "last Friday 把动作定在过去；hold 的过去式不规则——怎么拼？",
    "icptWhy": "last Friday 定了时间在过去、后半句还交代了结果，空格是主句的谓语。想想：hold 的过去式怎么拼？",
    "answer": "held",
    "wrong": {
      "holded": {
        "type": "拼写错",
        "rule": "hold 的过去式不规则：held"
      },
      "holds": {
        "type": "形式错",
        "rule": "上周五的事不用一般现在时"
      },
      "holding": {
        "type": "形式错",
        "rule": "这里缺谓语动词，不能用 -ing 形式"
      }
    },
    "clues": [
      "last Friday → 一般过去时",
      "hold → held（不规则）"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "Our school",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": " a sports meeting last Friday. Li Lei did very well in it.",
        "c": "obj"
      }
    ],
    "hard": true,
    "diagram": {
      "subj": "Our school",
      "blank": "held",
      "blankLabel": "谓语位置（不规则过去式）",
      "why": "last Friday 表明动作发生在过去，主句缺谓语；hold 的过去式不规则，要换成整词 held。"
    },
    "difficulty": "中考",
    "variantGroup": 312,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b3-n1",
    "pre": "—What are you doing, Peter?—I ",
    "post": " an interesting book in my room.",
    "given": "read",
    "pos": "动词",
    "point": "现在进行时",
    "pointOptions": [
      "现在进行时",
      "一般现在时",
      "过去进行时",
      "一般过去时"
    ],
    "pointHint": "问句问的就是此刻在做的事——am + reading。",
    "icptWhy": "What are you doing 问的是此刻正在做的事，答句里空格还是谓语。想想：进行时的两块积木是什么？",
    "answer": "am reading",
    "wrong": {
      "reads": {
        "type": "形式错",
        "rule": "问句问的是此刻的动作，用现在进行时"
      },
      "read": {
        "type": "形式错",
        "rule": "缺了 am，表达不了进行"
      },
      "am read": {
        "type": "形式错",
        "rule": "进行时 be 之后要用 -ing 形式"
      }
    },
    "clues": [
      "What are you doing? → 现在进行时",
      "read → am reading"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "—What are you doing, Peter?—I",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": " an interesting book in my room.",
        "c": "obj"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 313,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b3-n2",
    "pre": "Look! The children ",
    "post": " happily on the ice.",
    "given": "skate",
    "pos": "动词",
    "point": "现在进行时",
    "pointOptions": [
      "现在进行时",
      "一般现在时",
      "过去进行时",
      "一般过去时"
    ],
    "pointHint": "Look! 提示动作此刻正在进行：are + skating。",
    "icptWhy": "句首的 Look! 是此刻正看着的信号，主语 children 又是复数，空格是谓语。想想：be 该用哪个？skate 的 -ing 怎么拼？",
    "answer": "are skating",
    "wrong": {
      "skate": {
        "type": "形式错",
        "rule": "缺了 are，表达不了进行"
      },
      "skates": {
        "type": "形式错",
        "rule": "Look! 提示动作正在进行，用现在进行时"
      },
      "are skate": {
        "type": "形式错",
        "rule": "进行时 be 之后要用 -ing 形式"
      }
    },
    "clues": [
      "Look! → 现在进行时",
      "skate → are skating"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "Look! The children",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": " happily on the ice.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 313,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b3-n3",
    "pre": "—Why are you ",
    "post": " , Tom?—I can't find my new pen.",
    "given": "cry",
    "pos": "动词",
    "point": "现在进行时",
    "pointOptions": [
      "现在进行时",
      "一般现在时",
      "过去进行时",
      "情态动词后接原形"
    ],
    "pointHint": "问的是此刻正发生的事——be + doing：be 该用哪个形式？cry 的 -ing 怎么拼？",
    "icptWhy": "are you 后面跟着的词正在描述此刻的样子——哭这件事正在进行。想想：进行时 be 之后，那个词该长什么样？",
    "answer": "crying",
    "wrong": {
      "cry": {
        "type": "形式错",
        "rule": "are 之后要用 -ing 形式"
      },
      "cries": {
        "type": "形式错",
        "rule": "are you 后接 -ing，不用三单形式"
      },
      "cried": {
        "type": "形式错",
        "rule": "问的是此刻，不用过去式"
      }
    },
    "clues": [
      "are + -ing → 现在进行时",
      "cry → crying"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "—Why are you",
        "c": "pred",
        "label": "主系表"
      },
      {
        "blank": true,
        "label": "表语位置"
      },
      {
        "t": " , Tom?—I can't find my new pen.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 313,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b3-fut1",
    "pre": "I ",
    "post": " a letter to my uncle in America next week.",
    "given": "write",
    "pos": "动词",
    "point": "一般将来时",
    "pointOptions": [
      "一般将来时",
      "一般现在时",
      "现在进行时",
      "情态动词后接原形"
    ],
    "pointHint": "next week 表将来：will + 动词原形。",
    "icptWhy": "next week 把写信放到了下周，空格是这句话的谓语。想想：将来的动作用什么形式？",
    "answer": "will write",
    "wrong": {
      "write": {
        "type": "形式错",
        "rule": "next week 表将来，缺 will"
      },
      "wrote": {
        "type": "形式错",
        "rule": "还没发生，不用过去式"
      },
      "will writes": {
        "type": "形式错",
        "rule": "will 之后接动词原形"
      }
    },
    "clues": [
      "next week → 一般将来时",
      "will + write"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          4
        ]
      }
    ],
    "parts": [
      {
        "t": "I",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": " a letter to my uncle in America next week.",
        "c": "obj"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 314,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b3-fut3",
    "pre": "If it doesn't rain tomorrow, we ",
    "post": " the Great Wall.",
    "given": "climb",
    "pos": "动词",
    "point": "一般将来时",
    "subPoints": [
      "一般现在时"
    ],
    "pointOptions": [
      "一般将来时",
      "一般现在时",
      "一般过去时",
      "情态动词后接原形"
    ],
    "pointHint": "主句的事发生在明天，用 will；if 从句虽说 tomorrow，却要用一般现在时——主将从现。",
    "icptWhy": "if 从句里的 doesn't rain 用的是现在时，主句的事却发生在明天，空格是主句的谓语。想想：主句将来的事用什么形式？从句又为什么用现在时？",
    "answer": "will climb",
    "wrong": {
      "climb": {
        "type": "形式错",
        "rule": "主句的事发生在将来，缺 will"
      },
      "climbed": {
        "type": "形式错",
        "rule": "还没发生，不用过去式"
      },
      "will climbs": {
        "type": "形式错",
        "rule": "will 之后接动词原形"
      }
    },
    "clues": [
      "主句 tomorrow → will climb",
      "if 从句用一般现在时（主将从现）"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          4,
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "If it doesn't rain tomorrow,",
        "c": "adv",
        "label": "条件从句"
      },
      {
        "t": "we",
        "c": "subj",
        "label": "主句主语"
      },
      {
        "blank": true,
        "label": "主句谓语位置"
      },
      {
        "t": " the Great Wall.",
        "c": "obj"
      }
    ],
    "hard": true,
    "diagram": {
      "subj": "we",
      "blank": "will climb",
      "blankLabel": "主句谓语位置（主将从现）",
      "why": "if 引导的条件从句用一般现在时表将来，主句的事发生在明天，要用 will + 原形：will climb。"
    },
    "difficulty": "中考",
    "variantGroup": 315,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b3-pa1",
    "pre": "—I called you at eight last night, but nobody answered.—Sorry. I ",
    "post": " my homework then.",
    "given": "do",
    "pos": "动词",
    "point": "过去进行时",
    "pointOptions": [
      "过去进行时",
      "一般过去时",
      "现在进行时",
      "过去分词（被动 / 完成）"
    ],
    "pointHint": "was + doing 表示昨晚八点那一刻正在做。",
    "icptWhy": "at eight last night 把镜头对准昨晚那一刻，then 又回指那一刻——作业在那会儿正做着。想想：过去某刻正在进行的动作，用什么形式？",
    "answer": "was doing",
    "wrong": {
      "did": {
        "type": "形式错",
        "rule": "then 指那一刻正在进行的动作，用过去进行时"
      },
      "am doing": {
        "type": "形式错",
        "rule": "last night 是过去，be 用 was"
      },
      "was do": {
        "type": "形式错",
        "rule": "be 之后要用 -ing 形式"
      }
    },
    "clues": [
      "at eight last night + then → 过去进行时",
      "do → was doing"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          5
        ]
      }
    ],
    "parts": [
      {
        "t": "—I called you at eight last night, but nobody answered.—Sorry. I",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": " my homework then.",
        "c": "obj"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 316,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b3-pp1",
    "pre": "This nice watch ",
    "post": " to me by my father on my birthday.",
    "given": "give",
    "pos": "动词",
    "point": "过去分词（被动 / 完成）",
    "pointOptions": [
      "过去分词（被动 / 完成）",
      "一般过去时",
      "现在进行时",
      "一般现在时"
    ],
    "pointHint": "手表是被送的；主语单数、生日是过去：was + given。",
    "icptWhy": "手表自己不会送人——它被送来，by my father 又点出了动作的执行者。想想：被动的 be 该用哪个形式？give 的分词怎么拼？",
    "answer": "was given",
    "wrong": {
      "was gave": {
        "type": "形式错",
        "rule": "被动 be 之后要用过去分词 given"
      },
      "is given": {
        "type": "形式错",
        "rule": "生日是过去的时间，be 用 was"
      },
      "gave": {
        "type": "形式错",
        "rule": "缺了 was，被动骨架不完整"
      }
    },
    "clues": [
      "by my father → 被动",
      "give → was given（不规则分词）"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          6
        ]
      }
    ],
    "parts": [
      {
        "t": "This nice watch",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": " to me by my father on my birthday.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 317,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b3-pp2",
    "pre": "My uncle ",
    "post": " in this hospital since 2010. He is a good doctor.",
    "given": "work",
    "pos": "动词",
    "point": "过去分词（被动 / 完成）",
    "pointOptions": [
      "过去分词（被动 / 完成）",
      "一般过去时",
      "现在进行时",
      "一般现在时"
    ],
    "pointHint": "since 2010 表从过去延续到现在，用完成时：has + worked。",
    "icptWhy": "since 2010 说的是从那时一直工作到现在——时间的起点在往后延伸，空格是谓语。想想：表达延续到现在的事用什么时态？",
    "answer": "has worked",
    "wrong": {
      "worked": {
        "type": "形式错",
        "rule": "since 2010 要用完成时 has worked"
      },
      "works": {
        "type": "形式错",
        "rule": "since 2010 要用完成时"
      },
      "has work": {
        "type": "形式错",
        "rule": "完成时 has 之后要用过去分词"
      }
    },
    "clues": [
      "since 2010 → 现在完成时",
      "work → has worked"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          6
        ]
      }
    ],
    "parts": [
      {
        "t": "My uncle",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": " in this hospital since 2010. He is a good doctor.",
        "c": "adv",
        "label": "时间状语"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 317,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b3-pp3",
    "pre": "The Great Wall ",
    "post": " long, long ago, and we are proud of it.",
    "given": "build",
    "pos": "动词",
    "point": "过去分词（被动 / 完成）",
    "subPoints": [
      "一般过去时"
    ],
    "pointOptions": [
      "过去分词（被动 / 完成）",
      "一般过去时",
      "过去进行时",
      "一般现在时"
    ],
    "pointHint": "长城是被建的；long, long ago 定了过去：was + built。",
    "icptWhy": "长城自己不会盖自己——它被建起，long, long ago 又把时间定在过去，空格是谓语。想想：被动的 be 过去式是哪个？build 的分词怎么拼？",
    "answer": "was built",
    "wrong": {
      "was build": {
        "type": "形式错",
        "rule": "被动 be 之后要用过去分词 built"
      },
      "is built": {
        "type": "形式错",
        "rule": "long, long ago 是过去，be 用 was"
      },
      "built": {
        "type": "形式错",
        "rule": "缺了 was，被动骨架不完整"
      }
    },
    "clues": [
      "long, long ago → 一般过去被动",
      "build → was built（不规则分词）"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          6
        ]
      }
    ],
    "parts": [
      {
        "t": "The Great Wall",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": " long, long ago, and we are proud of it.",
        "c": "adv"
      }
    ],
    "hard": true,
    "diagram": {
      "subj": "The Great Wall",
      "blank": "was built",
      "blankLabel": "谓语位置（一般过去被动）",
      "why": "主语 the Great Wall 是被建的对象，long, long ago 定了过去、单数定 was；被动 be + 过去分词：was built。"
    },
    "difficulty": "中考",
    "variantGroup": 318,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b3-pp4",
    "pre": "Look! The ground ",
    "post": " with white snow. Let's go out and play.",
    "given": "cover",
    "pos": "动词",
    "point": "过去分词（被动 / 完成）",
    "pointOptions": [
      "过去分词（被动 / 完成）",
      "现在进行时",
      "一般现在时",
      "一般过去时"
    ],
    "pointHint": "地面是被雪盖住的：is + 过去分词 covered 构成被动。",
    "icptWhy": "地面自己不会盖雪——它被雪盖住，Look! 又把镜头对准此刻。想想：被怎么样，谓语位置的词该站成什么形？",
    "answer": "is covered",
    "wrong": {
      "is cover": {
        "type": "形式错",
        "rule": "被动 be 之后要用过去分词 covered"
      },
      "covered": {
        "type": "形式错",
        "rule": "缺了 is，被动骨架不完整"
      },
      "covers": {
        "type": "形式错",
        "rule": "地面是被雪覆盖，要用被动"
      }
    },
    "clues": [
      "the ground 被 cover → 被动 is covered",
      "cover → covered"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          6
        ]
      }
    ],
    "parts": [
      {
        "t": "Look! The ground",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": " with white snow. Let's go out and play.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 317,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b3-mod1",
    "pre": "—May I ",
    "post": " your dictionary, Jim?—Certainly. Here you are.",
    "given": "borrow",
    "pos": "动词",
    "point": "情态动词后接原形",
    "pointOptions": [
      "情态动词后接原形",
      "三单（主谓一致）",
      "动名词作宾语",
      "不定式作宾语"
    ],
    "pointHint": "May 之后动词一律用原形。",
    "icptWhy": "May 已站在空格前面，后面跟着的动词是这句话真正的谓语。想想：情态动词后面的动词要变尾巴吗？",
    "answer": "borrow",
    "wrong": {
      "borrows": {
        "type": "形式错",
        "rule": "may 后接动词原形"
      },
      "borrowed": {
        "type": "形式错",
        "rule": "may 后接动词原形，不加 -ed"
      },
      "borrowing": {
        "type": "形式错",
        "rule": "may 后接动词原形，不用 -ing"
      }
    },
    "clues": [
      "may + 原形",
      "borrow 照抄"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          0
        ]
      }
    ],
    "parts": [
      {
        "t": "—May I",
        "c": "pred",
        "label": "情态动词"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": " your dictionary, Jim?—Certainly. Here you are.",
        "c": "obj"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 319,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b3-pro1",
    "pre": "Miss Gao is very kind. All the students love ",
    "post": ".",
    "given": "she",
    "pos": "代词",
    "point": "主格 / 宾格",
    "pointOptions": [
      "主格 / 宾格",
      "形容词性物主",
      "名词性物主",
      "反身代词"
    ],
    "pointHint": "love 是动词、后面的人是动作的对象——she 要变成哪一格？",
    "icptWhy": "空格站在动词 love 后面、是被喜爱的对象。想想：动词后面的人称代词用主格还是宾格？",
    "answer": "her",
    "wrong": {
      "she": {
        "type": "形式错",
        "rule": "动词后面要用宾格 her"
      },
      "hers": {
        "type": "形式错",
        "rule": "hers 是名词性物主代词，此处是动作对象"
      },
      "herself": {
        "type": "形式错",
        "rule": "herself 是反身代词，此处说的是高老师"
      }
    },
    "clues": [
      "动词 love 后 → 宾格",
      "she → her"
    ],
    "cheatRefs": [
      {
        "g": "代词",
        "rows": [
          0,
          1
        ]
      }
    ],
    "parts": [
      {
        "t": "Miss Gao is very kind. All the students",
        "c": "subj",
        "label": "主语"
      },
      {
        "t": "love",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "宾语位置"
      },
      {
        "t": ".",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 320,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "代词"
  },
  {
    "id": "b3-pw1",
    "pre": "—Tom, is this ",
    "post": " school bag?—No, it isn't. Mine is in the classroom.",
    "given": "you",
    "pos": "代词",
    "point": "形容词性物主",
    "pointOptions": [
      "形容词性物主",
      "名词性物主",
      "主格 / 宾格",
      "反身代词"
    ],
    "pointHint": "后面跟着名词 school bag——\"你的\"后面带了名词，该用哪一类物主代词？you 要变成什么形？",
    "icptWhy": "空格后面紧跟着名词 school bag——它说明书包归谁。想想：名词前面的物主代词用哪一种？",
    "answer": "your",
    "wrong": {
      "you": {
        "type": "形式错",
        "rule": "主格 you 不能直接修饰名词"
      },
      "yours": {
        "type": "形式错",
        "rule": "yours 后面不接名词，这里后面有 school bag"
      },
      "yourself": {
        "type": "形式错",
        "rule": "yourself 是反身代词，此处是你的书包"
      }
    },
    "clues": [
      "名词 school bag 前 → 形容词性物主",
      "you → your"
    ],
    "cheatRefs": [
      {
        "g": "代词",
        "rows": [
          2
        ]
      }
    ],
    "parts": [
      {
        "t": "—Tom, is this",
        "c": "pred",
        "label": "主系表"
      },
      {
        "blank": true,
        "label": "定语位置"
      },
      {
        "t": " school bag?—No, it isn't. Mine is in the classroom.",
        "c": "obj",
        "label": "表语中心词"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 321,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "代词"
  },
  {
    "id": "b3-nw1",
    "pre": "My pen is broken. May I borrow ",
    "post": " , Jim?",
    "given": "you",
    "pos": "代词",
    "point": "名词性物主",
    "pointOptions": [
      "名词性物主",
      "形容词性物主",
      "主格 / 宾格",
      "反身代词"
    ],
    "pointHint": "后面没有名词——\"你的钢笔\"这个\"你的\"该用哪一类物主代词？you 要变成什么形？",
    "icptWhy": "空格站在 borrow 后面收尾、后面不再跟名词。想想：后面没名词时，你的该用哪种物主代词？",
    "answer": "yours",
    "wrong": {
      "you": {
        "type": "形式错",
        "rule": "此处借的是你的钢笔，要用物主代词 yours"
      },
      "your": {
        "type": "形式错",
        "rule": "your 后面必须跟名词，此处后面没有名词"
      },
      "yourself": {
        "type": "形式错",
        "rule": "yourself 是反身代词，此处是物主"
      }
    },
    "clues": [
      "后面无名词 → 名词性物主",
      "you → yours"
    ],
    "cheatRefs": [
      {
        "g": "代词",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "My pen is broken. May I borrow",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "宾语位置"
      },
      {
        "t": " , Jim?",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 322,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "代词"
  },
  {
    "id": "b3-rf1",
    "pre": "—Who taught ",
    "post": " English, Lily?—Nobody. I learned it by watching videos.",
    "given": "you",
    "pos": "代词",
    "point": "反身代词",
    "pointOptions": [
      "反身代词",
      "主格 / 宾格",
      "形容词性物主",
      "名词性物主"
    ],
    "pointHint": "教的和学的是同一个人——you 该变成哪一类代词的什么形？",
    "icptWhy": "回答是没人教、自己看视频学会的——教的人和学的人是同一个。想想：这时候宾语用什么代词？",
    "answer": "yourself",
    "wrong": {
      "you": {
        "type": "形式错",
        "rule": "主语宾语同指一人，要用反身代词 yourself"
      },
      "your": {
        "type": "形式错",
        "rule": "your 是形容词性物主代词，此处是宾语位置"
      },
      "yours": {
        "type": "形式错",
        "rule": "yours 是名词性物主代词，此处是 taught 的宾语"
      }
    },
    "clues": [
      "主语宾语同指一人 → 反身代词",
      "you → yourself"
    ],
    "cheatRefs": [
      {
        "g": "代词",
        "rows": [
          4
        ]
      }
    ],
    "parts": [
      {
        "t": "—Who taught",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "宾语位置"
      },
      {
        "t": " English, Lily?—Nobody. I learned it by watching videos.",
        "c": "obj"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 323,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "代词"
  },
  {
    "id": "b3-num1",
    "pre": "It's my ",
    "post": " time to visit this beautiful city.",
    "given": "one",
    "pos": "数词",
    "point": "基数词变序数词",
    "pointOptions": [
      "基数词变序数词",
      "the + 序数词表\"第几\"",
      "单复数（规则）",
      "一般过去时"
    ],
    "pointHint": "第几次访问用序数词；one 的序数词是不规则变化——怎么拼？",
    "icptWhy": "空格后面是 time——说的是第几次来。想想：one 的序数词怎么拼？",
    "answer": "first",
    "wrong": {
      "one": {
        "type": "形式错",
        "rule": "表第几次要用序数词"
      },
      "oneth": {
        "type": "拼写错",
        "rule": "one 的序数词不规则：first"
      },
      "ones": {
        "type": "拼写错",
        "rule": "ones 是代词复数，不是序数词"
      }
    },
    "clues": [
      "第几次 → 序数词",
      "one → first"
    ],
    "cheatRefs": [
      {
        "g": "数词",
        "rows": [
          0,
          2
        ]
      }
    ],
    "parts": [
      {
        "t": "It's",
        "c": "pred",
        "label": "主系表"
      },
      {
        "t": "my",
        "c": "attrib",
        "label": "定语"
      },
      {
        "blank": true,
        "label": "定语位置"
      },
      {
        "t": "time to visit this beautiful city.",
        "c": "obj",
        "label": "表语中心词"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 324,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "数词"
  },
  {
    "id": "b3-nx1",
    "pre": "Look at the photo! The ",
    "post": " girl from the left is my cousin.",
    "given": "five",
    "pos": "数词",
    "point": "the + 序数词表\"第几\"",
    "pointOptions": [
      "the + 序数词表\"第几\"",
      "基数词变序数词",
      "比较级",
      "所有格 · 's/of"
    ],
    "pointHint": "the + 序数词表\"第五个\"——five 的序数词是特殊拼法（ve 变 f 加 th）。",
    "icptWhy": "the 已站在空格前、后面跟着单数 girl——从左往右数排第几。想想：five 的序数词怎么拼？",
    "answer": "fifth",
    "wrong": {
      "five": {
        "type": "形式错",
        "rule": "the 后表第几要用序数词"
      },
      "fiveth": {
        "type": "拼写错",
        "rule": "five 的序数词是 fifth，不是 fiveth"
      },
      "fifty": {
        "type": "形式错",
        "rule": "fifty 是五十，不是第五"
      }
    },
    "clues": [
      "the + 第几 → 序数词",
      "five → fifth"
    ],
    "cheatRefs": [
      {
        "g": "数词",
        "rows": [
          0,
          2
        ]
      }
    ],
    "parts": [
      {
        "t": "Look at the photo! The",
        "c": "pred",
        "label": "主系表"
      },
      {
        "blank": true,
        "label": "定语位置"
      },
      {
        "t": " girl from the left is my cousin.",
        "c": "obj",
        "label": "表语中心词"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 325,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "数词"
  },
  {
    "id": "b3-neg1",
    "pre": "I'm sorry, but I ",
    "post": " with you. I don't think it's a good idea.",
    "given": "agree",
    "pos": "动词",
    "point": "un- / in- / dis-",
    "pointOptions": [
      "un- / in- / dis-",
      "派生（名词↔动词↔形容词）",
      "情态动词后接原形",
      "一般现在时"
    ],
    "pointHint": "不赞成对方的想法：agree 前加否定前缀 dis-。",
    "icptWhy": "句首先说了抱歉、后文又不赞成这个主意，空格是谓语位置。想想：不同意，agree 前面该添什么？",
    "answer": "disagree",
    "wrong": {
      "agree": {
        "type": "形式错",
        "rule": "与后文不赞成矛盾，要加否定前缀"
      },
      "unagree": {
        "type": "拼写错",
        "rule": "agree 的否定前缀是 dis-：disagree"
      },
      "disagreement": {
        "type": "拼写错",
        "rule": "-ment 构成名词，这里缺谓语动词"
      }
    },
    "clues": [
      "语境反义 → 否定前缀",
      "agree → disagree"
    ],
    "cheatRefs": [
      {
        "g": "否定前缀",
        "rows": [
          0
        ]
      }
    ],
    "parts": [
      {
        "t": "I'm sorry, but I",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": " with you. I don't think it's a good idea.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 326,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b3-g1",
    "pre": "—Do you mind ",
    "post": " the window? It's too noisy outside.—Not at all.",
    "given": "close",
    "pos": "动词",
    "point": "动名词作宾语",
    "pointOptions": [
      "动名词作宾语",
      "介词后 doing",
      "不定式作宾语",
      "表目的 to do"
    ],
    "pointHint": "mind 之后接什么形式？close 要怎么变？",
    "icptWhy": "mind 已站在空格前面——介意的就是关窗这件事。想想：mind 后面的动词要以什么形式出现？",
    "answer": "closing",
    "wrong": {
      "close": {
        "type": "形式错",
        "rule": "mind 后接 doing"
      },
      "to close": {
        "type": "形式错",
        "rule": "mind 不接 to do，接 doing"
      },
      "closed": {
        "type": "形式错",
        "rule": "mind 后接 doing"
      }
    },
    "clues": [
      "mind + doing",
      "close → closing"
    ],
    "cheatRefs": [
      {
        "g": "非谓语",
        "rows": [
          0
        ]
      }
    ],
    "parts": [
      {
        "t": "—Do you mind",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "宾语位置"
      },
      {
        "t": " the window? It's too noisy outside.—Not at all.",
        "c": "obj",
        "label": "动名词的宾语"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 327,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b3-pur1",
    "pre": "Mum went to the market ",
    "post": " some fresh vegetables.",
    "given": "buy",
    "pos": "动词",
    "point": "表目的 to do",
    "pointOptions": [
      "表目的 to do",
      "不定式作宾语",
      "动名词作宾语",
      "介词后 doing"
    ],
    "pointHint": "去市场是为了买菜：表目的用 to do。",
    "icptWhy": "去市场和买菜是两件事——前面一件是行动、后面一件是目的。想想：说明为了做什么，动词前该加什么？",
    "answer": "to buy",
    "wrong": {
      "buy": {
        "type": "形式错",
        "rule": "表目的要用 to buy"
      },
      "buying": {
        "type": "形式错",
        "rule": "表目的不用 doing，用 to do"
      },
      "to buying": {
        "type": "形式错",
        "rule": "to 之后接动词原形"
      }
    },
    "clues": [
      "表目的 → to do",
      "buy 照抄"
    ],
    "cheatRefs": [
      {
        "g": "非谓语",
        "rows": [
          1
        ]
      }
    ],
    "parts": [
      {
        "t": "Mum",
        "c": "subj",
        "label": "主语"
      },
      {
        "t": "went to the market",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "目的状语位置"
      },
      {
        "t": " some fresh vegetables.",
        "c": "obj"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 328,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b3-i1",
    "pre": "—Thank you for ",
    "post": " me the way to the station.—Not at all.",
    "given": "show",
    "pos": "动词",
    "point": "介词后 doing",
    "pointOptions": [
      "介词后 doing",
      "动名词作宾语",
      "不定式作宾语",
      "表目的 to do"
    ],
    "pointHint": "介词 for 之后的动词要用什么形式？show 要怎么变？",
    "icptWhy": "for 是介词、后面跟着的动作是感谢的对象。想想：介词后面的动词要以什么形式出现？",
    "answer": "showing",
    "wrong": {
      "show": {
        "type": "形式错",
        "rule": "介词后接 doing"
      },
      "to show": {
        "type": "形式错",
        "rule": "介词后不接 to do，接 doing"
      },
      "showed": {
        "type": "形式错",
        "rule": "介词后接 doing"
      }
    },
    "clues": [
      "介词 for + doing",
      "show → showing"
    ],
    "cheatRefs": [
      {
        "g": "非谓语",
        "rows": [
          2
        ]
      }
    ],
    "parts": [
      {
        "t": "—Thank you for",
        "c": "pred",
        "label": "介词短语"
      },
      {
        "blank": true,
        "label": "介词宾语位置"
      },
      {
        "t": " me the way to the station.—Not at all.",
        "c": "obj",
        "label": "动名词的双宾语"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 329,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b3-inf1",
    "pre": "The Greens decided ",
    "post": " to the countryside for their holiday.",
    "given": "drive",
    "pos": "动词",
    "point": "不定式作宾语",
    "pointOptions": [
      "不定式作宾语",
      "表目的 to do",
      "动名词作宾语",
      "介词后 doing"
    ],
    "pointHint": "decide 之后接 to do——drive 怎么放？",
    "icptWhy": "decide 已站在空格前面——决定的就是后面这件事。想想：decide 后面安排的这个动作，该以什么形式出现？",
    "answer": "to drive",
    "wrong": {
      "drive": {
        "type": "形式错",
        "rule": "decide 后接 to do"
      },
      "driving": {
        "type": "形式错",
        "rule": "decide 后接 to do，不接 doing"
      },
      "to driving": {
        "type": "形式错",
        "rule": "to 之后接动词原形"
      }
    },
    "clues": [
      "decide + to do",
      "drive 照抄"
    ],
    "cheatRefs": [
      {
        "g": "非谓语",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "The Greens",
        "c": "subj",
        "label": "主语"
      },
      {
        "t": "decided",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "宾语位置"
      },
      {
        "t": " to the countryside for their holiday.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 330,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b3-der1",
    "pre": "Be ",
    "post": " , or you'll make the same mistake again.",
    "given": "care",
    "pos": "形容词",
    "point": "派生（名词↔动词↔形容词）",
    "pointOptions": [
      "派生（名词↔动词↔形容词）",
      "形容词变副词",
      "系动词后接形容词",
      "un- / in- / dis-"
    ],
    "pointHint": "Be 后面的表语用形容词——care 加什么后缀变成形容词？",
    "icptWhy": "Be 开头的祈使句把空格放在表语位置、叮嘱对方的样子。想想：care 要变成描述人\"样子\"的词，该加什么？",
    "answer": "careful",
    "wrong": {
      "care": {
        "type": "形式错",
        "rule": "care 是名词，表语位置要形容词 careful"
      },
      "carefully": {
        "type": "形式错",
        "rule": "be 后面的表语要用形容词，不用副词"
      },
      "careless": {
        "type": "形式错",
        "rule": "与别再犯错矛盾；careless 是粗心的"
      }
    },
    "clues": [
      "Be + 表语 → 形容词",
      "care → careful（加 -ful）"
    ],
    "cheatRefs": [
      {
        "g": "词性转换",
        "rows": [
          0
        ]
      }
    ],
    "parts": [
      {
        "t": "Be",
        "c": "pred",
        "label": "祈使系动词"
      },
      {
        "blank": true,
        "label": "表语位置"
      },
      {
        "t": " , or you'll make the same mistake again.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 331,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "名词"
  },
  {
    "id": "b3-der2",
    "pre": "With the ",
    "post": " of science, our life is getting better and better.",
    "given": "develop",
    "pos": "名词",
    "point": "派生（名词↔动词↔形容词）",
    "pointOptions": [
      "派生（名词↔动词↔形容词）",
      "形容词变副词",
      "过去分词（被动 / 完成）",
      "un- / in- / dis-"
    ],
    "pointHint": "the 后面接名词——develop 加什么后缀变成名词？",
    "icptWhy": "the 已圈定了空格、后面又接了 of 短语——它站的是名词的位置。想想：develop 要变成名词，该加什么？",
    "answer": "development",
    "wrong": {
      "develop": {
        "type": "形式错",
        "rule": "the 后面要接名词，develop 加 -ment"
      },
      "developed": {
        "type": "形式错",
        "rule": "the 后面要接名词，过去分词不行"
      },
      "developing": {
        "type": "形式错",
        "rule": "the 后面要接名词，-ing 形式不行"
      }
    },
    "clues": [
      "the + 名词",
      "develop → development（加 -ment）"
    ],
    "cheatRefs": [
      {
        "g": "词性转换",
        "rows": [
          1
        ]
      }
    ],
    "parts": [
      {
        "t": "With the",
        "c": "adv",
        "label": "介词短语"
      },
      {
        "blank": true,
        "label": "名词位置"
      },
      {
        "t": "of science, our life is getting better and better.",
        "c": "adv",
        "label": "of 短语 + 主句"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 331,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b3-der3",
    "pre": "Money can buy medicine, but it can't buy ",
    "post": ".",
    "given": "happy",
    "pos": "名词",
    "point": "派生（名词↔动词↔形容词）",
    "pointOptions": [
      "派生（名词↔动词↔形容词）",
      "形容词变副词",
      "系动词后接形容词",
      "un- / in- / dis-"
    ],
    "pointHint": "buy 后面接名词——happy 变名词时词尾 y 要怎么处理？加什么后缀？",
    "icptWhy": "buy 已站在空格前面——买得来的该是名词位置上的东西。想想：happy 要变成名词，该加什么？",
    "answer": "happiness",
    "wrong": {
      "happy": {
        "type": "形式错",
        "rule": "buy 后面要接名词，happy 加 -ness"
      },
      "happily": {
        "type": "形式错",
        "rule": "buy 后面要接名词，副词不行"
      },
      "happyness": {
        "type": "拼写错",
        "rule": "辅音字母 + y 变 i 加 -ness：happiness"
      }
    },
    "clues": [
      "buy + 名词",
      "happy → happiness（变 y 为 i 加 -ness）"
    ],
    "cheatRefs": [
      {
        "g": "词性转换",
        "rows": [
          2
        ]
      }
    ],
    "parts": [
      {
        "t": "Money can buy medicine, but it can't buy",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "宾语位置"
      },
      {
        "t": ".",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 331,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b3-der4",
    "pre": "It's ",
    "post": " to swim in the river alone.",
    "given": "danger",
    "pos": "形容词",
    "point": "派生（名词↔动词↔形容词）",
    "pointOptions": [
      "派生（名词↔动词↔形容词）",
      "形容词变副词",
      "系动词后接形容词",
      "un- / in- / dis-"
    ],
    "pointHint": "It's 后面的表语用形容词——danger 加什么后缀？",
    "icptWhy": "It's 后面站着表语、后面还接了 to swim 说明所指的事。想想：danger 要变成描述事物\"性质\"的词，该加什么？",
    "answer": "dangerous",
    "wrong": {
      "danger": {
        "type": "形式错",
        "rule": "表语位置要形容词，danger 加 -ous"
      },
      "dangerously": {
        "type": "形式错",
        "rule": "It's 后面的表语要用形容词，不用副词"
      },
      "dangers": {
        "type": "形式错",
        "rule": "表语位置要形容词，不是名词复数"
      }
    },
    "clues": [
      "It's + 表语 → 形容词",
      "danger → dangerous（加 -ous）"
    ],
    "cheatRefs": [
      {
        "g": "词性转换",
        "rows": [
          0
        ]
      }
    ],
    "parts": [
      {
        "t": "It's",
        "c": "pred",
        "label": "主系表"
      },
      {
        "blank": true,
        "label": "表语位置"
      },
      {
        "t": " to swim in the river alone.",
        "c": "adv",
        "label": "真正主语"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 331,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "名词"
  },
  {
    "id": "b4-cmp1",
    "pre": "My new school bag is ",
    "post": " than the old one.",
    "given": "nice",
    "pos": "形容词",
    "point": "比较级",
    "pointOptions": [
      "比较级",
      "最高级",
      "系动词后接形容词",
      "形容词变副词"
    ],
    "pointHint": "新旧两个书包相比，nice 去 e 加 -er。",
    "icptWhy": "than 把新书包和旧书包放两边比，空格站在表语位置。想想：nice 以 e 结尾，比较级怎么拼？",
    "answer": "nicer",
    "wrong": {
      "nice": {
        "type": "形式错",
        "rule": "than 表比较，要用比较级 nicer"
      },
      "nicest": {
        "type": "形式错",
        "rule": "两者比较用比较级，不用最高级"
      },
      "more nice": {
        "type": "形式错",
        "rule": "nice 单音节，比较级加 -er"
      }
    },
    "clues": [
      "than → 比较级",
      "nice → nicer（去 e 加 -er）"
    ],
    "cheatRefs": [
      {
        "g": "形容词",
        "rows": [
          2
        ]
      }
    ],
    "parts": [
      {
        "t": "My new school bag is",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "表语位置"
      },
      {
        "t": "than the old one.",
        "c": "adv",
        "label": "比较对象"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 401,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b4-cmp2",
    "pre": "Doing morning exercises makes us ",
    "post": " and healthier.",
    "given": "strong",
    "pos": "形容词",
    "point": "比较级",
    "pointOptions": [
      "比较级",
      "最高级",
      "系动词后接形容词",
      "形容词变副词"
    ],
    "pointHint": "and 前后并列两个比较级：strong 加 -er。",
    "icptWhy": "and 把空格和 healthier 并在一起、都跟在 make 的宾语后面——说明锻炼带来的变化。想想：与 healthier 并列，strong 该变成什么形？",
    "answer": "stronger",
    "wrong": {
      "strong": {
        "type": "形式错",
        "rule": "与 healthier 并列，要用比较级 stronger"
      },
      "strongest": {
        "type": "形式错",
        "rule": "句中没有比较范围，不用最高级"
      },
      "more strong": {
        "type": "形式错",
        "rule": "strong 单音节，比较级加 -er"
      }
    },
    "clues": [
      "and + healthier → 比较级",
      "strong → stronger"
    ],
    "cheatRefs": [
      {
        "g": "形容词",
        "rows": [
          2,
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "Doing morning exercises",
        "c": "subj",
        "label": "主语"
      },
      {
        "t": "makes",
        "c": "pred",
        "label": "谓语"
      },
      {
        "t": "us",
        "c": "obj",
        "label": "宾语"
      },
      {
        "blank": true,
        "label": "宾语补足语位置"
      },
      {
        "t": "and healthier.",
        "c": "obj",
        "label": "并列宾补"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 401,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b4-cmp4",
    "pre": "The box is too heavy for me to carry. Please give me a ",
    "post": " one.",
    "given": "light",
    "pos": "形容词",
    "point": "比较级",
    "pointOptions": [
      "比较级",
      "最高级",
      "系动词后接形容词",
      "形容词变副词"
    ],
    "pointHint": "盒子太重、要更轻的一个：light 加 -er。",
    "icptWhy": "前句说盒子太重拿不动，空格在 a 后面修饰 one——拿的对象要和这个盒子比一比。想想：想换成更轻的，light 该变什么形？",
    "answer": "lighter",
    "wrong": {
      "light": {
        "type": "形式错",
        "rule": "和太重的盒子相比，要用比较级 lighter"
      },
      "lightest": {
        "type": "形式错",
        "rule": "这里是和面前这个盒子比，不用最高级"
      },
      "lightly": {
        "type": "形式错",
        "rule": "one 前面的词修饰名词，要用形容词比较级"
      }
    },
    "clues": [
      "太重 → 换更轻的（比较级）",
      "light → lighter"
    ],
    "cheatRefs": [
      {
        "g": "形容词",
        "rows": [
          1,
          2
        ]
      }
    ],
    "parts": [
      {
        "t": "The box is too heavy for me to carry. Please give me a",
        "c": "pred",
        "label": "前句 + 谓语"
      },
      {
        "blank": true,
        "label": "定语位置"
      },
      {
        "t": "one.",
        "c": "obj",
        "label": "宾语中心词"
      }
    ],
    "hard": true,
    "diagram": {
      "subj": "the box",
      "blank": "lighter",
      "blankLabel": "定语位置（比较级）",
      "why": "前句说盒子太重，空格修饰 one、和它作比较；light 要变成比较级 lighter。"
    },
    "difficulty": "中考",
    "variantGroup": 401,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b4-sup2",
    "pre": "He is the ",
    "post": " boy in our class. Nobody is taller than him.",
    "given": "tall",
    "pos": "形容词",
    "point": "最高级",
    "pointOptions": [
      "最高级",
      "比较级",
      "系动词后接形容词",
      "形容词变副词"
    ],
    "pointHint": "the + 最高级：全班里没人比他更高——tall 加 -est。",
    "icptWhy": "the 已站在空格前、in our class 圈出全班，后半句又说没人更高。想想：全班几十人里比出最高的，tall 该变什么形？",
    "answer": "tallest",
    "wrong": {
      "taller": {
        "type": "形式错",
        "rule": "全班范围内比较，用最高级 tallest"
      },
      "tall": {
        "type": "形式错",
        "rule": "有比较范围 in our class，要用最高级"
      },
      "most tall": {
        "type": "形式错",
        "rule": "tall 单音节，最高级加 -est"
      }
    },
    "clues": [
      "the + in our class → 最高级",
      "tall → tallest"
    ],
    "cheatRefs": [
      {
        "g": "形容词",
        "rows": [
          4
        ]
      }
    ],
    "parts": [
      {
        "t": "He is the",
        "c": "pred",
        "label": "主系表"
      },
      {
        "blank": true,
        "label": "定语位置"
      },
      {
        "t": "boy in our class. Nobody is taller than him.",
        "c": "obj",
        "label": "表语中心词 + 范围"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 402,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b4-sup4",
    "pre": "—Which is the ",
    "post": " , the sun, the moon or the earth?—The sun, of course.",
    "given": "big",
    "pos": "形容词",
    "point": "最高级",
    "pointOptions": [
      "最高级",
      "比较级",
      "系动词后接形容词",
      "形容词变副词"
    ],
    "pointHint": "三者相比、前面有 the：big 双写 g 加 -est。",
    "icptWhy": "the sun、the moon、the earth 摆出三个——比出其中最大的一个，the 已站在空格前。想想：big 的最高级怎么拼？",
    "answer": "biggest",
    "wrong": {
      "bigger": {
        "type": "形式错",
        "rule": "三者比较用最高级 biggest"
      },
      "big": {
        "type": "形式错",
        "rule": "三者相比要用最高级"
      },
      "most big": {
        "type": "形式错",
        "rule": "big 单音节，最高级加 -est"
      }
    },
    "clues": [
      "三者 + the → 最高级",
      "big → biggest（双写 g 加 -est）"
    ],
    "cheatRefs": [
      {
        "g": "形容词",
        "rows": [
          4
        ]
      }
    ],
    "parts": [
      {
        "t": "—Which is the",
        "c": "pred",
        "label": "主系表"
      },
      {
        "blank": true,
        "label": "表语位置"
      },
      {
        "t": " , the sun, the moon or the earth?—The sun, of course.",
        "c": "adv",
        "label": "比较范围"
      }
    ],
    "hard": true,
    "diagram": {
      "subj": "the sun",
      "blank": "biggest",
      "blankLabel": "表语位置（最高级）",
      "why": "比较范围列出三个对象 the sun / the moon / the earth，the 已在空格前；big 重读闭音节，双写 g 加 -est：biggest。"
    },
    "difficulty": "中考",
    "variantGroup": 402,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b4-fua1",
    "pre": "He finished the work ",
    "post": " and went out to play.",
    "given": "quick",
    "pos": "副词",
    "point": "形容词变副词",
    "subPoints": [
      "修饰实义动词"
    ],
    "pointOptions": [
      "形容词变副词",
      "修饰实义动词",
      "系动词后接形容词",
      "副词比较级 / 最高级"
    ],
    "pointHint": "修饰动词 finished——quick 走哪条路变成副词？",
    "icptWhy": "空格说明完成工作这件事完成得怎么样——修饰的是动作。想想：修饰实义动词的词该是什么词性的词？",
    "answer": "quickly",
    "wrong": {
      "quick": {
        "type": "形式错",
        "rule": "修饰动词要用副词 quickly"
      },
      "quicker": {
        "type": "形式错",
        "rule": "句中没有比较，不用比较级"
      },
      "quickness": {
        "type": "形式错",
        "rule": "-ness 构成名词，不能修饰动词"
      }
    },
    "clues": [
      "修饰 finished → 副词",
      "quick → quickly"
    ],
    "cheatRefs": [
      {
        "g": "副词",
        "rows": [
          0
        ]
      }
    ],
    "parts": [
      {
        "t": "He",
        "c": "subj",
        "label": "主语"
      },
      {
        "t": "finished the work",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "状语位置"
      },
      {
        "t": "and went out to play.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 403,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b4-fua2",
    "pre": "—What do you think of the food in this restaurant?—Delicious! And the waiters treat us ",
    "post": ".",
    "given": "polite",
    "pos": "副词",
    "point": "形容词变副词",
    "subPoints": [
      "修饰实义动词"
    ],
    "pointOptions": [
      "形容词变副词",
      "修饰实义动词",
      "系动词后接形容词",
      "副词比较级 / 最高级"
    ],
    "pointHint": "修饰动词 treat——polite 变副词，怎么变？",
    "icptWhy": "空格说明服务员招待客人招待得怎么样——修饰的是动作。想想：修饰实义动词，该站什么词性的词？",
    "answer": "politely",
    "wrong": {
      "polite": {
        "type": "形式错",
        "rule": "修饰动词 treat 要用副词 politely"
      },
      "impolite": {
        "type": "形式错",
        "rule": "与夸奖服务员矛盾"
      },
      "more politely": {
        "type": "形式错",
        "rule": "句中没有比较，不用比较级"
      }
    },
    "clues": [
      "修饰 treat → 副词",
      "polite → politely"
    ],
    "cheatRefs": [
      {
        "g": "副词",
        "rows": [
          0
        ]
      }
    ],
    "parts": [
      {
        "t": "—What do you think of the food in this restaurant?—Delicious! And the waiters",
        "c": "subj",
        "label": "主语"
      },
      {
        "t": "treat us",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "状语位置"
      },
      {
        "t": ".",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 403,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b4-lv1",
    "pre": "This coat looks ",
    "post": " and the colour fits you well.",
    "given": "nice",
    "pos": "形容词",
    "point": "系动词后接形容词",
    "pointOptions": [
      "系动词后接形容词",
      "形容词变副词",
      "修饰实义动词",
      "比较级"
    ],
    "pointHint": "look 在这里是系动词，后面接形容词：nice 不再变形。",
    "icptWhy": "空格站在 looks 后面的表语位置、说明大衣穿上来的样子。想想：look 在这儿是动作还是系动词？它后面的词该是什么形？",
    "answer": "nice",
    "wrong": {
      "nicely": {
        "type": "形式错",
        "rule": "look 是系动词，后面接形容词 nice"
      },
      "nicer": {
        "type": "形式错",
        "rule": "句中没有比较对象，不用比较级"
      },
      "well": {
        "type": "形式错",
        "rule": "look 后接形容词说明样子，不用副词 well"
      }
    },
    "clues": [
      "look 系动词 + 形容词",
      "nice 照抄"
    ],
    "cheatRefs": [
      {
        "g": "形容词",
        "rows": [
          0
        ]
      }
    ],
    "parts": [
      {
        "t": "This coat",
        "c": "subj",
        "label": "主语"
      },
      {
        "t": "looks",
        "c": "pred",
        "label": "系动词"
      },
      {
        "blank": true,
        "label": "表语位置"
      },
      {
        "t": "and the colour fits you well.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 404,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b4-adv1",
    "pre": "He shouted ",
    "post": " at his son because he told a lie.",
    "given": "angry",
    "pos": "副词",
    "point": "修饰实义动词",
    "subPoints": [
      "形容词变副词"
    ],
    "pointOptions": [
      "修饰实义动词",
      "形容词变副词",
      "系动词后接形容词",
      "副词比较级 / 最高级"
    ],
    "pointHint": "修饰动词 shouted，angry 变 y 为 i 加 -ly。",
    "icptWhy": "空格说明喊这件事喊得怎么样——修饰的是动作。想想：修饰实义动词，该是形容词还是别的词性的词？",
    "answer": "angrily",
    "wrong": {
      "angry": {
        "type": "形式错",
        "rule": "修饰动词要用副词 angrily"
      },
      "angrier": {
        "type": "形式错",
        "rule": "句中没有比较，不用比较级"
      },
      "anger": {
        "type": "形式错",
        "rule": "anger 是名词，不能修饰动作"
      }
    },
    "clues": [
      "修饰 shouted → 副词",
      "angry → angrily（变 y 为 i 加 -ly）"
    ],
    "cheatRefs": [
      {
        "g": "副词",
        "rows": [
          0
        ]
      }
    ],
    "parts": [
      {
        "t": "He",
        "c": "subj",
        "label": "主语"
      },
      {
        "t": "shouted",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "状语位置"
      },
      {
        "t": "at his son because he told a lie.",
        "c": "adv",
        "label": "对象 + 原因"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 405,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b4-acp1",
    "pre": "—Who draws ",
    "post": " , Tom or Jim?—Jim. He practises every day.",
    "given": "good",
    "pos": "副词",
    "point": "副词比较级 / 最高级",
    "pointOptions": [
      "副词比较级 / 最高级",
      "比较级",
      "最高级",
      "形容词变副词"
    ],
    "pointHint": "修饰动词 draws、又有 than——good 在这里该换成什么级的词形？",
    "icptWhy": "空格修饰画画这个动作，than 把汤姆和吉姆放两边比。想想：修饰动作的词作比较时，good 还拼成 gooder 吗？",
    "answer": "better",
    "wrong": {
      "gooder": {
        "type": "拼写错",
        "rule": "good 的比较级是不规则的 better"
      },
      "good": {
        "type": "形式错",
        "rule": "than 表比较，要用比较级 better"
      },
      "best": {
        "type": "形式错",
        "rule": "两者比较用比较级，不用最高级"
      }
    },
    "clues": [
      "修饰 draws + than → 副词比较级",
      "good → better（不规则）"
    ],
    "cheatRefs": [
      {
        "g": "副词",
        "rows": [
          2
        ]
      }
    ],
    "parts": [
      {
        "t": "—Who draws",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "状语位置"
      },
      {
        "t": " , Tom or Jim?—Jim. He practises every day.",
        "c": "adv",
        "label": "比较对象"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 406,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b4-acp2",
    "pre": "He did his homework ",
    "post": " than before, so the teacher praised him.",
    "given": "careful",
    "pos": "副词",
    "point": "副词比较级 / 最高级",
    "pointOptions": [
      "副词比较级 / 最高级",
      "比较级",
      "形容词变副词",
      "修饰实义动词"
    ],
    "pointHint": "修饰 did his homework、又有 than——多音节副词的比较级怎么搭？",
    "icptWhy": "空格说明做作业做得怎么样、than 又拿他和以前比。想想：修饰动作表示\"更……\"的，是什么词性的词？多音节的词，比较级靠哪条路变出来？",
    "answer": "more carefully",
    "wrong": {
      "carefuller": {
        "type": "拼写错",
        "rule": "carefully 的比较级在前面加 more"
      },
      "careful": {
        "type": "形式错",
        "rule": "修饰动词要用副词，且要与以前比"
      },
      "most carefully": {
        "type": "形式错",
        "rule": "与以前两者比较，用比较级不用最高级"
      }
    },
    "clues": [
      "修饰 did + than → more carefully",
      "careful → more carefully"
    ],
    "cheatRefs": [
      {
        "g": "副词",
        "rows": [
          2
        ]
      }
    ],
    "parts": [
      {
        "t": "He",
        "c": "subj",
        "label": "主语"
      },
      {
        "t": "did his homework",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "状语位置"
      },
      {
        "t": "than before, so the teacher praised him.",
        "c": "adv",
        "label": "比较对象 + 结果"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 406,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b4-plu1",
    "pre": "There are four ",
    "post": " in a year.",
    "given": "season",
    "pos": "名词",
    "point": "单复数（规则）",
    "pointOptions": [
      "单复数（规则）",
      "单复数（不规则）",
      "所有格 · 's/of",
      "派生（名词↔动词↔形容词）"
    ],
    "pointHint": "数词 four > 1，后接复数名词：season 加 -s。",
    "icptWhy": "four 说的是数量、一年有四个，空格站在主语中心词位置。想想：数词大于 1 时名词用什么数？",
    "answer": "seasons",
    "wrong": {
      "season": {
        "type": "形式错",
        "rule": "four 后接复数名词"
      },
      "season's": {
        "type": "拼写错",
        "rule": "'s 是所有格，表复数只加 -s"
      },
      "seasons'": {
        "type": "拼写错",
        "rule": "复数名词不需要撇号"
      }
    },
    "clues": [
      "four → 复数名词",
      "season → seasons"
    ],
    "cheatRefs": [
      {
        "g": "名词",
        "rows": [
          4
        ]
      }
    ],
    "parts": [
      {
        "t": "There are four",
        "c": "pred",
        "label": "There be 句型"
      },
      {
        "blank": true,
        "label": "主语中心词"
      },
      {
        "t": "in a year.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 407,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "名词"
  },
  {
    "id": "b4-plu2",
    "pre": "There are many ",
    "post": " near the hotel. Let's take one to the airport.",
    "given": "taxi",
    "pos": "名词",
    "point": "单复数（规则）",
    "pointOptions": [
      "单复数（规则）",
      "单复数（不规则）",
      "所有格 · 's/of",
      "派生（名词↔动词↔形容词）"
    ],
    "pointHint": "many 后接复数名词；taxi 以元音字母 + y 结尾，只加 -s。",
    "icptWhy": "many 圈出数量不止一辆、后文还说要乘其中一辆。想想：many 后面名词用什么数？taxi 的复数怎么拼？",
    "answer": "taxis",
    "wrong": {
      "taxies": {
        "type": "拼写错",
        "rule": "taxi 元音字母 + y 结尾，复数只加 -s：taxis"
      },
      "taxi": {
        "type": "形式错",
        "rule": "many 后接复数名词"
      },
      "taxi's": {
        "type": "拼写错",
        "rule": "'s 是所有格，表复数只加 -s"
      }
    },
    "clues": [
      "many → 复数名词",
      "taxi → taxis（只加 -s）"
    ],
    "cheatRefs": [
      {
        "g": "名词",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "There are many",
        "c": "pred",
        "label": "There be 句型"
      },
      {
        "blank": true,
        "label": "主语中心词"
      },
      {
        "t": "near the hotel. Let's take one to the airport.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 407,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "名词"
  },
  {
    "id": "b4-irp1",
    "pre": "Look! Two ",
    "post": " are running across the kitchen floor.",
    "given": "mouse",
    "pos": "名词",
    "point": "单复数（不规则）",
    "pointOptions": [
      "单复数（不规则）",
      "单复数（规则）",
      "主格 / 宾格",
      "所有格 · 's/of"
    ],
    "pointHint": "mouse 的复数是不规则变化，数词 two 和谓语 are 都说明复数。怎么拼？",
    "icptWhy": "two 和谓语 are 都说明不止一只，空格站在主语中心词位置。想想：mouse 的复数是加 s 吗？",
    "answer": "mice",
    "wrong": {
      "mouses": {
        "type": "拼写错",
        "rule": "mouse 的复数不规则：mice"
      },
      "mices": {
        "type": "拼写错",
        "rule": "mice 已是复数，不再加 s"
      },
      "mouse": {
        "type": "形式错",
        "rule": "two 和 are 说明主语是复数"
      }
    },
    "clues": [
      "two + are → 复数",
      "mouse → mice（不规则）"
    ],
    "cheatRefs": [
      {
        "g": "名词",
        "rows": [
          4,
          7
        ]
      }
    ],
    "parts": [
      {
        "t": "Look! Two",
        "c": "attrib",
        "label": "定语"
      },
      {
        "blank": true,
        "label": "主语中心词"
      },
      {
        "t": "are running across the kitchen floor.",
        "c": "pred"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 408,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "名词"
  },
  {
    "id": "b4-irp2",
    "pre": "A dog has four ",
    "post": " , but a duck has two.",
    "given": "foot",
    "pos": "名词",
    "point": "单复数（不规则）",
    "pointOptions": [
      "单复数（不规则）",
      "单复数（规则）",
      "所有格 · 's/of",
      "派生（名词↔动词↔形容词）"
    ],
    "pointHint": "foot 的复数是不规则变化，数词 four 说明复数。怎么拼？",
    "icptWhy": "four 圈出数量、说的是狗的四只脚。想想：foot 的复数是加 s 吗？",
    "answer": "feet",
    "wrong": {
      "foots": {
        "type": "拼写错",
        "rule": "foot 的复数不规则：feet"
      },
      "feets": {
        "type": "拼写错",
        "rule": "feet 已是复数，不再加 s"
      },
      "foot": {
        "type": "形式错",
        "rule": "four 后接复数名词"
      }
    },
    "clues": [
      "four → 复数",
      "foot → feet（不规则）"
    ],
    "cheatRefs": [
      {
        "g": "名词",
        "rows": [
          4,
          7
        ]
      }
    ],
    "parts": [
      {
        "t": "A dog",
        "c": "subj",
        "label": "主语"
      },
      {
        "t": "has four",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "宾语中心词"
      },
      {
        "t": " , but a duck has two.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 408,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "名词"
  },
  {
    "id": "b4-pos1",
    "pre": "The teacher is checking the ",
    "post": " homework in the office.",
    "given": "students",
    "pos": "名词",
    "point": "所有格 · 's/of",
    "pointOptions": [
      "所有格 · 's/of",
      "单复数（规则）",
      "形容词性物主",
      "名词性物主"
    ],
    "pointHint": "复数名词的所有格：撇号加在词尾 s 的前面还是后面？",
    "icptWhy": "空格后面跟着名词 homework——它说明作业属于谁，students 本身已是复数。想想：复数名词的某某的，撇号该加在哪儿？",
    "answer": "students'",
    "wrong": {
      "students": {
        "type": "形式错",
        "rule": "撇号不能丢——homework 是学生们的"
      },
      "student's": {
        "type": "形式错",
        "rule": "students 是复数，所有格在 s 后加撇号"
      },
      "student": {
        "type": "形式错",
        "rule": "题面给的是复数 students，说明作业属于全班"
      }
    },
    "clues": [
      "复数名词 + ' → 所有格",
      "students → students'"
    ],
    "cheatRefs": [
      {
        "g": "名词",
        "rows": [
          8
        ]
      }
    ],
    "parts": [
      {
        "t": "The teacher",
        "c": "subj",
        "label": "主语"
      },
      {
        "t": "is checking the",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "定语位置"
      },
      {
        "t": "homework in the office.",
        "c": "obj"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 409,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "名词"
  },
  {
    "id": "b4-t1",
    "pre": "We ",
    "post": " a short rest after lunch every day.",
    "given": "have",
    "pos": "动词",
    "point": "一般现在时",
    "pointOptions": [
      "一般现在时",
      "三单（主谓一致）",
      "现在进行时",
      "一般过去时"
    ],
    "pointHint": "every day 表平日的习惯，用一般现在时；we 是复数，动词用原形。",
    "icptWhy": "every day 说的是天天如此的习惯，主语 we 又是复数，空格站在谓语位置。想想：这时站在谓语位置的词要变形吗？",
    "answer": "have",
    "wrong": {
      "has": {
        "type": "形式错",
        "rule": "we 是复数，动词用原形"
      },
      "had": {
        "type": "形式错",
        "rule": "every day 表习惯，不用过去式"
      },
      "having": {
        "type": "形式错",
        "rule": "这里缺谓语动词，不能用 -ing 形式"
      }
    },
    "clues": [
      "every day → 一般现在时",
      "we 复数 → have 原形"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "We",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": " a short rest after lunch every day.",
        "c": "obj"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 410,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b4-t2",
    "pre": "—Where ",
    "post": " your cousin study?—In a school near our home.",
    "given": "do",
    "pos": "动词",
    "point": "一般现在时",
    "pointOptions": [
      "一般现在时",
      "三单（主谓一致）",
      "现在进行时",
      "情态动词后接原形"
    ],
    "pointHint": "主语 your cousin 是三单——特殊疑问句里 do 该用哪个形式？",
    "icptWhy": "主语是第三人称单数、问的是平日上学的地方，where 后面的助动词站在空格上。想想：协助提问的这个词该用哪张脸？",
    "answer": "does",
    "wrong": {
      "do": {
        "type": "形式错",
        "rule": "your cousin 是三单，助动词用 does"
      },
      "did": {
        "type": "形式错",
        "rule": "问的是现在的情况，不用过去式"
      },
      "doing": {
        "type": "形式错",
        "rule": "助动词不用 -ing 形式"
      }
    },
    "clues": [
      "特殊疑问句 + 三单主语 → does",
      "study 原形照抄"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "—Where",
        "c": "pred",
        "label": "疑问词"
      },
      {
        "blank": true,
        "label": "助动词位置"
      },
      {
        "t": " your cousin study?—In a school near our home.",
        "c": "obj"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 410,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b4-s1",
    "pre": "Tom's father ",
    "post": " newspapers after dinner every day.",
    "given": "read",
    "pos": "动词",
    "point": "三单（主谓一致）",
    "subPoints": [
      "一般现在时"
    ],
    "pointOptions": [
      "三单（主谓一致）",
      "一般现在时",
      "一般过去时",
      "现在进行时"
    ],
    "pointHint": "主语 Tom's father 是第三人称单数，every day 定了一般现在时，read 加 -s。",
    "icptWhy": "主语是第三人称单数、every day 说的是天天如此的习惯。想想：这时候谓语位置的词，尾巴该怎么变？",
    "answer": "reads",
    "wrong": {
      "read": {
        "type": "形式错",
        "rule": "主语三单，动词要加 -s"
      },
      "readed": {
        "type": "拼写错",
        "rule": "read 的三单形式是 reads"
      },
      "reading": {
        "type": "形式错",
        "rule": "这里缺谓语动词，不能用 -ing 形式"
      }
    },
    "clues": [
      "主语三单 → 动词加 -s",
      "read → reads"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          2
        ]
      }
    ],
    "parts": [
      {
        "t": "Tom's father",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": " newspapers after dinner every day.",
        "c": "obj"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 411,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b4-s2",
    "pre": "My cousin ",
    "post": " to school by bike because her home is far away.",
    "given": "go",
    "pos": "动词",
    "point": "三单（主谓一致）",
    "subPoints": [
      "一般现在时"
    ],
    "pointOptions": [
      "三单（主谓一致）",
      "一般现在时",
      "一般过去时",
      "现在进行时"
    ],
    "pointHint": "主语 my cousin 是第三人称单数，go 以 o 结尾加 -es。",
    "icptWhy": "主语是第三人称单数、句子说的是每天上学的常态。想想：这时候谓语位置的词，尾巴该怎么变？go 以什么字母结尾？",
    "answer": "goes",
    "wrong": {
      "go": {
        "type": "形式错",
        "rule": "主语三单，动词要加 -es"
      },
      "gos": {
        "type": "拼写错",
        "rule": "go 以 o 结尾，加 -es：goes"
      },
      "going": {
        "type": "形式错",
        "rule": "这里缺谓语动词，不能用 -ing 形式"
      }
    },
    "clues": [
      "主语三单 → 动词加 -es",
      "go → goes"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          2
        ]
      }
    ],
    "parts": [
      {
        "t": "My cousin",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": " to school by bike because her home is far away.",
        "c": "adv",
        "label": "方式 + 原因"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 411,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b4-p2",
    "pre": "I ",
    "post": " my room and washed my clothes yesterday afternoon.",
    "given": "clean",
    "pos": "动词",
    "point": "一般过去时",
    "pointOptions": [
      "一般过去时",
      "一般现在时",
      "过去分词（被动 / 完成）",
      "过去进行时"
    ],
    "pointHint": "yesterday afternoon 是过去的时间，动词用过去式：clean 加 -ed。",
    "icptWhy": "yesterday afternoon 把打扫钉在过去，后半句 washed 也是过去式。想想：空格里的词该用什么形式？",
    "answer": "cleaned",
    "wrong": {
      "clean": {
        "type": "形式错",
        "rule": "yesterday afternoon 表过去，动词加 -ed"
      },
      "cleans": {
        "type": "形式错",
        "rule": "昨天下午的事不用一般现在时"
      },
      "cleaning": {
        "type": "形式错",
        "rule": "这里缺谓语动词，不能用 -ing 形式"
      }
    },
    "clues": [
      "yesterday afternoon → 一般过去时",
      "clean → cleaned"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "I",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": " my room and washed my clothes yesterday afternoon.",
        "c": "obj"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 412,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b4-p5",
    "pre": "We ",
    "post": " a good time at my grandmother's home last summer.",
    "given": "have",
    "pos": "动词",
    "point": "一般过去时",
    "pointOptions": [
      "一般过去时",
      "一般现在时",
      "过去分词（被动 / 完成）",
      "过去进行时"
    ],
    "pointHint": "last summer 把动作定在过去；have 的过去式不规则——怎么拼？",
    "icptWhy": "last summer 定了时间在过去、说的是那次玩得开心，空格是主句的谓语。想想：have 的过去式怎么拼？",
    "answer": "had",
    "wrong": {
      "haved": {
        "type": "拼写错",
        "rule": "have 的过去式不规则：had"
      },
      "have": {
        "type": "形式错",
        "rule": "last summer 表过去，不用原形"
      },
      "has": {
        "type": "形式错",
        "rule": "过去的事不用一般现在时"
      }
    },
    "clues": [
      "last summer → 一般过去时",
      "have → had"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "We",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": " a good time at my grandmother's home last summer.",
        "c": "obj"
      }
    ],
    "hard": true,
    "diagram": {
      "subj": "We",
      "blank": "had",
      "blankLabel": "谓语位置（不规则过去式）",
      "why": "last summer 表明动作发生在过去，主句缺谓语；have 的过去式是不规则的 had。"
    },
    "difficulty": "中考",
    "variantGroup": 412,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b4-n2",
    "pre": "Look! The boys ",
    "post": " basketball on the playground.",
    "given": "play",
    "pos": "动词",
    "point": "现在进行时",
    "pointOptions": [
      "现在进行时",
      "一般现在时",
      "过去进行时",
      "一般过去时"
    ],
    "pointHint": "Look! 提示动作此刻正在进行：are + playing。",
    "icptWhy": "句首的 Look! 是此刻正看着的信号，主语 the boys 又是复数。想想：be 该用哪个？play 的 -ing 怎么拼？",
    "answer": "are playing",
    "wrong": {
      "play": {
        "type": "形式错",
        "rule": "缺了 are，表达不了进行"
      },
      "plays": {
        "type": "形式错",
        "rule": "Look! 提示动作正在进行，用现在进行时"
      },
      "are play": {
        "type": "形式错",
        "rule": "进行时 be 之后要用 -ing 形式"
      }
    },
    "clues": [
      "Look! → 现在进行时",
      "play → are playing"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "Look! The boys",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": " basketball on the playground.",
        "c": "obj"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 413,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b4-n1",
    "pre": "—Where is your father, Linda?—He ",
    "post": " the car in front of the house.",
    "given": "wash",
    "pos": "动词",
    "point": "现在进行时",
    "pointOptions": [
      "现在进行时",
      "一般现在时",
      "过去进行时",
      "一般过去时"
    ],
    "pointHint": "问句在找爸爸——他此刻正洗着车：is + washing。",
    "icptWhy": "Where is 问的是此刻在哪、正在做什么，空格是答句的谓语。想想：进行时的两块积木是什么？",
    "answer": "is washing",
    "wrong": {
      "washes": {
        "type": "形式错",
        "rule": "答句说的是此刻正在做的事，用现在进行时"
      },
      "washed": {
        "type": "形式错",
        "rule": "此刻正发生，不用过去式"
      },
      "is wash": {
        "type": "形式错",
        "rule": "进行时 be 之后要用 -ing 形式"
      }
    },
    "clues": [
      "此刻场景 → 现在进行时",
      "wash → is washing"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "—Where is your father, Linda?—He",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": " the car in front of the house.",
        "c": "obj"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 413,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b4-fut1",
    "pre": "—What are you going to be when you grow up?—I ",
    "post": " a doctor like my mother.",
    "given": "be",
    "pos": "动词",
    "point": "一般将来时",
    "pointOptions": [
      "一般将来时",
      "一般现在时",
      "现在进行时",
      "情态动词后接原形"
    ],
    "pointHint": "谈长大后的打算：am going to + be。",
    "icptWhy": "问句问的是长大以后的志向——将来的打算，主语又是 I。想想：打算做某事，将来时用哪副积木？",
    "answer": "am going to be",
    "wrong": {
      "be": {
        "type": "形式错",
        "rule": "缺了 am going to，表达不了打算"
      },
      "will is": {
        "type": "形式错",
        "rule": "will 之后接动词原形 be"
      },
      "was": {
        "type": "形式错",
        "rule": "将来的志向不用过去式"
      }
    },
    "clues": [
      "长大后的打算 → am going to",
      "be 照抄"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          4
        ]
      }
    ],
    "parts": [
      {
        "t": "—What are you going to be when you grow up?—I",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": " a doctor like my mother.",
        "c": "obj",
        "label": "表语中心词"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 414,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b4-fut2",
    "pre": "Don't worry about your son. I ",
    "post": " after him while you're away.",
    "given": "look",
    "pos": "动词",
    "point": "一般将来时",
    "pointOptions": [
      "一般将来时",
      "一般现在时",
      "现在进行时",
      "情态动词后接原形"
    ],
    "pointHint": "答应别人的事还没发生：will + look。",
    "icptWhy": "你不在的这段时间还没到——照顾孩子是将来的承诺，空格是主句的谓语。想想：将来的动作用什么形式？",
    "answer": "will look",
    "wrong": {
      "look": {
        "type": "形式错",
        "rule": "承诺的是将来的事，缺 will"
      },
      "looked": {
        "type": "形式错",
        "rule": "还没发生，不用过去式"
      },
      "will looking": {
        "type": "形式错",
        "rule": "will 之后接动词原形"
      }
    },
    "clues": [
      "将来的承诺 → will look",
      "look after 照顾"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          4
        ]
      }
    ],
    "parts": [
      {
        "t": "Don't worry about your son. I",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": " after him while you're away.",
        "c": "adv",
        "label": "时间从句"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 414,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b4-fut4",
    "pre": "A new park ",
    "post": " in our town next year.",
    "given": "build",
    "pos": "动词",
    "point": "一般将来时",
    "subPoints": [
      "过去分词（被动 / 完成）"
    ],
    "pointOptions": [
      "一般将来时",
      "过去分词（被动 / 完成）",
      "一般现在时",
      "现在进行时"
    ],
    "pointHint": "公园是被建的、时间是明年：will + be + built。",
    "icptWhy": "公园自己不会盖自己——它被建起，next year 又把时间放到明年，空格是谓语。想想：被动的将来式该怎么拼？build 的分词怎么写？",
    "answer": "will be built",
    "wrong": {
      "will builds": {
        "type": "形式错",
        "rule": "公园是被建的，要用被动"
      },
      "will be build": {
        "type": "形式错",
        "rule": "被动 be 之后要用过去分词 built"
      },
      "is built": {
        "type": "形式错",
        "rule": "next year 表将来，be 的将来式是 will be"
      }
    },
    "clues": [
      "next year → 将来",
      "被动 → will be built（不规则分词）"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          4,
          6
        ]
      }
    ],
    "parts": [
      {
        "t": "A new park",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": " in our town next year.",
        "c": "adv"
      }
    ],
    "hard": true,
    "diagram": {
      "subj": "a new park",
      "blank": "will be built",
      "blankLabel": "谓语位置（将来被动）",
      "why": "主语 park 是被建的对象，next year 定了将来；被动的将来式 will + be + 过去分词：will be built。"
    },
    "difficulty": "中考",
    "variantGroup": 415,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b4-pa1",
    "pre": "My brother ",
    "post": " games while I was doing my homework.",
    "given": "play",
    "pos": "动词",
    "point": "过去进行时",
    "pointOptions": [
      "过去进行时",
      "一般过去时",
      "现在进行时",
      "过去分词（被动 / 完成）"
    ],
    "pointHint": "while 引出两件同时进行的事：was + playing。",
    "icptWhy": "while I was doing 把两件事放在同一个过去时刻——弟弟那时正玩着。想想：过去某刻正在进行的动作，用什么形式？",
    "answer": "was playing",
    "wrong": {
      "played": {
        "type": "形式错",
        "rule": "while 强调当时正在进行，用过去进行时"
      },
      "is playing": {
        "type": "形式错",
        "rule": "事情发生在过去，be 用 was"
      },
      "was play": {
        "type": "形式错",
        "rule": "be 之后要用 -ing 形式"
      }
    },
    "clues": [
      "while + was doing → 过去进行时",
      "play → was playing"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          5
        ]
      }
    ],
    "parts": [
      {
        "t": "My brother",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": " games while I was doing my homework.",
        "c": "obj",
        "label": "宾语 + 时间从句"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 416,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b4-pa2",
    "pre": "While we ",
    "post": " about the trip, Mum came in with some tea.",
    "given": "talk",
    "pos": "动词",
    "point": "过去进行时",
    "pointOptions": [
      "过去进行时",
      "一般过去时",
      "现在进行时",
      "过去分词（被动 / 完成）"
    ],
    "pointHint": "was/were + doing 表示那时正谈着；主语 we 用 were。",
    "icptWhy": "Mum came in 打断了另一件事——谈论在那会儿正进行着，主语又是 we。想想：be 该用哪个形式？",
    "answer": "were talking",
    "wrong": {
      "talked": {
        "type": "形式错",
        "rule": "came in 打断的是正在进行的动作，用过去进行时"
      },
      "are talking": {
        "type": "形式错",
        "rule": "事情发生在过去，be 用 were"
      },
      "were talk": {
        "type": "形式错",
        "rule": "be 之后要用 -ing 形式"
      }
    },
    "clues": [
      "while + 过去动作 → 过去进行时",
      "talk → were talking"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          5
        ]
      }
    ],
    "parts": [
      {
        "t": "While we",
        "c": "subj",
        "label": "从句主语"
      },
      {
        "blank": true,
        "label": "从句谓语位置"
      },
      {
        "t": " about the trip, Mum came in with some tea.",
        "c": "adv",
        "label": "主句"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 416,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b4-pp1",
    "pre": "The school gate ",
    "post": " at ten every evening.",
    "given": "lock",
    "pos": "动词",
    "point": "过去分词（被动 / 完成）",
    "pointOptions": [
      "过去分词（被动 / 完成）",
      "一般现在时",
      "一般过去时",
      "现在进行时"
    ],
    "pointHint": "大门是被锁的：is + locked 构成被动。",
    "icptWhy": "大门自己不会上锁——它被人锁上，every evening 说的是天天如此的常态。想想：被怎么样，谓语位置的词该站成什么形？",
    "answer": "is locked",
    "wrong": {
      "locks": {
        "type": "形式错",
        "rule": "大门是被锁的，要用被动"
      },
      "locked": {
        "type": "形式错",
        "rule": "缺了 is，被动骨架不完整"
      },
      "is lock": {
        "type": "形式错",
        "rule": "被动 be 之后要用过去分词 locked"
      }
    },
    "clues": [
      "the gate 被 lock → 被动 is locked",
      "lock → locked"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          6
        ]
      }
    ],
    "parts": [
      {
        "t": "The school gate",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": " at ten every evening.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 417,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b4-pp2",
    "pre": "My parents ",
    "post": " each other for twenty years.",
    "given": "know",
    "pos": "动词",
    "point": "过去分词（被动 / 完成）",
    "pointOptions": [
      "过去分词（被动 / 完成）",
      "一般过去时",
      "现在进行时",
      "一般现在时"
    ],
    "pointHint": "for twenty years 表从过去延续到现在，用完成时：have + known。",
    "icptWhy": "for twenty years 说的是相识从二十年前一直延续到现在，空格是谓语。想想：表达延续到现在的事用什么时态？know 的分词怎么拼？",
    "answer": "have known",
    "wrong": {
      "have knew": {
        "type": "形式错",
        "rule": "完成时 have 之后要用过去分词 known"
      },
      "knew": {
        "type": "形式错",
        "rule": "for twenty years 要用完成时"
      },
      "have know": {
        "type": "形式错",
        "rule": "完成时 have 之后要用过去分词"
      }
    },
    "clues": [
      "for + 时段 → 现在完成时",
      "know → have known"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          6
        ]
      }
    ],
    "parts": [
      {
        "t": "My parents",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": " each other for twenty years.",
        "c": "obj",
        "label": "宾语 + 时间状语"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 417,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b4-pp3",
    "pre": "The 2022 Winter Olympic Games ",
    "post": " in Beijing.",
    "given": "hold",
    "pos": "动词",
    "point": "过去分词（被动 / 完成）",
    "pointOptions": [
      "过去分词（被动 / 完成）",
      "一般过去时",
      "现在进行时",
      "一般现在时"
    ],
    "pointHint": "冬奥会是被举办的；主语复数、2022 是过去：were + held。",
    "icptWhy": "冬奥会自己不会办自己——它被举办，2022 把时间定在过去、Games 是复数。想想：被动的 be 该用哪个形式？hold 的分词怎么拼？",
    "answer": "were held",
    "wrong": {
      "were holded": {
        "type": "拼写错",
        "rule": "hold 的过去分词不规则：held"
      },
      "was held": {
        "type": "形式错",
        "rule": "Games 是复数，be 用 were"
      },
      "held": {
        "type": "形式错",
        "rule": "缺了 were，被动骨架不完整"
      }
    },
    "clues": [
      "2022 + 被动 → were held",
      "hold → held"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          6
        ]
      }
    ],
    "parts": [
      {
        "t": "The 2022 Winter Olympic Games",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": " in Beijing.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 417,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b4-pp5",
    "pre": "The windows of our classroom ",
    "post": " once a week, so they always look bright.",
    "given": "clean",
    "pos": "动词",
    "point": "过去分词（被动 / 完成）",
    "subPoints": [
      "一般现在时"
    ],
    "pointOptions": [
      "过去分词（被动 / 完成）",
      "一般现在时",
      "现在进行时",
      "一般过去时"
    ],
    "pointHint": "窗户是被擦的，once a week 定了一般现在时：are + cleaned。",
    "icptWhy": "窗户自己不会擦自己——它们被擦干净，once a week 又把时态定在现在，主语 windows 是复数。想想：被动加一般现在，谓语该怎么拼？",
    "answer": "are cleaned",
    "wrong": {
      "are clean": {
        "type": "形式错",
        "rule": "被动 be 之后要用过去分词 cleaned"
      },
      "cleaned": {
        "type": "形式错",
        "rule": "缺了 are，被动骨架不完整"
      },
      "is cleaned": {
        "type": "形式错",
        "rule": "windows 是复数，be 用 are"
      }
    },
    "clues": [
      "once a week → 一般现在时",
      "被动 → are + cleaned"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          6,
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "The windows of our classroom",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": " once a week, so they always look bright.",
        "c": "adv"
      }
    ],
    "hard": true,
    "diagram": {
      "subj": "the windows",
      "blank": "are cleaned",
      "blankLabel": "谓语位置（一般现在被动）",
      "why": "主语 windows 是被擦的对象，once a week 定了一般现在、复数定 are；被动 be + 过去分词：are cleaned。"
    },
    "difficulty": "中考",
    "variantGroup": 418,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b4-mod1",
    "pre": "—Must I ",
    "post": " the work before Friday?—No, you needn't. You may hand it in next Monday.",
    "given": "finish",
    "pos": "动词",
    "point": "情态动词后接原形",
    "pointOptions": [
      "情态动词后接原形",
      "三单（主谓一致）",
      "动名词作宾语",
      "不定式作宾语"
    ],
    "pointHint": "must 之后动词一律用原形。",
    "icptWhy": "must 已站在空格前面，后面跟着的动词是这句话真正的谓语。想想：情态动词后面的动词要变尾巴吗？",
    "answer": "finish",
    "wrong": {
      "finishes": {
        "type": "形式错",
        "rule": "must 后接动词原形"
      },
      "finished": {
        "type": "形式错",
        "rule": "must 后接动词原形，不加 -ed"
      },
      "finishing": {
        "type": "形式错",
        "rule": "must 后接动词原形，不用 -ing"
      }
    },
    "clues": [
      "must + 原形",
      "finish 照抄"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          0
        ]
      }
    ],
    "parts": [
      {
        "t": "—Must I",
        "c": "pred",
        "label": "情态动词"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": " the work before Friday?—No, you needn't. You may hand it in next Monday.",
        "c": "obj"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 419,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b4-pro1",
    "pre": "Look at those monkeys in the mountain. Let's go and feed ",
    "post": ".",
    "given": "they",
    "pos": "代词",
    "point": "主格 / 宾格",
    "pointOptions": [
      "主格 / 宾格",
      "形容词性物主",
      "名词性物主",
      "反身代词"
    ],
    "pointHint": "feed 是动词、后面的猴子是动作的对象——they 要变成哪一格？",
    "icptWhy": "空格站在动词 feed 后面、是被喂的对象。想想：动词后面的人称代词用主格还是宾格？",
    "answer": "them",
    "wrong": {
      "they": {
        "type": "形式错",
        "rule": "动词后面要用宾格 them"
      },
      "their": {
        "type": "形式错",
        "rule": "their 是它们的，后面还得接名词"
      },
      "theirs": {
        "type": "形式错",
        "rule": "theirs 是名词性物主代词，此处是动作对象"
      }
    },
    "clues": [
      "动词 feed 后 → 宾格",
      "they → them"
    ],
    "cheatRefs": [
      {
        "g": "代词",
        "rows": [
          0,
          1
        ]
      }
    ],
    "parts": [
      {
        "t": "Look at those monkeys in the mountain. Let's go and feed",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "宾语位置"
      },
      {
        "t": ".",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 420,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "代词"
  },
  {
    "id": "b4-pw1",
    "pre": "My sister is a nurse, and ",
    "post": " hospital is near our home.",
    "given": "she",
    "pos": "代词",
    "point": "形容词性物主",
    "pointOptions": [
      "形容词性物主",
      "名词性物主",
      "主格 / 宾格",
      "反身代词"
    ],
    "pointHint": "后面跟着名词 hospital——\"她的\"后面带了名词，该用哪一类物主代词？she 要变成什么形？",
    "icptWhy": "空格后面紧跟着名词 hospital——它说明医院归谁工作。想想：名词前面的物主代词用哪一种？",
    "answer": "her",
    "wrong": {
      "she": {
        "type": "形式错",
        "rule": "主格 she 不能直接修饰名词"
      },
      "hers": {
        "type": "形式错",
        "rule": "hers 后面不接名词，这里后面有 hospital"
      },
      "herself": {
        "type": "形式错",
        "rule": "herself 是反身代词，此处是她的医院"
      }
    },
    "clues": [
      "名词 hospital 前 → 形容词性物主",
      "she → her"
    ],
    "cheatRefs": [
      {
        "g": "代词",
        "rows": [
          2
        ]
      }
    ],
    "parts": [
      {
        "t": "My sister is a nurse, and",
        "c": "pred",
        "label": "前句"
      },
      {
        "blank": true,
        "label": "定语位置"
      },
      {
        "t": "hospital is near our home.",
        "c": "obj",
        "label": "主语中心词"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 421,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "代词"
  },
  {
    "id": "b4-nw1",
    "pre": "This red skirt on the bed is ",
    "post": ". She bought it yesterday.",
    "given": "she",
    "pos": "代词",
    "point": "名词性物主",
    "pointOptions": [
      "名词性物主",
      "形容词性物主",
      "主格 / 宾格",
      "反身代词"
    ],
    "pointHint": "后面没有名词——\"她的裙子\"这个\"她的\"该用哪一类物主代词？she 要变成什么形？",
    "icptWhy": "空格站在 is 后面收尾、后面不再跟名词。想想：后面没名词时，她的该用哪种物主代词？",
    "answer": "hers",
    "wrong": {
      "her": {
        "type": "形式错",
        "rule": "her 后面必须跟名词，此处后面没有名词"
      },
      "she": {
        "type": "形式错",
        "rule": "此处说的是裙子的归属，要用物主代词"
      },
      "herself": {
        "type": "形式错",
        "rule": "herself 是反身代词，此处是物主"
      }
    },
    "clues": [
      "后面无名词 → 名词性物主",
      "she → hers"
    ],
    "cheatRefs": [
      {
        "g": "代词",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "This red skirt on the bed is",
        "c": "pred",
        "label": "主系表"
      },
      {
        "blank": true,
        "label": "表语位置"
      },
      {
        "t": ". She bought it yesterday.",
        "c": "pred"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 422,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "代词"
  },
  {
    "id": "b4-rf1",
    "pre": "Be careful with the knife, or you'll cut ",
    "post": ".",
    "given": "you",
    "pos": "代词",
    "point": "反身代词",
    "pointOptions": [
      "反身代词",
      "主格 / 宾格",
      "形容词性物主",
      "名词性物主"
    ],
    "pointHint": "拿刀的和可能被划伤的是同一个人——you 该变成哪一类代词的什么形？",
    "icptWhy": "拿着刀的是你、可能被划到的也是你——主语和空格指的是同一个人。想想：这时候宾语用什么代词？",
    "answer": "yourself",
    "wrong": {
      "you": {
        "type": "形式错",
        "rule": "主语宾语同指一人，要用反身代词 yourself"
      },
      "your": {
        "type": "形式错",
        "rule": "your 是形容词性物主代词，此处是 cut 的宾语"
      },
      "yours": {
        "type": "形式错",
        "rule": "yours 是名词性物主代词，此处是被割到的对象"
      }
    },
    "clues": [
      "主语宾语同指一人 → 反身代词",
      "you → yourself"
    ],
    "cheatRefs": [
      {
        "g": "代词",
        "rows": [
          4
        ]
      }
    ],
    "parts": [
      {
        "t": "Be careful with the knife, or you'll cut",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "宾语位置"
      },
      {
        "t": ".",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 423,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "代词"
  },
  {
    "id": "b4-num1",
    "pre": "Our country celebrated its ",
    "post": " birthday in 2019.",
    "given": "seventy",
    "pos": "数词",
    "point": "基数词变序数词",
    "pointOptions": [
      "基数词变序数词",
      "the + 序数词表\"第几\"",
      "单复数（规则）",
      "一般过去时"
    ],
    "pointHint": "第几十个生日用序数词；seventy 变 y 为 i 加 -eth。",
    "icptWhy": "空格后面是 birthday——过的是第几十个生日。想想：seventy 的序数词怎么拼？",
    "answer": "seventieth",
    "wrong": {
      "seventy": {
        "type": "形式错",
        "rule": "表第几十个要用序数词"
      },
      "seventyth": {
        "type": "拼写错",
        "rule": "变 y 为 i 加 -eth：seventieth"
      },
      "seventeen": {
        "type": "形式错",
        "rule": "seventeen 是十七，不是第七十"
      }
    },
    "clues": [
      "第几十个生日 → 序数词",
      "seventy → seventieth"
    ],
    "cheatRefs": [
      {
        "g": "数词",
        "rows": [
          0,
          2
        ]
      }
    ],
    "parts": [
      {
        "t": "Our country",
        "c": "subj",
        "label": "主语"
      },
      {
        "t": "celebrated its",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "定语位置"
      },
      {
        "t": "birthday in 2019.",
        "c": "obj"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 424,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "数词"
  },
  {
    "id": "b4-nx1",
    "pre": "My home is on the ",
    "post": " floor, so I often take the lift.",
    "given": "twelve",
    "pos": "数词",
    "point": "the + 序数词表\"第几\"",
    "pointOptions": [
      "the + 序数词表\"第几\"",
      "基数词变序数词",
      "比较级",
      "单复数（规则）"
    ],
    "pointHint": "the + 序数词表\"第十二层\"——twelve 的序数词是特殊拼法（ve 变 f 加 th）。",
    "icptWhy": "the 已站在空格前、后面跟着单数 floor——楼层数排第几。想想：twelve 的序数词怎么拼？",
    "answer": "twelfth",
    "wrong": {
      "twelve": {
        "type": "形式错",
        "rule": "the 后表第几要用序数词"
      },
      "twelveth": {
        "type": "拼写错",
        "rule": "twelve 的序数词是 twelfth，不是 twelveth"
      },
      "twentieth": {
        "type": "形式错",
        "rule": "twentieth 是第二十，不是第十二"
      }
    },
    "clues": [
      "the + 第几 → 序数词",
      "twelve → twelfth"
    ],
    "cheatRefs": [
      {
        "g": "数词",
        "rows": [
          0,
          2
        ]
      }
    ],
    "parts": [
      {
        "t": "My home is on the",
        "c": "pred",
        "label": "主系表"
      },
      {
        "blank": true,
        "label": "定语位置"
      },
      {
        "t": "floor, so I often take the lift.",
        "c": "adv",
        "label": "表语中心词 + 结果"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 425,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "数词"
  },
  {
    "id": "b4-neg1",
    "pre": "Click this button, and the picture ",
    "post": " at once.",
    "given": "appear",
    "pos": "动词",
    "point": "un- / in- / dis-",
    "subPoints": [
      "三单（主谓一致）"
    ],
    "pointOptions": [
      "un- / in- / dis-",
      "派生（名词↔动词↔形容词）",
      "三单（主谓一致）",
      "情态动词后接原形"
    ],
    "pointHint": "按了按钮图就不见了：appear 前加否定前缀 dis-，主语单数再加 -s。",
    "icptWhy": "点按钮的效果是图从屏幕上不见——空格是主语 picture 的谓语。想想：不见了，appear 前面该添什么？主语是单数还是复数？",
    "answer": "disappears",
    "wrong": {
      "appears": {
        "type": "形式错",
        "rule": "与图不见了矛盾，要加否定前缀 dis-"
      },
      "disappear": {
        "type": "形式错",
        "rule": "主语 picture 是单数，动词要加 -s"
      },
      "disappearing": {
        "type": "形式错",
        "rule": "这里缺谓语动词，不能用 -ing 形式"
      }
    },
    "clues": [
      "语境反义 → 否定前缀",
      "appear → disappears"
    ],
    "cheatRefs": [
      {
        "g": "否定前缀",
        "rows": [
          0
        ]
      }
    ],
    "parts": [
      {
        "t": "Click this button, and the picture",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": " at once.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 426,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b4-g1",
    "pre": "Do you enjoy ",
    "post": " novels in your free time?",
    "given": "read",
    "pos": "动词",
    "point": "动名词作宾语",
    "pointOptions": [
      "动名词作宾语",
      "介词后 doing",
      "不定式作宾语",
      "表目的 to do"
    ],
    "pointHint": "enjoy 之后接什么形式？read 要怎么变？",
    "icptWhy": "enjoy 已站在空格前面——享受的就是后面这件事。想想：enjoy 后面的动词要以什么形式出现？",
    "answer": "reading",
    "wrong": {
      "read": {
        "type": "形式错",
        "rule": "enjoy 后接 doing"
      },
      "to read": {
        "type": "形式错",
        "rule": "enjoy 不接 to do，接 doing"
      },
      "reads": {
        "type": "形式错",
        "rule": "enjoy 后接 doing"
      }
    },
    "clues": [
      "enjoy + doing",
      "read → reading"
    ],
    "cheatRefs": [
      {
        "g": "非谓语",
        "rows": [
          0
        ]
      }
    ],
    "parts": [
      {
        "t": "Do you enjoy",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "宾语位置"
      },
      {
        "t": " novels in your free time?",
        "c": "obj",
        "label": "动名词的宾语"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 427,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b4-pur1",
    "pre": "We got there early ",
    "post": " the first show of the film.",
    "given": "see",
    "pos": "动词",
    "point": "表目的 to do",
    "pointOptions": [
      "表目的 to do",
      "不定式作宾语",
      "动名词作宾语",
      "介词后 doing"
    ],
    "pointHint": "早到是为了看第一场：表目的用 to do。",
    "icptWhy": "早到和看第一场是两件事——前面一件是手段、后面一件是目的。想想：说明为了做什么，动词前该加什么？",
    "answer": "to see",
    "wrong": {
      "see": {
        "type": "形式错",
        "rule": "表目的要用 to see"
      },
      "seeing": {
        "type": "形式错",
        "rule": "表目的不用 doing，用 to do"
      },
      "to seeing": {
        "type": "形式错",
        "rule": "to 之后接动词原形"
      }
    },
    "clues": [
      "表目的 → to do",
      "see 照抄"
    ],
    "cheatRefs": [
      {
        "g": "非谓语",
        "rows": [
          1
        ]
      }
    ],
    "parts": [
      {
        "t": "We",
        "c": "subj",
        "label": "主语"
      },
      {
        "t": "got there early",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "目的状语位置"
      },
      {
        "t": " the first show of the film.",
        "c": "obj"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 428,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b4-i1",
    "pre": "—How do you learn English so well?—By ",
    "post": " English songs and films.",
    "given": "watch",
    "pos": "动词",
    "point": "介词后 doing",
    "pointOptions": [
      "介词后 doing",
      "动名词作宾语",
      "不定式作宾语",
      "表目的 to do"
    ],
    "pointHint": "介词 by 之后的动词要用什么形式？watch 要怎么变？",
    "icptWhy": "by 是介词、后面跟着的方式是英语学得好的诀窍。想想：介词后面的动词要以什么形式出现？",
    "answer": "watching",
    "wrong": {
      "watch": {
        "type": "形式错",
        "rule": "介词后接 doing"
      },
      "to watch": {
        "type": "形式错",
        "rule": "介词后不接 to do，接 doing"
      },
      "watched": {
        "type": "形式错",
        "rule": "介词后接 doing"
      }
    },
    "clues": [
      "介词 by + doing",
      "watch → watching"
    ],
    "cheatRefs": [
      {
        "g": "非谓语",
        "rows": [
          2
        ]
      }
    ],
    "parts": [
      {
        "t": "—How do you learn English so well?—By",
        "c": "pred",
        "label": "介词短语"
      },
      {
        "blank": true,
        "label": "介词宾语位置"
      },
      {
        "t": " English songs and films.",
        "c": "obj",
        "label": "动名词的宾语"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 429,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b4-inf1",
    "pre": "The two friends want ",
    "post": " in the same school next year.",
    "given": "study",
    "pos": "动词",
    "point": "不定式作宾语",
    "pointOptions": [
      "不定式作宾语",
      "表目的 to do",
      "动名词作宾语",
      "介词后 doing"
    ],
    "pointHint": "want 之后接 to do——study 怎么放？",
    "icptWhy": "want 已站在空格前面——想的就是后面这件事。想想：want 后面安排的这个动作，该以什么形式出现？",
    "answer": "to study",
    "wrong": {
      "study": {
        "type": "形式错",
        "rule": "want 后接 to do"
      },
      "studying": {
        "type": "形式错",
        "rule": "want 后接 to do，不接 doing"
      },
      "to studying": {
        "type": "形式错",
        "rule": "to 之后接动词原形"
      }
    },
    "clues": [
      "want + to do",
      "study 照抄"
    ],
    "cheatRefs": [
      {
        "g": "非谓语",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "The two friends",
        "c": "subj",
        "label": "主语"
      },
      {
        "t": "want",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "宾语位置"
      },
      {
        "t": " in the same school next year.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 430,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b4-inf2",
    "pre": "After a long talk, they agreed ",
    "post": " the work together.",
    "given": "do",
    "pos": "动词",
    "point": "不定式作宾语",
    "pointOptions": [
      "不定式作宾语",
      "表目的 to do",
      "动名词作宾语",
      "情态动词后接原形"
    ],
    "pointHint": "agree 之后接不定式——do 怎么放？",
    "icptWhy": "agree 已站在空格前面——商量的结果就是一起做这件事。想想：agree 后面商量的这件事，该以什么形式出现？",
    "answer": "to do",
    "wrong": {
      "do": {
        "type": "形式错",
        "rule": "agree 后接 to do"
      },
      "doing": {
        "type": "形式错",
        "rule": "agree 后接 to do，不接 doing"
      },
      "did": {
        "type": "形式错",
        "rule": "agree 后接 to do；过去式也不行"
      }
    },
    "clues": [
      "agree + to do",
      "do 照抄"
    ],
    "cheatRefs": [
      {
        "g": "非谓语",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "After a long talk, they",
        "c": "subj",
        "label": "主语"
      },
      {
        "t": "agreed",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "宾语位置"
      },
      {
        "t": " the work together.",
        "c": "obj"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 430,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b4-der1",
    "pre": "It's a ",
    "post": " day today. Let's go for a picnic.",
    "given": "rain",
    "pos": "形容词",
    "point": "派生（名词↔动词↔形容词）",
    "pointOptions": [
      "派生（名词↔动词↔形容词）",
      "形容词变副词",
      "系动词后接形容词",
      "un- / in- / dis-"
    ],
    "pointHint": "a 后面修饰 day 要形容词——rain 加什么后缀？",
    "icptWhy": "a 圈住了空格、后面还跟着名词 day——它在定语位置描述这天的样子。想想：rain 要变成描述天气\"样子\"的词，该加什么？",
    "answer": "rainy",
    "wrong": {
      "rain": {
        "type": "形式错",
        "rule": "a 后面修饰 day 要形容词 rainy"
      },
      "raining": {
        "type": "形式错",
        "rule": "a 后面的定语要形容词，-ing 形式不行"
      },
      "rains": {
        "type": "形式错",
        "rule": "定语位置要形容词，不是动词三单"
      }
    },
    "clues": [
      "a + day → 形容词",
      "rain → rainy（加 -y）"
    ],
    "cheatRefs": [
      {
        "g": "词性转换",
        "rows": [
          0
        ]
      }
    ],
    "parts": [
      {
        "t": "It's a",
        "c": "pred",
        "label": "主系表"
      },
      {
        "blank": true,
        "label": "定语位置"
      },
      {
        "t": "day today. Let's go for a picnic.",
        "c": "obj",
        "label": "表语中心词"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 431,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "名词"
  },
  {
    "id": "b4-der2",
    "pre": "The ",
    "post": " of the computer has changed the world a lot.",
    "given": "invent",
    "pos": "名词",
    "point": "派生（名词↔动词↔形容词）",
    "pointOptions": [
      "派生（名词↔动词↔形容词）",
      "形容词变副词",
      "过去分词（被动 / 完成）",
      "un- / in- / dis-"
    ],
    "pointHint": "the 后面接名词——invent 要加什么后缀？词尾的 e 要不要留？",
    "icptWhy": "the 已圈定了空格、后面又接了 of 短语——它站的是名词的位置。想想：invent 要变成名词，该加什么？",
    "answer": "invention",
    "wrong": {
      "invent": {
        "type": "形式错",
        "rule": "the 后面要接名词，invent 去 e 加 -ion"
      },
      "invented": {
        "type": "形式错",
        "rule": "the 后面要接名词，过去分词不行"
      },
      "inventing": {
        "type": "形式错",
        "rule": "the 后面要接名词，-ing 形式不行"
      }
    },
    "clues": [
      "the + 名词",
      "invent → invention（去 e 加 -ion）"
    ],
    "cheatRefs": [
      {
        "g": "词性转换",
        "rows": [
          1
        ]
      }
    ],
    "parts": [
      {
        "t": "The",
        "c": "attrib",
        "label": "定语"
      },
      {
        "blank": true,
        "label": "主语中心词"
      },
      {
        "t": "of the computer has changed the world a lot.",
        "c": "pred",
        "label": "of 短语 + 谓语"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 431,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b4-der3",
    "pre": "He misses his hometown, and the ",
    "post": " in his eyes tells us everything.",
    "given": "sad",
    "pos": "名词",
    "point": "派生（名词↔动词↔形容词）",
    "pointOptions": [
      "派生（名词↔动词↔形容词）",
      "形容词变副词",
      "系动词后接形容词",
      "un- / in- / dis-"
    ],
    "pointHint": "the 后面接名词——sad 加什么后缀？",
    "icptWhy": "the 已圈定了空格、后面又跟着 in his eyes——它站的是名词的位置。想想：sad 要变成名词，该加什么？",
    "answer": "sadness",
    "wrong": {
      "sad": {
        "type": "形式错",
        "rule": "the 后面要接名词，sad 加 -ness"
      },
      "sadly": {
        "type": "形式错",
        "rule": "the 后面要接名词，副词不行"
      },
      "saddness": {
        "type": "拼写错",
        "rule": "sad 只有一个 d，加 -ness 是 sadness"
      }
    },
    "clues": [
      "the + 名词",
      "sad → sadness（加 -ness）"
    ],
    "cheatRefs": [
      {
        "g": "词性转换",
        "rows": [
          2
        ]
      }
    ],
    "parts": [
      {
        "t": "He",
        "c": "subj",
        "label": "主语"
      },
      {
        "t": "misses his hometown, and the",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "主语中心词"
      },
      {
        "t": "in his eyes tells us everything.",
        "c": "pred",
        "label": "后置定语 + 谓语"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 431,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b4-der4",
    "pre": "This dictionary is ",
    "post": " to middle school students.",
    "given": "help",
    "pos": "形容词",
    "point": "派生（名词↔动词↔形容词）",
    "pointOptions": [
      "派生（名词↔动词↔形容词）",
      "形容词变副词",
      "系动词后接形容词",
      "un- / in- / dis-"
    ],
    "pointHint": "is 后面的表语用形容词——help 加什么后缀？",
    "icptWhy": "is 圈住了空格、后面还接了 to 短语——它在表语位置描述词典的用处。想想：help 要变成描述事物\"用处\"的词，该加什么？",
    "answer": "helpful",
    "wrong": {
      "help": {
        "type": "形式错",
        "rule": "表语位置要形容词，help 加 -ful"
      },
      "helpfully": {
        "type": "形式错",
        "rule": "is 后面的表语要用形容词，不用副词"
      },
      "helps": {
        "type": "形式错",
        "rule": "表语位置要形容词，不是动词三单"
      }
    },
    "clues": [
      "is + 表语 → 形容词",
      "help → helpful（加 -ful）"
    ],
    "cheatRefs": [
      {
        "g": "词性转换",
        "rows": [
          0
        ]
      }
    ],
    "parts": [
      {
        "t": "This dictionary",
        "c": "subj",
        "label": "主语"
      },
      {
        "t": "is",
        "c": "pred",
        "label": "系动词"
      },
      {
        "blank": true,
        "label": "表语位置"
      },
      {
        "t": "to middle school students.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 431,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "名词"
  },
  {
    "id": "b5-pro1",
    "pre": "—Look, that's Mike, your classmate.—Yes, let's go and say hello to ",
    "post": ".",
    "given": "he",
    "pos": "代词",
    "point": "主格 / 宾格",
    "pointOptions": [
      "主格 / 宾格",
      "形容词性物主",
      "名词性物主",
      "反身代词"
    ],
    "pointHint": "say hello to 中的 to 是介词、后面的人是打招呼的对象——he 要变成哪一格？",
    "icptWhy": "空格站在介词 to 后面、是被打招呼的人。想想：介词后面的人称代词用主格还是宾格？",
    "answer": "him",
    "wrong": {
      "he": {
        "type": "形式错",
        "rule": "介词 to 后要用宾格 him"
      },
      "his": {
        "type": "形式错",
        "rule": "his 是物主代词，此处是打招呼的对象"
      },
      "himself": {
        "type": "形式错",
        "rule": "himself 是反身代词，此处说的是 Mike"
      }
    },
    "clues": [
      "介词 to 后 → 宾格",
      "he → him"
    ],
    "cheatRefs": [
      {
        "g": "代词",
        "rows": [
          0,
          1
        ]
      }
    ],
    "parts": [
      {
        "t": "—Look, that's Mike, your classmate.—Yes, let's go and say hello to",
        "c": "pred",
        "label": "介词短语"
      },
      {
        "blank": true,
        "label": "介词宾语位置"
      },
      {
        "t": ".",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 501,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/赠品/初中英语资料/中考英语试题分类汇编-单选.txt · 代词（2010·吉林省通化市，37）；单选改编"
    },
    "givenPos": "代词"
  },
  {
    "id": "b5-pro2",
    "pre": "Emma, can you introduce ",
    "post": " to Alice? I want to meet her.",
    "given": "I",
    "pos": "代词",
    "point": "主格 / 宾格",
    "pointOptions": [
      "主格 / 宾格",
      "形容词性物主",
      "名词性物主",
      "反身代词"
    ],
    "pointHint": "introduce 是动词、后面的人是被介绍的对象——I 要变成哪一格？",
    "icptWhy": "空格站在动词 introduce 后面、是被引见给爱丽丝的人。想想：动词后面的人称代词用主格还是宾格？",
    "answer": "me",
    "wrong": {
      "i": {
        "type": "形式错",
        "rule": "动词后要用宾格 me"
      },
      "my": {
        "type": "形式错",
        "rule": "my 是物主代词，后面还得接名词"
      },
      "mine": {
        "type": "形式错",
        "rule": "mine 是名词性物主代词，此处是被介绍的人"
      }
    },
    "clues": [
      "动词 introduce 后 → 宾格",
      "I → me"
    ],
    "cheatRefs": [
      {
        "g": "代词",
        "rows": [
          0,
          1
        ]
      }
    ],
    "parts": [
      {
        "t": "Emma, can you introduce",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "宾语位置"
      },
      {
        "t": "to Alice? I want to meet her.",
        "c": "adv",
        "label": "对象 + 意图"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 501,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/赠品/初中英语资料/中考英语试题分类汇编-单选.txt · 代词（2010·河北省卷，32）；单选改编"
    },
    "givenPos": "代词"
  },
  {
    "id": "b5-pro3",
    "pre": "—Do you know everyone from Class One?—Well, I know some of ",
    "post": ".",
    "given": "they",
    "pos": "代词",
    "point": "主格 / 宾格",
    "pointOptions": [
      "主格 / 宾格",
      "形容词性物主",
      "名词性物主",
      "反身代词"
    ],
    "pointHint": "some of 里的 of 是介词——介词后面的人称代词用哪一格？",
    "icptWhy": "of 是介词、空格跟在它后面，说的是认识的那群人。想想：介词后面的人称代词该用哪种形式？",
    "answer": "them",
    "wrong": {
      "they": {
        "type": "形式错",
        "rule": "介词 of 后要用宾格 them"
      },
      "their": {
        "type": "形式错",
        "rule": "their 是物主代词，后面还得接名词"
      },
      "theirs": {
        "type": "形式错",
        "rule": "theirs 是名词性物主代词，此处说的是认识的人"
      }
    },
    "clues": [
      "介词 of 后 → 宾格",
      "they → them"
    ],
    "cheatRefs": [
      {
        "g": "代词",
        "rows": [
          0,
          1
        ]
      }
    ],
    "parts": [
      {
        "t": "—Do you know everyone from Class One?—Well, I know some of",
        "c": "pred",
        "label": "介词短语"
      },
      {
        "blank": true,
        "label": "介词宾语位置"
      },
      {
        "t": ".",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 501,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/赠品/初中英语资料/中考英语试题分类汇编-单选.txt · 代词（2010·四川省卷，21）；单选改编"
    },
    "givenPos": "代词"
  },
  {
    "id": "b5-pro4",
    "pre": "Tom and Mike are good friends. ",
    "post": " often help each other.",
    "given": "they",
    "pos": "代词",
    "point": "主格 / 宾格",
    "pointOptions": [
      "主格 / 宾格",
      "形容词性物主",
      "名词性物主",
      "反身代词"
    ],
    "pointHint": "空格是后一句的主语、指 Tom 和 Mike 两个人——用主格 They。",
    "icptWhy": "后一句缺主语，说的是这对好朋友常常互相帮助。想想：作主语的人称代词用主格还是宾格？",
    "answer": "they",
    "wrong": {
      "them": {
        "type": "形式错",
        "rule": "作主语要用主格 They"
      },
      "their": {
        "type": "形式错",
        "rule": "their 是物主代词，不能作主语"
      },
      "themselves": {
        "type": "形式错",
        "rule": "themselves 是反身代词，此处是句子的主语"
      }
    },
    "clues": [
      "句首主语 → 主格",
      "they → they（句首大写）"
    ],
    "cheatRefs": [
      {
        "g": "代词",
        "rows": [
          0,
          1
        ]
      }
    ],
    "parts": [
      {
        "t": "Tom and Mike are good friends.",
        "c": "subj",
        "label": "前句"
      },
      {
        "blank": true,
        "label": "主语位置"
      },
      {
        "t": "often help each other.",
        "c": "pred",
        "label": "谓语"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 501,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/赠品/初中英语资料/中考英语试题分类汇编-单选.txt · 代词（2010·北京市，21）；单选改编（原句 help each others 笔误 → each other 规范化）"
    },
    "givenPos": "代词"
  },
  {
    "id": "b5-pro5",
    "pre": "—Do you know that man under the tree?—Sorry. It's too far to see ",
    "post": " clearly.",
    "given": "he",
    "pos": "代词",
    "point": "主格 / 宾格",
    "pointOptions": [
      "主格 / 宾格",
      "形容词性物主",
      "名词性物主",
      "反身代词"
    ],
    "pointHint": "see 是动词、后面的人是看的对象——he 要变成哪一格？",
    "icptWhy": "距离太远看不清，空格是动词 see 后面被看的人。想想：动词后面的人称代词用主格还是宾格？",
    "answer": "him",
    "wrong": {
      "he": {
        "type": "形式错",
        "rule": "动词 see 后要用宾格 him"
      },
      "his": {
        "type": "形式错",
        "rule": "his 是物主代词，此处是被看的人"
      },
      "himself": {
        "type": "形式错",
        "rule": "himself 是反身代词，此处说的是树下的男士"
      }
    },
    "clues": [
      "动词 see 后 → 宾格",
      "he → him"
    ],
    "cheatRefs": [
      {
        "g": "代词",
        "rows": [
          0,
          1
        ]
      }
    ],
    "parts": [
      {
        "t": "—Do you know that man under the tree?—Sorry. It's too far to see",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "宾语位置"
      },
      {
        "t": "clearly.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 501,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/赠品/初中英语资料/中考英语试题分类汇编-单选.txt · 代词（2010·湖北省黄冈市，31）；单选改编（原题双空 this;him——取宾格空、指示词 that 留句面）"
    },
    "givenPos": "代词"
  },
  {
    "id": "b5-pw1",
    "pre": "I'm from England, and ",
    "post": " name is Jacky.",
    "given": "I",
    "pos": "代词",
    "point": "形容词性物主",
    "pointOptions": [
      "形容词性物主",
      "名词性物主",
      "主格 / 宾格",
      "反身代词"
    ],
    "pointHint": "后面跟着名词 name——\"我的\"后面带了名词，该用哪一类物主代词？I 要变成什么形？",
    "icptWhy": "空格后面紧跟着名词 name——它说明 name 归谁。想想：名词前面的物主代词用哪一种？",
    "answer": "my",
    "wrong": {
      "i": {
        "type": "形式错",
        "rule": "主格 I 不能直接修饰名词"
      },
      "me": {
        "type": "形式错",
        "rule": "me 是宾格，不能修饰名词"
      },
      "mine": {
        "type": "形式错",
        "rule": "mine 后面不接名词，这里后面有 name"
      }
    },
    "clues": [
      "名词 name 前 → 形容词性物主",
      "I → my"
    ],
    "cheatRefs": [
      {
        "g": "代词",
        "rows": [
          2
        ]
      }
    ],
    "parts": [
      {
        "t": "I'm from England, and",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "定语位置"
      },
      {
        "t": "name is Jacky.",
        "c": "pred",
        "label": "表语中心词"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 502,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/赠品/初中英语资料/中考英语试题分类汇编-单选.txt · 代词（2010·广西省梧州市，32）；单选改编"
    },
    "givenPos": "代词"
  },
  {
    "id": "b5-pw2",
    "pre": "—Tina, is this ",
    "post": " schoolbag?—Yes, it's mine.",
    "given": "you",
    "pos": "代词",
    "point": "形容词性物主",
    "pointOptions": [
      "形容词性物主",
      "名词性物主",
      "主格 / 宾格",
      "反身代词"
    ],
    "pointHint": "后面跟着名词 schoolbag——\"你的\"后面带了名词，该用哪一类物主代词？you 要变成什么形？",
    "icptWhy": "空格后面紧跟着名词 schoolbag——它说明书包归谁。想想：名词前面的物主代词用哪一种？",
    "answer": "your",
    "wrong": {
      "you": {
        "type": "形式错",
        "rule": "主格 you 不能直接修饰名词"
      },
      "yours": {
        "type": "形式错",
        "rule": "yours 后面不接名词，这里后面有 schoolbag"
      },
      "yourself": {
        "type": "形式错",
        "rule": "yourself 是反身代词，此处是你的书包"
      }
    },
    "clues": [
      "名词 schoolbag 前 → 形容词性物主",
      "you → your"
    ],
    "cheatRefs": [
      {
        "g": "代词",
        "rows": [
          2
        ]
      }
    ],
    "parts": [
      {
        "t": "—Tina, is this",
        "c": "pred",
        "label": "疑问句"
      },
      {
        "blank": true,
        "label": "定语位置"
      },
      {
        "t": "schoolbag?—Yes, it's mine.",
        "c": "obj",
        "label": "表语中心词"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 502,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/赠品/初中英语资料/中考英语试题分类汇编-单选.txt · 代词（2010·广西省定西市，3）；单选改编"
    },
    "givenPos": "代词"
  },
  {
    "id": "b5-pw3",
    "pre": "The teachers love ",
    "post": " students in that small village in the mountains.",
    "given": "they",
    "pos": "代词",
    "point": "形容词性物主",
    "pointOptions": [
      "形容词性物主",
      "名词性物主",
      "主格 / 宾格",
      "反身代词"
    ],
    "pointHint": "后面跟着名词 students——\"他们的\"后面带了名词，该用哪一类物主代词？they 要变成什么形？",
    "icptWhy": "空格后面紧跟着名词 students——它说明学生是谁的学生。想想：名词前面的物主代词用哪一种？",
    "answer": "their",
    "wrong": {
      "they": {
        "type": "形式错",
        "rule": "主格 they 不能直接修饰名词"
      },
      "them": {
        "type": "形式错",
        "rule": "them 是宾格，不能修饰名词"
      },
      "theirs": {
        "type": "形式错",
        "rule": "theirs 后面不接名词，这里后面有 students"
      }
    },
    "clues": [
      "名词 students 前 → 形容词性物主",
      "they → their"
    ],
    "cheatRefs": [
      {
        "g": "代词",
        "rows": [
          2
        ]
      }
    ],
    "parts": [
      {
        "t": "The teachers",
        "c": "subj",
        "label": "主语"
      },
      {
        "t": "love",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "定语位置"
      },
      {
        "t": "students in that small village in the mountains.",
        "c": "obj",
        "label": "宾语中心词"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 502,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/赠品/初中英语资料/中考英语试题分类汇编-单选.txt · 代词（2010·上海市，32）；单选改编（原句 the volunteers...in the west of China——volunteer/west 词表外，改写 teachers/mountains）"
    },
    "givenPos": "代词"
  },
  {
    "id": "b5-pw4",
    "pre": "—Who is Mr. Xu?—He is ",
    "post": " teacher and he teaches us P.E.",
    "given": "we",
    "pos": "代词",
    "point": "形容词性物主",
    "pointOptions": [
      "形容词性物主",
      "名词性物主",
      "主格 / 宾格",
      "反身代词"
    ],
    "pointHint": "后面跟着名词 teacher——\"我们的\"后面带了名词，该用哪一类物主代词？we 要变成什么形？",
    "icptWhy": "空格后面紧跟着名词 teacher——它说明这位老师教的是我们。想想：名词前面的物主代词用哪一种？",
    "answer": "our",
    "wrong": {
      "we": {
        "type": "形式错",
        "rule": "主格 we 不能直接修饰名词"
      },
      "ours": {
        "type": "形式错",
        "rule": "ours 后面不接名词，这里后面有 teacher"
      },
      "us": {
        "type": "形式错",
        "rule": "us 是宾格，此处说明老师归属"
      }
    },
    "clues": [
      "名词 teacher 前 → 形容词性物主",
      "we → our"
    ],
    "cheatRefs": [
      {
        "g": "代词",
        "rows": [
          2
        ]
      }
    ],
    "parts": [
      {
        "t": "—Who is Mr. Xu?—He is",
        "c": "pred",
        "label": "主系表"
      },
      {
        "blank": true,
        "label": "定语位置"
      },
      {
        "t": "teacher and he teaches us P.E.",
        "c": "obj",
        "label": "表语中心词"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 502,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/赠品/初中英语资料/中考英语试题分类汇编-单选.txt · 代词（2010·四川省内江市，25）；单选改编（原题双空 our;us——取第一空、第二空 us 留句面）"
    },
    "givenPos": "代词"
  },
  {
    "id": "b5-nw1",
    "pre": "—Hi! A bag is on the ground. Whose is it?—There's a girl over there. Maybe it's ",
    "post": ".",
    "given": "she",
    "pos": "代词",
    "point": "名词性物主",
    "pointOptions": [
      "名词性物主",
      "形容词性物主",
      "主格 / 宾格",
      "反身代词"
    ],
    "pointHint": "后面没有名词——\"她的（包）\"这个\"她的\"该用哪一类物主代词？she 要变成什么形？",
    "icptWhy": "空格站在 it's 后面收尾、后面不再跟名词——说的就是这只包属于谁。想想：后面没名词时，她的该用哪种物主代词？",
    "answer": "hers",
    "wrong": {
      "her": {
        "type": "形式错",
        "rule": "her 后面必须跟名词，此处后面没有名词"
      },
      "she": {
        "type": "形式错",
        "rule": "主格 she 不能这样收尾表归属"
      },
      "herself": {
        "type": "形式错",
        "rule": "herself 是反身代词，此处说的是包的主人"
      }
    },
    "clues": [
      "后面无名词 → 名词性物主",
      "she → hers"
    ],
    "cheatRefs": [
      {
        "g": "代词",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "—Hi! A bag is on the ground. Whose is it?—There's a girl over there. Maybe it's",
        "c": "pred",
        "label": "主系表"
      },
      {
        "blank": true,
        "label": "表语位置"
      },
      {
        "t": ".",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 503,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/赠品/初中英语资料/中考英语试题分类汇编-单选.txt · 代词（2010·山东省聊城市，29）；单选改编（purse 词表外 → bag 改写）"
    },
    "givenPos": "代词"
  },
  {
    "id": "b5-nw2",
    "pre": "—Whose shirt is this? Is it Tom's?—No, it isn't. ",
    "post": " is white.",
    "given": "he",
    "pos": "代词",
    "point": "名词性物主",
    "pointOptions": [
      "名词性物主",
      "形容词性物主",
      "主格 / 宾格",
      "反身代词"
    ],
    "pointHint": "后面没有名词、独自作主语——\"他的（衬衫）\"该用哪一类物主代词？he 要变成什么形？句首要大写。",
    "icptWhy": "空格是后一句的主语、后面不再跟名词——白衬衫是他的。想想：后面没名词时，他的该用哪种物主代词？",
    "answer": "his",
    "wrong": {
      "he": {
        "type": "形式错",
        "rule": "he 指人，这里说的是衬衫归谁"
      },
      "him": {
        "type": "形式错",
        "rule": "him 是宾格，不能作主语"
      },
      "hers": {
        "type": "形式错",
        "rule": "hers 是“她的”，衬衫是汤姆的"
      }
    },
    "clues": [
      "后面无名词 → 名词性物主",
      "he → his（句首大写）"
    ],
    "cheatRefs": [
      {
        "g": "代词",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "—Whose shirt is this? Is it Tom's?—No, it isn't.",
        "c": "subj",
        "label": "前句"
      },
      {
        "blank": true,
        "label": "主语位置"
      },
      {
        "t": "is white.",
        "c": "pred",
        "label": "谓语"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 503,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/赠品/初中英语资料/中考英语试题分类汇编-单选.txt · 代词（2010·山东省莱芜市，18）；单选改编"
    },
    "givenPos": "代词"
  },
  {
    "id": "b5-nw3",
    "pre": "—Lucy's skirt is black. What about ",
    "post": "?—Mine is white.",
    "given": "you",
    "pos": "代词",
    "point": "名词性物主",
    "pointOptions": [
      "名词性物主",
      "形容词性物主",
      "主格 / 宾格",
      "反身代词"
    ],
    "pointHint": "后面没有名词——\"你的（裙子）\"这个\"你的\"该用哪一类物主代词？you 要变成什么形？",
    "icptWhy": "空格接在 What about 后面、后面不再跟名词——问的是你的裙子。想想：后面没名词时，你的该用哪种物主代词？",
    "answer": "yours",
    "wrong": {
      "you": {
        "type": "形式错",
        "rule": "you 指人，这里问的是裙子"
      },
      "your": {
        "type": "形式错",
        "rule": "your 后面必须跟名词，此处后面没有名词"
      },
      "yourself": {
        "type": "形式错",
        "rule": "yourself 是反身代词，此处说的是裙子归属"
      }
    },
    "clues": [
      "后面无名词 → 名词性物主",
      "you → yours"
    ],
    "cheatRefs": [
      {
        "g": "代词",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "—Lucy's skirt is black. What about",
        "c": "pred",
        "label": "介词短语"
      },
      {
        "blank": true,
        "label": "介词宾语位置"
      },
      {
        "t": "?—Mine is white.",
        "c": "obj"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 503,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/赠品/初中英语资料/中考英语试题分类汇编-单选.txt · 代词（2010·湖南省娄底市，8）；单选改编"
    },
    "givenPos": "代词"
  },
  {
    "id": "b5-nw4",
    "pre": "—What a nice MP5! Whose is it?—It's ",
    "post": ". My father bought it for me last week.",
    "given": "I",
    "pos": "代词",
    "point": "名词性物主",
    "pointOptions": [
      "名词性物主",
      "形容词性物主",
      "主格 / 宾格",
      "反身代词"
    ],
    "pointHint": "后面没有名词——\"我的（MP5）\"这个\"我的\"该用哪一类物主代词？I 要变成什么形？",
    "icptWhy": "空格站在 it's 后面收尾、后面不再跟名词——后文还交代了爸爸买给我的。想想：后面没名词时，我的该用哪种物主代词？",
    "answer": "mine",
    "wrong": {
      "me": {
        "type": "形式错",
        "rule": "me 是宾格，此处说的是归属"
      },
      "my": {
        "type": "形式错",
        "rule": "my 后面必须跟名词，此处后面没有名词"
      },
      "myself": {
        "type": "形式错",
        "rule": "myself 是反身代词，此处说的是物主"
      }
    },
    "clues": [
      "后面无名词 → 名词性物主",
      "I → mine"
    ],
    "cheatRefs": [
      {
        "g": "代词",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "—What a nice MP5! Whose is it?—It's",
        "c": "pred",
        "label": "主系表"
      },
      {
        "blank": true,
        "label": "表语位置"
      },
      {
        "t": ". My father bought it for me last week.",
        "c": "pred"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 503,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/赠品/初中英语资料/中考英语试题分类汇编-单选.txt · 代词（2010·湖北省咸宁市，23）；单选改编（原句 My father bought me last week 语病 → bought it for me last week 改写）"
    },
    "givenPos": "代词"
  },
  {
    "id": "b5-nw5",
    "pre": "—What a nice MP4! Whose is it?—My aunt bought it for my brother and me. It's ",
    "post": ".",
    "given": "we",
    "pos": "代词",
    "point": "名词性物主",
    "pointOptions": [
      "名词性物主",
      "形容词性物主",
      "主格 / 宾格",
      "反身代词"
    ],
    "pointHint": "后面没有名词——我和哥哥共有的，该用哪一类物主代词？we 要变成什么形？",
    "icptWhy": "空格站在 It's 后面收尾、后面不再跟名词，说的正是这台 MP4 属于谁。想想：后面没名词时，我们的该用哪种物主代词？",
    "answer": "ours",
    "wrong": {
      "we": {
        "type": "形式错",
        "rule": "we 作主语，此处说的是归属"
      },
      "our": {
        "type": "形式错",
        "rule": "our 后面必须跟名词，此处后面没有名词"
      },
      "us": {
        "type": "形式错",
        "rule": "us 是宾格，此处说的是物主"
      }
    },
    "clues": [
      "后面无名词 → 名词性物主",
      "we → ours"
    ],
    "cheatRefs": [
      {
        "g": "代词",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "—What a nice MP4! Whose is it?—My aunt bought it for my brother and me. It's",
        "c": "pred",
        "label": "主系表"
      },
      {
        "blank": true,
        "label": "表语位置"
      },
      {
        "t": ".",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 503,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/赠品/初中英语资料/中考英语试题分类汇编-单选.txt · 代词（2010·黑龙江省鸡西市，22）；单选改编"
    },
    "givenPos": "代词"
  },
  {
    "id": "b5-rf1",
    "pre": "—Is this model plane yours, Susan?—Yes, it's mine. It's made by ",
    "post": ".",
    "given": "I",
    "pos": "代词",
    "point": "反身代词",
    "pointOptions": [
      "反身代词",
      "主格 / 宾格",
      "形容词性物主",
      "名词性物主"
    ],
    "pointHint": "飞机模型是我亲手做的——主语和空格同指一人，该用哪一类代词？I 要变成什么形？",
    "icptWhy": "模型是 Susan 自己做的——by 后面指的还是做它的本人。想想：主语和空格同指一人时，宾语该用什么代词？",
    "answer": "myself",
    "wrong": {
      "me": {
        "type": "形式错",
        "rule": "主语宾语同指一人，要用反身代词 myself"
      },
      "mine": {
        "type": "形式错",
        "rule": "mine 是物主代词，此处是亲手做的"
      },
      "she": {
        "type": "形式错",
        "rule": "动词/介词后不用主格"
      }
    },
    "clues": [
      "by + 反身代词（亲手）",
      "I → myself"
    ],
    "cheatRefs": [
      {
        "g": "代词",
        "rows": [
          4
        ]
      }
    ],
    "parts": [
      {
        "t": "—Is this model plane yours, Susan?—Yes, it's mine. It's made by",
        "c": "pred",
        "label": "介词短语"
      },
      {
        "blank": true,
        "label": "介词宾语位置"
      },
      {
        "t": ".",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 504,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/赠品/初中英语资料/中考英语试题分类汇编-单选.txt · 代词（2010·江苏省南京市，4）；单选改编"
    },
    "givenPos": "代词"
  },
  {
    "id": "b5-rf2",
    "pre": "The teacher raised her voice to make ",
    "post": " heard by all the class.",
    "given": "she",
    "pos": "代词",
    "point": "反身代词",
    "pointOptions": [
      "反身代词",
      "主格 / 宾格",
      "形容词性物主",
      "名词性物主"
    ],
    "pointHint": "提高嗓门是为了让老师她自己讲的话被全班听见——make 后面的宾语和主语同指一人，该用哪一类代词？she 要变成什么形？",
    "icptWhy": "提高嗓门的目的是让自己说的话被听见——make 后面被\"听见\"的还是老师本人。想想：主语和宾语同指一人时，宾语该用什么代词？",
    "answer": "herself",
    "wrong": {
      "her": {
        "type": "形式错",
        "rule": "主语宾语同指一人，要用反身代词 herself"
      },
      "hers": {
        "type": "形式错",
        "rule": "hers 是物主代词，此处是宾语位置"
      },
      "she": {
        "type": "形式错",
        "rule": "动词后不用主格"
      }
    },
    "clues": [
      "主语宾语同指一人 → 反身代词",
      "she → herself"
    ],
    "cheatRefs": [
      {
        "g": "代词",
        "rows": [
          4
        ]
      }
    ],
    "parts": [
      {
        "t": "The teacher",
        "c": "subj",
        "label": "主语"
      },
      {
        "t": "raised her voice to make",
        "c": "pred",
        "label": "谓语 + 宾补动词"
      },
      {
        "blank": true,
        "label": "宾语位置"
      },
      {
        "t": "heard by all the class.",
        "c": "obj",
        "label": "宾语补足语"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 504,
    "source": {
      "kind": "专项",
      "ref": "raw/天津中考真题/赠品/初中英语资料/中考非谓语动词考点.doc · make + 宾语 + 过去分词宾补例句（The teacher raised her voice to make herself heard.）；例句空格化改编（句尾补 by all the class）"
    },
    "givenPos": "代词"
  },
  {
    "id": "b5-rf3",
    "pre": "—Kate, I'm going on business. Please look after ",
    "post": " well.—Don't worry, Mom, I will.",
    "given": "you",
    "pos": "代词",
    "point": "反身代词",
    "pointOptions": [
      "反身代词",
      "主格 / 宾格",
      "形容词性物主",
      "名词性物主"
    ],
    "pointHint": "妈妈出远门、叮嘱 Kate 照顾好她自己——主语和空格同指，you 要变成什么形？",
    "icptWhy": "要照顾好的对象就是 Kate 本人——妈妈走后家里只剩她。想想：主语和空格同指一人时，宾语该用什么代词？",
    "answer": "yourself",
    "wrong": {
      "you": {
        "type": "形式错",
        "rule": "主语宾语同指一人，要用反身代词 yourself"
      },
      "your": {
        "type": "形式错",
        "rule": "your 是物主代词，此处是宾语位置"
      },
      "yours": {
        "type": "形式错",
        "rule": "yours 是物主代词，此处是照顾她本人"
      }
    },
    "clues": [
      "主语宾语同指一人 → 反身代词",
      "you → yourself"
    ],
    "cheatRefs": [
      {
        "g": "代词",
        "rows": [
          4
        ]
      }
    ],
    "parts": [
      {
        "t": "—Kate, I'm going on business. Please look after",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "宾语位置"
      },
      {
        "t": "well.—Don't worry, Mom, I will.",
        "c": "obj"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 504,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/赠品/初中英语资料/中考英语试题分类汇编-单选.txt · 代词（2010·福建省福州市，32）；单选改编"
    },
    "givenPos": "代词"
  },
  {
    "id": "b5-rf4",
    "pre": "—Help ",
    "post": " to some cakes, Jim.—Thank you.",
    "given": "you",
    "pos": "代词",
    "point": "反身代词",
    "pointOptions": [
      "反身代词",
      "主格 / 宾格",
      "形容词性物主",
      "名词性物主"
    ],
    "pointHint": "Help ___ to... 是招待客人的固定说法——主语和空格同指一个人，you 该变成什么形？",
    "icptWhy": "主人让 Jim 随便吃蛋糕，吃的人就是 Jim 自己。想想：主语和空格同指一人时，宾语该用什么代词？",
    "answer": "yourself",
    "wrong": {
      "you": {
        "type": "形式错",
        "rule": "主语宾语同指一人，要用反身代词 yourself"
      },
      "your": {
        "type": "形式错",
        "rule": "your 是物主代词，此处是宾语位置"
      },
      "yourselves": {
        "type": "形式错",
        "rule": "Jim 一个人，不用复数 yourselves"
      }
    },
    "clues": [
      "Help yourself to 招待用语",
      "you → yourself"
    ],
    "cheatRefs": [
      {
        "g": "代词",
        "rows": [
          4
        ]
      }
    ],
    "parts": [
      {
        "t": "—Help",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "宾语位置"
      },
      {
        "t": "to some cakes, Jim.—Thank you.",
        "c": "obj",
        "label": "招待用语 + 应答"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 504,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/赠品/初中英语资料/中考英语试题分类汇编-单选.txt · 代词（2010·青海省、宁夏，21）；单选改编"
    },
    "givenPos": "代词"
  },
  {
    "id": "b5-num1",
    "pre": "Both of the two rulers are broken. I want to buy a ",
    "post": " one.",
    "given": "three",
    "pos": "数词",
    "point": "基数词变序数词",
    "pointOptions": [
      "基数词变序数词",
      "the + 序数词表\"第几\"",
      "单复数（规则）",
      "一般过去时"
    ],
    "pointHint": "前两把尺子都坏了，要再买一把——a + 序数词表\"再一\"：three 的序数词是特殊拼法，怎么拼？",
    "icptWhy": "a 后面的空格说明“再来一把”，a third one 表“再一个”。想想：three 的序数词怎么拼？",
    "answer": "third",
    "wrong": {
      "three": {
        "type": "形式错",
        "rule": "表“再一”用序数词 third"
      },
      "thirds": {
        "type": "拼写错",
        "rule": "序数词是 third，不加 s"
      },
      "thirteen": {
        "type": "形式错",
        "rule": "thirteen 是十三，不是第三"
      }
    },
    "clues": [
      "a + 序数词 = 再一",
      "three → third"
    ],
    "cheatRefs": [
      {
        "g": "数词",
        "rows": [
          0,
          2
        ]
      }
    ],
    "parts": [
      {
        "t": "Both of the two rulers are broken.",
        "c": "subj",
        "label": "前句"
      },
      {
        "t": "I want to buy",
        "c": "pred",
        "label": "谓语"
      },
      {
        "t": "a",
        "c": "attrib",
        "label": "不定冠词"
      },
      {
        "blank": true,
        "label": "定语位置"
      },
      {
        "t": "one.",
        "c": "obj",
        "label": "宾语中心词"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 505,
    "source": {
      "kind": "专项",
      "ref": "raw/天津中考真题/赠品/初中英语资料/初中英语数词用法及练习.doc · 巩固练习·选择填空 II 第 16 题；单选改编"
    },
    "givenPos": "数词"
  },
  {
    "id": "b5-num2",
    "pre": "Yesterday we had a party for my uncle's ",
    "post": " birthday.",
    "given": "thirty",
    "pos": "数词",
    "point": "基数词变序数词",
    "pointOptions": [
      "基数词变序数词",
      "the + 序数词表\"第几\"",
      "单复数（规则）",
      "一般过去时"
    ],
    "pointHint": "第几十个生日用序数词；thirty 变 y 为 i 加 -eth。",
    "icptWhy": "空格后面是 birthday——过生日过的是第几个。想想：thirty 的序数词怎么拼？",
    "answer": "thirtieth",
    "wrong": {
      "thirty": {
        "type": "形式错",
        "rule": "表第几十个要用序数词"
      },
      "thirtyth": {
        "type": "拼写错",
        "rule": "变 y 为 i 加 -eth：thirtieth"
      },
      "thirteenth": {
        "type": "拼写错",
        "rule": "thirteenth 是第十三，thirtieth 是第三十"
      }
    },
    "clues": [
      "第几个生日 → 序数词",
      "thirty → thirtieth"
    ],
    "cheatRefs": [
      {
        "g": "数词",
        "rows": [
          0,
          2
        ]
      }
    ],
    "parts": [
      {
        "t": "Yesterday we had a party for",
        "c": "pred",
        "label": "谓语"
      },
      {
        "t": "my uncle's",
        "c": "attrib",
        "label": "定语"
      },
      {
        "blank": true,
        "label": "定语位置"
      },
      {
        "t": "birthday.",
        "c": "obj",
        "label": "宾语中心词"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 505,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "数词"
  },
  {
    "id": "b5-nx1",
    "pre": "The ",
    "post": " month of the year is February.",
    "given": "two",
    "pos": "数词",
    "point": "the + 序数词表\"第几\"",
    "pointOptions": [
      "the + 序数词表\"第几\"",
      "基数词变序数词",
      "比较级",
      "所有格 · 's/of"
    ],
    "pointHint": "the + 序数词表\"第几个月\"——two 的序数词是特殊拼法，怎么拼？",
    "icptWhy": "the 已站在空格前、后面跟着单数 month——一年十二个月里排第几。想想：two 的序数词怎么拼？",
    "answer": "second",
    "wrong": {
      "two": {
        "type": "形式错",
        "rule": "the 后表第几要用序数词"
      },
      "twelve": {
        "type": "形式错",
        "rule": "twelve 是十二，February 是第二个月"
      },
      "secondly": {
        "type": "拼写错",
        "rule": "secondly 是副词“其次”，此处要用序数词 second"
      }
    },
    "clues": [
      "the + 第几 → 序数词",
      "two → second"
    ],
    "cheatRefs": [
      {
        "g": "数词",
        "rows": [
          0,
          2
        ]
      }
    ],
    "parts": [
      {
        "t": "The",
        "c": "pred",
        "label": "主语限定词"
      },
      {
        "blank": true,
        "label": "定语位置"
      },
      {
        "t": "month of the year is February.",
        "c": "obj",
        "label": "主语中心词 + 谓语"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 506,
    "source": {
      "kind": "专项",
      "ref": "raw/天津中考真题/赠品/初中英语资料/初中英语数词用法及练习.doc · 巩固练习·选择填空 II 第 2 题；单选改编"
    },
    "givenPos": "数词"
  },
  {
    "id": "b5-nx2",
    "pre": "December is the ",
    "post": " month of the year, and Christmas is in it.",
    "given": "twelve",
    "pos": "数词",
    "point": "the + 序数词表\"第几\"",
    "pointOptions": [
      "the + 序数词表\"第几\"",
      "基数词变序数词",
      "比较级",
      "所有格 · 's/of"
    ],
    "pointHint": "the + 序数词表\"第十二个月\"——twelve 的序数词是特殊拼法（ve 变 f 加 th）。",
    "icptWhy": "the 已站在空格前、后面跟着单数 month——一年十二个月里排第几。想想：twelve 的序数词怎么拼？",
    "answer": "twelfth",
    "wrong": {
      "twelve": {
        "type": "形式错",
        "rule": "the 后表第几要用序数词"
      },
      "twelveth": {
        "type": "拼写错",
        "rule": "twelve 去掉 ve 变 f 加 th：twelfth"
      },
      "twenty": {
        "type": "形式错",
        "rule": "twenty 是二十，December 是第十二个月"
      }
    },
    "clues": [
      "the + 第几 → 序数词",
      "twelve → twelfth（ve 变 f）"
    ],
    "cheatRefs": [
      {
        "g": "数词",
        "rows": [
          0,
          2
        ]
      }
    ],
    "parts": [
      {
        "t": "December is the",
        "c": "pred",
        "label": "主系表"
      },
      {
        "blank": true,
        "label": "定语位置"
      },
      {
        "t": "month of the year, and Christmas is in it.",
        "c": "obj",
        "label": "表语中心词"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 506,
    "source": {
      "kind": "专项",
      "ref": "raw/天津中考真题/赠品/初中英语资料/初中英语数词用法及练习.doc · 巩固练习·选择填空 II 第 5 题；单选改编"
    },
    "givenPos": "数词"
  },
  {
    "id": "b5-nx3",
    "pre": "Teachers' Day is on the ",
    "post": " day of September.",
    "given": "ten",
    "pos": "数词",
    "point": "the + 序数词表\"第几\"",
    "pointOptions": [
      "the + 序数词表\"第几\"",
      "基数词变序数词",
      "比较级",
      "所有格 · 's/of"
    ],
    "pointHint": "the + 序数词表\"第十天\"——ten 的序数词是规则拼法：加什么后缀？",
    "icptWhy": "the 已站在空格前、后面跟着单数 day——九月的第十天正是教师节。想想：ten 的序数词怎么拼？",
    "answer": "tenth",
    "wrong": {
      "ten": {
        "type": "形式错",
        "rule": "the 后表第几要用序数词"
      },
      "ninety": {
        "type": "形式错",
        "rule": "ninety 是九十，不是第十"
      },
      "tenths": {
        "type": "拼写错",
        "rule": "序数词是 tenth，不加 s"
      }
    },
    "clues": [
      "the + 第几 → 序数词",
      "ten → tenth"
    ],
    "cheatRefs": [
      {
        "g": "数词",
        "rows": [
          0,
          2
        ]
      }
    ],
    "parts": [
      {
        "t": "Teachers' Day is on the",
        "c": "pred",
        "label": "主语 + 介词短语"
      },
      {
        "blank": true,
        "label": "定语位置"
      },
      {
        "t": "day of September.",
        "c": "obj",
        "label": "介词宾语中心词"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 506,
    "source": {
      "kind": "专项",
      "ref": "raw/天津中考真题/赠品/初中英语资料/初中英语数词用法及练习.doc · 巩固练习·选择填空 II 第 29 题；单选改编（原题 September ____ is Teachers' Day 答案 the tenth——改写为 the ____ day of September，空格只考序数词）"
    },
    "givenPos": "数词"
  },
  {
    "id": "b5-g1",
    "pre": "Most of the young people enjoy ",
    "post": " Jay Chou's songs.",
    "given": "sing",
    "pos": "动词",
    "point": "动名词作宾语",
    "pointOptions": [
      "动名词作宾语",
      "介词后 doing",
      "不定式作宾语",
      "表目的 to do"
    ],
    "pointHint": "enjoy 之后接什么形式？sing 要怎么变？",
    "icptWhy": "enjoy 已站在空格前面，后面跟着的动作是它享受的对象。想想：enjoy 后面的动词要以什么形式出现？",
    "answer": "singing",
    "wrong": {
      "sing": {
        "type": "形式错",
        "rule": "enjoy 后接 doing"
      },
      "to sing": {
        "type": "形式错",
        "rule": "enjoy 不接 to do，接 doing"
      },
      "sang": {
        "type": "形式错",
        "rule": "enjoy 后接 doing，不用过去式"
      }
    },
    "clues": [
      "enjoy + doing",
      "sing → singing"
    ],
    "cheatRefs": [
      {
        "g": "非谓语",
        "rows": [
          0
        ]
      }
    ],
    "parts": [
      {
        "t": "Most of the young people",
        "c": "subj",
        "label": "主语"
      },
      {
        "t": "enjoy",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "宾语位置"
      },
      {
        "t": "Jay Chou's songs.",
        "c": "obj",
        "label": "动名词的宾语"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 507,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/赠品/初中英语资料/中考英语试题分类汇编-单选.txt · 非谓语动词（2010·山东省莱芜市，24）；单选改编（Jay Chou 人名豁免）"
    },
    "givenPos": "动词"
  },
  {
    "id": "b5-g2",
    "pre": "The children enjoyed ",
    "post": " games together in the park.",
    "given": "play",
    "pos": "动词",
    "point": "动名词作宾语",
    "pointOptions": [
      "动名词作宾语",
      "介词后 doing",
      "不定式作宾语",
      "表目的 to do"
    ],
    "pointHint": "enjoy 之后接什么形式？play 要怎么变？",
    "icptWhy": "enjoyed 已站在空格前面，后面跟着的动作是孩子们玩得开心的对象。想想：enjoy 后面的动词要以什么形式出现？",
    "answer": "playing",
    "wrong": {
      "play": {
        "type": "形式错",
        "rule": "enjoy 后接 doing"
      },
      "to play": {
        "type": "形式错",
        "rule": "enjoy 不接 to do，接 doing"
      },
      "played": {
        "type": "形式错",
        "rule": "enjoy 后接 doing，不用过去式"
      }
    },
    "clues": [
      "enjoy + doing",
      "play → playing"
    ],
    "cheatRefs": [
      {
        "g": "非谓语",
        "rows": [
          0
        ]
      }
    ],
    "parts": [
      {
        "t": "The children",
        "c": "subj",
        "label": "主语"
      },
      {
        "t": "enjoyed",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "宾语位置"
      },
      {
        "t": "games together in the park.",
        "c": "obj",
        "label": "动名词的宾语"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 507,
    "source": {
      "kind": "专项",
      "ref": "raw/天津中考真题/赠品/初中英语资料/中考非谓语动词考点.doc · 动名词作宾语例句（The children enjoyed playing games together.）；例句改编（句尾补 in the park）"
    },
    "givenPos": "动词"
  },
  {
    "id": "b5-g3",
    "pre": "They couldn't help ",
    "post": " when they saw the funny monkey.",
    "given": "laugh",
    "pos": "动词",
    "point": "动名词作宾语",
    "pointOptions": [
      "动名词作宾语",
      "介词后 doing",
      "不定式作宾语",
      "表目的 to do"
    ],
    "pointHint": "can't help doing 是固定用法——禁不住做某事，help 后接 doing。",
    "icptWhy": "couldn't help 是“禁不住”的意思，后面跟的不是帮助的对象、而是忍不住做出来的动作。想想：can't help 之后的动词以什么形式出现？",
    "answer": "laughing",
    "wrong": {
      "laugh": {
        "type": "形式错",
        "rule": "can't help 后接 doing"
      },
      "to laugh": {
        "type": "形式错",
        "rule": "can't help 不接 to do"
      },
      "laughed": {
        "type": "形式错",
        "rule": "can't help 后接 doing，不用过去式"
      }
    },
    "clues": [
      "can't help + doing",
      "laugh → laughing"
    ],
    "cheatRefs": [
      {
        "g": "非谓语",
        "rows": [
          0
        ]
      }
    ],
    "parts": [
      {
        "t": "They",
        "c": "subj",
        "label": "主语"
      },
      {
        "t": "couldn't help",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "宾语位置"
      },
      {
        "t": "when they saw the funny monkey.",
        "c": "adv",
        "label": "时间从句"
      }
    ],
    "hard": true,
    "diagram": {
      "subj": "They",
      "blank": "laughing",
      "blankLabel": "宾语位置（can't help + doing）",
      "why": "couldn't help 表示“禁不住”，是固定接 doing 的短语，动词要用 laughing。"
    },
    "difficulty": "中考",
    "variantGroup": 507,
    "source": {
      "kind": "专项",
      "ref": "raw/天津中考真题/赠品/初中英语资料/中考非谓语动词考点.doc · can't help doing 例句（They couldn't help laughing when they saw him.）；例句改编（saw him 指代不明 → saw the funny monkey）"
    },
    "givenPos": "动词"
  },
  {
    "id": "b5-g4",
    "pre": "Mr. Li is considering ",
    "post": " a new job in another city.",
    "given": "change",
    "pos": "动词",
    "point": "动名词作宾语",
    "pointOptions": [
      "动名词作宾语",
      "介词后 doing",
      "不定式作宾语",
      "表目的 to do"
    ],
    "pointHint": "consider 之后接什么形式？change 要怎么变（词尾 e 呢）？",
    "icptWhy": "consider 已站在空格前面，考虑的就是后面这件事。想想：consider 后面的动词要以什么形式出现？",
    "answer": "changing",
    "wrong": {
      "change": {
        "type": "形式错",
        "rule": "consider 后接 doing"
      },
      "to change": {
        "type": "形式错",
        "rule": "consider 不接 to do，接 doing"
      },
      "changed": {
        "type": "形式错",
        "rule": "consider 后接 doing，不用过去式"
      }
    },
    "clues": [
      "consider + doing",
      "change → changing"
    ],
    "cheatRefs": [
      {
        "g": "非谓语",
        "rows": [
          0
        ]
      }
    ],
    "parts": [
      {
        "t": "Mr. Li",
        "c": "subj",
        "label": "主语"
      },
      {
        "t": "is considering",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "宾语位置"
      },
      {
        "t": "a new job in another city.",
        "c": "obj",
        "label": "动名词的宾语"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 507,
    "source": {
      "kind": "专项",
      "ref": "raw/天津中考真题/赠品/初中英语资料/中考非谓语动词考点.doc · 动名词作宾语例句（He is considering changing a job.）；例句改编（主语改 Mr. Li、句尾补 in another city）"
    },
    "givenPos": "动词"
  },
  {
    "id": "b5-pur1",
    "pre": "He went there quickly so as ",
    "post": " her before the train left.",
    "given": "meet",
    "pos": "动词",
    "point": "表目的 to do",
    "pointOptions": [
      "表目的 to do",
      "不定式作宾语",
      "动名词作宾语",
      "介词后 doing"
    ],
    "pointHint": "so as to 表目的：赶紧去是为了在火车开前见到她。",
    "icptWhy": "去得快和见她是一前一后两件事——前面是行动、后面是目的。想想：说明为了做什么，动词前该加什么？",
    "answer": "to meet",
    "wrong": {
      "meet": {
        "type": "形式错",
        "rule": "表目的要用 to meet"
      },
      "meeting": {
        "type": "形式错",
        "rule": "表目的不用 doing，用 to do"
      },
      "to meeting": {
        "type": "形式错",
        "rule": "to 之后接动词原形"
      }
    },
    "clues": [
      "so as to 表目的",
      "meet → to meet"
    ],
    "cheatRefs": [
      {
        "g": "非谓语",
        "rows": [
          1
        ]
      }
    ],
    "parts": [
      {
        "t": "He",
        "c": "subj",
        "label": "主语"
      },
      {
        "t": "went there quickly so as",
        "c": "pred",
        "label": "谓语 + 目的标记"
      },
      {
        "blank": true,
        "label": "目的状语位置"
      },
      {
        "t": "her before the train left.",
        "c": "obj",
        "label": "不定式的宾语"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 508,
    "source": {
      "kind": "专项",
      "ref": "raw/天津中考真题/赠品/初中英语资料/中考非谓语动词考点.doc · 目的状语 so as to 例句（He went there quickly so as to meet her.）；例句改编（空格化 + 句尾补 before the train left）"
    },
    "givenPos": "动词"
  },
  {
    "id": "b5-pur2",
    "pre": "After the rain, the school took action ",
    "post": " the playground safer for the students.",
    "given": "make",
    "pos": "动词",
    "point": "表目的 to do",
    "subPoints": [
      "比较级"
    ],
    "pointOptions": [
      "表目的 to do",
      "比较级",
      "不定式作宾语",
      "动名词作宾语"
    ],
    "pointHint": "采取措施是为了让操场更安全：表目的用 to do。",
    "icptWhy": "采取行动和让操场更安全是两件事——前面是手段、后面是目的。想想：说明为了做什么，动词前该加什么？",
    "answer": "to make",
    "wrong": {
      "make": {
        "type": "形式错",
        "rule": "表目的要用 to make"
      },
      "making": {
        "type": "形式错",
        "rule": "took action 后不接 doing，表目的用 to do"
      },
      "to making": {
        "type": "形式错",
        "rule": "to 之后接动词原形"
      }
    },
    "clues": [
      "took action + to do（目的）",
      "make 照抄；safer 是句面比较级"
    ],
    "cheatRefs": [
      {
        "g": "非谓语",
        "rows": [
          1
        ]
      },
      {
        "g": "形容词",
        "rows": [
          2
        ]
      }
    ],
    "parts": [
      {
        "t": "After the rain,",
        "c": "adv",
        "label": "时间状语"
      },
      {
        "t": "the school",
        "c": "subj",
        "label": "主语"
      },
      {
        "t": "took action",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "目的状语位置"
      },
      {
        "t": "the playground safer for the students.",
        "c": "obj",
        "label": "宾补结构"
      }
    ],
    "hard": true,
    "diagram": {
      "subj": "the school",
      "blank": "to make",
      "blankLabel": "目的状语位置（took action to do）",
      "why": "采取行动的目的是让操场更安全，要用 to make；safer 是句面的比较级，不进空格。"
    },
    "difficulty": "中考",
    "variantGroup": 521,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/赠品/初中英语资料/中考英语试题分类汇编-单选.txt · 非谓语动词（2010·湖北省荆门市，35）；单选改编（原题双空 to make, safer——campus attacks 超纲改写为 rain/playground，取第一空）"
    },
    "givenPos": "动词"
  },
  {
    "id": "b5-pur3",
    "pre": "My mother gets up early ",
    "post": " breakfast for us every morning.",
    "given": "cook",
    "pos": "动词",
    "point": "表目的 to do",
    "pointOptions": [
      "表目的 to do",
      "不定式作宾语",
      "动名词作宾语",
      "介词后 doing"
    ],
    "pointHint": "早起是为了做早饭：表目的用 to do。",
    "icptWhy": "早起和做早饭是两件事——前面一件是手段、后面一件是目的。想想：说明为了做什么，动词前该加什么？",
    "answer": "to cook",
    "wrong": {
      "cook": {
        "type": "形式错",
        "rule": "表目的要用 to cook"
      },
      "cooking": {
        "type": "形式错",
        "rule": "表目的不用 doing，用 to do"
      },
      "to cooking": {
        "type": "形式错",
        "rule": "to 之后接动词原形"
      }
    },
    "clues": [
      "表目的 → to do",
      "cook 照抄"
    ],
    "cheatRefs": [
      {
        "g": "非谓语",
        "rows": [
          1
        ]
      }
    ],
    "parts": [
      {
        "t": "My mother",
        "c": "subj",
        "label": "主语"
      },
      {
        "t": "gets up early",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "目的状语位置"
      },
      {
        "t": "breakfast for us every morning.",
        "c": "obj"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 508,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b5-i1",
    "pre": "Lily is good at ",
    "post": ". She often swims in the river near her home.",
    "given": "swim",
    "pos": "动词",
    "point": "介词后 doing",
    "pointOptions": [
      "介词后 doing",
      "动名词作宾语",
      "不定式作宾语",
      "表目的 to do"
    ],
    "pointHint": "介词 at 之后的动词要用什么形式？swim 的 -ing 怎么拼？",
    "icptWhy": "at 是介词、后面跟着的动作是她擅长的内容。想想：介词后面的动词要以什么形式出现？",
    "answer": "swimming",
    "wrong": {
      "swim": {
        "type": "形式错",
        "rule": "介词后接 doing"
      },
      "to swim": {
        "type": "形式错",
        "rule": "介词后不接 to do，接 doing"
      },
      "swam": {
        "type": "形式错",
        "rule": "介词后接 doing，不用过去式"
      }
    },
    "clues": [
      "介词 at + doing",
      "swim → swimming"
    ],
    "cheatRefs": [
      {
        "g": "非谓语",
        "rows": [
          2
        ]
      }
    ],
    "parts": [
      {
        "t": "Lily",
        "c": "subj",
        "label": "主语"
      },
      {
        "t": "is good at",
        "c": "pred",
        "label": "系表 + 介词"
      },
      {
        "blank": true,
        "label": "介词宾语位置"
      },
      {
        "t": ". She often swims in the river near her home.",
        "c": "adv",
        "label": "补充说明"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 509,
    "source": {
      "kind": "专项",
      "ref": "raw/天津中考真题/赠品/初中英语资料/中考非谓语动词考点.doc · 介词后 doing 例句（She is good at swimming.）；例句改编（句首补 Lily、句尾补 swimming 分句）"
    },
    "givenPos": "动词"
  },
  {
    "id": "b5-i2",
    "pre": "He is used to ",
    "post": " to his office every day.",
    "given": "walk",
    "pos": "动词",
    "point": "介词后 doing",
    "pointOptions": [
      "介词后 doing",
      "动名词作宾语",
      "不定式作宾语",
      "表目的 to do"
    ],
    "pointHint": "be used to doing 表示“习惯于做某事”——to 在这里是介词，后面接 doing。",
    "icptWhy": "be used to 里的 to 是介词、不是不定式的小品词——后面跟的是习惯的动作。想想：这里的 to 该按介词还是不定式处理？",
    "answer": "walking",
    "wrong": {
      "walk": {
        "type": "形式错",
        "rule": "be used to 后接 doing"
      },
      "to walk": {
        "type": "形式错",
        "rule": "这里的 to 是介词，不接动词原形"
      },
      "walked": {
        "type": "形式错",
        "rule": "介词后接 doing，不用过去式"
      }
    },
    "clues": [
      "be used to + doing",
      "walk → walking"
    ],
    "cheatRefs": [
      {
        "g": "非谓语",
        "rows": [
          2
        ]
      }
    ],
    "parts": [
      {
        "t": "He",
        "c": "subj",
        "label": "主语"
      },
      {
        "t": "is used to",
        "c": "pred",
        "label": "谓语 + 介词"
      },
      {
        "blank": true,
        "label": "介词宾语位置"
      },
      {
        "t": "to his office every day.",
        "c": "adv"
      }
    ],
    "hard": true,
    "diagram": {
      "subj": "He",
      "blank": "walking",
      "blankLabel": "介词宾语位置（be used to + doing）",
      "why": "be used to 表示“习惯于”，to 是介词，后面的动词要用 walking。"
    },
    "difficulty": "中考",
    "variantGroup": 509,
    "source": {
      "kind": "专项",
      "ref": "raw/天津中考真题/赠品/初中英语资料/中考非谓语动词考点.doc · be used to doing 例句（He is used to walking to his office every day.）；例句空格化改编"
    },
    "givenPos": "动词"
  },
  {
    "id": "b5-i3",
    "pre": "Mother prefers to travel by bus, but father always sticks to ",
    "post": " to work every day.",
    "given": "drive",
    "pos": "动词",
    "point": "介词后 doing",
    "pointOptions": [
      "介词后 doing",
      "动名词作宾语",
      "不定式作宾语",
      "表目的 to do"
    ],
    "pointHint": "stick to 中的 to 是介词——介词后的动词用什么形式？drive 的 -ing 怎么拼？",
    "icptWhy": "sticks 后面的 to 是介词、坚持的就是开车上班这件事。想想：介词 to 后面的动词要以什么形式出现？",
    "answer": "driving",
    "wrong": {
      "drive": {
        "type": "形式错",
        "rule": "stick to 后接 doing"
      },
      "to drive": {
        "type": "形式错",
        "rule": "这里的 to 是介词，不接动词原形"
      },
      "drove": {
        "type": "形式错",
        "rule": "介词后接 doing，不用过去式"
      }
    },
    "clues": [
      "stick to + doing",
      "drive → driving"
    ],
    "cheatRefs": [
      {
        "g": "非谓语",
        "rows": [
          2
        ]
      }
    ],
    "parts": [
      {
        "t": "Mother prefers to travel by bus,",
        "c": "subj",
        "label": "分句一"
      },
      {
        "t": "but father always sticks to",
        "c": "pred",
        "label": "分句二谓语 + 介词"
      },
      {
        "blank": true,
        "label": "介词宾语位置"
      },
      {
        "t": "to work every day.",
        "c": "adv"
      }
    ],
    "hard": true,
    "diagram": {
      "subj": "father",
      "blank": "driving",
      "blankLabel": "介词宾语位置（stick to + doing）",
      "why": "stick to 表示“坚持”，to 是介词，后面的动词要用 driving。"
    },
    "difficulty": "中考",
    "variantGroup": 509,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/赠品/初中英语资料/中考英语试题分类汇编-单选.txt · 非谓语动词（2010·湖北省黄冈市，43）；单选改编（原空 to driving——stick to 的介词留句面、travel 细节改写为 bus/work）"
    },
    "givenPos": "动词"
  },
  {
    "id": "b5-inf1",
    "pre": "Don't forget ",
    "post": " an umbrella with you. It's going to rain.",
    "given": "take",
    "pos": "动词",
    "point": "不定式作宾语",
    "pointOptions": [
      "不定式作宾语",
      "表目的 to do",
      "动名词作宾语",
      "介词后 doing"
    ],
    "pointHint": "forget to do 表示“忘记要做某事”——雨要下了，别忘了带伞。",
    "icptWhy": "伞还没带、是接下来要做的事——别忘了去做它。想想：要做而没做的事，forget 后面接什么形式？",
    "answer": "to take",
    "wrong": {
      "take": {
        "type": "形式错",
        "rule": "forget to do 表忘记要做"
      },
      "taking": {
        "type": "形式错",
        "rule": "forget doing 表“忘了做过”，与语境不符"
      },
      "took": {
        "type": "形式错",
        "rule": "forget 后接 to do，不用过去式"
      }
    },
    "clues": [
      "forget + to do（要做的事）",
      "take 照抄"
    ],
    "cheatRefs": [
      {
        "g": "非谓语",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "Don't forget",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "宾语位置"
      },
      {
        "t": "an umbrella with you. It's going to rain.",
        "c": "obj",
        "label": "不定式的宾语"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 513,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/赠品/初中英语资料/中考英语试题分类汇编-单选.txt · 非谓语动词（2010·陕西省，25）；单选改编（原题双空 to take;with——取不定式空、with you 留句面）"
    },
    "givenPos": "动词"
  },
  {
    "id": "b5-inf2",
    "pre": "She wanted ",
    "post": " home earlier that day.",
    "given": "get",
    "pos": "动词",
    "point": "不定式作宾语",
    "pointOptions": [
      "不定式作宾语",
      "表目的 to do",
      "动名词作宾语",
      "介词后 doing"
    ],
    "pointHint": "want 之后接 to do——get 怎么放？",
    "icptWhy": "wanted 已站在空格前面——想的就是早点到家这件事。想想：want 后面安排的这个动作，该以什么形式出现？",
    "answer": "to get",
    "wrong": {
      "get": {
        "type": "形式错",
        "rule": "want 后接 to do"
      },
      "getting": {
        "type": "形式错",
        "rule": "want 后接 to do，不接 doing"
      },
      "got": {
        "type": "形式错",
        "rule": "want 后接 to do；过去式也不行"
      }
    },
    "clues": [
      "want + to do",
      "get 照抄"
    ],
    "cheatRefs": [
      {
        "g": "非谓语",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "She",
        "c": "subj",
        "label": "主语"
      },
      {
        "t": "wanted",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "宾语位置"
      },
      {
        "t": "home earlier that day.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 513,
    "source": {
      "kind": "专项",
      "ref": "raw/天津中考真题/赠品/初中英语资料/中考非谓语动词考点.doc · 不定式作宾语例句（She wanted to get home earlier that day.）；例句空格化改编"
    },
    "givenPos": "动词"
  },
  {
    "id": "b5-mod1",
    "pre": "This is a secret between you and me. You mustn't ",
    "post": " it to others.",
    "given": "tell",
    "pos": "动词",
    "point": "情态动词后接原形",
    "pointOptions": [
      "情态动词后接原形",
      "三单（主谓一致）",
      "动名词作宾语",
      "不定式作宾语"
    ],
    "pointHint": "mustn't 之后动词一律用原形。",
    "icptWhy": "mustn't 已站在空格前面，它后面跟着的动词是这句话真正的谓语。想想：情态动词后面的动词要变尾巴吗？",
    "answer": "tell",
    "wrong": {
      "tells": {
        "type": "形式错",
        "rule": "mustn't 后接动词原形"
      },
      "told": {
        "type": "形式错",
        "rule": "mustn't 后接动词原形，不加 -ed"
      },
      "telling": {
        "type": "形式错",
        "rule": "mustn't 后接动词原形，不用 -ing"
      }
    },
    "clues": [
      "mustn't + 原形",
      "tell 照抄"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          0
        ]
      }
    ],
    "parts": [
      {
        "t": "This is a secret between you and me.",
        "c": "subj",
        "label": "前句"
      },
      {
        "t": "You mustn't",
        "c": "pred",
        "label": "主语 + 情态动词"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": "it to others.",
        "c": "obj"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 514,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/赠品/初中英语资料/中考英语试题分类汇编-单选.txt · 情态动词和系动词（2010·广西省梧州市，43）；单选改编"
    },
    "givenPos": "动词"
  },
  {
    "id": "b5-mod2",
    "pre": "Her mother was ill, so she had to ",
    "post": " at home and look after her.",
    "given": "stay",
    "pos": "动词",
    "point": "情态动词后接原形",
    "pointOptions": [
      "情态动词后接原形",
      "三单（主谓一致）",
      "动名词作宾语",
      "不定式作宾语"
    ],
    "pointHint": "had to 中的 to 是不定式符号，之后接动词原形：stay。",
    "icptWhy": "had to 表达“不得不”，to 后面跟着的动词是真正谓语。想想：to 后面的动词要变尾巴吗？",
    "answer": "stay",
    "wrong": {
      "stayed": {
        "type": "形式错",
        "rule": "had to 后接原形 stay"
      },
      "staying": {
        "type": "形式错",
        "rule": "to 后接动词原形，不用 -ing"
      },
      "stays": {
        "type": "形式错",
        "rule": "to 后接动词原形，不加 -s"
      }
    },
    "clues": [
      "had to + 原形",
      "stay 照抄"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          0
        ]
      }
    ],
    "parts": [
      {
        "t": "Her mother was ill,",
        "c": "adv",
        "label": "原因分句"
      },
      {
        "t": "so she had to",
        "c": "pred",
        "label": "主句主语 + had to"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": "at home and look after her.",
        "c": "obj"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 514,
    "source": {
      "kind": "专项",
      "ref": "raw/天津中考真题/赠品/初中英语资料/初中英语情态动词详解练习题.doc · 巩固练习一 第 5 句；例句改编（两分句并句、空格取 stay）"
    },
    "givenPos": "动词"
  },
  {
    "id": "b5-lv1",
    "pre": "—What do you think of the cake?—I like it very much. It tastes ",
    "post": ".",
    "given": "good",
    "pos": "形容词",
    "point": "系动词后接形容词",
    "pointOptions": [
      "系动词后接形容词",
      "形容词变副词",
      "修饰实义动词",
      "最高级"
    ],
    "pointHint": "taste 在这里是系动词，后面接形容词；good 本身就是形容词，不再变形。",
    "icptWhy": "空格站在 tastes 后面的表语位置、说明蛋糕的味道。想想：系动词后面的词该是形容词还是副词？",
    "answer": "good",
    "wrong": {
      "well": {
        "type": "形式错",
        "rule": "taste 是系动词，后面接形容词 good；well 是副词"
      },
      "goodly": {
        "type": "拼写错",
        "rule": "没有这个词，此处就用 good"
      },
      "badly": {
        "type": "形式错",
        "rule": "与后文我很喜欢矛盾"
      }
    },
    "clues": [
      "taste 系动词 + 形容词",
      "good 照抄"
    ],
    "cheatRefs": [
      {
        "g": "形容词",
        "rows": [
          0
        ]
      }
    ],
    "parts": [
      {
        "t": "—What do you think of the cake?—I like it very much. It tastes",
        "c": "pred",
        "label": "主系表"
      },
      {
        "blank": true,
        "label": "表语位置"
      },
      {
        "t": ".",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 510,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/赠品/初中英语资料/中考英语试题分类汇编-单选.txt · 情态动词和系动词（2010·湖南省娄底市，7）；单选改编"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b5-lv2",
    "pre": "Is this a photo of your daughter? She looks ",
    "post": " in the pink dress!",
    "given": "lovely",
    "pos": "形容词",
    "point": "系动词后接形容词",
    "pointOptions": [
      "系动词后接形容词",
      "形容词变副词",
      "修饰实义动词",
      "最高级"
    ],
    "pointHint": "look 在这里是系动词，后面接形容词；lovely 本身就是形容词，不再变形。",
    "icptWhy": "空格站在 looks 后面的表语位置、说明她穿这条裙子的样子。想想：look 后面该接形容词还是副词？",
    "answer": "lovely",
    "wrong": {
      "lovelily": {
        "type": "拼写错",
        "rule": "没有这个词，lovely 本身就是形容词"
      },
      "love": {
        "type": "形式错",
        "rule": "love 是动词/名词，此处要用形容词 lovely"
      },
      "politely": {
        "type": "形式错",
        "rule": "politely 是副词，系动词后要用形容词"
      }
    },
    "clues": [
      "look 系动词 + 形容词",
      "lovely 照抄"
    ],
    "cheatRefs": [
      {
        "g": "形容词",
        "rows": [
          0
        ]
      }
    ],
    "parts": [
      {
        "t": "Is this a photo of your daughter? She looks",
        "c": "pred",
        "label": "主系表"
      },
      {
        "blank": true,
        "label": "表语位置"
      },
      {
        "t": "in the pink dress!",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 510,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/赠品/初中英语资料/中考英语试题分类汇编-单选.txt · 情态动词和系动词（2010·上海市，36）；单选改编（原题 danguter 为提取噪声 → daughter 规范化）"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b5-lv3",
    "pre": "Though his grandmother lives alone, she never feels ",
    "post": ". Her children often call her.",
    "given": "lonely",
    "pos": "形容词",
    "point": "系动词后接形容词",
    "pointOptions": [
      "系动词后接形容词",
      "形容词变副词",
      "修饰实义动词",
      "最高级"
    ],
    "pointHint": "feel 在这里是系动词，后面接形容词；never feels lonely 不觉得孤独——lonely 本身就是形容词，不再变形。",
    "icptWhy": "空格站在 feels 后面的表语位置、说明祖母的心情；句首的 alone 只说她独居。想想：feels 后面该接形容词还是副词？alone 和 lonely 说的各是什么？",
    "answer": "lonely",
    "wrong": {
      "alone": {
        "type": "形式错",
        "rule": "alone 表“独自一人”的客观状态，说心里孤独要用 lonely"
      },
      "lonelily": {
        "type": "拼写错",
        "rule": "没有这个词，此处就用 lonely"
      },
      "well": {
        "type": "形式错",
        "rule": "feel well 表身体好，此处说的是心情"
      }
    },
    "clues": [
      "feel 系动词 + 形容词（心情）",
      "lonely 照抄（alone 独居 / lonely 孤独）"
    ],
    "cheatRefs": [
      {
        "g": "形容词",
        "rows": [
          0
        ]
      }
    ],
    "parts": [
      {
        "t": "Though his grandmother lives alone,",
        "c": "adv",
        "label": "让步从句"
      },
      {
        "t": "she never feels",
        "c": "pred",
        "label": "主系表"
      },
      {
        "blank": true,
        "label": "表语位置"
      },
      {
        "t": ". Her children often call her.",
        "c": "adv"
      }
    ],
    "hard": true,
    "diagram": {
      "subj": "she",
      "blank": "lonely",
      "blankLabel": "表语位置（feel + 形容词）",
      "why": "feels 是系动词，后面接说明心情的形容词；句首 lives alone 说的是独居状态，心情不孤独用 lonely。"
    },
    "difficulty": "中考",
    "variantGroup": 510,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/赠品/初中英语资料/中考英语试题分类汇编-单选.txt · 情态动词和系动词（2010·江苏省无锡市，9）；单选改编（原题双空 alone;lonely——取第二空、alone 留句面；句尾补 Her children often call her）"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b5-adv1",
    "pre": "—How ",
    "post": " it rained this early morning!—Yes. But none of the students in our class was late for school.",
    "given": "heavy",
    "pos": "副词",
    "point": "修饰实义动词",
    "subPoints": [
      "形容词变副词"
    ],
    "pointOptions": [
      "修饰实义动词",
      "形容词变副词",
      "系动词后接形容词",
      "副词比较级 / 最高级"
    ],
    "pointHint": "空格修饰动词 rained——雨下得怎么样？heavy 变副词，词尾 y 要怎么处理？",
    "icptWhy": "空格说明雨下得大不大——修饰的是下雨这个动作。想想：修饰实义动词，该是形容词还是别的词性的词？",
    "answer": "heavily",
    "wrong": {
      "heavy": {
        "type": "形式错",
        "rule": "修饰动词要用副词 heavily"
      },
      "heavier": {
        "type": "形式错",
        "rule": "句中没有比较，不用比较级"
      },
      "heaviness": {
        "type": "形式错",
        "rule": "-ness 构成名词，不能修饰动词"
      }
    },
    "clues": [
      "修饰动作 → 副词",
      "heavy → heavily"
    ],
    "cheatRefs": [
      {
        "g": "副词",
        "rows": [
          0
        ]
      }
    ],
    "parts": [
      {
        "t": "—How",
        "c": "pred",
        "label": "感叹句引导词"
      },
      {
        "blank": true,
        "label": "状语位置"
      },
      {
        "t": "it rained this early morning!—Yes. But none of the students in our class was late for school.",
        "c": "pred",
        "label": "感叹句余部 + 应答"
      }
    ],
    "hard": true,
    "diagram": {
      "subj": "it",
      "blank": "heavily",
      "blankLabel": "状语位置（修饰实义动词）",
      "why": "How 引出的感叹句里，空格修饰动词 rained，要用副词 heavily。"
    },
    "difficulty": "中考",
    "variantGroup": 511,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/赠品/初中英语资料/中考英语试题分类汇编-单选.txt · 代词（2010·湖南省娄底市，2）；单选改编（原句 How heavily it rained this early morning.——副词空格化）"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b5-adv2",
    "pre": "The children are playing ",
    "post": " on the playground after class.",
    "given": "happy",
    "pos": "副词",
    "point": "修饰实义动词",
    "subPoints": [
      "形容词变副词"
    ],
    "pointOptions": [
      "修饰实义动词",
      "形容词变副词",
      "系动词后接形容词",
      "副词比较级 / 最高级"
    ],
    "pointHint": "空格修饰动词 are playing——玩得怎么样？happy 变副词，词尾 y 要怎么处理？",
    "icptWhy": "空格说明孩子们玩得开不开心——修饰的是玩耍这个动作。想想：修饰实义动词，该是形容词还是别的词性的词？",
    "answer": "happily",
    "wrong": {
      "happy": {
        "type": "形式错",
        "rule": "修饰动词要用副词 happily"
      },
      "happier": {
        "type": "形式错",
        "rule": "句中没有比较，不用比较级"
      },
      "happiness": {
        "type": "形式错",
        "rule": "-ness 构成名词，不能修饰动词"
      }
    },
    "clues": [
      "修饰动作 → 副词",
      "happy → happily（y 变 i）"
    ],
    "cheatRefs": [
      {
        "g": "副词",
        "rows": [
          0
        ]
      }
    ],
    "parts": [
      {
        "t": "The children",
        "c": "subj",
        "label": "主语"
      },
      {
        "t": "are playing",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "状语位置"
      },
      {
        "t": "on the playground after class.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 511,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b5-adv3",
    "pre": "Please close the door ",
    "post": " . The baby is sleeping in the next room.",
    "given": "quiet",
    "pos": "副词",
    "point": "修饰实义动词",
    "subPoints": [
      "形容词变副词"
    ],
    "pointOptions": [
      "修饰实义动词",
      "形容词变副词",
      "系动词后接形容词",
      "副词比较级 / 最高级"
    ],
    "pointHint": "空格修饰动词 close——关门要怎么关？quiet 变副词，怎么变？",
    "icptWhy": "轻声关门是因为宝宝在睡觉——空格说的是关门这个动作的方式。想想：修饰实义动词，该是形容词还是别的词性的词？",
    "answer": "quietly",
    "wrong": {
      "quiet": {
        "type": "形式错",
        "rule": "修饰动词要用副词 quietly"
      },
      "quieter": {
        "type": "形式错",
        "rule": "句中没有比较，不用比较级"
      },
      "quietness": {
        "type": "形式错",
        "rule": "-ness 构成名词，不能修饰动词"
      }
    },
    "clues": [
      "修饰动作 → 副词",
      "quiet → quietly"
    ],
    "cheatRefs": [
      {
        "g": "副词",
        "rows": [
          0
        ]
      }
    ],
    "parts": [
      {
        "t": "Please close",
        "c": "pred",
        "label": "谓语"
      },
      {
        "t": "the door",
        "c": "obj",
        "label": "宾语"
      },
      {
        "blank": true,
        "label": "状语位置"
      },
      {
        "t": ". The baby is sleeping in the next room.",
        "c": "adv",
        "label": "原因补充"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 511,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b5-neg1",
    "pre": "It was ",
    "post": " for him to get there on time because of the heavy rain.",
    "given": "possible",
    "pos": "形容词",
    "point": "un- / in- / dis-",
    "subPoints": [
      "系动词后接形容词"
    ],
    "pointOptions": [
      "un- / in- / dis-",
      "派生（名词↔动词↔形容词）",
      "系动词后接形容词",
      "形容词变副词"
    ],
    "pointHint": "大雨挡路、准时赶到没有可能：possible 前加否定前缀 im-。",
    "icptWhy": "后面交代了大雨的原因——准时赶到这件事说不通。想想：不可能，possible 前面该添什么？",
    "answer": "impossible",
    "wrong": {
      "possible": {
        "type": "形式错",
        "rule": "与后文大雨的原因矛盾，要加否定前缀"
      },
      "unpossible": {
        "type": "拼写错",
        "rule": "possible 的否定前缀是 im-：impossible"
      },
      "possibly": {
        "type": "形式错",
        "rule": "-ly 构成副词，be 动词后要用形容词"
      }
    },
    "clues": [
      "语境反义 → 否定前缀",
      "possible → impossible（im-）"
    ],
    "cheatRefs": [
      {
        "g": "否定前缀",
        "rows": [
          0
        ]
      }
    ],
    "parts": [
      {
        "t": "It was",
        "c": "pred",
        "label": "形式主语结构"
      },
      {
        "blank": true,
        "label": "表语位置"
      },
      {
        "t": "for him to get there on time because of the heavy rain.",
        "c": "obj",
        "label": "不定式复合结构 + 原因"
      }
    ],
    "hard": true,
    "diagram": {
      "subj": "It",
      "blank": "impossible",
      "blankLabel": "表语位置（否定前缀 im-）",
      "why": "It is/was + 形容词 + for sb. + to do 结构中，空格是说明“不可能”的形容词：possible 加前缀 im-。"
    },
    "difficulty": "中考",
    "variantGroup": 512,
    "source": {
      "kind": "专项",
      "ref": "raw/天津中考真题/赠品/初中英语资料/中考非谓语动词考点.doc · It is+形容词+for sb.+to do 例句（It was impossible for him to get there on time.）；例句改编（空格化 + 补 because of the heavy rain 原因）"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b5-neg2",
    "pre": "Jim eats too much and never does sports. He is getting ",
    "post": " these days.",
    "given": "healthy",
    "pos": "形容词",
    "point": "un- / in- / dis-",
    "subPoints": [
      "系动词后接形容词"
    ],
    "pointOptions": [
      "un- / in- / dis-",
      "派生（名词↔动词↔形容词）",
      "系动词后接形容词",
      "形容词变副词"
    ],
    "pointHint": "吃得多又不运动，身体会不健康：healthy 前加否定前缀 un-。",
    "icptWhy": "前文交代了不运动的习惯——后面的变化只能是坏方向。想想：不健康，healthy 前面该添什么？",
    "answer": "unhealthy",
    "wrong": {
      "healthy": {
        "type": "形式错",
        "rule": "与吃得多不运动的语境相反，要加否定前缀"
      },
      "unhealth": {
        "type": "拼写错",
        "rule": "否定前缀加在整个词前：unhealthy"
      },
      "health": {
        "type": "形式错",
        "rule": "health 是名词“健康”，此处要用形容词"
      }
    },
    "clues": [
      "语境反义 → 否定前缀",
      "healthy → unhealthy"
    ],
    "cheatRefs": [
      {
        "g": "否定前缀",
        "rows": [
          0
        ]
      }
    ],
    "parts": [
      {
        "t": "Jim eats too much and never does sports.",
        "c": "subj",
        "label": "原因前句"
      },
      {
        "t": "He is getting",
        "c": "pred",
        "label": "主系表"
      },
      {
        "blank": true,
        "label": "表语位置"
      },
      {
        "t": "these days.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 512,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b5-neg3",
    "pre": "It is ",
    "post": " to talk loudly in the library. Please keep quiet.",
    "given": "polite",
    "pos": "形容词",
    "point": "un- / in- / dis-",
    "subPoints": [
      "系动词后接形容词"
    ],
    "pointOptions": [
      "un- / in- / dis-",
      "派生（名词↔动词↔形容词）",
      "系动词后接形容词",
      "形容词变副词"
    ],
    "pointHint": "在图书馆大声说话不礼貌：polite 前加否定前缀 im-（p 开头的词根）。",
    "icptWhy": "后文要求保持安静——大声说话当然没礼貌。想想：p 开头的词，否定前缀该用哪个？",
    "answer": "impolite",
    "wrong": {
      "polite": {
        "type": "形式错",
        "rule": "与后文 keep quiet 矛盾，要加否定前缀"
      },
      "unpolite": {
        "type": "拼写错",
        "rule": "p 开头的词根用 im-：impolite"
      },
      "politely": {
        "type": "形式错",
        "rule": "-ly 构成副词，be 动词后要用形容词"
      }
    },
    "clues": [
      "语境反义 + p 开头 → im-",
      "polite → impolite"
    ],
    "cheatRefs": [
      {
        "g": "否定前缀",
        "rows": [
          0,
          1
        ]
      }
    ],
    "parts": [
      {
        "t": "It is",
        "c": "pred",
        "label": "形式主语结构"
      },
      {
        "blank": true,
        "label": "表语位置"
      },
      {
        "t": "to talk loudly in the library. Please keep quiet.",
        "c": "obj",
        "label": "不定式 + 要求"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 512,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b5-acp1",
    "pre": "You should get up ",
    "post": " tomorrow morning, or you won't catch the first train.",
    "given": "early",
    "pos": "副词",
    "point": "副词比较级 / 最高级",
    "pointOptions": [
      "副词比较级 / 最高级",
      "比较级",
      "最高级",
      "形容词变副词"
    ],
    "pointHint": "比平常更早起床才赶得上头班车——副词 early 的比较级怎么拼？词尾 y 要怎么处理？",
    "icptWhy": "空格修饰 get up 这个动作，赶头班车暗含与往常比较。想想：修饰动作又要比早晚，early 该怎么变？",
    "answer": "earlier",
    "wrong": {
      "early": {
        "type": "形式错",
        "rule": "要比往常早，用副词比较级 earlier"
      },
      "earliest": {
        "type": "形式错",
        "rule": "没有“最早”的比较范围，这里是比平常更早"
      },
      "earlist": {
        "type": "拼写错",
        "rule": "y 变 i 加 -er：earlier"
      }
    },
    "clues": [
      "修饰 get up + 隐含比较 → earlier",
      "early → earlier（y 变 i）"
    ],
    "cheatRefs": [
      {
        "g": "副词",
        "rows": [
          2
        ]
      }
    ],
    "parts": [
      {
        "t": "You",
        "c": "subj",
        "label": "主语"
      },
      {
        "t": "should get up",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "状语位置"
      },
      {
        "t": "tomorrow morning, or you won't catch the first train.",
        "c": "adv",
        "label": "时间 + 结果"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 515,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b5-acp2",
    "pre": "Could you please speak ",
    "post": " ? We can't follow you.",
    "given": "slow",
    "pos": "副词",
    "point": "副词比较级 / 最高级",
    "pointOptions": [
      "副词比较级 / 最高级",
      "比较级",
      "最高级",
      "形容词变副词"
    ],
    "pointHint": "说得更慢一点才能听懂：多音节副词比较级在前面加 more。",
    "icptWhy": "空格修饰动词 speak，请求对方说得更慢——和现在相比。想想：slowly 的比较级走哪条路？",
    "answer": "more slowly",
    "wrong": {
      "slow": {
        "type": "形式错",
        "rule": "修饰动词要用副词，且要比现在更慢"
      },
      "slowlier": {
        "type": "拼写错",
        "rule": "slowly 的比较级在前面加 more"
      },
      "most slowly": {
        "type": "形式错",
        "rule": "这里是和现在比，用比较级不用最高级"
      }
    },
    "clues": [
      "修饰 speak + 比较含义 → more slowly",
      "slow → more slowly"
    ],
    "cheatRefs": [
      {
        "g": "副词",
        "rows": [
          2
        ]
      }
    ],
    "parts": [
      {
        "t": "Could you please",
        "c": "pred",
        "label": "请求"
      },
      {
        "t": "speak",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "状语位置"
      },
      {
        "t": "? We can't follow you.",
        "c": "obj",
        "label": "原因补充"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 515,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b5-s1",
    "pre": "This piece of music ",
    "post": " beautiful. Who wrote it?",
    "given": "sound",
    "pos": "动词",
    "point": "三单（主谓一致）",
    "subPoints": [
      "一般现在时"
    ],
    "pointOptions": [
      "三单（主谓一致）",
      "一般现在时",
      "一般过去时",
      "现在进行时"
    ],
    "pointHint": "主语中心词 piece 是第三人称单数，sound 加 -s。",
    "icptWhy": "主语中心词是 piece（单数）、句子说的是这首曲子听起来的感受。想想：主语是三单时，谓语位置的词尾巴该怎么变？",
    "answer": "sounds",
    "wrong": {
      "sound": {
        "type": "形式错",
        "rule": "主语三单，动词要加 -s"
      },
      "sounding": {
        "type": "形式错",
        "rule": "这里缺谓语动词，不能用 -ing 形式"
      },
      "sounded": {
        "type": "形式错",
        "rule": "句子说的是现在的听感，不用过去式"
      }
    },
    "clues": [
      "主语三单 → 动词加 -s",
      "sound → sounds"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          2
        ]
      }
    ],
    "parts": [
      {
        "t": "This piece of music",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": "beautiful. Who wrote it?",
        "c": "obj",
        "label": "表语 + 追问"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 516,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/赠品/初中英语资料/中考英语试题分类汇编-单选.txt · 情态动词和系动词（2010·江苏省宿迁市，9）；单选改编"
    },
    "givenPos": "动词"
  },
  {
    "id": "b5-s2",
    "pre": "Nearly three fourths of the earth ",
    "post": " covered by sea.",
    "given": "be",
    "pos": "动词",
    "point": "三单（主谓一致）",
    "subPoints": [
      "一般现在时"
    ],
    "pointOptions": [
      "三单（主谓一致）",
      "一般现在时",
      "一般过去时",
      "现在进行时"
    ],
    "pointHint": "分数作主语时谓语与它指代的名词一致——the earth 是单数，be 该用哪个形式？",
    "icptWhy": "分数 three fourths 作主语、真正决定单复数的是它指代的 the earth（单数）。想想：分数后面的名词是单数还是复数？be 该用哪个？",
    "answer": "is",
    "wrong": {
      "are": {
        "type": "形式错",
        "rule": "the earth 是单数，be 用 is"
      },
      "been": {
        "type": "形式错",
        "rule": "这里缺谓语动词，不能只用过去分词"
      },
      "was": {
        "type": "形式错",
        "rule": "句子说的是地理事实，用一般现在时"
      }
    },
    "clues": [
      "分数 + 单数名词 → is",
      "be → is"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          2
        ]
      }
    ],
    "parts": [
      {
        "t": "Nearly three fourths of the earth",
        "c": "subj",
        "label": "主语（分数短语）"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": "covered by sea.",
        "c": "obj",
        "label": "谓语余部"
      }
    ],
    "hard": true,
    "diagram": {
      "subj": "three fourths of the earth",
      "blank": "is",
      "blankLabel": "谓语位置（分数作主语的主谓一致）",
      "why": "分数作主语时，谓语的单复数跟分数指代的名词走：the earth 是单数，be 用 is。"
    },
    "difficulty": "中考",
    "variantGroup": 516,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/赠品/初中英语资料/中考英语试题分类汇编-单选.txt · 数词（2010·江苏省无锡市，1）；单选改编（原题双空 three fourths;is——取 be 空、分数短语留句面）"
    },
    "givenPos": "动词"
  },
  {
    "id": "b6-lv1",
    "pre": "Tom is not good at math. He always feels ",
    "post": " before he takes a math test.",
    "given": "nervous",
    "pos": "形容词",
    "point": "系动词后接形容词",
    "pointOptions": [
      "系动词后接形容词",
      "形容词变副词",
      "修饰实义动词",
      "比较级"
    ],
    "pointHint": "feel 是系动词，后面的表语要用形容词：nervous 本身就是形容词，不再变形。",
    "icptWhy": "空格站在 <b>feels</b> 后面的表语位置、说明汤姆考试前的状态，后文点明是数学考试。想想：be / feel 这类系动词后面该站什么词性的词？",
    "answer": "nervous",
    "wrong": {
      "nervously": {
        "type": "形式错",
        "rule": "feel 是系动词，表语要用形容词，不用副词"
      },
      "nervousness": {
        "type": "形式错",
        "rule": "-ness 构成名词，这里缺的是形容词"
      },
      "more nervous": {
        "type": "形式错",
        "rule": "句中没有比较，不用比较级"
      }
    },
    "clues": [
      "feel + 形容词",
      "nervous 照抄"
    ],
    "cheatRefs": [
      {
        "g": "形容词",
        "rows": [
          0
        ]
      }
    ],
    "parts": [
      {
        "t": "Tom",
        "c": "subj",
        "label": "主语"
      },
      {
        "t": "is not good at math. He always feels",
        "c": "pred",
        "label": "主系表"
      },
      {
        "blank": true,
        "label": "表语位置"
      },
      {
        "t": "before he takes a math test.",
        "c": "adv",
        "label": "时间状语从句"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 604,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/赠品/初中英语资料/中考英语试题分类汇编-单选.txt · 形容词（2010·浙江省湖州市，20）；单选改编（her takes→he takes 笔误订正）"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b6-lv2",
    "pre": "—The coffee is good. —That's right. It will taste ",
    "post": " with some milk.",
    "given": "good",
    "pos": "形容词",
    "point": "系动词后接形容词",
    "subPoints": [
      "比较级"
    ],
    "pointOptions": [
      "比较级",
      "最高级",
      "系动词后接形容词",
      "形容词变副词"
    ],
    "pointHint": "taste 是系动词，表语用形容词；加了牛奶跟现在比表示\"更好\"——good 的比较级不规则，不加 more，怎么拼？",
    "icptWhy": "空格站在 <b>taste</b> 后面的表语位置，前半句已承认咖啡现在不错。想想：加了牛奶以后跟现在比，味道表示\"更好\"的，是什么词性的词？good 的比较级怎么拼？",
    "answer": "better",
    "wrong": {
      "good": {
        "type": "形式错",
        "rule": "加了牛奶比现在更好，两者比要用比较级 better"
      },
      "more good": {
        "type": "拼写错",
        "rule": "good 的比较级是 better，不能加 more"
      },
      "best": {
        "type": "形式错",
        "rule": "这里是加了牛奶与不加比，两者比较不用最高级"
      }
    },
    "clues": [
      "taste 系动词 → 表语用形容词",
      "两者比 → good 变 better（不规则比较级）"
    ],
    "cheatRefs": [
      {
        "g": "形容词",
        "rows": [
          0,
          2
        ]
      }
    ],
    "parts": [
      {
        "t": "—The coffee is good. —That's right. It will taste",
        "c": "pred",
        "label": "主系表"
      },
      {
        "blank": true,
        "label": "表语位置"
      },
      {
        "t": "with some milk.",
        "c": "adv"
      }
    ],
    "hard": true,
    "diagram": {
      "subj": "It",
      "blank": "better",
      "blankLabel": "表语位置（系动词 taste + 比较级）",
      "why": "taste 是系动词，空格在表语位置；加了牛奶比现在更好，good 要用不规则比较级 better，不加 more。"
    },
    "difficulty": "中考",
    "variantGroup": 612,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/赠品/初中英语资料/中考英语试题分类汇编-单选.txt · 形容词（2010·江苏省扬州市，8）；单选改编（去语气词 Yummy）"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b6-lv3",
    "pre": "—I'm ",
    "post": ", mum. Can I have something to drink?—OK. Here's some water.",
    "given": "thirsty",
    "pos": "形容词",
    "point": "系动词后接形容词",
    "pointOptions": [
      "系动词后接形容词",
      "形容词变副词",
      "修饰实义动词",
      "比较级"
    ],
    "pointHint": "am 后面的表语用形容词：thirsty 本身就是形容词，不再变形。",
    "icptWhy": "空格站在 <b>I'm</b> 后面的表语位置，后文\"要喝的\"点明了状态。想想：be 后面该站形容词还是别的词性？",
    "answer": "thirsty",
    "wrong": {
      "thirst": {
        "type": "形式错",
        "rule": "渴的用形容词 thirsty，thirst 是名词"
      },
      "thirstily": {
        "type": "形式错",
        "rule": "be 后面的表语要用形容词，不用副词"
      },
      "hungry": {
        "type": "形式错",
        "rule": "后文说的是要喝的东西，是渴不是饿"
      }
    },
    "clues": [
      "be + 形容词",
      "thirsty 照抄"
    ],
    "cheatRefs": [
      {
        "g": "形容词",
        "rows": [
          0
        ]
      }
    ],
    "parts": [
      {
        "t": "—I'm",
        "c": "pred",
        "label": "主系表"
      },
      {
        "blank": true,
        "label": "表语位置"
      },
      {
        "t": ", mum. Can I have something to drink?—OK. Here's some water.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 604,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/赠品/初中英语资料/中考英语试题分类汇编-单选.txt · 形容词（2010·山东省莱芜市，19）；单选改编（cola 超纲改写为 water）"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b6-lv4",
    "pre": "This flower smells ",
    "post": ". I'll put it in my bedroom.",
    "given": "sweet",
    "pos": "形容词",
    "point": "系动词后接形容词",
    "pointOptions": [
      "系动词后接形容词",
      "形容词变副词",
      "修饰实义动词",
      "比较级"
    ],
    "pointHint": "smell 是感官系动词，后面的表语用形容词：sweet 本身就是形容词，不再变形。",
    "icptWhy": "空格站在 <b>smells</b> 后面的表语位置、说明花的气味。想想：smell 后面接形容词还是副词？",
    "answer": "sweet",
    "wrong": {
      "sweetly": {
        "type": "形式错",
        "rule": "smell 在这里是系动词，表语要用形容词"
      },
      "sweets": {
        "type": "形式错",
        "rule": "sweets 是名词（糖果），这里缺形容词"
      },
      "sweeter": {
        "type": "形式错",
        "rule": "句中没有比较，不用比较级"
      }
    },
    "clues": [
      "smell + 形容词",
      "sweet 照抄"
    ],
    "cheatRefs": [
      {
        "g": "形容词",
        "rows": [
          0
        ]
      }
    ],
    "parts": [
      {
        "t": "This flower",
        "c": "subj",
        "label": "主语"
      },
      {
        "t": "smells",
        "c": "pred",
        "label": "系动词"
      },
      {
        "blank": true,
        "label": "表语位置"
      },
      {
        "t": ". I'll put it in my bedroom.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 604,
    "source": {
      "kind": "专项",
      "ref": "raw/天津中考真题/赠品/初中英语资料/初中英语十大词性详解和练习.doc · 二、动词·4 感官系动词例句（This flower smells sweet.）；改编（补 I'll put it in my bedroom 延展语境）"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b6-lv5",
    "pre": "—Mum, I'm really ",
    "post": " about the result of the exam.—Cheer up. I believe you can be successful.",
    "given": "happy",
    "pos": "形容词",
    "point": "系动词后接形容词",
    "subPoints": [
      "un- / in- / dis-"
    ],
    "pointOptions": [
      "un- / in- / dis-",
      "派生（名词↔动词↔形容词）",
      "系动词后接形容词",
      "形容词变副词"
    ],
    "pointHint": "am 后面的表语用形容词；对考试结果没底、心情好不起来——happy 前加否定前缀 un-。",
    "icptWhy": "空格站在 <b>I'm</b> 后面的表语位置，后文 Cheer up 的安慰点明了心情。想想：跟 happy 意思相反，前面该添什么前缀？",
    "answer": "unhappy",
    "wrong": {
      "happy": {
        "type": "形式错",
        "rule": "与要人安慰的语境相反，要加否定前缀 un-"
      },
      "unhappily": {
        "type": "形式错",
        "rule": "be 后面的表语要用形容词"
      },
      "inhappy": {
        "type": "拼写错",
        "rule": "happy 的否定前缀是 un-：unhappy"
      }
    },
    "clues": [
      "语境反义 → 否定前缀 un-",
      "happy → unhappy"
    ],
    "cheatRefs": [
      {
        "g": "形容词",
        "rows": [
          0
        ]
      },
      {
        "g": "否定前缀",
        "rows": [
          0
        ]
      }
    ],
    "parts": [
      {
        "t": "—Mum, I'm really",
        "c": "pred",
        "label": "主系表"
      },
      {
        "blank": true,
        "label": "表语位置"
      },
      {
        "t": " about the result of the exam.—Cheer up. I believe you can be successful.",
        "c": "adv"
      }
    ],
    "hard": true,
    "diagram": {
      "subj": "I",
      "blank": "unhappy",
      "blankLabel": "表语位置（be + 否定前缀形容词）",
      "why": "空格在 be 后的表语位置；对考试结果没底、心情好不起来，happy 前加否定前缀 un-：unhappy。"
    },
    "difficulty": "中考",
    "variantGroup": 613,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/赠品/初中英语资料/中考英语试题分类汇编-单选.txt · 形容词（2010·江苏省连云港市，10）；单选改编"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b6-adv1",
    "pre": "—Do you think yesterday's math problem was difficult?—Yes. I could ",
    "post": " work it out.",
    "given": "hard",
    "pos": "副词",
    "point": "修饰实义动词",
    "subPoints": [
      "形容词变副词"
    ],
    "pointOptions": [
      "修饰实义动词",
      "形容词变副词",
      "系动词后接形容词",
      "副词比较级 / 最高级"
    ],
    "pointHint": "空格修饰 work it out 这个动作，要用副词；hard 变副词走加 -ly 那条路——但变出来的词意为\"几乎不\"，词义大变，确认是它吗？",
    "icptWhy": "空格跟在 <b>could</b> 后、说明\"做出来\"这件事做得怎么样——修饰的是动作。想想：上句说题目难，这句话想表达\"做得出\"还是\"几乎做不出\"？",
    "answer": "hardly",
    "wrong": {
      "hard": {
        "type": "形式错",
        "rule": "修饰 work 这个动作用副词；hardly 意为\"几乎不\"，hard 作副词意为\"努力地\"，不合语境"
      },
      "harder": {
        "type": "形式错",
        "rule": "句中没有比较，不用比较级"
      },
      "easily": {
        "type": "形式错",
        "rule": "easily 意为\"容易地\"，与上句 difficult 矛盾"
      }
    },
    "clues": [
      "修饰动作 → 副词",
      "hard → hardly（几乎不）"
    ],
    "cheatRefs": [
      {
        "g": "副词",
        "rows": [
          0
        ]
      }
    ],
    "parts": [
      {
        "t": "—Do you think yesterday's math problem was difficult?—Yes. I could",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "状语位置"
      },
      {
        "t": " work it out.",
        "c": "obj"
      }
    ],
    "hard": true,
    "diagram": {
      "subj": "I",
      "blank": "hardly",
      "blankLabel": "状语位置（hard→hardly 词义反转）",
      "why": "空格修饰 work it out 这个动作；上句说题目难，本句说\"几乎做不出来\"——hard 加 -ly 是 hardly（几乎不），词义大变，不是\"努力地\"。"
    },
    "difficulty": "中考",
    "variantGroup": 605,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/赠品/初中英语资料/中考英语试题分类汇编-单选.txt · 副词（2010·湖北省荆州市，17）；单选改编"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b6-adv2",
    "pre": "Look, your clothes are wet through. It must be raining ",
    "post": ".",
    "given": "heavy",
    "pos": "副词",
    "point": "修饰实义动词",
    "subPoints": [
      "形容词变副词"
    ],
    "pointOptions": [
      "修饰实义动词",
      "形容词变副词",
      "系动词后接形容词",
      "副词比较级 / 最高级"
    ],
    "pointHint": "空格修饰 raining 这个动作，形容词 heavy 要变成副词：辅音字母 + y 结尾，变 y 为 i 加 -ly。",
    "icptWhy": "空格跟在 <b>raining</b> 后面，说的是雨下得怎么样。想想：修饰实义动词该用什么词性的词？heavy 又怎么变？",
    "answer": "heavily",
    "wrong": {
      "heavy": {
        "type": "形式错",
        "rule": "修饰 raining 这个动作用副词 heavily"
      },
      "heavly": {
        "type": "拼写错",
        "rule": "辅音字母 + y 结尾要先变 y 为 i 再加 -ly：heavily"
      },
      "heavier": {
        "type": "形式错",
        "rule": "句中没有比较，不用比较级"
      }
    },
    "clues": [
      "修饰动作 → 副词",
      "heavy → heavily（变 y 为 i 加 -ly）"
    ],
    "cheatRefs": [
      {
        "g": "副词",
        "rows": [
          0
        ]
      }
    ],
    "parts": [
      {
        "t": "Look, your clothes are wet through. It must be raining",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "状语位置"
      },
      {
        "t": ".",
        "c": "obj"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 605,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/赠品/初中英语资料/中考英语试题分类汇编-单选.txt · 副词（2010·湖北省黄石市，36）；单选改编（原选项 heavity 为 heavily 笔误订正）"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b6-adv3",
    "pre": "The little monkey climbed up the tree ",
    "post": ". We all watched it from the window.",
    "given": "quick",
    "pos": "副词",
    "point": "修饰实义动词",
    "subPoints": [
      "形容词变副词"
    ],
    "pointOptions": [
      "修饰实义动词",
      "形容词变副词",
      "系动词后接形容词",
      "副词比较级 / 最高级"
    ],
    "pointHint": "空格修饰 climbed 这个动作——quick 要怎么变才能修饰动作？",
    "icptWhy": "空格跟在 <b>climbed up the tree</b> 后面，说的是爬得怎么样。想想：修饰爬这个动作，该用什么词性的词？",
    "answer": "quickly",
    "wrong": {
      "quick": {
        "type": "形式错",
        "rule": "修饰 climbed 这个动作用副词 quickly"
      },
      "quicker": {
        "type": "形式错",
        "rule": "句中没有比较，不用比较级"
      },
      "quickness": {
        "type": "形式错",
        "rule": "-ness 构成名词，不能修饰动词"
      }
    },
    "clues": [
      "修饰动作 → 副词",
      "quick → quickly"
    ],
    "cheatRefs": [
      {
        "g": "副词",
        "rows": [
          0
        ]
      }
    ],
    "parts": [
      {
        "t": "The little monkey",
        "c": "subj",
        "label": "主语"
      },
      {
        "t": "climbed up the tree",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "状语位置"
      },
      {
        "t": ". We all watched it from the window.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 605,
    "source": {
      "kind": "专项",
      "ref": "raw/天津中考真题/赠品/初中英语资料/初中英语十大词性详解和练习.doc · 八、介词·up; down 例句（The little monkey climbed up the tree quickly.）；改编（补 We all watched it from the window 延展语境）"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b6-adv4",
    "pre": "Grandma is sleeping, so Mary walks into the room ",
    "post": ".",
    "given": "quiet",
    "pos": "副词",
    "point": "修饰实义动词",
    "subPoints": [
      "形容词变副词"
    ],
    "pointOptions": [
      "修饰实义动词",
      "形容词变副词",
      "系动词后接形容词",
      "副词比较级 / 最高级"
    ],
    "pointHint": "空格修饰 walks 这个动作——quiet 要怎么变才能修饰动作？",
    "icptWhy": "空格跟在 <b>walks</b> 后面，说的是走路的样子——奶奶在睡觉，所以动作要轻。想想：修饰动作用什么词性的词？",
    "answer": "quietly",
    "wrong": {
      "quiet": {
        "type": "形式错",
        "rule": "修饰 walks 这个动作用副词 quietly"
      },
      "quite": {
        "type": "拼写错",
        "rule": "quite 意为\"相当\"，\"安静地\"是 quietly"
      },
      "quieter": {
        "type": "形式错",
        "rule": "句中没有比较，不用比较级"
      }
    },
    "clues": [
      "修饰动作 → 副词",
      "quiet → quietly"
    ],
    "cheatRefs": [
      {
        "g": "副词",
        "rows": [
          0
        ]
      }
    ],
    "parts": [
      {
        "t": "Grandma is sleeping, so Mary",
        "c": "subj",
        "label": "主语"
      },
      {
        "t": "walks into the room",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "状语位置"
      },
      {
        "t": ".",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 605,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b6-neg1",
    "pre": "—Why are you ",
    "post": ", Ben?—I was late for class again. I'm afraid Miss Li will be angry with me.",
    "given": "happy",
    "pos": "形容词",
    "point": "un- / in- / dis-",
    "subPoints": [
      "系动词后接形容词"
    ],
    "pointOptions": [
      "un- / in- / dis-",
      "派生（名词↔动词↔形容词）",
      "系动词后接形容词",
      "形容词变副词"
    ],
    "pointHint": "迟到又怕挨批评，心情好不起来：happy 前加否定前缀 un-。",
    "icptWhy": "空格站在 <b>are</b> 后面的表语位置，后文\"又迟到了、怕老师生气\"交代了原因。想想：高兴不起来，happy 前面该添什么？",
    "answer": "unhappy",
    "wrong": {
      "happy": {
        "type": "形式错",
        "rule": "与迟到怕挨批评的语境相反，要加否定前缀"
      },
      "unhappily": {
        "type": "形式错",
        "rule": "be 后面的表语要用形容词"
      },
      "dishappy": {
        "type": "拼写错",
        "rule": "happy 的否定前缀是 un-：unhappy"
      }
    },
    "clues": [
      "语境反义 → 否定前缀 un-",
      "happy → unhappy"
    ],
    "cheatRefs": [
      {
        "g": "否定前缀",
        "rows": [
          0
        ]
      }
    ],
    "parts": [
      {
        "t": "—Why are you",
        "c": "pred",
        "label": "主系表"
      },
      {
        "blank": true,
        "label": "表语位置"
      },
      {
        "t": ", Ben?—I was late for class again. I'm afraid Miss Li will be angry with me.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 607,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/赠品/初中英语资料/中考英语试题分类汇编-单选.txt · 形容词（2010·湖北省襄樊市，31）；单选改编（原题 unhappy 在问句句面，移作空格并还原为 happy）"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b6-neg2",
    "pre": "Marsha thought her friends would do something ",
    "post": " to celebrate her birthday, but they just gave her a birthday card.",
    "given": "usual",
    "pos": "形容词",
    "point": "un- / in- / dis-",
    "pointOptions": [
      "un- / in- / dis-",
      "派生（名词↔动词↔形容词）",
      "系动词后接形容词",
      "形容词变副词"
    ],
    "pointHint": "只收到一张卡片，跟\"想来做点不一样的\"相反——usual 前加否定前缀 un-。",
    "icptWhy": "空格跟在 <b>something</b> 后面作后置定语，but 后的\"只收到一张卡片\"点明了转折。想想：跟平常不一样，usual 前面该添什么？",
    "answer": "unusual",
    "wrong": {
      "usual": {
        "type": "形式错",
        "rule": "与\"只收到一张卡片\"的失望语境相反，要加否定前缀"
      },
      "unusually": {
        "type": "形式错",
        "rule": "something 后的定语要用形容词"
      },
      "inusual": {
        "type": "拼写错",
        "rule": "usual 的否定前缀是 un-：unusual"
      }
    },
    "clues": [
      "something + 形容词后置",
      "语境反义 → usual 变 unusual"
    ],
    "cheatRefs": [
      {
        "g": "否定前缀",
        "rows": [
          0
        ]
      }
    ],
    "parts": [
      {
        "t": "Marsha thought her friends would do something",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "后置定语"
      },
      {
        "t": " to celebrate her birthday, but they just gave her a birthday card.",
        "c": "adv"
      }
    ],
    "hard": true,
    "diagram": {
      "subj": "her friends",
      "blank": "unusual",
      "blankLabel": "something 后置定语（否定前缀）",
      "why": "something 后的形容词要后置；只收到一张卡片，与\"想来做点特别的\"相反——usual 前加否定前缀 un-：unusual。"
    },
    "difficulty": "中考",
    "variantGroup": 9003,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/赠品/初中英语资料/中考英语试题分类汇编-单选.txt · 形容词（2010·台湾省，5）；单选改编（原答案 special 无词形变化，改写为 usual→unusual 考否定前缀）"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b6-neg3",
    "pre": "—I think math is more interesting than English.—I ",
    "post": " with you. I like English better.",
    "given": "agree",
    "pos": "动词",
    "point": "un- / in- / dis-",
    "pointOptions": [
      "un- / in- / dis-",
      "派生（名词↔动词↔形容词）",
      "系动词后接形容词",
      "形容词变副词"
    ],
    "pointHint": "后文\"我更喜欢英语\"与对方观点相反——agree 前加否定前缀 dis-。",
    "icptWhy": "空格是这句话的<b>谓语</b>，后文\"我更喜欢英语\"表明立场与对方相反。想想：不同意，agree 前面该添什么？",
    "answer": "disagree",
    "wrong": {
      "agree": {
        "type": "形式错",
        "rule": "后文观点与对方相反，要加否定前缀 dis-"
      },
      "disagrees": {
        "type": "形式错",
        "rule": "主语是 I，动词不加 -s"
      },
      "disagreement": {
        "type": "形式错",
        "rule": "这里缺的是谓语动词，不是名词"
      }
    },
    "clues": [
      "语境反义 → 否定前缀 dis-",
      "agree → disagree"
    ],
    "cheatRefs": [
      {
        "g": "否定前缀",
        "rows": [
          0
        ]
      }
    ],
    "parts": [
      {
        "t": "—I think math is more interesting than English.—I",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": " with you. I like English better.",
        "c": "obj"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 9003,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b6-neg4",
    "pre": "It's ",
    "post": " for him to finish so much work in ten minutes.",
    "given": "possible",
    "pos": "形容词",
    "point": "un- / in- / dis-",
    "subPoints": [
      "系动词后接形容词"
    ],
    "pointOptions": [
      "un- / in- / dis-",
      "派生（名词↔动词↔形容词）",
      "系动词后接形容词",
      "形容词变副词"
    ],
    "pointHint": "十分钟做不完那么多活——possible 前加否定前缀；p 开头的词根用 im-。",
    "icptWhy": "空格站在 <b>It's</b> 后面的表语位置，to finish 短语交代了\"做不完\"的内容。想想：p 开头的词，否定前缀用哪个？",
    "answer": "impossible",
    "wrong": {
      "possible": {
        "type": "形式错",
        "rule": "与\"十分钟做不完\"的语境相反，要加否定前缀"
      },
      "unpossible": {
        "type": "拼写错",
        "rule": "p / b / m 开头的词根用 im-：impossible"
      },
      "possibly": {
        "type": "形式错",
        "rule": "It's 后面的表语要用形容词"
      }
    },
    "clues": [
      "It's + 形容词 + to do",
      "p 开头词根 → im-：impossible"
    ],
    "cheatRefs": [
      {
        "g": "否定前缀",
        "rows": [
          1
        ]
      }
    ],
    "parts": [
      {
        "t": "It's",
        "c": "pred",
        "label": "主系表"
      },
      {
        "blank": true,
        "label": "表语位置"
      },
      {
        "t": " for him to finish so much work in ten minutes.",
        "c": "adv",
        "label": "不定式短语"
      }
    ],
    "hard": true,
    "diagram": {
      "subj": "It",
      "blank": "impossible",
      "blankLabel": "表语位置（im- 否定前缀）",
      "why": "It's 后面的表语用形容词；possible 以 p 开头，否定前缀要用 im-：impossible（un- / in- 都不对）。"
    },
    "difficulty": "中考",
    "variantGroup": 607,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b6-neg5",
    "pre": "Jim fell off his bike and lost his new pen this morning. What an ",
    "post": " day!",
    "given": "lucky",
    "pos": "形容词",
    "point": "un- / in- / dis-",
    "pointOptions": [
      "un- / in- / dis-",
      "派生（名词↔动词↔形容词）",
      "系动词后接形容词",
      "形容词变副词"
    ],
    "pointHint": "摔了车又丢了钢笔——lucky 前加否定前缀 un-。",
    "icptWhy": "空格站在 <b>What an</b> 后面修饰 day，前文的倒霉事交代了原因。想想：不幸运，lucky 前面该添什么？",
    "answer": "unlucky",
    "wrong": {
      "lucky": {
        "type": "形式错",
        "rule": "与摔车丢笔的倒霉语境相反，要加否定前缀"
      },
      "unluckily": {
        "type": "形式错",
        "rule": "What a / an 后面修饰名词要用形容词"
      },
      "luck": {
        "type": "形式错",
        "rule": "luck 是名词，\"幸运的\"是形容词 lucky"
      }
    },
    "clues": [
      "What a / an + 形容词",
      "语境反义 → lucky 变 unlucky"
    ],
    "cheatRefs": [
      {
        "g": "否定前缀",
        "rows": [
          0
        ]
      }
    ],
    "parts": [
      {
        "t": "Jim fell off his bike and lost his new pen this morning. What an",
        "c": "pred",
        "label": "感叹结构"
      },
      {
        "blank": true,
        "label": "定语位置"
      },
      {
        "t": " day!",
        "c": "obj"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 9003,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b6-cmp1",
    "pre": "—The cake is too expensive. Would you like to show me a ",
    "post": " one?—Sure. Here you are.",
    "given": "cheap",
    "pos": "形容词",
    "point": "比较级",
    "pointOptions": [
      "比较级",
      "最高级",
      "系动词后接形容词",
      "形容词变副词"
    ],
    "pointHint": "太贵了想换便宜点的——这支和那支比，cheap 该用什么级？怎么拼？",
    "icptWhy": "前句说蛋糕太贵，后句想看另一支——空格在名词 one 前面作定语，两支蛋糕在暗暗相比。想想：这比的是两支还是三支以上？cheap 怎么变？",
    "answer": "cheaper",
    "wrong": {
      "cheap": {
        "type": "形式错",
        "rule": "太贵想换便宜的，两支相比要用比较级 cheaper"
      },
      "cheapest": {
        "type": "形式错",
        "rule": "这里是两支蛋糕相比，不是三者以上"
      },
      "more cheaper": {
        "type": "拼写错",
        "rule": "cheap 是单音节词，比较级加 -er，不加 more"
      }
    },
    "clues": [
      "语境比较 → 比较级",
      "cheap → cheaper"
    ],
    "cheatRefs": [
      {
        "g": "形容词",
        "rows": [
          2
        ]
      }
    ],
    "parts": [
      {
        "t": "—The cake is too expensive. Would you like to show me a",
        "c": "pred",
        "label": "问句"
      },
      {
        "blank": true,
        "label": "定语位置"
      },
      {
        "t": " one?—Sure. Here you are.",
        "c": "obj"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 601,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/赠品/初中英语资料/中考英语试题分类汇编-单选.txt · 形容词（2010·福建省晋江市，39）；单选改编"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b6-cmp2",
    "pre": "What a nice picture of a house. It would be ",
    "post": " with some green trees around it.",
    "given": "good",
    "pos": "形容词",
    "point": "比较级",
    "pointOptions": [
      "比较级",
      "最高级",
      "系动词后接形容词",
      "形容词变副词"
    ],
    "pointHint": "有绿树围着会比现在更好——good 的比较级是不规则变化，不加 more，怎么拼？",
    "icptWhy": "空格站在 <b>would be</b> 后面的表语位置，with 短语给出的新情况和现状在比。想想：和现在比会更好，good 该变什么形？",
    "answer": "better",
    "wrong": {
      "good": {
        "type": "形式错",
        "rule": "与现在的情况比要更好，用比较级 better"
      },
      "gooder": {
        "type": "拼写错",
        "rule": "good 的比较级是 better"
      },
      "best": {
        "type": "形式错",
        "rule": "这里是和现在比，不是三者以上"
      }
    },
    "clues": [
      "语境比较 → 比较级",
      "good → better（不规则比较级）"
    ],
    "cheatRefs": [
      {
        "g": "形容词",
        "rows": [
          2
        ]
      }
    ],
    "parts": [
      {
        "t": "What a nice picture of a house. It would be",
        "c": "pred",
        "label": "主系表"
      },
      {
        "blank": true,
        "label": "表语位置"
      },
      {
        "t": " with some green trees around it.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 601,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/赠品/初中英语资料/中考英语试题分类汇编-单选.txt · 形容词（2010·四川省成都市，34）；单选改编"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b6-cmp3",
    "pre": "—Excuse me, sir. The shoes are a bit small for me.—Don't worry. I'll change them for a ",
    "post": " size.",
    "given": "large",
    "pos": "形容词",
    "point": "比较级",
    "pointOptions": [
      "比较级",
      "最高级",
      "系动词后接形容词",
      "形容词变副词"
    ],
    "pointHint": "鞋小了要换大一号的——large 以 e 结尾，比较级怎么拼？",
    "icptWhy": "前句说鞋小，后句要换一双——空格在名词 size 前面作定语，这双和那双在比。想想：比的是两双还是三双以上？large 怎么拼比较级？",
    "answer": "larger",
    "wrong": {
      "large": {
        "type": "形式错",
        "rule": "鞋小了换大一号的，两双相比要用比较级"
      },
      "largest": {
        "type": "形式错",
        "rule": "这里是两双鞋相比，不是三者以上"
      },
      "more large": {
        "type": "拼写错",
        "rule": "large 是单音节词，比较级加 -r：larger，不加 more"
      }
    },
    "clues": [
      "语境比较 → 比较级",
      "large → larger（去 e 加 -r）"
    ],
    "cheatRefs": [
      {
        "g": "形容词",
        "rows": [
          2
        ]
      }
    ],
    "parts": [
      {
        "t": "—Excuse me, sir. The shoes are a bit small for me.—Don't worry. I'll change them for a",
        "c": "pred",
        "label": "答句"
      },
      {
        "blank": true,
        "label": "定语位置"
      },
      {
        "t": " size.",
        "c": "obj"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 601,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/赠品/初中英语资料/中考英语试题分类汇编-单选.txt · 形容词（2010·河南省，23）；单选改编"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b6-cmp4",
    "pre": "Julia is very clever. In fact, nobody in the class has a ",
    "post": " IQ than her.",
    "given": "high",
    "pos": "形容词",
    "point": "比较级",
    "pointOptions": [
      "比较级",
      "最高级",
      "系动词后接形容词",
      "形容词变副词"
    ],
    "pointHint": "than her 把班上其他人跟 Julia 放在两边比——high 该用什么级？怎么拼？",
    "icptWhy": "空格在名词 IQ 前面作定语，<b>than her</b> 引出了比较的另一方。想想：than 一出现，表示\"更……\"的，是什么词性的词？high 的比较级怎么拼？",
    "answer": "higher",
    "wrong": {
      "high": {
        "type": "形式错",
        "rule": "than 表比较，要用比较级 higher"
      },
      "highest": {
        "type": "形式错",
        "rule": "than 引出的是两方比较，不用最高级"
      },
      "more high": {
        "type": "拼写错",
        "rule": "high 是单音节词，比较级加 -er"
      }
    },
    "clues": [
      "than → 比较级",
      "high → higher"
    ],
    "cheatRefs": [
      {
        "g": "形容词",
        "rows": [
          2
        ]
      }
    ],
    "parts": [
      {
        "t": "Julia is very clever. In fact, nobody in the class has a",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "定语位置"
      },
      {
        "t": " IQ than her.",
        "c": "adv",
        "label": "比较对象"
      }
    ],
    "hard": true,
    "diagram": {
      "subj": "nobody",
      "blank": "higher",
      "blankLabel": "定语（比较级 + than）",
      "why": "than her 把班上其他人跟 Julia 放两边比，high 要用比较级 higher；nobody 与 than 搭配说明全班没人比得过她。"
    },
    "difficulty": "中考",
    "variantGroup": 601,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/赠品/初中英语资料/中考英语试题分类汇编-单选.txt · 形容词（2010·江苏省苏州市，15）；单选改编（doubt whether anyone 结构改写为 nobody…than her，whether 超词表）；IQ 为缩写豁免"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b6-cmp5",
    "pre": "Taking buses in Beijing is much ",
    "post": " than taking a taxi.",
    "given": "cheap",
    "pos": "形容词",
    "point": "比较级",
    "pointOptions": [
      "比较级",
      "最高级",
      "系动词后接形容词",
      "形容词变副词"
    ],
    "pointHint": "than 表比较——cheap 该用什么级？much 能加在原级前吗？",
    "icptWhy": "空格被 <b>much</b> 加强、又被 <b>than</b> 引出比较——坐公交和打车在比。想想：much 能加在原级前吗？cheap 的比较级怎么拼？",
    "answer": "cheaper",
    "wrong": {
      "cheap": {
        "type": "形式错",
        "rule": "than 表比较，要用比较级 cheaper"
      },
      "more cheaper": {
        "type": "拼写错",
        "rule": "cheap 是单音节词，比较级加 -er，不加 more"
      },
      "cheapest": {
        "type": "形式错",
        "rule": "这里是两种出行方式相比，不用最高级"
      }
    },
    "clues": [
      "than → 比较级",
      "much + 比较级（加强语气）"
    ],
    "cheatRefs": [
      {
        "g": "形容词",
        "rows": [
          2,
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "Taking buses in Beijing is much",
        "c": "pred",
        "label": "主系表"
      },
      {
        "blank": true,
        "label": "表语位置"
      },
      {
        "t": " than taking a taxi.",
        "c": "adv",
        "label": "比较对象"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 601,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/赠品/初中英语资料/中考英语试题分类汇编-单选.txt · 形容词（2010·吉林省通化市，40）；单选改编（原空含 much，前移句面；Beijing 地名豁免）"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b6-cmp6",
    "pre": "Sometimes walking is even ",
    "post": " than driving during the busy traffic time.",
    "given": "fast",
    "pos": "形容词",
    "point": "比较级",
    "pointOptions": [
      "比较级",
      "最高级",
      "系动词后接形容词",
      "形容词变副词"
    ],
    "pointHint": "than 表比较——fast 该用什么级？even 能加在原级前吗？",
    "icptWhy": "空格被 <b>even</b> 加强、又被 <b>than</b> 引出比较——走路和开车在比。想想：even 后面该跟原级还是比较级？",
    "answer": "faster",
    "wrong": {
      "fast": {
        "type": "形式错",
        "rule": "than 表比较，要用比较级 faster"
      },
      "fastest": {
        "type": "形式错",
        "rule": "走路和开车两方相比，不用最高级"
      },
      "more fast": {
        "type": "拼写错",
        "rule": "fast 是单音节词，比较级加 -er"
      }
    },
    "clues": [
      "than → 比较级",
      "even + 比较级（加强语气）"
    ],
    "cheatRefs": [
      {
        "g": "形容词",
        "rows": [
          2,
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "Sometimes walking is even",
        "c": "pred",
        "label": "主系表"
      },
      {
        "blank": true,
        "label": "表语位置"
      },
      {
        "t": " than driving during the busy traffic time.",
        "c": "adv",
        "label": "比较对象"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 601,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/赠品/初中英语资料/中考英语试题分类汇编-单选.txt · 形容词（2010·河北省卷，34）；单选改编"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b6-cmp7",
    "pre": "—Let's buy some cards for our teachers on Teachers' Day.—Why not make some by hand? It's much ",
    "post": ".",
    "given": "interesting",
    "pos": "形容词",
    "point": "比较级",
    "pointOptions": [
      "比较级",
      "最高级",
      "系动词后接形容词",
      "形容词变副词"
    ],
    "pointHint": "亲手做和买来比——interesting 是多音节词，比较级在前面加 more；much 只加强语气。",
    "icptWhy": "空格被 <b>much</b> 加强——亲手做的卡片和买的卡片在比。想想：多音节的词要表示\"更……\"，走加 -er 那条路吗？much 能加在原级前吗？",
    "answer": "more interesting",
    "wrong": {
      "interesting": {
        "type": "形式错",
        "rule": "much 加强的是比较级；多音节词比较级要加 more"
      },
      "interestinger": {
        "type": "拼写错",
        "rule": "interesting 是多音节词，比较级前加 more，不加 -er"
      },
      "most interesting": {
        "type": "形式错",
        "rule": "这里是做与买两方相比，不用最高级"
      }
    },
    "clues": [
      "much + 比较级",
      "多音节词 → more interesting"
    ],
    "cheatRefs": [
      {
        "g": "形容词",
        "rows": [
          2,
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "—Let's buy some cards for our teachers on Teachers' Day.—Why not make some by hand? It's much",
        "c": "pred",
        "label": "主系表"
      },
      {
        "blank": true,
        "label": "表语位置"
      },
      {
        "t": ".",
        "c": "adv"
      }
    ],
    "hard": true,
    "diagram": {
      "subj": "It",
      "blank": "more interesting",
      "blankLabel": "表语位置（多音节比较级）",
      "why": "亲手做和买来比，是两样东西在比；interesting 是多音节词，比较级在前加 more，much 只加强语气。"
    },
    "difficulty": "中考",
    "variantGroup": 601,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/赠品/初中英语资料/中考英语试题分类汇编-单选.txt · 形容词（2010·福建省福州市，39）；单选改编"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b6-fua1",
    "pre": "Sometimes it rains ",
    "post": " in Xi'an in summer.",
    "given": "heavy",
    "pos": "副词",
    "point": "形容词变副词",
    "subPoints": [
      "修饰实义动词"
    ],
    "pointOptions": [
      "形容词变副词",
      "修饰实义动词",
      "系动词后接形容词",
      "副词比较级 / 最高级"
    ],
    "pointHint": "空格修饰动词 rains，heavy 要变成副词：辅音字母 + y 结尾，变 y 为 i 加 -ly。",
    "icptWhy": "空格跟在 <b>rains</b> 后面，说的是雨下得怎么样。想想：修饰实义动词的词是什么词性的词？heavy 又怎么变？",
    "answer": "heavily",
    "wrong": {
      "heavy": {
        "type": "形式错",
        "rule": "修饰 rains 要用副词 heavily"
      },
      "heavly": {
        "type": "拼写错",
        "rule": "辅音字母 + y 结尾要先变 y 为 i 再加 -ly：heavily"
      },
      "heavier": {
        "type": "形式错",
        "rule": "句中没有比较，不用比较级"
      }
    },
    "clues": [
      "修饰动词 rains → 副词",
      "heavy → heavily（变 y 为 i 加 -ly）"
    ],
    "cheatRefs": [
      {
        "g": "副词",
        "rows": [
          0
        ]
      }
    ],
    "parts": [
      {
        "t": "Sometimes it",
        "c": "subj",
        "label": "主语"
      },
      {
        "t": "rains",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "状语位置"
      },
      {
        "t": " in Xi'an in summer.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 603,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/赠品/初中英语资料/中考英语试题分类汇编-单选.txt · 形容词（2010·陕西省，23）；单选改编（Xi'an 地名豁免）"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b6-fua2",
    "pre": "The Internet is very useful for us. We can ",
    "post": " find information on it.",
    "given": "easy",
    "pos": "副词",
    "point": "形容词变副词",
    "subPoints": [
      "修饰实义动词"
    ],
    "pointOptions": [
      "形容词变副词",
      "修饰实义动词",
      "系动词后接形容词",
      "副词比较级 / 最高级"
    ],
    "pointHint": "空格修饰动词 find——easy 变副词，词尾 y 要怎么处理？",
    "icptWhy": "空格夹在 <b>can</b> 和 <b>find</b> 之间，说明\"找到信息\"这件事做得怎么样。想想：修饰 find 这个动作，该用什么词性的词？",
    "answer": "easily",
    "wrong": {
      "easy": {
        "type": "形式错",
        "rule": "修饰 find 要用副词 easily"
      },
      "easly": {
        "type": "拼写错",
        "rule": "easy 变 y 为 i 再加 -ly：easily"
      },
      "easier": {
        "type": "形式错",
        "rule": "句中没有比较，不用比较级"
      }
    },
    "clues": [
      "修饰动词 find → 副词",
      "easy → easily（变 y 为 i 加 -ly）"
    ],
    "cheatRefs": [
      {
        "g": "副词",
        "rows": [
          0
        ]
      }
    ],
    "parts": [
      {
        "t": "The Internet is very useful for us. We can",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "状语位置"
      },
      {
        "t": " find information on it.",
        "c": "obj"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 603,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/赠品/初中英语资料/中考英语试题分类汇编-单选.txt · 副词（2010·河北省卷，29）；单选改编"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b6-fua3",
    "pre": "—Don't worry. My mother will look after your baby ",
    "post": ".—Thanks a lot.",
    "given": "careful",
    "pos": "副词",
    "point": "形容词变副词",
    "subPoints": [
      "修饰实义动词"
    ],
    "pointOptions": [
      "形容词变副词",
      "修饰实义动词",
      "系动词后接形容词",
      "副词比较级 / 最高级"
    ],
    "pointHint": "空格修饰动词短语 look after——careful 变副词，怎么变？",
    "icptWhy": "空格跟在 <b>look after your baby</b> 后面，说的是照看得怎么样。想想：修饰照看这个动作，该用什么词性的词？",
    "answer": "carefully",
    "wrong": {
      "careful": {
        "type": "形式错",
        "rule": "修饰 look after 要用副词 carefully"
      },
      "careless": {
        "type": "形式错",
        "rule": "意为\"粗心的\"，词义相反且这里缺副词"
      },
      "carelessness": {
        "type": "形式错",
        "rule": "-ness 构成名词，不能修饰动词"
      }
    },
    "clues": [
      "修饰动词 look after → 副词",
      "careful → carefully"
    ],
    "cheatRefs": [
      {
        "g": "副词",
        "rows": [
          0
        ]
      }
    ],
    "parts": [
      {
        "t": "—Don't worry. My mother will look after your baby",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "状语位置"
      },
      {
        "t": ".—Thanks a lot.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 603,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/赠品/初中英语资料/中考英语试题分类汇编-单选.txt · 副词（2010·福建省晋江市，37）；单选改编（原空 carefully enough，脱 enough）"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b6-fua4",
    "pre": "The old woman runs very ",
    "post": " along the river at 6:00 every morning.",
    "given": "slow",
    "pos": "副词",
    "point": "形容词变副词",
    "subPoints": [
      "修饰实义动词"
    ],
    "pointOptions": [
      "形容词变副词",
      "修饰实义动词",
      "系动词后接形容词",
      "副词比较级 / 最高级"
    ],
    "pointHint": "空格修饰动词 runs——slow 要怎么变才能修饰动作？",
    "icptWhy": "空格跟在 <b>runs very</b> 后面，说的是跑得怎么样。想想：修饰实义动词，该站形容词还是副词？",
    "answer": "slowly",
    "wrong": {
      "slow": {
        "type": "形式错",
        "rule": "修饰 runs 要用副词 slowly"
      },
      "slowlly": {
        "type": "拼写错",
        "rule": "slow 直接加 -ly：slowly"
      },
      "slower": {
        "type": "形式错",
        "rule": "句中没有比较，不用比较级"
      }
    },
    "clues": [
      "修饰动词 runs → 副词",
      "slow → slowly"
    ],
    "cheatRefs": [
      {
        "g": "副词",
        "rows": [
          0
        ]
      }
    ],
    "parts": [
      {
        "t": "The old woman",
        "c": "subj",
        "label": "主语"
      },
      {
        "t": "runs very",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "状语位置"
      },
      {
        "t": "along the river at 6:00 every morning.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 603,
    "source": {
      "kind": "专项",
      "ref": "raw/天津中考真题/赠品/初中英语资料/初中英语十大词性详解和练习.doc · 四、副词·位置的排列顺序例句（The old woman runs very slowly along the river at 6:00 every morning.）；改编（挖空还原）"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b6-fua5",
    "pre": "The boy lost the football game again, so he left the playground ",
    "post": " and didn't say a word.",
    "given": "angry",
    "pos": "副词",
    "point": "形容词变副词",
    "subPoints": [
      "修饰实义动词"
    ],
    "pointOptions": [
      "形容词变副词",
      "修饰实义动词",
      "系动词后接形容词",
      "副词比较级 / 最高级"
    ],
    "pointHint": "空格修饰动词 left，形容词 angry 要变成副词：辅音字母 + y 结尾，变 y 为 i 加 -ly。",
    "icptWhy": "空格跟在 <b>left the playground</b> 后面，说的是离开时的心情样子。想想：修饰 left 这个动作，该用什么词性的词？angry 又怎么变？",
    "answer": "angrily",
    "wrong": {
      "angry": {
        "type": "形式错",
        "rule": "修饰 left 要用副词 angrily"
      },
      "angryly": {
        "type": "拼写错",
        "rule": "辅音字母 + y 结尾要先变 y 为 i 再加 -ly：angrily"
      },
      "angrier": {
        "type": "形式错",
        "rule": "句中没有比较，不用比较级"
      }
    },
    "clues": [
      "修饰动词 left → 副词",
      "angry → angrily（变 y 为 i 加 -ly）"
    ],
    "cheatRefs": [
      {
        "g": "副词",
        "rows": [
          0
        ]
      }
    ],
    "parts": [
      {
        "t": "The boy lost the football game again, so he left the playground",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "状语位置"
      },
      {
        "t": " and didn't say a word.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 603,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b6-fua6",
    "pre": "The children are singing and dancing ",
    "post": " at the birthday party.",
    "given": "happy",
    "pos": "副词",
    "point": "形容词变副词",
    "subPoints": [
      "修饰实义动词"
    ],
    "pointOptions": [
      "形容词变副词",
      "修饰实义动词",
      "系动词后接形容词",
      "副词比较级 / 最高级"
    ],
    "pointHint": "空格修饰 singing and dancing，形容词 happy 要变成副词：变 y 为 i 加 -ly。",
    "icptWhy": "空格跟在 <b>singing and dancing</b> 后面，说的是玩得怎么样。想想：修饰动作该用什么词性的词？happy 又怎么变？",
    "answer": "happily",
    "wrong": {
      "happy": {
        "type": "形式错",
        "rule": "修饰 singing and dancing 要用副词 happily"
      },
      "happly": {
        "type": "拼写错",
        "rule": "辅音字母 + y 结尾要先变 y 为 i 再加 -ly：happily"
      },
      "happier": {
        "type": "形式错",
        "rule": "句中没有比较，不用比较级"
      }
    },
    "clues": [
      "修饰动作 → 副词",
      "happy → happily（变 y 为 i 加 -ly）"
    ],
    "cheatRefs": [
      {
        "g": "副词",
        "rows": [
          0
        ]
      }
    ],
    "parts": [
      {
        "t": "The children",
        "c": "subj",
        "label": "主语"
      },
      {
        "t": "are singing and dancing",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "状语位置"
      },
      {
        "t": " at the birthday party.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 603,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b6-sup1",
    "pre": "—Which city is the ",
    "post": " one in winter?—It should be Guangzhou, I think.",
    "given": "warm",
    "pos": "形容词",
    "point": "最高级",
    "pointOptions": [
      "最高级",
      "比较级",
      "系动词后接形容词",
      "形容词变副词"
    ],
    "pointHint": "the 后面、在全国诸多城市里比出最暖和的——warm 的最高级怎么拼？",
    "icptWhy": "the 已站在空格前，问句把多个城市放进冬天里比。想想：三者以上相比，表示\"最……\"的，是什么词性的词？warm 的最高级怎么拼？",
    "answer": "warmest",
    "wrong": {
      "warmer": {
        "type": "形式错",
        "rule": "诸多城市一起比，用最高级 warmest"
      },
      "most warm": {
        "type": "拼写错",
        "rule": "warm 是单音节词，最高级加 -est"
      },
      "warm": {
        "type": "形式错",
        "rule": "有比较范围，要用最高级"
      }
    },
    "clues": [
      "the + 比较范围 → 最高级",
      "warm → warmest"
    ],
    "cheatRefs": [
      {
        "g": "形容词",
        "rows": [
          4
        ]
      }
    ],
    "parts": [
      {
        "t": "—Which city is the",
        "c": "pred",
        "label": "问句"
      },
      {
        "blank": true,
        "label": "表语位置"
      },
      {
        "t": " one in winter?—It should be Guangzhou, I think.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 602,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/赠品/初中英语资料/中考英语试题分类汇编-单选.txt · 形容词（2010·湖北省荆州市，18）；单选改编（province→city、Hainan Province→Guangzhou 改写，地名豁免）"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b6-sup2",
    "pre": "—What is your favourite sport?—Swimming, I think. It's the ",
    "post": " of all.",
    "given": "interesting",
    "pos": "形容词",
    "point": "最高级",
    "pointOptions": [
      "最高级",
      "比较级",
      "系动词后接形容词",
      "形容词变副词"
    ],
    "pointHint": "the 后面、of all 圈出所有运动——interesting 是多音节词，最高级在前面加 most。",
    "icptWhy": "the 已站在空格前、<b>of all</b> 圈出了比较范围——所有运动里比出最有趣的。想想：所有运动里比出\"最……\"的那个，该是什么词性的词？多音节的词，最高级怎么构成？",
    "answer": "most interesting",
    "wrong": {
      "more interesting": {
        "type": "形式错",
        "rule": "of all 圈出全部运动，三者以上用最高级"
      },
      "interestinger": {
        "type": "拼写错",
        "rule": "多音节词最高级前加 most，不加 -est"
      },
      "interesting": {
        "type": "形式错",
        "rule": "有比较范围 of all，要用最高级"
      }
    },
    "clues": [
      "the + of all → 最高级",
      "多音节词 → most interesting"
    ],
    "cheatRefs": [
      {
        "g": "形容词",
        "rows": [
          4
        ]
      }
    ],
    "parts": [
      {
        "t": "—What is your favourite sport?—Swimming, I think. It's the",
        "c": "pred",
        "label": "主系表"
      },
      {
        "blank": true,
        "label": "表语位置"
      },
      {
        "t": " of all.",
        "c": "adv",
        "label": "比较范围"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 602,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/赠品/初中英语资料/中考英语试题分类汇编-单选.txt · 形容词（2010·广西省桂林市，35）；单选改编（原空含 the，前移句面）"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b6-sup3",
    "pre": "—Who has the ",
    "post": " marks in English, Wang Lin, Zhang Fang or Li Hong?—Li Hong.",
    "given": "good",
    "pos": "形容词",
    "point": "最高级",
    "pointOptions": [
      "最高级",
      "比较级",
      "系动词后接形容词",
      "形容词变副词"
    ],
    "pointHint": "the 后面、三个人里比出\"最高的\"——good 的最高级是不规则变化，怎么拼？",
    "icptWhy": "the 已站在空格前，问句把三个人放进比较里。想想：三者以上相比，good 的最高级怎么拼？",
    "answer": "best",
    "wrong": {
      "better": {
        "type": "形式错",
        "rule": "三个人相比，用最高级 best"
      },
      "goodest": {
        "type": "拼写错",
        "rule": "good 的最高级是 best"
      },
      "more good": {
        "type": "拼写错",
        "rule": "good 的最高级是 best，不能加 more"
      }
    },
    "clues": [
      "the + 三者比较 → 最高级",
      "good → best（不规则最高级）"
    ],
    "cheatRefs": [
      {
        "g": "形容词",
        "rows": [
          4
        ]
      }
    ],
    "parts": [
      {
        "t": "—Who has the",
        "c": "pred",
        "label": "问句"
      },
      {
        "blank": true,
        "label": "定语位置"
      },
      {
        "t": " marks in English, Wang Lin, Zhang Fang or Li Hong?—Li Hong.",
        "c": "obj"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 602,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/赠品/初中英语资料/中考英语试题分类汇编-单选.txt · 形容词（2010·辽宁省沈阳市，1）；单选改编（原选项 the best 的 the 前移句面）"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b6-sup4",
    "pre": "He is the ",
    "post": " boy in our class, so he has little time to play.",
    "given": "busy",
    "pos": "形容词",
    "point": "最高级",
    "pointOptions": [
      "最高级",
      "比较级",
      "系动词后接形容词",
      "形容词变副词"
    ],
    "pointHint": "the 后面、in our class 圈出范围——busy 以\"辅音字母 + y\"结尾，变最高级时词尾 y 要怎么处理？",
    "icptWhy": "the 已站在空格前、<b>in our class</b> 圈出了范围——全班男生里比出最忙的。想想：busy 的最高级怎么拼？",
    "answer": "busiest",
    "wrong": {
      "busier": {
        "type": "形式错",
        "rule": "全班范围里比，用最高级 busiest"
      },
      "busyest": {
        "type": "拼写错",
        "rule": "辅音字母 + y 结尾要先变 y 为 i：busiest"
      },
      "most busy": {
        "type": "拼写错",
        "rule": "busy 以辅音字母 + y 结尾，加 -est：busiest"
      }
    },
    "clues": [
      "the + in our class → 最高级",
      "busy → busiest（变 y 为 i 加 -est）"
    ],
    "cheatRefs": [
      {
        "g": "形容词",
        "rows": [
          4
        ]
      }
    ],
    "parts": [
      {
        "t": "He is the",
        "c": "pred",
        "label": "主系表"
      },
      {
        "blank": true,
        "label": "表语位置"
      },
      {
        "t": " boy in our class, so he has little time to play.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 602,
    "source": {
      "kind": "专项",
      "ref": "raw/天津中考真题/赠品/初中英语资料/初中英语十大词性详解和练习.doc · 三、形容词·5（3）最高级例句（He is the busiest boy in our class.）；改编（补 so 分句延展语境）"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b6-acp1",
    "pre": "I think the blue shirt looks much ",
    "post": " on you than the red one.",
    "given": "good",
    "pos": "形容词",
    "point": "副词比较级 / 最高级",
    "pointOptions": [
      "副词比较级 / 最高级",
      "比较级",
      "最高级",
      "形容词变副词"
    ],
    "pointHint": "空格修饰实义动词 looks、又有 than——good / well 的副词比较级是不规则变化，怎么拼？",
    "icptWhy": "空格说明 <b>looks</b>（穿起来好看）这个动作的样子，than 又把蓝衬衫和红衬衫放两边比。想想：修饰动作的词作比较时该用什么形？",
    "answer": "better",
    "wrong": {
      "good": {
        "type": "形式错",
        "rule": "looks 是实义动词，修饰动作用副词比较级 better"
      },
      "best": {
        "type": "形式错",
        "rule": "两者比较用比较级，不用最高级"
      },
      "weller": {
        "type": "拼写错",
        "rule": "well 的比较级是 better"
      }
    },
    "clues": [
      "修饰动作 + than → 副词比较级",
      "good → better"
    ],
    "cheatRefs": [
      {
        "g": "副词",
        "rows": [
          2
        ]
      }
    ],
    "parts": [
      {
        "t": "I think the blue shirt",
        "c": "subj",
        "label": "主语"
      },
      {
        "t": "looks much",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "状语位置"
      },
      {
        "t": "on you than the red one.",
        "c": "adv",
        "label": "比较对象"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 606,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/赠品/初中英语资料/中考英语试题分类汇编-单选.txt · 副词（2010·山东省聊城市，30）；单选改编（原题 books 为 looks 之误，订正）"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b6-acp2",
    "pre": "—Did you love your day trip?—Yes, we enjoyed the songs ",
    "post": " of all.",
    "given": "much",
    "pos": "副词",
    "point": "副词比较级 / 最高级",
    "pointOptions": [
      "副词比较级 / 最高级",
      "比较级",
      "最高级",
      "形容词变副词"
    ],
    "pointHint": "空格修饰动词 enjoyed、of all 圈出范围——much 的最高级是不规则变化，不搭 -est，怎么拼？",
    "icptWhy": "空格说明 <b>enjoyed</b> 这个动作的程度，<b>of all</b> 圈出了所有节目。想想：三者以上比动作，much 该变什么形？",
    "answer": "most",
    "wrong": {
      "much": {
        "type": "形式错",
        "rule": "of all 圈出范围，要用最高级 most"
      },
      "more": {
        "type": "形式错",
        "rule": "more 是比较级，of all 要用最高级"
      },
      "very much": {
        "type": "形式错",
        "rule": "very much 表程度，没有比较范围时才用"
      }
    },
    "clues": [
      "修饰动作 + of all → 副词最高级",
      "much → most（不规则最高级）"
    ],
    "cheatRefs": [
      {
        "g": "副词",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "—Did you love your day trip?—Yes, we",
        "c": "subj",
        "label": "主语"
      },
      {
        "t": "enjoyed the songs",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "状语位置"
      },
      {
        "t": "of all.",
        "c": "obj",
        "label": "比较范围"
      }
    ],
    "hard": true,
    "diagram": {
      "subj": "we",
      "blank": "most",
      "blankLabel": "状语位置（副词最高级）",
      "why": "空格修饰 enjoyed 这个动作，of all 圈出全部节目——三者以上比动作，much 的最高级是 most。"
    },
    "difficulty": "中考",
    "variantGroup": 606,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/赠品/初中英语资料/中考英语试题分类汇编-单选.txt · 副词（2010·江苏省南京市，5）；单选改编（roller coaster 超纲改写为 the songs）"
    },
    "givenPos": "副词"
  },
  {
    "id": "b6-acp3",
    "pre": "She is very good at painting. She can paint as ",
    "post": " as her teacher.",
    "given": "well",
    "pos": "副词",
    "point": "副词比较级 / 最高级",
    "pointOptions": [
      "副词比较级 / 最高级",
      "比较级",
      "最高级",
      "形容词变副词"
    ],
    "pointHint": "as…as 之间用原级：well 本身就是副词，不再变形。",
    "icptWhy": "空格夹在 <b>as…as</b> 中间、修饰 paint 这个动作。想想：as…as 之间该用原级、比较级还是最高级？修饰 paint 该用什么词性的词？",
    "answer": "well",
    "wrong": {
      "good": {
        "type": "形式错",
        "rule": "as…as 之间用原级，且修饰 paint 要用副词 well"
      },
      "better": {
        "type": "形式错",
        "rule": "as…as 之间不用比较级"
      },
      "best": {
        "type": "形式错",
        "rule": "as…as 之间不用最高级"
      }
    },
    "clues": [
      "as…as → 原级",
      "well 照抄"
    ],
    "cheatRefs": [
      {
        "g": "副词",
        "rows": [
          0
        ]
      }
    ],
    "parts": [
      {
        "t": "She is very good at painting. She can paint as",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "状语位置"
      },
      {
        "t": " as her teacher.",
        "c": "adv",
        "label": "比较对象"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 606,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/赠品/初中英语资料/中考英语试题分类汇编-单选.txt · 副词（2010·青海省、宁夏，24）；单选改编（原空 as well as，as…as 框架留句面）"
    },
    "givenPos": "副词"
  },
  {
    "id": "b6-acp4",
    "pre": "—Which color do you like ",
    "post": " , blue or green?—Blue.",
    "given": "good",
    "pos": "副词",
    "point": "副词比较级 / 最高级",
    "pointOptions": [
      "副词比较级 / 最高级",
      "比较级",
      "最高级",
      "形容词变副词"
    ],
    "pointHint": "空格修饰实义动词 like、blue or green 是两方比——good / well 的副词比较级是不规则变化，怎么拼？",
    "icptWhy": "空格说明 <b>like</b> 这个动作，问句把蓝色和绿色放两边比。想想：修饰动作的词作两方比较时该用什么形？",
    "answer": "better",
    "wrong": {
      "good": {
        "type": "形式错",
        "rule": "like 是实义动词，修饰动作用副词比较级 better"
      },
      "best": {
        "type": "形式错",
        "rule": "蓝和绿两方相比，不用最高级"
      },
      "well": {
        "type": "形式错",
        "rule": "两方相比要用比较级 better"
      }
    },
    "clues": [
      "修饰动作 + 两方比 → 副词比较级",
      "good → better"
    ],
    "cheatRefs": [
      {
        "g": "副词",
        "rows": [
          2
        ]
      }
    ],
    "parts": [
      {
        "t": "—Which color do you like",
        "c": "pred",
        "label": "问句"
      },
      {
        "blank": true,
        "label": "状语位置"
      },
      {
        "t": " , blue or green?—Blue.",
        "c": "adv",
        "label": "比较对象"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 606,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/赠品/初中英语资料/中考英语试题分类汇编-单选.txt · 形容词（2010·北京市，25）；单选改编"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b6-der1",
    "pre": "Thank you for helping me with my math. Your ",
    "post": " makes me feel warm.",
    "given": "kind",
    "pos": "名词",
    "point": "派生（名词↔动词↔形容词）",
    "pointOptions": [
      "派生（名词↔动词↔形容词）",
      "形容词变副词",
      "系动词后接形容词",
      "un- / in- / dis-"
    ],
    "pointHint": "空格作主语、谓语是 makes——需要名词：kind 加什么后缀变成名词？",
    "icptWhy": "空格站在 <b>Your</b> 后面充当主语，谓语 makes 说明它是个名词性的词。想想：kind 是形容词，要变成名词该加什么后缀？",
    "answer": "kindness",
    "wrong": {
      "kind": {
        "type": "形式错",
        "rule": "空格作主语，要用名词；kind 是形容词"
      },
      "kindly": {
        "type": "形式错",
        "rule": "-ly 构成副词，这里缺名词"
      },
      "unkind": {
        "type": "形式错",
        "rule": "语境是感谢帮助，不加否定前缀"
      }
    },
    "clues": [
      "作主语 → 名词",
      "kind → kindness（加 -ness）"
    ],
    "cheatRefs": [
      {
        "g": "词性转换",
        "rows": [
          2
        ]
      }
    ],
    "parts": [
      {
        "t": "Thank you for helping me with my math. Your",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "主语位置"
      },
      {
        "t": " makes me feel warm.",
        "c": "pred"
      }
    ],
    "hard": true,
    "diagram": {
      "subj": "Your kindness",
      "blank": "kindness",
      "blankLabel": "主语位置（形→名派生）",
      "why": "空格作主语、谓语是 makes——需要名词；kind 是形容词，加 -ness 变名词 kindness。"
    },
    "difficulty": "中考",
    "variantGroup": 608,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b6-der2",
    "pre": "Be ",
    "post": " when you walk across the bridge.",
    "given": "care",
    "pos": "形容词",
    "point": "派生（名词↔动词↔形容词）",
    "pointOptions": [
      "派生（名词↔动词↔形容词）",
      "形容词变副词",
      "系动词后接形容词",
      "un- / in- / dis-"
    ],
    "pointHint": "Be 后面的表语用形容词——care 加什么后缀变成形容词？",
    "icptWhy": "空格站在 <b>Be</b> 后面的表语位置，修饰的是过桥时的状态。想想：care 是名词，要变成\"小心的\"该加什么后缀？",
    "answer": "careful",
    "wrong": {
      "carefully": {
        "type": "形式错",
        "rule": "Be 后面的表语要用形容词"
      },
      "carelessness": {
        "type": "形式错",
        "rule": "这里缺形容词，不缺名词"
      },
      "careless": {
        "type": "形式错",
        "rule": "意为\"粗心的\"，与过桥要小心的语境相反"
      }
    },
    "clues": [
      "Be + 形容词",
      "care → careful（加 -ful）"
    ],
    "cheatRefs": [
      {
        "g": "词性转换",
        "rows": [
          0
        ]
      }
    ],
    "parts": [
      {
        "t": "Be",
        "c": "pred",
        "label": "祈使主句"
      },
      {
        "blank": true,
        "label": "表语位置"
      },
      {
        "t": " when you walk across the bridge.",
        "c": "adv",
        "label": "时间状语从句"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 608,
    "source": {
      "kind": "专项",
      "ref": "raw/天津中考真题/赠品/初中英语资料/初中英语十大词性详解和练习.doc · 八、介词·across; through; along 例句（Be careful when you walk across the bridge.）；改编（挖空还原）"
    },
    "givenPos": "名词"
  },
  {
    "id": "b6-der3",
    "pre": "It's ",
    "post": " to swim in the river alone, so don't do that.",
    "given": "danger",
    "pos": "形容词",
    "point": "派生（名词↔动词↔形容词）",
    "pointOptions": [
      "派生（名词↔动词↔形容词）",
      "形容词变副词",
      "系动词后接形容词",
      "un- / in- / dis-"
    ],
    "pointHint": "It's 后面的表语用形容词——danger 加什么后缀变成形容词？",
    "icptWhy": "空格站在 <b>It's</b> 后面的表语位置，to swim 短语交代了内容。想想：danger 是名词，\"危险的\"该是什么词？",
    "answer": "dangerous",
    "wrong": {
      "danger": {
        "type": "形式错",
        "rule": "It's 后面的表语要用形容词，danger 是名词"
      },
      "endanger": {
        "type": "形式错",
        "rule": "endanger 是动词\"危害\"，这里缺形容词"
      },
      "dangerously": {
        "type": "形式错",
        "rule": "It's 后面的表语要用形容词，不用副词"
      }
    },
    "clues": [
      "It's + 形容词 + to do",
      "danger → dangerous（加 -ous）"
    ],
    "cheatRefs": [
      {
        "g": "词性转换",
        "rows": [
          0
        ]
      }
    ],
    "parts": [
      {
        "t": "It's",
        "c": "pred",
        "label": "主系表"
      },
      {
        "blank": true,
        "label": "表语位置"
      },
      {
        "t": " to swim in the river alone, so don't do that.",
        "c": "adv",
        "label": "不定式短语"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 608,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "名词"
  },
  {
    "id": "b6-der4",
    "pre": "Doing morning exercises every day can keep you ",
    "post": ".",
    "given": "health",
    "pos": "形容词",
    "point": "派生（名词↔动词↔形容词）",
    "pointOptions": [
      "派生（名词↔动词↔形容词）",
      "形容词变副词",
      "系动词后接形容词",
      "un- / in- / dis-"
    ],
    "pointHint": "keep 后面的宾语补足语用形容词——health 加什么后缀变成形容词？",
    "icptWhy": "空格跟在 <b>keep you</b> 后面，说明\"让你保持\"的状态。想想：health 是名词，\"健康的\"该是什么词？",
    "answer": "healthy",
    "wrong": {
      "health": {
        "type": "形式错",
        "rule": "keep 后面的宾语补足语要用形容词，health 是名词"
      },
      "healthily": {
        "type": "形式错",
        "rule": "这里缺形容词，不用副词"
      },
      "healthier": {
        "type": "形式错",
        "rule": "句中没有比较，不用比较级"
      }
    },
    "clues": [
      "keep + 宾语 + 形容词",
      "health → healthy（加 -y）"
    ],
    "cheatRefs": [
      {
        "g": "词性转换",
        "rows": [
          0
        ]
      }
    ],
    "parts": [
      {
        "t": "Doing morning exercises every day",
        "c": "subj",
        "label": "主语"
      },
      {
        "t": "can keep",
        "c": "pred",
        "label": "谓语"
      },
      {
        "t": "you",
        "c": "obj",
        "label": "宾语"
      },
      {
        "blank": true,
        "label": "宾语补足语位置"
      },
      {
        "t": ".",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 608,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "名词"
  },
  {
    "id": "b6-der5",
    "pre": "This English book is very ",
    "post": " for us, and we all like it.",
    "given": "use",
    "pos": "形容词",
    "point": "派生（名词↔动词↔形容词）",
    "pointOptions": [
      "派生（名词↔动词↔形容词）",
      "形容词变副词",
      "系动词后接形容词",
      "un- / in- / dis-"
    ],
    "pointHint": "very 后面的表语用形容词——use 加什么后缀变成形容词？",
    "icptWhy": "空格站在 <b>is very</b> 后面的表语位置、说明这本书的性质。想想：use 是名词/动词，\"有用的\"该是什么词？",
    "answer": "useful",
    "wrong": {
      "use": {
        "type": "形式错",
        "rule": "very 后面要用形容词，use 是名词/动词"
      },
      "usefully": {
        "type": "形式错",
        "rule": "is 后面的表语要用形容词，不用副词"
      },
      "useless": {
        "type": "形式错",
        "rule": "意为\"无用的\"，与\"我们都喜欢\"的语境相反"
      }
    },
    "clues": [
      "very + 形容词",
      "use → useful（加 -ful）"
    ],
    "cheatRefs": [
      {
        "g": "词性转换",
        "rows": [
          0
        ]
      }
    ],
    "parts": [
      {
        "t": "This English book",
        "c": "subj",
        "label": "主语"
      },
      {
        "t": "is very",
        "c": "pred",
        "label": "主系表"
      },
      {
        "blank": true,
        "label": "表语位置"
      },
      {
        "t": " for us, and we all like it.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 608,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "名词"
  },
  {
    "id": "b6-der6",
    "pre": "What a ",
    "post": " day! Let's go to the park for a picnic.",
    "given": "sun",
    "pos": "形容词",
    "point": "派生（名词↔动词↔形容词）",
    "pointOptions": [
      "派生（名词↔动词↔形容词）",
      "形容词变副词",
      "系动词后接形容词",
      "un- / in- / dis-"
    ],
    "pointHint": "What a 后面修饰名词 day 要用形容词——sun 变形容词要加什么、双写哪个字母？",
    "icptWhy": "空格站在 <b>What a</b> 后面修饰 day，后文的野餐计划点明了好天气。想想：sun 是名词，\"晴朗的\"该是什么词？怎么拼？",
    "answer": "sunny",
    "wrong": {
      "sun": {
        "type": "形式错",
        "rule": "What a 后面修饰 day 要用形容词，sun 是名词"
      },
      "sunnier": {
        "type": "形式错",
        "rule": "句中没有比较，不用比较级"
      },
      "sunly": {
        "type": "拼写错",
        "rule": "sun 双写末辅音再加 -y：sunny"
      }
    },
    "clues": [
      "What a + 形容词",
      "sun → sunny（双写 n 加 y）"
    ],
    "cheatRefs": [
      {
        "g": "词性转换",
        "rows": [
          0
        ]
      }
    ],
    "parts": [
      {
        "t": "What a",
        "c": "pred",
        "label": "感叹结构"
      },
      {
        "blank": true,
        "label": "定语位置"
      },
      {
        "t": " day! Let's go to the park for a picnic.",
        "c": "obj"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 608,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "名词"
  },
  {
    "id": "b6-mod1",
    "pre": "You must ",
    "post": " here until I come back.",
    "given": "stay",
    "pos": "动词",
    "point": "情态动词后接原形",
    "pointOptions": [
      "情态动词后接原形",
      "三单（主谓一致）",
      "动名词作宾语",
      "不定式作宾语"
    ],
    "pointHint": "must 之后动词一律用原形：stay 照抄。",
    "icptWhy": "<b>must</b> 已站在空格前面，until 从句交代了要等到什么时候。想想：情态动词后面的动词要变尾巴吗？",
    "answer": "stay",
    "wrong": {
      "stays": {
        "type": "形式错",
        "rule": "must 后接动词原形"
      },
      "stayed": {
        "type": "形式错",
        "rule": "must 后接动词原形，不加 -ed"
      },
      "staying": {
        "type": "形式错",
        "rule": "must 后接动词原形，不用 -ing"
      }
    },
    "clues": [
      "must + 原形",
      "stay 照抄"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          0
        ]
      }
    ],
    "parts": [
      {
        "t": "You must",
        "c": "pred",
        "label": "情态动词"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": " here until I come back.",
        "c": "adv",
        "label": "时间状语从句"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 609,
    "source": {
      "kind": "专项",
      "ref": "raw/天津中考真题/赠品/初中英语资料/初中英语十大词性详解和练习.doc · 二、动词·情态动词 must 例句（You must stay here until I come back.）；改编（挖空还原）"
    },
    "givenPos": "动词"
  },
  {
    "id": "b6-mod2",
    "pre": "You mustn't ",
    "post": " football in the street. It's not safe.",
    "given": "play",
    "pos": "动词",
    "point": "情态动词后接原形",
    "pointOptions": [
      "情态动词后接原形",
      "三单（主谓一致）",
      "动名词作宾语",
      "不定式作宾语"
    ],
    "pointHint": "mustn't 之后动词一律用原形：play 照抄。",
    "icptWhy": "mustn't 已站在空格前面——它表示「千万别」。想想：情态动词后面的那个词要变形吗？",
    "answer": "play",
    "wrong": {
      "plays": {
        "type": "形式错",
        "rule": "mustn't 后接动词原形"
      },
      "played": {
        "type": "形式错",
        "rule": "mustn't 后接动词原形，不加 -ed"
      },
      "playing": {
        "type": "形式错",
        "rule": "mustn't 后接动词原形，不用 -ing"
      }
    },
    "clues": [
      "mustn't + 原形",
      "play 照抄"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          0
        ]
      }
    ],
    "parts": [
      {
        "t": "You mustn't",
        "c": "pred",
        "label": "情态动词"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": " football in the street. It's not safe.",
        "c": "obj"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 609,
    "source": {
      "kind": "专项",
      "ref": "raw/天津中考真题/赠品/初中英语资料/初中英语十大词性详解和练习.doc · 二、动词·情态动词 mustn't 例句（You mustn't play football in the street.）；改编（补 It's not safe 延展语境）"
    },
    "givenPos": "动词"
  },
  {
    "id": "b6-mod3",
    "pre": "—May I ",
    "post": " your bike? Mine is broken.—Sure. Here you are.",
    "given": "borrow",
    "pos": "动词",
    "point": "情态动词后接原形",
    "pointOptions": [
      "情态动词后接原形",
      "三单（主谓一致）",
      "动名词作宾语",
      "不定式作宾语"
    ],
    "pointHint": "May 之后动词一律用原形：borrow 照抄。",
    "icptWhy": "<b>May</b> 已站在空格前面，它引出的是请求。想想：May I 后面的那个词要变形吗？",
    "answer": "borrow",
    "wrong": {
      "borrows": {
        "type": "形式错",
        "rule": "May 后接动词原形"
      },
      "borrowed": {
        "type": "形式错",
        "rule": "May 后接动词原形，不加 -ed"
      },
      "borrowing": {
        "type": "形式错",
        "rule": "May 后接动词原形，不用 -ing"
      }
    },
    "clues": [
      "May + 原形",
      "borrow 照抄"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          0
        ]
      }
    ],
    "parts": [
      {
        "t": "—May I",
        "c": "pred",
        "label": "情态动词"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": " your bike? Mine is broken.—Sure. Here you are.",
        "c": "obj"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 609,
    "source": {
      "kind": "专项",
      "ref": "raw/天津中考真题/赠品/初中英语资料/初中英语十大词性详解和练习.doc · 二、动词·情态动词 may 例句（Can / May I borrow your bike?）；改编（补 Mine is broken / Sure. Here you are 对话延展）"
    },
    "givenPos": "动词"
  },
  {
    "id": "b6-mod4",
    "pre": "You needn't ",
    "post": " about your mother. She is much better now.",
    "given": "worry",
    "pos": "动词",
    "point": "情态动词后接原形",
    "pointOptions": [
      "情态动词后接原形",
      "三单（主谓一致）",
      "动名词作宾语",
      "不定式作宾语"
    ],
    "pointHint": "needn't 之后动词一律用原形：worry 照抄。",
    "icptWhy": "needn't 已站在空格前面——\"不必\"。后文\"她好多了\"交代了原因。想想：情态动词后面的那个词要变形吗？",
    "answer": "worry",
    "wrong": {
      "worries": {
        "type": "形式错",
        "rule": "needn't 后接动词原形"
      },
      "worried": {
        "type": "形式错",
        "rule": "needn't 后接动词原形，不加 -ed"
      },
      "worrying": {
        "type": "形式错",
        "rule": "needn't 后接动词原形，不用 -ing"
      }
    },
    "clues": [
      "needn't + 原形",
      "worry 照抄"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          0
        ]
      }
    ],
    "parts": [
      {
        "t": "You needn't",
        "c": "pred",
        "label": "情态动词"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": " about your mother. She is much better now.",
        "c": "obj"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 609,
    "source": {
      "kind": "专项",
      "ref": "raw/天津中考真题/赠品/初中英语资料/初中英语十大词性详解和练习.doc · 二、动词·need 情态动词例句（You needn't worry.）；改编（补 about your mother 分句延展语境）"
    },
    "givenPos": "动词"
  },
  {
    "id": "b6-s1",
    "pre": "My brother ",
    "post": " to work on Sundays, but I don't.",
    "given": "go",
    "pos": "动词",
    "point": "三单（主谓一致）",
    "subPoints": [
      "一般现在时"
    ],
    "pointOptions": [
      "三单（主谓一致）",
      "一般现在时",
      "一般过去时",
      "现在进行时"
    ],
    "pointHint": "主语 my brother 是第三人称单数，一般现在时动词加 -es：go 以 o 结尾，加 -es。",
    "icptWhy": "主语 <b>my brother</b> 是三单，on Sundays 说的是每周都如此的习惯，空格站在谓语位置。想想：这时候谓语位置的词，尾巴该怎么变？go 以什么音结尾？",
    "answer": "goes",
    "wrong": {
      "go": {
        "type": "形式错",
        "rule": "主语三单，动词要加 -es"
      },
      "gos": {
        "type": "拼写错",
        "rule": "go 以 o 结尾，加 -es：goes"
      },
      "going": {
        "type": "形式错",
        "rule": "这里缺谓语动词，不能用 -ing 形式"
      }
    },
    "clues": [
      "主语三单 → 动词加 -es",
      "go → goes"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          2
        ]
      }
    ],
    "parts": [
      {
        "t": "My brother",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": " to work on Sundays, but I don't.",
        "c": "obj"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 610,
    "source": {
      "kind": "专项",
      "ref": "raw/天津中考真题/赠品/初中英语资料/初中英语十大词性详解和练习.doc · 九、连词·例题引路 单项选择 第 8 题（My brother goes to work on Sundays____I don't.）；单选改编（挖空谓语还原 go，考点改三单）"
    },
    "givenPos": "动词"
  },
  {
    "id": "b6-s2",
    "pre": "Liu Tao ",
    "post": " lunch at school every day.",
    "given": "have",
    "pos": "动词",
    "point": "三单（主谓一致）",
    "subPoints": [
      "一般现在时"
    ],
    "pointOptions": [
      "三单（主谓一致）",
      "一般现在时",
      "一般过去时",
      "现在进行时"
    ],
    "pointHint": "主语 Liu Tao 是第三人称单数——一般现在时里 have 的三单形式是不规则变化，不加 -s，怎么拼？",
    "icptWhy": "主语 <b>Liu Tao</b> 是三单，every day 说的是天天如此的习惯，空格站在谓语位置。想想：have 的三单形式是什么？",
    "answer": "has",
    "wrong": {
      "have": {
        "type": "形式错",
        "rule": "主语三单，have 要变成 has"
      },
      "haves": {
        "type": "拼写错",
        "rule": "have 的三单形式是 has，不规则"
      },
      "having": {
        "type": "形式错",
        "rule": "这里缺谓语动词，不能用 -ing 形式"
      }
    },
    "clues": [
      "主语三单 → have 变 has",
      "have → has"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          2
        ]
      }
    ],
    "parts": [
      {
        "t": "Liu Tao",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": " lunch at school every day.",
        "c": "obj"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 610,
    "source": {
      "kind": "专项",
      "ref": "raw/天津中考真题/赠品/初中英语资料/初中英语十大词性详解和练习.doc · 七、冠词·零冠词例句（Liu Tao has lunch at school.）；改编（补 every day 强化一般现在时，挖空谓语还原 have）"
    },
    "givenPos": "动词"
  },
  {
    "id": "b6-s3",
    "pre": "Mike ",
    "post": " his exercises at seven in the evening.",
    "given": "do",
    "pos": "动词",
    "point": "三单（主谓一致）",
    "subPoints": [
      "一般现在时"
    ],
    "pointOptions": [
      "三单（主谓一致）",
      "一般现在时",
      "一般过去时",
      "现在进行时"
    ],
    "pointHint": "主语 Mike 是第三人称单数，一般现在时动词加 -es：do 以 o 结尾，加 -es。",
    "icptWhy": "主语 <b>Mike</b> 是三单，in the evening 交代了习惯时间，空格站在谓语位置。想想：do 的三单形式怎么拼？",
    "answer": "does",
    "wrong": {
      "do": {
        "type": "形式错",
        "rule": "主语三单，动词要加 -es"
      },
      "dos": {
        "type": "拼写错",
        "rule": "do 以 o 结尾，加 -es：does"
      },
      "doing": {
        "type": "形式错",
        "rule": "这里缺谓语动词，不能用 -ing 形式"
      }
    },
    "clues": [
      "主语三单 → 动词加 -es",
      "do → does"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          2
        ]
      }
    ],
    "parts": [
      {
        "t": "Mike",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": " his exercises at seven in the evening.",
        "c": "obj"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 610,
    "source": {
      "kind": "专项",
      "ref": "raw/天津中考真题/赠品/初中英语资料/初中英语十大词性详解和练习.doc · 八、介词·衔接训练 第 2 题（Mike does his exercises at seven in the evening.）；单选改编（原题考介词，挖空谓语还原 do，考点改三单）"
    },
    "givenPos": "动词"
  },
  {
    "id": "b6-inf1",
    "pre": "She began ",
    "post": " when she heard the sad news.",
    "given": "cry",
    "pos": "动词",
    "point": "不定式作宾语",
    "pointOptions": [
      "不定式作宾语",
      "表目的 to do",
      "动名词作宾语",
      "介词后 doing"
    ],
    "pointHint": "begin 之后接 to do——cry 怎么放？",
    "icptWhy": "begin 已站在空格前面——\"开始\"的就是后面这件事。想想：begin 后面开始的这个动作，该以什么形式出现？",
    "answer": "to cry",
    "wrong": {
      "cry": {
        "type": "形式错",
        "rule": "begin 后接 to do"
      },
      "crying": {
        "type": "形式错",
        "rule": "begin 后接 to do，不接 doing"
      },
      "cried": {
        "type": "形式错",
        "rule": "begin 后接 to do；过去式也不行"
      }
    },
    "clues": [
      "begin + to do",
      "cry → to cry"
    ],
    "cheatRefs": [
      {
        "g": "非谓语",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "She",
        "c": "subj",
        "label": "主语"
      },
      {
        "t": "began",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "宾语位置"
      },
      {
        "t": " when she heard the sad news.",
        "c": "adv",
        "label": "时间状语从句"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 611,
    "source": {
      "kind": "专项",
      "ref": "raw/天津中考真题/赠品/初中英语资料/初中英语十大词性详解和练习.doc · 二、动词·实义动词 begin 例句（She begins to cry when she heard the news.）；改编（begins→began 与 heard 时态一致化，挖空 to cry）"
    },
    "givenPos": "动词"
  },
  {
    "id": "b6-inf2",
    "pre": "My American friend is learning ",
    "post": " with chopsticks.",
    "given": "eat",
    "pos": "动词",
    "point": "不定式作宾语",
    "pointOptions": [
      "不定式作宾语",
      "表目的 to do",
      "动名词作宾语",
      "介词后 doing"
    ],
    "pointHint": "learn 之后接 to do——eat 怎么放？",
    "icptWhy": "learn 已站在空格前面——正在学的就是后面这件事。想想：learn 后面要学的这个动作，该以什么形式出现？",
    "answer": "to eat",
    "wrong": {
      "eat": {
        "type": "形式错",
        "rule": "learn 后接 to do"
      },
      "eating": {
        "type": "形式错",
        "rule": "learn 后接 to do，不接 doing"
      },
      "ate": {
        "type": "形式错",
        "rule": "learn 后接 to do；过去式也不行"
      }
    },
    "clues": [
      "learn + to do",
      "eat → to eat"
    ],
    "cheatRefs": [
      {
        "g": "非谓语",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "My American friend",
        "c": "subj",
        "label": "主语"
      },
      {
        "t": "is learning",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "宾语位置"
      },
      {
        "t": " with chopsticks.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 611,
    "source": {
      "kind": "专项",
      "ref": "raw/天津中考真题/赠品/初中英语资料/初中英语十大词性详解和练习.doc · 八、介词·with 例句（My American friend is learning to eat with chopsticks.）；改编（挖空还原）"
    },
    "givenPos": "动词"
  },
  {
    "id": "b7-pp1",
    "pre": "I ",
    "post": " five minutes to decide whether I should go or not.",
    "given": "give",
    "pos": "动词",
    "point": "过去分词（被动 / 完成）",
    "pointOptions": [
      "过去分词（被动 / 完成）",
      "一般过去时",
      "现在进行时",
      "一般现在时"
    ],
    "pointHint": "\"我\"是被给时间的一方——was + 过去分词 given 构成被动。",
    "icptWhy": "give 的动作不是\"我\"发出的——我是被给的一方，空格在谓语位置。想想：主语是动作的承受者时，谓语该怎么搭？",
    "answer": "was given",
    "wrong": {
      "give": {
        "type": "形式错",
        "rule": "\"我\"与 give 是被动关系，用 was + 过去分词：was given"
      },
      "gave": {
        "type": "形式错",
        "rule": "gave 是主动的过去式；\"我\"是被给的一方，要用被动 was given"
      },
      "was give": {
        "type": "形式错",
        "rule": "被动 be 之后接过去分词 given，不是原形"
      }
    },
    "clues": [
      "\"我\"与 give 是被动关系 → be + done",
      "动作发生在过去 → was given"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          6
        ]
      }
    ],
    "parts": [
      {
        "t": "I",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": "five minutes to decide whether I should go or not.",
        "c": "obj"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 701,
    "source": {
      "kind": "专项",
      "ref": "raw/天津中考真题/赠品/初中英语资料/初中被动语态练习题.doc · 大题十二 第 1 题；单选改编"
    },
    "givenPos": "动词"
  },
  {
    "id": "b7-pp2",
    "pre": "New computers ",
    "post": " all over the world.",
    "given": "use",
    "pos": "动词",
    "point": "过去分词（被动 / 完成）",
    "pointOptions": [
      "过去分词（被动 / 完成）",
      "一般过去时",
      "现在进行时",
      "一般现在时"
    ],
    "pointHint": "电脑是被人使用的——are + used 构成一般现在时的被动。",
    "icptWhy": "computers 自己不会使用东西——它们是被使用的对象，空格在谓语位置。想想：主语是动作的承受者时，谓语位置的词该站成什么形？",
    "answer": "are used",
    "wrong": {
      "use": {
        "type": "形式错",
        "rule": "computers 与 use 是被动关系，用 are used"
      },
      "are using": {
        "type": "形式错",
        "rule": "这是被动关系，不是正在进行的动作"
      },
      "used": {
        "type": "形式错",
        "rule": "漏了 are，被动的骨架不完整"
      }
    },
    "clues": [
      "computers 被 use → are used（一般现在被动）",
      "use → used（去 e 加 -ed）"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          6
        ]
      }
    ],
    "parts": [
      {
        "t": "New computers",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": "all over the world.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 701,
    "source": {
      "kind": "专项",
      "ref": "raw/天津中考真题/赠品/初中英语资料/初中被动语态练习题.doc · 大题一 第 5 题；单选改编"
    },
    "givenPos": "动词"
  },
  {
    "id": "b7-pp3",
    "pre": "These trees in our school ",
    "post": " ten years ago.",
    "given": "plant",
    "pos": "动词",
    "point": "过去分词（被动 / 完成）",
    "pointOptions": [
      "过去分词（被动 / 完成）",
      "一般过去时",
      "现在进行时",
      "一般现在时"
    ],
    "pointHint": "树是被种下的，ten years ago 定了过去：were + planted。",
    "icptWhy": "树自己不会种自己——它们被种下，ten years ago 又把时间定在过去。想想：过去时的被动该怎么搭？trees 是复数，be 用哪个？",
    "answer": "were planted",
    "wrong": {
      "planted": {
        "type": "形式错",
        "rule": "漏了 were，被动骨架不完整"
      },
      "are planted": {
        "type": "形式错",
        "rule": "ten years ago 是过去，be 用 were"
      },
      "was planted": {
        "type": "形式错",
        "rule": "trees 是复数，be 用 were"
      }
    },
    "clues": [
      "ten years ago → 一般过去",
      "被动 → were planted"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          6
        ]
      }
    ],
    "parts": [
      {
        "t": "These trees in our school",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": "ten years ago.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 701,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/赠品/初中英语资料/中考英语试题分类汇编-单选.txt · 动词的语态（2010·广西省梧州市，38）；单选改编"
    },
    "givenPos": "动词"
  },
  {
    "id": "b7-pp4",
    "pre": "A talk on Chinese history ",
    "post": " in the school hall next week.",
    "given": "give",
    "pos": "动词",
    "point": "过去分词（被动 / 完成）",
    "subPoints": [
      "一般将来时"
    ],
    "pointOptions": [
      "过去分词（被动 / 完成）",
      "一般将来时",
      "一般现在时",
      "一般过去时"
    ],
    "pointHint": "报告是被作的、时间是下周：will + be + given。",
    "icptWhy": "报告自己不会讲自己——它被作，next week 又把时间放到将来。想想：被动的将来式该怎么拼？give 的分词怎么写？",
    "answer": "will be given",
    "wrong": {
      "will give": {
        "type": "形式错",
        "rule": "报告是被作的，要用被动 will be given"
      },
      "will be give": {
        "type": "形式错",
        "rule": "被动 be 之后要用过去分词 given"
      },
      "is given": {
        "type": "形式错",
        "rule": "next week 表将来，be 的将来式是 will be"
      }
    },
    "clues": [
      "next week → 将来",
      "被动 → will be given（不规则分词）"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          4,
          6
        ]
      }
    ],
    "parts": [
      {
        "t": "A talk on Chinese history",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": "in the school hall next week.",
        "c": "adv"
      }
    ],
    "hard": true,
    "diagram": {
      "subj": "a talk on Chinese history",
      "blank": "will be given",
      "blankLabel": "谓语位置（将来被动）",
      "why": "主语 talk 是被作的对象，next week 定了将来；被动的将来式 will + be + 过去分词：will be given。"
    },
    "difficulty": "中考",
    "variantGroup": 702,
    "source": {
      "kind": "专项",
      "ref": "raw/天津中考真题/赠品/初中英语资料/初中被动语态练习题.doc · 选择题 第 5 题；单选改编"
    },
    "givenPos": "动词"
  },
  {
    "id": "b7-pp5",
    "pre": "Doctors ",
    "post": " in every part of the world.",
    "given": "need",
    "pos": "动词",
    "point": "过去分词（被动 / 完成）",
    "pointOptions": [
      "过去分词（被动 / 完成）",
      "一般过去时",
      "现在进行时",
      "一般现在时"
    ],
    "pointHint": "医生是被需要的——are + needed 构成一般现在时的被动。",
    "icptWhy": "doctor 不会\"需要\"自己——他们被人们需要，空格在谓语位置。想想：主语是动作的承受者时，谓语该怎么搭？",
    "answer": "are needed",
    "wrong": {
      "need": {
        "type": "形式错",
        "rule": "doctors 与 need 是被动关系，用 are needed"
      },
      "are needing": {
        "type": "形式错",
        "rule": "这是被动关系，不是正在进行的动作"
      },
      "needed": {
        "type": "形式错",
        "rule": "漏了 are，被动的骨架不完整"
      }
    },
    "clues": [
      "doctors 被 need → are needed",
      "need → needed（直加 -ed）"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          6
        ]
      }
    ],
    "parts": [
      {
        "t": "Doctors",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": "in every part of the world.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 701,
    "source": {
      "kind": "专项",
      "ref": "raw/天津中考真题/赠品/初中英语资料/初中被动语态练习题.doc · 选择题 第 20 题；单选改编"
    },
    "givenPos": "动词"
  },
  {
    "id": "b7-pp6",
    "pre": "This bike ",
    "post": " last year.",
    "given": "buy",
    "pos": "动词",
    "point": "过去分词（被动 / 完成）",
    "pointOptions": [
      "过去分词（被动 / 完成）",
      "一般过去时",
      "现在进行时",
      "一般现在时"
    ],
    "pointHint": "自行车是被买的，last year 定了过去：was + bought。",
    "icptWhy": "自行车不会自己买自己——它被买下，last year 把时间定在过去。想想：过去被动怎么搭？buy 的分词怎么拼？",
    "answer": "was bought",
    "wrong": {
      "was buy": {
        "type": "形式错",
        "rule": "被动 be 之后要用过去分词 bought"
      },
      "is bought": {
        "type": "形式错",
        "rule": "last year 是过去，be 用 was"
      },
      "bought": {
        "type": "形式错",
        "rule": "漏了 was，被动骨架不完整"
      }
    },
    "clues": [
      "last year → 一般过去被动",
      "buy → bought（不规则分词）"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          6
        ]
      }
    ],
    "parts": [
      {
        "t": "This bike",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": "last year.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 701,
    "source": {
      "kind": "专项",
      "ref": "raw/天津中考真题/赠品/初中英语资料/初中被动语态练习题.doc · 选择题 第 26 题；单选改编"
    },
    "givenPos": "动词"
  },
  {
    "id": "b7-pp7",
    "pre": "—What a clean and bright classroom!—Yes, it's always clean and bright because it ",
    "post": " every day.",
    "given": "clean",
    "pos": "动词",
    "point": "过去分词（被动 / 完成）",
    "pointOptions": [
      "过去分词（被动 / 完成）",
      "一般过去时",
      "现在进行时",
      "一般现在时"
    ],
    "pointHint": "教室是被打扫的，every day 说天天如此：is + cleaned。",
    "icptWhy": "教室自己不会动手打扫——它被打扫，every day 说的是天天如此。想想：主语是动作的承受者时，谓语该站成什么形？",
    "answer": "is cleaned",
    "wrong": {
      "cleans": {
        "type": "形式错",
        "rule": "教室是被打扫的，要用被动 is cleaned"
      },
      "cleaned": {
        "type": "形式错",
        "rule": "漏了 is，被动的骨架不完整"
      },
      "is cleaning": {
        "type": "形式错",
        "rule": "这是天天如此的被动，不是正在进行的动作"
      }
    },
    "clues": [
      "it 被 clean → is cleaned",
      "every day → 一般现在被动"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          6
        ]
      }
    ],
    "parts": [
      {
        "t": "—What a clean and bright classroom!—Yes, it's always clean and bright because",
        "c": "adv"
      },
      {
        "t": "it",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": "every day.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 701,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/赠品/初中英语资料/中考英语试题分类汇编-单选.txt · 动词的语态（2010·湖北省襄樊市，39）；单选改编"
    },
    "givenPos": "动词"
  },
  {
    "id": "b7-pp8",
    "pre": "My father ",
    "post": " the novel twice.",
    "given": "read",
    "pos": "动词",
    "point": "过去分词（被动 / 完成）",
    "pointOptions": [
      "过去分词（被动 / 完成）",
      "一般过去时",
      "现在进行时",
      "一般现在时"
    ],
    "pointHint": "twice（两次）是完成时的次数标志：has + 过去分词 read。",
    "icptWhy": "twice 在数到目前为止读过的次数，空格在谓语位置。想想：读过两次这件事对现在有影响，动词该用什么时态？read 的分词怎么拼？",
    "answer": "has read",
    "wrong": {
      "reads": {
        "type": "形式错",
        "rule": "twice 是完成时的次数标志，用 has read"
      },
      "readed": {
        "type": "形式错",
        "rule": "read 的过去式和过去分词都与原形同形：read"
      },
      "is reading": {
        "type": "形式错",
        "rule": "twice 数的是已读的次数，不是正在读"
      }
    },
    "clues": [
      "twice → 完成时 has + 过去分词",
      "read → has read（分词同形）"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          6
        ]
      }
    ],
    "parts": [
      {
        "t": "My father",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": "the novel twice.",
        "c": "obj"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 701,
    "source": {
      "kind": "专项",
      "ref": "raw/天津中考真题/赠品/初中英语资料/初中英语8种时态分类练习及答案.doc · 现在完成时练习 I. 第 11 题；原样保留挖空"
    },
    "givenPos": "动词"
  },
  {
    "id": "b7-p1",
    "pre": "—How was your day off?—Pretty good! I ",
    "post": " the science museum with my classmates.",
    "given": "visit",
    "pos": "动词",
    "point": "一般过去时",
    "pointOptions": [
      "一般过去时",
      "一般现在时",
      "过去分词（被动 / 完成）",
      "过去进行时"
    ],
    "pointHint": "问句的 was 已把对话放在过去——visit 加 -ed。",
    "icptWhy": "上句 How was... 已把休假放在过去，空格是答句的谓语。想想：已发生的参观，谓语位置的词该用什么形式？",
    "answer": "visited",
    "wrong": {
      "visit": {
        "type": "形式错",
        "rule": "休假那天已过去，动词加 -ed：visited"
      },
      "visits": {
        "type": "形式错",
        "rule": "这不是三单主语的一般现在时"
      },
      "will visit": {
        "type": "形式错",
        "rule": "参观已经发生，不用将来时"
      }
    },
    "clues": [
      "How was... → 一般过去时",
      "visit → visited"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "—How was your day off?—Pretty good!",
        "c": "adv"
      },
      {
        "t": "I",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": "the science museum with my classmates.",
        "c": "obj"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 703,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/赠品/初中英语资料/中考英语试题分类汇编-单选.txt · 动词的时态（2010·浙江省衢州市，20）；单选改编"
    },
    "givenPos": "动词"
  },
  {
    "id": "b7-p2",
    "pre": "Jane ",
    "post": " a new dress every month when she was in Shanghai.",
    "given": "buy",
    "pos": "动词",
    "point": "一般过去时",
    "pointOptions": [
      "一般过去时",
      "一般现在时",
      "过去分词（被动 / 完成）",
      "过去进行时"
    ],
    "pointHint": "when she was in Shanghai 圈定过去的时段——buy 的过去式不规则，怎么拼？",
    "icptWhy": "was in Shanghai 把这件事放在过去的时段里，空格是主句的谓语。想想：buy 的过去式怎么拼？",
    "answer": "bought",
    "wrong": {
      "buyed": {
        "type": "拼写错",
        "rule": "buy 的过去式不规则：bought"
      },
      "buys": {
        "type": "形式错",
        "rule": "when she was in Shanghai 是过去，不用一般现在时"
      },
      "buying": {
        "type": "形式错",
        "rule": "这里缺谓语动词，不能用 -ing 形式"
      }
    },
    "clues": [
      "when she was in Shanghai → 一般过去时",
      "buy → bought（不规则）"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "Jane",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": "a new dress every month when she was in Shanghai.",
        "c": "obj"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 703,
    "source": {
      "kind": "专项",
      "ref": "raw/天津中考真题/赠品/初中英语资料/初中英语8种时态分类练习及答案.doc · 一般过去时专练 第 13 题；单选改编"
    },
    "givenPos": "动词"
  },
  {
    "id": "b7-p3",
    "pre": "—Liu Mei can't come tonight.—Why? But she ",
    "post": " me she would come.",
    "given": "tell",
    "pos": "动词",
    "point": "一般过去时",
    "pointOptions": [
      "一般过去时",
      "一般现在时",
      "过去分词（被动 / 完成）",
      "过去进行时"
    ],
    "pointHint": "\"她说过她会来\"——话是之前说的：tell 的过去式怎么拼？",
    "icptWhy": "\"说过她会来\"发生在过去，空格是谓语。想想：tell 的过去式怎么拼？",
    "answer": "told",
    "wrong": {
      "tells": {
        "type": "形式错",
        "rule": "话是过去说的，用过去式 told"
      },
      "telled": {
        "type": "拼写错",
        "rule": "tell 的过去式不规则：told"
      },
      "telling": {
        "type": "形式错",
        "rule": "这里缺谓语动词，不能用 -ing 形式"
      }
    },
    "clues": [
      "说过的话 → 一般过去时",
      "tell → told（不规则）"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "—Liu Mei can't come tonight.—Why?",
        "c": "adv"
      },
      {
        "t": "But she",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": "me she would come.",
        "c": "obj"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 703,
    "source": {
      "kind": "专项",
      "ref": "raw/天津中考真题/赠品/初中英语资料/初中英语8种时态分类练习及答案.doc · 一般过去时专练 第 14 题；单选改编"
    },
    "givenPos": "动词"
  },
  {
    "id": "b7-p4",
    "pre": "Great changes have taken place since we ",
    "post": " the computer age.",
    "given": "enter",
    "pos": "动词",
    "point": "一般过去时",
    "subPoints": [
      "过去分词（被动 / 完成）"
    ],
    "pointOptions": [
      "一般过去时",
      "过去分词（被动 / 完成）",
      "一般现在时",
      "现在进行时"
    ],
    "pointHint": "since 引出的从句说过去的起点：enter 加 -ed，主句用完成时与之呼应。",
    "icptWhy": "since 从句里缺谓语，主句 Great changes have taken place 用了完成时。想想：since 从句里的动作该站在哪个时间？enter 的过去式怎么拼？",
    "answer": "entered",
    "wrong": {
      "enter": {
        "type": "形式错",
        "rule": "since 从句说过去的起点，动词加 -ed：entered"
      },
      "have entered": {
        "type": "形式错",
        "rule": "since 从句说过去的动作，用过去式，不用完成时"
      },
      "entering": {
        "type": "形式错",
        "rule": "这里缺谓语动词，不能用 -ing 形式"
      }
    },
    "clues": [
      "since 从句 → 一般过去时",
      "enter → entered"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          3,
          6
        ]
      }
    ],
    "parts": [
      {
        "t": "Great changes have taken place since",
        "c": "adv",
        "label": "完成时主句"
      },
      {
        "t": "we",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "从句谓语位置"
      },
      {
        "t": "the computer age.",
        "c": "obj"
      }
    ],
    "hard": true,
    "diagram": {
      "subj": "we",
      "blank": "entered",
      "blankLabel": "since 从句谓语位置",
      "why": "since 引出过去的起点，从句缺谓语；enter 加 -ed：entered，主句用完成时与之呼应。"
    },
    "difficulty": "中考",
    "variantGroup": 704,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/赠品/初中英语资料/中考英语试题分类汇编-单选.txt · 动词的时态（2010·黑龙江省哈尔滨市，26）；单选改编（E-Times → the computer age 改写）"
    },
    "givenPos": "动词"
  },
  {
    "id": "b7-p5",
    "pre": "She was very happy because she ",
    "post": " few mistakes in the maths test.",
    "given": "make",
    "pos": "动词",
    "point": "一般过去时",
    "pointOptions": [
      "一般过去时",
      "一般现在时",
      "过去分词（被动 / 完成）",
      "过去进行时"
    ],
    "pointHint": "was happy 与 because 从句都在说过去的事——make 的过去式怎么拼？",
    "icptWhy": "考试早已考完（was happy 是当时的感受），because 从句说的是当时的原因。想想：make 的过去式怎么拼？",
    "answer": "made",
    "wrong": {
      "make": {
        "type": "形式错",
        "rule": "考试是过去考的，用过去式 made"
      },
      "makes": {
        "type": "形式错",
        "rule": "because 从句说的是过去的事，不用一般现在时"
      },
      "maked": {
        "type": "拼写错",
        "rule": "make 的过去式不规则：made"
      }
    },
    "clues": [
      "was happy → 过去发生",
      "make → made（不规则）"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "She was very happy because",
        "c": "adv"
      },
      {
        "t": "she",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": "few mistakes in the maths test.",
        "c": "obj"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 703,
    "source": {
      "kind": "专项",
      "ref": "raw/天津中考真题/赠品/初中英语资料/初中英语语法名词篇(附习题和答案).doc · 名词专项练习一 第 1 题；单选改编（两句合一、脱选项挖 made）"
    },
    "givenPos": "动词"
  },
  {
    "id": "b7-p6",
    "pre": "All but one ",
    "post": " here just now.",
    "given": "be",
    "pos": "动词",
    "point": "一般过去时",
    "subPoints": [
      "三单（主谓一致）"
    ],
    "pointOptions": [
      "一般过去时",
      "三单（主谓一致）",
      "一般现在时",
      "现在进行时"
    ],
    "pointHint": "just now 定了过去；all（除一人外）指多人——be 该用哪个形式？",
    "icptWhy": "just now 把\"在这儿\"放在过去，主语 all but one 说的是除一人外的多数人。想想：过去时的 be，复数主语用哪个？",
    "answer": "were",
    "wrong": {
      "was": {
        "type": "形式错",
        "rule": "all but one 指多人（除一人外），be 用 were"
      },
      "is": {
        "type": "形式错",
        "rule": "just now 是过去，且主语为复数意义"
      },
      "are": {
        "type": "形式错",
        "rule": "just now 是过去，be 用过去式"
      }
    },
    "clues": [
      "just now → 一般过去时",
      "all but one 表复数 → were"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          3,
          2
        ]
      }
    ],
    "parts": [
      {
        "t": "All but one",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": "here just now.",
        "c": "adv"
      }
    ],
    "hard": true,
    "diagram": {
      "subj": "all but one",
      "blank": "were",
      "blankLabel": "谓语位置（过去 + 意义复数）",
      "why": "just now 定了过去，主语 all but one 指除一人外的多人，意义为复数：were。"
    },
    "difficulty": "中考",
    "variantGroup": 705,
    "source": {
      "kind": "专项",
      "ref": "raw/天津中考真题/赠品/初中英语资料/初中英语主谓一致.doc · 主谓一致专项练习题 第 20 题；单选改编"
    },
    "givenPos": "动词"
  },
  {
    "id": "b7-fut1",
    "pre": "I think the students ",
    "post": " at home on computers in 2020.",
    "given": "study",
    "pos": "动词",
    "point": "一般将来时",
    "pointOptions": [
      "一般将来时",
      "一般现在时",
      "一般过去时",
      "现在进行时"
    ],
    "pointHint": "in 2020 是将来的时间：will + 原形 study。",
    "icptWhy": "in 2020 把\"在家学习\"放到了将来，空格是 think 从句的谓语。想想：将来的事用什么形式？",
    "answer": "will study",
    "wrong": {
      "study": {
        "type": "形式错",
        "rule": "in 2020 表将来，缺 will"
      },
      "studied": {
        "type": "形式错",
        "rule": "还没发生的事，不用过去式"
      },
      "will studied": {
        "type": "形式错",
        "rule": "will 之后接动词原形"
      }
    },
    "clues": [
      "in 2020 → 一般将来时",
      "study → will study"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          4
        ]
      }
    ],
    "parts": [
      {
        "t": "I think",
        "c": "pred"
      },
      {
        "t": "the students",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": "at home on computers in 2020.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 706,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/赠品/初中英语资料/中考英语试题分类汇编-单选.txt · 动词的时态（2010·广西省梧州市，36）；单选改编"
    },
    "givenPos": "动词"
  },
  {
    "id": "b7-fut2",
    "pre": "This term ",
    "post": " over. The summer vacation is coming in two weeks.",
    "given": "be",
    "pos": "动词",
    "point": "一般将来时",
    "pointOptions": [
      "一般将来时",
      "一般现在时",
      "一般过去时",
      "现在进行时"
    ],
    "pointHint": "两周后才是暑假——本学期\"将\"结束：There be 句型搬进将来时怎么搭？",
    "icptWhy": "后面半句说暑假两周后才来，空格说的是将来的事。想想：\"将要结束\"该怎么表达？",
    "answer": "will be",
    "wrong": {
      "is": {
        "type": "形式错",
        "rule": "暑假两周后才来，学期是\"将\"结束"
      },
      "was": {
        "type": "形式错",
        "rule": "将来的事不用过去式"
      },
      "will": {
        "type": "形式错",
        "rule": "光有 will 缺了 be"
      }
    },
    "clues": [
      "两周后暑假才来 → 将来",
      "be → will be"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          4
        ]
      }
    ],
    "parts": [
      {
        "t": "This term",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": "over. The summer vacation is coming in two weeks.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 706,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/赠品/初中英语资料/中考英语试题分类汇编-单选.txt · 动词的时态（2010·河北省卷，38）；单选改编"
    },
    "givenPos": "动词"
  },
  {
    "id": "b7-fut3",
    "pre": "I am tired. I ",
    "post": " to bed early tonight.",
    "given": "go",
    "pos": "动词",
    "point": "一般将来时",
    "pointOptions": [
      "一般将来时",
      "一般现在时",
      "一般过去时",
      "现在进行时"
    ],
    "pointHint": "tonight 说的是今晚要做的事：will + 原形 go。",
    "icptWhy": "tonight 把\"上床睡觉\"放到了今晚，空格是第二个分句的谓语。想想：打算要做的事用什么形式？",
    "answer": "will go",
    "wrong": {
      "went": {
        "type": "形式错",
        "rule": "还没发生的事，不用过去式"
      },
      "goes": {
        "type": "形式错",
        "rule": "这不是三单主语的习惯动作，是今晚的打算"
      },
      "go": {
        "type": "形式错",
        "rule": "缺 will，表达不了将来"
      }
    },
    "clues": [
      "tonight → 一般将来时",
      "go → will go"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          4
        ]
      }
    ],
    "parts": [
      {
        "t": "I am tired.",
        "c": "adv"
      },
      {
        "t": "I",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": "to bed early tonight.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 706,
    "source": {
      "kind": "专项",
      "ref": "raw/天津中考真题/赠品/初中英语资料/初中一般将来时讲解练习及答案.doc · 用所给动词的一般将来时填空 第 3 题"
    },
    "givenPos": "动词"
  },
  {
    "id": "b7-fut4",
    "pre": "He ",
    "post": " back in three days.",
    "given": "come",
    "pos": "动词",
    "point": "一般将来时",
    "pointOptions": [
      "一般将来时",
      "一般现在时",
      "一般过去时",
      "现在进行时"
    ],
    "pointHint": "in three days（三天后）是将来时间：will + 原形 come。",
    "icptWhy": "in three days 把回来放在三天后，空格是谓语。想想：\"in + 时间段\"常搭配什么时态？",
    "answer": "will come",
    "wrong": {
      "comes": {
        "type": "形式错",
        "rule": "in three days 表将来，缺 will"
      },
      "came": {
        "type": "形式错",
        "rule": "还没发生的事，不用过去式"
      },
      "will comes": {
        "type": "形式错",
        "rule": "will 之后接动词原形"
      }
    },
    "clues": [
      "in three days → 一般将来时",
      "come → will come"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          4
        ]
      }
    ],
    "parts": [
      {
        "t": "He",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": "back in three days.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 706,
    "source": {
      "kind": "专项",
      "ref": "raw/天津中考真题/赠品/初中英语资料/初中一般将来时讲解练习及答案.doc · 单项选择 第 13 题；单选改编"
    },
    "givenPos": "动词"
  },
  {
    "id": "b7-fut5",
    "pre": "Look! Jack is busy packing. He ",
    "post": " for America on vacation.",
    "given": "leave",
    "pos": "动词",
    "point": "一般将来时",
    "subPoints": [
      "现在进行时"
    ],
    "pointOptions": [
      "一般将来时",
      "现在进行时",
      "一般过去时",
      "一般现在时"
    ],
    "pointHint": "Look! 圈出此刻的画面：他正忙着收拾行李，\"动身\"已是安排好的事——位置转移动词的现在进行时可表将来：be 该用哪个形式？leave 怎么变？",
    "icptWhy": "Look! 把画面拉到此刻：他正忙着收拾行李，\"动身\"已是安排好的事，空格在谓语位置。想想：眼下的安排用什么形式表达？",
    "answer": "is leaving",
    "wrong": {
      "leaves": {
        "type": "形式错",
        "rule": "这不是天天如此的习惯，是眼下的安排"
      },
      "left": {
        "type": "形式错",
        "rule": "还没动身，不用过去式"
      },
      "will leaving": {
        "type": "形式错",
        "rule": "will 之后接动词原形"
      },
      "will leave": {
        "type": "形式错",
        "rule": "Look! 圈出眼下的安排——位置转移动词用进行表将来，不走 will"
      }
    },
    "clues": [
      "Look! + 正忙 packing → 眼下的安排",
      "leave → is leaving（进行表将来）"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          4,
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "Look! Jack is busy packing.",
        "c": "adv"
      },
      {
        "t": "He",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": "for America on vacation.",
        "c": "adv"
      }
    ],
    "hard": true,
    "diagram": {
      "subj": "he",
      "blank": "is leaving",
      "blankLabel": "谓语位置（进行表将来）",
      "why": "Look! 定了此刻的画面：正忙着收拾行李说明动身是安排好的事；位置转移动词 leave 用现在进行 is leaving 表按计划的将来。"
    },
    "difficulty": "中考",
    "variantGroup": 707,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/赠品/初中英语资料/中考英语试题分类汇编-单选.txt · 动词的时态（2010·贵州省铜仁市，32）；单选改编（脱 luggage、并对话首句改写）"
    },
    "givenPos": "动词"
  },
  {
    "id": "b7-fut6",
    "pre": "If they come, we ",
    "post": " a meeting.",
    "given": "have",
    "pos": "动词",
    "point": "一般将来时",
    "subPoints": [
      "一般现在时"
    ],
    "pointOptions": [
      "一般将来时",
      "一般现在时",
      "一般过去时",
      "现在进行时"
    ],
    "pointHint": "if 从句用一般现在时 come，主句说将来的事——\"主将从现\"：have 该怎么放？",
    "icptWhy": "if 从句里的 come 没跟 will，主句的事却发生在将来，空格是主句的谓语。想想：主句将来的事用什么形式？",
    "answer": "will have",
    "wrong": {
      "have": {
        "type": "形式错",
        "rule": "主句的事发生在将来，缺 will"
      },
      "had": {
        "type": "形式错",
        "rule": "还没发生的事，不用过去式"
      },
      "will has": {
        "type": "形式错",
        "rule": "will 之后接动词原形"
      }
    },
    "clues": [
      "主句的事在将来 → will have",
      "if 从句用一般现在时（主将从现）"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          4,
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "If they come,",
        "c": "adv",
        "label": "条件从句"
      },
      {
        "t": "we",
        "c": "subj",
        "label": "主句主语"
      },
      {
        "blank": true,
        "label": "主句谓语位置"
      },
      {
        "t": "a meeting.",
        "c": "obj"
      }
    ],
    "hard": true,
    "diagram": {
      "subj": "we",
      "blank": "will have",
      "blankLabel": "主句谓语位置（主将从现）",
      "why": "if 从句用一般现在时表将来，主句的事发生在将来，用 will + 原形：will have。"
    },
    "difficulty": "中考",
    "variantGroup": 708,
    "source": {
      "kind": "专项",
      "ref": "raw/天津中考真题/赠品/初中英语资料/初中一般将来时讲解练习及答案.doc · 单项选择 第 10 题；单选改编"
    },
    "givenPos": "动词"
  },
  {
    "id": "b7-n1",
    "pre": "—What is Tom doing in the classroom?—He ",
    "post": " something on the blackboard.",
    "given": "draw",
    "pos": "动词",
    "point": "现在进行时",
    "pointOptions": [
      "现在进行时",
      "一般现在时",
      "过去进行时",
      "一般过去时"
    ],
    "pointHint": "问句在问 Tom 此刻在做什么：is + drawing。",
    "icptWhy": "What is he doing 问的是此刻的动作，空格是答句的谓语。想想：正在发生的动作怎么表达？",
    "answer": "is drawing",
    "wrong": {
      "draws": {
        "type": "形式错",
        "rule": "问的是此刻正在做的事，用现在进行时"
      },
      "drew": {
        "type": "形式错",
        "rule": "动作此刻正在进行，不用过去式"
      },
      "is draw": {
        "type": "形式错",
        "rule": "进行时要 -ing 形式：is drawing"
      }
    },
    "clues": [
      "What is he doing → 现在进行时",
      "draw → is drawing"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "—What is Tom doing in the classroom?—He",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": "something on the blackboard.",
        "c": "obj"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 709,
    "source": {
      "kind": "专项",
      "ref": "raw/天津中考真题/赠品/初中英语资料/初中英语8种时态分类练习及答案.doc · 一般现在时与现在进行时专练 第 4 题；单选改编"
    },
    "givenPos": "动词"
  },
  {
    "id": "b7-n2",
    "pre": "Look! The boy ",
    "post": " with his mother in the pool.",
    "given": "swim",
    "pos": "动词",
    "point": "现在进行时",
    "pointOptions": [
      "现在进行时",
      "一般现在时",
      "过去进行时",
      "一般过去时"
    ],
    "pointHint": "Look! 提示动作正在发生；swim 重读闭音节，双写 m 加 -ing。",
    "icptWhy": "句首的 Look! 是此刻正看着的信号，空格是谓语。想想：正在发生的动作怎么表达？swim 加 -ing 时尾巴怎么变？",
    "answer": "is swimming",
    "wrong": {
      "swims": {
        "type": "形式错",
        "rule": "Look! 提示动作正在进行，用现在进行时"
      },
      "swam": {
        "type": "形式错",
        "rule": "动作此刻正在进行，不用过去式"
      },
      "is swiming": {
        "type": "拼写错",
        "rule": "swim 重读闭音节，双写 m：swimming"
      }
    },
    "clues": [
      "Look! → 现在进行时",
      "swim → is swimming（双写 m）"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "Look!",
        "c": "adv"
      },
      {
        "t": "The boy",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": "with his mother in the pool.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 709,
    "source": {
      "kind": "专项",
      "ref": "raw/天津中考真题/赠品/初中英语资料/初中英语8种时态分类练习及答案.doc · 一般现在时与现在进行时专练 第 3 题；单选改编"
    },
    "givenPos": "动词"
  },
  {
    "id": "b7-n3",
    "pre": "I ",
    "post": " a letter, so I can't go out with you.",
    "given": "write",
    "pos": "动词",
    "point": "现在进行时",
    "pointOptions": [
      "现在进行时",
      "一般现在时",
      "过去进行时",
      "一般过去时"
    ],
    "pointHint": "正写信所以出不去——正在进行的动作：be 该用哪个形式？write 的 -ing 怎么拼（去不去 e）？",
    "icptWhy": "后半句\"所以出不去\"说明写信正进行到一半，空格是谓语。想想：正在做的动作用什么形式？主语是 I，be 用哪个？",
    "answer": "am writing",
    "wrong": {
      "writes": {
        "type": "形式错",
        "rule": "信正写到一半，用现在进行时"
      },
      "wrote": {
        "type": "形式错",
        "rule": "动作正在进行，不用过去式"
      },
      "am write": {
        "type": "形式错",
        "rule": "进行时要 -ing 形式：am writing"
      }
    },
    "clues": [
      "正写信、出不去 → 现在进行时",
      "write → am writing（去 e）"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "I",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": "a letter, so I can't go out with you.",
        "c": "obj"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 709,
    "source": {
      "kind": "专项",
      "ref": "raw/天津中考真题/赠品/初中英语资料/初中英语8种时态分类练习及答案.doc · 一般现在时与现在进行时专练 第 8 题；单选改编"
    },
    "givenPos": "动词"
  },
  {
    "id": "b7-n4",
    "pre": "Don't make so much noise. We ",
    "post": " to the music.",
    "given": "listen",
    "pos": "动词",
    "point": "现在进行时",
    "pointOptions": [
      "现在进行时",
      "一般现在时",
      "过去进行时",
      "一般过去时"
    ],
    "pointHint": "叫别人别吵，因为听的动作正在发生——be 该用哪个形式？listen 的 -ing 怎么拼？",
    "icptWhy": "此刻正听音乐所以怕吵，空格是谓语。想想：正在发生的动作用什么形式？主语 we，be 用哪个？",
    "answer": "are listening",
    "wrong": {
      "listens": {
        "type": "形式错",
        "rule": "怕吵是因为此刻正听着，用现在进行时"
      },
      "listened": {
        "type": "形式错",
        "rule": "动作正在进行，不用过去式"
      },
      "is listening": {
        "type": "形式错",
        "rule": "主语 we 是复数，be 用 are"
      }
    },
    "clues": [
      "正听音乐怕吵 → 现在进行时",
      "listen → are listening"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "Don't make so much noise.",
        "c": "adv"
      },
      {
        "t": "We",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": "to the music.",
        "c": "obj"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 709,
    "source": {
      "kind": "专项",
      "ref": "raw/天津中考真题/赠品/初中英语资料/初中英语8种时态分类练习及答案.doc · 一般现在时与现在进行时专练 第 37 题；单选改编"
    },
    "givenPos": "动词"
  },
  {
    "id": "b7-s1",
    "pre": "My sister is a nurse. She ",
    "post": " up early every morning.",
    "given": "get",
    "pos": "动词",
    "point": "三单（主谓一致）",
    "subPoints": [
      "一般现在时"
    ],
    "pointOptions": [
      "三单（主谓一致）",
      "一般现在时",
      "一般过去时",
      "现在进行时"
    ],
    "pointHint": "every morning 说天天如此的习惯，主语 she 是三单——get 的三单形式怎么拼？",
    "icptWhy": "every morning 说的是每天的习惯，主语 she 是第三人称单数，空格在谓语位置。想想：这时谓语位置的词，尾巴该怎么变？",
    "answer": "gets",
    "wrong": {
      "get": {
        "type": "形式错",
        "rule": "主语 she 是三单，动词要加 -s"
      },
      "getting": {
        "type": "形式错",
        "rule": "这里缺谓语动词，不能用 -ing 形式"
      },
      "got": {
        "type": "形式错",
        "rule": "every morning 是习惯，不用过去式"
      }
    },
    "clues": [
      "she 三单 + every morning → gets",
      "get → gets"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          2
        ]
      }
    ],
    "parts": [
      {
        "t": "My sister is a nurse.",
        "c": "adv"
      },
      {
        "t": "She",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": "up early every morning.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 710,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/赠品/初中英语资料/中考英语试题分类汇编-单选.txt · 动词的时态（2010·广西省梧州市，34）；单选改编"
    },
    "givenPos": "动词"
  },
  {
    "id": "b7-s2",
    "pre": "Bob often ",
    "post": " his mother with the housework on Sundays.",
    "given": "help",
    "pos": "动词",
    "point": "三单（主谓一致）",
    "subPoints": [
      "一般现在时"
    ],
    "pointOptions": [
      "三单（主谓一致）",
      "一般现在时",
      "一般过去时",
      "现在进行时"
    ],
    "pointHint": "often / on Sundays 说的是惯常的事，Bob 是三单——help 的三单形式怎么拼？",
    "icptWhy": "often 说的是平日习惯，主语 Bob 是第三人称单数。想想：这时谓语位置的词，尾巴该怎么变？",
    "answer": "helps",
    "wrong": {
      "help": {
        "type": "形式错",
        "rule": "主语 Bob 是三单，动词要加 -s"
      },
      "helping": {
        "type": "形式错",
        "rule": "这里缺谓语动词，不能用 -ing 形式"
      },
      "helped": {
        "type": "形式错",
        "rule": "often 表习惯，不用过去式"
      }
    },
    "clues": [
      "Bob 三单 → helps",
      "help → helps"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          2
        ]
      }
    ],
    "parts": [
      {
        "t": "Bob",
        "c": "subj",
        "label": "主语"
      },
      {
        "t": "often",
        "c": "adv",
        "label": "频度状语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": "his mother with the housework on Sundays.",
        "c": "obj"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 710,
    "source": {
      "kind": "专项",
      "ref": "raw/天津中考真题/赠品/初中英语资料/初中英语8种时态分类练习及答案.doc · 一般现在时与现在进行时专练 第 27 题；单选改编"
    },
    "givenPos": "动词"
  },
  {
    "id": "b7-s3",
    "pre": "Old Tom usually gets up at six and ",
    "post": " sports in the garden.",
    "given": "do",
    "pos": "动词",
    "point": "三单（主谓一致）",
    "subPoints": [
      "一般现在时"
    ],
    "pointOptions": [
      "三单（主谓一致）",
      "一般现在时",
      "一般过去时",
      "现在进行时"
    ],
    "pointHint": "and 连接第二个谓语，主语仍是三单的 Old Tom：do 加 -es。",
    "icptWhy": "and 后面缺的谓语和 gets up 共享同一个主语 Old Tom，说的是每天的习惯。想想：do 的三单形式怎么拼？",
    "answer": "does",
    "wrong": {
      "do": {
        "type": "形式错",
        "rule": "主语 Old Tom 是三单，动词要加 -es"
      },
      "dos": {
        "type": "拼写错",
        "rule": "do 以 o 结尾，加 -es：does"
      },
      "doing": {
        "type": "形式错",
        "rule": "and 连接的是并列谓语，不能用 -ing 形式"
      }
    },
    "clues": [
      "主语 Old Tom 三单 → does",
      "do → does"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          2
        ]
      }
    ],
    "parts": [
      {
        "t": "Old Tom",
        "c": "subj",
        "label": "主语"
      },
      {
        "t": "usually gets up at six and",
        "c": "pred",
        "label": "第一个谓语"
      },
      {
        "blank": true,
        "label": "第二个谓语位置"
      },
      {
        "t": "sports in the garden.",
        "c": "obj"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 710,
    "source": {
      "kind": "专项",
      "ref": "raw/天津中考真题/赠品/初中英语资料/初中英语8种时态分类练习及答案.doc · 一般现在时与现在进行时专练 第 5 题；单选改编（原题双空 gets/does，取第二空）"
    },
    "givenPos": "动词"
  },
  {
    "id": "b7-s4",
    "pre": "—How many lessons do you usually have a day?—Six lessons a day. And each of them ",
    "post": " 45 minutes.",
    "given": "last",
    "pos": "动词",
    "point": "三单（主谓一致）",
    "subPoints": [
      "一般现在时"
    ],
    "pointOptions": [
      "三单（主谓一致）",
      "一般现在时",
      "一般过去时",
      "现在进行时"
    ],
    "pointHint": "each of them 作主语时谓语用三单——each 是关键词。",
    "icptWhy": "and 后面的主语是 each of them，不是 six lessons。想想：each 开头的主语，谓语跟谁保持一致？",
    "answer": "lasts",
    "wrong": {
      "last": {
        "type": "形式错",
        "rule": "each of them 作主语，谓语用三单 lasts"
      },
      "lasting": {
        "type": "形式错",
        "rule": "这里缺谓语动词，不能用 -ing 形式"
      },
      "lasted": {
        "type": "形式错",
        "rule": "说的是每天课程的常态，不用过去式"
      }
    },
    "clues": [
      "each of them → 谓语用三单",
      "last → lasts"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          2
        ]
      }
    ],
    "parts": [
      {
        "t": "—How many lessons do you usually have a day?—Six lessons a day. And",
        "c": "adv"
      },
      {
        "t": "each of them",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": "45 minutes.",
        "c": "obj"
      }
    ],
    "hard": true,
    "diagram": {
      "subj": "each of them",
      "blank": "lasts",
      "blankLabel": "谓语位置（each of + 复数名词 → 三单）",
      "why": "主语中心词是 each——each of them 作主语时谓语用三单形式：lasts。"
    },
    "difficulty": "中考",
    "variantGroup": 710,
    "source": {
      "kind": "专项",
      "ref": "raw/天津中考真题/赠品/初中英语资料/初中英语主谓一致.doc · 主谓一致专项练习题 第 3 题；单选改编（原题 haver/then 为提取笔误，正文按修正后引句）"
    },
    "givenPos": "动词"
  },
  {
    "id": "b7-s5",
    "pre": "—Do you know if Cindy will drive to Italy this weekend?—Cindy? Never! She ",
    "post": " driving.",
    "given": "hate",
    "pos": "动词",
    "point": "三单（主谓一致）",
    "subPoints": [
      "一般现在时"
    ],
    "pointOptions": [
      "三单（主谓一致）",
      "一般现在时",
      "一般过去时",
      "现在进行时"
    ],
    "pointHint": "Never! 说明她一直讨厌开车——主语 she 是三单，hate 的三单形式怎么拼（词尾 e 呢）？",
    "icptWhy": "Cindy 的态度是一贯的（Never!），主语 she 是第三人称单数。想想：一般现在时里三单主语的动词怎么变？",
    "answer": "hates",
    "wrong": {
      "hate": {
        "type": "形式错",
        "rule": "主语 she 是三单，动词要加 -s"
      },
      "hating": {
        "type": "形式错",
        "rule": "这里缺谓语动词，不能用 -ing 形式"
      },
      "hated": {
        "type": "形式错",
        "rule": "Never! 说的是一贯的态度，不用过去式"
      }
    },
    "clues": [
      "she 三单 → hates",
      "hate → hates"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          2
        ]
      }
    ],
    "parts": [
      {
        "t": "—Do you know if Cindy will drive to Italy this weekend?—Cindy? Never!",
        "c": "adv"
      },
      {
        "t": "She",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": "driving.",
        "c": "obj"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 710,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/赠品/初中英语资料/中考英语试题分类汇编-单选.txt · 动词的时态（2010·江苏省苏州市，4）；单选改编"
    },
    "givenPos": "动词"
  },
  {
    "id": "b7-t1",
    "pre": "The Blacks often ",
    "post": " to the cinema on Saturday evenings.",
    "given": "go",
    "pos": "动词",
    "point": "一般现在时",
    "pointOptions": [
      "一般现在时",
      "三单（主谓一致）",
      "现在进行时",
      "一般过去时"
    ],
    "pointHint": "often / on Saturdays 说的是惯常的事；The Blacks（布莱克一家）是复数，动词用原形。",
    "icptWhy": "often 说的是平日习惯，主语 The Blacks 指一家人（复数），空格在谓语位置。想想：主语是复数时，谓语位置的词要变形吗？",
    "answer": "go",
    "wrong": {
      "goes": {
        "type": "形式错",
        "rule": "The Blacks 是复数（一家人），动词不加 s"
      },
      "went": {
        "type": "形式错",
        "rule": "often 表习惯，不用过去式"
      },
      "going": {
        "type": "形式错",
        "rule": "这里缺谓语动词，不能用 -ing 形式"
      }
    },
    "clues": [
      "often → 一般现在时",
      "The Blacks 复数 → go 原形"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "The Blacks",
        "c": "subj",
        "label": "主语"
      },
      {
        "t": "often",
        "c": "adv",
        "label": "频度状语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": "to the cinema on Saturday evenings.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 711,
    "source": {
      "kind": "专项",
      "ref": "raw/天津中考真题/赠品/初中英语资料/初中英语8种时态分类练习及答案.doc · 一般现在时与现在进行时专练 第 2 题；单选改编"
    },
    "givenPos": "动词"
  },
  {
    "id": "b7-t2",
    "pre": "The waiters ",
    "post": " to work at five every morning.",
    "given": "start",
    "pos": "动词",
    "point": "一般现在时",
    "pointOptions": [
      "一般现在时",
      "三单（主谓一致）",
      "现在进行时",
      "一般过去时"
    ],
    "pointHint": "every morning 说天天如此；waiters 是复数，动词用原形。",
    "icptWhy": "every morning 说的是每天固定的时间，主语 the waiters 是复数。想想：主语是复数时，谓语位置的词要变形吗？",
    "answer": "start",
    "wrong": {
      "starts": {
        "type": "形式错",
        "rule": "主语 the waiters 是复数，动词不加 s"
      },
      "started": {
        "type": "形式错",
        "rule": "every morning 是习惯，不用过去式"
      },
      "starting": {
        "type": "形式错",
        "rule": "这里缺谓语动词，不能用 -ing 形式"
      }
    },
    "clues": [
      "every morning → 一般现在时",
      "waiters 复数 → start 原形"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "The waiters",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": "to work at five every morning.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 711,
    "source": {
      "kind": "专项",
      "ref": "raw/天津中考真题/赠品/初中英语资料/初中英语8种时态分类练习及答案.doc · 一般现在时与现在进行时专练 第 7 题；单选改编"
    },
    "givenPos": "动词"
  },
  {
    "id": "b7-t3",
    "pre": "My mother told us that Taiwan ",
    "post": " part of China.",
    "given": "be",
    "pos": "动词",
    "point": "一般现在时",
    "pointOptions": [
      "一般现在时",
      "三单（主谓一致）",
      "现在进行时",
      "一般过去时"
    ],
    "pointHint": "宾语从句说的是永远成立的事实——尽管主句是过去时，从句仍用一般现在时；be 该用哪个形式？",
    "icptWhy": "主句 told us 是过去，但从句说的是眼下仍然成立的事实。想想：这种从句的时态要不要跟着主句变？",
    "answer": "is",
    "wrong": {
      "was": {
        "type": "形式错",
        "rule": "客观事实不随主句变成过去时"
      },
      "are": {
        "type": "形式错",
        "rule": "主语 Taiwan 是单数"
      },
      "were": {
        "type": "形式错",
        "rule": "说的是现在仍然成立的事实，不用过去式"
      }
    },
    "clues": [
      "客观事实 → 一般现在时",
      "Taiwan 单数 → is"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          3,
          2
        ]
      }
    ],
    "parts": [
      {
        "t": "My mother told us that",
        "c": "pred",
        "label": "主句"
      },
      {
        "t": "Taiwan",
        "c": "subj",
        "label": "从句主语"
      },
      {
        "blank": true,
        "label": "从句谓语位置"
      },
      {
        "t": "part of China.",
        "c": "obj",
        "label": "表语"
      }
    ],
    "hard": true,
    "diagram": {
      "subj": "Taiwan",
      "blank": "is",
      "blankLabel": "宾语从句谓语位置（客观事实用一般现在时）",
      "why": "从句说的是不变的事实，时态不受主句过去时的牵制，仍用一般现在时；Taiwan 单数 → is。"
    },
    "difficulty": "中考",
    "variantGroup": 711,
    "source": {
      "kind": "专项",
      "ref": "raw/天津中考真题/赠品/初中英语资料/初中英语8种时态分类练习及答案.doc · 一般现在时与现在进行时专练 第 33 题；单选改编"
    },
    "givenPos": "动词"
  },
  {
    "id": "b7-plu1",
    "pre": "Beijing is one of the biggest ",
    "post": " in the world.",
    "given": "city",
    "pos": "名词",
    "point": "单复数（规则）",
    "pointOptions": [
      "单复数（规则）",
      "单复数（不规则）",
      "所有格 · 's/of",
      "派生（名词↔动词↔形容词）"
    ],
    "pointHint": "one of 后面接复数名词；city 辅音字母 + y 结尾，变 y 为 i 加 -es。",
    "icptWhy": "one of 把北京放进\"最大城市\"这一群里——空格是 of 前面的中心词。想想：one of 后面的名词是单数还是复数？city 的复数怎么拼？",
    "answer": "cities",
    "wrong": {
      "citys": {
        "type": "拼写错",
        "rule": "city 辅音字母 + y 结尾，变 y 为 i：cities"
      },
      "city": {
        "type": "形式错",
        "rule": "one of 后面接复数名词"
      },
      "cityes": {
        "type": "拼写错",
        "rule": "city 变 y 为 i 加 -es：cities"
      }
    },
    "clues": [
      "one of → 复数名词",
      "city → cities（变 y 为 i 加 -es）"
    ],
    "cheatRefs": [
      {
        "g": "名词",
        "rows": [
          2
        ]
      }
    ],
    "parts": [
      {
        "t": "Beijing is one of the biggest",
        "c": "pred"
      },
      {
        "blank": true,
        "label": "of 前的中心词"
      },
      {
        "t": "in the world.",
        "c": "adv",
        "label": "比较范围"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 712,
    "source": {
      "kind": "专项",
      "ref": "raw/天津中考真题/赠品/初中英语资料/初中英语语法名词篇(附习题和答案).doc · 名词专项练习十九 第 16 题；单选改编"
    },
    "givenPos": "名词"
  },
  {
    "id": "b7-plu2",
    "pre": "I need two pencil ",
    "post": ".",
    "given": "box",
    "pos": "名词",
    "point": "单复数（规则）",
    "pointOptions": [
      "单复数（规则）",
      "单复数（不规则）",
      "所有格 · 's/of",
      "派生（名词↔动词↔形容词）"
    ],
    "pointHint": "two 后面接复数；box 以 x 结尾，加 -es。",
    "icptWhy": "two 修饰的是可数名词，空格是 need 的宾语中心词。想想：数词大于 1 时名词该是什么形式？box 的复数怎么拼？",
    "answer": "boxes",
    "wrong": {
      "box": {
        "type": "形式错",
        "rule": "two 后面接复数名词"
      },
      "boxs": {
        "type": "拼写错",
        "rule": "box 以 x 结尾，加 -es：boxes"
      },
      "boxies": {
        "type": "拼写错",
        "rule": "box 直接加 -es，不变 y：boxes"
      }
    },
    "clues": [
      "two → 复数名词",
      "box → boxes（加 -es）"
    ],
    "cheatRefs": [
      {
        "g": "名词",
        "rows": [
          4
        ]
      }
    ],
    "parts": [
      {
        "t": "I need two pencil",
        "c": "pred"
      },
      {
        "blank": true,
        "label": "宾语中心词"
      },
      {
        "t": ".",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 712,
    "source": {
      "kind": "专项",
      "ref": "raw/天津中考真题/赠品/初中英语资料/初中英语语法名词篇(附习题和答案).doc · 名词专项练习十八 第 3 题；单选改编（脱多余 to）"
    },
    "givenPos": "名词"
  },
  {
    "id": "b7-plu3",
    "pre": "—Can I help you?—I'd like two ",
    "post": " of shoes.",
    "given": "pair",
    "pos": "名词",
    "point": "单复数（规则）",
    "pointOptions": [
      "单复数（规则）",
      "单复数（不规则）",
      "所有格 · 's/of",
      "派生（名词↔动词↔形容词）"
    ],
    "pointHint": "two 后面的名词要用复数——pair 变复数怎么拼？",
    "icptWhy": "two 说的是\"两双\"，空格是被 two 修饰的量词。想想：数词大于 1 时量词该是什么形式？",
    "answer": "pairs",
    "wrong": {
      "pair": {
        "type": "形式错",
        "rule": "two 后面接复数：pairs"
      },
      "shoes": {
        "type": "形式错",
        "rule": "shoes 是别的词——所给词是 pair，它才是要变形的词"
      },
      "pair's": {
        "type": "拼写错",
        "rule": "表示\"两双\"用复数 pairs，不是所有格"
      }
    },
    "clues": [
      "two → 复数",
      "pair → pairs"
    ],
    "cheatRefs": [
      {
        "g": "名词",
        "rows": [
          4
        ]
      }
    ],
    "parts": [
      {
        "t": "—Can I help you?—I'd like two",
        "c": "pred"
      },
      {
        "blank": true,
        "label": "量词位置"
      },
      {
        "t": "of shoes.",
        "c": "obj"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 712,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/赠品/初中英语资料/中考英语试题分类汇编-单选.txt · 名词（2010·山东省滨州市，29）；单选改编（脱 twin daughters 简化）"
    },
    "givenPos": "名词"
  },
  {
    "id": "b7-irp1",
    "pre": "Mr. White has three ",
    "post": ".",
    "given": "child",
    "pos": "名词",
    "point": "单复数（不规则）",
    "pointOptions": [
      "单复数（不规则）",
      "单复数（规则）",
      "所有格 · 's/of",
      "派生（名词↔动词↔形容词）"
    ],
    "pointHint": "child 的复数不走\"加 s\"那条路——是不规则变化，怎么拼？",
    "icptWhy": "three 修饰可数名词，空格是 has 的宾语中心词。想想：three 后面该是什么形式？child 的复数怎么拼？",
    "answer": "children",
    "wrong": {
      "childs": {
        "type": "拼写错",
        "rule": "child 的复数不规则：children"
      },
      "childrens": {
        "type": "拼写错",
        "rule": "children 本身已是复数，不再加 s"
      },
      "child": {
        "type": "形式错",
        "rule": "three 后面接复数名词"
      }
    },
    "clues": [
      "three → 复数名词",
      "child → children（不规则复数）"
    ],
    "cheatRefs": [
      {
        "g": "名词",
        "rows": [
          7
        ]
      }
    ],
    "parts": [
      {
        "t": "Mr. White has three",
        "c": "pred"
      },
      {
        "blank": true,
        "label": "宾语中心词"
      },
      {
        "t": ".",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 713,
    "source": {
      "kind": "专项",
      "ref": "raw/天津中考真题/赠品/初中英语资料/初中英语语法名词篇(附习题和答案).doc · 名词专项练习十九 第 15 题；单选改编"
    },
    "givenPos": "名词"
  },
  {
    "id": "b7-irp2",
    "pre": "Many ",
    "post": " are singing over there.",
    "given": "woman",
    "pos": "名词",
    "point": "单复数（不规则）",
    "pointOptions": [
      "单复数（不规则）",
      "单复数（规则）",
      "所有格 · 's/of",
      "派生（名词↔动词↔形容词）"
    ],
    "pointHint": "many 后面接复数；woman 的复数是不规则变化——怎么拼？",
    "icptWhy": "many 修饰可数名词复数，空格是 are singing 的主语中心词。想想：woman 的复数怎么拼？",
    "answer": "women",
    "wrong": {
      "womans": {
        "type": "拼写错",
        "rule": "woman 的复数不规则：women"
      },
      "womens": {
        "type": "拼写错",
        "rule": "women 本身已是复数，不再加 s"
      },
      "woman": {
        "type": "形式错",
        "rule": "many 后面接复数名词"
      }
    },
    "clues": [
      "many → 复数名词",
      "woman → women（不规则复数）"
    ],
    "cheatRefs": [
      {
        "g": "名词",
        "rows": [
          7
        ]
      }
    ],
    "parts": [
      {
        "t": "Many",
        "c": "attrib",
        "label": "定语"
      },
      {
        "blank": true,
        "label": "主语中心词"
      },
      {
        "t": "are singing over there.",
        "c": "pred"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 713,
    "source": {
      "kind": "专项",
      "ref": "raw/天津中考真题/赠品/初中英语资料/初中英语语法名词篇(附习题和答案).doc · 名词专项练习十九 第 13 题；单选改编"
    },
    "givenPos": "名词"
  },
  {
    "id": "b7-irp3",
    "pre": "We should brush our ",
    "post": " every morning and evening.",
    "given": "tooth",
    "pos": "名词",
    "point": "单复数（不规则）",
    "pointOptions": [
      "单复数（不规则）",
      "单复数（规则）",
      "所有格 · 's/of",
      "派生（名词↔动词↔形容词）"
    ],
    "pointHint": "tooth 的复数是不规则变化——怎么拼？",
    "icptWhy": "刷牙刷的是满口牙，空格是 brush 的宾语中心词。想想：tooth 的复数怎么拼？",
    "answer": "teeth",
    "wrong": {
      "tooths": {
        "type": "拼写错",
        "rule": "tooth 的复数不规则：teeth"
      },
      "teeths": {
        "type": "拼写错",
        "rule": "teeth 本身已是复数，不再加 s"
      },
      "tooth": {
        "type": "形式错",
        "rule": "满口牙是复数，用 teeth"
      }
    },
    "clues": [
      "满口牙 → 复数",
      "tooth → teeth（不规则复数）"
    ],
    "cheatRefs": [
      {
        "g": "名词",
        "rows": [
          7
        ]
      }
    ],
    "parts": [
      {
        "t": "We should brush our",
        "c": "pred"
      },
      {
        "blank": true,
        "label": "宾语中心词"
      },
      {
        "t": "every morning and evening.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 713,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "名词"
  },
  {
    "id": "b7-pos1",
    "pre": "In a few ",
    "post": " time, those mountains will be covered with trees.",
    "given": "year",
    "pos": "名词",
    "point": "所有格 · 's/of",
    "pointOptions": [
      "所有格 · 's/of",
      "单复数（规则）",
      "形容词性物主",
      "单复数（不规则）"
    ],
    "pointHint": "a few 后接复数 years，再表\"……的\"：复数所有格只加撇。",
    "icptWhy": "空格紧贴在名词 time 前面，和 a few 一起说明\"多久的时间\"，充当定语。想想：以 -s 结尾的复数名词，所有格怎么拼？",
    "answer": "years'",
    "wrong": {
      "years": {
        "type": "形式错",
        "rule": "\"多久的时间\"要用所有格 years'：a few years' time"
      },
      "year's": {
        "type": "形式错",
        "rule": "a few 后接复数，复数所有格只加撇：years'"
      },
      "years's": {
        "type": "拼写错",
        "rule": "复数所有格只在 -s 后加撇，不再加 s"
      }
    },
    "clues": [
      "a few → years 复数",
      "复数所有格 → years'"
    ],
    "cheatRefs": [
      {
        "g": "名词",
        "rows": [
          8
        ]
      }
    ],
    "parts": [
      {
        "t": "In a few",
        "c": "attrib"
      },
      {
        "blank": true,
        "label": "所有格位置"
      },
      {
        "t": "time, those mountains will be covered with trees.",
        "c": "obj"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 714,
    "source": {
      "kind": "专项",
      "ref": "raw/天津中考真题/赠品/初中英语资料/初中英语语法名词篇(附习题和答案).doc · 名词专项练习十三 第 1 题；单选改编"
    },
    "givenPos": "名词"
  },
  {
    "id": "b7-pos2",
    "pre": "September 10th is ",
    "post": " Day in China.",
    "given": "teacher",
    "pos": "名词",
    "point": "所有格 · 's/of",
    "pointOptions": [
      "所有格 · 's/of",
      "单复数（规则）",
      "形容词性物主",
      "单复数（不规则）"
    ],
    "pointHint": "教师的节日属于全体教师——复数 teachers 加撇。",
    "icptWhy": "空格紧贴在名词 Day 前面，说明\"谁的节日\"，充当定语。想想：复数名词的所有格怎么拼？",
    "answer": "teachers'",
    "wrong": {
      "teacher's": {
        "type": "形式错",
        "rule": "节日属于全体教师，用复数所有格 teachers'"
      },
      "teachers": {
        "type": "形式错",
        "rule": "复数所有格要加撇：teachers'"
      },
      "teachers's": {
        "type": "拼写错",
        "rule": "复数所有格只在 -s 后加撇，不再加 s"
      }
    },
    "clues": [
      "全体教师的节日 → teachers'",
      "teacher → teachers（加 -s 再加撇）"
    ],
    "cheatRefs": [
      {
        "g": "名词",
        "rows": [
          8
        ]
      }
    ],
    "parts": [
      {
        "t": "September 10th is",
        "c": "pred"
      },
      {
        "blank": true,
        "label": "所有格位置"
      },
      {
        "t": "Day in China.",
        "c": "obj"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 714,
    "source": {
      "kind": "专项",
      "ref": "raw/天津中考真题/赠品/初中英语资料/初中英语语法名词篇(附习题和答案).doc · 名词专项练习十一 第 1 题；单选改编"
    },
    "givenPos": "名词"
  },
  {
    "id": "b7-pos3",
    "pre": "—Whose pen is this?—It's ",
    "post": ".",
    "given": "Tom",
    "pos": "名词",
    "point": "所有格 · 's/of",
    "pointOptions": [
      "所有格 · 's/of",
      "单复数（规则）",
      "形容词性物主",
      "单复数（不规则）"
    ],
    "pointHint": "\"谁的钢笔\"——Tom 后面加 's 表所属。",
    "icptWhy": "It's 后面缺的是\"谁的\"，说明钢笔的归属。想想：名词所有格怎么拼？",
    "answer": "tom's",
    "wrong": {
      "tom": {
        "type": "形式错",
        "rule": "表\"汤姆的\"要用所有格 Tom's"
      },
      "toms": {
        "type": "拼写错",
        "rule": "名词所有格要加 's：Tom's"
      },
      "him": {
        "type": "形式错",
        "rule": "him 是代词宾格，这里要用 Tom 的所有格 Tom's"
      }
    },
    "clues": [
      "\"谁的\" → 名词所有格",
      "Tom → Tom's"
    ],
    "cheatRefs": [
      {
        "g": "名词",
        "rows": [
          8
        ]
      }
    ],
    "parts": [
      {
        "t": "—Whose pen is this?—It's",
        "c": "pred"
      },
      {
        "blank": true,
        "label": "表语位置"
      },
      {
        "t": ".",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 714,
    "source": {
      "kind": "专项",
      "ref": "raw/天津中考真题/赠品/初中英语资料/初中英语语法名词篇(附习题和答案).doc · 讲解·名词所有格例句（Whose pen is this? It's Tom's.）"
    },
    "givenPos": "名词"
  },
  {
    "id": "b7-pos4",
    "pre": "Mr. Green is a friend of my ",
    "post": ".",
    "given": "father",
    "pos": "名词",
    "point": "所有格 · 's/of",
    "pointOptions": [
      "所有格 · 's/of",
      "单复数（规则）",
      "形容词性物主",
      "单复数（不规则）"
    ],
    "pointHint": "\"我父亲的一位朋友\"——of 后面用双重所有格：father 该怎么变？",
    "icptWhy": "of 后面的空格说明朋友属于谁——\"我父亲的一位朋友\"（父亲的朋友不止一位）。想想：of + 名词所有格怎么拼？",
    "answer": "father's",
    "wrong": {
      "father": {
        "type": "形式错",
        "rule": "of 后面要用所有格 father's：我父亲的朋友之一"
      },
      "fathers": {
        "type": "拼写错",
        "rule": "名词所有格要加 's：father's"
      },
      "mine": {
        "type": "形式错",
        "rule": "mine 指\"我的朋友\"，不是\"我父亲的\""
      }
    },
    "clues": [
      "\"父亲的其中一位朋友\" → of + father's",
      "father → father's"
    ],
    "cheatRefs": [
      {
        "g": "名词",
        "rows": [
          8
        ]
      }
    ],
    "parts": [
      {
        "t": "Mr. Green is a friend of my",
        "c": "pred"
      },
      {
        "blank": true,
        "label": "双重所有格位置"
      },
      {
        "t": ".",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 714,
    "source": {
      "kind": "专项",
      "ref": "raw/天津中考真题/赠品/初中英语资料/初中英语语法名词篇(附习题和答案).doc · 讲解·双重所有格例句（a friend of my father's）；改写扩句"
    },
    "givenPos": "名词"
  },
  {
    "id": "b7-der1",
    "pre": "Mr. Green is a ",
    "post": " driver. He never drives too fast.",
    "given": "care",
    "pos": "形容词",
    "point": "派生（名词↔动词↔形容词）",
    "pointOptions": [
      "派生（名词↔动词↔形容词）",
      "系动词后接形容词",
      "形容词变副词",
      "单复数（规则）"
    ],
    "pointHint": "名词前作定语要用形容词——care 加什么后缀变成形容词？",
    "icptWhy": "空格在名词 driver 前面作定语，说的是格林先生这个人的特点。想想：care 是名词，变成\"小心的\"该加什么后缀？",
    "answer": "careful",
    "wrong": {
      "care": {
        "type": "形式错",
        "rule": "定语位置用 careful，不用名词原形"
      },
      "carefulness": {
        "type": "形式错",
        "rule": "-ness 构成名词，定语位置不用名词"
      },
      "carefull": {
        "type": "拼写错",
        "rule": "care + ful = careful，只有一个 l"
      }
    },
    "clues": [
      "名词前作定语 → 形容词",
      "care → careful（加 -ful）"
    ],
    "cheatRefs": [
      {
        "g": "词性转换",
        "rows": [
          0
        ]
      }
    ],
    "parts": [
      {
        "t": "Mr. Green is a",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "定语位置"
      },
      {
        "t": "driver. He never drives too fast.",
        "c": "pred"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 715,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "名词"
  },
  {
    "id": "b7-der2",
    "pre": "The ",
    "post": " of the computer has changed our life.",
    "given": "invent",
    "pos": "名词",
    "point": "派生（名词↔动词↔形容词）",
    "pointOptions": [
      "派生（名词↔动词↔形容词）",
      "系动词后接形容词",
      "形容词变副词",
      "单复数（规则）"
    ],
    "pointHint": "定冠词 the 后面接名词——invent 加 -ion 变名词。",
    "icptWhy": "空格在 the 后面、has changed 前面，是这句话的主语中心词。想想：能作主语的，是什么词性的词？invent 变名词加什么？",
    "answer": "invention",
    "wrong": {
      "invent": {
        "type": "形式错",
        "rule": "the 后面接名词：invent → invention"
      },
      "inventment": {
        "type": "形式错",
        "rule": "invent 变名词用 -ion：invention"
      },
      "inventing": {
        "type": "形式错",
        "rule": "这里说的是\"发明\"这件事，用 invention"
      }
    },
    "clues": [
      "the 后面作主语 → 名词",
      "invent → invention（去 e 加 -ion）"
    ],
    "cheatRefs": [
      {
        "g": "词性转换",
        "rows": [
          1
        ]
      }
    ],
    "parts": [
      {
        "t": "The",
        "c": "attrib"
      },
      {
        "blank": true,
        "label": "主语中心词"
      },
      {
        "t": "of the computer has changed our life.",
        "c": "pred"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 715,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b7-cmp1",
    "pre": "Physics is ",
    "post": " than maths.",
    "given": "difficult",
    "pos": "形容词",
    "point": "比较级",
    "pointOptions": [
      "比较级",
      "最高级",
      "系动词后接形容词",
      "形容词变副词"
    ],
    "pointHint": "than 前后两门学科在比——多音节的 difficult 加 more。",
    "icptWhy": "than 把 physics 和 maths 放在两边比，空格站在表语位置、被 than 引出。想想：两者相比，多音节形容词怎么变？",
    "answer": "more difficult",
    "wrong": {
      "difficult": {
        "type": "形式错",
        "rule": "than 表比较，要用比较级 more difficult"
      },
      "difficulter": {
        "type": "拼写错",
        "rule": "difficult 是多音节词，比较级用 more difficult"
      },
      "most difficult": {
        "type": "形式错",
        "rule": "最高级是三者以上比较，这里是两相比较"
      }
    },
    "clues": [
      "than → 比较级",
      "difficult → more difficult"
    ],
    "cheatRefs": [
      {
        "g": "形容词",
        "rows": [
          2
        ]
      }
    ],
    "parts": [
      {
        "t": "Physics",
        "c": "subj",
        "label": "主语"
      },
      {
        "t": "is",
        "c": "pred"
      },
      {
        "blank": true,
        "label": "表语位置"
      },
      {
        "t": "than maths.",
        "c": "adv",
        "label": "比较对象"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 716,
    "source": {
      "kind": "专项",
      "ref": "raw/天津中考真题/赠品/初中英语资料/初中英语语法名词篇(附习题和答案).doc · 名词专项练习十八 第 17 题；单选改编"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b7-cmp2",
    "pre": "The new clothes are ",
    "post": " than the old ones.",
    "given": "good",
    "pos": "形容词",
    "point": "比较级",
    "pointOptions": [
      "比较级",
      "最高级",
      "系动词后接形容词",
      "形容词变副词"
    ],
    "pointHint": "than 前后两件衣服在比——good 的比较级是不规则变化，不加 more，怎么拼？",
    "icptWhy": "than 把 new clothes 和 old ones 放在两边比，空格站在表语位置。想想：good 的比较级怎么拼？",
    "answer": "better",
    "wrong": {
      "good": {
        "type": "形式错",
        "rule": "than 表比较，用比较级 better"
      },
      "gooder": {
        "type": "拼写错",
        "rule": "good 的比较级不规则：better"
      },
      "best": {
        "type": "形式错",
        "rule": "最高级是三者以上比较，这里是两相比较"
      }
    },
    "clues": [
      "than → 比较级",
      "good → better（不规则）"
    ],
    "cheatRefs": [
      {
        "g": "形容词",
        "rows": [
          2
        ]
      }
    ],
    "parts": [
      {
        "t": "The new clothes",
        "c": "subj",
        "label": "主语"
      },
      {
        "t": "are",
        "c": "pred"
      },
      {
        "blank": true,
        "label": "表语位置"
      },
      {
        "t": "than the old ones.",
        "c": "adv",
        "label": "比较对象"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 716,
    "source": {
      "kind": "专项",
      "ref": "raw/天津中考真题/赠品/初中英语资料/初中英语现在完成时.doc · 阅读理解（I）；改写句（Peter's cousin says the modern clothes are better）"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b7-sup1",
    "pre": "This book is the lightest and ",
    "post": " of all the books.",
    "given": "thin",
    "pos": "形容词",
    "point": "最高级",
    "pointOptions": [
      "最高级",
      "比较级",
      "系动词后接形容词",
      "形容词变副词"
    ],
    "pointHint": "the + of all the books（范围）——所有书里比出最薄的：thin 双写 n 加 -est。",
    "icptWhy": "the lightest and ___ 是并列的两个最高级，共享 the lightest 里的那个 the；of all the books 圈出比较范围——所有书里比。想想：三者以上相比，表示\"最……\"的，是什么词性的词？thin 的最高级怎么拼？",
    "answer": "thinnest",
    "wrong": {
      "thin": {
        "type": "形式错",
        "rule": "the + of all the books 是比较范围，用最高级"
      },
      "thinner": {
        "type": "形式错",
        "rule": "of all the books 是三者以上范围，用最高级不用比较级"
      },
      "thinest": {
        "type": "拼写错",
        "rule": "thin 重读闭音节，双写 n 加 -est：thinnest"
      }
    },
    "clues": [
      "the + of all the books 范围 → 最高级",
      "thin → thinnest（双写 n）"
    ],
    "cheatRefs": [
      {
        "g": "形容词",
        "rows": [
          4
        ]
      }
    ],
    "parts": [
      {
        "t": "This book",
        "c": "subj",
        "label": "主语"
      },
      {
        "t": "is the lightest and",
        "c": "pred"
      },
      {
        "blank": true,
        "label": "表语位置"
      },
      {
        "t": "of all the books.",
        "c": "adv",
        "label": "比较范围"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 717,
    "source": {
      "kind": "专项",
      "ref": "raw/天津中考真题/赠品/初中英语资料/初中英语现在完成时.doc · 词汇运用（III）第 5 题；原题即本题型"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b7-sup2",
    "pre": "This is the ",
    "post": " film I have ever seen.",
    "given": "good",
    "pos": "形容词",
    "point": "最高级",
    "pointOptions": [
      "最高级",
      "比较级",
      "系动词后接形容词",
      "形容词变副词"
    ],
    "pointHint": "I have ever seen 把范围圈到\"看过的所有电影\"——good 的最高级是不规则变化，怎么拼？",
    "icptWhy": "the 已站在空格前，后面 ever seen 圈出\"看过的所有电影\"这一范围。想想：三者以上相比，good 该变什么形？",
    "answer": "best",
    "wrong": {
      "good": {
        "type": "形式错",
        "rule": "the + ever seen 是比较范围，用最高级 best"
      },
      "better": {
        "type": "形式错",
        "rule": "范围是看过的所有电影，用最高级不用比较级"
      },
      "goodest": {
        "type": "拼写错",
        "rule": "good 的最高级不规则：best"
      }
    },
    "clues": [
      "the + ever seen 范围 → 最高级",
      "good → best（不规则）"
    ],
    "cheatRefs": [
      {
        "g": "形容词",
        "rows": [
          4
        ]
      }
    ],
    "parts": [
      {
        "t": "This is the",
        "c": "pred"
      },
      {
        "blank": true,
        "label": "定语位置"
      },
      {
        "t": "film I have ever seen.",
        "c": "obj"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 717,
    "source": {
      "kind": "专项",
      "ref": "raw/天津中考真题/赠品/初中英语资料/初中英语现在完成时.doc · 讲解·标志词例句（This is the best film I have ever seen.）；脱词改空"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b7-fua1",
    "pre": "The boy is too young. Please look after him ",
    "post": ".",
    "given": "careful",
    "pos": "副词",
    "point": "形容词变副词",
    "subPoints": [
      "修饰实义动词"
    ],
    "pointOptions": [
      "形容词变副词",
      "修饰实义动词",
      "系动词后接形容词",
      "副词比较级 / 最高级"
    ],
    "pointHint": "空格修饰 look after 这个动作——careful 要怎么变才能修饰动作？",
    "icptWhy": "空格说明 look after 这件事做得怎么样——修饰的是动作。想想：修饰实义动词，该站什么词性的词？",
    "answer": "carefully",
    "wrong": {
      "careful": {
        "type": "形式错",
        "rule": "修饰动词要用副词 carefully"
      },
      "carefull": {
        "type": "拼写错",
        "rule": "careful 直加 -ly：carefully，l 保留"
      },
      "carefulness": {
        "type": "形式错",
        "rule": "-ness 构成名词，不能修饰动词"
      }
    },
    "clues": [
      "修饰 look after → 副词",
      "careful → carefully（直加 -ly）"
    ],
    "cheatRefs": [
      {
        "g": "副词",
        "rows": [
          0
        ]
      }
    ],
    "parts": [
      {
        "t": "The boy is too young. Please look after him",
        "c": "pred"
      },
      {
        "blank": true,
        "label": "状语位置"
      },
      {
        "t": ".",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 718,
    "source": {
      "kind": "专项",
      "ref": "raw/天津中考真题/赠品/初中英语资料/初中英语8种时态分类练习及答案.doc · 一般现在时与现在进行时专练 第 24 题；单选改编（选项 A 短语 look after him carefully，挖出副词）"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b7-fua2",
    "pre": "Old people must be spoken to ",
    "post": ".",
    "given": "polite",
    "pos": "副词",
    "point": "形容词变副词",
    "subPoints": [
      "修饰实义动词"
    ],
    "pointOptions": [
      "形容词变副词",
      "修饰实义动词",
      "系动词后接形容词",
      "副词比较级 / 最高级"
    ],
    "pointHint": "空格修饰 spoken to 这个动作——polite 要怎么变才能修饰动作？",
    "icptWhy": "空格说明对待老人这件事做得怎么样——修饰的是动作。想想：修饰动作该站什么词性的词？polite 加 -ly 时尾巴怎么变？",
    "answer": "politely",
    "wrong": {
      "polite": {
        "type": "形式错",
        "rule": "修饰动作要用副词 politely"
      },
      "politly": {
        "type": "拼写错",
        "rule": "polite 直加 -ly：politely，e 保留"
      },
      "politeness": {
        "type": "形式错",
        "rule": "-ness 构成名词，不能修饰动词"
      }
    },
    "clues": [
      "修饰 spoken to → 副词",
      "polite → politely（直加 -ly）"
    ],
    "cheatRefs": [
      {
        "g": "副词",
        "rows": [
          0
        ]
      }
    ],
    "parts": [
      {
        "t": "Old people",
        "c": "subj",
        "label": "主语"
      },
      {
        "t": "must be spoken to",
        "c": "pred",
        "label": "被动谓语"
      },
      {
        "blank": true,
        "label": "状语位置"
      },
      {
        "t": ".",
        "c": "adv"
      }
    ],
    "hard": true,
    "diagram": {
      "subj": "old people",
      "blank": "politely",
      "blankLabel": "状语位置（被动句中的副词）",
      "why": "被动句 must be spoken to 说\"被怎样对待\"，politely 说明对待的方式，修饰动作；polite 直加 -ly：politely。"
    },
    "difficulty": "中考",
    "variantGroup": 718,
    "source": {
      "kind": "专项",
      "ref": "raw/天津中考真题/赠品/初中英语资料/初中被动语态练习题.doc · 大题九 第 3 题；单选改编（原挖 spoken to，改挖 politely、spoken to 留句面）"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b8-pp1",
    "pre": "Team sports are sometimes ",
    "post": " competitive sports.",
    "given": "call",
    "pos": "动词",
    "point": "过去分词（被动 / 完成）",
    "pointOptions": [
      "过去分词（被动 / 完成）",
      "一般现在时",
      "三单（主谓一致）",
      "现在进行时"
    ],
    "pointHint": "运动队是被人们叫做竞技体育的——\"被叫做\"是被动：call 在 be 后面要变成什么形式？",
    "icptWhy": "体育项目自己不会叫自己——它是被叫做 competitive sports 的对象，空格在谓语位置。想想：主语是动作的承受者时，谓语位置的词该站成什么形？",
    "answer": "called",
    "wrong": {
      "call": {
        "type": "形式错",
        "rule": "sports 与 call 是被动关系，用 are + 过去分词：are called"
      },
      "calling": {
        "type": "形式错",
        "rule": "这是被动关系，不是正在进行的动作"
      },
      "are call": {
        "type": "形式错",
        "rule": "被动 be 之后接过去分词 called，不是原形"
      }
    },
    "clues": [
      "team sports 与 call 是被动关系 → are + done",
      "call → called（直接加 -ed）"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          6
        ]
      }
    ],
    "parts": [
      {
        "t": "Team sports are sometimes",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": "competitive sports.",
        "c": "pred"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 801,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/天津中考历年真题/3.天津中考英语（2008-2025）/2008年天津市中考英语真题及答案.doc · 综合填空 第 84 空；语篇抽空改编（脱首字母提示，原句自足）"
    },
    "givenPos": "动词"
  },
  {
    "id": "b8-pp2",
    "pre": "After the food is ",
    "post": ", a robot waiter will bring it to your table.",
    "given": "prepare",
    "pos": "动词",
    "point": "过去分词（被动 / 完成）",
    "pointOptions": [
      "过去分词（被动 / 完成）",
      "一般现在时",
      "三单（主谓一致）",
      "现在进行时"
    ],
    "pointHint": "食物是被准备好的——被动语态：prepare 在 be 后面要变成什么形式？",
    "icptWhy": "食物自己不会准备自己——它是被做好端上桌的对象，空格站在 is 后面。想想：be 后面该接动词的什么形？",
    "answer": "prepared",
    "wrong": {
      "prepare": {
        "type": "形式错",
        "rule": "the food 与 prepare 是被动关系，is 之后接过去分词 prepared"
      },
      "preparing": {
        "type": "形式错",
        "rule": "这是被动关系，不是正在进行的动作"
      },
      "prepares": {
        "type": "形式错",
        "rule": "the food 是被准备的一方，这里不用三单"
      }
    },
    "clues": [
      "the food 与 prepare 是被动关系 → is prepared",
      "prepare → prepared（去 e 加 -ed）"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          6
        ]
      }
    ],
    "parts": [
      {
        "t": "After the food is",
        "c": "adv",
        "label": "时间状语从句"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": ", a robot waiter will bring it to your table.",
        "c": "pred",
        "label": "主句"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 801,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/天津中考历年真题/3.天津中考英语（2008-2025）/2016年天津市中考英语真题（空白卷）.doc · 综合填空 第 85 空；语篇抽空改编（脱首字母提示；glide out of the kitchen to serve you → bring it to your table 降超纲词）"
    },
    "givenPos": "动词"
  },
  {
    "id": "b8-pp3",
    "pre": "The robots were designed and ",
    "post": " by a robot company in Harbin.",
    "given": "make",
    "pos": "动词",
    "point": "过去分词（被动 / 完成）",
    "pointOptions": [
      "过去分词（被动 / 完成）",
      "一般现在时",
      "三单（主谓一致）",
      "现在进行时"
    ],
    "pointHint": "机器人是被设计和制造的——与 designed 并列，make 在 be 后面要变成什么形式？它的过去分词不规则，怎么拼？",
    "icptWhy": "机器人自己不会设计、制造自己——它们被人做出来，were 已经把被动骨架搭好，空格与 designed 并列。想想：be 后面该站 make 的哪一形？",
    "answer": "made",
    "wrong": {
      "make": {
        "type": "形式错",
        "rule": "robots 与 make 是被动关系，be 之后接过去分词 made"
      },
      "making": {
        "type": "形式错",
        "rule": "这是被动关系，不是正在进行的动作"
      },
      "maked": {
        "type": "拼写错",
        "rule": "make 的过去分词是不规则 made"
      }
    },
    "clues": [
      "robots 与 make 是被动关系 → were made（不规则分词）",
      "与 designed 并列，同走一套被动骨架"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          6
        ]
      }
    ],
    "parts": [
      {
        "t": "The robots were designed and",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "谓语位置（并列被动）"
      },
      {
        "t": "by a robot company in Harbin.",
        "c": "adv"
      }
    ],
    "hard": true,
    "difficulty": "中考",
    "variantGroup": 801,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/天津中考历年真题/3.天津中考英语（2008-2025）/2016年天津市中考英语真题（空白卷）.doc · 综合填空 第 87 空；语篇抽空改编（脱首字母提示；主语 they 补出 the robots）"
    },
    "diagram": {
      "subj": "the robots",
      "blank": "made",
      "blankLabel": "谓语位置（并列被动）",
      "why": "主语 robots 是被做出来的对象，were designed 已把被动骨架搭好——并列空格也用过去分词：make → made。"
    },
    "givenPos": "动词"
  },
  {
    "id": "b8-pp4",
    "pre": "Great changes have ",
    "post": " place in this area since 2010.",
    "given": "take",
    "pos": "动词",
    "point": "过去分词（被动 / 完成）",
    "pointOptions": [
      "过去分词（被动 / 完成）",
      "一般现在时",
      "三单（主谓一致）",
      "现在进行时"
    ],
    "pointHint": "have + 过去分词构成完成时——take 的过去分词不规则，怎么拼？take place 是固定短语。",
    "icptWhy": "have 已经站出完成时的骨架，空格站在 have 后面、与后面的 place 搭成固定短语。想想：have 后面该接动词的哪一形？",
    "answer": "taken",
    "wrong": {
      "took": {
        "type": "形式错",
        "rule": "完成时 have 之后接过去分词 taken，不是过去式"
      },
      "take": {
        "type": "形式错",
        "rule": "have 后面要用过去分词 taken"
      },
      "taked": {
        "type": "拼写错",
        "rule": "take 的过去分词是不规则 taken"
      }
    },
    "clues": [
      "since 2010 + have → 完成时",
      "take → taken（不规则分词）"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          6
        ]
      }
    ],
    "parts": [
      {
        "t": "Great changes have",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "谓语位置（完成时）"
      },
      {
        "t": "place in this area since 2010.",
        "c": "pred"
      }
    ],
    "hard": true,
    "difficulty": "中考",
    "variantGroup": 801,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/天津中考历年真题/3.天津中考英语（2008-2025）/2012年天津市中考英语真题及答案.doc · 完成句子 第 67 题；完成句子改编（脱中文提示；答案键 taken place 的 place 留在句面，空格只考变形）"
    },
    "diagram": {
      "subj": "great changes",
      "blank": "taken",
      "blankLabel": "谓语位置（完成时）",
      "why": "since 2010 与 have 把完成时骨架搭好——have 之后站过去分词：take → taken，再与 place 组成固定短语 take place。"
    },
    "givenPos": "动词"
  },
  {
    "id": "b8-der1",
    "pre": "Sports such as swimming, skiing and ",
    "post": " are good for health.",
    "given": "run",
    "pos": "动词",
    "point": "派生（名词↔动词↔形容词）",
    "pointOptions": [
      "派生（名词↔动词↔形容词）",
      "形容词变副词",
      "系动词后接形容词",
      "比较级"
    ],
    "pointHint": "与 swimming、skiing 并列的都是运动名——run 变 -ing 作名词用。",
    "icptWhy": "空格与 swimming、skiing 并列站在一起，都是运动项目的名字。想想：run 要变成什么样才能站进这个并列队伍？",
    "answer": "running",
    "wrong": {
      "run": {
        "type": "形式错",
        "rule": "与 swimming / skiing 并列的是运动名，run 要变 -ing"
      },
      "runs": {
        "type": "形式错",
        "rule": "并列的三项是运动名，不是三单谓语"
      },
      "runing": {
        "type": "拼写错",
        "rule": "run 结尾是重读闭音节，-ing 要双写 n：running"
      }
    },
    "clues": [
      "与 swimming / skiing 并列 → -ing 运动名",
      "run → running（双写 n）"
    ],
    "cheatRefs": [
      {
        "g": "词性转换",
        "rows": [
          1
        ]
      }
    ],
    "parts": [
      {
        "t": "Sports such as swimming, skiing and",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "并列主语之一"
      },
      {
        "t": "are good for health.",
        "c": "pred",
        "label": "谓语"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 802,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/天津中考历年真题/3.天津中考英语（2008-2025）/2008年天津市中考英语真题及答案.doc · 综合填空 第 88 空；语篇抽空改编（脱首字母提示；原句 individual 超纲改写为 Sports such as … are good for health，并列结构保留）"
    },
    "givenPos": "动词"
  },
  {
    "id": "b8-der2",
    "pre": "There should be more safety ",
    "post": " at schools in our country.",
    "given": "train",
    "pos": "名词",
    "point": "派生（名词↔动词↔形容词）",
    "pointOptions": [
      "派生（名词↔动词↔形容词）",
      "形容词变副词",
      "系动词后接形容词",
      "比较级"
    ],
    "pointHint": "more 修饰的是名词——train 要变成名词，加什么？",
    "icptWhy": "空格站在 more 后面被它修饰，说的是学校里该再多一些的那种东西。想想：train 变成什么样才能作名词站在这里？",
    "answer": "training",
    "wrong": {
      "train": {
        "type": "形式错",
        "rule": "more 后面要名词，train 变 -ing 作名词"
      },
      "trains": {
        "type": "形式错",
        "rule": "这里是名词化的 training，不是三单谓语"
      },
      "trainning": {
        "type": "拼写错",
        "rule": "train 以元音组合结尾，直接加 -ing"
      }
    },
    "clues": [
      "more + 名词 → train → training",
      "-ing 名词化（同 develop→development 族速查）"
    ],
    "cheatRefs": [
      {
        "g": "词性转换",
        "rows": [
          1
        ]
      }
    ],
    "parts": [
      {
        "t": "There should be more safety",
        "c": "pred",
        "label": "there be 句型"
      },
      {
        "blank": true,
        "label": "主语位置"
      },
      {
        "t": "at schools in our country.",
        "c": "adv",
        "label": "地点状语"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 802,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/天津中考历年真题/3.天津中考英语（2008-2025）/2017年天津市中考英语真题（空白卷）.doc · 综合填空 第 90 空；语篇抽空改编（脱首字母提示；said Xu Jiannong 引语截去）"
    },
    "givenPos": "动词"
  },
  {
    "id": "b8-der3",
    "pre": "Antonin knocked on the door of a restaurant where the ",
    "post": " needed a helper.",
    "given": "own",
    "pos": "名词",
    "point": "派生（名词↔动词↔形容词）",
    "pointOptions": [
      "派生（名词↔动词↔形容词）",
      "形容词变副词",
      "系动词后接形容词",
      "比较级"
    ],
    "pointHint": "餐馆里\"需要帮手的那个人\"就是拥有它的人——own 加什么后缀变成\"……的人\"？",
    "icptWhy": "空格站在 the 后面、needed 前面，是从句里\"需要帮手\"的那个人。想想：own 变成什么样才能指\"拥有餐馆的人\"？",
    "answer": "owner",
    "wrong": {
      "own": {
        "type": "形式错",
        "rule": "the 后面要名词——own 加 -er 指\"店主\""
      },
      "owning": {
        "type": "形式错",
        "rule": "这里要的是\"拥有者\"这个人的称呼，不是 -ing 形式"
      },
      "owned": {
        "type": "形式错",
        "rule": "needed 前面要名词作主语，owned 是动词形式"
      }
    },
    "clues": [
      "the + ___ + needed → 名词主语",
      "own → owner（-er 表\"……的人\"）"
    ],
    "cheatRefs": [
      {
        "g": "词性转换",
        "rows": [
          1
        ]
      }
    ],
    "parts": [
      {
        "t": "Antonin knocked on the door of a restaurant where the",
        "c": "pred",
        "label": "主句 + 从句引导"
      },
      {
        "blank": true,
        "label": "从句主语位置"
      },
      {
        "t": "needed a helper.",
        "c": "pred",
        "label": "从句谓语"
      }
    ],
    "hard": true,
    "difficulty": "中考",
    "variantGroup": 802,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/天津中考历年真题/3.天津中考英语（2008-2025）/2009年天津市中考英语真题及答案.doc · 综合填空 第 86 空；语篇抽空改编（脱首字母提示；主语 He 补出 Antonin；happened to need an assistant → needed a helper 降超纲词）"
    },
    "diagram": {
      "subj": "the owner (of a restaurant)",
      "blank": "owner",
      "blankLabel": "从句主语位置（派生名词）",
      "why": "空格站在 the 后面作从句主语——动词 own 加 -er 变出\"拥有的人\"：owner。"
    },
    "givenPos": "动词"
  },
  {
    "id": "b8-p1",
    "pre": "For the next fifty days, Bill and Simon caught about ten fish a day and ",
    "post": " them.",
    "given": "eat",
    "pos": "动词",
    "point": "一般过去时",
    "pointOptions": [
      "一般过去时",
      "现在进行时",
      "一般将来时",
      "过去分词（被动 / 完成）"
    ],
    "pointHint": "caught 把叙述定在过去——eat 的过去式不规则，怎么拼？",
    "icptWhy": "空格与 caught 并列作谓语，说的是那五十天里天天发生的事。想想：与过去式并列的那个词该站成什么形？",
    "answer": "ate",
    "wrong": {
      "eat": {
        "type": "形式错",
        "rule": "与 caught 并列，要用过去式 ate"
      },
      "eaten": {
        "type": "形式错",
        "rule": "句中没有 have / had，不用过去分词"
      },
      "eated": {
        "type": "拼写错",
        "rule": "eat 的过去式是不规则 ate"
      }
    },
    "clues": [
      "与 caught 并列 → 一般过去时",
      "eat → ate（不规则）"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "For the next fifty days, Bill and Simon caught about ten fish a day and",
        "c": "subj",
        "label": "时间状语 + 主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": "them.",
        "c": "obj"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 803,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/天津中考历年真题/3.天津中考英语（2008-2025）/2011年天津市中考英语真题及答案.doc · 综合填空 第 88 空；语篇抽空改编（脱首字母提示；they 补出 Bill and Simon；源文首字母排印作 a，以答案键 ate 为准）"
    },
    "givenPos": "动词"
  },
  {
    "id": "b8-p2",
    "pre": "About 5,500 years ago, the Egyptians ",
    "post": " the sun clock.",
    "given": "invent",
    "pos": "动词",
    "point": "一般过去时",
    "pointOptions": [
      "一般过去时",
      "现在进行时",
      "一般将来时",
      "过去分词（被动 / 完成）"
    ],
    "pointHint": "About 5,500 years ago 把动作定在过去——invent 加 -ed。",
    "icptWhy": "空格是句子的谓语，About 5,500 years ago 站在句首报了时间。想想：发生在 5,500 年前的事，这个动作该站哪一形？",
    "answer": "invented",
    "wrong": {
      "invent": {
        "type": "形式错",
        "rule": "About 5,500 years ago 定了过去，用过去式 invented"
      },
      "invents": {
        "type": "形式错",
        "rule": "说的是过去的一次发明，不用三单"
      },
      "inventing": {
        "type": "形式错",
        "rule": "谓语不能站 -ing 形式"
      }
    },
    "clues": [
      "About … ago → 一般过去时",
      "invent → invented"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "About 5,500 years ago, the Egyptians",
        "c": "subj",
        "label": "时间状语 + 主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": "the sun clock.",
        "c": "obj"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 803,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/天津中考历年真题/3.天津中考英语（2008-2025）/2018年天津市中考英语真题（空白卷）.doc · 综合填空 第 57 空；语篇抽空改编（脱首字母提示，原句自足）"
    },
    "givenPos": "动词"
  },
  {
    "id": "b8-p3",
    "pre": "Some villagers ",
    "post": " the house into three classrooms.",
    "given": "divide",
    "pos": "动词",
    "point": "一般过去时",
    "pointOptions": [
      "一般过去时",
      "现在进行时",
      "一般将来时",
      "过去分词（被动 / 完成）"
    ],
    "pointHint": "把房子隔成教室的动作发生在建校当时——divide 去 e 加 -ed。",
    "icptWhy": "空格是句子的谓语，说的是村民当时做下的动作。想想：叙述已发生的事，动词站什么形？",
    "answer": "divided",
    "wrong": {
      "divide": {
        "type": "形式错",
        "rule": "叙述建校时已发生的动作，用过去式 divided"
      },
      "divides": {
        "type": "形式错",
        "rule": "说的是过去的一次分隔，不用三单"
      },
      "dividing": {
        "type": "形式错",
        "rule": "谓语不能站 -ing 形式"
      }
    },
    "clues": [
      "叙述已发生的动作 → 一般过去时",
      "divide → divided（去 e 加 -ed）"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "Some villagers",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": "the house into three classrooms.",
        "c": "obj"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 803,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/天津中考历年真题/3.天津中考英语（2008-2025）/2019年天津市中考英语真题（空白卷）.doc · 综合填空 第 58 空；语篇抽空改编（脱首字母提示；手段状语 by using pieces of wood 截去，原句自足）"
    },
    "givenPos": "动词"
  },
  {
    "id": "b8-p4",
    "pre": "Early people collected the plants that ",
    "post": " in the mountains.",
    "given": "grow",
    "pos": "动词",
    "point": "一般过去时",
    "pointOptions": [
      "一般过去时",
      "现在进行时",
      "一般将来时",
      "过去分词（被动 / 完成）"
    ],
    "pointHint": "collected 定了过去——grow 的过去式不规则，怎么拼？",
    "icptWhy": "空格站在 that 引出的从句里作谓语，说的是野生植物当时的样子。想想：主句已站过去式，从句的动词该跟着站什么形？",
    "answer": "grew",
    "wrong": {
      "grow": {
        "type": "形式错",
        "rule": "主句 collected 定了过去，从句动词也用过去式 grew"
      },
      "grown": {
        "type": "形式错",
        "rule": "句中没有 have，不是完成分词"
      },
      "growed": {
        "type": "拼写错",
        "rule": "grow 的过去式是不规则 grew"
      }
    },
    "clues": [
      "collected 锚定过去 → 从句跟着用过去时",
      "grow → grew（不规则）"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "Early people collected the plants that",
        "c": "pred",
        "label": "主句 + 定语从句引导"
      },
      {
        "blank": true,
        "label": "从句谓语位置"
      },
      {
        "t": "in the mountains.",
        "c": "adv",
        "label": "地点状语"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 803,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/天津中考历年真题/3.天津中考英语（2008-2025）/2024年天津市中考英语真题（空白卷）.doc · 综合填空 第 62 空；语篇抽空改编（脱首字母提示；主语 They 补出 Early people；seeds of wild plants / in the forests 超纲改写为 the plants / in the mountains）"
    },
    "givenPos": "动词"
  },
  {
    "id": "b8-p5",
    "pre": "Last winter, the cold weather ",
    "post": " many problems.",
    "given": "bring",
    "pos": "动词",
    "point": "一般过去时",
    "pointOptions": [
      "一般过去时",
      "现在进行时",
      "一般将来时",
      "过去分词（被动 / 完成）"
    ],
    "pointHint": "Last winter 定了过去——bring 的过去式不规则，怎么拼？",
    "icptWhy": "空格是句子的谓语，Last winter 站在句首报了时间。想想：过去发生的\"带来\"该站什么形？",
    "answer": "brought",
    "wrong": {
      "bring": {
        "type": "形式错",
        "rule": "Last winter 定了过去，用过去式 brought"
      },
      "bringed": {
        "type": "拼写错",
        "rule": "bring 的过去式是不规则 brought"
      },
      "has brought": {
        "type": "形式错",
        "rule": "句中没有 have，不用完成时"
      }
    },
    "clues": [
      "Last winter → 一般过去时",
      "bring → brought（不规则）"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "Last winter, the cold weather",
        "c": "subj",
        "label": "时间状语 + 主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": "many problems.",
        "c": "obj"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 803,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/天津中考历年真题/3.天津中考英语（2008-2025）/2025年天津市中考英语真题（空白卷）.doc · 综合填空 第 59 空；语篇抽空改编（脱首字母提示；补时间状语 Last winter 锚定过去时——原句靠全篇历史叙述语境定态）"
    },
    "givenPos": "动词"
  },
  {
    "id": "b8-p6",
    "pre": "This house ",
    "post": " to my aunt two years ago.",
    "given": "belong",
    "pos": "动词",
    "point": "一般过去时",
    "pointOptions": [
      "一般过去时",
      "现在进行时",
      "一般将来时",
      "过去分词（被动 / 完成）"
    ],
    "pointHint": "two years ago 定了过去——belong 加 -ed，belong to 是固定搭配。",
    "icptWhy": "空格是句子的谓语，two years ago 把时间定在过去，to 已站在空格后面。想想：过去\"属于\"的动词该站什么形？",
    "answer": "belonged",
    "wrong": {
      "belong": {
        "type": "形式错",
        "rule": "two years ago 定了过去，用过去式 belonged"
      },
      "belongs": {
        "type": "形式错",
        "rule": "说的是过去两年的事，不用三单"
      },
      "is belonging": {
        "type": "形式错",
        "rule": "belong 表所属关系，不用进行时"
      }
    },
    "clues": [
      "two years ago → 一般过去时",
      "belong → belonged"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "This house",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": "to my aunt two years ago.",
        "c": "pred"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 803,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/天津中考历年真题/3.天津中考英语（2008-2025）/2010年天津市中考英语真题及答案.doc · 完成句子 第 66 题；完成句子改编（脱中文提示；答案键 belonged to 的 to 留在句面，空格只考变形）"
    },
    "givenPos": "动词"
  },
  {
    "id": "b8-p7",
    "pre": "I ",
    "post": " for a job at small stations at the age of nine.",
    "given": "ask",
    "pos": "动词",
    "point": "一般过去时",
    "pointOptions": [
      "一般过去时",
      "现在进行时",
      "一般将来时",
      "过去分词（被动 / 完成）"
    ],
    "pointHint": "at the age of nine 定了过去——ask 加 -ed，ask for 是固定搭配。",
    "icptWhy": "空格是句子的谓语，at the age of nine 把时间定在九岁那年，for 已站在空格后面。想想：过去求职的\"求\"该站什么形？",
    "answer": "asked",
    "wrong": {
      "ask": {
        "type": "形式错",
        "rule": "at the age of nine 定了过去，用过去式 asked"
      },
      "asks": {
        "type": "形式错",
        "rule": "说的是九岁那年的一次经历，不用三单"
      },
      "asking": {
        "type": "形式错",
        "rule": "谓语不能站 -ing 形式"
      }
    },
    "clues": [
      "at the age of nine → 一般过去时",
      "ask → asked"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "I",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": "for a job at small stations at the age of nine.",
        "c": "obj",
        "label": "宾语 + 时间状语"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 803,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/天津中考历年真题/3.天津中考英语（2008-2025）/2010年天津市中考英语真题及答案.doc · 完成句子 第 68 题；完成句子改编（脱中文提示；答案键 asked for 的 for 留在句面，空格只考变形）"
    },
    "givenPos": "动词"
  },
  {
    "id": "b8-p8",
    "pre": "I ",
    "post": " up Daming and asked him to get up early.",
    "given": "wake",
    "pos": "动词",
    "point": "一般过去时",
    "pointOptions": [
      "一般过去时",
      "现在进行时",
      "一般将来时",
      "过去分词（被动 / 完成）"
    ],
    "pointHint": "asked 定了过去——wake 的过去式怎么拼？wake up 是固定短语。",
    "icptWhy": "空格与 asked 并列作谓语，两件事都发生在过去，up 已站在空格后面。想想：wake 的过去式怎么站？",
    "answer": "woke",
    "wrong": {
      "waked": {
        "type": "拼写错",
        "rule": "wake 的过去式是不规则 woke"
      },
      "wake": {
        "type": "形式错",
        "rule": "与 asked 并列，要用过去式 woke"
      },
      "woken": {
        "type": "形式错",
        "rule": "句中没有 have，不用过去分词"
      }
    },
    "clues": [
      "与 asked 并列 → 一般过去时",
      "wake → woke（不规则）"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "I",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": "up Daming and asked him to get up early.",
        "c": "obj",
        "label": "宾语 + 并列谓语"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 803,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/天津中考历年真题/3.天津中考英语（2008-2025）/2011年天津市中考英语真题及答案.doc · 完成句子 第 66 题；完成句子改编（脱中文提示；答案键 woke up 的 up 留在句面，空格只考变形）"
    },
    "givenPos": "动词"
  },
  {
    "id": "b8-p9",
    "pre": "That factory ",
    "post": " down five years ago.",
    "given": "close",
    "pos": "动词",
    "point": "一般过去时",
    "pointOptions": [
      "一般过去时",
      "现在进行时",
      "一般将来时",
      "过去分词（被动 / 完成）"
    ],
    "pointHint": "five years ago 定了过去——close 去 e 加 -ed，close down 是固定短语。",
    "icptWhy": "空格是句子的谓语，five years ago 报了关停的时间，down 已站在空格后面。想想：过去关停的厂子，close 该站什么形？",
    "answer": "closed",
    "wrong": {
      "close": {
        "type": "形式错",
        "rule": "five years ago 定了过去，用过去式 closed（去 e 加 -ed）"
      },
      "closes": {
        "type": "形式错",
        "rule": "说的是五年前的一次关停，不用三单"
      },
      "closing": {
        "type": "形式错",
        "rule": "谓语不能站 -ing 形式"
      }
    },
    "clues": [
      "five years ago → 一般过去时",
      "close → closed（去 e 加 -ed）"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "That factory",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": "down five years ago.",
        "c": "pred"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 803,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/天津中考历年真题/3.天津中考英语（2008-2025）/2015年天津市中考英语真题（空白卷）.doc · 完成句子 第 73 题；完成句子改编（脱中文提示；答案键 closed down 的 down 留在句面，空格只考变形）"
    },
    "givenPos": "动词"
  },
  {
    "id": "b8-p10",
    "pre": "We ",
    "post": " home at half past four yesterday.",
    "given": "go",
    "pos": "动词",
    "point": "一般过去时",
    "pointOptions": [
      "一般过去时",
      "现在进行时",
      "一般将来时",
      "过去分词（被动 / 完成）"
    ],
    "pointHint": "yesterday 定了过去——go 的过去式不规则，怎么拼？",
    "icptWhy": "空格是句子的谓语，yesterday 把时间定在昨天，home 已站在空格后面。想想：go 的过去式怎么站？",
    "answer": "went",
    "wrong": {
      "goed": {
        "type": "拼写错",
        "rule": "go 的过去式是不规则 went"
      },
      "go": {
        "type": "形式错",
        "rule": "yesterday 定了过去，用过去式 went"
      },
      "gone": {
        "type": "形式错",
        "rule": "句中没有 have，不用过去分词"
      }
    },
    "clues": [
      "yesterday → 一般过去时",
      "go → went（不规则）"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "We",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": "home at half past four yesterday.",
        "c": "adv",
        "label": "地点 + 时间状语"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 803,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/天津中考历年真题/3.天津中考英语（2008-2025）/2017年天津市中考英语真题（空白卷）.doc · 完成句子 第 71 题；完成句子改编（脱中文提示；答案键 went home 的 home 留在句面，空格只考变形）"
    },
    "givenPos": "动词"
  },
  {
    "id": "b8-p11",
    "pre": "Last week, my friend David ",
    "post": " round with a new book.",
    "given": "come",
    "pos": "动词",
    "point": "一般过去时",
    "pointOptions": [
      "一般过去时",
      "现在进行时",
      "一般将来时",
      "过去分词（被动 / 完成）"
    ],
    "pointHint": "Last week 定了过去——come 的过去式不规则，怎么拼？come round 是固定短语。",
    "icptWhy": "空格是句子的谓语，Last week 报了时间，round 已站在空格后面。想想：come 的过去式怎么站？",
    "answer": "came",
    "wrong": {
      "comed": {
        "type": "拼写错",
        "rule": "come 的过去式是不规则 came"
      },
      "come": {
        "type": "形式错",
        "rule": "Last week 定了过去，用过去式 came"
      },
      "coming": {
        "type": "形式错",
        "rule": "谓语不能站 -ing 形式"
      }
    },
    "clues": [
      "Last week → 一般过去时",
      "come → came（不规则）"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "Last week, my friend David",
        "c": "subj",
        "label": "时间状语 + 主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": "round with a new book.",
        "c": "pred"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 803,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/天津中考历年真题/3.天津中考英语（2008-2025）/2019年天津市中考英语真题（空白卷）.doc · 完成句子 第 47 题；完成句子改编（脱中文提示；答案键 came round 的 round 留在句面，空格只考变形）"
    },
    "givenPos": "动词"
  },
  {
    "id": "b8-p12",
    "pre": "The teacher ",
    "post": " at me and smiled without a word.",
    "given": "look",
    "pos": "动词",
    "point": "一般过去时",
    "pointOptions": [
      "一般过去时",
      "现在进行时",
      "一般将来时",
      "过去分词（被动 / 完成）"
    ],
    "pointHint": "smiled 定了过去——look 加 -ed，look at 是固定搭配。",
    "icptWhy": "空格与 smiled 并列作谓语，两件事同时发生在过去，at 已站在空格后面。想想：look 该站什么形？",
    "answer": "looked",
    "wrong": {
      "look": {
        "type": "形式错",
        "rule": "与 smiled 并列，要用过去式 looked"
      },
      "looks": {
        "type": "形式错",
        "rule": "说的是过去的一次注视，不用三单"
      },
      "looking": {
        "type": "形式错",
        "rule": "谓语不能站 -ing 形式"
      }
    },
    "clues": [
      "与 smiled 并列 → 一般过去时",
      "look → looked"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "The teacher",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": "at me and smiled without a word.",
        "c": "pred"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 803,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/天津中考历年真题/3.天津中考英语（2008-2025）/2020年天津市中考英语真题（空白卷）.doc · 完成句子 第 47 题；完成句子改编（脱中文提示；答案键 looked at 的 at 留在句面，空格只考变形）"
    },
    "givenPos": "动词"
  },
  {
    "id": "b8-p13",
    "pre": "Peter ",
    "post": " friends with many people on his journey last year.",
    "given": "make",
    "pos": "动词",
    "point": "一般过去时",
    "pointOptions": [
      "一般过去时",
      "现在进行时",
      "一般将来时",
      "过去分词（被动 / 完成）"
    ],
    "pointHint": "last year 定了过去——make 的过去式怎么拼？make friends 是固定短语。",
    "icptWhy": "空格是句子的谓语，last year 报了时间，friends 已站在空格后面。想想：make 的过去式怎么站？",
    "answer": "made",
    "wrong": {
      "maked": {
        "type": "拼写错",
        "rule": "make 的过去式是不规则 made"
      },
      "make": {
        "type": "形式错",
        "rule": "last year 定了过去，用过去式 made"
      },
      "has made": {
        "type": "形式错",
        "rule": "句中没有 have，不用完成时"
      }
    },
    "clues": [
      "last year → 一般过去时",
      "make → made（不规则）"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "Peter",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": "friends with many people on his journey last year.",
        "c": "pred"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 803,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/天津中考历年真题/3.天津中考英语（2008-2025）/2022年天津市中考英语真题（空白卷）.doc · 完成句子 第 48 题；完成句子改编（脱中文提示；答案键 made friends 的 friends 留在句面，空格只考变形；语义自足已复核）"
    },
    "givenPos": "动词"
  },
  {
    "id": "b8-p14",
    "pre": "Helen ",
    "post": " up a magazine and began to read.",
    "given": "pick",
    "pos": "动词",
    "point": "一般过去时",
    "pointOptions": [
      "一般过去时",
      "现在进行时",
      "一般将来时",
      "过去分词（被动 / 完成）"
    ],
    "pointHint": "began 定了过去——pick 加 -ed，pick up 是固定短语。",
    "icptWhy": "空格与 began 并列作谓语，拿起杂志和开始读都发生在过去，up 已站在空格后面。想想：pick 该站什么形？",
    "answer": "picked",
    "wrong": {
      "pick": {
        "type": "形式错",
        "rule": "与 began 并列，要用过去式 picked"
      },
      "picks": {
        "type": "形式错",
        "rule": "说的是过去的一次拿起，不用三单"
      },
      "picking": {
        "type": "形式错",
        "rule": "谓语不能站 -ing 形式"
      }
    },
    "clues": [
      "与 began 并列 → 一般过去时",
      "pick → picked"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "Helen",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": "up a magazine and began to read.",
        "c": "pred"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 803,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/天津中考历年真题/3.天津中考英语（2008-2025）/2023年天津市中考英语真题（空白卷）.doc · 完成句子 第 48 题；完成句子改编（脱中文提示；答案键 picked up 的 up 留在句面，空格只考变形）"
    },
    "givenPos": "动词"
  },
  {
    "id": "b8-p15",
    "pre": "Harry ",
    "post": " on his computer and checked his email.",
    "given": "turn",
    "pos": "动词",
    "point": "一般过去时",
    "pointOptions": [
      "一般过去时",
      "现在进行时",
      "一般将来时",
      "过去分词（被动 / 完成）"
    ],
    "pointHint": "checked 定了过去——turn 加 -ed，turn on 是固定短语。",
    "icptWhy": "空格与 checked 并列作谓语，开机和查邮件都发生在过去，on 已站在空格后面。想想：turn 该站什么形？",
    "answer": "turned",
    "wrong": {
      "turn": {
        "type": "形式错",
        "rule": "与 checked 并列，要用过去式 turned"
      },
      "turns": {
        "type": "形式错",
        "rule": "说的是过去的一次开机，不用三单"
      },
      "turning": {
        "type": "形式错",
        "rule": "谓语不能站 -ing 形式"
      }
    },
    "clues": [
      "与 checked 并列 → 一般过去时",
      "turn → turned"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "Harry",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": "on his computer and checked his email.",
        "c": "pred"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 803,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/天津中考历年真题/3.天津中考英语（2008-2025）/2024年天津市中考英语真题（空白卷）.doc · 完成句子 第 50 题；完成句子改编（脱中文提示；答案键 turned on 的 on 留在句面，空格只考变形）"
    },
    "givenPos": "动词"
  },
  {
    "id": "b8-plu1",
    "pre": "Luckily, Bill and Simon had enough food and water for about twenty ",
    "post": ".",
    "given": "day",
    "pos": "名词",
    "point": "单复数（规则）",
    "pointOptions": [
      "单复数（规则）",
      "单复数（不规则）",
      "派生（名词↔动词↔形容词）",
      "所有格 · 's/of"
    ],
    "pointHint": "twenty 是大于一的数词——day 变复数怎么变？",
    "icptWhy": "空格站在 twenty 后面，数的是可数的\"天\"。想想：数词大于一时名词该怎么站？",
    "answer": "days",
    "wrong": {
      "day": {
        "type": "形式错",
        "rule": "twenty 大于一，day 用复数 days"
      },
      "dayes": {
        "type": "拼写错",
        "rule": "day 以元音 + y 结尾，直接加 s"
      },
      "day's": {
        "type": "形式错",
        "rule": "这里数的是天数，不是所有格"
      }
    },
    "clues": [
      "twenty + 可数名词 → 复数",
      "day → days"
    ],
    "cheatRefs": [
      {
        "g": "名词",
        "rows": [
          4
        ]
      }
    ],
    "parts": [
      {
        "t": "Luckily, Bill and Simon had enough food and water for about twenty",
        "c": "pred",
        "label": "主句"
      },
      {
        "blank": true,
        "label": "介词宾语位置"
      },
      {
        "t": ".",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 804,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/天津中考历年真题/3.天津中考英语（2008-2025）/2011年天津市中考英语真题及答案.doc · 综合填空 第 86 空；语篇抽空改编（脱首字母提示；they 补出 Bill and Simon；Luckily 为 lucky 派生，注明豁免）"
    },
    "givenPos": "名词"
  },
  {
    "id": "b8-plu2",
    "pre": "After about 20 ",
    "post": ", Amelia Earhart and Fred Noonan got close to the island.",
    "given": "hour",
    "pos": "名词",
    "point": "单复数（规则）",
    "pointOptions": [
      "单复数（规则）",
      "单复数（不规则）",
      "派生（名词↔动词↔形容词）",
      "所有格 · 's/of"
    ],
    "pointHint": "20 是大于一的数词——hour 变复数怎么变？",
    "icptWhy": "空格站在 20 后面，数的是飞行用过的小时数。想想：数词大于一时名词怎么站？",
    "answer": "hours",
    "wrong": {
      "hour": {
        "type": "形式错",
        "rule": "20 大于一，hour 用复数 hours"
      },
      "hour's": {
        "type": "形式错",
        "rule": "这里数的是小时数，不是所有格"
      },
      "houses": {
        "type": "拼写错",
        "rule": "hour 直接加 s，别写混成 houses"
      }
    },
    "clues": [
      "20 + 可数名词 → 复数",
      "hour → hours"
    ],
    "cheatRefs": [
      {
        "g": "名词",
        "rows": [
          4
        ]
      }
    ],
    "parts": [
      {
        "t": "After about 20",
        "c": "adv",
        "label": "时间状语"
      },
      {
        "blank": true,
        "label": "介词宾语位置"
      },
      {
        "t": ", Amelia Earhart and Fred Noonan got close to the island.",
        "c": "pred",
        "label": "主句"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 804,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/天津中考历年真题/3.天津中考英语（2008-2025）/2014年天津市中考英语真题及答案.doc · 综合填空 第 83 空；语篇抽空改编（脱首字母提示；Howland Island → the island 降专名密度）"
    },
    "givenPos": "名词"
  },
  {
    "id": "b8-plu3",
    "pre": "Until now, none of these ",
    "post": " has been proved.",
    "given": "idea",
    "pos": "名词",
    "point": "单复数（规则）",
    "pointOptions": [
      "单复数（规则）",
      "单复数（不规则）",
      "派生（名词↔动词↔形容词）",
      "所有格 · 's/of"
    ],
    "pointHint": "these 点明不止一个——idea 变复数怎么变？none of these ___ has 是原卷搭配。",
    "icptWhy": "空格站在 these 后面，这些想法至今一个都没被证明。想想：these 后面的名词该站什么形？",
    "answer": "ideas",
    "wrong": {
      "idea": {
        "type": "形式错",
        "rule": "these 后面用复数 ideas"
      },
      "ideaes": {
        "type": "拼写错",
        "rule": "idea 直接加 s"
      },
      "idea's": {
        "type": "形式错",
        "rule": "这里说的是那些想法，不是所有格"
      }
    },
    "clues": [
      "these + 名词 → 复数",
      "idea → ideas"
    ],
    "cheatRefs": [
      {
        "g": "名词",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "Until now, none of these",
        "c": "subj",
        "label": "主语部分"
      },
      {
        "blank": true,
        "label": "主语中心词位置"
      },
      {
        "t": "has been proved.",
        "c": "pred",
        "label": "谓语"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 804,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/天津中考历年真题/3.天津中考英语（2008-2025）/2014年天津市中考英语真题及答案.doc · 综合填空 第 90 空；语篇抽空改编（脱首字母提示；Till → Until、后句截去）"
    },
    "givenPos": "名词"
  },
  {
    "id": "b8-plu4",
    "pre": "The elephants in the band play many different ",
    "post": " of music.",
    "given": "kind",
    "pos": "名词",
    "point": "单复数（规则）",
    "pointOptions": [
      "单复数（规则）",
      "单复数（不规则）",
      "派生（名词↔动词↔形容词）",
      "所有格 · 's/of"
    ],
    "pointHint": "many different 点明不止一种——kind 变复数怎么变？",
    "icptWhy": "空格站在 many different 后面，说的是乐队演奏的好多种音乐。想想：many 后面的名词怎么站？",
    "answer": "kinds",
    "wrong": {
      "kind": {
        "type": "形式错",
        "rule": "many different 后面用复数 kinds"
      },
      "kindes": {
        "type": "拼写错",
        "rule": "kind 直接加 s"
      },
      "kind's": {
        "type": "形式错",
        "rule": "这里说的是多种音乐，不是所有格"
      }
    },
    "clues": [
      "many different + 名词 → 复数",
      "kind → kinds"
    ],
    "cheatRefs": [
      {
        "g": "名词",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "The elephants in the band play many different",
        "c": "pred",
        "label": "主语 + 谓语"
      },
      {
        "blank": true,
        "label": "宾语中心词位置"
      },
      {
        "t": "of music.",
        "c": "obj"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 804,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/天津中考历年真题/3.天津中考英语（2008-2025）/2015年天津市中考英语真题（空白卷）.doc · 综合填空 第 81 空；语篇抽空改编（脱首字母提示；主语 They 补出 The elephants in the band、破折号列举截去）"
    },
    "givenPos": "名词"
  },
  {
    "id": "b8-plu5",
    "pre": "The elephants in the show play a number of ",
    "post": ", such as the piano and the violin.",
    "given": "instrument",
    "pos": "名词",
    "point": "单复数（规则）",
    "pointOptions": [
      "单复数（规则）",
      "单复数（不规则）",
      "派生（名词↔动词↔形容词）",
      "所有格 · 's/of"
    ],
    "pointHint": "a number of 点明\"好些件\"——instrument 变复数怎么变？",
    "icptWhy": "空格站在 a number of 后面，大象乐队演奏的是好几件东西。想想：a number of 后面的名词怎么站？",
    "answer": "instruments",
    "wrong": {
      "instrument": {
        "type": "形式错",
        "rule": "a number of 后面用复数 instruments"
      },
      "instrumentes": {
        "type": "拼写错",
        "rule": "instrument 直接加 s"
      },
      "instrument's": {
        "type": "形式错",
        "rule": "这里说的是多件乐器，不是所有格"
      }
    },
    "clues": [
      "a number of + 名词 → 复数",
      "instrument → instruments"
    ],
    "cheatRefs": [
      {
        "g": "名词",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "The elephants in the show play a number of",
        "c": "pred",
        "label": "主语 + 谓语"
      },
      {
        "blank": true,
        "label": "宾语中心词位置"
      },
      {
        "t": ", such as the piano and the violin.",
        "c": "obj",
        "label": "同位举例"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 804,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/天津中考历年真题/3.天津中考英语（2008-2025）/2015年天津市中考英语真题（空白卷）.doc · 综合填空 第 88 空；语篇抽空改编（脱首字母提示；原句 performance 超纲改写为 the show、木琴改为钢琴与小提琴降超纲词）"
    },
    "givenPos": "名词"
  },
  {
    "id": "b8-plu6",
    "pre": "Over the centuries, people have developed different ",
    "post": " of telling the time.",
    "given": "way",
    "pos": "名词",
    "point": "单复数（规则）",
    "pointOptions": [
      "单复数（规则）",
      "单复数（不规则）",
      "派生（名词↔动词↔形容词）",
      "所有格 · 's/of"
    ],
    "pointHint": "different 点明不止一种——way 变复数怎么变？",
    "icptWhy": "空格站在 different 后面，说的是人们发展出的好些种计时办法。想想：different 后面的名词怎么站？",
    "answer": "ways",
    "wrong": {
      "way": {
        "type": "形式错",
        "rule": "different 后面用复数 ways"
      },
      "waies": {
        "type": "拼写错",
        "rule": "way 以元音 + y 结尾，直接加 s"
      },
      "way's": {
        "type": "形式错",
        "rule": "这里说的是多种办法，不是所有格"
      }
    },
    "clues": [
      "different + 名词 → 复数",
      "way → ways"
    ],
    "cheatRefs": [
      {
        "g": "名词",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "Over the centuries, people have developed different",
        "c": "pred",
        "label": "主语 + 谓语"
      },
      {
        "blank": true,
        "label": "宾语中心词位置"
      },
      {
        "t": "of telling the time.",
        "c": "obj"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 804,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/天津中考历年真题/3.天津中考英语（2008-2025）/2018年天津市中考英语真题（空白卷）.doc · 综合填空 第 56 空；语篇抽空改编（脱首字母提示，原句自足）"
    },
    "givenPos": "名词"
  },
  {
    "id": "b8-plu7",
    "pre": "Dinner is a good time to share interesting ",
    "post": " about your day.",
    "given": "story",
    "pos": "名词",
    "point": "单复数（规则）",
    "pointOptions": [
      "单复数（规则）",
      "单复数（不规则）",
      "派生（名词↔动词↔形容词）",
      "所有格 · 's/of"
    ],
    "pointHint": "一天里的趣事不止一件——story 辅音字母 + y 结尾，变 y 为 i 加 -es。",
    "icptWhy": "空格站在 interesting 后面被它修饰，说的是饭桌上分享的那些趣事。想想：一天里的趣事不止一件，story 怎么变？",
    "answer": "stories",
    "wrong": {
      "storys": {
        "type": "拼写错",
        "rule": "story 辅音字母 + y 结尾，要变 y 为 i 加 -es"
      },
      "story": {
        "type": "形式错",
        "rule": "趣事不止一件，用复数 stories"
      },
      "story's": {
        "type": "形式错",
        "rule": "这里说的是那些趣事，不是所有格"
      }
    },
    "clues": [
      "不止一件趣事 → 复数",
      "story → stories（变 y 为 i）"
    ],
    "cheatRefs": [
      {
        "g": "名词",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "Dinner is a good time to share interesting",
        "c": "pred",
        "label": "主系表"
      },
      {
        "blank": true,
        "label": "宾语中心词位置"
      },
      {
        "t": "about your day.",
        "c": "adv",
        "label": "范围状语"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 804,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/天津中考历年真题/3.天津中考英语（2008-2025）/2020年天津市中考英语真题（空白卷）.doc · 综合填空 第 61 空；语篇抽空改编（脱首字母提示；悬空主语 It's → Dinner is a good time 补出自足语境）"
    },
    "givenPos": "名词"
  },
  {
    "id": "b8-plu8",
    "pre": "At each village, the librarian shows all the ",
    "post": " to the children inside.",
    "given": "book",
    "pos": "名词",
    "point": "单复数（规则）",
    "pointOptions": [
      "单复数（规则）",
      "单复数（不规则）",
      "派生（名词↔动词↔形容词）",
      "所有格 · 's/of"
    ],
    "pointHint": "all the ___——帐篷里带来的是一批书：book 该用单数还是复数？",
    "icptWhy": "空格站在 all the 后面，被 shows 摆给孩子们看的是带来的那一批书。想想：一批书不止一本，book 怎么站？",
    "answer": "books",
    "wrong": {
      "book": {
        "type": "形式错",
        "rule": "all the 后面用复数 books"
      },
      "bookes": {
        "type": "拼写错",
        "rule": "book 直接加 s"
      },
      "book's": {
        "type": "形式错",
        "rule": "这里说的是一批书，不是所有格"
      }
    },
    "clues": [
      "all the + 名词 → 复数",
      "book → books"
    ],
    "cheatRefs": [
      {
        "g": "名词",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "At each village, the librarian shows all the",
        "c": "pred",
        "label": "主语 + 谓语"
      },
      {
        "blank": true,
        "label": "宾语中心词位置"
      },
      {
        "t": "to the children inside.",
        "c": "obj"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 804,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/天津中考历年真题/3.天津中考英语（2008-2025）/2022年天津市中考英语真题（空白卷）.doc · 综合填空 第 58 空；语篇抽空改编（脱首字母提示；补复数信号 all the——原句单复数不定；librarian 为 library 派生，注明豁免）"
    },
    "givenPos": "名词"
  },
  {
    "id": "b8-plu9",
    "pre": "There are many good ",
    "post": " to smile often.",
    "given": "reason",
    "pos": "名词",
    "point": "单复数（规则）",
    "pointOptions": [
      "单复数（规则）",
      "单复数（不规则）",
      "派生（名词↔动词↔形容词）",
      "所有格 · 's/of"
    ],
    "pointHint": "many 点明不止一个——reason 变复数怎么变？",
    "icptWhy": "空格站在 many good 后面，there are 也把句子架成了\"存在多个\"。想想：many 后面的名词怎么站？",
    "answer": "reasons",
    "wrong": {
      "reason": {
        "type": "形式错",
        "rule": "many 后面用复数 reasons"
      },
      "reasones": {
        "type": "拼写错",
        "rule": "reason 直接加 s"
      },
      "reason's": {
        "type": "形式错",
        "rule": "这里说的是多条理由，不是所有格"
      }
    },
    "clues": [
      "many + 可数名词 → 复数",
      "reason → reasons"
    ],
    "cheatRefs": [
      {
        "g": "名词",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "There are many good",
        "c": "pred",
        "label": "there be 句型"
      },
      {
        "blank": true,
        "label": "主语中心词位置"
      },
      {
        "t": "to smile often.",
        "c": "adv",
        "label": "后置定语"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 804,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/天津中考历年真题/3.天津中考英语（2008-2025）/2023年天津市中考英语真题（空白卷）.doc · 综合填空 第 57 空；语篇抽空改编（脱首字母提示；承接词 other → many 脱语篇依赖）"
    },
    "givenPos": "名词"
  },
  {
    "id": "b8-plu10",
    "pre": "Farmers keep cows, sheep and other kinds of farm ",
    "post": " for milk, meat and skins.",
    "given": "animal",
    "pos": "名词",
    "point": "单复数（规则）",
    "pointOptions": [
      "单复数（规则）",
      "单复数（不规则）",
      "派生（名词↔动词↔形容词）",
      "所有格 · 's/of"
    ],
    "pointHint": "other kinds of 后面接名词复数——animal 加 s。",
    "icptWhy": "空格站在 other kinds of 后面，与 cows、sheep 并列同属农场动物。想想：不止一种动物，animal 怎么站？",
    "answer": "animals",
    "wrong": {
      "animal": {
        "type": "形式错",
        "rule": "other kinds of 后面用复数 animals"
      },
      "animales": {
        "type": "拼写错",
        "rule": "animal 直接加 s"
      },
      "animal's": {
        "type": "形式错",
        "rule": "这里说的是多种动物，不是所有格"
      }
    },
    "clues": [
      "other kinds of + 名词 → 复数",
      "animal → animals"
    ],
    "cheatRefs": [
      {
        "g": "名词",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "Farmers keep cows, sheep and other kinds of farm",
        "c": "pred",
        "label": "主语 + 谓语"
      },
      {
        "blank": true,
        "label": "宾语中心词位置"
      },
      {
        "t": "for milk, meat and skins.",
        "c": "obj",
        "label": "目的状语"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 804,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/天津中考历年真题/3.天津中考英语（2008-2025）/2024年天津市中考英语真题（空白卷）.doc · 综合填空 第 63 空；语篇抽空改编（脱首字母提示；主语 They also 补出 Farmers、去承接词 also）；句含 1600 词表外词 skins（2024 真题原词，原句忠实保留）"
    },
    "givenPos": "名词"
  },
  {
    "id": "b8-plu11",
    "pre": "Early people became ",
    "post": " and lived in only one place.",
    "given": "farmer",
    "pos": "名词",
    "point": "单复数（规则）",
    "pointOptions": [
      "单复数（规则）",
      "单复数（不规则）",
      "派生（名词↔动词↔形容词）",
      "所有格 · 's/of"
    ],
    "pointHint": "不再迁移、定居一地的人们成了农人——farmer 该用单数还是复数？",
    "icptWhy": "空格站在 became 后面说明 Early people 变成的身份，说的是一群人。想想：一群人集体变成的身份，farmer 用单数还是复数？",
    "answer": "farmers",
    "wrong": {
      "farmer": {
        "type": "形式错",
        "rule": "说的是一群人，用复数 farmers"
      },
      "farmeres": {
        "type": "拼写错",
        "rule": "farmer 直接加 s"
      },
      "farmer's": {
        "type": "形式错",
        "rule": "这里说的是人群身份，不是所有格"
      }
    },
    "clues": [
      "Early people 一群人 → 复数",
      "farmer → farmers"
    ],
    "cheatRefs": [
      {
        "g": "名词",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "Early people became",
        "c": "pred",
        "label": "主语 + 系动词"
      },
      {
        "blank": true,
        "label": "表语位置"
      },
      {
        "t": "and lived in only one place.",
        "c": "pred",
        "label": "并列谓语"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 804,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/天津中考历年真题/3.天津中考英语（2008-2025）/2024年天津市中考英语真题（空白卷）.doc · 综合填空 第 64 空；语篇抽空改编（脱首字母提示；主语 They 补出 Early people）"
    },
    "givenPos": "名词"
  },
  {
    "id": "b8-plu12",
    "pre": "He took out his camera and started to take ",
    "post": ".",
    "given": "photo",
    "pos": "名词",
    "point": "单复数（规则）",
    "pointOptions": [
      "单复数（规则）",
      "单复数（不规则）",
      "派生（名词↔动词↔形容词）",
      "所有格 · 's/of"
    ],
    "pointHint": "take ___ 是习惯搭配——拍照总是一拍好几张，photo 变复数怎么变？",
    "icptWhy": "空格站在 take 后面，说的是拿出相机要拍的那些照片。想想：take photos 这个搭配里 photo 该站什么形？",
    "answer": "photos",
    "wrong": {
      "photo": {
        "type": "形式错",
        "rule": "take photos 搭配里用复数 photos"
      },
      "photoes": {
        "type": "拼写错",
        "rule": "photo 直接加 s"
      },
      "photo's": {
        "type": "形式错",
        "rule": "这里说的是多张照片，不是所有格"
      }
    },
    "clues": [
      "take photos 搭配 → 复数",
      "photo → photos"
    ],
    "cheatRefs": [
      {
        "g": "名词",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "He took out his camera and started to take",
        "c": "pred",
        "label": "主语 + 谓语"
      },
      {
        "blank": true,
        "label": "宾语位置"
      },
      {
        "t": ".",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 804,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/天津中考历年真题/3.天津中考英语（2008-2025）/2019年天津市中考英语真题（空白卷）.doc · 完成句子 第 46 题；完成句子改编（脱中文提示；答案键 take photos 的 take 留在句面，空格只考 photos；语义自足已复核）"
    },
    "givenPos": "名词"
  },
  {
    "id": "b8-plu13",
    "pre": "The children also faced many ",
    "post": " in the new school.",
    "given": "difficulty",
    "pos": "名词",
    "point": "单复数（规则）",
    "pointOptions": [
      "单复数（规则）",
      "单复数（不规则）",
      "派生（名词↔动词↔形容词）",
      "所有格 · 's/of"
    ],
    "pointHint": "many 点明不止一桩——difficulty 由 difficult 派生、辅音字母 + y 结尾，变 y 为 i 加 -es。",
    "icptWhy": "空格站在 many 后面，说的是孩子们在新学校碰到的那些难处。想想：difficulty 怎么变复数？",
    "answer": "difficulties",
    "wrong": {
      "difficultys": {
        "type": "拼写错",
        "rule": "difficulty 辅音字母 + y 结尾，要变 y 为 i 加 -es"
      },
      "difficulty": {
        "type": "形式错",
        "rule": "many 后面用复数 difficulties"
      },
      "difficult": {
        "type": "形式错",
        "rule": "difficult 是形容词，这里要名词 difficulty 的复数"
      }
    },
    "clues": [
      "many + 名词 → 复数",
      "difficulty → difficulties（变 y 为 i）"
    ],
    "cheatRefs": [
      {
        "g": "名词",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "The children also faced many",
        "c": "pred",
        "label": "主语 + 谓语"
      },
      {
        "blank": true,
        "label": "宾语中心词位置"
      },
      {
        "t": "in the new school.",
        "c": "adv",
        "label": "地点状语"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 804,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/天津中考历年真题/3.天津中考英语（2008-2025）/2019年天津市中考英语真题（空白卷）.doc · 综合填空 第 64 空；语篇抽空改编（脱首字母提示；主语 They 补出 The children、承接语 Besides this 截去；difficulty 为 difficult 派生，注明豁免）"
    },
    "givenPos": "名词"
  },
  {
    "id": "b8-pa1",
    "pre": "David thought his daughter was ",
    "post": " money and became angry with her.",
    "given": "waste",
    "pos": "动词",
    "point": "过去进行时",
    "pointOptions": [
      "过去进行时",
      "一般过去时",
      "现在进行时",
      "过去分词（被动 / 完成）"
    ],
    "pointHint": "was + doing 构成过去进行时——爸爸发现那一刻，女儿正在糟蹋包装纸，waste 用 -ing 形式。",
    "icptWhy": "空格站在 was 后面，说的是爸爸发现的那一刻女儿正做着的事。想想：was 后面的词该站成什么样？",
    "answer": "wasting",
    "wrong": {
      "wasted": {
        "type": "形式错",
        "rule": "was 后面站 -ing：was wasting 过去进行"
      },
      "waste": {
        "type": "形式错",
        "rule": "was 后面动词加 -ing"
      },
      "wasteing": {
        "type": "拼写错",
        "rule": "waste 去 e 加 -ing"
      }
    },
    "clues": [
      "was + doing → 过去进行时",
      "waste → wasting（去 e 加 -ing）"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          5
        ]
      }
    ],
    "parts": [
      {
        "t": "David thought his daughter was",
        "c": "pred",
        "label": "主句 + 从句主语"
      },
      {
        "blank": true,
        "label": "从句谓语位置"
      },
      {
        "t": "money and became angry with her.",
        "c": "obj",
        "label": "宾语 + 主句谓语"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 805,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/天津中考历年真题/3.天津中考英语（2008-2025）/2012年天津市中考英语真题及答案.doc · 综合填空 第 83 空；语篇抽空改编（脱首字母提示；He / she / her 补出 David / his daughter）"
    },
    "givenPos": "动词"
  },
  {
    "id": "b8-pa2",
    "pre": "The TV was on, but Mary wasn't ",
    "post": " attention to it.",
    "given": "pay",
    "pos": "动词",
    "point": "过去进行时",
    "pointOptions": [
      "过去进行时",
      "一般过去时",
      "现在进行时",
      "过去分词（被动 / 完成）"
    ],
    "pointHint": "wasn't + doing 过去进行时的否定——pay 变 -ing，pay attention to 是固定搭配。",
    "icptWhy": "空格站在 wasn't 后面，说的是电视开着的那一刻玛丽没在做的事，attention 已站在空格后面。想想：wasn't 后面的动词站成什么样？",
    "answer": "paying",
    "wrong": {
      "pay": {
        "type": "形式错",
        "rule": "wasn't 后面动词加 -ing"
      },
      "payed": {
        "type": "拼写错",
        "rule": "pay 变 -ing 直接加 -ing：paying"
      },
      "paid": {
        "type": "形式错",
        "rule": "这里不是过去式——wasn't 后面站 -ing"
      }
    },
    "clues": [
      "wasn't + doing → 过去进行时否定",
      "pay → paying（直接加 -ing）"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          5
        ]
      }
    ],
    "parts": [
      {
        "t": "The TV was on, but Mary wasn't",
        "c": "pred",
        "label": "并列分句"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": "attention to it.",
        "c": "obj",
        "label": "宾语"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 805,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/天津中考历年真题/3.天津中考英语（2008-2025）/2016年天津市中考英语真题（空白卷）.doc · 完成句子 第 74 题；完成句子改编（脱中文提示；答案键 paying attention 的 attention 留在句面，空格只考变形）"
    },
    "givenPos": "动词"
  },
  {
    "id": "b8-pa3",
    "pre": "Near the island, a ship was ",
    "post": " for the plane.",
    "given": "wait",
    "pos": "动词",
    "point": "过去进行时",
    "pointOptions": [
      "过去进行时",
      "一般过去时",
      "现在进行时",
      "过去分词（被动 / 完成）"
    ],
    "pointHint": "飞机快到时，船当时正在海上等着——过去进行时：be + doing，wait 的 -ing 怎么拼？",
    "icptWhy": "空格站在 was 后面，说的是那架飞机抵达前船正做着的事，for 已站在空格后面。想想：was 后面的动词站成什么样？",
    "answer": "waiting",
    "wrong": {
      "wait": {
        "type": "形式错",
        "rule": "was 后面动词加 -ing"
      },
      "waited": {
        "type": "形式错",
        "rule": "was + waited 不成立——这里不是被动，进行体站 -ing"
      },
      "waits": {
        "type": "形式错",
        "rule": "主语虽是单数，was 后面站 -ing"
      }
    },
    "clues": [
      "was + doing → 过去进行时",
      "wait → waiting"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          5
        ]
      }
    ],
    "parts": [
      {
        "t": "Near the island, a ship was",
        "c": "subj",
        "label": "地点状语 + 主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": "for the plane.",
        "c": "obj",
        "label": "宾语"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 805,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/天津中考历年真题/3.天津中考英语（2008-2025）/2014年天津市中考英语真题及答案.doc · 综合填空 第 85 空；语篇抽空改编（脱首字母提示；Howland → the island；盘点注记原标现在进行时，句面 was 实为过去进行，按语法改挂过去进行时）"
    },
    "givenPos": "动词"
  },
  {
    "id": "b8-fua1",
    "pre": "Bill and Simon ",
    "post": " jumped into the small boat before it went under.",
    "given": "quick",
    "pos": "副词",
    "point": "形容词变副词",
    "subPoints": [
      "修饰实义动词"
    ],
    "pointOptions": [
      "形容词变副词",
      "派生（名词↔动词↔形容词）",
      "修饰实义动词",
      "系动词后接形容词"
    ],
    "pointHint": "修饰\"跳\"这个动作——quick 要怎么变才能修饰动作？",
    "icptWhy": "空格站在 jumped 前面，说明两人跳进小船这一动作的样子。想想：说明动作做得怎么样，该用 quick 的哪一形？",
    "answer": "quickly",
    "wrong": {
      "quick": {
        "type": "形式错",
        "rule": "修饰动作 jumped，用副词 quickly"
      },
      "quicker": {
        "type": "形式错",
        "rule": "这里没有比较，不用比较级"
      },
      "quickest": {
        "type": "形式错",
        "rule": "这里没有比较范围，不用最高级"
      }
    },
    "clues": [
      "修饰实义动词 jumped → 副词",
      "quick → quickly"
    ],
    "cheatRefs": [
      {
        "g": "副词",
        "rows": [
          0
        ]
      }
    ],
    "parts": [
      {
        "t": "Bill and Simon",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "状语位置"
      },
      {
        "t": "jumped into the small boat before it went under.",
        "c": "pred",
        "label": "谓语 + 时间从句"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 806,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/天津中考历年真题/3.天津中考英语（2008-2025）/2011年天津市中考英语真题及答案.doc · 综合填空 第 85 空；语篇抽空改编（脱首字母提示；lifeboat 超纲改写为 the small boat、sink 超纲改写为 go under；原文 before the sank 排印缺词一并订正）"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b8-fua2",
    "pre": "Soldiers and doctors ",
    "post": " arrived in the area, saving people and rebuilding homes.",
    "given": "quick",
    "pos": "副词",
    "point": "形容词变副词",
    "subPoints": [
      "修饰实义动词"
    ],
    "pointOptions": [
      "形容词变副词",
      "派生（名词↔动词↔形容词）",
      "修饰实义动词",
      "系动词后接形容词"
    ],
    "pointHint": "修饰\"赶到\"这个动作——quick 要怎么变才能修饰动作？",
    "icptWhy": "空格站在 arrived 前面，说明军医赶到灾区这一动作的样子。想想：修饰动作该用 quick 的哪一形？",
    "answer": "quickly",
    "wrong": {
      "quick": {
        "type": "形式错",
        "rule": "修饰动作 arrived，用副词 quickly"
      },
      "quicker": {
        "type": "形式错",
        "rule": "这里没有比较，不用比较级"
      },
      "quickness": {
        "type": "形式错",
        "rule": "-ness 构成名词，这里缺修饰动作的副词"
      }
    },
    "clues": [
      "修饰实义动词 arrived → 副词",
      "quick → quickly"
    ],
    "cheatRefs": [
      {
        "g": "副词",
        "rows": [
          0
        ]
      }
    ],
    "parts": [
      {
        "t": "Soldiers and doctors",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "状语位置"
      },
      {
        "t": "arrived in the area, saving people and rebuilding homes.",
        "c": "pred",
        "label": "谓语 + 伴随状语"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 806,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/天津中考历年真题/3.天津中考英语（2008-2025）/2017年天津市中考英语真题（空白卷）.doc · 综合填空 第 83 空；语篇抽空改编（脱首字母提示，原句自足）"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b8-s1",
    "pre": "Richard ",
    "post": " for an elephant center in the north of Thailand.",
    "given": "work",
    "pos": "动词",
    "point": "三单（主谓一致）",
    "subPoints": [
      "一般现在时"
    ],
    "pointOptions": [
      "三单（主谓一致）",
      "一般现在时",
      "一般过去时",
      "情态动词后接原形"
    ],
    "pointHint": "Richard 是三单主语，说他的职业用一般现在时——work 加 s。",
    "icptWhy": "空格是句子的谓语，主语 Richard 是一个人，句子说的是他平时的工作。想想：单个人的现在时谓语该怎么搭？",
    "answer": "works",
    "wrong": {
      "work": {
        "type": "形式错",
        "rule": "主语 Richard 是三单，work 加 s"
      },
      "worked": {
        "type": "形式错",
        "rule": "说的是平时的职业，不用过去式"
      },
      "is working": {
        "type": "形式错",
        "rule": "说职业习惯用一般现在时即可"
      }
    },
    "clues": [
      "三单主语 + 一般现在时 → work + s",
      "work → works"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          2,
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "Richard",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": "for an elephant center in the north of Thailand.",
        "c": "pred"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 807,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/天津中考历年真题/3.天津中考英语（2008-2025）/2015年天津市中考英语真题（空白卷）.doc · 综合填空 第 85 空；语篇抽空改编（脱首字母提示；专有缩写 TECC → an elephant center 降专名密度）"
    },
    "givenPos": "动词"
  },
  {
    "id": "b8-s2",
    "pre": "The fun ",
    "post": " when you walk into the shop.",
    "given": "start",
    "pos": "动词",
    "point": "三单（主谓一致）",
    "subPoints": [
      "一般现在时"
    ],
    "pointOptions": [
      "三单（主谓一致）",
      "一般现在时",
      "一般过去时",
      "情态动词后接原形"
    ],
    "pointHint": "The fun 是三单主语——start 加 s。",
    "icptWhy": "空格是主句的谓语，主语 The fun 是单数，when 从句说的是每次走进店里都会发生的事。想想：单数主语的现在时谓语怎么搭？",
    "answer": "starts",
    "wrong": {
      "start": {
        "type": "形式错",
        "rule": "主语 The fun 是三单，start 加 s"
      },
      "started": {
        "type": "形式错",
        "rule": "when 从句站一般现在时，主句说常例也用现在时"
      },
      "starting": {
        "type": "形式错",
        "rule": "谓语不能光站 -ing 形式"
      }
    },
    "clues": [
      "三单主语 → start + s",
      "start → starts"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          2
        ]
      }
    ],
    "parts": [
      {
        "t": "The fun",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": "when you walk into the shop.",
        "c": "pred"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 807,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/天津中考历年真题/3.天津中考英语（2008-2025）/2016年天津市中考英语真题（空白卷）.doc · 综合填空 第 83 空；语篇抽空改编（脱首字母提示；悬空主语 The wonder → The fun、restaurant → shop 降超纲密度）"
    },
    "givenPos": "动词"
  },
  {
    "id": "b8-s3",
    "pre": "Alan often ",
    "post": " for help when he is in trouble.",
    "given": "ask",
    "pos": "动词",
    "point": "三单（主谓一致）",
    "subPoints": [
      "一般现在时"
    ],
    "pointOptions": [
      "三单（主谓一致）",
      "一般现在时",
      "一般过去时",
      "情态动词后接原形"
    ],
    "pointHint": "Alan 是三单主语、often 表习惯——ask 加 s，ask for 是固定搭配。",
    "icptWhy": "空格是句子的谓语，often 说的是艾伦遇麻烦时的一贯做法，for 已站在空格后面。想想：三单主语的习惯动作怎么搭？",
    "answer": "asks",
    "wrong": {
      "ask": {
        "type": "形式错",
        "rule": "主语 Alan 是三单，ask 加 s"
      },
      "asked": {
        "type": "形式错",
        "rule": "often 表习惯，用一般现在时"
      },
      "asking": {
        "type": "形式错",
        "rule": "谓语不能光站 -ing 形式"
      }
    },
    "clues": [
      "三单主语 + often → ask + s",
      "ask → asks"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          2,
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "Alan often",
        "c": "subj",
        "label": "主语 + 频度副词"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": "for help when he is in trouble.",
        "c": "obj",
        "label": "宾语 + 时间从句"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 807,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/天津中考历年真题/3.天津中考英语（2008-2025）/2021年天津市中考英语真题（空白卷）.doc · 完成句子 第 50 题；完成句子改编（脱中文提示；答案键 asks for 的 for 留在句面，空格只考变形）"
    },
    "givenPos": "动词"
  },
  {
    "id": "b8-s4",
    "pre": "Martin often ",
    "post": " out to relax himself during holidays.",
    "given": "go",
    "pos": "动词",
    "point": "三单（主谓一致）",
    "subPoints": [
      "一般现在时"
    ],
    "pointOptions": [
      "三单（主谓一致）",
      "一般现在时",
      "一般过去时",
      "情态动词后接原形"
    ],
    "pointHint": "Martin 是三单主语、often 表习惯——go 加 es。",
    "icptWhy": "空格是句子的谓语，often 说的是马丁假期的一贯做法，out 已站在空格后面。想想：go 结尾是 o，三单怎么加？",
    "answer": "goes",
    "wrong": {
      "go": {
        "type": "形式错",
        "rule": "主语 Martin 是三单，go 加 es"
      },
      "gos": {
        "type": "拼写错",
        "rule": "go 以 o 结尾，三单加 -es：goes"
      },
      "going": {
        "type": "形式错",
        "rule": "谓语不能光站 -ing 形式"
      }
    },
    "clues": [
      "三单主语 + often → go + es",
      "go → goes"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          2,
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "Martin often",
        "c": "subj",
        "label": "主语 + 频度副词"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": "out to relax himself during holidays.",
        "c": "adv",
        "label": "状语 + 目的"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 807,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/天津中考历年真题/3.天津中考英语（2008-2025）/2025年天津市中考英语真题（空白卷）.doc · 完成句子 第 48 题；完成句子改编（脱中文提示；答案键 goes out 的 out 留在句面，空格只考变形）"
    },
    "givenPos": "动词"
  },
  {
    "id": "b8-s5",
    "pre": "Every evening my grandma ",
    "post": " through magazines at home.",
    "given": "look",
    "pos": "动词",
    "point": "三单（主谓一致）",
    "subPoints": [
      "一般现在时"
    ],
    "pointOptions": [
      "三单（主谓一致）",
      "一般现在时",
      "一般过去时",
      "情态动词后接原形"
    ],
    "pointHint": "my grandma 是三单主语、every evening 表习惯——look 加 s。",
    "icptWhy": "空格是句子的谓语，every evening 说的是奶奶每天傍晚的老习惯，through 已站在空格后面。想想：三单主语的习惯动作怎么搭？",
    "answer": "looks",
    "wrong": {
      "look": {
        "type": "形式错",
        "rule": "主语 grandma 是三单，look 加 s"
      },
      "looked": {
        "type": "形式错",
        "rule": "every evening 表习惯，用一般现在时"
      },
      "looking": {
        "type": "形式错",
        "rule": "谓语不能光站 -ing 形式"
      }
    },
    "clues": [
      "三单主语 + every evening → look + s",
      "look → looks"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          2,
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "Every evening my grandma",
        "c": "subj",
        "label": "时间状语 + 主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": "through magazines at home.",
        "c": "adv",
        "label": "介词短语 + 地点"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 807,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/天津中考历年真题/3.天津中考英语（2008-2025）/2008年天津市中考英语真题及答案.doc · 完成句子 第 66 题；完成句子改编（脱中文提示；答案键印作 look through 漏三单 s，以语法为准空格考 looks，through 留在句面）"
    },
    "givenPos": "动词"
  },
  {
    "id": "b8-n1",
    "pre": "The government and car makers are ",
    "post": " together to develop safe, cheap and useful electric cars.",
    "given": "work",
    "pos": "动词",
    "point": "现在进行时",
    "pointOptions": [
      "现在进行时",
      "一般现在时",
      "一般过去时",
      "过去进行时"
    ],
    "pointHint": "are + doing 构成现在进行时——work 用 -ing 形式。",
    "icptWhy": "空格站在 are 后面，说的是政府和车厂眼下正一起做的事。想想：are 后面的动词站成什么样？",
    "answer": "working",
    "wrong": {
      "work": {
        "type": "形式错",
        "rule": "are 后面动词加 -ing"
      },
      "works": {
        "type": "形式错",
        "rule": "are 后面不用三单，站 -ing"
      },
      "worked": {
        "type": "形式错",
        "rule": "说的是眼下的合作，不是过去"
      }
    },
    "clues": [
      "are + doing → 现在进行时",
      "work → working"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "The government and car makers are",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": "together to develop safe, cheap and useful electric cars.",
        "c": "adv",
        "label": "状语 + 目的"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 808,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/天津中考历年真题/3.天津中考英语（2008-2025）/2021年天津市中考英语真题（空白卷）.doc · 综合填空 第 65 空；语篇抽空改编（脱首字母提示，原句自足）"
    },
    "givenPos": "动词"
  },
  {
    "id": "b8-n2",
    "pre": "We are ",
    "post": " down the days to the end of this tour.",
    "given": "count",
    "pos": "动词",
    "point": "现在进行时",
    "pointOptions": [
      "现在进行时",
      "一般现在时",
      "一般过去时",
      "过去进行时"
    ],
    "pointHint": "are + doing 现在进行时——count 变 -ing，count down 是固定短语。",
    "icptWhy": "空格站在 are 后面，说的是我们此刻正在做的事，down 已站在空格后面。想想：are 后面的动词站成什么样？",
    "answer": "counting",
    "wrong": {
      "count": {
        "type": "形式错",
        "rule": "are 后面动词加 -ing"
      },
      "counts": {
        "type": "形式错",
        "rule": "are 后面不用三单"
      },
      "counted": {
        "type": "形式错",
        "rule": "are + counted 不成立，进行体站 -ing"
      }
    },
    "clues": [
      "are + doing → 现在进行时",
      "count → counting"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "We are",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": "down the days to the end of this tour.",
        "c": "obj",
        "label": "宾语"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 808,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/天津中考历年真题/3.天津中考英语（2008-2025）/2018年天津市中考英语真题（空白卷）.doc · 完成句子 第 48 题；完成句子改编（脱中文提示；答案键 counting down 的 down 留在句面，空格只考变形）"
    },
    "givenPos": "动词"
  },
  {
    "id": "b8-cmp1",
    "pre": "It is ",
    "post": " to smile than to show unhappiness.",
    "given": "easy",
    "pos": "形容词",
    "point": "比较级",
    "pointOptions": [
      "比较级",
      "最高级",
      "形容词变副词",
      "系动词后接形容词"
    ],
    "pointHint": "than 把微笑和不开心放两边比——easy 的比较级怎么拼（词尾 y 呢）？",
    "icptWhy": "空格站在 is 后面说明微笑这件事，than 又把两个动作放了左右两边。想想：两边相比时 easy 该站哪一形？",
    "answer": "easier",
    "wrong": {
      "easy": {
        "type": "形式错",
        "rule": "than 两边相比，用比较级 easier"
      },
      "easiest": {
        "type": "形式错",
        "rule": "两者相比用比较级，不用最高级"
      },
      "more easy": {
        "type": "拼写错",
        "rule": "easy 是单音节词，比较级变 y 为 i 加 -er"
      }
    },
    "clues": [
      "than → 比较级",
      "easy → easier（变 y 为 i）"
    ],
    "cheatRefs": [
      {
        "g": "形容词",
        "rows": [
          2
        ]
      }
    ],
    "parts": [
      {
        "t": "It is",
        "c": "pred",
        "label": "形式主语句型"
      },
      {
        "blank": true,
        "label": "表语位置"
      },
      {
        "t": "to smile than to show unhappiness.",
        "c": "obj",
        "label": "比较的两端"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 809,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/天津中考历年真题/3.天津中考英语（2008-2025）/2023年天津市中考英语真题（空白卷）.doc · 综合填空 第 58 空；语篇抽空改编（脱首字母提示；去语篇承接词 First，原句自足）"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b8-cmp2",
    "pre": "The towns became ",
    "post": " than before.",
    "given": "large",
    "pos": "形容词",
    "point": "比较级",
    "pointOptions": [
      "比较级",
      "最高级",
      "形容词变副词",
      "系动词后接形容词"
    ],
    "pointHint": "than before 把现在和过去比——large 的比较级怎么拼（词尾 e 呢）？",
    "icptWhy": "空格站在 became 后面说明城镇的变化，than before 又把今昔放在两边。想想：今昔相比时 large 该站哪一形？",
    "answer": "larger",
    "wrong": {
      "large": {
        "type": "形式错",
        "rule": "than before 今昔相比，用比较级 larger"
      },
      "largest": {
        "type": "形式错",
        "rule": "两者相比用比较级，不用最高级"
      },
      "more large": {
        "type": "拼写错",
        "rule": "large 是单音节词，比较级去 e 加 -r"
      }
    },
    "clues": [
      "than → 比较级",
      "large → larger"
    ],
    "cheatRefs": [
      {
        "g": "形容词",
        "rows": [
          2
        ]
      }
    ],
    "parts": [
      {
        "t": "The towns became",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "表语位置"
      },
      {
        "t": "than before.",
        "c": "pred"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 809,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/天津中考历年真题/3.天津中考英语（2008-2025）/2024年天津市中考英语真题（空白卷）.doc · 综合填空 第 65 空；语篇抽空改编（脱首字母提示；主语 Their groups → The towns 补出自足指代、as 从句截去）"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b8-i1",
    "pre": "Some lazy people don't care about ",
    "post": " things right or getting things done on time.",
    "given": "do",
    "pos": "动词",
    "point": "介词后 doing",
    "pointOptions": [
      "介词后 doing",
      "不定式作宾语",
      "动名词作宾语",
      "情态动词后接原形"
    ],
    "pointHint": "about 是介词——介词后面的动词要用什么形式？与并列的 getting 同构，do 要怎么变？",
    "icptWhy": "空格站在介词 about 后面，说的是懒人不在乎做好的那些事，后面还并列着一个 getting。想想：介词后面的动作，该站成什么样？",
    "answer": "doing",
    "wrong": {
      "do": {
        "type": "形式错",
        "rule": "介词 about 后面接 doing"
      },
      "did": {
        "type": "形式错",
        "rule": "介词后面不接过去式，站 -ing"
      },
      "to do": {
        "type": "形式错",
        "rule": "about 是介词不是不定式标志，后面站 -ing"
      }
    },
    "clues": [
      "介词 about + doing（与 getting 并列同构）",
      "do → doing"
    ],
    "cheatRefs": [
      {
        "g": "非谓语",
        "rows": [
          2
        ]
      }
    ],
    "parts": [
      {
        "t": "Some lazy people don't care about",
        "c": "pred",
        "label": "主语 + 谓语"
      },
      {
        "blank": true,
        "label": "介词宾语位置"
      },
      {
        "t": "things right or getting things done on time.",
        "c": "obj",
        "label": "宾语 + 并列成分"
      }
    ],
    "hard": true,
    "difficulty": "中考",
    "variantGroup": 810,
    "source": {
      "kind": "真题",
      "ref": "raw/天津中考真题/天津中考历年真题/3.天津中考英语（2008-2025）/2010年天津市中考英语真题及答案.doc · 综合填空 第 88 空；语篇抽空改编（脱首字母提示；主语 They 补出 Some lazy people，原句自足）"
    },
    "diagram": {
      "subj": "some lazy people",
      "blank": "doing",
      "blankLabel": "介词宾语位置（about + doing）",
      "why": "空格站在介词 about 后面作它的宾语——动词站 -ing 形式，与并列的 getting 同构互证：do → doing。"
    },
    "givenPos": "动词"
  },
  {
    "id": "b9-pp1",
    "pre": "These photos ",
    "post": " by my father ten years ago.",
    "given": "take",
    "pos": "动词",
    "point": "过去分词（被动 / 完成）",
    "pointOptions": [
      "过去分词（被动 / 完成）",
      "一般过去时",
      "现在进行时",
      "情态动词后接原形"
    ],
    "pointHint": "photos 与 take 是被动关系（照片是\"被拍\"的），ten years ago 定了过去——be 的过去式 + 过去分词。",
    "icptWhy": "空格在主语 <b>These photos</b> 后面充当<b>谓语</b>，句末 by my father 点明了动作的执行者。想想：主语是动作的承受者时，谓语该是什么结构？",
    "answer": "were taken",
    "wrong": {
      "took": {
        "type": "形式错",
        "rule": "photos 与 take 是被动关系（照片被人拍），要用被动语态"
      },
      "was taken": {
        "type": "形式错",
        "rule": "photos 是复数，be 动词要用 were"
      },
      "were taking": {
        "type": "形式错",
        "rule": "这是被动关系，不用进行时"
      }
    },
    "clues": [
      "photos 是\"被拍\"的 → 被动 be + done",
      "ten years ago → 一般过去时 → were taken"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          6,
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "These photos",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": "by my father ten years ago.",
        "c": "adv",
        "label": "by 短语"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 901,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b9-pp2",
    "pre": "A new library ",
    "post": " in our school last year.",
    "given": "build",
    "pos": "动词",
    "point": "过去分词（被动 / 完成）",
    "pointOptions": [
      "过去分词（被动 / 完成）",
      "一般过去时",
      "现在进行时",
      "情态动词后接原形"
    ],
    "pointHint": "library 是\"被建\"的，last year 定了过去——was + built（build 的过去分词）。",
    "icptWhy": "空格在主语 <b>A new library</b> 后面充当<b>谓语</b>。想想：图书馆自己不会\"建造\"，主语是动作的承受者时，谓语该怎么搭？",
    "answer": "was built",
    "wrong": {
      "built": {
        "type": "拼写错",
        "rule": "漏了 be 动词：被动语态要 be + 过去分词"
      },
      "was building": {
        "type": "形式错",
        "rule": "图书馆是被建的，这是被动关系，不用进行时"
      },
      "is built": {
        "type": "形式错",
        "rule": "last year 是过去时间，要用过去时的被动"
      }
    },
    "clues": [
      "library 与 build 是被动关系 → be + built",
      "last year → 一般过去时 → was built"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          6,
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "A new library",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "空格"
      },
      {
        "t": "in our school last year.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 902,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b9-pp3",
    "pre": "I have already ",
    "post": " my homework.",
    "given": "finish",
    "pos": "动词",
    "point": "过去分词（被动 / 完成）",
    "pointOptions": [
      "过去分词（被动 / 完成）",
      "一般过去时",
      "现在进行时",
      "情态动词后接原形"
    ],
    "pointHint": "have 后面站过去分词——\"已经做完\"作业了。",
    "icptWhy": "空格跟在 <b>have</b> 后面——have 已经站在谓语位置，空格里的动作跟它一起构成完成时。想想：have 后面该站着动词的哪一种形式？",
    "answer": "finished",
    "wrong": {
      "finish": {
        "type": "形式错",
        "rule": "have 后面接过去分词，构成完成时"
      },
      "finishing": {
        "type": "形式错",
        "rule": "完成时里不用 -ing 形式"
      },
      "did": {
        "type": "形式错",
        "rule": "have 后面不接过去式"
      }
    },
    "clues": [
      "have + 过去分词 → 完成时",
      "finish → finished"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          6
        ]
      }
    ],
    "parts": [
      {
        "t": "I have already",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "空格"
      },
      {
        "t": "my homework.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 903,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b9-pp4",
    "pre": "The Great Wall ",
    "post": " by many foreign visitors every year.",
    "given": "visit",
    "pos": "动词",
    "point": "过去分词（被动 / 完成）",
    "pointOptions": [
      "过去分词（被动 / 完成）",
      "一般过去时",
      "现在进行时",
      "情态动词后接原形"
    ],
    "pointHint": "长城是\"被参观\"的，every year 是现在的习惯——is + visited。",
    "icptWhy": "空格在主语 <b>The Great Wall</b> 后面充当<b>谓语</b>，by many foreign visitors 点出动作执行者。想想：主语是动作的承受者、时间又是 every year 时，谓语该是什么结构？",
    "answer": "is visited",
    "wrong": {
      "visits": {
        "type": "形式错",
        "rule": "长城与 visit 是被动关系（被人参观），要用被动语态"
      },
      "is visiting": {
        "type": "形式错",
        "rule": "这是被动关系，不用进行时"
      },
      "visited": {
        "type": "拼写错",
        "rule": "漏了 be 动词：被动语态要 be + 过去分词"
      }
    },
    "clues": [
      "长城是被参观的 → 被动 be + done",
      "every year → 一般现在时 → is + visited"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          6
        ]
      }
    ],
    "parts": [
      {
        "t": "The Great Wall",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "空格"
      },
      {
        "t": "by many foreign visitors every year.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 904,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b9-fut1",
    "pre": "There ",
    "post": " a basketball match on TV tonight.",
    "given": "be",
    "pos": "动词",
    "point": "一般将来时",
    "pointOptions": [
      "一般将来时",
      "一般现在时",
      "一般过去时",
      "情态动词后接原形"
    ],
    "pointHint": "tonight 是还没发生的时间——There be 句型搬进将来时：加上哪个助动词？be 怎么放？",
    "icptWhy": "空格是 <b>There be</b> 句型的谓语位置，tonight 把这件事放在了还没发生的时间里。想想：will 后面的 be 该保持什么样子？",
    "answer": "will be",
    "wrong": {
      "is": {
        "type": "形式错",
        "rule": "tonight 是将来时间，要用一般将来时"
      },
      "will is": {
        "type": "拼写错",
        "rule": "will 后面接动词原形 be：will be"
      },
      "was": {
        "type": "形式错",
        "rule": "tonight 是将来时间，不用过去时"
      }
    },
    "clues": [
      "tonight → 一般将来时",
      "will + be 原形 → will be"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          4
        ]
      }
    ],
    "parts": [
      {
        "t": "There",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "空格"
      },
      {
        "t": "a basketball match on TV tonight.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 905,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b9-fut2",
    "pre": "Look at the dark clouds in the sky. It ",
    "post": " soon.",
    "given": "rain",
    "pos": "动词",
    "point": "一般将来时",
    "pointOptions": [
      "一般将来时",
      "一般现在时",
      "一般过去时",
      "情态动词后接原形"
    ],
    "pointHint": "乌云密布——眼看就要下雨，用 be going to 表示\"有迹象、马上要发生\"。",
    "icptWhy": "空格在主语 <b>It</b> 后面充当<b>谓语</b>，dark clouds 是判断的依据。想想：有迹象表明马上要发生的事，常用什么结构来说？",
    "answer": "is going to rain",
    "wrong": {
      "rains": {
        "type": "形式错",
        "rule": "眼看就要下雨是将来的事，要用 be going to 结构"
      },
      "is going to raining": {
        "type": "拼写错",
        "rule": "going to 后面接动词原形：going to rain"
      },
      "will raining": {
        "type": "拼写错",
        "rule": "will 后面接动词原形：will rain"
      }
    },
    "clues": [
      "有迹象（乌云密布）→ be going to do",
      "It 三单 → is going to rain"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          4
        ]
      }
    ],
    "parts": [
      {
        "t": "Look at the dark clouds in the sky. It",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "空格"
      },
      {
        "t": "soon.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 906,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b9-fut3",
    "pre": "—What are your plans for the summer holiday?—I ",
    "post": " with them for two weeks.",
    "given": "stay",
    "pos": "动词",
    "point": "一般将来时",
    "pointOptions": [
      "一般将来时",
      "一般现在时",
      "一般过去时",
      "情态动词后接原形"
    ],
    "pointHint": "问句问的是 holiday plans——事先打算好的安排，用 be going to。",
    "icptWhy": "空格在主语 <b>I</b> 后面充当<b>谓语</b>，问句问的是 holiday plans——事先的打算。想想：打算好要做的事，常用什么结构？",
    "answer": "am going to stay",
    "wrong": {
      "stay": {
        "type": "形式错",
        "rule": "plans 是将来的安排，要用将来时"
      },
      "stayed": {
        "type": "形式错",
        "rule": "假期还没开始，不用过去时"
      },
      "am going to staying": {
        "type": "拼写错",
        "rule": "going to 后面接动词原形：going to stay"
      }
    },
    "clues": [
      "假期安排（事先打算）→ be going to do",
      "I → am going to stay"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          4
        ]
      }
    ],
    "parts": [
      {
        "t": "—What are your plans for the summer holiday?—I",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "空格"
      },
      {
        "t": "with them for two weeks.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 907,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b9-fut4",
    "pre": "Tom says he ",
    "post": " me with my maths this weekend.",
    "given": "help",
    "pos": "动词",
    "point": "一般将来时",
    "pointOptions": [
      "一般将来时",
      "一般现在时",
      "一般过去时",
      "情态动词后接原形"
    ],
    "pointHint": "this weekend 是还没到来的时间——will + 动词原形。",
    "icptWhy": "空格在主语 <b>he</b> 后面充当<b>谓语</b>，this weekend 把动作放在了将来。想想：表示\"到时候会做\"，动词前常加什么？",
    "answer": "will help",
    "wrong": {
      "helps": {
        "type": "形式错",
        "rule": "this weekend 是将来时间，要用一般将来时"
      },
      "helped": {
        "type": "形式错",
        "rule": "周末还没到，不用过去时"
      },
      "will helps": {
        "type": "拼写错",
        "rule": "will 后面接动词原形：will help"
      }
    },
    "clues": [
      "this weekend → 一般将来时",
      "will + help 原形 → will help"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          4
        ]
      }
    ],
    "parts": [
      {
        "t": "Tom says he",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "空格"
      },
      {
        "t": "me with my maths this weekend.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 908,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b9-der1",
    "pre": "Mo Yan is a famous ",
    "post": ". He has written many good books.",
    "given": "write",
    "pos": "名词",
    "point": "派生（名词↔动词↔形容词）",
    "pointOptions": [
      "派生（名词↔动词↔形容词）",
      "形容词变副词",
      "单复数（不规则）",
      "系动词后接形容词"
    ],
    "pointHint": "空格在 a famous 后面站中心词，指\"写书的人\"——write 加 -er 变名词。",
    "icptWhy": "空格跟在 <b>a famous</b> 后面——famous 是形容词，它后面的词是这句话要说明的中心，指\"写书的人\"。想想：动词 write 要变成指\"人\"的名词，该走哪条派生路？",
    "answer": "writer",
    "wrong": {
      "write": {
        "type": "形式错",
        "rule": "a famous 后面要站名词中心词，write 要变成名词"
      },
      "writing": {
        "type": "形式错",
        "rule": "这里指\"写书的人\"，不用 -ing 形式"
      },
      "written": {
        "type": "形式错",
        "rule": "written 是过去分词，不能指\"人\""
      }
    },
    "clues": [
      "指\"写书的人\" → 动词变名词",
      "write → writer（加 -er）"
    ],
    "cheatRefs": [
      {
        "g": "词性转换",
        "rows": [
          1
        ]
      }
    ],
    "parts": [
      {
        "t": "Mo Yan is a famous",
        "c": "pred",
        "label": "主系表"
      },
      {
        "blank": true,
        "label": "表语中心词"
      },
      {
        "t": ". He has written many good books.",
        "c": "pred",
        "label": "补充说明"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 909,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b9-der2",
    "pre": "Reading is good for the healthy ",
    "post": " of children.",
    "given": "develop",
    "pos": "名词",
    "point": "派生（名词↔动词↔形容词）",
    "pointOptions": [
      "派生（名词↔动词↔形容词）",
      "形容词变副词",
      "单复数（不规则）",
      "系动词后接形容词"
    ],
    "pointHint": "空格在形容词 healthy 后面站中心词——\"发展\"，develop 加 -ment 变名词。",
    "icptWhy": "空格跟在形容词 <b>healthy</b> 后面——形容词修饰的正是这个空格里的中心词。想想：形容词后面该站着什么词性的词？develop 变名词怎么拼？",
    "answer": "development",
    "wrong": {
      "develop": {
        "type": "形式错",
        "rule": "healthy 后面要站名词，develop 要变成名词"
      },
      "developing": {
        "type": "形式错",
        "rule": "这里指\"发展\"这件事本身，用 -ment 名词"
      },
      "developed": {
        "type": "形式错",
        "rule": "过去分词不作这句话的中心词"
      }
    },
    "clues": [
      "healthy 后面接名词中心词",
      "develop → development（直接加 -ment）"
    ],
    "cheatRefs": [
      {
        "g": "词性转换",
        "rows": [
          1
        ]
      }
    ],
    "parts": [
      {
        "t": "Reading is good for the healthy",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "空格"
      },
      {
        "t": "of children.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 910,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b9-der3",
    "pre": "We are proud of the ",
    "post": " of our country in recent years.",
    "given": "develop",
    "pos": "名词",
    "point": "派生（名词↔动词↔形容词）",
    "pointOptions": [
      "派生（名词↔动词↔形容词）",
      "形容词变副词",
      "单复数（不规则）",
      "系动词后接形容词"
    ],
    "pointHint": "the 空格 of our country 中间站名词中心词——\"发展\"，develop 加 -ment 变名词。",
    "icptWhy": "空格前面是 <b>the</b>、后面跟着 of science——\"the + 空格 + of\" 结构里，空格要站一个名词中心词。想想：动词 develop 变名词，该加什么后缀？",
    "answer": "development",
    "wrong": {
      "develop": {
        "type": "形式错",
        "rule": "the 后面要站名词，develop 要变成名词"
      },
      "developing": {
        "type": "形式错",
        "rule": "这里指\"发展\"这件事本身，用 -ment 名词"
      },
      "developed": {
        "type": "形式错",
        "rule": "过去分词不作这句话的中心名词"
      }
    },
    "clues": [
      "the + 名词 + of → develop 变名词",
      "develop → development（加 -ment）"
    ],
    "cheatRefs": [
      {
        "g": "词性转换",
        "rows": [
          1
        ]
      }
    ],
    "parts": [
      {
        "t": "We are proud of the",
        "c": "pred",
        "label": "状语"
      },
      {
        "blank": true,
        "label": "名词中心词"
      },
      {
        "t": "of our country in recent years.",
        "c": "adv",
        "label": "of 短语 + 主句"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 911,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b9-der4",
    "pre": "It is ",
    "post": " to swim in the river alone.",
    "given": "danger",
    "pos": "形容词",
    "point": "派生（名词↔动词↔形容词）",
    "pointOptions": [
      "派生（名词↔动词↔形容词）",
      "形容词变副词",
      "单复数（不规则）",
      "系动词后接形容词"
    ],
    "pointHint": "It is + 形容词 + to do 句型——空格站表语，说明\"危险\"。danger 加 -ous 变形容词。",
    "icptWhy": "空格紧跟在 <b>It is</b> 后面，后面又接 to swim——这个句型里空格站在表语位置，说明游泳\"怎么样\"。想想：名词 danger 变成说明性质的词，该怎么变？",
    "answer": "dangerous",
    "wrong": {
      "danger": {
        "type": "形式错",
        "rule": "It is 后面要说明\"什么样的\"，danger 要变成形容词"
      },
      "dangers": {
        "type": "形式错",
        "rule": "这里不用复数名词作表语"
      },
      "dangerously": {
        "type": "形式错",
        "rule": "这里作表语说明性质，不用副词"
      }
    },
    "clues": [
      "It is + 表语 + to do → 用形容词",
      "danger → dangerous（加 -ous）"
    ],
    "cheatRefs": [
      {
        "g": "词性转换",
        "rows": [
          0
        ]
      }
    ],
    "parts": [
      {
        "t": "It is",
        "c": "pred",
        "label": "主系表"
      },
      {
        "blank": true,
        "label": "表语位置"
      },
      {
        "t": "to swim in the river alone.",
        "c": "pred",
        "label": "真正主语"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 912,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "名词"
  },
  {
    "id": "b9-irp1",
    "pre": "How many ",
    "post": " doctors are there in that hospital?",
    "given": "woman",
    "pos": "名词",
    "point": "单复数（不规则）",
    "pointOptions": [
      "单复数（不规则）",
      "单复数（规则）",
      "所有格 · 's/of",
      "派生（名词↔动词↔形容词）"
    ],
    "pointHint": "woman 修饰复数 doctors 时也要用复数形——woman 的复数是不规则变化，怎么拼？",
    "icptWhy": "空格在 <b>How many</b> 后面——many 修饰可数名词复数；空格修饰 doctors，跟着一起变复数。想想：woman 的复数怎么拼？",
    "answer": "women",
    "wrong": {
      "womans": {
        "type": "拼写错",
        "rule": "woman 的复数是不规则的：women，不是 womans"
      },
      "woman": {
        "type": "形式错",
        "rule": "How many 后面接复数；修饰复数 doctors 也要用复数形"
      },
      "womens": {
        "type": "拼写错",
        "rule": "women 本身已是复数，不再加 s"
      }
    },
    "clues": [
      "How many → 复数",
      "woman → women（不规则复数，修饰复数名词时也用它）"
    ],
    "cheatRefs": [
      {
        "g": "名词",
        "rows": [
          4,
          7
        ]
      }
    ],
    "parts": [
      {
        "t": "How many",
        "c": "attrib",
        "label": "定语"
      },
      {
        "blank": true,
        "label": "定语（复数）"
      },
      {
        "t": "doctors are there in that hospital?",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 913,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "名词"
  },
  {
    "id": "b9-irp2",
    "pre": "Brush your ",
    "post": " twice a day to keep them white and strong.",
    "given": "tooth",
    "pos": "名词",
    "point": "单复数（不规则）",
    "pointOptions": [
      "单复数（不规则）",
      "单复数（规则）",
      "所有格 · 's/of",
      "派生（名词↔动词↔形容词）"
    ],
    "pointHint": "句末的 them 指的是刷牙的对象——不止一颗，tooth 的复数是不规则变化，怎么拼？",
    "icptWhy": "空格是 <b>Brush</b> 这个动作的承受对象，句末 <b>them</b> 指代它——不止一颗牙。想想：tooth 的复数怎么拼？",
    "answer": "teeth",
    "wrong": {
      "tooths": {
        "type": "拼写错",
        "rule": "tooth 的复数是不规则的：teeth"
      },
      "teeths": {
        "type": "拼写错",
        "rule": "teeth 本身已是复数，不再加 s"
      },
      "tooth": {
        "type": "形式错",
        "rule": "后面的 them 指复数——不止一颗牙"
      }
    },
    "clues": [
      "them 指代刷牙对象 → 复数",
      "tooth → teeth（不规则复数）"
    ],
    "cheatRefs": [
      {
        "g": "名词",
        "rows": [
          7
        ]
      }
    ],
    "parts": [
      {
        "t": "Brush your",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "宾语中心词"
      },
      {
        "t": "twice a day to keep them white and strong.",
        "c": "adv",
        "label": "目的状语"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 914,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "名词"
  },
  {
    "id": "b9-irp3",
    "pre": "How many ",
    "post": " are there in your family?",
    "given": "person",
    "pos": "名词",
    "point": "单复数（不规则）",
    "pointOptions": [
      "单复数（不规则）",
      "单复数（规则）",
      "所有格 · 's/of",
      "派生（名词↔动词↔形容词）"
    ],
    "pointHint": "How many 后面接复数——person 的复数是特殊形式，怎么拼？",
    "icptWhy": "空格跟在 <b>How many</b> 后面——many 修饰可数名词复数，空格是 there be 句型的真正主语。想想：person 的复数是什么？",
    "answer": "people",
    "wrong": {
      "peoples": {
        "type": "拼写错",
        "rule": "people 本身已是复数，不再加 s"
      },
      "person": {
        "type": "形式错",
        "rule": "How many 后面接复数名词"
      }
    },
    "clues": [
      "How many → 复数名词",
      "person → people（特殊复数）"
    ],
    "cheatRefs": [
      {
        "g": "名词",
        "rows": [
          4,
          7
        ]
      }
    ],
    "parts": [
      {
        "t": "How many",
        "c": "attrib",
        "label": "引导词"
      },
      {
        "blank": true,
        "label": "真正主语"
      },
      {
        "t": "are there in your family?",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 915,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "名词"
  },
  {
    "id": "b9-pre1",
    "pre": "Listen! The girl over there ",
    "post": " an English song.",
    "given": "sing",
    "pos": "动词",
    "point": "现在进行时",
    "pointOptions": [
      "现在进行时",
      "一般现在时",
      "过去进行时",
      "一般将来时"
    ],
    "pointHint": "Listen! 提示此刻正在发生；the girl 是单数 → is + singing。",
    "icptWhy": "空格在主语 <b>The girl</b> 后面充当<b>谓语</b>，句首的 Listen! 把动作拉到了此刻。想想：正在发生的动作，谓语该是什么结构？",
    "answer": "is singing",
    "wrong": {
      "sings": {
        "type": "形式错",
        "rule": "Listen! 提示动作正在发生，要用进行时"
      },
      "singing": {
        "type": "形式错",
        "rule": "进行时里缺 be 动词搭伴，不能只用 -ing 形式"
      },
      "sang": {
        "type": "形式错",
        "rule": "听见的歌声是此刻正在唱的，不用过去时"
      }
    },
    "clues": [
      "Listen! → 现在进行时",
      "the girl 单数 → is + singing"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "Listen! The girl over there",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "空格"
      },
      {
        "t": "an English song.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 916,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b9-pre2",
    "pre": "—Where is Tom?—He ",
    "post": " his bike in the garden.",
    "given": "wash",
    "pos": "动词",
    "point": "现在进行时",
    "pointOptions": [
      "现在进行时",
      "一般现在时",
      "过去进行时",
      "一般将来时"
    ],
    "pointHint": "答句说的是 Tom 此刻正在做的事——is + washing。",
    "icptWhy": "空格在主语 <b>He</b> 后面充当<b>谓语</b>，问句问\"在哪\"，答句说的正是他此刻在做的事。想想：回答\"正在做什么\"，谓语该是什么结构？",
    "answer": "is washing",
    "wrong": {
      "washes": {
        "type": "形式错",
        "rule": "答句说的是此刻正在做的事，要用进行时"
      },
      "washed": {
        "type": "形式错",
        "rule": "问的是现在在哪、在做什么，不用过去时"
      },
      "is wash": {
        "type": "拼写错",
        "rule": "进行时里动词要加 -ing：is washing"
      }
    },
    "clues": [
      "此刻正在做 → 现在进行时",
      "He 三单 → is + washing"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "—Where is Tom?—He",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "空格"
      },
      {
        "t": "his bike in the garden.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 917,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b9-pre3",
    "pre": "It's six o'clock in the evening. The Greens ",
    "post": " dinner in the kitchen.",
    "given": "cook",
    "pos": "动词",
    "point": "现在进行时",
    "pointOptions": [
      "现在进行时",
      "一般现在时",
      "过去进行时",
      "一般将来时"
    ],
    "pointHint": "The Greens 指 Green 一家人（复数），此刻正在做饭——are + cooking。",
    "icptWhy": "空格在主语 <b>The Greens</b> 后面充当<b>谓语</b>——The Greens 是\"Green 一家人\"，不是一个人。想想：正在发生、主语又是复数，谓语该是什么结构？",
    "answer": "are cooking",
    "wrong": {
      "cooks": {
        "type": "形式错",
        "rule": "The Greens 是一家人（复数），be 用 are，动词加 -ing"
      },
      "is cooking": {
        "type": "形式错",
        "rule": "The Greens 是复数（一家人），be 用 are"
      },
      "cooked": {
        "type": "形式错",
        "rule": "It's six o'clock 说的是此刻，不用过去时"
      }
    },
    "clues": [
      "此刻（六点钟）→ 现在进行时",
      "The Greens 复数 → are + cooking"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "It's six o'clock in the evening. The Greens",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "空格"
      },
      {
        "t": "dinner in the kitchen.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 918,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b9-sim1",
    "pre": "We ",
    "post": " two English classes every morning.",
    "given": "have",
    "pos": "动词",
    "point": "一般现在时",
    "pointOptions": [
      "一般现在时",
      "三单（主谓一致）",
      "一般过去时",
      "现在进行时"
    ],
    "pointHint": "every morning 是平日的习惯——一般现在时；we 是复数，动词用原形。",
    "icptWhy": "空格在主语 <b>We</b> 后面充当<b>谓语</b>，every morning 说的是每日的常规。想想：习惯性的动作、主语又是复数，谓语位置的词要变形吗？",
    "answer": "have",
    "wrong": {
      "has": {
        "type": "形式错",
        "rule": "we 是复数主语，动词用原形 have"
      },
      "had": {
        "type": "形式错",
        "rule": "every morning 是现在的习惯，不用过去时"
      },
      "having": {
        "type": "形式错",
        "rule": "这里没有 be 动词搭伴，不能用 -ing 形式"
      }
    },
    "clues": [
      "every morning → 一般现在时",
      "we 复数 → have 原形"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "We",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "空格"
      },
      {
        "t": "two English classes every morning.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 919,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b9-sim2",
    "pre": "—What ",
    "post": " those on the table?—Apples.",
    "given": "be",
    "pos": "动词",
    "point": "一般现在时",
    "pointOptions": [
      "一般现在时",
      "三单（主谓一致）",
      "一般过去时",
      "现在进行时"
    ],
    "pointHint": "问的是眼前这些东西是什么——一般现在时；those 是复数——be 该用哪个形式？",
    "icptWhy": "空格是问句的<b>谓语</b>，主语 <b>those</b> 指着桌上的东西、是复数。想想：those 后面的 be 该用哪一个？",
    "answer": "are",
    "wrong": {
      "is": {
        "type": "形式错",
        "rule": "those 是复数，be 用 are"
      },
      "was": {
        "type": "形式错",
        "rule": "问的是眼前的东西，不用过去时"
      },
      "be": {
        "type": "形式错",
        "rule": "主语 those 是复数，be 要变成 are"
      }
    },
    "clues": [
      "一般现在时（问眼前事物）",
      "those 复数 → are"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "—What",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "空格"
      },
      {
        "t": "those on the table?—Apples.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 920,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b9-sim3",
    "pre": "I ",
    "post": " lunch at school from Monday to Friday.",
    "given": "have",
    "pos": "动词",
    "point": "一般现在时",
    "pointOptions": [
      "一般现在时",
      "三单（主谓一致）",
      "一般过去时",
      "现在进行时"
    ],
    "pointHint": "from Monday to Friday 说的是每周的常规——一般现在时；I 后面动词用原形。",
    "icptWhy": "空格在主语 <b>I</b> 后面充当<b>谓语</b>，from Monday to Friday 说的是每周的固定安排。想想：主语是 I 时，一般现在时里谓语位置的词要变形吗？",
    "answer": "have",
    "wrong": {
      "has": {
        "type": "形式错",
        "rule": "主语是 I，动词用原形 have"
      },
      "had": {
        "type": "形式错",
        "rule": "说的是每周的常规，不用过去时"
      },
      "am having": {
        "type": "形式错",
        "rule": "常规安排不用进行时"
      }
    },
    "clues": [
      "from Monday to Friday → 一般现在时",
      "I → have 原形"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "I",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "空格"
      },
      {
        "t": "lunch at school from Monday to Friday.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 919,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b9-pa1",
    "pre": "—I called you at eight last night, but you didn't pick it up.—Sorry, I ",
    "post": " a shower then.",
    "given": "take",
    "pos": "动词",
    "point": "过去进行时",
    "pointOptions": [
      "过去进行时",
      "现在进行时",
      "一般过去时",
      "过去分词（被动 / 完成）"
    ],
    "pointHint": "at eight last night 是过去的一个时间点——那一刻我正在洗澡。",
    "icptWhy": "空格在主语 <b>I</b> 后面充当<b>谓语</b>，then 回指 at eight last night 那一刻。想想：过去某一刻正在进行的动作，谓语该是什么结构？",
    "answer": "was taking",
    "wrong": {
      "took": {
        "type": "形式错",
        "rule": "说的是那一刻\"正在\"洗澡，要用过去进行时"
      },
      "am taking": {
        "type": "形式错",
        "rule": "时间在 last night，不用现在进行时"
      },
      "was take": {
        "type": "拼写错",
        "rule": "过去进行时里动词加 -ing：was taking"
      }
    },
    "clues": [
      "at eight last night（过去时点）→ 过去进行时",
      "I → was + taking"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          5
        ]
      }
    ],
    "parts": [
      {
        "t": "—I called you at eight last night, but you didn't pick it up.—Sorry, I",
        "c": "pred",
        "label": "对话余部 + 主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": "a shower then.",
        "c": "obj",
        "label": "宾语 + 时点回指"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 921,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b9-pa2",
    "pre": "While my mother ",
    "post": ", I was doing my homework.",
    "given": "cook",
    "pos": "动词",
    "point": "过去进行时",
    "pointOptions": [
      "过去进行时",
      "现在进行时",
      "一般过去时",
      "过去分词（被动 / 完成）"
    ],
    "pointHint": "while 引导的从句说\"做饭正在进行的过程中\"——过去进行时。",
    "icptWhy": "空格在 <b>While</b> 引导的从句里充当从句的<b>谓语</b>——while 说的是\"做饭进行的同时\"。想想：主句动作发生时正在进行的另一件事，用什么时态？",
    "answer": "was cooking",
    "wrong": {
      "cooked": {
        "type": "形式错",
        "rule": "while 强调\"正在进行的过程中\"，用过去进行时"
      },
      "is cooking": {
        "type": "形式错",
        "rule": "主句是过去的事，从句跟着用过去进行时"
      },
      "was cook": {
        "type": "拼写错",
        "rule": "过去进行时里动词加 -ing：was cooking"
      }
    },
    "clues": [
      "while（正在进行的同时）→ 过去进行时",
      "my mother 三单 → was + cooking"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          5
        ]
      }
    ],
    "parts": [
      {
        "t": "While my mother",
        "c": "subj",
        "label": "从句主语"
      },
      {
        "blank": true,
        "label": "从句谓语位置"
      },
      {
        "t": ", I was doing my homework.",
        "c": "pred",
        "label": "主句"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 922,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b9-pa3",
    "pre": "They ",
    "post": " for the school bus when it began to rain.",
    "given": "wait",
    "pos": "动词",
    "point": "过去进行时",
    "pointOptions": [
      "过去进行时",
      "现在进行时",
      "一般过去时",
      "过去分词（被动 / 完成）"
    ],
    "pointHint": "when it began to rain——雨下起来那一刻，他们正在等车。",
    "icptWhy": "空格在主语 <b>They</b> 后面充当<b>谓语</b>，when 从句点出了\"雨下起来\"那一刻。想想：过去某刻正在进行的动作，主语又是复数，谓语该是什么结构？",
    "answer": "were waiting",
    "wrong": {
      "waited": {
        "type": "形式错",
        "rule": "when 从句点的是那一刻正在进行的动作，用过去进行时"
      },
      "are waiting": {
        "type": "形式错",
        "rule": "began 是过去的事，不用现在进行时"
      },
      "were wait": {
        "type": "拼写错",
        "rule": "过去进行时里动词加 -ing：were waiting"
      }
    },
    "clues": [
      "when it began to rain（过去时点）→ 过去进行时",
      "They 复数 → were + waiting"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          5
        ]
      }
    ],
    "parts": [
      {
        "t": "They",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "空格"
      },
      {
        "t": "for the school bus when it began to rain.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 923,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b9-inf1",
    "pre": "The Greens decided ",
    "post": " to Dalian for the summer holiday.",
    "given": "move",
    "pos": "动词",
    "point": "不定式作宾语",
    "pointOptions": [
      "不定式作宾语",
      "动名词作宾语",
      "情态动词后接原形",
      "介词后 doing"
    ],
    "pointHint": "decide 后面接带 to 的不定式作宾语——\"决定搬到\"大连。",
    "icptWhy": "空格跟在 <b>decided</b> 后面——decided 已是谓语，空格是它安排的另一个动作，作<b>宾语</b>。想想：decide 这类动词后面安排动作时，常用什么形式？",
    "answer": "to move",
    "wrong": {
      "move": {
        "type": "形式错",
        "rule": "decide 后面接带 to 的不定式：decide to do"
      },
      "moving": {
        "type": "形式错",
        "rule": "decide 后面不接 doing，接 to do"
      },
      "moved": {
        "type": "形式错",
        "rule": "不定式不作过去式"
      }
    },
    "clues": [
      "decide → decide to do（不定式作宾语）",
      "decided to move to Dalian"
    ],
    "cheatRefs": [
      {
        "g": "非谓语",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "The Greens decided",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "宾语位置"
      },
      {
        "t": "to Dalian for the summer holiday.",
        "c": "adv",
        "label": "目的 + 时间"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 924,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b9-inf2",
    "pre": "The children are hoping ",
    "post": " snow before the Spring Festival.",
    "given": "see",
    "pos": "动词",
    "point": "不定式作宾语",
    "pointOptions": [
      "不定式作宾语",
      "动名词作宾语",
      "情态动词后接原形",
      "介词后 doing"
    ],
    "pointHint": "hope 后面接带 to 的不定式作宾语——\"盼着看到\"雪。",
    "icptWhy": "空格跟在 <b>hoping</b> 后面——hope 已是谓语的核心，空格是它盼着的另一件事，作<b>宾语</b>。想想：hope 后面安排动作时，常用什么形式？",
    "answer": "to see",
    "wrong": {
      "see": {
        "type": "形式错",
        "rule": "hope 后面接带 to 的不定式：hope to do"
      },
      "seeing": {
        "type": "形式错",
        "rule": "hope 后面不接 doing，接 to do"
      },
      "saw": {
        "type": "形式错",
        "rule": "盼的是还没发生的事，不用过去式"
      }
    },
    "clues": [
      "hope → hope to do（不定式作宾语）",
      "hoping to see snow"
    ],
    "cheatRefs": [
      {
        "g": "非谓语",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "The children are hoping",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "空格"
      },
      {
        "t": "snow before the Spring Festival.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 925,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b9-inf3",
    "pre": "Our teacher often tells us ",
    "post": " more English after class.",
    "given": "speak",
    "pos": "动词",
    "point": "不定式作宾语",
    "pointOptions": [
      "不定式作宾语",
      "动名词作宾语",
      "情态动词后接原形",
      "介词后 doing"
    ],
    "pointHint": "tell sb to do sth——\"叫我们多说英语\"，空格站不定式。",
    "icptWhy": "空格前面是 <b>tells us</b>——\"叫某人做某事\"的结构里，空格是那个被安排的动作。想想：tell sb 后面安排动作，用什么形式开头？",
    "answer": "to speak",
    "wrong": {
      "speak": {
        "type": "形式错",
        "rule": "tell sb to do sth：要加 to"
      },
      "speaking": {
        "type": "形式错",
        "rule": "tell sb 后面不接 doing，接 to do"
      },
      "spoke": {
        "type": "形式错",
        "rule": "often 说的是常规，也不是过去的事"
      }
    },
    "clues": [
      "tell sb to do sth → to speak",
      "tell us to speak more English"
    ],
    "cheatRefs": [
      {
        "g": "非谓语",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "Our teacher often tells us",
        "c": "pred",
        "label": "谓语 + 宾语"
      },
      {
        "blank": true,
        "label": "宾补位置"
      },
      {
        "t": "more English after class.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 926,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b9-adv1",
    "pre": "It is ",
    "post": " impossible to finish so much work in one day.",
    "given": "near",
    "pos": "副词",
    "point": "形容词变副词",
    "pointOptions": [
      "形容词变副词",
      "修饰实义动词",
      "副词比较级 / 最高级",
      "系动词后接形容词"
    ],
    "pointHint": "空格修饰的是形容词 impossible（\"几乎不可能\"的程度）——near 加 -ly 变副词。",
    "icptWhy": "空格紧跟在 <b>It is</b> 后面，但它修饰的不是主语——它说明的是后面 impossible 的程度。想想：修饰形容词该是什么词性的词？",
    "answer": "nearly",
    "wrong": {
      "near": {
        "type": "形式错",
        "rule": "修饰形容词 impossible 要用副词：near → nearly"
      },
      "nearlier": {
        "type": "拼写错",
        "rule": "near 变副词直接加 -ly：nearly，不是比较级"
      },
      "nearness": {
        "type": "形式错",
        "rule": "-ness 变出的是名词，这里要修饰形容词"
      }
    },
    "clues": [
      "修饰形容词 impossible → 副词",
      "near → nearly（直加 -ly）"
    ],
    "cheatRefs": [
      {
        "g": "副词",
        "rows": [
          0
        ]
      }
    ],
    "parts": [
      {
        "t": "It is",
        "c": "pred",
        "label": "主系表"
      },
      {
        "blank": true,
        "label": "状语位置"
      },
      {
        "t": "impossible",
        "c": "obj",
        "label": "表语中心词"
      },
      {
        "t": "to finish so much work in one day.",
        "c": "adv",
        "label": "真正主语"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 927,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b9-adv2",
    "pre": "He fell off the bike, but ",
    "post": ", he was not badly hurt.",
    "given": "lucky",
    "pos": "副词",
    "point": "形容词变副词",
    "pointOptions": [
      "形容词变副词",
      "修饰实义动词",
      "副词比较级 / 最高级",
      "系动词后接形容词"
    ],
    "pointHint": "空格修饰整个后半句（\"幸运的是\"）——lucky 变 y 为 i 加 -ly。",
    "icptWhy": "空格用逗号隔开、后面跟着整句话——它评论的是\"他没伤得太重\"这件整事。想想：修饰整句、表达\"幸运的是\"，lucky 该变成什么形式？",
    "answer": "luckily",
    "wrong": {
      "lucky": {
        "type": "形式错",
        "rule": "修饰整句要用副词：lucky → luckily"
      },
      "luck": {
        "type": "形式错",
        "rule": "luck 是名词，这里要修饰整句"
      },
      "luckyly": {
        "type": "拼写错",
        "rule": "lucky 变 y 为 i 再加 -ly：luckily"
      }
    },
    "clues": [
      "修饰整句 → 副词",
      "lucky → luckily（变 y 为 i 加 -ly）"
    ],
    "cheatRefs": [
      {
        "g": "副词",
        "rows": [
          0
        ]
      }
    ],
    "parts": [
      {
        "t": "He fell off the bike, but",
        "c": "pred",
        "label": "转折 + 前半句"
      },
      {
        "blank": true,
        "label": "句首状语"
      },
      {
        "t": ", he was not badly hurt.",
        "c": "pred",
        "label": "被修饰的整句"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 928,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b9-man1",
    "pre": "Our new classmate always speaks ",
    "post": " to both teachers and students.",
    "given": "polite",
    "pos": "副词",
    "point": "修饰实义动词",
    "subPoints": [
      "形容词变副词"
    ],
    "pointOptions": [
      "修饰实义动词",
      "形容词变副词",
      "副词比较级 / 最高级",
      "最高级"
    ],
    "pointHint": "空格说明 speaks 说得怎么样——修饰动作，polite 加 -ly 变副词。",
    "icptWhy": "空格跟在谓语动词 <b>speaks</b> 后面，说明说话的方式。想想：修饰动作该是形容词还是别的词性的词？",
    "answer": "politely",
    "wrong": {
      "polite": {
        "type": "形式错",
        "rule": "修饰动词 speaks 要用副词：polite → politely"
      },
      "politer": {
        "type": "形式错",
        "rule": "这里没有比较对象，不用比较级"
      },
      "impolite": {
        "type": "形式错",
        "rule": "这里说明说话方式得体，不用否定前缀"
      }
    },
    "clues": [
      "修饰动词 speaks → 副词",
      "polite → politely（直加 -ly）"
    ],
    "cheatRefs": [
      {
        "g": "副词",
        "rows": [
          0
        ]
      }
    ],
    "parts": [
      {
        "t": "Our new classmate always speaks",
        "c": "subj",
        "label": "主语 + 频度状语"
      },
      {
        "blank": true,
        "label": "状语位置"
      },
      {
        "t": "to both teachers and students.",
        "c": "adv",
        "label": "对象"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 929,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b9-cmp1",
    "pre": "This shirt is too small for me. Could you show me a ",
    "post": " one?",
    "given": "big",
    "pos": "形容词",
    "point": "比较级",
    "pointOptions": [
      "比较级",
      "最高级",
      "形容词变副词",
      "系动词后接形容词"
    ],
    "pointHint": "\"太小\"是想换一件\"更大\"的——big 双写 g 加 -er。",
    "icptWhy": "空格紧贴在名词 <b>one</b> 前面作<b>定语</b>，前一句\"太小\"点出了比较的方向。想想：想表达\"更大一点\"，big 该怎么变？",
    "answer": "bigger",
    "wrong": {
      "big": {
        "type": "形式错",
        "rule": "前一句说\"太小\"——想换更大的，用比较级 bigger"
      },
      "biger": {
        "type": "拼写错",
        "rule": "big 双写 g 再加 -er：bigger"
      },
      "biggest": {
        "type": "形式错",
        "rule": "这里只和手边这件比，不用最高级"
      }
    },
    "clues": [
      "想要\"更大\"的比较 → 比较级",
      "big → bigger（双写 g 加 -er）"
    ],
    "cheatRefs": [
      {
        "g": "形容词",
        "rows": [
          1,
          2
        ]
      }
    ],
    "parts": [
      {
        "t": "This shirt is too small for me. Could you show me a",
        "c": "pred",
        "label": "请求 + 宾语"
      },
      {
        "blank": true,
        "label": "定语位置"
      },
      {
        "t": "one?",
        "c": "obj",
        "label": "宾语中心词"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 930,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b9-cmp2",
    "pre": "In Tianjin spring is much ",
    "post": " than summer.",
    "given": "cool",
    "pos": "形容词",
    "point": "比较级",
    "pointOptions": [
      "比较级",
      "最高级",
      "形容词变副词",
      "系动词后接形容词"
    ],
    "pointHint": "than 点出比较对象——cool 直接加 -er。",
    "icptWhy": "空格站在 <b>is</b> 后面作<b>表语</b>，后面跟着 than summer——比较的标志词。想想：than 前面的形容词该用什么形式？",
    "answer": "cooler",
    "wrong": {
      "cool": {
        "type": "形式错",
        "rule": "than 点出比较，用比较级 cooler"
      },
      "coolest": {
        "type": "形式错",
        "rule": "than 是两两比较，不用最高级"
      },
      "more cooler": {
        "type": "拼写错",
        "rule": "cool 的比较级直接加 -er：cooler"
      }
    },
    "clues": [
      "than → 比较级",
      "cool → cooler（直加 -er）"
    ],
    "cheatRefs": [
      {
        "g": "形容词",
        "rows": [
          2,
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "In Tianjin spring is much",
        "c": "subj",
        "label": "主语 + 地点"
      },
      {
        "blank": true,
        "label": "表语位置"
      },
      {
        "t": "than summer.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 931,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b9-sup1",
    "pre": "The Changjiang River is the ",
    "post": " river in China.",
    "given": "long",
    "pos": "形容词",
    "point": "最高级",
    "pointOptions": [
      "最高级",
      "比较级",
      "系动词后接形容词",
      "形容词变副词"
    ],
    "pointHint": "the + 空格、in China 是比较范围（全国所有河）——long 的最高级怎么拼？",
    "icptWhy": "空格前面是 <b>the</b>、后面 in China 圈出了比较范围（全国所有的河）。想想：\"the + …\"加范围，长 short 的形容词该用什么形式？",
    "answer": "longest",
    "wrong": {
      "long": {
        "type": "形式错",
        "rule": "the + in China 范围，用最高级 longest"
      },
      "longer": {
        "type": "形式错",
        "rule": "in China 是三者以上的范围，用最高级不用比较级"
      },
      "most long": {
        "type": "拼写错",
        "rule": "long 的最高级直接加 -est：longest，不用 most"
      }
    },
    "clues": [
      "the + in China 范围 → 最高级",
      "long → longest（直接加 -est）"
    ],
    "cheatRefs": [
      {
        "g": "形容词",
        "rows": [
          4
        ]
      }
    ],
    "parts": [
      {
        "t": "The Changjiang River is the",
        "c": "subj",
        "label": "主语 + 系动词"
      },
      {
        "blank": true,
        "label": "表语位置"
      },
      {
        "t": "river in China.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 932,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b9-sup2",
    "pre": "December is the ",
    "post": " month of the year in the north.",
    "given": "cold",
    "pos": "形容词",
    "point": "最高级",
    "pointOptions": [
      "最高级",
      "比较级",
      "系动词后接形容词",
      "形容词变副词"
    ],
    "pointHint": "the + 空格、of the year 圈出十二个月的范围——cold 的最高级怎么拼？",
    "icptWhy": "空格前面是 <b>the</b>、后面 of the year 圈出了十二个月的比较范围。想想：\"the + …\"加范围，cold 该用什么形式？",
    "answer": "coldest",
    "wrong": {
      "colder": {
        "type": "形式错",
        "rule": "of the year 是十二个月的范围，用最高级"
      },
      "cold": {
        "type": "形式错",
        "rule": "the + 范围里挑\"最冷\"的月份，用最高级 coldest"
      },
      "most cold": {
        "type": "拼写错",
        "rule": "cold 的最高级直接加 -est：coldest，不用 most"
      }
    },
    "clues": [
      "the + of the year 范围 → 最高级",
      "cold → coldest（直接加 -est）"
    ],
    "cheatRefs": [
      {
        "g": "形容词",
        "rows": [
          4
        ]
      }
    ],
    "parts": [
      {
        "t": "December is the",
        "c": "subj",
        "label": "主语 + 系动词"
      },
      {
        "blank": true,
        "label": "定语位置"
      },
      {
        "t": "month of the year in the north.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 933,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b9-acp1",
    "pre": "Tom gets up ",
    "post": " than his brother, so he never misses the school bus.",
    "given": "early",
    "pos": "副词",
    "point": "副词比较级 / 最高级",
    "pointOptions": [
      "副词比较级 / 最高级",
      "比较级",
      "最高级",
      "形容词变副词"
    ],
    "pointHint": "than 前后比的是\"起床\"这个动作——early 是副词，变 y 为 i 加 -er。",
    "icptWhy": "空格说明 <b>gets up</b> 起床起得怎么样——修饰的是动作，后面还有 than 比出高下。想想：修饰动作、又两两相比，early 该用什么形式？",
    "answer": "earlier",
    "wrong": {
      "early": {
        "type": "形式错",
        "rule": "than 点出比较，副词用比较级 earlier"
      },
      "earliest": {
        "type": "形式错",
        "rule": "than 是两两比较，用比较级不用最高级"
      },
      "more early": {
        "type": "拼写错",
        "rule": "early 的副词比较级是变 y 为 i 加 -er：earlier"
      }
    },
    "clues": [
      "修饰动作 gets up → 副词",
      "than → 副词比较级",
      "early → earlier（y → i 加 -er）"
    ],
    "cheatRefs": [
      {
        "g": "副词",
        "rows": [
          2
        ]
      }
    ],
    "parts": [
      {
        "t": "Tom gets up",
        "c": "subj",
        "label": "主语 + 谓语"
      },
      {
        "blank": true,
        "label": "状语位置"
      },
      {
        "t": "than his brother, so he never misses the school bus.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 934,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "副词"
  },
  {
    "id": "b9-acp2",
    "pre": "Lily did ",
    "post": " than her older sister in the high jump.",
    "given": "well",
    "pos": "副词",
    "point": "副词比较级 / 最高级",
    "pointOptions": [
      "副词比较级 / 最高级",
      "比较级",
      "最高级",
      "形容词变副词"
    ],
    "pointHint": "修饰动作 did、又有 than——well 的比较级是不规则变化，怎么拼？",
    "icptWhy": "空格说明 <b>did</b>（跳高跳得）怎么样——修饰动作，than 又点出比较对象。想想：well 比较时变成什么词？",
    "answer": "better",
    "wrong": {
      "well": {
        "type": "形式错",
        "rule": "than 点出比较，用比较级 better"
      },
      "gooder": {
        "type": "拼写错",
        "rule": "well / good 的比较级是不规则的 better"
      },
      "best": {
        "type": "形式错",
        "rule": "than 是两两比较，不用最高级"
      }
    },
    "clues": [
      "修饰动作 did → 副词",
      "than → 比较级",
      "well → better（不规则）"
    ],
    "cheatRefs": [
      {
        "g": "副词",
        "rows": [
          2
        ]
      }
    ],
    "parts": [
      {
        "t": "Lily did",
        "c": "subj",
        "label": "主语 + 谓语"
      },
      {
        "blank": true,
        "label": "状语位置"
      },
      {
        "t": "than her older sister in the high jump.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 935,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "副词"
  },
  {
    "id": "b9-num1",
    "pre": "Today is my grandfather's ",
    "post": " birthday. He is seventy years old.",
    "given": "seventy",
    "pos": "数词",
    "point": "基数词变序数词",
    "pointOptions": [
      "基数词变序数词",
      "the + 序数词表\"第几\"",
      "单复数（规则）",
      "派生（名词↔动词↔形容词）"
    ],
    "pointHint": "\"第七十个生日\"——seventy 变序数词：变 y 为 i 加 -eth。",
    "icptWhy": "空格紧贴在名词 <b>birthday</b> 前面，说明\"第几个生日\"，充当<b>定语</b>。想想：表示\"第七十\"这种顺序，seventy 怎么变？",
    "answer": "seventieth",
    "wrong": {
      "seventy": {
        "type": "形式错",
        "rule": "\"第七十个生日\"表顺序，用序数词 seventieth"
      },
      "seventyth": {
        "type": "拼写错",
        "rule": "seventy 变序数词要变 y 为 i 加 -eth：seventieth"
      },
      "seventies": {
        "type": "形式错",
        "rule": "序数词不加 s"
      }
    },
    "clues": [
      "\"第七十个生日\" → 序数词",
      "seventy → seventieth（y → i 加 -eth）"
    ],
    "cheatRefs": [
      {
        "g": "数词",
        "rows": [
          0,
          2
        ]
      }
    ],
    "parts": [
      {
        "t": "Today is my grandfather's",
        "c": "pred",
        "label": "系表结构 + 定语"
      },
      {
        "blank": true,
        "label": "定语位置"
      },
      {
        "t": "birthday. He is seventy years old.",
        "c": "obj",
        "label": "宾语中心词"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 936,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "数词"
  },
  {
    "id": "b9-num2",
    "pre": "Anna won ",
    "post": " prize in the school art show.",
    "given": "one",
    "pos": "数词",
    "point": "基数词变序数词",
    "pointOptions": [
      "基数词变序数词",
      "the + 序数词表\"第几\"",
      "单复数（规则）",
      "派生（名词↔动词↔形容词）"
    ],
    "pointHint": "\"得了一等奖/第一名\"——one 的序数词是不规则变化，怎么拼？",
    "icptWhy": "空格紧贴在名词 <b>prize</b> 前面，说明\"第几名\"的奖，充当<b>定语</b>。想想：表示\"第一名\"这种顺序，one 怎么变？",
    "answer": "first",
    "wrong": {
      "one": {
        "type": "形式错",
        "rule": "\"第一名\"表顺序，用序数词 first"
      },
      "oneth": {
        "type": "拼写错",
        "rule": "one 的序数词是不规则的 first"
      },
      "firstly": {
        "type": "拼写错",
        "rule": "firstly 是副词\"首先\"，这里要序数词 first"
      }
    },
    "clues": [
      "\"第一名\" → 序数词",
      "one → first（不规则）"
    ],
    "cheatRefs": [
      {
        "g": "数词",
        "rows": [
          0,
          2
        ]
      }
    ],
    "parts": [
      {
        "t": "Anna won",
        "c": "pred",
        "label": "主谓结构"
      },
      {
        "blank": true,
        "label": "定语位置"
      },
      {
        "t": "prize in the school art show.",
        "c": "obj",
        "label": "宾语中心词"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 937,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "数词"
  },
  {
    "id": "b9-ord1",
    "pre": "September is the ",
    "post": " month of the year.",
    "given": "nine",
    "pos": "数词",
    "point": "the + 序数词表\"第几\"",
    "pointOptions": [
      "the + 序数词表\"第几\"",
      "基数词变序数词",
      "单复数（规则）",
      "所有格 · 's/of"
    ],
    "pointHint": "the 后面表\"第九个月\"——nine 的序数词是特殊拼法（去 e 加 th）。",
    "icptWhy": "空格前面是 <b>the</b>——\"the + 序数词\"表示\"第几\"，空格紧贴在名词 month 前面作<b>定语</b>。想想：the 后面表顺序的词形，nine 怎么变？",
    "answer": "ninth",
    "wrong": {
      "nine": {
        "type": "形式错",
        "rule": "the 后面表\"第九个\"，用序数词 ninth"
      },
      "nineth": {
        "type": "拼写错",
        "rule": "nine 去 e 再加 th：ninth（不是 nineth）"
      },
      "nines": {
        "type": "形式错",
        "rule": "序数词不加 s：ninth"
      }
    },
    "clues": [
      "the + 序数词 = 第几",
      "nine → ninth（去 e 加 th）"
    ],
    "cheatRefs": [
      {
        "g": "数词",
        "rows": [
          0,
          2
        ]
      }
    ],
    "parts": [
      {
        "t": "September is the",
        "c": "subj",
        "label": "主语 + 系动词"
      },
      {
        "blank": true,
        "label": "定语位置"
      },
      {
        "t": "month of the year.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 938,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "数词"
  },
  {
    "id": "b9-tri1",
    "pre": "My cousin ",
    "post": " to school by bike every day.",
    "given": "go",
    "pos": "动词",
    "point": "三单（主谓一致）",
    "subPoints": [
      "一般现在时"
    ],
    "pointOptions": [
      "三单（主谓一致）",
      "一般现在时",
      "一般过去时",
      "现在进行时"
    ],
    "pointHint": "every day 是现在的习惯；my cousin 是第三人称单数——go 加 -es。",
    "icptWhy": "空格在主语 <b>My cousin</b> 后面充当<b>谓语</b>——every day 说的是每日习惯，主语是\"他\"。想想：第三人称单数做主语、一般现在时，动词怎么变？",
    "answer": "goes",
    "wrong": {
      "go": {
        "type": "形式错",
        "rule": "my cousin 是第三人称单数，一般现在时动词加 -es"
      },
      "gos": {
        "type": "拼写错",
        "rule": "go 以 o 结尾，加 -es：goes"
      },
      "went": {
        "type": "形式错",
        "rule": "every day 是现在的习惯，不用过去时"
      }
    },
    "clues": [
      "my cousin 三单 + 一般现在时 → 动词加 -es",
      "go → goes"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          2,
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "My cousin",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "空格"
      },
      {
        "t": "to school by bike every day.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 939,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b9-plu1",
    "pre": "How many ",
    "post": " do you need for the picnic?",
    "given": "tomato",
    "pos": "名词",
    "point": "单复数（规则）",
    "pointOptions": [
      "单复数（规则）",
      "单复数（不规则）",
      "所有格 · 's/of",
      "派生（名词↔动词↔形容词）"
    ],
    "pointHint": "How many 后面接复数——tomato 以 o 结尾，复数加 -es。",
    "icptWhy": "空格跟在 <b>How many</b> 后面——many 修饰可数名词复数，空格是 need 的<b>宾语</b>中心词。想想：How many 后面该站着什么形式？tomato 的复数怎么拼？",
    "answer": "tomatoes",
    "wrong": {
      "tomato": {
        "type": "形式错",
        "rule": "How many 后面接复数名词"
      },
      "tomatos": {
        "type": "拼写错",
        "rule": "tomato 以 o 结尾，复数加 -es：tomatoes"
      },
      "much tomatoes": {
        "type": "形式错",
        "rule": "much 修饰不可数名词；How many 后面才接可数复数"
      }
    },
    "clues": [
      "How many → 复数名词",
      "tomato → tomatoes（o 结尾加 -es）"
    ],
    "cheatRefs": [
      {
        "g": "名词",
        "rows": [
          4
        ]
      }
    ],
    "parts": [
      {
        "t": "How many",
        "c": "attrib",
        "label": "引导词"
      },
      {
        "blank": true,
        "label": "宾语中心词"
      },
      {
        "t": "do you need for the picnic?",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 940,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "名词"
  },
  {
    "id": "b9-pos1",
    "pre": "Do you know the girl over there? She is a friend of my ",
    "post": ".",
    "given": "sister",
    "pos": "名词",
    "point": "所有格 · 's/of",
    "pointOptions": [
      "所有格 · 's/of",
      "单复数（规则）",
      "名词性物主",
      "派生（名词↔动词↔形容词）"
    ],
    "pointHint": "「我姐姐的一位朋友」——a friend of my ___，双重所有格：sister 该怎么变？",
    "icptWhy": "空格跟在 <b>of my</b> 后面——\"a friend of + 某人的\"结构里，\"某人\"要带上所有格的尾巴。想想：\"某某的\"这种所属关系，名词该怎么变？",
    "answer": "sister's",
    "wrong": {
      "sister": {
        "type": "形式错",
        "rule": "a friend of my … 结构里要用所有格：sister 加 's"
      },
      "sisters": {
        "type": "形式错",
        "rule": "这里不是复数问题，是所属关系：sister 加 's"
      },
      "sisters'": {
        "type": "拼写错",
        "rule": "sister 是单数，所有格直接加 's：sister's"
      }
    },
    "clues": [
      "a friend of my … → 名词所有格",
      "sister → sister's"
    ],
    "cheatRefs": [
      {
        "g": "名词",
        "rows": [
          8
        ]
      }
    ],
    "parts": [
      {
        "t": "Do you know the girl over there? She is a friend of my",
        "c": "pred",
        "label": "问句 + 主系表"
      },
      {
        "blank": true,
        "label": "of 短语内的所有格"
      },
      {
        "t": ".",
        "c": "obj",
        "label": "of 短语"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 941,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "名词"
  },
  {
    "id": "b9-pr11",
    "pre": "Miss Yang is very kind. She often helps ",
    "post": " with our lessons.",
    "given": "we",
    "pos": "代词",
    "point": "主格 / 宾格",
    "pointOptions": [
      "主格 / 宾格",
      "形容词性物主",
      "名词性物主",
      "反身代词"
    ],
    "pointHint": "helps 是动词——动词后面的人称代词要用哪一格？we 要变成什么形？",
    "icptWhy": "空格跟在谓语动词 <b>helps</b> 后面，是\"帮助\"的对象，充当<b>宾语</b>。想想：动词后面的人称代词用什么格？",
    "answer": "us",
    "wrong": {
      "we": {
        "type": "形式错",
        "rule": "helps 后面作宾语，we 要变宾格 us"
      },
      "our": {
        "type": "形式错",
        "rule": "our 是形容词性物主代词，后面要接名词；这里空格本身是宾语"
      },
      "ours": {
        "type": "形式错",
        "rule": "ours 是名词性物主代词，不作动词宾语"
      }
    },
    "clues": [
      "动词 helps 后 → 宾格",
      "we → us"
    ],
    "cheatRefs": [
      {
        "g": "代词",
        "rows": [
          0,
          1
        ]
      }
    ],
    "parts": [
      {
        "t": "Miss Yang is very kind. She often helps",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "空格"
      },
      {
        "t": "with our lessons.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 942,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "代词"
  },
  {
    "id": "b9-pr21",
    "pre": "The children are cleaning ",
    "post": " classroom now.",
    "given": "they",
    "pos": "代词",
    "point": "形容词性物主",
    "pointOptions": [
      "形容词性物主",
      "名词性物主",
      "主格 / 宾格",
      "反身代词"
    ],
    "pointHint": "空格在名词 classroom 前面——名词前面的物主代词是哪一类？they 要变成什么形？",
    "icptWhy": "空格紧贴在名词 <b>classroom</b> 前面，说明这间教室属于谁。想想：名词前面表示\"他们的\"，they 该变成哪个词？",
    "answer": "their",
    "wrong": {
      "them": {
        "type": "形式错",
        "rule": "them 是宾格，作宾语用；这里要表示\"他们的\""
      },
      "theirs": {
        "type": "形式错",
        "rule": "theirs 是名词性物主代词，后面不接名词"
      },
      "they": {
        "type": "形式错",
        "rule": "they 是主格，不作定语；表示「他们的」要变成 their"
      }
    },
    "clues": [
      "名词 classroom 前面 → 形容词性物主",
      "they → their"
    ],
    "cheatRefs": [
      {
        "g": "代词",
        "rows": [
          2
        ]
      }
    ],
    "parts": [
      {
        "t": "The children are cleaning",
        "c": "subj",
        "label": "主语 + 谓语"
      },
      {
        "blank": true,
        "label": "定语位置"
      },
      {
        "t": "classroom now.",
        "c": "obj",
        "label": "宾语中心词"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 943,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "代词"
  },
  {
    "id": "b9-pr31",
    "pre": "Your schoolbag is new, but ",
    "post": " is old.",
    "given": "I",
    "pos": "代词",
    "point": "名词性物主",
    "pointOptions": [
      "名词性物主",
      "形容词性物主",
      "主格 / 宾格",
      "反身代词"
    ],
    "pointHint": "空格后面没有名词、自己站主语位置——这种场合用哪一类物主代词？I 要变成什么形？",
    "icptWhy": "空格自己站在<b>主语</b>位置、后面不再接名词——它要独自表示\"我的书包\"。想想：后面不带名词的\"我的\"，用哪个词？",
    "answer": "mine",
    "wrong": {
      "my": {
        "type": "形式错",
        "rule": "my 是形容词性物主代词，后面必须接名词；这里空格独自站主语位置"
      },
      "me": {
        "type": "形式错",
        "rule": "me 是宾格，不作主语"
      },
      "i": {
        "type": "形式错",
        "rule": "I 是主格代词；后面无名词地表示「我的」，要用名词性物主 mine"
      }
    },
    "clues": [
      "后面无名词、独自作主语 → 名词性物主",
      "I → mine"
    ],
    "cheatRefs": [
      {
        "g": "代词",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "Your schoolbag is new, but",
        "c": "pred",
        "label": "分句 + 转折"
      },
      {
        "blank": true,
        "label": "主语位置"
      },
      {
        "t": "is old.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 944,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "代词"
  },
  {
    "id": "b9-pr41",
    "pre": "My little brother is only five, but he can dress ",
    "post": " now.",
    "given": "he",
    "pos": "代词",
    "point": "反身代词",
    "pointOptions": [
      "反身代词",
      "主格 / 宾格",
      "形容词性物主",
      "名词性物主"
    ],
    "pointHint": "\"自己穿衣服\"——主语 he 和动作对象是同一个人，该用哪一类代词？he 要变成什么形？",
    "icptWhy": "空格跟在动词 <b>dress</b> 后面作<b>宾语</b>——穿衣服的主语 he 和被穿的对象是同一个人。想想：主语和宾语是同一人时，代词用什么形式？",
    "answer": "himself",
    "wrong": {
      "him": {
        "type": "形式错",
        "rule": "主语和对象是同一人，用反身代词 himself"
      },
      "his": {
        "type": "形式错",
        "rule": "his 是物主代词，后面接名词；这里空格是 dress 的宾语"
      },
      "he": {
        "type": "形式错",
        "rule": "he 是主格，不作宾语；主语与对象是同一人，用反身代词"
      }
    },
    "clues": [
      "主语与宾语同一人 → 反身代词",
      "he → himself"
    ],
    "cheatRefs": [
      {
        "g": "代词",
        "rows": [
          4
        ]
      }
    ],
    "parts": [
      {
        "t": "My little brother is only five, but he can dress",
        "c": "subj",
        "label": "主语 + 让步"
      },
      {
        "blank": true,
        "label": "宾语位置"
      },
      {
        "t": "now.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 945,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "代词"
  },
  {
    "id": "b9-mod1",
    "pre": "Students must ",
    "post": " their hands before meals.",
    "given": "wash",
    "pos": "动词",
    "point": "情态动词后接原形",
    "pointOptions": [
      "情态动词后接原形",
      "一般现在时",
      "不定式作宾语",
      "动名词作宾语"
    ],
    "pointHint": "must 是情态动词——它后面永远站动词原形：wash 不变形。",
    "icptWhy": "空格前面是 <b>must</b>，空格在它后面充当谓语的核心，后面还带着宾语 their hands。想想：能站在情态动词后面的，是什么形式的动词？",
    "answer": "wash",
    "wrong": {
      "washes": {
        "type": "形式错",
        "rule": "must 后面接动词原形，不加 -s"
      },
      "washing": {
        "type": "形式错",
        "rule": "must 后面接动词原形，不加 -ing"
      },
      "to wash": {
        "type": "形式错",
        "rule": "must 后面直接接原形，不加 to"
      }
    },
    "clues": [
      "must 是情态动词 → 后接原形",
      "wash 保持原形"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          0
        ]
      }
    ],
    "parts": [
      {
        "t": "Students must",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "空格"
      },
      {
        "t": "their hands before meals.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 946,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b9-ger1",
    "pre": "My grandfather enjoys ",
    "post": " chess with his old friends.",
    "given": "play",
    "pos": "动词",
    "point": "动名词作宾语",
    "pointOptions": [
      "动名词作宾语",
      "不定式作宾语",
      "介词后 doing",
      "表目的 to do"
    ],
    "pointHint": "enjoy 后面固定接什么形式？play 要怎么变？",
    "icptWhy": "空格跟在 <b>enjoys</b> 后面——enjoys 已是谓语，空格是它享受的对象，作<b>宾语</b>。想想：enjoy 后面安排动作时，用什么形式？",
    "answer": "playing",
    "wrong": {
      "play": {
        "type": "形式错",
        "rule": "enjoy 后面接 doing：enjoy doing sth"
      },
      "to play": {
        "type": "形式错",
        "rule": "enjoy 后面不接 to do，接 doing"
      },
      "played": {
        "type": "形式错",
        "rule": "enjoy 后面接 doing，不用过去式"
      }
    },
    "clues": [
      "enjoy + doing",
      "play → playing"
    ],
    "cheatRefs": [
      {
        "g": "非谓语",
        "rows": [
          0
        ]
      }
    ],
    "parts": [
      {
        "t": "My grandfather enjoys",
        "c": "subj",
        "label": "主语 + 谓语"
      },
      {
        "blank": true,
        "label": "宾语位置"
      },
      {
        "t": "chess with his old friends.",
        "c": "obj",
        "label": "动名词的宾语"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 947,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b9-pur1",
    "pre": "Mike gets up early every morning ",
    "post": " the first bus to school.",
    "given": "catch",
    "pos": "动词",
    "point": "表目的 to do",
    "pointOptions": [
      "表目的 to do",
      "不定式作宾语",
      "动名词作宾语",
      "介词后 doing"
    ],
    "pointHint": "早起是手段、赶车是目的——表目的用带 to 的不定式。",
    "icptWhy": "空格跟在 <b>gets up early</b> 后面，说明早起是为了什么，是<b>目的状语</b>。想想：表示\"为了做某事\"，动词前该加什么？",
    "answer": "to catch",
    "wrong": {
      "catch": {
        "type": "形式错",
        "rule": "表目的用带 to 的不定式：to catch"
      },
      "catching": {
        "type": "形式错",
        "rule": "表目的不用 doing，用 to do"
      },
      "to catching": {
        "type": "拼写错",
        "rule": "to 后面接动词原形：to catch"
      }
    },
    "clues": [
      "表目的 → to do",
      "gets up early to catch the first bus"
    ],
    "cheatRefs": [
      {
        "g": "非谓语",
        "rows": [
          1
        ]
      }
    ],
    "parts": [
      {
        "t": "Mike gets up early every morning",
        "c": "pred",
        "label": "主谓"
      },
      {
        "blank": true,
        "label": "目的状语位置"
      },
      {
        "t": "the first bus to school.",
        "c": "obj",
        "label": "不定式的宾语"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 948,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b9-i1",
    "pre": "Are you interested in ",
    "post": " model planes?",
    "given": "make",
    "pos": "动词",
    "point": "介词后 doing",
    "pointOptions": [
      "介词后 doing",
      "动名词作宾语",
      "不定式作宾语",
      "表目的 to do"
    ],
    "pointHint": "in 是介词——介词后面接 doing，不是不定式。",
    "icptWhy": "空格跟在介词 <b>in</b> 后面，是\"感兴趣\"的对象，作介词的<b>宾语</b>。想想：介词后面安排动作时，用什么形式？",
    "answer": "making",
    "wrong": {
      "make": {
        "type": "形式错",
        "rule": "介词 in 后面接 doing：making"
      },
      "to make": {
        "type": "形式错",
        "rule": "介词后面不接 to do，接 doing"
      },
      "made": {
        "type": "形式错",
        "rule": "介词后面接 doing，不用过去式"
      }
    },
    "clues": [
      "介词 in + doing",
      "make → making（去 e 加 -ing）"
    ],
    "cheatRefs": [
      {
        "g": "非谓语",
        "rows": [
          2
        ]
      }
    ],
    "parts": [
      {
        "t": "Are you interested in",
        "c": "pred",
        "label": "系表 + 介词"
      },
      {
        "blank": true,
        "label": "介词宾语位置"
      },
      {
        "t": "model planes?",
        "c": "obj",
        "label": "动名词的宾语"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 949,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b10-pp1",
    "pre": "Paper ",
    "post": " by Cai Lun about two thousand years ago.",
    "given": "invent",
    "pos": "动词",
    "point": "过去分词（被动 / 完成）",
    "pointOptions": [
      "过去分词（被动 / 完成）",
      "一般过去时",
      "现在进行时",
      "情态动词后接原形"
    ],
    "pointHint": "paper 是\"被发明\"的，two thousand years ago 定了过去——was + invented。",
    "icptWhy": "空格在主语 <b>Paper</b> 后面充当<b>谓语</b>，by Cai Lun 点出动作执行者。想想：主语是动作的承受者、时间又是两千年前，谓语该是什么结构？",
    "answer": "was invented",
    "wrong": {
      "invented": {
        "type": "拼写错",
        "rule": "漏了 be 动词：被动语态要 be + 过去分词"
      },
      "was inventing": {
        "type": "形式错",
        "rule": "纸是被发明的，不用进行时"
      },
      "is invented": {
        "type": "形式错",
        "rule": "two thousand years ago 是过去时间"
      }
    },
    "clues": [
      "paper 与 invent 是被动关系 → be + done",
      "two thousand years ago → 一般过去时 → was invented"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          6,
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "Paper",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "空格"
      },
      {
        "t": "by Cai Lun about two thousand years ago.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 1001,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b10-pp2",
    "pre": "—Did you enjoy the film last night?—Yes. I have ",
    "post": " it twice already.",
    "given": "see",
    "pos": "动词",
    "point": "过去分词（被动 / 完成）",
    "pointOptions": [
      "过去分词（被动 / 完成）",
      "一般过去时",
      "现在进行时",
      "情态动词后接原形"
    ],
    "pointHint": "have 后面站过去分词——see 的过去分词是不规则变化，怎么拼？",
    "icptWhy": "空格跟在 <b>have</b> 后面——have 已经站在谓语位置，空格里的动作跟它一起构成完成时。想想：see 的过去分词怎么拼？",
    "answer": "seen",
    "wrong": {
      "saw": {
        "type": "形式错",
        "rule": "have 后面接过去分词，不接过去式"
      },
      "seeing": {
        "type": "形式错",
        "rule": "完成时里不用 -ing 形式"
      },
      "seed": {
        "type": "拼写错",
        "rule": "see 的过去分词是不规则的 seen"
      }
    },
    "clues": [
      "have + 过去分词 → 完成时",
      "see → seen（不规则）"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          6
        ]
      }
    ],
    "parts": [
      {
        "t": "—Did you enjoy the film last night?—Yes. I have",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "空格"
      },
      {
        "t": "it twice already.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 1002,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b10-pp3",
    "pre": "The classroom must ",
    "post": " clean every day.",
    "given": "keep",
    "pos": "动词",
    "point": "过去分词（被动 / 完成）",
    "pointOptions": [
      "过去分词（被动 / 完成）",
      "一般过去时",
      "现在进行时",
      "情态动词后接原形"
    ],
    "pointHint": "教室是\"被保持干净\"的——must 后面 be + kept（keep 的过去分词）。",
    "icptWhy": "空格跟在情态动词 <b>must</b> 后面充当谓语核心，主语 <b>The classroom</b> 是\"被保持干净\"的对象。想想：情态动词的被动语态，该怎么搭？",
    "answer": "be kept",
    "wrong": {
      "keep": {
        "type": "形式错",
        "rule": "教室是被保持干净的，要 be + 过去分词"
      },
      "kept": {
        "type": "形式错",
        "rule": "漏了 be：must be + 过去分词"
      },
      "is kept": {
        "type": "形式错",
        "rule": "must 后面接原形 be，不再加 is"
      }
    },
    "clues": [
      "must + be + kept（情态被动）",
      "keep → kept（不规则分词）"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          6,
          0
        ]
      }
    ],
    "parts": [
      {
        "t": "The classroom must",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "空格"
      },
      {
        "t": "clean every day.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 1003,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b10-pp4",
    "pre": "I have already ",
    "post": " this story twice.",
    "given": "read",
    "pos": "动词",
    "point": "过去分词（被动 / 完成）",
    "pointOptions": [
      "过去分词（被动 / 完成）",
      "一般过去时",
      "现在进行时",
      "情态动词后接原形"
    ],
    "pointHint": "have 后面站过去分词——read 的过去分词拼法不变（读音变）。",
    "icptWhy": "空格跟在 <b>have</b> 后面——空格里的动作跟 have 一起构成完成时。想想：read 的过去分词怎么拼？",
    "answer": "read",
    "wrong": {
      "readed": {
        "type": "拼写错",
        "rule": "read 的过去式和过去分词都是 read，拼法不变"
      },
      "reading": {
        "type": "形式错",
        "rule": "完成时里不用 -ing 形式"
      },
      "red": {
        "type": "拼写错",
        "rule": "read 的过去分词还是 read，不是 red"
      }
    },
    "clues": [
      "have + 过去分词 → 完成时",
      "read → read（过去分词同形）"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          6
        ]
      }
    ],
    "parts": [
      {
        "t": "I have already",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "空格"
      },
      {
        "t": "this story twice.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 1004,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b10-pp5",
    "pre": "English is ",
    "post": " by more and more people around the world.",
    "given": "speak",
    "pos": "动词",
    "point": "过去分词（被动 / 完成）",
    "pointOptions": [
      "过去分词（被动 / 完成）",
      "一般过去时",
      "现在进行时",
      "情态动词后接原形"
    ],
    "pointHint": "English 是\"被说\"的——被动语态：speak 在 be 后面要变成什么形式？它不规则。",
    "icptWhy": "空格在主语 <b>English</b> 后面充当<b>谓语</b>的一部分，by more and more people 点出动作执行者。想想：主语是动作承受者时，谓语该是什么结构？",
    "answer": "spoken",
    "wrong": {
      "speak": {
        "type": "形式错",
        "rule": "English 与 speak 是被动关系，要用被动语态"
      },
      "spoke": {
        "type": "形式错",
        "rule": "被动语态里用过去分词 spoken，不用过去式"
      },
      "is speaking": {
        "type": "形式错",
        "rule": "这是被动关系，不用进行时"
      }
    },
    "clues": [
      "English 与 speak 是被动关系 → be + done",
      "一般现在时被动 → is + spoken"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          6
        ]
      }
    ],
    "parts": [
      {
        "t": "English is",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "空格"
      },
      {
        "t": "by more and more people around the world.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 1005,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b10-fut1",
    "pre": "Don't worry. I ",
    "post": " you how to use this new machine.",
    "given": "teach",
    "pos": "动词",
    "point": "一般将来时",
    "pointOptions": [
      "一般将来时",
      "一般现在时",
      "一般过去时",
      "情态动词后接原形"
    ],
    "pointHint": "别担心——这是对将来的承诺，will + 动词原形。",
    "icptWhy": "空格在主语 <b>I</b> 后面充当<b>谓语</b>，\"别担心\"后面是对将来的承诺。想想：表示\"到时候会教你\"，动词前常加什么？",
    "answer": "will teach",
    "wrong": {
      "taught": {
        "type": "形式错",
        "rule": "这是将来的承诺，不用过去式"
      },
      "teaches": {
        "type": "形式错",
        "rule": "说的是将来的事，不用三单"
      },
      "will teaches": {
        "type": "拼写错",
        "rule": "will 后面接动词原形：will teach"
      }
    },
    "clues": [
      "承诺将来做 → will do",
      "will + teach 原形 → will teach"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          4
        ]
      }
    ],
    "parts": [
      {
        "t": "Don't worry. I",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "空格"
      },
      {
        "t": "you how to use this new machine.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 1006,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b10-fut2",
    "pre": "Hurry up! The film ",
    "post": " in five minutes.",
    "given": "begin",
    "pos": "动词",
    "point": "一般将来时",
    "pointOptions": [
      "一般将来时",
      "一般现在时",
      "一般过去时",
      "情态动词后接原形"
    ],
    "pointHint": "in five minutes 是\"五分钟后\"——将来的时间点，will + 原形。",
    "icptWhy": "空格在主语 <b>The film</b> 后面充当<b>谓语</b>，in five minutes 把开演放在了将来。想想：表示\"马上就要发生\"，谓语该怎么搭？",
    "answer": "will begin",
    "wrong": {
      "began": {
        "type": "形式错",
        "rule": "in five minutes 是将来时间，不用过去时"
      },
      "begins": {
        "type": "形式错",
        "rule": "说的是将要开演，用一般将来时"
      },
      "will began": {
        "type": "拼写错",
        "rule": "will 后面接动词原形：will begin"
      }
    },
    "clues": [
      "in five minutes → 一般将来时",
      "will + begin 原形 → will begin"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          4
        ]
      }
    ],
    "parts": [
      {
        "t": "Hurry up! The film",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "空格"
      },
      {
        "t": "in five minutes.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 1007,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b10-fut3",
    "pre": "There ",
    "post": " a heavy rain tomorrow, so take an umbrella with you.",
    "given": "be",
    "pos": "动词",
    "point": "一般将来时",
    "pointOptions": [
      "一般将来时",
      "一般现在时",
      "一般过去时",
      "情态动词后接原形"
    ],
    "pointHint": "tomorrow 是将来；天色有迹象要下大雨——be going to be。",
    "icptWhy": "空格是 <b>There be</b> 句型的谓语位置，tomorrow 把这场雨放在了将来。想想：be going to 后面的 be 保持什么样子？",
    "answer": "is going to be",
    "wrong": {
      "is going to is": {
        "type": "拼写错",
        "rule": "going to 后面接原形 be：is going to be"
      },
      "will has": {
        "type": "拼写错",
        "rule": "There be 句型用 be，不用 has；且 will 后接原形"
      },
      "was": {
        "type": "形式错",
        "rule": "tomorrow 是将来时间"
      }
    },
    "clues": [
      "tomorrow + 有迹象 → be going to do",
      "There be 句型 → is going to be"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          4
        ]
      }
    ],
    "parts": [
      {
        "t": "There",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "空格"
      },
      {
        "t": "a heavy rain tomorrow, so take an umbrella with you.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 1008,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b10-fut4",
    "pre": "—When will Mr Green come back?—He ",
    "post": " back in two weeks.",
    "given": "come",
    "pos": "动词",
    "point": "一般将来时",
    "pointOptions": [
      "一般将来时",
      "一般现在时",
      "一般过去时",
      "情态动词后接原形"
    ],
    "pointHint": "in two weeks 是将来的时间——will + 动词原形。",
    "icptWhy": "空格在主语 <b>He</b> 后面充当<b>谓语</b>，in two weeks 把回来的时间放在了将来。想想：表示\"到时候会回来\"，动词前常加什么？",
    "answer": "will come",
    "wrong": {
      "comes": {
        "type": "形式错",
        "rule": "in two weeks 是将来时间，要用一般将来时"
      },
      "came": {
        "type": "形式错",
        "rule": "回来的时间还没到，不用过去式"
      },
      "will comes": {
        "type": "拼写错",
        "rule": "will 后面接动词原形：will come"
      }
    },
    "clues": [
      "in two weeks → 一般将来时",
      "will + come 原形 → will come"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          4
        ]
      }
    ],
    "parts": [
      {
        "t": "—When will Mr Green come back?—He",
        "c": "pred",
        "label": "问句 + 答句主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": "back in two weeks.",
        "c": "adv",
        "label": "状语"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 1009,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b10-fut5",
    "pre": "My aunt ",
    "post": " me a nice present on my next birthday.",
    "given": "buy",
    "pos": "动词",
    "point": "一般将来时",
    "pointOptions": [
      "一般将来时",
      "一般现在时",
      "一般过去时",
      "情态动词后接原形"
    ],
    "pointHint": "my next birthday 还没到来——will + 动词原形。",
    "icptWhy": "空格在主语 <b>My aunt</b> 后面充当<b>谓语</b>，my next birthday 把这件事放在了将来。想想：表示\"到时候会买\"，动词前常加什么？",
    "answer": "will buy",
    "wrong": {
      "bought": {
        "type": "形式错",
        "rule": "生日还没到，不用过去式"
      },
      "buys": {
        "type": "形式错",
        "rule": "说的是将来的事，用一般将来时"
      },
      "will bought": {
        "type": "拼写错",
        "rule": "will 后面接动词原形：will buy"
      }
    },
    "clues": [
      "my next birthday → 一般将来时",
      "will + buy 原形 → will buy"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          4
        ]
      }
    ],
    "parts": [
      {
        "t": "My aunt",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "空格"
      },
      {
        "t": "me a nice present on my next birthday.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 1010,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b10-der1",
    "pre": "Be ",
    "post": " with the glass, or you may cut yourself.",
    "given": "care",
    "pos": "形容词",
    "point": "派生（名词↔动词↔形容词）",
    "pointOptions": [
      "派生（名词↔动词↔形容词）",
      "形容词变副词",
      "单复数（不规则）",
      "系动词后接形容词"
    ],
    "pointHint": "Be + 形容词构成祈使句——\"小心\"，care 加 -ful 变形容词。",
    "icptWhy": "空格紧跟在 <b>Be</b> 后面——be 后面站表语，说明\"要小心\"。想想：名词 care 变成说明性质的词，该怎么变？",
    "answer": "careful",
    "wrong": {
      "care": {
        "type": "形式错",
        "rule": "Be 后面的表语要说明\"什么样的\"，care 要变成形容词"
      },
      "carefully": {
        "type": "形式错",
        "rule": "Be 后面站形容词表语，不用副词"
      },
      "cares": {
        "type": "形式错",
        "rule": "祈使句里不用动词第三人称形式"
      }
    },
    "clues": [
      "Be + 表语 → 用形容词",
      "care → careful（加 -ful）"
    ],
    "cheatRefs": [
      {
        "g": "词性转换",
        "rows": [
          0
        ]
      }
    ],
    "parts": [
      {
        "t": "Be",
        "c": "pred",
        "label": "祈使谓语"
      },
      {
        "blank": true,
        "label": "表语位置"
      },
      {
        "t": "with the glass, or you may cut yourself.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 1011,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "名词"
  },
  {
    "id": "b10-der2",
    "pre": "What a ",
    "post": " day! Let's stay at home and read.",
    "given": "rain",
    "pos": "形容词",
    "point": "派生（名词↔动词↔形容词）",
    "pointOptions": [
      "派生（名词↔动词↔形容词）",
      "形容词变副词",
      "单复数（不规则）",
      "系动词后接形容词"
    ],
    "pointHint": "空格在名词 day 前面作定语——rain 加 y 变形容词（双写 n）。",
    "icptWhy": "空格紧贴在名词 <b>day</b> 前面——修饰名词、说明\"什么样的 day\"，充当<b>定语</b>。想想：名词前面该站什么词性的词？rain 变形容词怎么拼？",
    "answer": "rainy",
    "wrong": {
      "rain": {
        "type": "形式错",
        "rule": "修饰名词 day 要用形容词：rain → rainy"
      },
      "raining": {
        "type": "形式错",
        "rule": "这里修饰名词 day，不用 -ing 形式"
      },
      "raine": {
        "type": "拼写错",
        "rule": "rain 双写 n 再加 y：rainy"
      }
    },
    "clues": [
      "修饰名词 day → 用形容词",
      "rain → rainy（双写 n 加 -y）"
    ],
    "cheatRefs": [
      {
        "g": "词性转换",
        "rows": [
          0
        ]
      }
    ],
    "parts": [
      {
        "t": "What a",
        "c": "pred",
        "label": "感叹句"
      },
      {
        "blank": true,
        "label": "定语位置"
      },
      {
        "t": "day! Let's stay at home and read.",
        "c": "obj",
        "label": "表语中心词"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 1012,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "名词"
  },
  {
    "id": "b10-der3",
    "pre": "Too much work and too little rest may lead to ",
    "post": ".",
    "given": "ill",
    "pos": "名词",
    "point": "派生（名词↔动词↔形容词）",
    "pointOptions": [
      "派生（名词↔动词↔形容词）",
      "形容词变副词",
      "单复数（不规则）",
      "系动词后接形容词"
    ],
    "pointHint": "介词 to 后面站名词——\"疾病\"，ill 加 -ness 变名词。",
    "icptWhy": "空格跟在介词 <b>to</b> 后面，是\"导致\"的对象，作介词的<b>宾语</b>。想想：介词后面该站什么词性的词？ill 变名词怎么拼？",
    "answer": "illness",
    "wrong": {
      "ill": {
        "type": "形式错",
        "rule": "介词 to 后面要站名词：ill → illness"
      },
      "ills": {
        "type": "形式错",
        "rule": "ill 变名词加 -ness：illness，不是加 s"
      },
      "illly": {
        "type": "拼写错",
        "rule": "这里要名词\"疾病\"，不是副词"
      }
    },
    "clues": [
      "介词 to + 名词",
      "ill → illness（加 -ness）"
    ],
    "cheatRefs": [
      {
        "g": "词性转换",
        "rows": [
          2
        ]
      }
    ],
    "parts": [
      {
        "t": "Too much work and too little rest may lead to",
        "c": "subj",
        "label": "主语 + 谓语"
      },
      {
        "blank": true,
        "label": "介词宾语位置"
      },
      {
        "t": ".",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 1013,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b10-der4",
    "pre": "The ",
    "post": " of the bookshop is a friend of mine.",
    "given": "own",
    "pos": "名词",
    "point": "派生（名词↔动词↔形容词）",
    "pointOptions": [
      "派生（名词↔动词↔形容词）",
      "形容词变副词",
      "单复数（不规则）",
      "系动词后接形容词"
    ],
    "pointHint": "空格后面 of the bookshop——指\"书店的主人\"，own 加 -er 变名词。",
    "icptWhy": "空格前面是 <b>The</b>、后面跟着 of the bookshop——空格要站一个指\"人\"的名词中心词。想想：动词 own 变成\"拥有者\"这样的人，该怎么变？",
    "answer": "owner",
    "wrong": {
      "own": {
        "type": "形式错",
        "rule": "The 后面要站名词中心词，own 要变成名词"
      },
      "owning": {
        "type": "形式错",
        "rule": "指\"拥有的人\"用 -er，不用 -ing"
      },
      "owned": {
        "type": "形式错",
        "rule": "过去分词不作这句话的中心名词"
      }
    },
    "clues": [
      "the + 名词 + of → own 变名词",
      "own → owner（加 -er）"
    ],
    "cheatRefs": [
      {
        "g": "词性转换",
        "rows": [
          1
        ]
      }
    ],
    "parts": [
      {
        "t": "The",
        "c": "attrib",
        "label": "定语"
      },
      {
        "blank": true,
        "label": "主语中心词"
      },
      {
        "t": "of the bookshop",
        "c": "obj",
        "label": "of 短语"
      },
      {
        "t": "is a friend of mine.",
        "c": "pred",
        "label": "谓语"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 1014,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b10-irp1",
    "pre": "Cats like catching ",
    "post": " in the houses.",
    "given": "mouse",
    "pos": "名词",
    "point": "单复数（不规则）",
    "pointOptions": [
      "单复数（不规则）",
      "单复数（规则）",
      "所有格 · 's/of",
      "派生（名词↔动词↔形容词）"
    ],
    "pointHint": "泛指抓老鼠——mouse 的复数是不规则变化，怎么拼？",
    "icptWhy": "空格是 <b>catching</b> 的对象，泛指这一类动物，要用复数。想想：mouse 的复数怎么拼？",
    "answer": "mice",
    "wrong": {
      "mouses": {
        "type": "拼写错",
        "rule": "mouse 的复数是不规则的：mice"
      },
      "mices": {
        "type": "拼写错",
        "rule": "mice 本身已是复数，不再加 s"
      },
      "mouse": {
        "type": "形式错",
        "rule": "泛指这一类动物要用复数"
      }
    },
    "clues": [
      "泛指一类动物 → 复数",
      "mouse → mice（不规则复数）"
    ],
    "cheatRefs": [
      {
        "g": "名词",
        "rows": [
          7
        ]
      }
    ],
    "parts": [
      {
        "t": "Cats like catching",
        "c": "pred",
        "label": "主谓"
      },
      {
        "blank": true,
        "label": "宾语位置"
      },
      {
        "t": "in the houses.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 1015,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "名词"
  },
  {
    "id": "b10-irp2",
    "pre": "The shoes are too small for my ",
    "post": ".",
    "given": "foot",
    "pos": "名词",
    "point": "单复数（不规则）",
    "pointOptions": [
      "单复数（不规则）",
      "单复数（规则）",
      "所有格 · 's/of",
      "派生（名词↔动词↔形容词）"
    ],
    "pointHint": "一双鞋挤的是两只脚——foot 的复数是不规则变化，怎么拼？",
    "icptWhy": "空格跟在 <b>my</b> 后面作介词 for 的<b>宾语</b>中心词——鞋小挤的是两只脚。想想：foot 的复数怎么拼？",
    "answer": "feet",
    "wrong": {
      "foots": {
        "type": "拼写错",
        "rule": "foot 的复数是不规则的：feet"
      },
      "feets": {
        "type": "拼写错",
        "rule": "feet 本身已是复数，不再加 s"
      },
      "foot": {
        "type": "形式错",
        "rule": "鞋子小挤的是两只脚，用复数"
      }
    },
    "clues": [
      "两只脚 → 复数",
      "foot → feet（不规则复数）"
    ],
    "cheatRefs": [
      {
        "g": "名词",
        "rows": [
          7
        ]
      }
    ],
    "parts": [
      {
        "t": "The shoes are too small for my",
        "c": "pred",
        "label": "主系表"
      },
      {
        "blank": true,
        "label": "介词宾语中心词"
      },
      {
        "t": ".",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 1016,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "名词"
  },
  {
    "id": "b10-irp3",
    "pre": "My uncle keeps twenty ",
    "post": " on his farm.",
    "given": "sheep",
    "pos": "名词",
    "point": "单复数（不规则）",
    "pointOptions": [
      "单复数（不规则）",
      "单复数（规则）",
      "所有格 · 's/of",
      "派生（名词↔动词↔形容词）"
    ],
    "pointHint": "sheep 的单复数同形——twenty sheep 保持原形，不加 s。",
    "icptWhy": "空格跟在数词 <b>twenty</b> 后面——大于 1 的数词后接复数，而 sheep 的复数恰好还是原形。想想：sheep 需要变形吗？",
    "answer": "sheep",
    "wrong": {
      "sheeps": {
        "type": "拼写错",
        "rule": "sheep 的单复数同形，不能加 s"
      },
      "a sheep": {
        "type": "形式错",
        "rule": "twenty 后面直接接复数名词，不加冠词 a"
      },
      "sheep's": {
        "type": "形式错",
        "rule": "这里要填的是名词本身，不能变成所有格"
      }
    },
    "clues": [
      "twenty > 1 → 复数",
      "sheep 单复数同形 → 保持原形"
    ],
    "cheatRefs": [
      {
        "g": "名词",
        "rows": [
          4,
          7
        ]
      }
    ],
    "parts": [
      {
        "t": "My uncle keeps twenty",
        "c": "subj",
        "label": "主语 + 谓语"
      },
      {
        "blank": true,
        "label": "宾语中心词"
      },
      {
        "t": "on his farm.",
        "c": "adv",
        "label": "地点"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 1017,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "名词"
  },
  {
    "id": "b10-irp4",
    "pre": "The ",
    "post": " in the mountain village often walk a long way to school.",
    "given": "child",
    "pos": "名词",
    "point": "单复数（不规则）",
    "pointOptions": [
      "单复数（不规则）",
      "单复数（规则）",
      "所有格 · 's/of",
      "派生（名词↔动词↔形容词）"
    ],
    "pointHint": "后面 walk 用原形、说的是这群孩子——child 的复数是不规则变化，怎么拼？",
    "icptWhy": "空格自己站在<b>主语</b>位置，后面谓语 walk 是复数动词的形式，说明主语不止一个。想想：child 的复数怎么拼？",
    "answer": "children",
    "wrong": {
      "childs": {
        "type": "拼写错",
        "rule": "child 的复数是不规则的：children"
      },
      "childrens": {
        "type": "拼写错",
        "rule": "children 本身已是复数，不再加 s"
      },
      "child": {
        "type": "形式错",
        "rule": "后面的谓语 walk 说明主语是复数"
      }
    },
    "clues": [
      "主语复数（谓语 walk）→ 复数名词",
      "child → children（不规则复数）"
    ],
    "cheatRefs": [
      {
        "g": "名词",
        "rows": [
          7
        ]
      }
    ],
    "parts": [
      {
        "t": "The",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "主语中心词"
      },
      {
        "t": "in the mountain village often walk a long way to school.",
        "c": "pred",
        "label": "谓语余部"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 1018,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "名词"
  },
  {
    "id": "b10-pre1",
    "pre": "—Where is Mr Wang?—He ",
    "post": " a report in the office.",
    "given": "write",
    "pos": "动词",
    "point": "现在进行时",
    "pointOptions": [
      "现在进行时",
      "一般现在时",
      "过去进行时",
      "一般将来时"
    ],
    "pointHint": "答句说的是 Mr Wang 此刻正在做的事——is + writing（去 e 加 -ing）。",
    "icptWhy": "空格在主语 <b>He</b> 后面充当<b>谓语</b>，问句问\"在哪\"，答句说的正是他此刻在做的事。想想：回答\"正在做什么\"，谓语该是什么结构？",
    "answer": "is writing",
    "wrong": {
      "writes": {
        "type": "形式错",
        "rule": "答句说的是此刻正在做的事，要用进行时"
      },
      "wrote": {
        "type": "形式错",
        "rule": "问的是现在，不用过去时"
      },
      "is write": {
        "type": "拼写错",
        "rule": "进行时里动词要加 -ing：is writing"
      }
    },
    "clues": [
      "此刻正在做 → 现在进行时",
      "He 三单 → is + writing（去 e 加 -ing）"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "—Where is Mr Wang?—He",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "空格"
      },
      {
        "t": "a report in the office.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 1019,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b10-pre2",
    "pre": "It ",
    "post": " outside now. Take an umbrella when you go out.",
    "given": "rain",
    "pos": "动词",
    "point": "现在进行时",
    "pointOptions": [
      "现在进行时",
      "一般现在时",
      "过去进行时",
      "一般将来时"
    ],
    "pointHint": "now + 拿伞的叮嘱——雨此刻正在下：is + raining。",
    "icptWhy": "空格在主语 <b>It</b> 后面充当<b>谓语</b>，now 把下雨拉到了此刻。想想：正在发生的动作，谓语该是什么结构？",
    "answer": "is raining",
    "wrong": {
      "rains": {
        "type": "形式错",
        "rule": "now 提示动作正在进行，要用进行时"
      },
      "rained": {
        "type": "形式错",
        "rule": "说的是此刻的雨，不用过去时"
      },
      "is rain": {
        "type": "拼写错",
        "rule": "进行时里动词要加 -ing：is raining"
      }
    },
    "clues": [
      "now → 现在进行时",
      "It 三单 → is + raining（双写 n？不——rain 直加 -ing）"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "It",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "空格"
      },
      {
        "t": "outside now. Take an umbrella when you go out.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 1020,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b10-pre3",
    "pre": "The students ",
    "post": " for the coming exam these days.",
    "given": "prepare",
    "pos": "动词",
    "point": "现在进行时",
    "pointOptions": [
      "现在进行时",
      "一般现在时",
      "过去进行时",
      "一般将来时"
    ],
    "pointHint": "these days 说的是这段时间正在进行的事——are + preparing（去 e 加 -ing）。",
    "icptWhy": "空格在主语 <b>The students</b> 后面充当<b>谓语</b>，these days 说的是这一阵子正在进行的事。想想：一段时间里正在进行的动作，谓语该是什么结构？",
    "answer": "are preparing",
    "wrong": {
      "prepare": {
        "type": "形式错",
        "rule": "these days 强调这段时间正在进行，用进行时"
      },
      "prepared": {
        "type": "形式错",
        "rule": "these days 是现在的时间，不用过去时"
      },
      "are prepare": {
        "type": "拼写错",
        "rule": "进行时里动词要加 -ing：are preparing"
      }
    },
    "clues": [
      "these days → 现在进行时",
      "The students 复数 → are + preparing"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "The students",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "空格"
      },
      {
        "t": "for the coming exam these days.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 1021,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b10-pre4",
    "pre": "Look! The boys ",
    "post": " kites in the field.",
    "given": "fly",
    "pos": "动词",
    "point": "现在进行时",
    "pointOptions": [
      "现在进行时",
      "一般现在时",
      "过去进行时",
      "一般将来时"
    ],
    "pointHint": "Look! 提示动作正在发生；the boys 是复数 → are + playing。",
    "icptWhy": "空格在主语 <b>The boys</b> 后面充当<b>谓语</b>，句首的 Look! 把动作拉到了此刻。想想：正在发生、主语又是复数，谓语该是什么结构？",
    "answer": "are flying",
    "wrong": {
      "fly": {
        "type": "形式错",
        "rule": "Look! 提示动作正在发生，要用进行时"
      },
      "is flying": {
        "type": "形式错",
        "rule": "the boys 是复数，be 用 are"
      },
      "are fly": {
        "type": "拼写错",
        "rule": "进行时里动词要加 -ing：are flying"
      }
    },
    "clues": [
      "Look! → 现在进行时",
      "The boys 复数 → are + flying"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "Look! The boys",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "空格"
      },
      {
        "t": "kites in the field.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 1022,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b10-sim1",
    "pre": "—What ",
    "post": " your mother do?—She is a nurse.",
    "given": "do",
    "pos": "动词",
    "point": "一般现在时",
    "pointOptions": [
      "一般现在时",
      "三单（主谓一致）",
      "一般过去时",
      "现在进行时"
    ],
    "pointHint": "问职业是现在的常规——一般现在时；your mother 是三单，助动词 do 该用哪个形式？",
    "icptWhy": "空格在主语 <b>your mother</b> 前面充当疑问句的<b>助动词</b>——问的是职业这个常规情况。想想：三单主语的一般现在时疑问句，助动词用哪个？",
    "answer": "does",
    "wrong": {
      "do": {
        "type": "形式错",
        "rule": "your mother 是第三人称单数，助动词用 does"
      },
      "did": {
        "type": "形式错",
        "rule": "问的是现在的职业，不用过去时"
      },
      "is": {
        "type": "形式错",
        "rule": "后面动词 do 用原形，疑问要借助动词 does"
      }
    },
    "clues": [
      "一般现在时疑问句 + 三单主语 → does",
      "does your mother do"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          2,
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "—What",
        "c": "pred",
        "label": "疑问句"
      },
      {
        "blank": true,
        "label": "助动词位置"
      },
      {
        "t": "your mother do?—She is a nurse.",
        "c": "pred",
        "label": "主语 + 实义动词"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 1023,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b10-sim2",
    "pre": "My parents ",
    "post": " a walk after supper every day.",
    "given": "take",
    "pos": "动词",
    "point": "一般现在时",
    "pointOptions": [
      "一般现在时",
      "三单（主谓一致）",
      "一般过去时",
      "现在进行时"
    ],
    "pointHint": "every day 是平日的习惯——一般现在时；parents 是复数，动词用原形。",
    "icptWhy": "空格在主语 <b>My parents</b> 后面充当<b>谓语</b>，every day 说的是每日的常规。想想：习惯性的动作、主语又是复数，谓语位置的词要变形吗？",
    "answer": "take",
    "wrong": {
      "takes": {
        "type": "形式错",
        "rule": "parents 是复数主语，动词用原形 take"
      },
      "took": {
        "type": "形式错",
        "rule": "every day 是现在的习惯，不用过去时"
      },
      "taking": {
        "type": "形式错",
        "rule": "这里没有 be 动词搭伴，不能用 -ing 形式"
      }
    },
    "clues": [
      "every day → 一般现在时",
      "parents 复数 → take 原形"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "My parents",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "空格"
      },
      {
        "t": "a walk after supper every day.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 1024,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b10-sim3",
    "pre": "There ",
    "post": " a lot of people in the park on weekends.",
    "given": "be",
    "pos": "动词",
    "point": "一般现在时",
    "pointOptions": [
      "一般现在时",
      "三单（主谓一致）",
      "一般过去时",
      "现在进行时"
    ],
    "pointHint": "on weekends 说的是每逢周末的常态；people 是集合复数——be 该用哪个形式？",
    "icptWhy": "空格是 <b>There be</b> 句型的谓语位置，真正的主语是后面的 <b>a lot of people</b>——人不止一个。想想：There be 里的 be 跟着谁变？",
    "answer": "are",
    "wrong": {
      "is": {
        "type": "形式错",
        "rule": "真正主语 people 是复数，be 用 are"
      },
      "was": {
        "type": "形式错",
        "rule": "on weekends 是现在的常态，不用过去时"
      },
      "be": {
        "type": "形式错",
        "rule": "陈述句里 be 要跟着主语变成 are"
      }
    },
    "clues": [
      "on weekends → 一般现在时",
      "people 复数 → There are"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "There",
        "c": "pred",
        "label": "There be 句型"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": "a lot of people in the park on weekends.",
        "c": "subj",
        "label": "真正主语 + 地点时间"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 1025,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b10-pa1",
    "pre": "—What were you doing when the fire started?—I ",
    "post": " TV in the living room.",
    "given": "watch",
    "pos": "动词",
    "point": "过去进行时",
    "pointOptions": [
      "过去进行时",
      "现在进行时",
      "一般过去时",
      "过去分词（被动 / 完成）"
    ],
    "pointHint": "问句用过去进行时提问那一刻正在做的事——回答同一结构：was + watching。",
    "icptWhy": "空格在主语 <b>I</b> 后面充当<b>谓语</b>，问句问的是火起那一刻正在做的事。想想：回答过去某刻正在进行的动作，沿用什么结构？",
    "answer": "was watching",
    "wrong": {
      "watched": {
        "type": "形式错",
        "rule": "问的是那一刻\"正在\"看电视，用过去进行时"
      },
      "am watching": {
        "type": "形式错",
        "rule": "时间在过去（when the fire started），不用现在进行时"
      },
      "was watch": {
        "type": "拼写错",
        "rule": "过去进行时里动词加 -ing：was watching"
      }
    },
    "clues": [
      "问句过去进行时 → 回答同结构",
      "I → was + watching"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          5
        ]
      }
    ],
    "parts": [
      {
        "t": "—What were you doing when the fire started?—I",
        "c": "pred",
        "label": "问句 + 答句主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": "TV in the living room.",
        "c": "obj",
        "label": "宾语 + 地点"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 1026,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b10-pa2",
    "pre": "At eight yesterday evening, some boys ",
    "post": " games on the playground.",
    "given": "play",
    "pos": "动词",
    "point": "过去进行时",
    "pointOptions": [
      "过去进行时",
      "现在进行时",
      "一般过去时",
      "过去分词（被动 / 完成）"
    ],
    "pointHint": "at eight yesterday evening 是过去的时刻——那一刻男孩们正在打球。",
    "icptWhy": "空格在主语 <b>some boys</b> 后面充当<b>谓语</b>，at eight yesterday evening 点出过去的时刻。想想：过去某刻正在进行的动作，主语又是复数，谓语该是什么结构？",
    "answer": "were playing",
    "wrong": {
      "played": {
        "type": "形式错",
        "rule": "at eight yesterday evening 点的是那一刻正在进行的动作"
      },
      "are playing": {
        "type": "形式错",
        "rule": "时间在昨天晚上，不用现在进行时"
      },
      "were play": {
        "type": "拼写错",
        "rule": "过去进行时里动词加 -ing：were playing"
      }
    },
    "clues": [
      "at eight yesterday evening（过去时刻）→ 过去进行时",
      "some boys 复数 → were + playing"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          5
        ]
      }
    ],
    "parts": [
      {
        "t": "At eight yesterday evening, some boys",
        "c": "subj",
        "label": "时间状语 + 主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": "games on the playground.",
        "c": "obj",
        "label": "宾语 + 地点"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 1027,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b10-pa3",
    "pre": "She ",
    "post": " her room when her mother came back home.",
    "given": "clean",
    "pos": "动词",
    "point": "过去进行时",
    "pointOptions": [
      "过去进行时",
      "现在进行时",
      "一般过去时",
      "过去分词（被动 / 完成）"
    ],
    "pointHint": "when her mother came back——妈妈回来那一刻，她正在打扫。",
    "icptWhy": "空格在主语 <b>She</b> 后面充当<b>谓语</b>，when 从句点出\"妈妈回来\"那一刻。想想：过去某刻正在进行的动作，谓语该是什么结构？",
    "answer": "was cleaning",
    "wrong": {
      "cleaned": {
        "type": "形式错",
        "rule": "when 从句点的是那一刻正在进行的动作，用过去进行时"
      },
      "is cleaning": {
        "type": "形式错",
        "rule": "came back 是过去的事，不用现在进行时"
      },
      "was clean": {
        "type": "拼写错",
        "rule": "过去进行时里动词加 -ing：was cleaning"
      }
    },
    "clues": [
      "when her mother came back（过去时点）→ 过去进行时",
      "She 三单 → was + cleaning"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          5
        ]
      }
    ],
    "parts": [
      {
        "t": "She",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "空格"
      },
      {
        "t": "her room when her mother came back home.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 1028,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b10-inf1",
    "pre": "The little girl hopes ",
    "post": " her mother with the housework.",
    "given": "help",
    "pos": "动词",
    "point": "不定式作宾语",
    "pointOptions": [
      "不定式作宾语",
      "动名词作宾语",
      "情态动词后接原形",
      "介词后 doing"
    ],
    "pointHint": "hope 后面接带 to 的不定式作宾语——\"希望帮妈妈\"做家务。",
    "icptWhy": "空格跟在 <b>hopes</b> 后面——hopes 已是谓语，空格是它盼着的另一件事，作<b>宾语</b>。想想：hope 后面安排动作时，常用什么形式？",
    "answer": "to help",
    "wrong": {
      "help": {
        "type": "形式错",
        "rule": "hope 后面接带 to 的不定式：hope to do"
      },
      "helping": {
        "type": "形式错",
        "rule": "hope 后面不接 doing，接 to do"
      },
      "helped": {
        "type": "形式错",
        "rule": "盼的是还没做的事，不用过去式"
      }
    },
    "clues": [
      "hope → hope to do（不定式作宾语）",
      "hopes to help her mother"
    ],
    "cheatRefs": [
      {
        "g": "非谓语",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "The little girl hopes",
        "c": "subj",
        "label": "主语 + 谓语"
      },
      {
        "blank": true,
        "label": "宾语位置"
      },
      {
        "t": "her mother with the housework.",
        "c": "obj",
        "label": "不定式的宾语 + 补语"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 1029,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b10-inf2",
    "pre": "The tourists decided ",
    "post": " the Great Wall the next morning.",
    "given": "visit",
    "pos": "动词",
    "point": "不定式作宾语",
    "pointOptions": [
      "不定式作宾语",
      "动名词作宾语",
      "情态动词后接原形",
      "介词后 doing"
    ],
    "pointHint": "decide 后面接带 to 的不定式作宾语——\"决定去参观\"长城。",
    "icptWhy": "空格跟在 <b>decided</b> 后面——decided 已是谓语，空格是它安排的另一个动作，作<b>宾语</b>。想想：decide 这类动词后面安排动作时，常用什么形式？",
    "answer": "to visit",
    "wrong": {
      "visit": {
        "type": "形式错",
        "rule": "decide 后面接带 to 的不定式：decide to do"
      },
      "visiting": {
        "type": "形式错",
        "rule": "decide 后面不接 doing，接 to do"
      },
      "visited": {
        "type": "形式错",
        "rule": "不定式不作过去式"
      }
    },
    "clues": [
      "decide → decide to do（不定式作宾语）",
      "decided to visit the Great Wall"
    ],
    "cheatRefs": [
      {
        "g": "非谓语",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "The tourists decided",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "空格"
      },
      {
        "t": "the Great Wall the next morning.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 1030,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b10-inf3",
    "pre": "Mr Li asked us ",
    "post": " the classroom after school.",
    "given": "clean",
    "pos": "动词",
    "point": "不定式作宾语",
    "pointOptions": [
      "不定式作宾语",
      "动名词作宾语",
      "情态动词后接原形",
      "介词后 doing"
    ],
    "pointHint": "ask sb to do sth——\"叫我们放学后打扫\"教室，空格站不定式。",
    "icptWhy": "空格前面是 <b>asked us</b>——\"叫某人做某事\"的结构里，空格是那个被安排的动作。想想：ask sb 后面安排动作，用什么形式开头？",
    "answer": "to clean",
    "wrong": {
      "clean": {
        "type": "形式错",
        "rule": "ask sb to do sth：要加 to"
      },
      "cleaning": {
        "type": "形式错",
        "rule": "ask sb 后面不接 doing，接 to do"
      },
      "cleaned": {
        "type": "形式错",
        "rule": "ask sb to do 表安排，不用过去式"
      }
    },
    "clues": [
      "ask sb to do sth → to clean",
      "asked us to clean the classroom"
    ],
    "cheatRefs": [
      {
        "g": "非谓语",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "Mr Li asked us",
        "c": "pred",
        "label": "谓语 + 宾语"
      },
      {
        "blank": true,
        "label": "宾补位置"
      },
      {
        "t": "the classroom after school.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 1031,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b10-adv1",
    "pre": "He was hurt ",
    "post": " in the football match yesterday.",
    "given": "bad",
    "pos": "副词",
    "point": "形容词变副词",
    "subPoints": [
      "修饰实义动词"
    ],
    "pointOptions": [
      "形容词变副词",
      "修饰实义动词",
      "副词比较级 / 最高级",
      "系动词后接形容词"
    ],
    "pointHint": "空格修饰 hurt（伤得怎么样）——bad 加 -ly 变副词。",
    "icptWhy": "空格说明 <b>hurt</b> 伤得怎么样——修饰的是动作，充当<b>状语</b>。想想：修饰动作该是形容词还是别的词性的词？",
    "answer": "badly",
    "wrong": {
      "bad": {
        "type": "形式错",
        "rule": "修饰动词 hurt 要用副词：bad → badly"
      },
      "worse": {
        "type": "形式错",
        "rule": "这里没有比较对象，不用比较级"
      },
      "badlly": {
        "type": "拼写错",
        "rule": "bad 直接加 -ly：badly"
      }
    },
    "clues": [
      "修饰动作 hurt → 副词",
      "bad → badly（直加 -ly）"
    ],
    "cheatRefs": [
      {
        "g": "副词",
        "rows": [
          0
        ]
      }
    ],
    "parts": [
      {
        "t": "He was hurt",
        "c": "pred",
        "label": "主语 + 谓语"
      },
      {
        "blank": true,
        "label": "状语位置"
      },
      {
        "t": "in the football match yesterday.",
        "c": "adv",
        "label": "地点 + 时间"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 1032,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b10-adv2",
    "pre": "The moon is shining ",
    "post": " in the sky tonight.",
    "given": "bright",
    "pos": "副词",
    "point": "形容词变副词",
    "subPoints": [
      "修饰实义动词"
    ],
    "pointOptions": [
      "形容词变副词",
      "修饰实义动词",
      "副词比较级 / 最高级",
      "系动词后接形容词"
    ],
    "pointHint": "空格修饰动作 shining（照得怎么样）——bright 加 -ly 变副词。",
    "icptWhy": "空格跟在谓语动词 <b>is shining</b> 后面，说明月亮照的样子——修饰的是动作。想想：修饰动作该是形容词还是别的词性的词？",
    "answer": "brightly",
    "wrong": {
      "bright": {
        "type": "形式错",
        "rule": "修饰动作 shining 要用副词：bright → brightly"
      },
      "brighter": {
        "type": "形式错",
        "rule": "这里没有比较对象，不用比较级"
      },
      "brightness": {
        "type": "形式错",
        "rule": "-ness 变出的是名词，这里要修饰动作"
      }
    },
    "clues": [
      "修饰动作 shining → 副词",
      "bright → brightly（直加 -ly）"
    ],
    "cheatRefs": [
      {
        "g": "副词",
        "rows": [
          0
        ]
      }
    ],
    "parts": [
      {
        "t": "The moon is shining",
        "c": "subj",
        "label": "主语 + 谓语"
      },
      {
        "blank": true,
        "label": "状语位置"
      },
      {
        "t": "in the sky tonight.",
        "c": "adv",
        "label": "地点 + 时间"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 1033,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b10-adv3",
    "pre": "The lights went out ",
    "post": ", and the room became dark.",
    "given": "sudden",
    "pos": "副词",
    "point": "形容词变副词",
    "subPoints": [
      "修饰实义动词"
    ],
    "pointOptions": [
      "形容词变副词",
      "修饰实义动词",
      "副词比较级 / 最高级",
      "系动词后接形容词"
    ],
    "pointHint": "空格说明灯\"突然\"灭掉——修饰动作，sudden 加 -ly 变副词。",
    "icptWhy": "空格跟在谓语 <b>went out</b> 后面，说明灭灯这个动作发生的方式。想想：修饰动作该是形容词还是别的词性的词？",
    "answer": "suddenly",
    "wrong": {
      "sudden": {
        "type": "形式错",
        "rule": "修饰动作 went out 要用副词：sudden → suddenly"
      },
      "suddenlly": {
        "type": "拼写错",
        "rule": "sudden 直接加 -ly：suddenly"
      },
      "suddenness": {
        "type": "形式错",
        "rule": "-ness 变出的是名词，这里要修饰动作"
      }
    },
    "clues": [
      "修饰动作 went out → 副词",
      "sudden → suddenly（直加 -ly）"
    ],
    "cheatRefs": [
      {
        "g": "副词",
        "rows": [
          0
        ]
      }
    ],
    "parts": [
      {
        "t": "The lights went out",
        "c": "subj",
        "label": "主语 + 谓语"
      },
      {
        "blank": true,
        "label": "状语位置"
      },
      {
        "t": ", and the room became dark.",
        "c": "pred",
        "label": "并列分句"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 1034,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b10-cmp1",
    "pre": "Maths is ",
    "post": " than physics for me.",
    "given": "easy",
    "pos": "形容词",
    "point": "比较级",
    "pointOptions": [
      "比较级",
      "最高级",
      "形容词变副词",
      "系动词后接形容词"
    ],
    "pointHint": "than 点出比较对象——easy 变 y 为 i 加 -er。",
    "icptWhy": "空格站在 <b>is</b> 后面作<b>表语</b>，后面跟着 than physics——比较的标志词。想想：than 前面的形容词该用什么形式？easy 怎么变？",
    "answer": "easier",
    "wrong": {
      "easy": {
        "type": "形式错",
        "rule": "than 点出比较，用比较级 easier"
      },
      "more easy": {
        "type": "拼写错",
        "rule": "easy 的比较级是变 y 为 i 加 -er：easier"
      },
      "easiest": {
        "type": "形式错",
        "rule": "than 是两两比较，不用最高级"
      }
    },
    "clues": [
      "than → 比较级",
      "easy → easier（y → i 加 -er）"
    ],
    "cheatRefs": [
      {
        "g": "形容词",
        "rows": [
          2
        ]
      }
    ],
    "parts": [
      {
        "t": "Maths is",
        "c": "subj",
        "label": "主语 + 系动词"
      },
      {
        "blank": true,
        "label": "表语位置"
      },
      {
        "t": "than physics for me.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 1035,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b10-cmp2",
    "pre": "My father is much ",
    "post": " on Mondays than on other days.",
    "given": "busy",
    "pos": "形容词",
    "point": "比较级",
    "pointOptions": [
      "比较级",
      "最高级",
      "形容词变副词",
      "系动词后接形容词"
    ],
    "pointHint": "than 点出比较对象，much 加强语气——busy 变 y 为 i 加 -er。",
    "icptWhy": "空格站在 <b>is</b> 后面作<b>表语</b>，than on other days 点出比较对象，much 加强比较。想想：busy 的比较级怎么拼？",
    "answer": "busier",
    "wrong": {
      "busy": {
        "type": "形式错",
        "rule": "than 点出比较，用比较级 busier"
      },
      "busyer": {
        "type": "拼写错",
        "rule": "busy 变 y 为 i 再加 -er：busier"
      },
      "busiest": {
        "type": "形式错",
        "rule": "than 是两两比较，不用最高级"
      }
    },
    "clues": [
      "than + much 加强 → 比较级",
      "busy → busier（y → i 加 -er）"
    ],
    "cheatRefs": [
      {
        "g": "形容词",
        "rows": [
          2,
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "My father is much",
        "c": "subj",
        "label": "主语 + 系动词"
      },
      {
        "blank": true,
        "label": "表语位置"
      },
      {
        "t": "on Mondays than on other days.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 1036,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b10-sup1",
    "pre": "The ",
    "post": " box of the three is mine.",
    "given": "heavy",
    "pos": "形容词",
    "point": "最高级",
    "pointOptions": [
      "最高级",
      "比较级",
      "系动词后接形容词",
      "形容词变副词"
    ],
    "pointHint": "the + 空格、of the three 圈出三个箱子的范围——heavy 的最高级怎么拼（词尾 y 呢）？",
    "icptWhy": "空格前面是 <b>the</b>、后面 of the three 圈出了三个的比较范围。想想：\"the + …\"加范围，heavy 该用什么形式？",
    "answer": "heaviest",
    "wrong": {
      "heavy": {
        "type": "形式错",
        "rule": "the + of the three 范围，用最高级 heaviest"
      },
      "heavier": {
        "type": "形式错",
        "rule": "of the three 是三者范围，用最高级不用比较级"
      },
      "most heavy": {
        "type": "拼写错",
        "rule": "heavy 的最高级是变 y 为 i 加 -est：heaviest"
      }
    },
    "clues": [
      "the + of the three 范围 → 最高级",
      "heavy → heaviest（y → i 加 -est）"
    ],
    "cheatRefs": [
      {
        "g": "形容词",
        "rows": [
          4
        ]
      }
    ],
    "parts": [
      {
        "t": "The",
        "c": "attrib",
        "label": "定语"
      },
      {
        "blank": true,
        "label": "定语位置"
      },
      {
        "t": "box of the three is mine.",
        "c": "subj",
        "label": "主语中心词"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 1037,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b10-sup2",
    "pre": "Which is the ",
    "post": " season to visit Tianjin?",
    "given": "good",
    "pos": "形容词",
    "point": "最高级",
    "pointOptions": [
      "最高级",
      "比较级",
      "系动词后接形容词",
      "形容词变副词"
    ],
    "pointHint": "the 后面挑\"最好的\"季节——good 的最高级是不规则变化，怎么拼？",
    "icptWhy": "空格前面是 <b>the</b>——在四季里挑\"最合适\"的一个，空格站最高级表语。想想：good 的最高级是什么？",
    "answer": "best",
    "wrong": {
      "good": {
        "type": "形式错",
        "rule": "the + 挑\"最好的\"，用最高级 best"
      },
      "better": {
        "type": "形式错",
        "rule": "问句在四季里挑一个，用最高级不用比较级"
      },
      "goodest": {
        "type": "拼写错",
        "rule": "good 的最高级是不规则的 best"
      }
    },
    "clues": [
      "the + 序数范围 → 最高级",
      "good → best（不规则）"
    ],
    "cheatRefs": [
      {
        "g": "形容词",
        "rows": [
          4
        ]
      }
    ],
    "parts": [
      {
        "t": "Which is the",
        "c": "pred",
        "label": "疑问句 + 系动词"
      },
      {
        "blank": true,
        "label": "表语位置"
      },
      {
        "t": "season to visit Tianjin?",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 1038,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b10-num1",
    "pre": "It's Lucy's ",
    "post": " birthday next Friday. She will be five years old.",
    "given": "five",
    "pos": "数词",
    "point": "基数词变序数词",
    "pointOptions": [
      "基数词变序数词",
      "the + 序数词表\"第几\"",
      "单复数（规则）",
      "派生（名词↔动词↔形容词）"
    ],
    "pointHint": "\"第五个生日\"——five 的序数词是特殊拼法（ve 变 f 加 th）。",
    "icptWhy": "空格紧贴在名词 <b>birthday</b> 前面，说明\"第几个生日\"，充当<b>定语</b>。想想：表示\"第五\"这种顺序，five 怎么变？",
    "answer": "fifth",
    "wrong": {
      "five": {
        "type": "形式错",
        "rule": "\"第五个生日\"表顺序，用序数词 fifth"
      },
      "fiveth": {
        "type": "拼写错",
        "rule": "five 变序数词是 ve 变 f 加 th：fifth"
      },
      "fifths": {
        "type": "形式错",
        "rule": "序数词不加 s"
      }
    },
    "clues": [
      "\"第五个生日\" → 序数词",
      "five → fifth（ve → f 加 th，不规则）"
    ],
    "cheatRefs": [
      {
        "g": "数词",
        "rows": [
          0,
          2
        ]
      }
    ],
    "parts": [
      {
        "t": "It's Lucy's",
        "c": "pred",
        "label": "主系表 + 定语"
      },
      {
        "blank": true,
        "label": "定语位置"
      },
      {
        "t": "birthday next Friday. She will be five years old.",
        "c": "obj",
        "label": "宾语中心词"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 1039,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "数词"
  },
  {
    "id": "b10-ord1",
    "pre": "The ",
    "post": " lesson is the hardest one in this book.",
    "given": "twelve",
    "pos": "数词",
    "point": "the + 序数词表\"第几\"",
    "pointOptions": [
      "the + 序数词表\"第几\"",
      "基数词变序数词",
      "单复数（规则）",
      "所有格 · 's/of"
    ],
    "pointHint": "the 后面表\"第十二课\"——twelve 变序数词是不规则拼法（ve 变 f 加 fth）。",
    "icptWhy": "空格前面是 <b>The</b>——\"the + 序数词\"表示\"第几\"，空格紧贴在名词 lesson 前面作<b>定语</b>。想想：the 后面表顺序的词形，twelve 怎么变？",
    "answer": "twelfth",
    "wrong": {
      "twelve": {
        "type": "形式错",
        "rule": "the 后面表\"第十二个\"，用序数词 twelfth"
      },
      "twelveth": {
        "type": "拼写错",
        "rule": "twelve 变 twelfth：ve 变 f 加 fth（不规则拼写）"
      },
      "twelves": {
        "type": "形式错",
        "rule": "序数词不加 s"
      }
    },
    "clues": [
      "the + 序数词 = 第几",
      "twelve → twelfth（ve → f 加 fth）"
    ],
    "cheatRefs": [
      {
        "g": "数词",
        "rows": [
          0,
          2
        ]
      }
    ],
    "parts": [
      {
        "t": "The",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "定语位置"
      },
      {
        "t": "lesson is the hardest one in this book.",
        "c": "pred",
        "label": "谓语 + 比较说明"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 1040,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "数词"
  },
  {
    "id": "b10-tri1",
    "pre": "Tom often ",
    "post": " football matches with his father at weekends.",
    "given": "watch",
    "pos": "动词",
    "point": "三单（主谓一致）",
    "subPoints": [
      "一般现在时"
    ],
    "pointOptions": [
      "三单（主谓一致）",
      "一般现在时",
      "一般过去时",
      "现在进行时"
    ],
    "pointHint": "Tom 是第三人称单数、at weekends 是习惯——watch 加 -es。",
    "icptWhy": "空格在主语 <b>Tom</b> 后面充当<b>谓语</b>——at weekends 说的是每逢周末的习惯，主语是\"他\"。想想：第三人称单数做主语、一般现在时，watch 怎么变？",
    "answer": "watches",
    "wrong": {
      "watch": {
        "type": "形式错",
        "rule": "Tom 是第三人称单数，一般现在时动词加 -es"
      },
      "watchs": {
        "type": "拼写错",
        "rule": "watch 以 ch 结尾，加 -es：watches"
      },
      "watched": {
        "type": "形式错",
        "rule": "at weekends 是现在的习惯，不用过去时"
      }
    },
    "clues": [
      "Tom 三单 + 一般现在时 → 动词加 -es",
      "watch → watches（ch 结尾加 -es）"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          2,
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "Tom often",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "空格"
      },
      {
        "t": "football matches with his father at weekends.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 1041,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b10-pt1",
    "pre": "My father ",
    "post": " me a new schoolbag last Sunday.",
    "given": "buy",
    "pos": "动词",
    "point": "一般过去时",
    "pointOptions": [
      "一般过去时",
      "现在进行时",
      "过去进行时",
      "一般将来时"
    ],
    "pointHint": "last Sunday 是过去的时间——buy 的过去式是不规则变化，怎么拼？",
    "icptWhy": "空格在主语 <b>My father</b> 后面充当<b>谓语</b>，last Sunday 把动作放在了过去。想想：buy 的过去式怎么拼？",
    "answer": "bought",
    "wrong": {
      "buyed": {
        "type": "拼写错",
        "rule": "buy 的过去式是不规则的 bought"
      },
      "buys": {
        "type": "形式错",
        "rule": "last Sunday 是过去时间，不用三单"
      },
      "brought": {
        "type": "拼写错",
        "rule": "buy 的过去式是 bought；brought 是 bring 的过去式"
      }
    },
    "clues": [
      "last Sunday → 一般过去时",
      "buy → bought（不规则过去式）"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "My father",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "空格"
      },
      {
        "t": "me a new schoolbag last Sunday.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 1042,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b10-pos1",
    "pre": "The ",
    "post": " office is on the second floor.",
    "given": "teacher",
    "pos": "名词",
    "point": "所有格 · 's/of",
    "pointOptions": [
      "所有格 · 's/of",
      "单复数（规则）",
      "名词性物主",
      "派生（名词↔动词↔形容词）"
    ],
    "pointHint": "「老师的办公室」——指人的所属，teacher 加 's。",
    "icptWhy": "空格紧贴在名词 <b>office</b> 前面，说明这间办公室属于谁。想想：\"某某的\"这种所属关系，名词该怎么变？",
    "answer": "teacher's",
    "wrong": {
      "teacher": {
        "type": "形式错",
        "rule": "修饰 office 表示所属，teacher 要加 's"
      },
      "teachers": {
        "type": "形式错",
        "rule": "这里不是复数问题，是所属关系：teacher 加 's"
      },
      "teachers'": {
        "type": "拼写错",
        "rule": "句中说的是一位老师（单数），所有格直接加 's：teacher's"
      }
    },
    "clues": [
      "名词前面的所属 → 名词加所有格符号",
      "teacher → teacher's"
    ],
    "cheatRefs": [
      {
        "g": "名词",
        "rows": [
          8
        ]
      }
    ],
    "parts": [
      {
        "t": "The",
        "c": "attrib",
        "label": "定语"
      },
      {
        "blank": true,
        "label": "定语位置"
      },
      {
        "t": "office is on the second floor.",
        "c": "subj",
        "label": "主语中心词"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 1043,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "名词"
  },
  {
    "id": "b10-pr21",
    "pre": "Linda and ",
    "post": " mother often go shopping on Sundays.",
    "given": "she",
    "pos": "代词",
    "point": "形容词性物主",
    "pointOptions": [
      "形容词性物主",
      "名词性物主",
      "主格 / 宾格",
      "反身代词"
    ],
    "pointHint": "空格在名词 mother 前面——名词前面的物主代词是哪一类？she 要变成什么形？",
    "icptWhy": "空格紧贴在名词 <b>mother</b> 前面，说明这位妈妈属于谁。想想：名词前面表示\"她的\"，she 该变成哪个词？",
    "answer": "her",
    "wrong": {
      "hers": {
        "type": "形式错",
        "rule": "hers 是名词性物主代词，后面不接名词"
      },
      "she": {
        "type": "形式错",
        "rule": "she 是主格，不能作定语；表示\"她的\"要变成 her"
      }
    },
    "clues": [
      "名词 mother 前面 → 形容词性物主",
      "she → her"
    ],
    "cheatRefs": [
      {
        "g": "代词",
        "rows": [
          2
        ]
      }
    ],
    "parts": [
      {
        "t": "Linda and",
        "c": "subj",
        "label": "并列主语"
      },
      {
        "blank": true,
        "label": "定语位置"
      },
      {
        "t": "mother often go shopping on Sundays.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 1044,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "代词"
  },
  {
    "id": "b10-pr41",
    "pre": "We should learn to look after ",
    "post": " when our parents are away.",
    "given": "we",
    "pos": "代词",
    "point": "反身代词",
    "pointOptions": [
      "反身代词",
      "主格 / 宾格",
      "形容词性物主",
      "名词性物主"
    ],
    "pointHint": "照顾的对象就是主语 we 自己——该用哪一类代词？we 要变成什么形？",
    "icptWhy": "空格跟在短语动词 <b>look after</b> 后面作<b>宾语</b>——照顾的对象和主语 we 是同一批人。想想：主语和宾语是同一人（批人）时，代词用什么形式？",
    "answer": "ourselves",
    "wrong": {
      "us": {
        "type": "形式错",
        "rule": "主语和对象是同一批人，用反身代词 ourselves"
      },
      "our": {
        "type": "形式错",
        "rule": "our 是形容词性物主代词，后面要接名词；这里空格本身是宾语"
      },
      "ours": {
        "type": "形式错",
        "rule": "ours 是名词性物主代词，不作介词宾语指\"我们自己\""
      }
    },
    "clues": [
      "主语与宾语同一批人 → 反身代词",
      "we → ourselves"
    ],
    "cheatRefs": [
      {
        "g": "代词",
        "rows": [
          4
        ]
      }
    ],
    "parts": [
      {
        "t": "We should learn to look after",
        "c": "subj",
        "label": "主语 + 谓语"
      },
      {
        "blank": true,
        "label": "介词宾语位置"
      },
      {
        "t": "when our parents are away.",
        "c": "adv",
        "label": "时间状语从句"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 1045,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "代词"
  },
  {
    "id": "b10-pr11",
    "pre": "These photos are beautiful. Could you show ",
    "post": " to me?",
    "given": "they",
    "pos": "代词",
    "point": "主格 / 宾格",
    "pointOptions": [
      "主格 / 宾格",
      "形容词性物主",
      "名词性物主",
      "反身代词"
    ],
    "pointHint": "show 是动词——动词后面的人称代词要用哪一格？they 要变成什么形？",
    "icptWhy": "空格跟在动词 <b>show</b> 后面，是\"给看\"的对象，充当<b>宾语</b>。想想：动词后面的人称代词用什么格？",
    "answer": "them",
    "wrong": {
      "they": {
        "type": "形式错",
        "rule": "show 后面作宾语，they 要变宾格 them"
      },
      "their": {
        "type": "形式错",
        "rule": "their 是形容词性物主代词，后面要接名词"
      },
      "theirs": {
        "type": "形式错",
        "rule": "theirs 是名词性物主代词，不作动词宾语"
      }
    },
    "clues": [
      "动词 show 后 → 宾格",
      "they → them"
    ],
    "cheatRefs": [
      {
        "g": "代词",
        "rows": [
          0,
          1
        ]
      }
    ],
    "parts": [
      {
        "t": "These photos are beautiful. Could you show",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "空格"
      },
      {
        "t": "to me?",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 1046,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "代词"
  },
  {
    "id": "b10-mod1",
    "pre": "You must ",
    "post": " eye exercises every day to protect your eyes.",
    "given": "do",
    "pos": "动词",
    "point": "情态动词后接原形",
    "pointOptions": [
      "情态动词后接原形",
      "一般现在时",
      "不定式作宾语",
      "动名词作宾语"
    ],
    "pointHint": "must 是情态动词——它后面永远站动词原形：do 不变形。",
    "icptWhy": "空格前面是 <b>must</b>，空格在它后面充当谓语的核心，后面还带着宾语 eye exercises。想想：能站在情态动词后面的，是什么形式的动词？",
    "answer": "do",
    "wrong": {
      "does": {
        "type": "形式错",
        "rule": "must 后面接动词原形，不加 -es"
      },
      "doing": {
        "type": "形式错",
        "rule": "must 后面接动词原形，不加 -ing"
      },
      "to do": {
        "type": "形式错",
        "rule": "must 后面直接接原形，不加 to"
      }
    },
    "clues": [
      "must 是情态动词 → 后接原形",
      "do 保持原形"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          0
        ]
      }
    ],
    "parts": [
      {
        "t": "You must",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "空格"
      },
      {
        "t": "eye exercises every day to protect your eyes.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 1047,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b10-ger1",
    "pre": "My cousin practises ",
    "post": " in the river every summer.",
    "given": "swim",
    "pos": "动词",
    "point": "动名词作宾语",
    "pointOptions": [
      "动名词作宾语",
      "不定式作宾语",
      "介词后 doing",
      "表目的 to do"
    ],
    "pointHint": "practise 后面固定接 doing——swim 双写 m 加 -ing。",
    "icptWhy": "空格跟在 <b>practises</b> 后面——practises 已是谓语，空格是它操练的对象，作<b>宾语</b>。想想：practise 后面安排动作时，用什么形式？",
    "answer": "swimming",
    "wrong": {
      "swim": {
        "type": "形式错",
        "rule": "practise 后面接 doing：practise doing sth"
      },
      "to swim": {
        "type": "形式错",
        "rule": "practise 后面不接 to do，接 doing"
      },
      "swiming": {
        "type": "拼写错",
        "rule": "swim 重读闭音节，双写 m 加 -ing：swimming"
      }
    },
    "clues": [
      "practise + doing",
      "swim → swimming（双写 m 加 -ing）"
    ],
    "cheatRefs": [
      {
        "g": "非谓语",
        "rows": [
          0
        ]
      }
    ],
    "parts": [
      {
        "t": "My cousin practises",
        "c": "subj",
        "label": "主语 + 谓语"
      },
      {
        "blank": true,
        "label": "宾语位置"
      },
      {
        "t": "in the river every summer.",
        "c": "adv",
        "label": "时间状语"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 1048,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b10-pur1",
    "pre": "She does morning exercises every day ",
    "post": " healthy.",
    "given": "keep",
    "pos": "动词",
    "point": "表目的 to do",
    "pointOptions": [
      "表目的 to do",
      "不定式作宾语",
      "动名词作宾语",
      "介词后 doing"
    ],
    "pointHint": "锻炼是手段、保持健康是目的——表目的用带 to 的不定式。",
    "icptWhy": "空格跟在 <b>does morning exercises</b> 后面，说明锻炼是为了什么，是<b>目的状语</b>。想想：表示\"为了做某事\"，动词前该加什么？",
    "answer": "to keep",
    "wrong": {
      "keep": {
        "type": "形式错",
        "rule": "表目的用带 to 的不定式：to keep"
      },
      "keeping": {
        "type": "形式错",
        "rule": "表目的不用 doing，用 to do"
      },
      "to keeping": {
        "type": "拼写错",
        "rule": "to 后面接动词原形：to keep"
      }
    },
    "clues": [
      "表目的 → to do",
      "does morning exercises to keep healthy"
    ],
    "cheatRefs": [
      {
        "g": "非谓语",
        "rows": [
          1
        ]
      }
    ],
    "parts": [
      {
        "t": "She does morning exercises every day",
        "c": "pred",
        "label": "主谓"
      },
      {
        "blank": true,
        "label": "目的状语位置"
      },
      {
        "t": "healthy.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 1049,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b10-i1",
    "pre": "The girl is good at ",
    "post": " and dancing.",
    "given": "sing",
    "pos": "动词",
    "point": "介词后 doing",
    "pointOptions": [
      "介词后 doing",
      "动名词作宾语",
      "不定式作宾语",
      "表目的 to do"
    ],
    "pointHint": "at 是介词——介词后面接 doing，与 dancing 并列。",
    "icptWhy": "空格跟在介词 <b>at</b> 后面，是\"擅长\"的对象，作介词的<b>宾语</b>。想想：介词后面安排动作时，用什么形式？",
    "answer": "singing",
    "wrong": {
      "sing": {
        "type": "形式错",
        "rule": "介词 at 后面接 doing：singing"
      },
      "to sing": {
        "type": "形式错",
        "rule": "介词后面不接 to do，接 doing"
      },
      "sang": {
        "type": "形式错",
        "rule": "介词后面接 doing，不用过去式"
      }
    },
    "clues": [
      "介词 at + doing",
      "sing → singing（双写？不——sing 直加 -ing）"
    ],
    "cheatRefs": [
      {
        "g": "非谓语",
        "rows": [
          2
        ]
      }
    ],
    "parts": [
      {
        "t": "The girl is good at",
        "c": "pred",
        "label": "主系表 + 介词"
      },
      {
        "blank": true,
        "label": "介词宾语位置"
      },
      {
        "t": "and dancing.",
        "c": "obj",
        "label": "并列的动名词"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 1050,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b11-pp1",
    "pre": "The school sports meeting ",
    "post": " last Friday afternoon.",
    "given": "hold",
    "pos": "动词",
    "point": "过去分词（被动 / 完成）",
    "pointOptions": [
      "过去分词（被动 / 完成）",
      "一般过去时",
      "现在进行时",
      "情态动词后接原形"
    ],
    "pointHint": "运动会是\"被举行\"的，last Friday 定了过去——was + held（hold 的过去分词）。",
    "icptWhy": "空格在主语 <b>The school sports meeting</b> 后面充当<b>谓语</b>。想想：运动会自己不会\"举行\"，主语是动作的承受者时，谓语该怎么搭？",
    "answer": "was held",
    "wrong": {
      "held": {
        "type": "拼写错",
        "rule": "漏了 be 动词：被动语态要 be + 过去分词"
      },
      "was holding": {
        "type": "形式错",
        "rule": "运动会是被举行的，不用进行时"
      },
      "is held": {
        "type": "形式错",
        "rule": "last Friday 是过去时间"
      }
    },
    "clues": [
      "运动会与 hold 是被动关系 → be + held",
      "last Friday → 一般过去时 → was held"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          6,
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "The school sports meeting",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "空格"
      },
      {
        "t": "last Friday afternoon.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 1101,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b11-pp2",
    "pre": "Someone ",
    "post": " the windows already, and the room looks bright.",
    "given": "clean",
    "pos": "动词",
    "point": "过去分词（被动 / 完成）",
    "pointOptions": [
      "过去分词（被动 / 完成）",
      "一般过去时",
      "现在进行时",
      "情态动词后接原形"
    ],
    "pointHint": "already + 看得见的明亮结果——have/has + 过去分词。",
    "icptWhy": "空格在主语 <b>Someone</b> 后面充当<b>谓语</b>，already 和窗明几亮的结果都指向\"已经擦完\"。想想：说明\"已经做完、现在看得见结果\"，谓语该是什么结构？",
    "answer": "has cleaned",
    "wrong": {
      "clean": {
        "type": "形式错",
        "rule": "already 说的是\"已经擦了\"，用完成时 have + 过去分词"
      },
      "cleaned": {
        "type": "拼写错",
        "rule": "主语 someone 是三单，且漏了 has"
      },
      "is cleaning": {
        "type": "形式错",
        "rule": "强调的是擦完的结果，不是正在擦"
      }
    },
    "clues": [
      "already + 结果 → has + 过去分词",
      "clean → cleaned（已完成）"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          6
        ]
      }
    ],
    "parts": [
      {
        "t": "Someone",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "空格"
      },
      {
        "t": "the windows already, and the room looks bright.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 1102,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b11-pp3",
    "pre": "Trees ",
    "post": " in our city every spring.",
    "given": "plant",
    "pos": "动词",
    "point": "过去分词（被动 / 完成）",
    "pointOptions": [
      "过去分词（被动 / 完成）",
      "一般过去时",
      "现在进行时",
      "情态动词后接原形"
    ],
    "pointHint": "树是\"被种\"的，every spring 是现在的习惯——are + planted。",
    "icptWhy": "空格在主语 <b>Trees</b> 后面充当<b>谓语</b>，every spring 圈出每年春天的时间。想想：主语是动作承受者、又是每年的惯例，谓语该是什么结构？",
    "answer": "are planted",
    "wrong": {
      "plant": {
        "type": "形式错",
        "rule": "树与 plant 是被动关系（被人种），要用被动语态"
      },
      "are planting": {
        "type": "形式错",
        "rule": "这是被动关系，不用进行时"
      },
      "planted": {
        "type": "拼写错",
        "rule": "漏了 be 动词：被动语态要 be + 过去分词"
      }
    },
    "clues": [
      "树是被种的 → 被动 be + done",
      "every spring → 一般现在时 → are + planted"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          6
        ]
      }
    ],
    "parts": [
      {
        "t": "Trees",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "空格"
      },
      {
        "t": "in our city every spring.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 1103,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b11-pp4",
    "pre": "My uncle has ",
    "post": " this factory for ten years.",
    "given": "run",
    "pos": "动词",
    "point": "过去分词（被动 / 完成）",
    "pointOptions": [
      "过去分词（被动 / 完成）",
      "一般过去时",
      "现在进行时",
      "情态动词后接原形"
    ],
    "pointHint": "for ten years 站在完成时里——run 的过去分词与原形同形。",
    "icptWhy": "空格跟在 <b>has</b> 后面，空格里的动作从十年前延续到现在。想想：run 的过去分词怎么拼？",
    "answer": "run",
    "wrong": {
      "runned": {
        "type": "拼写错",
        "rule": "run 的过去式和过去分词都是 run，拼法不变"
      },
      "ran": {
        "type": "形式错",
        "rule": "have 后面接过去分词，不接过去式"
      },
      "running": {
        "type": "形式错",
        "rule": "完成时里不用 -ing 形式"
      }
    },
    "clues": [
      "has + 过去分词（for ten years 延续）",
      "run → run（过去分词同形）"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          6
        ]
      }
    ],
    "parts": [
      {
        "t": "My uncle has",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "空格"
      },
      {
        "t": "this factory for ten years.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 1104,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b11-pp5",
    "pre": "These machines ",
    "post": " in that factory last year.",
    "given": "make",
    "pos": "动词",
    "point": "过去分词（被动 / 完成）",
    "pointOptions": [
      "过去分词（被动 / 完成）",
      "一般过去时",
      "现在进行时",
      "情态动词后接原形"
    ],
    "pointHint": "机器是\"被造\"的，last year 定了过去——were + made（make 的过去分词）。",
    "icptWhy": "空格在主语 <b>These machines</b> 后面充当<b>谓语</b>，last year 定了过去。想想：主语是动作承受者时，谓语该是什么结构？",
    "answer": "were made",
    "wrong": {
      "made": {
        "type": "拼写错",
        "rule": "漏了 be 动词：被动语态要 be + 过去分词"
      },
      "were making": {
        "type": "形式错",
        "rule": "机器是被制造的，不用进行时"
      },
      "are made": {
        "type": "形式错",
        "rule": "last year 是过去时间"
      }
    },
    "clues": [
      "机器与 make 是被动关系 → be + made",
      "last year → 一般过去时 → were made"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          6,
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "These machines",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "空格"
      },
      {
        "t": "in that factory last year.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 1105,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b11-fut1",
    "pre": "There ",
    "post": " a class meeting next Monday afternoon.",
    "given": "be",
    "pos": "动词",
    "point": "一般将来时",
    "pointOptions": [
      "一般将来时",
      "一般现在时",
      "一般过去时",
      "情态动词后接原形"
    ],
    "pointHint": "next Monday 还没到来——There be 句型搬进将来时：加上哪个助动词？be 怎么放？",
    "icptWhy": "空格是 <b>There be</b> 句型的谓语位置，next Monday 把班会放在了还没发生的时间里。想想：will 后面的 be 该保持什么样子？",
    "answer": "will be",
    "wrong": {
      "is": {
        "type": "形式错",
        "rule": "next Monday 是将来时间，要用一般将来时"
      },
      "will has": {
        "type": "拼写错",
        "rule": "There be 句型用 be，不用 has"
      },
      "was": {
        "type": "形式错",
        "rule": "next Monday 是将来时间"
      }
    },
    "clues": [
      "next Monday → 一般将来时",
      "will + be 原形 → will be"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          4
        ]
      }
    ],
    "parts": [
      {
        "t": "There",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "空格"
      },
      {
        "t": "a class meeting next Monday afternoon.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 1106,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b11-fut2",
    "pre": "The workers ",
    "post": " a new bridge over the river next year.",
    "given": "build",
    "pos": "动词",
    "point": "一般将来时",
    "pointOptions": [
      "一般将来时",
      "一般现在时",
      "一般过去时",
      "情态动词后接原形"
    ],
    "pointHint": "next year 还没到来——will + 动词原形。",
    "icptWhy": "空格在主语 <b>The workers</b> 后面充当<b>谓语</b>，next year 把工程放在了将来。想想：表示\"到时候会建\"，动词前常加什么？",
    "answer": "will build",
    "wrong": {
      "built": {
        "type": "形式错",
        "rule": "next year 还没到，不用过去式"
      },
      "builds": {
        "type": "形式错",
        "rule": "说的是将来的事，用一般将来时"
      },
      "will built": {
        "type": "拼写错",
        "rule": "will 后面接动词原形：will build"
      }
    },
    "clues": [
      "next year → 一般将来时",
      "will + build 原形 → will build"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          4
        ]
      }
    ],
    "parts": [
      {
        "t": "The workers",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "空格"
      },
      {
        "t": "a new bridge over the river next year.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 1107,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b11-fut3",
    "pre": "Tony is practising hard these days. He ",
    "post": " the game next week.",
    "given": "win",
    "pos": "动词",
    "point": "一般将来时",
    "pointOptions": [
      "一般将来时",
      "一般现在时",
      "一般过去时",
      "情态动词后接原形"
    ],
    "pointHint": "苦练是有迹象的打算——be going to 表示\"计划好、有把握要发生\"。",
    "icptWhy": "空格在主语 <b>He</b> 后面充当<b>谓语</b>，practising hard 是判断的依据。想想：有迹象、打算好的事，常用什么结构来说？",
    "answer": "is going to win",
    "wrong": {
      "wins": {
        "type": "形式错",
        "rule": "next week 是将来的事，用 be going to"
      },
      "is going to winning": {
        "type": "拼写错",
        "rule": "going to 后面接动词原形：going to win"
      },
      "will winning": {
        "type": "拼写错",
        "rule": "will 后面接动词原形：will win"
      }
    },
    "clues": [
      "有迹象（苦练）→ be going to do",
      "He 三单 → is going to win"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          4
        ]
      }
    ],
    "parts": [
      {
        "t": "Tony is practising hard these days. He",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "空格"
      },
      {
        "t": "the game next week.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 1108,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b11-fut4",
    "pre": "—The box is too heavy for me.—I ",
    "post": " you carry it.",
    "given": "help",
    "pos": "动词",
    "point": "一般将来时",
    "pointOptions": [
      "一般将来时",
      "一般现在时",
      "一般过去时",
      "情态动词后接原形"
    ],
    "pointHint": "看到对方有困难，当场答应帮忙——will 表示\"临时决定要帮\"。",
    "icptWhy": "空格在主语 <b>I</b> 后面充当<b>谓语</b>，这是听到求助后的当场应答。想想：临时决定帮对方做的事，用什么来说？",
    "answer": "will help",
    "wrong": {
      "help": {
        "type": "形式错",
        "rule": "这是当场答应的将来动作，用 will help"
      },
      "helped": {
        "type": "形式错",
        "rule": "帮忙的事还没发生"
      },
      "will helping": {
        "type": "拼写错",
        "rule": "will 后面接动词原形：will help"
      }
    },
    "clues": [
      "当场答应 → will do",
      "will + help 原形 → will help"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          4
        ]
      }
    ],
    "parts": [
      {
        "t": "—The box is too heavy for me.—I",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "空格"
      },
      {
        "t": "you carry it.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 1109,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b11-der1",
    "pre": "Li Ming is one of the best ",
    "post": " in our school. He runs fastest.",
    "given": "run",
    "pos": "名词",
    "point": "派生（名词↔动词↔形容词）",
    "pointOptions": [
      "派生（名词↔动词↔形容词）",
      "形容词变副词",
      "单复数（不规则）",
      "系动词后接形容词"
    ],
    "pointHint": "one of the + 复数名词——指\"运动员们\"，run 加 -er 变名词，双写 n。",
    "icptWhy": "空格跟在 <b>one of the best</b> 后面——\"one of + 复数名词\"里，空格要站指\"人\"的复数名词。想想：动词 run 变成\"跑步的人\"，该怎么变？",
    "answer": "runners",
    "wrong": {
      "runner": {
        "type": "形式错",
        "rule": "one of 后面接复数名词：runners"
      },
      "running": {
        "type": "形式错",
        "rule": "指\"跑步的人\"用 -er，不用 -ing"
      },
      "runer": {
        "type": "拼写错",
        "rule": "run 重读闭音节，双写 n 加 -er：runner"
      }
    },
    "clues": [
      "one of the + 复数名词",
      "run → runner（双写 n 加 -er）"
    ],
    "cheatRefs": [
      {
        "g": "词性转换",
        "rows": [
          1
        ]
      }
    ],
    "parts": [
      {
        "t": "Li Ming is one of the best",
        "c": "pred",
        "label": "主系表"
      },
      {
        "blank": true,
        "label": "表语中心词"
      },
      {
        "t": "in our school. He runs fastest.",
        "c": "pred",
        "label": "补充说明"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 1110,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b11-der2",
    "pre": "The story sounds ",
    "post": ", and we all like it.",
    "given": "interest",
    "pos": "形容词",
    "point": "派生（名词↔动词↔形容词）",
    "pointOptions": [
      "派生（名词↔动词↔形容词）",
      "形容词变副词",
      "单复数（不规则）",
      "系动词后接形容词"
    ],
    "pointHint": "sounds 后面站形容词表语——\"有趣\"，interest 加 -ing 变形容词。",
    "icptWhy": "空格跟在系动词 <b>sounds</b> 后面作<b>表语</b>，说明故事\"怎么样\"。想想：系动词后面该站什么词性的词？interest 变形容词怎么拼？",
    "answer": "interesting",
    "wrong": {
      "interest": {
        "type": "形式错",
        "rule": "sounds 后面要站形容词表语：interest → interesting"
      },
      "interested": {
        "type": "形式错",
        "rule": "interested 说明\"人感兴趣\"，故事要用 -ing 形式"
      },
      "interestingly": {
        "type": "形式错",
        "rule": "sounds 后面站形容词表语，不用副词"
      }
    },
    "clues": [
      "sounds + 表语 → 形容词",
      "interest → interesting（加 -ing）"
    ],
    "cheatRefs": [
      {
        "g": "词性转换",
        "rows": [
          1
        ]
      }
    ],
    "parts": [
      {
        "t": "The story sounds",
        "c": "subj",
        "label": "主语 + 系动词"
      },
      {
        "blank": true,
        "label": "表语位置"
      },
      {
        "t": ", and we all like it.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 1111,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b11-der3",
    "pre": "Our teacher gave us a ",
    "post": " talk about future plans.",
    "given": "friend",
    "pos": "形容词",
    "point": "派生（名词↔动词↔形容词）",
    "pointOptions": [
      "派生（名词↔动词↔形容词）",
      "形容词变副词",
      "单复数（不规则）",
      "系动词后接形容词"
    ],
    "pointHint": "空格在名词 talk 前面作定语——friend 加 -ly 变形容词（-ly 不只变副词）。",
    "icptWhy": "空格紧贴在名词 <b>talk</b> 前面——修饰名词、说明\"怎样的谈话\"，充当<b>定语</b>。想想：friend 变成\"友好的\"该怎么拼？",
    "answer": "friendly",
    "wrong": {
      "friend": {
        "type": "形式错",
        "rule": "修饰名词 talk 要用形容词：friend → friendly"
      },
      "friendship": {
        "type": "形式错",
        "rule": "-ship 变出的是名词，这里要修饰名词"
      },
      "friendlily": {
        "type": "拼写错",
        "rule": "这里要形容词\"友好的\"，friend 直接加 -ly"
      }
    },
    "clues": [
      "修饰名词 talk → 用形容词",
      "friend → friendly（加 -ly 变形容词）"
    ],
    "cheatRefs": [
      {
        "g": "词性转换",
        "rows": [
          0
        ]
      }
    ],
    "parts": [
      {
        "t": "Our teacher gave us a",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "定语位置"
      },
      {
        "t": "talk about future plans.",
        "c": "obj",
        "label": "宾语中心词"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 1112,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "名词"
  },
  {
    "id": "b11-der4",
    "pre": "Mr Wang is a good ",
    "post": ". He teaches us maths.",
    "given": "teach",
    "pos": "名词",
    "point": "派生（名词↔动词↔形容词）",
    "pointOptions": [
      "派生（名词↔动词↔形容词）",
      "形容词变副词",
      "单复数（不规则）",
      "系动词后接形容词"
    ],
    "pointHint": "指\"教书的人\"——teach 加什么后缀变成\"……的人\"？",
    "icptWhy": "空格跟在 <b>a good</b> 后面，后面还说他教书——空格指\"教书的人\"。想想：teach 要变成指\"教书的人\"的那个词，该怎么变？",
    "answer": "teacher",
    "wrong": {
      "teach": {
        "type": "形式错",
        "rule": "a good 后面要站名词中心词，teach 要变成名词"
      },
      "teaching": {
        "type": "形式错",
        "rule": "指\"教书的人\"用 -er，不用 -ing"
      },
      "taught": {
        "type": "形式错",
        "rule": "过去式不能指\"人\""
      }
    },
    "clues": [
      "指\"教书的人\" → teach + er",
      "teach → teacher（加 -er）"
    ],
    "cheatRefs": [
      {
        "g": "词性转换",
        "rows": [
          1
        ]
      }
    ],
    "parts": [
      {
        "t": "Mr Wang is a good",
        "c": "pred",
        "label": "主系表"
      },
      {
        "blank": true,
        "label": "表语中心词"
      },
      {
        "t": ". He teaches us maths.",
        "c": "pred",
        "label": "补充说明"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 1113,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b11-irp1",
    "pre": "The ",
    "post": " over there are watering the flowers.",
    "given": "woman",
    "pos": "名词",
    "point": "单复数（不规则）",
    "pointOptions": [
      "单复数（不规则）",
      "单复数（规则）",
      "所有格 · 's/of",
      "派生（名词↔动词↔形容词）"
    ],
    "pointHint": "后面谓语是 are、浇花的不止一位——woman 的复数是不规则变化，怎么拼？",
    "icptWhy": "空格自己站在<b>主语</b>位置，后面谓语 are 说明主语是复数。想想：woman 的复数怎么拼？",
    "answer": "women",
    "wrong": {
      "womans": {
        "type": "拼写错",
        "rule": "woman 的复数是不规则的：women"
      },
      "womens": {
        "type": "拼写错",
        "rule": "women 本身已是复数，不再加 s"
      },
      "woman": {
        "type": "形式错",
        "rule": "谓语 are 说明主语是复数"
      }
    },
    "clues": [
      "主语复数（谓语 are）→ 复数名词",
      "woman → women（不规则复数）"
    ],
    "cheatRefs": [
      {
        "g": "名词",
        "rows": [
          7
        ]
      }
    ],
    "parts": [
      {
        "t": "The",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "主语中心词"
      },
      {
        "t": "over there are watering the flowers.",
        "c": "pred",
        "label": "谓语余部"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 1114,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "名词"
  },
  {
    "id": "b11-irp2",
    "pre": "Open your mouth wide and show me your ",
    "post": ".",
    "given": "tooth",
    "pos": "名词",
    "point": "单复数（不规则）",
    "pointOptions": [
      "单复数（不规则）",
      "单复数（规则）",
      "所有格 · 's/of",
      "派生（名词↔动词↔形容词）"
    ],
    "pointHint": "张嘴给医生看的是满口牙——tooth 的复数是不规则变化，怎么拼？",
    "icptWhy": "空格跟在 <b>your</b> 后面作 show 的<b>宾语</b>中心词——张嘴露出的是一整口牙。想想：tooth 的复数怎么拼？",
    "answer": "teeth",
    "wrong": {
      "tooths": {
        "type": "拼写错",
        "rule": "tooth 的复数是不规则的：teeth"
      },
      "teeths": {
        "type": "拼写错",
        "rule": "teeth 本身已是复数，不再加 s"
      },
      "tooth": {
        "type": "形式错",
        "rule": "张嘴露出的是一整口牙，用复数"
      }
    },
    "clues": [
      "一整口牙 → 复数",
      "tooth → teeth（不规则复数）"
    ],
    "cheatRefs": [
      {
        "g": "名词",
        "rows": [
          7
        ]
      }
    ],
    "parts": [
      {
        "t": "Open your mouth wide and show me your",
        "c": "pred",
        "label": "祈使谓语"
      },
      {
        "blank": true,
        "label": "宾语中心词"
      },
      {
        "t": ".",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 1115,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "名词"
  },
  {
    "id": "b11-irp3",
    "pre": "There are a few ",
    "post": " in the old house, and the cat often catches them.",
    "given": "mouse",
    "pos": "名词",
    "point": "单复数（不规则）",
    "pointOptions": [
      "单复数（不规则）",
      "单复数（规则）",
      "所有格 · 's/of",
      "派生（名词↔动词↔形容词）"
    ],
    "pointHint": "a few 后面接复数——mouse 的复数是不规则变化，怎么拼？",
    "icptWhy": "空格跟在 <b>a few</b> 后面——few 修饰可数名词复数；后面的 them 也在指代它。想想：mouse 的复数怎么拼？",
    "answer": "mice",
    "wrong": {
      "mouses": {
        "type": "拼写错",
        "rule": "mouse 的复数是不规则的：mice"
      },
      "mices": {
        "type": "拼写错",
        "rule": "mice 本身已是复数，不再加 s"
      },
      "mouse": {
        "type": "形式错",
        "rule": "a few 后面接复数名词"
      }
    },
    "clues": [
      "a few → 复数",
      "mouse → mice（不规则复数）"
    ],
    "cheatRefs": [
      {
        "g": "名词",
        "rows": [
          3,
          7
        ]
      }
    ],
    "parts": [
      {
        "t": "There are a few",
        "c": "pred",
        "label": "There be 句型"
      },
      {
        "blank": true,
        "label": "真正主语"
      },
      {
        "t": "in the old house, and the cat often catches them.",
        "c": "pred",
        "label": "补充说明"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 1116,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "名词"
  },
  {
    "id": "b11-irp4",
    "pre": "The ",
    "post": " in that factory often play basketball after work.",
    "given": "man",
    "pos": "名词",
    "point": "单复数（不规则）",
    "pointOptions": [
      "单复数（不规则）",
      "单复数（规则）",
      "所有格 · 's/of",
      "派生（名词↔动词↔形容词）"
    ],
    "pointHint": "后面谓语 play 用原形、说的是这群工人——man 的复数是不规则变化，怎么拼？",
    "icptWhy": "空格自己站在<b>主语</b>位置，后面谓语 play 说明主语是复数。想想：man 的复数怎么拼？",
    "answer": "men",
    "wrong": {
      "mans": {
        "type": "拼写错",
        "rule": "man 的复数是不规则的：men"
      },
      "mens": {
        "type": "拼写错",
        "rule": "men 本身已是复数，不再加 s"
      },
      "man": {
        "type": "形式错",
        "rule": "后面的谓语 play 说明主语是复数"
      }
    },
    "clues": [
      "主语复数（谓语 play）→ 复数名词",
      "man → men（不规则复数）"
    ],
    "cheatRefs": [
      {
        "g": "名词",
        "rows": [
          7
        ]
      }
    ],
    "parts": [
      {
        "t": "The",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "主语中心词"
      },
      {
        "t": "in that factory often play basketball after work.",
        "c": "pred",
        "label": "谓语余部"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 1117,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "名词"
  },
  {
    "id": "b11-pre1",
    "pre": "—Please be quick! The taxi ",
    "post": " for us downstairs.",
    "given": "wait",
    "pos": "动词",
    "point": "现在进行时",
    "pointOptions": [
      "现在进行时",
      "一般现在时",
      "过去进行时",
      "一般将来时"
    ],
    "pointHint": "出租车此刻正在楼下等——is + waiting。",
    "icptWhy": "空格在主语 <b>The taxi</b> 后面充当<b>谓语</b>，\"快点\"的催促说明等车正在此刻发生。想想：正在发生的动作，谓语该是什么结构？",
    "answer": "is waiting",
    "wrong": {
      "waits": {
        "type": "形式错",
        "rule": "催促说明等待正在进行，要用进行时"
      },
      "waited": {
        "type": "形式错",
        "rule": "说的是此刻，不用过去时"
      },
      "is wait": {
        "type": "拼写错",
        "rule": "进行时里动词要加 -ing：is waiting"
      }
    },
    "clues": [
      "此刻正在等 → 现在进行时",
      "The taxi 三单 → is + waiting"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "—Please be quick! The taxi",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "空格"
      },
      {
        "t": "for us downstairs.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 1118,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b11-pre2",
    "pre": "It's twelve o'clock. The workers ",
    "post": " lunch in the factory now.",
    "given": "have",
    "pos": "动词",
    "point": "现在进行时",
    "pointOptions": [
      "现在进行时",
      "一般现在时",
      "过去进行时",
      "一般将来时"
    ],
    "pointHint": "now + 十二点——工人们正在吃午饭：are + having（去 e 加 -ing）。",
    "icptWhy": "空格在主语 <b>The workers</b> 后面充当<b>谓语</b>，十二点加 now 把吃饭拉到了此刻。想想：正在发生、主语又是复数，谓语该是什么结构？",
    "answer": "are having",
    "wrong": {
      "have": {
        "type": "形式错",
        "rule": "now 提示动作正在进行，要用进行时"
      },
      "has": {
        "type": "形式错",
        "rule": "the workers 是复数，be 用 are"
      },
      "are have": {
        "type": "拼写错",
        "rule": "进行时里动词要加 -ing：are having"
      }
    },
    "clues": [
      "now → 现在进行时",
      "The workers 复数 → are + having"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "It's twelve o'clock. The workers",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "空格"
      },
      {
        "t": "lunch in the factory now.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 1119,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b11-pre3",
    "pre": "Look! The children ",
    "post": " games over there.",
    "given": "play",
    "pos": "动词",
    "point": "现在进行时",
    "pointOptions": [
      "现在进行时",
      "一般现在时",
      "过去进行时",
      "一般将来时"
    ],
    "pointHint": "Look! 提示动作正在发生；the children 是复数 → are + playing。",
    "icptWhy": "空格在主语 <b>The children</b> 后面充当<b>谓语</b>，句首的 Look! 把动作拉到了此刻。想想：正在发生、主语又是复数，谓语该是什么结构？",
    "answer": "are playing",
    "wrong": {
      "plays": {
        "type": "形式错",
        "rule": "Look! 提示动作正在发生，要用进行时"
      },
      "are play": {
        "type": "拼写错",
        "rule": "进行时里动词要加 -ing：are playing"
      },
      "play": {
        "type": "形式错",
        "rule": "Look! 提示动作正在进行，要 are + playing"
      }
    },
    "clues": [
      "Look! → 现在进行时",
      "The children 复数 → are + playing"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "Look! The children",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "空格"
      },
      {
        "t": "games over there.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 1120,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b11-pre4",
    "pre": "Don't turn on the TV. Grandpa ",
    "post": " in the next room.",
    "given": "sleep",
    "pos": "动词",
    "point": "现在进行时",
    "pointOptions": [
      "现在进行时",
      "一般现在时",
      "过去进行时",
      "一般将来时"
    ],
    "pointHint": "别开电视——爷爷此刻正在睡觉：is + sleeping（双写 p）。",
    "icptWhy": "空格在主语 <b>Grandpa</b> 后面充当<b>谓语</b>，\"别开电视\"正说明睡觉这件事此刻正在进行。想想：正在发生的动作，谓语该是什么结构？",
    "answer": "is sleeping",
    "wrong": {
      "sleeps": {
        "type": "形式错",
        "rule": "Don't turn on the TV 说明爷爷正在睡，要用进行时"
      },
      "slept": {
        "type": "形式错",
        "rule": "说的是此刻，不用过去时"
      },
      "is sleep": {
        "type": "拼写错",
        "rule": "进行时里动词要加 -ing：is sleeping（双写 p）"
      }
    },
    "clues": [
      "别开电视 → 此刻正在睡 → 现在进行时",
      "Grandpa 三单 → is + sleeping"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "Don't turn on the TV. Grandpa",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "空格"
      },
      {
        "t": "in the next room.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 1121,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b11-sim1",
    "pre": "His family ",
    "post": " a big one, and they live happily together.",
    "given": "be",
    "pos": "动词",
    "point": "一般现在时",
    "pointOptions": [
      "一般现在时",
      "三单（主谓一致）",
      "一般过去时",
      "现在进行时"
    ],
    "pointHint": "后面 a big one 把家庭当作\"一个整体\"——family 该按单数还是复数？be 该用哪个形式？",
    "icptWhy": "空格是<b>谓语</b>，主语 <b>His family</b> 后面的 a big one 把它当作一个整体来说。想想：家庭当作整体时，be 跟着单数还是复数走？",
    "answer": "is",
    "wrong": {
      "are": {
        "type": "形式错",
        "rule": "a big one 把 family 当作一个整体，be 用 is"
      },
      "was": {
        "type": "形式错",
        "rule": "后面 live 用原形，说的是现在的一般情况"
      },
      "be": {
        "type": "形式错",
        "rule": "陈述句里 be 要跟着主语变成 is"
      }
    },
    "clues": [
      "family 当整体 → is",
      "一般现在时 → is a big one"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "His family",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": "a big one, and they live happily together.",
        "c": "pred",
        "label": "表语 + 补充"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 1122,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b11-sim2",
    "pre": "My parents ",
    "post": " breakfast together every morning.",
    "given": "have",
    "pos": "动词",
    "point": "一般现在时",
    "pointOptions": [
      "一般现在时",
      "三单（主谓一致）",
      "一般过去时",
      "现在进行时"
    ],
    "pointHint": "every morning 是平日的习惯——一般现在时；parents 是复数，动词用原形。",
    "icptWhy": "空格在主语 <b>My parents</b> 后面充当<b>谓语</b>，every morning 说的是每日的常规。想想：习惯性的动作、主语又是复数，谓语位置的词要变形吗？",
    "answer": "have",
    "wrong": {
      "has": {
        "type": "形式错",
        "rule": "parents 是复数主语，动词用原形 have"
      },
      "had": {
        "type": "形式错",
        "rule": "every morning 是现在的习惯，不用过去时"
      },
      "having": {
        "type": "形式错",
        "rule": "这里没有 be 动词搭伴，不能用 -ing 形式"
      }
    },
    "clues": [
      "every morning → 一般现在时",
      "parents 复数 → have 原形"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "My parents",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "空格"
      },
      {
        "t": "breakfast together every morning.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 1123,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b11-sim3",
    "pre": "There ",
    "post": " two libraries in our school.",
    "given": "be",
    "pos": "动词",
    "point": "一般现在时",
    "pointOptions": [
      "一般现在时",
      "三单（主谓一致）",
      "一般过去时",
      "现在进行时"
    ],
    "pointHint": "说的是学校现在的情况；two libraries 是复数——be 该用哪个形式？",
    "icptWhy": "空格是 <b>There be</b> 句型的谓语位置，真正的主语 <b>two libraries</b> 不止一个。想想：There be 里的 be 跟着谁变？",
    "answer": "are",
    "wrong": {
      "is": {
        "type": "形式错",
        "rule": "真正主语 two libraries 是复数，be 用 are"
      },
      "was": {
        "type": "形式错",
        "rule": "说的是现在的情况，不用过去时"
      },
      "be": {
        "type": "形式错",
        "rule": "陈述句里 be 要跟着主语变成 are"
      }
    },
    "clues": [
      "一般现在时（现状）",
      "two libraries 复数 → There are"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "There",
        "c": "pred",
        "label": "There be 句型"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": "two libraries in our school.",
        "c": "subj",
        "label": "真正主语 + 地点"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 1122,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b11-sim4",
    "pre": "We ",
    "post": " a film in the school hall every month.",
    "given": "watch",
    "pos": "动词",
    "point": "一般现在时",
    "pointOptions": [
      "一般现在时",
      "三单（主谓一致）",
      "一般过去时",
      "现在进行时"
    ],
    "pointHint": "every month 是平日的惯例——一般现在时；we 是复数，动词用原形。",
    "icptWhy": "空格在主语 <b>We</b> 后面充当<b>谓语</b>，every month 说的是每月的惯例。想想：主语是 we 时，一般现在时里谓语位置的词要变形吗？",
    "answer": "watch",
    "wrong": {
      "watches": {
        "type": "形式错",
        "rule": "we 是复数主语，动词用原形 watch"
      },
      "watched": {
        "type": "形式错",
        "rule": "every month 是现在的惯例，不用过去时"
      },
      "watching": {
        "type": "形式错",
        "rule": "这里没有 be 动词搭伴，不能用 -ing 形式"
      }
    },
    "clues": [
      "every month → 一般现在时",
      "we 复数 → watch 原形"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "We",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "空格"
      },
      {
        "t": "a film in the school hall every month.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 1124,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b11-pa1",
    "pre": "My father ",
    "post": " newspapers while my mother was cooking yesterday evening.",
    "given": "read",
    "pos": "动词",
    "point": "过去进行时",
    "pointOptions": [
      "过去进行时",
      "现在进行时",
      "一般过去时",
      "过去分词（被动 / 完成）"
    ],
    "pointHint": "while 说的是\"做饭进行的同时\"——爸爸当时正在读报：was + reading。",
    "icptWhy": "空格在主语 <b>My father</b> 后面充当<b>谓语</b>，while 从句点出\"做饭进行的同时\"。想想：过去某段时间里正在进行的动作，谓语该是什么结构？",
    "answer": "was reading",
    "wrong": {
      "read": {
        "type": "形式错",
        "rule": "while 强调\"正在进行的过程中\"，用过去进行时"
      },
      "is reading": {
        "type": "形式错",
        "rule": "时间在昨天晚上，不用现在进行时"
      },
      "was read": {
        "type": "拼写错",
        "rule": "过去进行时里动词加 -ing：was reading"
      }
    },
    "clues": [
      "while（正在进行的同时）→ 过去进行时",
      "My father 三单 → was + reading"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          5
        ]
      }
    ],
    "parts": [
      {
        "t": "My father",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": "newspapers while my mother was cooking yesterday evening.",
        "c": "adv",
        "label": "while 时间状语从句"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 1125,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b11-pa2",
    "pre": "When I saw her, she ",
    "post": " a red dress.",
    "given": "wear",
    "pos": "动词",
    "point": "过去进行时",
    "pointOptions": [
      "过去进行时",
      "现在进行时",
      "一般过去时",
      "过去分词（被动 / 完成）"
    ],
    "pointHint": "看见她那一刻，她正穿着红裙子——was + wearing。",
    "icptWhy": "空格在主语 <b>she</b> 后面充当<b>谓语</b>，when I saw her 点出\"我看见她\"那一刻。想想：过去某刻正在进行的动作，谓语该是什么结构？",
    "answer": "was wearing",
    "wrong": {
      "wore": {
        "type": "形式错",
        "rule": "when I saw her 点的是那一刻正在穿着的状态，用过去进行时"
      },
      "is wearing": {
        "type": "形式错",
        "rule": "saw 是过去的事，不用现在进行时"
      },
      "was wear": {
        "type": "拼写错",
        "rule": "过去进行时里动词加 -ing：was wearing"
      }
    },
    "clues": [
      "when I saw her（过去时点）→ 过去进行时",
      "she 三单 → was + wearing"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          5
        ]
      }
    ],
    "parts": [
      {
        "t": "When I saw her, she",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "空格"
      },
      {
        "t": "a red dress.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 1126,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b11-inf1",
    "pre": "Alice wants ",
    "post": " a doctor when she grows up.",
    "given": "be",
    "pos": "动词",
    "point": "不定式作宾语",
    "pointOptions": [
      "不定式作宾语",
      "动名词作宾语",
      "情态动词后接原形",
      "介词后 doing"
    ],
    "pointHint": "want 后面接带 to 的不定式作宾语——\"想成为\"一名医生。",
    "icptWhy": "空格跟在 <b>wants</b> 后面——wants 已是谓语，空格是它想要的另一件事，作<b>宾语</b>。想想：want 后面安排\"成为什么\"，用什么形式？",
    "answer": "to be",
    "wrong": {
      "be": {
        "type": "形式错",
        "rule": "want 后面接带 to 的不定式：want to be"
      },
      "being": {
        "type": "形式错",
        "rule": "want 后面不接 doing，接 to do"
      },
      "was": {
        "type": "形式错",
        "rule": "说的是将来的理想，不用过去式"
      }
    },
    "clues": [
      "want → want to do（不定式作宾语）",
      "wants to be a doctor"
    ],
    "cheatRefs": [
      {
        "g": "非谓语",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "Alice wants",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "空格"
      },
      {
        "t": "a doctor when she grows up.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 1127,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b11-inf2",
    "pre": "They hope ",
    "post": " their English by talking with foreigners.",
    "given": "improve",
    "pos": "动词",
    "point": "不定式作宾语",
    "pointOptions": [
      "不定式作宾语",
      "动名词作宾语",
      "情态动词后接原形",
      "介词后 doing"
    ],
    "pointHint": "hope 后面接带 to 的不定式作宾语——\"希望提高\"英语。",
    "icptWhy": "空格跟在 <b>hope</b> 后面——hope 已是谓语，空格是它盼着的另一件事，作<b>宾语</b>。想想：hope 后面安排动作时，常用什么形式？",
    "answer": "to improve",
    "wrong": {
      "improve": {
        "type": "形式错",
        "rule": "hope 后面接带 to 的不定式：hope to do"
      },
      "improving": {
        "type": "形式错",
        "rule": "hope 后面不接 doing，接 to do"
      },
      "improved": {
        "type": "形式错",
        "rule": "盼的是还没实现的事，不用过去式"
      }
    },
    "clues": [
      "hope → hope to do（不定式作宾语）",
      "hope to improve their English"
    ],
    "cheatRefs": [
      {
        "g": "非谓语",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "They hope",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "空格"
      },
      {
        "t": "their English by talking with foreigners.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 1128,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b11-adv1",
    "pre": "English is ",
    "post": " used around the world.",
    "given": "wide",
    "pos": "副词",
    "point": "形容词变副词",
    "subPoints": [
      "修饰实义动词"
    ],
    "pointOptions": [
      "形容词变副词",
      "修饰实义动词",
      "副词比较级 / 最高级",
      "系动词后接形容词"
    ],
    "pointHint": "空格修饰动作 used（用得怎么样）——wide 加 -ly 变副词。",
    "icptWhy": "空格跟在谓语 <b>is used</b> 后面，说明\"使用\"的范围广——修饰的是动作。想想：修饰动作该是形容词还是别的词性的词？",
    "answer": "widely",
    "wrong": {
      "wide": {
        "type": "形式错",
        "rule": "修饰动作 used 要用副词：wide → widely"
      },
      "wider": {
        "type": "形式错",
        "rule": "这里没有比较对象，不用比较级"
      },
      "wideness": {
        "type": "形式错",
        "rule": "-ness 变出的是名词，这里要修饰动作"
      }
    },
    "clues": [
      "修饰动作 used → 副词",
      "wide → widely（直加 -ly）"
    ],
    "cheatRefs": [
      {
        "g": "副词",
        "rows": [
          0
        ]
      }
    ],
    "parts": [
      {
        "t": "English is",
        "c": "subj",
        "label": "主语 + 被动谓语"
      },
      {
        "blank": true,
        "label": "状语位置"
      },
      {
        "t": "used around the world.",
        "c": "adv",
        "label": "范围状语"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 1129,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b11-adv2",
    "pre": "Our teacher explains the rules ",
    "post": ", so everyone understands them.",
    "given": "clear",
    "pos": "副词",
    "point": "形容词变副词",
    "subPoints": [
      "修饰实义动词"
    ],
    "pointOptions": [
      "形容词变副词",
      "修饰实义动词",
      "副词比较级 / 最高级",
      "系动词后接形容词"
    ],
    "pointHint": "空格说明讲解讲得怎么样——修饰动作，clear 加 -ly 变副词。",
    "icptWhy": "空格跟在谓语动词 <b>explains</b> 后面，说明讲解的方式。想想：修饰动作该是形容词还是别的词性的词？",
    "answer": "clearly",
    "wrong": {
      "clear": {
        "type": "形式错",
        "rule": "修饰动词 explains 要用副词：clear → clearly"
      },
      "clearer": {
        "type": "形式错",
        "rule": "这里没有比较对象，不用比较级"
      },
      "clearing": {
        "type": "形式错",
        "rule": "-ing 是动词形式，这里要修饰动作"
      }
    },
    "clues": [
      "修饰动词 explains → 副词",
      "clear → clearly（直加 -ly）"
    ],
    "cheatRefs": [
      {
        "g": "副词",
        "rows": [
          0
        ]
      }
    ],
    "parts": [
      {
        "t": "Our teacher explains the rules",
        "c": "subj",
        "label": "主语 + 谓语"
      },
      {
        "blank": true,
        "label": "状语位置"
      },
      {
        "t": ", so everyone understands them.",
        "c": "pred",
        "label": "结果分句"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 1130,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b11-cmp1",
    "pre": "Health is ",
    "post": " than anything else.",
    "given": "important",
    "pos": "形容词",
    "point": "比较级",
    "pointOptions": [
      "比较级",
      "最高级",
      "形容词变副词",
      "系动词后接形容词"
    ],
    "pointHint": "than 点出比较对象——多音节的 important 用 more 构成比较级。",
    "icptWhy": "空格站在 <b>is</b> 后面作<b>表语</b>，后面跟着 than anything else——比较的标志词。想想：important 这样的多音节词，比较级怎么搭？",
    "answer": "more important",
    "wrong": {
      "important": {
        "type": "形式错",
        "rule": "than 点出比较，用比较级 more important"
      },
      "importanter": {
        "type": "拼写错",
        "rule": "important 是多音节词，比较级用 more：more important"
      },
      "most important": {
        "type": "形式错",
        "rule": "than 是两两比较，不用最高级"
      }
    },
    "clues": [
      "than → 比较级",
      "important → more important（多音节加 more）"
    ],
    "cheatRefs": [
      {
        "g": "形容词",
        "rows": [
          2,
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "Health is",
        "c": "subj",
        "label": "主语 + 系动词"
      },
      {
        "blank": true,
        "label": "表语位置"
      },
      {
        "t": "than anything else.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 1131,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b11-cmp2",
    "pre": "After the illness, she looks ",
    "post": " than before.",
    "given": "thin",
    "pos": "形容词",
    "point": "比较级",
    "pointOptions": [
      "比较级",
      "最高级",
      "形容词变副词",
      "系动词后接形容词"
    ],
    "pointHint": "than 点出比较对象——thin 双写 n 加 -er。",
    "icptWhy": "空格站在系动词 <b>looks</b> 后面作<b>表语</b>，than before 点出比较对象。想想：thin 的比较级怎么拼？",
    "answer": "thinner",
    "wrong": {
      "thin": {
        "type": "形式错",
        "rule": "than 点出比较，用比较级 thinner"
      },
      "thiner": {
        "type": "拼写错",
        "rule": "thin 重读闭音节，双写 n 加 -er：thinner"
      },
      "thinnest": {
        "type": "形式错",
        "rule": "than 是两两比较，不用最高级"
      }
    },
    "clues": [
      "than → 比较级",
      "thin → thinner（双写 n 加 -er）"
    ],
    "cheatRefs": [
      {
        "g": "形容词",
        "rows": [
          0,
          2
        ]
      }
    ],
    "parts": [
      {
        "t": "After the illness, she looks",
        "c": "pred",
        "label": "状语 + 主系表"
      },
      {
        "blank": true,
        "label": "表语位置"
      },
      {
        "t": "than before.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 1132,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b11-sup1",
    "pre": "I think English is the ",
    "post": " subject of all.",
    "given": "easy",
    "pos": "形容词",
    "point": "最高级",
    "pointOptions": [
      "最高级",
      "比较级",
      "系动词后接形容词",
      "形容词变副词"
    ],
    "pointHint": "the + 空格、of all 圈出所有科目的范围——easy 的最高级怎么拼（词尾 y 呢）？",
    "icptWhy": "空格前面是 <b>the</b>、后面 of all 圈出了所有科目的比较范围。想想：\"the + …\"加范围，easy 该用什么形式？",
    "answer": "easiest",
    "wrong": {
      "easy": {
        "type": "形式错",
        "rule": "the + of all 范围，用最高级 easiest"
      },
      "easier": {
        "type": "形式错",
        "rule": "of all 是全部科目的范围，用最高级不用比较级"
      },
      "most easy": {
        "type": "拼写错",
        "rule": "easy 的最高级是变 y 为 i 加 -est：easiest"
      }
    },
    "clues": [
      "the + of all 范围 → 最高级",
      "easy → easiest（y → i 加 -est）"
    ],
    "cheatRefs": [
      {
        "g": "形容词",
        "rows": [
          4
        ]
      }
    ],
    "parts": [
      {
        "t": "I think English is the",
        "c": "pred",
        "label": "插入语 + 主系表"
      },
      {
        "blank": true,
        "label": "表语位置"
      },
      {
        "t": "subject of all.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 1133,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b11-sup2",
    "pre": "July and August are the ",
    "post": " months in Tianjin.",
    "given": "hot",
    "pos": "形容词",
    "point": "最高级",
    "pointOptions": [
      "最高级",
      "比较级",
      "系动词后接形容词",
      "形容词变副词"
    ],
    "pointHint": "the + 空格、在十二个月里挑——hot 的最高级怎么拼（要不要双写）？",
    "icptWhy": "空格前面是 <b>the</b>——在一年十二个月里挑\"最热\"的月份，空格站最高级定语。想想：hot 的最高级怎么拼？",
    "answer": "hottest",
    "wrong": {
      "hot": {
        "type": "形式错",
        "rule": "the + 挑\"最热\"的月份，用最高级 hottest"
      },
      "hotter": {
        "type": "形式错",
        "rule": "在十二个月里挑一个，用最高级不用比较级"
      },
      "most hot": {
        "type": "拼写错",
        "rule": "hot 重读闭音节，双写 t 加 -est：hottest"
      }
    },
    "clues": [
      "the + 范围 → 最高级",
      "hot → hottest（双写 t 加 -est）"
    ],
    "cheatRefs": [
      {
        "g": "形容词",
        "rows": [
          4
        ]
      }
    ],
    "parts": [
      {
        "t": "July and August are the",
        "c": "subj",
        "label": "主语 + 系动词"
      },
      {
        "blank": true,
        "label": "定语位置"
      },
      {
        "t": "months in Tianjin.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 1134,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b11-acp1",
    "pre": "You should do everything ",
    "post": " than before.",
    "given": "careful",
    "pos": "副词",
    "point": "副词比较级 / 最高级",
    "pointOptions": [
      "副词比较级 / 最高级",
      "比较级",
      "最高级",
      "形容词变副词"
    ],
    "pointHint": "修饰动作 do、又有 than——多音节副词的比较级靠哪条路构成？",
    "icptWhy": "空格说明 <b>do</b> 做得怎么样——修饰动作，than 又点出比较对象。想想：修饰动作表示\"更……\"的，是什么词性的词？多音节的词，比较级怎么搭？",
    "answer": "more carefully",
    "wrong": {
      "careful": {
        "type": "形式错",
        "rule": "修饰动作 do 要用副词，且 than 要比较级：more carefully"
      },
      "carefullier": {
        "type": "拼写错",
        "rule": "多音节副词的比较级用 more：more carefully"
      },
      "more careful": {
        "type": "形式错",
        "rule": "修饰动作 do 要用副词形式：more carefully"
      }
    },
    "clues": [
      "修饰动作 do → 副词",
      "than → 副词比较级",
      "careful → more carefully"
    ],
    "cheatRefs": [
      {
        "g": "副词",
        "rows": [
          2
        ]
      }
    ],
    "parts": [
      {
        "t": "You should do everything",
        "c": "subj",
        "label": "主语 + 情态谓语"
      },
      {
        "blank": true,
        "label": "状语位置"
      },
      {
        "t": "than before.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 1135,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b11-acp2",
    "pre": "The students are working ",
    "post": " than usual because the exam is coming.",
    "given": "hard",
    "pos": "副词",
    "point": "副词比较级 / 最高级",
    "pointOptions": [
      "副词比较级 / 最高级",
      "比较级",
      "最高级",
      "形容词变副词"
    ],
    "pointHint": "than 前后比的是\"学习\"这个动作——hard 加 -er 变比较级。",
    "icptWhy": "空格说明 <b>working</b> 学得怎么样——修饰动作，than usual 又点出比较。想想：修饰动作、又两两相比，hard 该用什么形式？",
    "answer": "harder",
    "wrong": {
      "hard": {
        "type": "形式错",
        "rule": "than usual 点出比较，用比较级 harder"
      },
      "hardly": {
        "type": "形式错",
        "rule": "hardly 意为\"几乎不\"，词义大变；比较级是 harder"
      },
      "hardest": {
        "type": "形式错",
        "rule": "than 是两两比较，不用最高级"
      }
    },
    "clues": [
      "修饰动作 working → 副词",
      "than usual → 副词比较级",
      "hard → harder（直加 -er）"
    ],
    "cheatRefs": [
      {
        "g": "副词",
        "rows": [
          2
        ]
      }
    ],
    "parts": [
      {
        "t": "The students are working",
        "c": "subj",
        "label": "主语 + 谓语"
      },
      {
        "blank": true,
        "label": "状语位置"
      },
      {
        "t": "than usual because the exam is coming.",
        "c": "adv",
        "label": "原因状语从句"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 1136,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "副词"
  },
  {
    "id": "b11-num1",
    "pre": "The city held its ",
    "post": " sports meeting thirty years ago.",
    "given": "nine",
    "pos": "数词",
    "point": "基数词变序数词",
    "pointOptions": [
      "基数词变序数词",
      "the + 序数词表\"第几\"",
      "单复数（规则）",
      "派生（名词↔动词↔形容词）"
    ],
    "pointHint": "\"第九届运动会\"——nine 的序数词是特殊拼法（去 e 加 th）。",
    "icptWhy": "空格紧贴在名词 <b>sports meeting</b> 前面，说明\"第几届\"，充当<b>定语</b>。想想：表示\"第九届\"这种顺序，nine 怎么变？",
    "answer": "ninth",
    "wrong": {
      "nine": {
        "type": "形式错",
        "rule": "\"第九届\"表顺序，用序数词 ninth"
      },
      "nineth": {
        "type": "拼写错",
        "rule": "nine 去 e 再加 th：ninth（不是 nineth）"
      },
      "nines": {
        "type": "形式错",
        "rule": "序数词不加 s"
      }
    },
    "clues": [
      "\"第九届\" → 序数词",
      "nine → ninth（去 e 加 th）"
    ],
    "cheatRefs": [
      {
        "g": "数词",
        "rows": [
          0,
          2
        ]
      }
    ],
    "parts": [
      {
        "t": "The city held its",
        "c": "pred",
        "label": "主谓"
      },
      {
        "blank": true,
        "label": "定语位置"
      },
      {
        "t": "sports meeting thirty years ago.",
        "c": "obj",
        "label": "宾语中心词"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 1137,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "数词"
  },
  {
    "id": "b11-num2",
    "pre": "The winner ran so fast that nobody could get ",
    "post": " place.",
    "given": "two",
    "pos": "数词",
    "point": "基数词变序数词",
    "pointOptions": [
      "基数词变序数词",
      "the + 序数词表\"第几\"",
      "单复数（规则）",
      "派生（名词↔动词↔形容词）"
    ],
    "pointHint": "\"得到第二名\"——two 的序数词是特殊拼法，怎么拼？",
    "icptWhy": "空格紧贴在名词 <b>place</b> 前面，说明\"第几名\"，充当<b>定语</b>。想想：表示\"第二名\"这种顺序，two 怎么变？",
    "answer": "second",
    "wrong": {
      "two": {
        "type": "形式错",
        "rule": "\"第二名\"表顺序，用序数词 second"
      },
      "twoth": {
        "type": "拼写错",
        "rule": "two 的序数词是不规则的 second"
      },
      "seconds": {
        "type": "形式错",
        "rule": "序数词不加 s"
      }
    },
    "clues": [
      "\"第二名\" → 序数词",
      "two → second（不规则）"
    ],
    "cheatRefs": [
      {
        "g": "数词",
        "rows": [
          0,
          2
        ]
      }
    ],
    "parts": [
      {
        "t": "The winner ran so fast that nobody could get",
        "c": "pred",
        "label": "结果从句"
      },
      {
        "blank": true,
        "label": "定语位置"
      },
      {
        "t": "place.",
        "c": "obj",
        "label": "宾语中心词"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 1138,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "数词"
  },
  {
    "id": "b11-ord1",
    "pre": "The ",
    "post": " unit is about festivals around the world.",
    "given": "five",
    "pos": "数词",
    "point": "the + 序数词表\"第几\"",
    "pointOptions": [
      "the + 序数词表\"第几\"",
      "基数词变序数词",
      "单复数（规则）",
      "所有格 · 's/of"
    ],
    "pointHint": "the 后面表\"第五单元\"——five 的序数词是特殊拼法（ve 变 f 加 th）。",
    "icptWhy": "空格前面是 <b>The</b>——\"the + 序数词\"表示\"第几\"，空格紧贴在名词 unit 前面作<b>定语</b>。想想：the 后面表顺序的词形，five 怎么变？",
    "answer": "fifth",
    "wrong": {
      "five": {
        "type": "形式错",
        "rule": "the 后面表\"第五个\"，用序数词 fifth"
      },
      "fiveth": {
        "type": "拼写错",
        "rule": "five 变序数词是 ve 变 f 加 th：fifth"
      },
      "fifths": {
        "type": "形式错",
        "rule": "序数词不加 s"
      }
    },
    "clues": [
      "the + 序数词 = 第几",
      "five → fifth（不规则）"
    ],
    "cheatRefs": [
      {
        "g": "数词",
        "rows": [
          0,
          2
        ]
      }
    ],
    "parts": [
      {
        "t": "The",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "定语位置"
      },
      {
        "t": "unit is about festivals around the world.",
        "c": "pred",
        "label": "谓语余部"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 1139,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "数词"
  },
  {
    "id": "b11-ord2",
    "pre": "The ",
    "post": " Sunday of May is Mother's Day.",
    "given": "two",
    "pos": "数词",
    "point": "the + 序数词表\"第几\"",
    "pointOptions": [
      "the + 序数词表\"第几\"",
      "基数词变序数词",
      "单复数（规则）",
      "所有格 · 's/of"
    ],
    "pointHint": "the 后面表\"第二个星期日\"——two 的序数词是特殊拼法，怎么拼？",
    "icptWhy": "空格前面是 <b>The</b>——\"the + 序数词\"表示\"第几\"，空格紧贴在名词 Sunday 前面作<b>定语</b>。想想：the 后面表顺序的词形，two 怎么变？",
    "answer": "second",
    "wrong": {
      "two": {
        "type": "形式错",
        "rule": "the 后面表\"第二个\"，用序数词 second"
      },
      "twoth": {
        "type": "拼写错",
        "rule": "two 的序数词是不规则的 second"
      },
      "seconds": {
        "type": "形式错",
        "rule": "序数词不加 s"
      }
    },
    "clues": [
      "the + 序数词 = 第几",
      "two → second（不规则）"
    ],
    "cheatRefs": [
      {
        "g": "数词",
        "rows": [
          0,
          2
        ]
      }
    ],
    "parts": [
      {
        "t": "The",
        "c": "subj",
        "label": "主语"
      },
      {
        "blank": true,
        "label": "定语位置"
      },
      {
        "t": "Sunday of May is Mother's Day.",
        "c": "pred",
        "label": "谓语 + 表语"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 1140,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "数词"
  },
  {
    "id": "b11-pos1",
    "pre": "June the first is ",
    "post": " Day.",
    "given": "child",
    "pos": "名词",
    "point": "所有格 · 's/of",
    "pointOptions": [
      "所有格 · 's/of",
      "单复数（规则）",
      "名词性物主",
      "派生（名词↔动词↔形容词）"
    ],
    "pointHint": "「孩子们的节日」——children 加 's（不规则复数的所有格）。",
    "icptWhy": "空格紧贴在 <b>Day</b> 前面，说明这个节日属于谁。想想：复数 children 的「孩子们的」，所有格该怎么拼？",
    "answer": "children's",
    "wrong": {
      "children": {
        "type": "形式错",
        "rule": "表示所属要加 's：children's Day"
      },
      "childs": {
        "type": "拼写错",
        "rule": "child 的复数是 children；所有格为 children's"
      },
      "childrens'": {
        "type": "拼写错",
        "rule": "children 本身已是复数，所有格直接加 's"
      }
    },
    "clues": [
      "「孩子们的」节日 → 复数名词所有格",
      "children → children's"
    ],
    "cheatRefs": [
      {
        "g": "名词",
        "rows": [
          8
        ]
      }
    ],
    "parts": [
      {
        "t": "June the first is",
        "c": "pred",
        "label": "主系表"
      },
      {
        "blank": true,
        "label": "定语位置"
      },
      {
        "t": "Day.",
        "c": "obj",
        "label": "中心词"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 1141,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "名词"
  },
  {
    "id": "b11-pr21",
    "pre": "The baby bird opened ",
    "post": " mouth for food.",
    "given": "it",
    "pos": "代词",
    "point": "形容词性物主",
    "pointOptions": [
      "形容词性物主",
      "名词性物主",
      "主格 / 宾格",
      "反身代词"
    ],
    "pointHint": "空格在名词 mouth 前面——名词前面的物主代词是哪一类？it 要变成什么形？",
    "icptWhy": "空格紧贴在名词 <b>mouth</b> 前面，说明这张嘴属于谁。想想：名词前面表示\"它的\"，it 该变成哪个词？",
    "answer": "its",
    "wrong": {
      "it": {
        "type": "形式错",
        "rule": "it 是主格或宾格，不能作定语；表示「它的」要用 its"
      },
      "it's": {
        "type": "拼写错",
        "rule": "it's 是 it is 的缩写；「它的」用 its"
      },
      "theirs": {
        "type": "形式错",
        "rule": "theirs 是名词性物主代词，后面不接名词"
      }
    },
    "clues": [
      "名词 mouth 前面 → 形容词性物主",
      "it → its"
    ],
    "cheatRefs": [
      {
        "g": "代词",
        "rows": [
          2
        ]
      }
    ],
    "parts": [
      {
        "t": "The baby bird opened",
        "c": "subj",
        "label": "主语 + 谓语"
      },
      {
        "blank": true,
        "label": "定语位置"
      },
      {
        "t": "mouth for food.",
        "c": "obj",
        "label": "宾语中心词"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 1142,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "代词"
  },
  {
    "id": "b11-pr31",
    "pre": "My coat is black, and ",
    "post": " is red.",
    "given": "she",
    "pos": "代词",
    "point": "名词性物主",
    "pointOptions": [
      "名词性物主",
      "形容词性物主",
      "主格 / 宾格",
      "反身代词"
    ],
    "pointHint": "空格后面没有名词、自己站主语位置——这种场合用哪一类物主代词？she 要变成什么形？",
    "icptWhy": "空格自己站在<b>主语</b>位置、后面不再接名词——它要独自表示\"她的外套\"。想想：后面不带名词的\"她的\"，用哪个词？",
    "answer": "hers",
    "wrong": {
      "her": {
        "type": "形式错",
        "rule": "her 是形容词性物主代词，后面必须接名词；这里空格独自站主语位置"
      },
      "she": {
        "type": "形式错",
        "rule": "she 是主格代词，指\"她\"这个人；这里要表示\"她的外套\""
      },
      "her coat": {
        "type": "形式错",
        "rule": "空格要独自作主语，用名词性物主 hers"
      }
    },
    "clues": [
      "后面无名词、独自作主语 → 名词性物主",
      "she → hers"
    ],
    "cheatRefs": [
      {
        "g": "代词",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "My coat is black, and",
        "c": "pred",
        "label": "分句 + 并列"
      },
      {
        "blank": true,
        "label": "主语位置"
      },
      {
        "t": "is red.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 1143,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "代词"
  },
  {
    "id": "b11-pr41",
    "pre": "I taught ",
    "post": " how to use the computer.",
    "given": "I",
    "pos": "代词",
    "point": "反身代词",
    "pointOptions": [
      "反身代词",
      "主格 / 宾格",
      "形容词性物主",
      "名词性物主"
    ],
    "pointHint": "教的对象就是主语 I 自己——该用哪一类代词？I 要变成什么形？",
    "icptWhy": "空格跟在动词 <b>taught</b> 后面作<b>宾语</b>——教的主语 I 和被教的对象是同一个人。想想：主语和宾语是同一人时，代词用什么形式？",
    "answer": "myself",
    "wrong": {
      "me": {
        "type": "形式错",
        "rule": "主语和对象是同一人，用反身代词 myself"
      },
      "my": {
        "type": "形式错",
        "rule": "my 是形容词性物主代词，后面要接名词；这里空格本身是宾语"
      },
      "mine": {
        "type": "形式错",
        "rule": "mine 是名词性物主代词，不作动词宾语指\"我自己\""
      }
    },
    "clues": [
      "主语与宾语同一人 → 反身代词",
      "I → myself"
    ],
    "cheatRefs": [
      {
        "g": "代词",
        "rows": [
          4
        ]
      }
    ],
    "parts": [
      {
        "t": "I taught",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "空格"
      },
      {
        "t": "how to use the computer.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 1144,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "代词"
  },
  {
    "id": "b11-pr11",
    "pre": "Please call ",
    "post": " when you get home.",
    "given": "I",
    "pos": "代词",
    "point": "主格 / 宾格",
    "pointOptions": [
      "主格 / 宾格",
      "形容词性物主",
      "名词性物主",
      "反身代词"
    ],
    "pointHint": "call 是动词——动词后面的人称代词要用哪一格？I 要变成什么形？",
    "icptWhy": "空格跟在动词 <b>call</b> 后面，是\"打电话\"的对象，充当<b>宾语</b>。想想：动词后面的人称代词用什么格？",
    "answer": "me",
    "wrong": {
      "i": {
        "type": "形式错",
        "rule": "call 后面作宾语，I 要变宾格 me"
      },
      "my": {
        "type": "形式错",
        "rule": "my 是形容词性物主代词，后面要接名词"
      },
      "mine": {
        "type": "形式错",
        "rule": "mine 是名词性物主代词，不作动词宾语"
      }
    },
    "clues": [
      "动词 call 后 → 宾格",
      "I → me"
    ],
    "cheatRefs": [
      {
        "g": "代词",
        "rows": [
          0,
          1
        ]
      }
    ],
    "parts": [
      {
        "t": "Please call",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "空格"
      },
      {
        "t": "when you get home.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 1145,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "代词"
  },
  {
    "id": "b11-mod1",
    "pre": "Can you ",
    "post": " English, Tom?",
    "given": "speak",
    "pos": "动词",
    "point": "情态动词后接原形",
    "pointOptions": [
      "情态动词后接原形",
      "一般现在时",
      "不定式作宾语",
      "动名词作宾语"
    ],
    "pointHint": "can 是情态动词——它后面永远站动词原形：speak 不变形。",
    "icptWhy": "空格前面是 <b>Can</b>，空格在它后面充当谓语的核心，后面还带着宾语 English。想想：能站在情态动词后面的，是什么形式的动词？",
    "answer": "speak",
    "wrong": {
      "speaks": {
        "type": "形式错",
        "rule": "can 后面接动词原形，不加 -s"
      },
      "speaking": {
        "type": "形式错",
        "rule": "can 后面接动词原形，不加 -ing"
      },
      "to speak": {
        "type": "形式错",
        "rule": "can 后面直接接原形，不加 to"
      }
    },
    "clues": [
      "can 是情态动词 → 后接原形",
      "speak 保持原形"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          0
        ]
      }
    ],
    "parts": [
      {
        "t": "Can you",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "空格"
      },
      {
        "t": "English, Tom?",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 1146,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b11-ger1",
    "pre": "He finished ",
    "post": " the book in two days.",
    "given": "read",
    "pos": "动词",
    "point": "动名词作宾语",
    "pointOptions": [
      "动名词作宾语",
      "不定式作宾语",
      "介词后 doing",
      "表目的 to do"
    ],
    "pointHint": "finish 后面固定接什么形式？read 要怎么变？",
    "icptWhy": "空格跟在 <b>finished</b> 后面——finished 已是谓语，空格是它完成的动作，作<b>宾语</b>。想想：finish 后面安排动作时，用什么形式？",
    "answer": "reading",
    "wrong": {
      "read": {
        "type": "形式错",
        "rule": "finish 后面接 doing：finish doing sth"
      },
      "to read": {
        "type": "形式错",
        "rule": "finish 后面不接 to do，接 doing"
      },
      "reads": {
        "type": "形式错",
        "rule": "finish 后面接 doing，不用三单"
      }
    },
    "clues": [
      "finish + doing",
      "read → reading"
    ],
    "cheatRefs": [
      {
        "g": "非谓语",
        "rows": [
          0
        ]
      }
    ],
    "parts": [
      {
        "t": "He finished",
        "c": "subj",
        "label": "主语 + 谓语"
      },
      {
        "blank": true,
        "label": "宾语位置"
      },
      {
        "t": "the book in two days.",
        "c": "obj",
        "label": "动名词的宾语"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 1147,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b11-pur1",
    "pre": "The boy jumped into the river ",
    "post": " the ball.",
    "given": "get",
    "pos": "动词",
    "point": "表目的 to do",
    "pointOptions": [
      "表目的 to do",
      "不定式作宾语",
      "动名词作宾语",
      "介词后 doing"
    ],
    "pointHint": "跳水是手段、捞球是目的——表目的用带 to 的不定式。",
    "icptWhy": "空格跟在 <b>jumped into the river</b> 后面，说明跳水是为了什么，是<b>目的状语</b>。想想：表示\"为了做某事\"，动词前该加什么？",
    "answer": "to get",
    "wrong": {
      "get": {
        "type": "形式错",
        "rule": "表目的用带 to 的不定式：to get"
      },
      "getting": {
        "type": "形式错",
        "rule": "表目的不用 doing，用 to do"
      },
      "to getting": {
        "type": "拼写错",
        "rule": "to 后面接动词原形：to get"
      }
    },
    "clues": [
      "表目的 → to do",
      "jumped into the river to get the ball"
    ],
    "cheatRefs": [
      {
        "g": "非谓语",
        "rows": [
          1
        ]
      }
    ],
    "parts": [
      {
        "t": "The boy jumped into the river",
        "c": "pred",
        "label": "主谓"
      },
      {
        "blank": true,
        "label": "目的状语位置"
      },
      {
        "t": "the ball.",
        "c": "obj",
        "label": "不定式的宾语"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 1148,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b11-i1",
    "pre": "What about ",
    "post": " the door open for the cat?",
    "given": "leave",
    "pos": "动词",
    "point": "介词后 doing",
    "pointOptions": [
      "介词后 doing",
      "动名词作宾语",
      "不定式作宾语",
      "表目的 to do"
    ],
    "pointHint": "about 是介词——介词后面接 doing，不是不定式。",
    "icptWhy": "空格跟在介词 <b>about</b> 后面，是提议的内容，作介词的<b>宾语</b>。想想：介词后面安排动作时，用什么形式？",
    "answer": "leaving",
    "wrong": {
      "leave": {
        "type": "形式错",
        "rule": "介词 about 后面接 doing：leaving"
      },
      "to leave": {
        "type": "形式错",
        "rule": "介词后面不接 to do，接 doing"
      },
      "left": {
        "type": "形式错",
        "rule": "介词后面接 doing，不用过去式"
      }
    },
    "clues": [
      "介词 about + doing",
      "leave → leaving（去 e 加 -ing）"
    ],
    "cheatRefs": [
      {
        "g": "非谓语",
        "rows": [
          2
        ]
      }
    ],
    "parts": [
      {
        "t": "What about",
        "c": "pred",
        "label": "提议句型"
      },
      {
        "blank": true,
        "label": "介词宾语位置"
      },
      {
        "t": "the door open for the cat?",
        "c": "obj",
        "label": "动名词的宾语"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 1149,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b12-pp1",
    "pre": "The next Olympic Games ",
    "post": " in Paris in 2028.",
    "given": "hold",
    "pos": "动词",
    "point": "过去分词（被动 / 完成）",
    "pointOptions": [
      "过去分词（被动 / 完成）",
      "一般过去时",
      "现在进行时",
      "情态动词后接原形"
    ],
    "pointHint": "赛会是\"被举办\"的，2028 还没到来——will + be + held（情态后的将来被动）。",
    "icptWhy": "空格在主语 <b>The next Olympic Games</b> 后面充当<b>谓语</b>，in 2028 把赛会放在了将来。想想：主语是动作承受者、时间又是将来时，谓语该怎么搭？",
    "answer": "will be held",
    "wrong": {
      "hold": {
        "type": "形式错",
        "rule": "赛会是被举办的，要 be + 过去分词"
      },
      "will hold": {
        "type": "形式错",
        "rule": "赛会与 hold 是被动关系，要用被动语态"
      },
      "was held": {
        "type": "形式错",
        "rule": "in 2028 是将来时间"
      }
    },
    "clues": [
      "赛会与 hold 是被动关系 → be + held",
      "in 2028 → 将来 → will be held"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          6,
          4
        ]
      }
    ],
    "parts": [
      {
        "t": "The next Olympic Games",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "空格"
      },
      {
        "t": "in Paris in 2028.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 1201,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b12-pp2",
    "pre": "These books must ",
    "post": " back to the library on time.",
    "given": "take",
    "pos": "动词",
    "point": "过去分词（被动 / 完成）",
    "pointOptions": [
      "过去分词（被动 / 完成）",
      "一般过去时",
      "现在进行时",
      "情态动词后接原形"
    ],
    "pointHint": "书是\"被送还\"的——must 后面 be + taken（take 的过去分词）。",
    "icptWhy": "空格跟在情态动词 <b>must</b> 后面充当谓语核心，主语 <b>These books</b> 是\"被送还\"的对象。想想：情态动词的被动语态，该怎么搭？",
    "answer": "be taken",
    "wrong": {
      "take": {
        "type": "形式错",
        "rule": "书是被送还的，要 be + 过去分词"
      },
      "taken": {
        "type": "拼写错",
        "rule": "漏了 be：must be + 过去分词"
      },
      "be took": {
        "type": "拼写错",
        "rule": "be 后面接过去分词：be taken"
      }
    },
    "clues": [
      "must + be + taken（情态被动）",
      "take → taken（不规则分词）"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          6,
          0
        ]
      }
    ],
    "parts": [
      {
        "t": "These books must",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "空格"
      },
      {
        "t": "back to the library on time.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 1202,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b12-pp3",
    "pre": "This song ",
    "post": " by young people, and it is popular now.",
    "given": "love",
    "pos": "动词",
    "point": "过去分词（被动 / 完成）",
    "pointOptions": [
      "过去分词（被动 / 完成）",
      "一般过去时",
      "现在进行时",
      "情态动词后接原形"
    ],
    "pointHint": "歌是\"被喜爱\"的，后面 it is popular now 说的是现在——is + loved。",
    "icptWhy": "空格在主语 <b>This song</b> 后面充当<b>谓语</b>，by young people 点出动作执行者。想想：主语是动作承受者时，谓语该是什么结构？",
    "answer": "is loved",
    "wrong": {
      "loves": {
        "type": "形式错",
        "rule": "歌与 love 是被动关系（被人喜爱），要用被动语态"
      },
      "is loving": {
        "type": "形式错",
        "rule": "这是被动关系，不用进行时"
      },
      "loved": {
        "type": "拼写错",
        "rule": "漏了 be 动词：被动语态要 be + 过去分词"
      }
    },
    "clues": [
      "歌是被喜爱的 → 被动 be + done",
      "一般现在时 → is + loved"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          6
        ]
      }
    ],
    "parts": [
      {
        "t": "This song",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "空格"
      },
      {
        "t": "by young people, and it is popular now.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 1203,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b12-pp4",
    "pre": "I ",
    "post": " my keys, so I can't open the door now.",
    "given": "lose",
    "pos": "动词",
    "point": "过去分词（被动 / 完成）",
    "pointOptions": [
      "过去分词（被动 / 完成）",
      "一般过去时",
      "现在进行时",
      "情态动词后接原形"
    ],
    "pointHint": "\"现在开不了门\"是丢钥匙造成的结果——have + lost（完成时）。",
    "icptWhy": "空格在主语 <b>I</b> 后面充当<b>谓语</b>，后面\"现在开不了门\"正是丢失带来的结果。想想：过去的动作影响到现在，谓语该是什么结构？",
    "answer": "have lost",
    "wrong": {
      "lost": {
        "type": "拼写错",
        "rule": "漏了 have：完成时要 have + 过去分词"
      },
      "lose": {
        "type": "形式错",
        "rule": "丢钥匙的事已经发生，用完成时"
      },
      "am losing": {
        "type": "形式错",
        "rule": "强调的是丢失的结果，不是正在丢"
      }
    },
    "clues": [
      "过去动作 + 现在结果 → have + 过去分词",
      "lose → lost"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          6
        ]
      }
    ],
    "parts": [
      {
        "t": "I",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "空格"
      },
      {
        "t": "my keys, so I can't open the door now.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 1204,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b12-fut1",
    "pre": "Take an umbrella! It ",
    "post": " soon.",
    "given": "rain",
    "pos": "动词",
    "point": "一般将来时",
    "pointOptions": [
      "一般将来时",
      "一般现在时",
      "一般过去时",
      "情态动词后接原形"
    ],
    "pointHint": "要下雨是迹象（出门带伞）——眼看要发生，用 be going to。",
    "icptWhy": "空格在主语 <b>It</b> 后面充当<b>谓语</b>，出门\"带伞\"是判断的依据。想想：有迹象表明马上要发生的事，常用什么结构来说？",
    "answer": "is going to rain",
    "wrong": {
      "rains": {
        "type": "形式错",
        "rule": "眼看就要发生，用 be going to"
      },
      "is going to raining": {
        "type": "拼写错",
        "rule": "going to 后面接动词原形：going to rain"
      },
      "will raining": {
        "type": "拼写错",
        "rule": "will 后面接动词原形：will rain"
      }
    },
    "clues": [
      "有迹象（带伞）→ be going to do",
      "It 三单 → is going to rain"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          4
        ]
      }
    ],
    "parts": [
      {
        "t": "Take an umbrella! It",
        "c": "pred",
        "label": "祈使 + 主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": "soon.",
        "c": "adv",
        "label": "原因说明"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 1205,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b12-fut2",
    "pre": "Our class ",
    "post": " a short play at the English party next Friday.",
    "given": "put",
    "pos": "动词",
    "point": "一般将来时",
    "pointOptions": [
      "一般将来时",
      "一般现在时",
      "一般过去时",
      "情态动词后接原形"
    ],
    "pointHint": "next Friday 是将来时间——will + 动词原形（put on 上演）。",
    "icptWhy": "空格在主语 <b>Our class</b> 后面充当<b>谓语</b>，next Friday 把演出放在了将来。想想：表示\"到时候会上演\"，动词前常加什么？",
    "answer": "will put",
    "wrong": {
      "put": {
        "type": "形式错",
        "rule": "next Friday 是将来时间，要用一般将来时"
      },
      "putted": {
        "type": "拼写错",
        "rule": "put 的过去式和过去分词都是 put；这里是将来时 will put"
      },
      "will putting": {
        "type": "拼写错",
        "rule": "will 后面接动词原形：will put"
      }
    },
    "clues": [
      "next Friday → 一般将来时",
      "will + put 原形 → will put"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          4
        ]
      }
    ],
    "parts": [
      {
        "t": "Our class",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "空格"
      },
      {
        "t": "a short play at the English party next Friday.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 1206,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b12-fut3",
    "pre": "It's so cold outside. I'm sure it ",
    "post": " tonight.",
    "given": "snow",
    "pos": "动词",
    "point": "一般将来时",
    "pointOptions": [
      "一般将来时",
      "一般现在时",
      "一般过去时",
      "情态动词后接原形"
    ],
    "pointHint": "天这么冷——说话人推测今晚要下雪，will + 动词原形。",
    "icptWhy": "空格在主语 <b>it</b> 后面充当<b>谓语</b>，I'm sure 后面是对将来的推测。想想：表示\"到时候会发生\"，动词前常加什么？",
    "answer": "will snow",
    "wrong": {
      "snows": {
        "type": "形式错",
        "rule": "推测的是今晚的事，要用一般将来时"
      },
      "snowed": {
        "type": "形式错",
        "rule": "说的是今晚的推测，不用过去式"
      },
      "will snows": {
        "type": "拼写错",
        "rule": "will 后面接动词原形：will snow"
      }
    },
    "clues": [
      "推测将来 → will do",
      "will + snow 原形 → will snow"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          4
        ]
      }
    ],
    "parts": [
      {
        "t": "It's so cold outside. I'm sure it",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "空格"
      },
      {
        "t": "tonight.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 1207,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b12-fut4",
    "pre": "—Mum, I'm hungry.—Dinner ",
    "post": " ready in ten minutes.",
    "given": "be",
    "pos": "动词",
    "point": "一般将来时",
    "pointOptions": [
      "一般将来时",
      "一般现在时",
      "一般过去时",
      "情态动词后接原形"
    ],
    "pointHint": "in ten minutes 是\"十分钟后\"——will 后面的 be 怎么放？",
    "icptWhy": "空格是本句的<b>谓语</b>位置，in ten minutes 把\"饭好\"放在了将来。想想：表示\"到时候会好\"，be 前常加什么？",
    "answer": "will be",
    "wrong": {
      "is": {
        "type": "形式错",
        "rule": "in ten minutes 是将来时间，要用一般将来时"
      },
      "will is": {
        "type": "拼写错",
        "rule": "will 后面接原形 be：will be"
      },
      "was": {
        "type": "形式错",
        "rule": "in ten minutes 是将来时间"
      }
    },
    "clues": [
      "in ten minutes → 一般将来时",
      "will + be 原形 → will be"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          4
        ]
      }
    ],
    "parts": [
      {
        "t": "—Mum, I'm hungry.—Dinner",
        "c": "pred",
        "label": "对话 + 主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": "ready in ten minutes.",
        "c": "obj",
        "label": "表语 + 时间"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 1208,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b12-fut5",
    "pre": "I ",
    "post": " my uncle in Guangzhou during the summer holiday.",
    "given": "visit",
    "pos": "动词",
    "point": "一般将来时",
    "pointOptions": [
      "一般将来时",
      "一般现在时",
      "一般过去时",
      "情态动词后接原形"
    ],
    "pointHint": "假期计划——事先打算好的事，用 be going to。",
    "icptWhy": "空格在主语 <b>I</b> 后面充当<b>谓语</b>，summer holiday 说的是假期的打算。想想：打算好要做的事，常用什么结构？",
    "answer": "am going to visit",
    "wrong": {
      "visit": {
        "type": "形式错",
        "rule": "假期还没开始，要用将来时"
      },
      "visited": {
        "type": "形式错",
        "rule": "说的是将来的计划，不用过去式"
      },
      "am going to visiting": {
        "type": "拼写错",
        "rule": "going to 后面接动词原形：going to visit"
      }
    },
    "clues": [
      "假期计划 → be going to do",
      "I → am going to visit"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          4
        ]
      }
    ],
    "parts": [
      {
        "t": "I",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "空格"
      },
      {
        "t": "my uncle in Guangzhou during the summer holiday.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 1209,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b12-der1",
    "pre": "Zhang Guimei is a great ",
    "post": ". She helps many girls go to school.",
    "given": "teach",
    "pos": "名词",
    "point": "派生（名词↔动词↔形容词）",
    "pointOptions": [
      "派生（名词↔动词↔形容词）",
      "形容词变副词",
      "单复数（不规则）",
      "系动词后接形容词"
    ],
    "pointHint": "指\"教书的人\"——teach 加什么后缀变成\"……的人\"？",
    "icptWhy": "空格跟在 <b>a great</b> 后面，后面还说她帮助学生上学——空格指\"教书的人\"。想想：teach 要变成指\"教书的人\"的那个词，该怎么变？",
    "answer": "teacher",
    "wrong": {
      "teach": {
        "type": "形式错",
        "rule": "a great 后面要站名词中心词，teach 要变成名词"
      },
      "teaching": {
        "type": "形式错",
        "rule": "指\"教书的人\"用 -er，不用 -ing"
      },
      "taught": {
        "type": "形式错",
        "rule": "过去式不能指\"人\""
      }
    },
    "clues": [
      "指\"教书的人\" → teach + er",
      "teach → teacher（加 -er）"
    ],
    "cheatRefs": [
      {
        "g": "词性转换",
        "rows": [
          1
        ]
      }
    ],
    "parts": [
      {
        "t": "Zhang Guimei is a great",
        "c": "pred",
        "label": "主系表"
      },
      {
        "blank": true,
        "label": "表语中心词"
      },
      {
        "t": ". She helps many girls go to school.",
        "c": "pred",
        "label": "补充说明"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 1210,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b12-der2",
    "pre": "Reading in the sun is ",
    "post": " to your eyes.",
    "given": "harm",
    "pos": "形容词",
    "point": "派生（名词↔动词↔形容词）",
    "pointOptions": [
      "派生（名词↔动词↔形容词）",
      "形容词变副词",
      "单复数（不规则）",
      "系动词后接形容词"
    ],
    "pointHint": "空格在 is 后面作表语，后面 to your eyes——\"有害的\"，harm 加 -ful 变形容词。",
    "icptWhy": "空格跟在系动词 <b>is</b> 后面作<b>表语</b>，说明\"对眼睛怎么样\"。想想：名词 harm 变成说明性质的词，该怎么变？",
    "answer": "harmful",
    "wrong": {
      "harm": {
        "type": "形式错",
        "rule": "is 后面的表语要说明\"什么样的\"，harm 要变成形容词"
      },
      "harmed": {
        "type": "形式错",
        "rule": "过去分词不作表语说明性质"
      },
      "harmfully": {
        "type": "形式错",
        "rule": "is 后面站形容词表语，不用副词"
      }
    },
    "clues": [
      "is + 表语 + to → 形容词",
      "harm → harmful（加 -ful）"
    ],
    "cheatRefs": [
      {
        "g": "词性转换",
        "rows": [
          0
        ]
      }
    ],
    "parts": [
      {
        "t": "Reading in the sun is",
        "c": "subj",
        "label": "主语（动名词）+ 系动词"
      },
      {
        "blank": true,
        "label": "表语位置"
      },
      {
        "t": "to your eyes.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 1211,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "名词"
  },
  {
    "id": "b12-der3",
    "pre": "His father is a taxi ",
    "post": ". He drives for ten hours a day.",
    "given": "drive",
    "pos": "名词",
    "point": "派生（名词↔动词↔形容词）",
    "pointOptions": [
      "派生（名词↔动词↔形容词）",
      "形容词变副词",
      "单复数（不规则）",
      "系动词后接形容词"
    ],
    "pointHint": "指\"开车的人\"——drive 加什么后缀变成\"……的人\"？词尾 e 呢？",
    "icptWhy": "空格跟在 <b>a taxi</b> 后面，后面还说他一天开十小时车——空格指\"开车的人\"。想想：drive 要变成指\"开车的人\"的那个词，该怎么变？",
    "answer": "driver",
    "wrong": {
      "drive": {
        "type": "形式错",
        "rule": "a taxi 后面要站名词中心词，drive 要变成名词"
      },
      "driving": {
        "type": "形式错",
        "rule": "指\"开车的人\"用 -er，不用 -ing"
      },
      "drived": {
        "type": "拼写错",
        "rule": "drive 去 e 加 -er：driver"
      }
    },
    "clues": [
      "指\"开车的人\" → drive + r",
      "drive → driver（去 e 加 -er）"
    ],
    "cheatRefs": [
      {
        "g": "词性转换",
        "rows": [
          1
        ]
      }
    ],
    "parts": [
      {
        "t": "His father is a taxi",
        "c": "pred",
        "label": "主系表"
      },
      {
        "blank": true,
        "label": "表语中心词"
      },
      {
        "t": ". He drives for ten hours a day.",
        "c": "pred",
        "label": "补充说明"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 1212,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b12-irp1",
    "pre": "Those ",
    "post": " over there are watching the boys train.",
    "given": "man",
    "pos": "名词",
    "point": "单复数（不规则）",
    "pointOptions": [
      "单复数（不规则）",
      "单复数（规则）",
      "所有格 · 's/of",
      "派生（名词↔动词↔形容词）"
    ],
    "pointHint": "Those 后面接复数——man 的复数是不规则变化，怎么拼？",
    "icptWhy": "空格跟在 <b>Those</b> 后面——those 修饰复数名词，后面的 are 也说明不止一位。想想：man 的复数怎么拼？",
    "answer": "men",
    "wrong": {
      "mans": {
        "type": "拼写错",
        "rule": "man 的复数是不规则的：men"
      },
      "mens": {
        "type": "拼写错",
        "rule": "men 本身已是复数，不再加 s"
      },
      "man": {
        "type": "形式错",
        "rule": "those 与后面的 are 都要求复数"
      }
    },
    "clues": [
      "those → 复数",
      "man → men（不规则复数）"
    ],
    "cheatRefs": [
      {
        "g": "名词",
        "rows": [
          4,
          7
        ]
      }
    ],
    "parts": [
      {
        "t": "Those",
        "c": "subj",
        "label": "指示代词"
      },
      {
        "blank": true,
        "label": "主语中心词"
      },
      {
        "t": "over there are watching the boys train.",
        "c": "pred",
        "label": "谓语余部"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 1213,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "名词"
  },
  {
    "id": "b12-irp2",
    "pre": "The dentist says I should brush my ",
    "post": " twice a day.",
    "given": "tooth",
    "pos": "名词",
    "point": "单复数（不规则）",
    "pointOptions": [
      "单复数（不规则）",
      "单复数（规则）",
      "所有格 · 's/of",
      "派生（名词↔动词↔形容词）"
    ],
    "pointHint": "每天要刷的是一整口牙——tooth 的复数是不规则变化，怎么拼？",
    "icptWhy": "空格跟在 <b>my</b> 后面作 brush 的<b>宾语</b>中心词——每天要刷的是一整口牙。想想：tooth 的复数怎么拼？",
    "answer": "teeth",
    "wrong": {
      "tooths": {
        "type": "拼写错",
        "rule": "tooth 的复数是不规则的：teeth"
      },
      "teeths": {
        "type": "拼写错",
        "rule": "teeth 本身已是复数，不再加 s"
      },
      "tooth": {
        "type": "形式错",
        "rule": "每天要刷的是一整口牙，用复数"
      }
    },
    "clues": [
      "一整口牙 → 复数",
      "tooth → teeth（不规则复数）"
    ],
    "cheatRefs": [
      {
        "g": "名词",
        "rows": [
          7
        ]
      }
    ],
    "parts": [
      {
        "t": "The dentist says I should brush my",
        "c": "pred",
        "label": "主语 + 从句谓语"
      },
      {
        "blank": true,
        "label": "宾语中心词"
      },
      {
        "t": "twice a day.",
        "c": "adv",
        "label": "频度状语"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 1214,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "名词"
  },
  {
    "id": "b12-irp3",
    "pre": "A cat ran into the room and drove all the ",
    "post": " away.",
    "given": "mouse",
    "pos": "名词",
    "point": "单复数（不规则）",
    "pointOptions": [
      "单复数（不规则）",
      "单复数（规则）",
      "所有格 · 's/of",
      "派生（名词↔动词↔形容词）"
    ],
    "pointHint": "all the 后面接复数——mouse 的复数是不规则变化，怎么拼？",
    "icptWhy": "空格跟在 <b>all the</b> 后面——all 修饰复数名词，\"把老鼠都赶跑\"不止一只。想想：mouse 的复数怎么拼？",
    "answer": "mice",
    "wrong": {
      "mouses": {
        "type": "拼写错",
        "rule": "mouse 的复数是不规则的：mice"
      },
      "mices": {
        "type": "拼写错",
        "rule": "mice 本身已是复数，不再加 s"
      },
      "mouse": {
        "type": "形式错",
        "rule": "all the 后面接复数名词"
      }
    },
    "clues": [
      "all the → 复数",
      "mouse → mice（不规则复数）"
    ],
    "cheatRefs": [
      {
        "g": "名词",
        "rows": [
          7
        ]
      }
    ],
    "parts": [
      {
        "t": "A cat ran into the room and drove all the",
        "c": "pred",
        "label": "主谓"
      },
      {
        "blank": true,
        "label": "宾语中心词"
      },
      {
        "t": "away.",
        "c": "adv",
        "label": "补语"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 1215,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "名词"
  },
  {
    "id": "b12-irp4",
    "pre": "Every year, thousands of ",
    "post": " come to Tianjin to find jobs.",
    "given": "woman",
    "pos": "名词",
    "point": "单复数（不规则）",
    "pointOptions": [
      "单复数（不规则）",
      "单复数（规则）",
      "所有格 · 's/of",
      "派生（名词↔动词↔形容词）"
    ],
    "pointHint": "thousands of 后面接复数——woman 的复数是不规则变化，怎么拼？",
    "icptWhy": "空格跟在 <b>thousands of</b> 后面——of 后面要站复数名词，来津打工的不止一位。想想：woman 的复数怎么拼？",
    "answer": "women",
    "wrong": {
      "womans": {
        "type": "拼写错",
        "rule": "woman 的复数是不规则的：women"
      },
      "womens": {
        "type": "拼写错",
        "rule": "women 本身已是复数，不再加 s"
      },
      "woman": {
        "type": "形式错",
        "rule": "thousands of 后面接复数名词"
      }
    },
    "clues": [
      "thousands of → 复数",
      "woman → women（不规则复数）"
    ],
    "cheatRefs": [
      {
        "g": "名词",
        "rows": [
          7
        ]
      }
    ],
    "parts": [
      {
        "t": "Every year, thousands of",
        "c": "pred",
        "label": "时间状语 + 主语"
      },
      {
        "blank": true,
        "label": "主语中心词"
      },
      {
        "t": "come to Tianjin to find jobs.",
        "c": "pred",
        "label": "谓语余部"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 1216,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "名词"
  },
  {
    "id": "b12-pre1",
    "pre": "Look! The students ",
    "post": " trees on the hill.",
    "given": "plant",
    "pos": "动词",
    "point": "现在进行时",
    "pointOptions": [
      "现在进行时",
      "一般现在时",
      "过去进行时",
      "一般将来时"
    ],
    "pointHint": "Look! 提示动作正在发生；the students 是复数 → are + planting。",
    "icptWhy": "空格在主语 <b>The students</b> 后面充当<b>谓语</b>，句首的 Look! 把动作拉到了此刻。想想：正在发生、主语又是复数，谓语该是什么结构？",
    "answer": "are planting",
    "wrong": {
      "plant": {
        "type": "形式错",
        "rule": "Look! 提示动作正在发生，要用进行时"
      },
      "plants": {
        "type": "形式错",
        "rule": "Look! 提示动作正在进行，要 are + planting"
      },
      "are plant": {
        "type": "拼写错",
        "rule": "进行时里动词要加 -ing：are planting"
      }
    },
    "clues": [
      "Look! → 现在进行时",
      "The students 复数 → are + planting"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "Look! The students",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "空格"
      },
      {
        "t": "trees on the hill.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 1217,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b12-pre2",
    "pre": "—Shh! Keep quiet. The baby ",
    "post": " in the bedroom.",
    "given": "sleep",
    "pos": "动词",
    "point": "现在进行时",
    "pointOptions": [
      "现在进行时",
      "一般现在时",
      "过去进行时",
      "一般将来时"
    ],
    "pointHint": "Keep quiet——宝宝此刻正在睡觉：is + sleeping（双写 p）。",
    "icptWhy": "空格在主语 <b>The baby</b> 后面充当<b>谓语</b>，\"安静\"正说明睡觉这件事此刻正在进行。想想：正在发生的动作，谓语该是什么结构？",
    "answer": "is sleeping",
    "wrong": {
      "sleeps": {
        "type": "形式错",
        "rule": "Keep quiet 说明宝宝正在睡，要用进行时"
      },
      "slept": {
        "type": "形式错",
        "rule": "说的是此刻，不用过去时"
      },
      "is sleep": {
        "type": "拼写错",
        "rule": "进行时里动词要加 -ing：is sleeping（双写 p）"
      }
    },
    "clues": [
      "Keep quiet → 此刻正在睡 → 现在进行时",
      "The baby 三单 → is + sleeping"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "—Shh! Keep quiet. The baby",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "空格"
      },
      {
        "t": "in the bedroom.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 1218,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b12-pre3",
    "pre": "These days more and more families ",
    "post": " electric cars.",
    "given": "buy",
    "pos": "动词",
    "point": "现在进行时",
    "pointOptions": [
      "现在进行时",
      "一般现在时",
      "过去进行时",
      "一般将来时"
    ],
    "pointHint": "these days 说的是这段时间正在发生的变化——are + buying。",
    "icptWhy": "空格在主语 <b>families</b> 后面充当<b>谓语</b>，these days 说的是这一阵子正在进行的事。想想：一段时间里正在进行的动作，谓语该是什么结构？",
    "answer": "are buying",
    "wrong": {
      "buy": {
        "type": "形式错",
        "rule": "these days 强调这段时间正在进行，用进行时"
      },
      "bought": {
        "type": "形式错",
        "rule": "these days 是现在的时间，不用过去式"
      },
      "are buy": {
        "type": "拼写错",
        "rule": "进行时里动词要加 -ing：are buying"
      }
    },
    "clues": [
      "these days → 现在进行时",
      "families 复数 → are + buying"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "These days more and more families",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "空格"
      },
      {
        "t": "electric cars.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 1219,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b12-sim1",
    "pre": "—Where ",
    "post": " your uncle work?—In a bank near our home.",
    "given": "do",
    "pos": "动词",
    "point": "一般现在时",
    "pointOptions": [
      "一般现在时",
      "三单（主谓一致）",
      "一般过去时",
      "现在进行时"
    ],
    "pointHint": "问的是现在的工作地点——一般现在时；your uncle 是三单，助动词 do 该用哪个形式？",
    "icptWhy": "空格在主语 <b>your uncle</b> 前面充当疑问句的<b>助动词</b>——问的是工作地点这个常规情况。想想：三单主语的一般现在时疑问句，助动词用哪个？",
    "answer": "does",
    "wrong": {
      "do": {
        "type": "形式错",
        "rule": "your uncle 是第三人称单数，助动词用 does"
      },
      "did": {
        "type": "形式错",
        "rule": "问的是现在的工作，不用过去时"
      },
      "is": {
        "type": "形式错",
        "rule": "后面动词 work 用原形，疑问要借助动词 does"
      }
    },
    "clues": [
      "一般现在时疑问句 + 三单主语 → does",
      "does your uncle work"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          2,
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "—Where",
        "c": "pred",
        "label": "疑问句"
      },
      {
        "blank": true,
        "label": "助动词位置"
      },
      {
        "t": "your uncle work?—In a bank near our home.",
        "c": "pred",
        "label": "主语 + 实义动词"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 1220,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b12-sim2",
    "pre": "The earth ",
    "post": " around the sun, and the moon goes around the earth.",
    "given": "go",
    "pos": "动词",
    "point": "一般现在时",
    "pointOptions": [
      "一般现在时",
      "三单（主谓一致）",
      "一般过去时",
      "现在进行时"
    ],
    "pointHint": "自然规律永远如此——一般现在时；the earth 是三单，go 加 -es。",
    "icptWhy": "空格在主语 <b>The earth</b> 后面充当<b>谓语</b>——自然规律说的是永远成立的事实。想想：客观真理用什么时态？主语又是三单，动词怎么变？",
    "answer": "goes",
    "wrong": {
      "go": {
        "type": "形式错",
        "rule": "the earth 是第三人称单数，一般现在时动词加 -es"
      },
      "went": {
        "type": "形式错",
        "rule": "自然规律是恒常事实，不用过去时"
      },
      "going": {
        "type": "形式错",
        "rule": "这里没有 be 动词搭伴，不能用 -ing 形式"
      }
    },
    "clues": [
      "自然规律 → 一般现在时",
      "the earth 三单 → goes"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          2,
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "The earth",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "空格"
      },
      {
        "t": "around the sun, and the moon goes around the earth.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 1221,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b12-sim3",
    "pre": "Both of my parents ",
    "post": " in the same hospital.",
    "given": "work",
    "pos": "动词",
    "point": "一般现在时",
    "pointOptions": [
      "一般现在时",
      "三单（主谓一致）",
      "一般过去时",
      "现在进行时"
    ],
    "pointHint": "说的是现在的工作情况——一般现在时；parents 是复数，动词用原形。",
    "icptWhy": "空格在主语 <b>Both of my parents</b> 后面充当<b>谓语</b>——both 点明是两个人。想想：主语是复数时，一般现在时里谓语位置的词要变形吗？",
    "answer": "work",
    "wrong": {
      "works": {
        "type": "形式错",
        "rule": "parents 是复数主语，动词用原形 work"
      },
      "worked": {
        "type": "形式错",
        "rule": "说的是现在的工作情况，不用过去时"
      },
      "working": {
        "type": "形式错",
        "rule": "这里没有 be 动词搭伴，不能用 -ing 形式"
      }
    },
    "clues": [
      "一般现在时（现状）",
      "parents 复数 → work 原形"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "Both of my parents",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "空格"
      },
      {
        "t": "in the same hospital.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 1222,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b12-pa1",
    "pre": "While the teacher ",
    "post": " on the blackboard, the students took notes.",
    "given": "write",
    "pos": "动词",
    "point": "过去进行时",
    "pointOptions": [
      "过去进行时",
      "现在进行时",
      "一般过去时",
      "过去分词（被动 / 完成）"
    ],
    "pointHint": "while 说的是\"板书进行的同时\"——was + writing。",
    "icptWhy": "空格在 <b>While</b> 引导的从句里充当从句的<b>谓语</b>——while 说的是\"板书进行的同时\"。想想：主句动作发生时正在进行的另一件事，用什么时态？",
    "answer": "was writing",
    "wrong": {
      "wrote": {
        "type": "形式错",
        "rule": "while 强调\"正在进行的过程中\"，用过去进行时"
      },
      "is writing": {
        "type": "形式错",
        "rule": "took notes 是过去的事，不用现在进行时"
      },
      "was write": {
        "type": "拼写错",
        "rule": "过去进行时里动词加 -ing：was writing"
      }
    },
    "clues": [
      "while（正在进行的同时）→ 过去进行时",
      "the teacher 三单 → was + writing"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          5
        ]
      }
    ],
    "parts": [
      {
        "t": "While the teacher",
        "c": "subj",
        "label": "从句主语"
      },
      {
        "blank": true,
        "label": "从句谓语位置"
      },
      {
        "t": "on the blackboard, the students took notes.",
        "c": "pred",
        "label": "主句"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 1223,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b12-pa2",
    "pre": "We ",
    "post": " dinner when the lights went out.",
    "given": "have",
    "pos": "动词",
    "point": "过去进行时",
    "pointOptions": [
      "过去进行时",
      "现在进行时",
      "一般过去时",
      "过去分词（被动 / 完成）"
    ],
    "pointHint": "灯灭那一刻，我们正在吃晚饭——were + having。",
    "icptWhy": "空格在主语 <b>We</b> 后面充当<b>谓语</b>，when the lights went out 点出\"灯灭\"那一刻。想想：过去某刻正在进行的动作，主语又是复数，谓语该是什么结构？",
    "answer": "were having",
    "wrong": {
      "had": {
        "type": "形式错",
        "rule": "when 从句点的是那一刻正在进行的动作，用过去进行时"
      },
      "are having": {
        "type": "形式错",
        "rule": "went out 是过去的事，不用现在进行时"
      },
      "were have": {
        "type": "拼写错",
        "rule": "过去进行时里动词加 -ing：were having"
      }
    },
    "clues": [
      "when the lights went out（过去时点）→ 过去进行时",
      "We 复数 → were + having"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          5
        ]
      }
    ],
    "parts": [
      {
        "t": "We",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "空格"
      },
      {
        "t": "dinner when the lights went out.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 1224,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b12-pa3",
    "pre": "At that time, my brother ",
    "post": " for the games in the north.",
    "given": "train",
    "pos": "动词",
    "point": "过去进行时",
    "pointOptions": [
      "过去进行时",
      "现在进行时",
      "一般过去时",
      "过去分词（被动 / 完成）"
    ],
    "pointHint": "at that time 是过去的时段——当时正在受训：was + training。",
    "icptWhy": "空格在主语 <b>my brother</b> 后面充当<b>谓语</b>，at that time 点出过去的那段时间。想想：过去某段时间里正在进行的动作，谓语该是什么结构？",
    "answer": "was training",
    "wrong": {
      "trained": {
        "type": "形式错",
        "rule": "at that time 强调当时正在进行，用过去进行时"
      },
      "is training": {
        "type": "形式错",
        "rule": "时间在过去，不用现在进行时"
      },
      "was train": {
        "type": "拼写错",
        "rule": "过去进行时里动词加 -ing：was training"
      }
    },
    "clues": [
      "at that time（过去时段）→ 过去进行时",
      "my brother 三单 → was + training"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          5
        ]
      }
    ],
    "parts": [
      {
        "t": "At that time, my brother",
        "c": "subj",
        "label": "时间状语 + 主语"
      },
      {
        "blank": true,
        "label": "谓语位置"
      },
      {
        "t": "for the games in the north.",
        "c": "adv",
        "label": "地点状语"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 1225,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b12-inf1",
    "pre": "The Greens are planning ",
    "post": " to Sanya this winter.",
    "given": "travel",
    "pos": "动词",
    "point": "不定式作宾语",
    "pointOptions": [
      "不定式作宾语",
      "动名词作宾语",
      "情态动词后接原形",
      "介词后 doing"
    ],
    "pointHint": "plan 后面接带 to 的不定式作宾语——\"计划去\"三亚。",
    "icptWhy": "空格跟在 <b>planning</b> 后面——plan 已是谓语核心，空格是它安排的另一件事，作<b>宾语</b>。想想：plan 后面安排动作时，常用什么形式？",
    "answer": "to travel",
    "wrong": {
      "travel": {
        "type": "形式错",
        "rule": "plan 后面接带 to 的不定式：plan to do"
      },
      "traveling": {
        "type": "形式错",
        "rule": "plan 后面不接 doing，接 to do"
      },
      "traveled": {
        "type": "形式错",
        "rule": "计划的是还没做的事，不用过去式"
      }
    },
    "clues": [
      "plan → plan to do（不定式作宾语）",
      "planning to travel to Sanya"
    ],
    "cheatRefs": [
      {
        "g": "非谓语",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "The Greens are planning",
        "c": "subj",
        "label": "主语 + 谓语"
      },
      {
        "blank": true,
        "label": "宾语位置"
      },
      {
        "t": "to Sanya this winter.",
        "c": "adv",
        "label": "时间状语"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 1226,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b12-inf2",
    "pre": "We all refuse ",
    "post": " rubbish into the river.",
    "given": "throw",
    "pos": "动词",
    "point": "不定式作宾语",
    "pointOptions": [
      "不定式作宾语",
      "动名词作宾语",
      "情态动词后接原形",
      "介词后 doing"
    ],
    "pointHint": "refuse 后面接带 to 的不定式作宾语——\"拒绝往河里扔\"垃圾。",
    "icptWhy": "空格跟在 <b>refuse</b> 后面——refuse 已是谓语，空格是它拒绝的另一件事，作<b>宾语</b>。想想：refuse 后面安排动作时，常用什么形式？",
    "answer": "to throw",
    "wrong": {
      "throw": {
        "type": "形式错",
        "rule": "refuse 后面接带 to 的不定式：refuse to do"
      },
      "throwing": {
        "type": "形式错",
        "rule": "refuse 后面不接 doing，接 to do"
      },
      "threw": {
        "type": "形式错",
        "rule": "说的是一贯的态度，不用过去式"
      }
    },
    "clues": [
      "refuse → refuse to do（不定式作宾语）",
      "refuse to throw rubbish"
    ],
    "cheatRefs": [
      {
        "g": "非谓语",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "We all refuse",
        "c": "subj",
        "label": "主语 + 谓语"
      },
      {
        "blank": true,
        "label": "宾语位置"
      },
      {
        "t": "rubbish into the river.",
        "c": "obj",
        "label": "不定式的宾语"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 1227,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b12-adv1",
    "pre": "He could ",
    "post": " speak French when he was five.",
    "given": "easy",
    "pos": "副词",
    "point": "形容词变副词",
    "subPoints": [
      "修饰实义动词"
    ],
    "pointOptions": [
      "形容词变副词",
      "修饰实义动词",
      "副词比较级 / 最高级",
      "系动词后接形容词"
    ],
    "pointHint": "空格修饰动词 speak（说得容易）——easy 变 y 为 i 加 -ly。",
    "icptWhy": "空格跟在情态动词 <b>could</b> 后、说明\"说法语\"这件事做得怎么样——修饰的是动作。想想：修饰动作该是形容词还是别的词性的词？",
    "answer": "easily",
    "wrong": {
      "easy": {
        "type": "形式错",
        "rule": "修饰动词 speak 要用副词：easy → easily"
      },
      "easly": {
        "type": "拼写错",
        "rule": "easy 变 y 为 i 再加 -ly：easily"
      },
      "ease": {
        "type": "形式错",
        "rule": "ease 是名词/动词，这里要修饰动作"
      }
    },
    "clues": [
      "修饰动作 speak → 副词",
      "easy → easily（y → i 加 -ly）"
    ],
    "cheatRefs": [
      {
        "g": "副词",
        "rows": [
          0
        ]
      }
    ],
    "parts": [
      {
        "t": "He could",
        "c": "pred",
        "label": "情态谓语"
      },
      {
        "blank": true,
        "label": "状语位置"
      },
      {
        "t": "speak French when he was five.",
        "c": "adv",
        "label": "时间状语从句"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 1228,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b12-adv2",
    "pre": "The old man lives ",
    "post": " in the countryside, but he never feels lonely.",
    "given": "happy",
    "pos": "副词",
    "point": "形容词变副词",
    "subPoints": [
      "修饰实义动词"
    ],
    "pointOptions": [
      "形容词变副词",
      "修饰实义动词",
      "副词比较级 / 最高级",
      "系动词后接形容词"
    ],
    "pointHint": "空格修饰动词 lives（过得怎么样）——happy 变 y 为 i 加 -ly。",
    "icptWhy": "空格跟在谓语动词 <b>lives</b> 后面，说明生活过得怎么样——修饰的是动作。想想：修饰动作该是形容词还是别的词性的词？",
    "answer": "happily",
    "wrong": {
      "happy": {
        "type": "形式错",
        "rule": "修饰动词 lives 要用副词：happy → happily"
      },
      "happiness": {
        "type": "形式错",
        "rule": "-ness 变出的是名词，这里要修饰动作"
      },
      "happyly": {
        "type": "拼写错",
        "rule": "happy 变 y 为 i 再加 -ly：happily"
      }
    },
    "clues": [
      "修饰动词 lives → 副词",
      "happy → happily（y → i 加 -ly）"
    ],
    "cheatRefs": [
      {
        "g": "副词",
        "rows": [
          0
        ]
      }
    ],
    "parts": [
      {
        "t": "The old man lives",
        "c": "subj",
        "label": "主语 + 谓语"
      },
      {
        "blank": true,
        "label": "状语位置"
      },
      {
        "t": "in the countryside, but he never feels lonely.",
        "c": "pred",
        "label": "转折分句"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 1229,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b12-adv3",
    "pre": "The door opened ",
    "post": ", and everyone looked at it.",
    "given": "slow",
    "pos": "副词",
    "point": "形容词变副词",
    "subPoints": [
      "修饰实义动词"
    ],
    "pointOptions": [
      "形容词变副词",
      "修饰实义动词",
      "副词比较级 / 最高级",
      "系动词后接形容词"
    ],
    "pointHint": "空格说明门\"慢慢地\"打开——修饰动作，slow 加 -ly 变副词。",
    "icptWhy": "空格跟在谓语 <b>opened</b> 后面，说明开门这个动作的方式。想想：修饰动作该是形容词还是别的词性的词？",
    "answer": "slowly",
    "wrong": {
      "slow": {
        "type": "形式错",
        "rule": "修饰动作 opened 要用副词：slow → slowly"
      },
      "slower": {
        "type": "形式错",
        "rule": "这里没有比较对象，不用比较级"
      },
      "slowness": {
        "type": "形式错",
        "rule": "-ness 变出的是名词，这里要修饰动作"
      }
    },
    "clues": [
      "修饰动作 opened → 副词",
      "slow → slowly（直加 -ly）"
    ],
    "cheatRefs": [
      {
        "g": "副词",
        "rows": [
          0
        ]
      }
    ],
    "parts": [
      {
        "t": "The door opened",
        "c": "subj",
        "label": "主语 + 谓语"
      },
      {
        "blank": true,
        "label": "状语位置"
      },
      {
        "t": ", and everyone looked at it.",
        "c": "pred",
        "label": "并列分句"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 1230,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b12-cmp1",
    "pre": "Your handwriting is getting ",
    "post": " and more beautiful.",
    "given": "good",
    "pos": "形容词",
    "point": "比较级",
    "pointOptions": [
      "比较级",
      "最高级",
      "形容词变副词",
      "系动词后接形容词"
    ],
    "pointHint": "\"越来越漂亮\"——good 的比较级是不规则变化，不加 more，怎么拼？",
    "icptWhy": "空格站在 <b>getting</b> 后面作表语，后面的 and more beautiful 点出\"越来越\"的变化。想想：good 比较时变成什么词？",
    "answer": "better",
    "wrong": {
      "good": {
        "type": "形式错",
        "rule": "\"越来越\"的变化用比较级 better"
      },
      "gooder": {
        "type": "拼写错",
        "rule": "good 的比较级是不规则的 better"
      },
      "best": {
        "type": "形式错",
        "rule": "说的是变化趋势，不用最高级"
      }
    },
    "clues": [
      "getting + 比较级（越来越）",
      "good → better（不规则）"
    ],
    "cheatRefs": [
      {
        "g": "形容词",
        "rows": [
          0,
          2
        ]
      }
    ],
    "parts": [
      {
        "t": "Your handwriting is getting",
        "c": "subj",
        "label": "主语 + 谓语"
      },
      {
        "blank": true,
        "label": "表语位置"
      },
      {
        "t": "and more beautiful.",
        "c": "obj",
        "label": "并列表语"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 1231,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b12-cmp2",
    "pre": "It is ",
    "post": " to get around by bike than by car in the city centre.",
    "given": "easy",
    "pos": "形容词",
    "point": "比较级",
    "pointOptions": [
      "比较级",
      "最高级",
      "形容词变副词",
      "系动词后接形容词"
    ],
    "pointHint": "than 点出比较对象——easy 变 y 为 i 加 -er。",
    "icptWhy": "空格站在 <b>is</b> 后面作<b>表语</b>，than by car 点出比较对象。想想：easy 的比较级怎么拼？",
    "answer": "easier",
    "wrong": {
      "easy": {
        "type": "形式错",
        "rule": "than 点出比较，用比较级 easier"
      },
      "more easy": {
        "type": "拼写错",
        "rule": "easy 的比较级是变 y 为 i 加 -er：easier"
      },
      "easiest": {
        "type": "形式错",
        "rule": "than 是两两比较，不用最高级"
      }
    },
    "clues": [
      "than → 比较级",
      "easy → easier（y → i 加 -er）"
    ],
    "cheatRefs": [
      {
        "g": "形容词",
        "rows": [
          2
        ]
      }
    ],
    "parts": [
      {
        "t": "It is",
        "c": "pred",
        "label": "主系表"
      },
      {
        "blank": true,
        "label": "表语位置"
      },
      {
        "t": "to get around by bike than by car in the city centre.",
        "c": "adv",
        "label": "比较对象"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 1232,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b12-cmp3",
    "pre": "There are ",
    "post": " students in our school than in theirs.",
    "given": "many",
    "pos": "形容词",
    "point": "比较级",
    "pointOptions": [
      "比较级",
      "最高级",
      "形容词变副词",
      "系动词后接形容词"
    ],
    "pointHint": "than 点出比较对象——many 的比较级是不规则变化，怎么拼？",
    "icptWhy": "空格修饰名词 <b>students</b>、说明数量的多少，后面 than 点出比较对象。想想：many 比较时变成什么词？",
    "answer": "more",
    "wrong": {
      "many": {
        "type": "形式错",
        "rule": "than 点出比较，用比较级 more"
      },
      "much": {
        "type": "形式错",
        "rule": "students 是可数名词复数，用 many 一支的 more"
      },
      "most": {
        "type": "形式错",
        "rule": "than 是两两比较，不用最高级"
      }
    },
    "clues": [
      "than → 比较级",
      "many → more（不规则）"
    ],
    "cheatRefs": [
      {
        "g": "形容词",
        "rows": [
          2
        ]
      }
    ],
    "parts": [
      {
        "t": "There are",
        "c": "pred",
        "label": "There be 句型"
      },
      {
        "blank": true,
        "label": "定语位置"
      },
      {
        "t": "students in our school than in theirs.",
        "c": "subj",
        "label": "主语中心词"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 1233,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b12-sup1",
    "pre": "Ningning is the ",
    "post": " of the three children in his family.",
    "given": "young",
    "pos": "形容词",
    "point": "最高级",
    "pointOptions": [
      "最高级",
      "比较级",
      "系动词后接形容词",
      "形容词变副词"
    ],
    "pointHint": "the + 空格、of the three 圈出范围——young 的最高级怎么拼？",
    "icptWhy": "空格前面是 <b>the</b>、后面 of the three 圈出了三个孩子的比较范围。想想：\"the + …\"加范围，young 该用什么形式？",
    "answer": "youngest",
    "wrong": {
      "young": {
        "type": "形式错",
        "rule": "the + of the three 范围，用最高级 youngest"
      },
      "younger": {
        "type": "形式错",
        "rule": "of the three 是三者范围，用最高级不用比较级"
      },
      "most young": {
        "type": "拼写错",
        "rule": "young 的最高级直接加 -est：youngest"
      }
    },
    "clues": [
      "the + of the three 范围 → 最高级",
      "young → youngest（直接加 -est）"
    ],
    "cheatRefs": [
      {
        "g": "形容词",
        "rows": [
          4
        ]
      }
    ],
    "parts": [
      {
        "t": "Ningning is the",
        "c": "pred",
        "label": "主系表"
      },
      {
        "blank": true,
        "label": "表语位置"
      },
      {
        "t": "of the three children in his family.",
        "c": "adv",
        "label": "比较范围"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 1234,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b12-sup2",
    "pre": "The Great Wall is one of the ",
    "post": " walls in the world.",
    "given": "famous",
    "pos": "形容词",
    "point": "最高级",
    "pointOptions": [
      "最高级",
      "比较级",
      "系动词后接形容词",
      "形容词变副词"
    ],
    "pointHint": "one of the + 最高级 + 复数名词——多音节的 famous 用 most 构成最高级。",
    "icptWhy": "空格前面是 <b>one of the</b>、后面是复数 walls——\"最……之一\"的结构里空格站最高级。想想：famous 这样的多音节词，最高级怎么搭？",
    "answer": "most famous",
    "wrong": {
      "famous": {
        "type": "形式错",
        "rule": "one of the + 复数名词要用最高级：most famous"
      },
      "famouser": {
        "type": "拼写错",
        "rule": "famous 是多音节词，最高级用 most：most famous"
      },
      "more famous": {
        "type": "形式错",
        "rule": "one of the 结构里用最高级，不用比较级"
      }
    },
    "clues": [
      "one of the + 复数名词 → 最高级",
      "famous → most famous（多音节加 most）"
    ],
    "cheatRefs": [
      {
        "g": "形容词",
        "rows": [
          4
        ]
      }
    ],
    "parts": [
      {
        "t": "The Great Wall is one of the",
        "c": "pred",
        "label": "主系表"
      },
      {
        "blank": true,
        "label": "表语中心词"
      },
      {
        "t": "walls in the world.",
        "c": "obj",
        "label": "of 短语"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 1235,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b12-acp1",
    "pre": "Of all the subjects, I like English ",
    "post": ".",
    "given": "well",
    "pos": "副词",
    "point": "副词比较级 / 最高级",
    "pointOptions": [
      "副词比较级 / 最高级",
      "比较级",
      "最高级",
      "形容词变副词"
    ],
    "pointHint": "of all 圈出全部科目的范围——well 的最高级是不规则变化，怎么拼？",
    "icptWhy": "空格说明 <b>like</b> 喜欢的程度，of all 圈出了全部科目的比较范围。想想：修饰动作、又在 of all 范围里表\"最\"，well 该变成什么词？",
    "answer": "best",
    "wrong": {
      "well": {
        "type": "形式错",
        "rule": "of all 是比较范围，用最高级 best"
      },
      "better": {
        "type": "形式错",
        "rule": "of all 是全部范围，用最高级不用比较级"
      },
      "goodest": {
        "type": "拼写错",
        "rule": "well / good 的最高级是不规则的 best"
      }
    },
    "clues": [
      "修饰动作 like → 副词",
      "of all 范围 → 副词最高级",
      "well → best（不规则）"
    ],
    "cheatRefs": [
      {
        "g": "副词",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "Of all the subjects, I like English",
        "c": "pred",
        "label": "范围状语 + 主谓"
      },
      {
        "blank": true,
        "label": "状语位置"
      },
      {
        "t": ".",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 1236,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "副词"
  },
  {
    "id": "b12-acp2",
    "pre": "Who runs ",
    "post": ", Tom or Jack?",
    "given": "fast",
    "pos": "副词",
    "point": "副词比较级 / 最高级",
    "pointOptions": [
      "副词比较级 / 最高级",
      "比较级",
      "最高级",
      "形容词变副词"
    ],
    "pointHint": "or 连出两人就是比较对象——fast 加 -er 变比较级。",
    "icptWhy": "空格说明 <b>runs</b> 跑得怎么样——修饰动作，or 连出的两人就是比较对象。想想：修饰动作、又两两相比，fast 该用什么形式？",
    "answer": "faster",
    "wrong": {
      "fast": {
        "type": "形式错",
        "rule": "两两比较用比较级 faster"
      },
      "fastest": {
        "type": "形式错",
        "rule": "or 连出两人是两两比较，不用最高级"
      },
      "more fast": {
        "type": "拼写错",
        "rule": "fast 的副词比较级直接加 -er：faster"
      }
    },
    "clues": [
      "修饰动作 runs → 副词",
      "Tom or Jack 两两比 → 副词比较级",
      "fast → faster（直加 -er）"
    ],
    "cheatRefs": [
      {
        "g": "副词",
        "rows": [
          2
        ]
      }
    ],
    "parts": [
      {
        "t": "Who runs",
        "c": "pred",
        "label": "疑问主谓"
      },
      {
        "blank": true,
        "label": "状语位置"
      },
      {
        "t": ", Tom or Jack?",
        "c": "obj",
        "label": "比较对象"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 1237,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "形容词"
  },
  {
    "id": "b12-num1",
    "pre": "Our team won ",
    "post": " place in the running race.",
    "given": "one",
    "pos": "数词",
    "point": "基数词变序数词",
    "pointOptions": [
      "基数词变序数词",
      "the + 序数词表\"第几\"",
      "单复数（规则）",
      "派生（名词↔动词↔形容词）"
    ],
    "pointHint": "\"得了第一名\"——one 的序数词是不规则变化，怎么拼？",
    "icptWhy": "空格紧贴在名词 <b>place</b> 前面，说明\"第几名\"，充当<b>定语</b>。想想：表示\"第一名\"这种顺序，one 怎么变？",
    "answer": "first",
    "wrong": {
      "one": {
        "type": "形式错",
        "rule": "\"第一名\"表顺序，用序数词 first"
      },
      "oneth": {
        "type": "拼写错",
        "rule": "one 的序数词是不规则的 first"
      },
      "firstly": {
        "type": "拼写错",
        "rule": "firstly 是副词\"首先\"，这里要序数词 first"
      }
    },
    "clues": [
      "\"第一名\" → 序数词",
      "one → first（不规则）"
    ],
    "cheatRefs": [
      {
        "g": "数词",
        "rows": [
          0,
          2
        ]
      }
    ],
    "parts": [
      {
        "t": "Our team won",
        "c": "pred",
        "label": "主谓"
      },
      {
        "blank": true,
        "label": "定语位置"
      },
      {
        "t": "place in the running race.",
        "c": "obj",
        "label": "宾语中心词"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 1238,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "数词"
  },
  {
    "id": "b12-ord1",
    "pre": "December is the ",
    "post": " and last month of the year.",
    "given": "twelve",
    "pos": "数词",
    "point": "the + 序数词表\"第几\"",
    "pointOptions": [
      "the + 序数词表\"第几\"",
      "基数词变序数词",
      "单复数（规则）",
      "所有格 · 's/of"
    ],
    "pointHint": "the 后面表\"第十二个月\"——twelve 变序数词是不规则拼法（ve 变 f 加 fth）。",
    "icptWhy": "空格前面是 <b>the</b>——\"the + 序数词\"表示\"第几\"，空格紧贴在名词 month 前面作<b>定语</b>。想想：the 后面表顺序的词形，twelve 怎么变？",
    "answer": "twelfth",
    "wrong": {
      "twelve": {
        "type": "形式错",
        "rule": "the 后面表\"第十二个\"，用序数词 twelfth"
      },
      "twelveth": {
        "type": "拼写错",
        "rule": "twelve 变 twelfth：ve 变 f 加 fth（不规则拼写）"
      },
      "twelfths": {
        "type": "形式错",
        "rule": "序数词不加 s"
      }
    },
    "clues": [
      "the + 序数词 = 第几",
      "twelve → twelfth（ve → f 加 fth）"
    ],
    "cheatRefs": [
      {
        "g": "数词",
        "rows": [
          0,
          2
        ]
      }
    ],
    "parts": [
      {
        "t": "December is the",
        "c": "subj",
        "label": "主语 + 系动词"
      },
      {
        "blank": true,
        "label": "定语位置"
      },
      {
        "t": "and last month of the year.",
        "c": "obj",
        "label": "并列表语"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 1239,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "数词"
  },
  {
    "id": "b12-tri1",
    "pre": "My sister ",
    "post": " her homework before dinner every day.",
    "given": "finish",
    "pos": "动词",
    "point": "三单（主谓一致）",
    "subPoints": [
      "一般现在时"
    ],
    "pointOptions": [
      "三单（主谓一致）",
      "一般现在时",
      "一般过去时",
      "现在进行时"
    ],
    "pointHint": "every day 是现在的习惯；my sister 是三单——finish 加 -es。",
    "icptWhy": "空格在主语 <b>My sister</b> 后面充当<b>谓语</b>——every day 说的是每日习惯，主语是\"她\"。想想：第三人称单数做主语、一般现在时，finish 怎么变？",
    "answer": "finishes",
    "wrong": {
      "finish": {
        "type": "形式错",
        "rule": "my sister 是第三人称单数，一般现在时动词加 -es"
      },
      "finishs": {
        "type": "拼写错",
        "rule": "finish 以 sh 结尾，加 -es：finishes"
      },
      "finished": {
        "type": "形式错",
        "rule": "every day 是现在的习惯，不用过去时"
      }
    },
    "clues": [
      "my sister 三单 + 一般现在时 → 动词加 -es",
      "finish → finishes"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          2,
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "My sister",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "空格"
      },
      {
        "t": "her homework before dinner every day.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 1240,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b12-plu1",
    "pre": "Many foreign ",
    "post": " come to visit our school every year.",
    "given": "visitor",
    "pos": "名词",
    "point": "单复数（规则）",
    "pointOptions": [
      "单复数（规则）",
      "单复数（不规则）",
      "所有格 · 's/of",
      "派生（名词↔动词↔形容词）"
    ],
    "pointHint": "Many 后面接复数——visitor 直接加 s。",
    "icptWhy": "空格跟在 <b>Many</b> 后面——many 修饰可数名词复数，空格是 come 的<b>主语</b>中心词。想想：visitor 的复数怎么拼？",
    "answer": "visitors",
    "wrong": {
      "visitor": {
        "type": "形式错",
        "rule": "Many 后面接复数名词"
      },
      "visitoris": {
        "type": "拼写错",
        "rule": "visitor 直接加 s：visitors"
      },
      "visiting": {
        "type": "形式错",
        "rule": "-ing 是动词形式，这里要名词复数"
      }
    },
    "clues": [
      "Many → 复数名词",
      "visitor → visitors（直加 s）"
    ],
    "cheatRefs": [
      {
        "g": "名词",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "Many foreign",
        "c": "attrib",
        "label": "定语"
      },
      {
        "blank": true,
        "label": "主语中心词"
      },
      {
        "t": "come to visit our school every year.",
        "c": "pred",
        "label": "谓语余部"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 1241,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "名词"
  },
  {
    "id": "b12-pos1",
    "pre": "This football is my ",
    "post": ".",
    "given": "brother",
    "pos": "名词",
    "point": "所有格 · 's/of",
    "pointOptions": [
      "所有格 · 's/of",
      "单复数（规则）",
      "名词性物主",
      "派生（名词↔动词↔形容词）"
    ],
    "pointHint": "「我哥哥的」足球——指人的所属，brother 加 's。",
    "icptWhy": "空格跟在 <b>my</b> 后面站表语中心词，说明足球属于谁。想想：\"某某的\"这种所属关系，名词该怎么变？",
    "answer": "brother's",
    "wrong": {
      "brother": {
        "type": "形式错",
        "rule": "表示所属要加 's：my brother's"
      },
      "brothers": {
        "type": "形式错",
        "rule": "这里不是复数问题，是所属关系：brother 加 's"
      },
      "brothers'": {
        "type": "形式错",
        "rule": "brother 是单数，所有格直接加 's：brother's"
      }
    },
    "clues": [
      "「某某的」→ 名词加所有格",
      "brother → brother's"
    ],
    "cheatRefs": [
      {
        "g": "名词",
        "rows": [
          8
        ]
      }
    ],
    "parts": [
      {
        "t": "This football is my",
        "c": "pred",
        "label": "主系表"
      },
      {
        "blank": true,
        "label": "表语中心词"
      },
      {
        "t": ".",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 1242,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "名词"
  },
  {
    "id": "b12-pr21",
    "pre": "The cat is washing ",
    "post": " face by the door.",
    "given": "it",
    "pos": "代词",
    "point": "形容词性物主",
    "pointOptions": [
      "形容词性物主",
      "名词性物主",
      "主格 / 宾格",
      "反身代词"
    ],
    "pointHint": "空格在名词 face 前面——名词前面的物主代词是哪一类？it 要变成什么形？",
    "icptWhy": "空格紧贴在名词 <b>face</b> 前面，说明这张脸属于谁。想想：名词前面表示「它的」，it 该变成哪个词？",
    "answer": "its",
    "wrong": {
      "it": {
        "type": "形式错",
        "rule": "it 是主格或宾格，不能作定语；表示「它的」要用 its"
      },
      "it's": {
        "type": "拼写错",
        "rule": "it's 是 it is 的缩写；「它的」用 its"
      },
      "itself": {
        "type": "形式错",
        "rule": "itself 是反身代词，不作定语"
      }
    },
    "clues": [
      "名词 face 前面 → 形容词性物主",
      "it → its"
    ],
    "cheatRefs": [
      {
        "g": "代词",
        "rows": [
          2
        ]
      }
    ],
    "parts": [
      {
        "t": "The cat is washing",
        "c": "subj",
        "label": "主语 + 谓语"
      },
      {
        "blank": true,
        "label": "定语位置"
      },
      {
        "t": "face by the door.",
        "c": "obj",
        "label": "宾语中心词"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 1243,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "代词"
  },
  {
    "id": "b12-pr31",
    "pre": "Your football is under the desk, and ",
    "post": " is in the sports room.",
    "given": "we",
    "pos": "代词",
    "point": "名词性物主",
    "pointOptions": [
      "名词性物主",
      "形容词性物主",
      "主格 / 宾格",
      "反身代词"
    ],
    "pointHint": "空格后面没有名词、自己站主语位置——这种场合用哪一类物主代词？we 要变成什么形？",
    "icptWhy": "空格自己站在<b>主语</b>位置、后面不再接名词——它要独自表示「我们的足球」。想想：后面不带名词的「我们的」，用哪个词？",
    "answer": "ours",
    "wrong": {
      "our": {
        "type": "形式错",
        "rule": "our 是形容词性物主代词，后面必须接名词；这里空格独自站主语位置"
      },
      "us": {
        "type": "形式错",
        "rule": "us 是宾格，不作主语"
      },
      "ourselves": {
        "type": "形式错",
        "rule": "ourselves 是反身代词，不作主语指「我们的东西」"
      }
    },
    "clues": [
      "后面无名词、独自作主语 → 名词性物主",
      "we → ours"
    ],
    "cheatRefs": [
      {
        "g": "代词",
        "rows": [
          3
        ]
      }
    ],
    "parts": [
      {
        "t": "Your football is under the desk, and",
        "c": "pred",
        "label": "分句 + 并列"
      },
      {
        "blank": true,
        "label": "主语位置"
      },
      {
        "t": "is in the sports room.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 1244,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "代词"
  },
  {
    "id": "b12-pr41",
    "pre": "Be careful with the knife, or you will cut ",
    "post": ".",
    "given": "you",
    "pos": "代词",
    "point": "反身代词",
    "pointOptions": [
      "反身代词",
      "主格 / 宾格",
      "形容词性物主",
      "名词性物主"
    ],
    "pointHint": "主语 you 和被切的对象是同一个人——该用哪一类代词？you 要变成什么形？",
    "icptWhy": "空格跟在动词 <b>cut</b> 后面作<b>宾语</b>——切的主语 you 和被切的对象是同一个人。想想：主语和宾语是同一人时，代词用什么形式？",
    "answer": "yourself",
    "wrong": {
      "you": {
        "type": "形式错",
        "rule": "主语和对象是同一人，用反身代词 yourself"
      },
      "your": {
        "type": "形式错",
        "rule": "your 是形容词性物主代词，后面要接名词；这里空格本身是宾语"
      },
      "yours": {
        "type": "形式错",
        "rule": "yours 是名词性物主代词，不作动词宾语指「你自己」"
      }
    },
    "clues": [
      "主语与宾语同一人 → 反身代词",
      "you → yourself"
    ],
    "cheatRefs": [
      {
        "g": "代词",
        "rows": [
          4
        ]
      }
    ],
    "parts": [
      {
        "t": "Be careful with the knife, or you will cut",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "空格"
      },
      {
        "t": ".",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 1245,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "代词"
  },
  {
    "id": "b12-mod1",
    "pre": "May I ",
    "post": " your dictionary? Mine is at home.",
    "given": "borrow",
    "pos": "动词",
    "point": "情态动词后接原形",
    "pointOptions": [
      "情态动词后接原形",
      "一般现在时",
      "不定式作宾语",
      "动名词作宾语"
    ],
    "pointHint": "may 是情态动词——它后面永远站动词原形：borrow 不变形。",
    "icptWhy": "空格前面是 <b>May</b>，空格在它后面充当谓语的核心，后面还带着宾语 your dictionary。想想：能站在情态动词后面的，是什么形式的动词？",
    "answer": "borrow",
    "wrong": {
      "borrows": {
        "type": "形式错",
        "rule": "may 后面接动词原形，不加 -s"
      },
      "borrowing": {
        "type": "形式错",
        "rule": "may 后面接动词原形，不加 -ing"
      },
      "to borrow": {
        "type": "形式错",
        "rule": "may 后面直接接原形，不加 to"
      }
    },
    "clues": [
      "may 是情态动词 → 后接原形",
      "borrow 保持原形"
    ],
    "cheatRefs": [
      {
        "g": "动词",
        "rows": [
          0
        ]
      }
    ],
    "parts": [
      {
        "t": "May I",
        "c": "pred",
        "label": "谓语"
      },
      {
        "blank": true,
        "label": "空格"
      },
      {
        "t": "your dictionary? Mine is at home.",
        "c": "adv"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 1246,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b12-ger1",
    "pre": "Would you mind ",
    "post": " the window? It's too hot inside.",
    "given": "open",
    "pos": "动词",
    "point": "动名词作宾语",
    "pointOptions": [
      "动名词作宾语",
      "不定式作宾语",
      "介词后 doing",
      "表目的 to do"
    ],
    "pointHint": "mind 后面固定接 doing——open 去 e 加 -ing。",
    "icptWhy": "空格跟在 <b>mind</b> 后面——mind 已是谓语，空格是它介意的动作，作<b>宾语</b>。想想：mind 后面安排动作时，用什么形式？",
    "answer": "opening",
    "wrong": {
      "open": {
        "type": "形式错",
        "rule": "mind 后面接 doing：mind doing sth"
      },
      "to open": {
        "type": "形式错",
        "rule": "mind 后面不接 to do，接 doing"
      },
      "opened": {
        "type": "形式错",
        "rule": "mind 后面接 doing，不用过去式"
      }
    },
    "clues": [
      "mind + doing",
      "open → opening（去 e 加 -ing）"
    ],
    "cheatRefs": [
      {
        "g": "非谓语",
        "rows": [
          0
        ]
      }
    ],
    "parts": [
      {
        "t": "Would you mind",
        "c": "pred",
        "label": "请求句型"
      },
      {
        "blank": true,
        "label": "宾语位置"
      },
      {
        "t": "the window? It's too hot inside.",
        "c": "obj",
        "label": "动名词的宾语"
      }
    ],
    "hard": false,
    "difficulty": "基础",
    "variantGroup": 1247,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b12-pur1",
    "pre": "They got up very early ",
    "post": " the sunrise on the mountain.",
    "given": "watch",
    "pos": "动词",
    "point": "表目的 to do",
    "pointOptions": [
      "表目的 to do",
      "不定式作宾语",
      "动名词作宾语",
      "介词后 doing"
    ],
    "pointHint": "早起是手段、看日出是目的——表目的用带 to 的不定式。",
    "icptWhy": "空格跟在 <b>got up very early</b> 后面，说明早起是为了什么，是<b>目的状语</b>。想想：表示「为了做某事」，动词前该加什么？",
    "answer": "to watch",
    "wrong": {
      "watch": {
        "type": "形式错",
        "rule": "表目的用带 to 的不定式：to watch"
      },
      "watching": {
        "type": "形式错",
        "rule": "表目的不用 doing，用 to do"
      },
      "to watching": {
        "type": "拼写错",
        "rule": "to 后面接动词原形：to watch"
      }
    },
    "clues": [
      "表目的 → to do",
      "got up early to watch the sunrise"
    ],
    "cheatRefs": [
      {
        "g": "非谓语",
        "rows": [
          1
        ]
      }
    ],
    "parts": [
      {
        "t": "They got up very early",
        "c": "pred",
        "label": "主谓"
      },
      {
        "blank": true,
        "label": "目的状语位置"
      },
      {
        "t": "the sunrise on the mountain.",
        "c": "obj",
        "label": "不定式的宾语"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 1248,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b12-pur2",
    "pre": "She reads English every morning ",
    "post": " it well.",
    "given": "learn",
    "pos": "动词",
    "point": "表目的 to do",
    "pointOptions": [
      "表目的 to do",
      "不定式作宾语",
      "动名词作宾语",
      "介词后 doing"
    ],
    "pointHint": "晨读是手段、学好是目的——表目的用带 to 的不定式。",
    "icptWhy": "空格跟在 <b>reads English every morning</b> 后面，说明晨读是为了什么，是<b>目的状语</b>。想想：表示「为了做某事」，动词前该加什么？",
    "answer": "to learn",
    "wrong": {
      "learn": {
        "type": "形式错",
        "rule": "表目的用带 to 的不定式：to learn"
      },
      "learning": {
        "type": "形式错",
        "rule": "表目的不用 doing，用 to do"
      },
      "to learning": {
        "type": "拼写错",
        "rule": "to 后面接动词原形：to learn"
      }
    },
    "clues": [
      "表目的 → to do",
      "reads English to learn it well"
    ],
    "cheatRefs": [
      {
        "g": "非谓语",
        "rows": [
          1
        ]
      }
    ],
    "parts": [
      {
        "t": "She reads English every morning",
        "c": "pred",
        "label": "主谓"
      },
      {
        "blank": true,
        "label": "目的状语位置"
      },
      {
        "t": "it well.",
        "c": "obj",
        "label": "不定式的宾语"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 1249,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  },
  {
    "id": "b12-i1",
    "pre": "Thank you for ",
    "post": " the door for me. My hands are full.",
    "given": "open",
    "pos": "动词",
    "point": "介词后 doing",
    "pointOptions": [
      "介词后 doing",
      "动名词作宾语",
      "不定式作宾语",
      "表目的 to do"
    ],
    "pointHint": "for 是介词——介词后面接 doing，不是不定式。",
    "icptWhy": "空格跟在介词 <b>for</b> 后面，是感谢的对象，作介词的<b>宾语</b>。想想：介词后面安排动作时，用什么形式？",
    "answer": "opening",
    "wrong": {
      "open": {
        "type": "形式错",
        "rule": "介词 for 后面接 doing：opening"
      },
      "to open": {
        "type": "形式错",
        "rule": "介词后面不接 to do，接 doing"
      },
      "opened": {
        "type": "形式错",
        "rule": "介词后面接 doing，不用过去式"
      }
    },
    "clues": [
      "介词 for + doing",
      "open → opening（去 e 加 -ing）"
    ],
    "cheatRefs": [
      {
        "g": "非谓语",
        "rows": [
          2
        ]
      }
    ],
    "parts": [
      {
        "t": "Thank you for",
        "c": "pred",
        "label": "感谢句型"
      },
      {
        "blank": true,
        "label": "介词宾语位置"
      },
      {
        "t": "the door for me. My hands are full.",
        "c": "obj",
        "label": "动名词的宾语"
      }
    ],
    "hard": false,
    "difficulty": "中考",
    "variantGroup": 1250,
    "source": {
      "kind": "AI 生成"
    },
    "givenPos": "动词"
  }
]
