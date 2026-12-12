import type { ChapterStory } from '../../shared/world.js';

export const stories51: ChapterStory[] = [
  {
    id: "functional_pipelines", number: 51,
    title: "那夜谁守着岸", place: "溪边流水间",
    open: "风暴那晚的记录分装在几只铁皮桶里。阿岚卷起袖子，捞起一张湿答答的纸。“你上岸的时候，穿了几只鞋？”",
    description: "整理各段码头的巡查记录，看看最滑的地方在哪儿。",
    after: "最滑的那段岸坡上，有人捡到一只鞋。尺码和你脚上的一样。阿岚翻过纸，背面写了个时间。",
    doneTitle: "左脚的鞋",
    doneDescription: "记录里说，岸灯在那一刻灭了。去找当晚检修的人。",
    motives: {
      map_iterators: "把各处读数换成同一种记法，留意这一批能读几遍。",
      filter_predicates: "按条件挑出要复查的那几条。",
      reduce_accumulator: "从起始值往下累加，别跳过第一条记录。",
      functional_pipeline: "把换算、筛选和合计接起来，让一批读数能从头走到尾。",
      group_and_rank_records: "按码头分组排好名次，记住最前面那条出自哪一桶。",
    },
    outcomes: {
      map_iterators: "几桶读数都换了单位，走完一遍就见了底。",
      filter_predicates: "要复查的那批读数单独装进了浅盘。",
      reduce_accumulator: "阿岚把一路加下来的总数写在桶盖上。",
      functional_pipeline: "一摞来单送进去，尾端滑出来一张合计单。",
      group_and_rank_records: "各段码头的读数分开了，那张记录找得到来处了。",
    },
    scenes: [
      {
        anchor: "map_iterators", title: "一只还是两只", requires: [],
        lines: [
          ["阿岚", "别笑，我真有用。穿几只？"],
          ["小灯", "我见到的时候，左脚光着。右脚的鞋里有半斤沙。"],
        ],
      },
      {
        anchor: "filter_predicates", title: "晚班的墨水", requires: ["map_iterators"],
        lines: [
          ["阿岚", "这桶里都是蓝墨水写的，最后几张怎么又换了黑的？"],
          ["小灯", "蓝的洇得快。你看，越靠近水，字就越胖。"],
        ],
      },
      {
        anchor: "group_and_rank_records", title: "鞋底有一道补丁", requires: ["章末"],
        lines: [
          ["阿岚", "左脚，鞋底缝了三针。是你的吧？"],
          ["小禾", "背后还记着灯灭的时辰。怪了，那晚明明有人报过平安。"],
        ],
      },
    ],
  },
  {
    id: "error_diagnosis", number: 52,
    title: "四张报修单", place: "故障诊断屋",
    open: "同一盏岸灯，报了四次修。师傅把纸条按先后贴在墙上，最晚一张的墨迹叫拇指抹开了。",
    description: "照纸条重现四个毛病，一次修一处。",
    after: "四张单子里，只有最后一张写着“全灭”。纸角有一枚黑乎乎的手印。师傅把拇指按上去，刚合适。",
    doneTitle: "是谁熄了灯",
    doneDescription: "到时刻房对一下钟。灯灭和报平安，究竟哪件在前？",
    motives: {
      repair_syntax_names: "从报错的那一行找起，查清写法和名字。",
      repair_lookup_errors: "看清找不到的是哪一个键，还是哪一个位置。",
      repair_value_errors: "同样的写法换个值就出错，查查传进来的东西。",
      repair_import_errors: "顺着导入的名字找，缺的是模块，还是里头的一件工具？",
    },
    outcomes: {
      repair_syntax_names: "第一张单子上写错的名字改过来了。",
      repair_lookup_errors: "要找的那条记录回到了该在的格子里。",
      repair_value_errors: "那笔读数换个写法，灯就肯亮了。",
      repair_import_errors: "四张报修单摊在桌上，师傅认出了最后一枚手印。",
    },
    scenes: [
      {
        anchor: "repair_syntax_names", title: "修了四回", requires: [],
        lines: [
          ["师傅", "这几张都写灯坏了。头一张，连灯在哪儿都没写对。"],
          ["小灯", "您慢点撕。我把它们一张张读给您听。"],
        ],
      },
      {
        anchor: "repair_lookup_errors", title: "第三张纸", requires: ["repair_syntax_names"],
        lines: [
          ["师傅", "这一个我记得。灯号写成了字，换回去就亮了。"],
          ["小灯", "第四张呢？怎么只写了两个字？"],
        ],
      },
      {
        anchor: "repair_import_errors", title: "黑手印", requires: ["章末"],
        lines: [
          ["小灯", "这手印是您的。"],
          ["师傅", "嗯。那晚，最后那盏灯是我亲手关的。有人说，晃得他看不清海上。"],
        ],
      },
    ],
  },
  {
    id: "time_workbench", number: 53,
    title: "午夜有两张日历", place: "山口时刻房",
    open: "夜车十一点四十动身，零点一刻进站。小灯算了三回，越算越觉得那辆车能倒着穿过昨天。",
    description: "把跨过午夜的时辰放回各自的日期，重排当晚的记录。",
    after: "灯灭后十一分钟，西渡口发出一封电报：“岸外有一人，随潮向南。”那时候，你还没醒。",
    doneTitle: "黑暗里的十一分钟",
    doneDescription: "值班的人看见了你。查查那一夜，他们从哪条路下了岸。",
    motives: {
      clock_components: "把钟面上的时、分、秒分开读。",
      parse_schedule: "按班次单上的写法，把那串字读成日期和时间。",
      date_time_parts: "年、月、日都要核准，尤其留意换日的那一刻。",
      duration_arithmetic: "跨过午夜，两趟车之间到底隔了多久？",
    },
    outcomes: {
      clock_components: "钟面上三根针各自报了数。",
      parse_schedule: "车次单上挤在一块儿的日期和时辰分开了。",
      date_time_parts: "两张日历一前一后，夜车终于开进了第二天。",
      duration_arithmetic: "灯灭到电报发出，中间隔了十一分钟。",
    },
    scenes: [
      {
        anchor: "clock_components", title: "倒着开的车", requires: [],
        lines: [
          ["气象员", "你再算下去，车夫该管我讨回昨天吃的饭了。"],
          ["小灯", "有办法了。把明天那张日历也借我一下。"],
        ],
      },
      {
        anchor: "parse_schedule", title: "两张纸接起来", requires: ["clock_components"],
        lines: [
          ["气象员", "这里，二十三点五十九分。你接着往下读。"],
          ["小灯", "零点整。灯灭了。零点十一分，桥头有人发报。"],
        ],
      },
      {
        anchor: "duration_arithmetic", title: "当时你还在海里", requires: ["章末"],
        lines: [
          ["气象员", "这份电报最早。后来才有人在岸上捡到鞋。"],
          ["小禾", "我想起来了。那晚有人挨家拍门，借所有带铃铛的绳子。"],
        ],
      },
    ],
  },
  {
    id: "exception_and_unpacking", number: 54,
    title: "伞都朝一边歪", place: "应急分流岗",
    open: "雨从山口横着扫过来。巡查员撑开一把补了三层的伞，比画那夜的情形：“那时连这条路也断了。”",
    description: "给不同的险情各留条出路，试试消息最后送到谁手上。",
    after: "正路被水吞了。有人沿旧渠爬到南滩，回来时带了几页湿纸。巡查员说，交给小禾了。",
    doneTitle: "从水渠绕出去的人",
    doneDescription: "去溪边的亭子。小禾在那儿晾纸。",
    motives: {
      exception_type_dispatch: "出了不同的岔子，该分别通知谁？让每种异常都能找到人。",
      exception_event_flow: "从头走一遍，记下无论如何都得做的收尾。",
      starred_manifest: "清单有长有短，认准头尾，把中间的东西也接住。",
      keyword_dispatch: "看清每一栏的名字，把消息送到对应的人手里。",
    },
    outcomes: {
      exception_type_dispatch: "几种险情都有了专人接应。",
      exception_event_flow: "就算半道遇上岔子，也有人记得回来收伞。",
      starred_manifest: "首尾两件行李各有人提，中间那一包也有人接了。",
      keyword_dispatch: "问路和报险的消息送到了各自的岗亭。",
    },
    scenes: [
      {
        anchor: "exception_type_dispatch", title: "伞骨上有道疤", requires: [],
        lines: [
          ["巡查员", "雨从这儿打来。伞一开，整个人就得跟着它走。"],
          ["小灯", "那就收起来？"],
          ["巡查员", "舍不得。给人指路时，远远就能瞧见这块红布。"],
        ],
      },
      {
        anchor: "exception_event_flow", title: "走不了的正路", requires: ["exception_type_dispatch"],
        lines: [
          ["巡查员", "阿岚当晚从旧渠下去，叫我站在这里接应。"],
          ["小灯", "她没说过。"],
          ["巡查员", "她觉得没找到人，就不算去过。"],
        ],
      },
      {
        anchor: "keyword_dispatch", title: "带回来的东西", requires: ["章末"],
        lines: [
          ["小灯", "她都捡了些什么？"],
          ["巡查员", "一只鞋。几张湿纸。还有个已经不响的铃铛。"],
        ],
      },
    ],
  },
  {
    id: "regex_fieldwork", number: 55,
    title: "水线尽头的字", place: "溪边拾页亭",
    open: "小禾用细针挑开粘在一块儿的纸。几行字从泥里露出来。你认得那种歪斜的笔画，风暴前，你在吊篮里写过。",
    description: "找出纸上的地名和里程，分清几段反复出现的字。",
    after: "小禾把拼好的纸递给你。是你匆忙写下的名字。气球落海前，你把纸塞进了衣袋。后来，它走了另一条水路。",
    doneTitle: "纸上的名字",
    doneDescription: "去值班室翻翻夜班留下的记录。有人把这几个字抄了下来。",
    motives: {
      regex_signal_locations: "找出每处路标在纸上的起止位置，方便拼回去。",
      regex_pattern_boundaries: "看清字的边界，别把长地名里夹着的几个字错认成另一站。",
      regex_distance_report: "把距离和单位一起取出来，写成能读的路单。",
      regex_cleanup_frequency: "清掉泥点似的杂符号，数一数哪几个词出现得最多。",
    },
    outcomes: {
      regex_signal_locations: "纸上每一处标记，都找着了头和尾。",
      regex_pattern_boundaries: "短地名旁边那几个字没再被误认成一站。",
      regex_distance_report: "距离和单位挨在一起，路有多远总算读得明白。",
      regex_cleanup_frequency: "泥点底下的字露了出来。小禾认出你的笔迹了。",
    },
    scenes: [
      {
        anchor: "regex_signal_locations", title: "针尖底下", requires: [],
        lines: [
          ["小禾", "别用手抠。你看这儿，有一笔钩到下面一行去了。"],
          ["你", "我写字就这样。"],
          ["小灯", "对。你把我的名字也写得这么长。"],
        ],
      },
      {
        anchor: "regex_pattern_boundaries", title: "半个地名", requires: ["regex_signal_locations"],
        lines: [
          ["小禾", "这一截像个岛名。"],
          ["小灯", "再拼上旁边那张。是你气球上印的出发地。"],
        ],
      },
      {
        anchor: "regex_cleanup_frequency", title: "拼回去的纸", requires: ["章末"],
        lines: [
          ["小禾", "你那时为什么只写了名字？"],
          ["你", "我怕有人捡到我，不知道该叫我什么。"],
          ["巡查员", "后来我们一路都在喊。风太大，你没听见。"],
        ],
      },
    ],
  },
];
