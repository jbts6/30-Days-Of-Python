import type { ChapterStory } from '../../shared/world.js';

export const stories51: ChapterStory[] = [
  {
    id: "functional_pipelines", number: 51,
    title: "那夜谁守着岸", place: "溪边流水间",
    open: "阿岚蹲在几只铁皮桶旁，把风暴那晚的巡查记录一张张揭开晾着。你刚蹲下来帮忙，她就问：“你上岸那天，掉的是哪只鞋？”",
    description: "整理各段码头的巡查记录，看看最滑的地方在哪儿。",
    after: "阿岚在最滑的那段岸坡的记录里，找到了你的左鞋。她把纸翻了个面。背后记着一个时刻，旁边画了盏打了叉的灯。",
    doneTitle: "左脚的鞋",
    doneDescription: "就在那一刻，岸灯灭了。去问问当晚修灯的人，出了什么事。",
    motives: {
      map_iterators: "把各处读数换成同一种记法。读完一遍，还能从头再读吗？",
      filter_predicates: "照要求挑出要复查的几条记录。",
      reduce_accumulator: "从起始值开始一笔笔往下加，第一条也要算。",
      functional_pipeline: "先换算，再筛选，最后合计。让同一批读数依次过这三步。",
      group_and_rank_records: "把各段码头的记录分开排名，记下排在第一的那条出自哪只桶。",
    },
    outcomes: {
      map_iterators: "阿岚把桶底朝你一亮。这批读数只够读一遍。",
      filter_predicates: "要复查的那几条放进了浅盘。",
      reduce_accumulator: "阿岚在桶盖上写下了总数。",
      functional_pipeline: "几摞记录算完，只剩一张合计单。",
      group_and_rank_records: "阿岚照着排名，找出了那张泡得最透的纸。",
    },
    scenes: [
      {
        anchor: "map_iterators", title: "一只还是两只", requires: [],
        lines: [
          ["阿岚", "左脚还是右脚？先别急着答，你好好想想。"],
          ["小灯", "左脚。我让他坐在凳子上，帮他把右脚那只脱了。"],
          ["小灯", "倒出来的沙子，我到第二天还没扫干净。"],
        ],
      },
      {
        anchor: "filter_predicates", title: "晚班的墨水", requires: ["map_iterators"],
        lines: [
          ["阿岚", "这桶明明归晚班，按说都用蓝墨水。最后几张怎么换成黑的了？"],
          ["小灯", "你拿张蓝的对着水看看。"],
          ["阿岚", "全洇了……难怪。那晚雨大，拿什么挡都挡不住。"],
        ],
      },
      {
        anchor: "group_and_rank_records", title: "鞋底有一道补丁", requires: ["章末"],
        lines: [
          ["阿岚", "左脚，鞋底裂了道口子，拿粗线缝了三针。你那只吧？"],
          ["你", "是。我自己缝的，第三针扎穿了鞋垫，走路老硌脚。"],
          ["小禾", "等一下，这后头写着灯灭了。那晚我明明还接到过报平安的消息。"],
        ],
      },
    ],
  },
  {
    id: "error_diagnosis", number: 52,
    title: "四张报修单", place: "故障诊断屋",
    open: "师傅找出四张报修单，全是风暴那晚送来的，报的都是同一盏岸灯。他把单子挨张贴到墙上，第四张有半边叫手指蹭黑了。",
    description: "照四张单子试一遍，看看每次报错，到底错在哪儿。",
    after: "前三张单子上都记着怎么修好的。最后一张只写了“全灭”。师傅把拇指往纸角的黑印上一按，大小正合适。",
    doneTitle: "是谁熄了灯",
    doneDescription: "到时刻房对一下钟。灯灭和报平安，究竟哪件在前？",
    motives: {
      repair_syntax_names: "先看报错指向哪一行，再检查写法和名字。",
      repair_lookup_errors: "没找到的是字典里的键，还是列表里的位置？",
      repair_value_errors: "刚才能用的写法，换个值怎么就报错了？看看传进来的是什么。",
      repair_import_errors: "顺着导入的名字找，缺的是整个模块，还是模块里的某样东西？",
    },
    outcomes: {
      repair_syntax_names: "第一张单子上写错的名字改过来了。",
      repair_lookup_errors: "你找到了出错的那一项，重新查了一遍。",
      repair_value_errors: "把读数转成需要的类型，灯就亮了。",
      repair_import_errors: "师傅走到墙边，盯着最后一张纸看了好一会儿。",
    },
    scenes: [
      {
        anchor: "repair_syntax_names", title: "修了四回", requires: [],
        lines: [
          ["师傅", "头一张把灯的位置都写错了。拿来，我给它撕了，省得误事。"],
          ["小灯", "先别撕。您看这张纸角上有个时间，下一张也有。"],
          ["师傅", "行。你从最早那张念，我听着。"],
        ],
      },
      {
        anchor: "repair_lookup_errors", title: "第三张纸", requires: ["repair_syntax_names"],
        lines: [
          ["师傅", "第三回我记得。灯号抄成了文字，改回数字，岸边就亮了。"],
          ["小灯", "那第四回呢？"],
          ["师傅", "第四张……把灯往这边挪一点，我瞧瞧那个手印。"],
        ],
      },
      {
        anchor: "repair_import_errors", title: "黑手印", requires: ["章末"],
        lines: [
          ["小灯", "对上了。最后这张是您写的？"],
          ["师傅", "嗯。最后那盏灯，是我亲手关的。"],
          ["师傅", "有人淋着雨跑上来喊，叫我快关灯。说水面上晃得全是光，看不清海里的人。"],
        ],
      },
    ],
  },
  {
    id: "time_workbench", number: 53,
    title: "午夜有两张日历", place: "山口时刻房",
    open: "夜车十一点四十出发，零点一刻到站。小灯把两个时刻写在纸上，算了一遍，又算了一遍，怎么都是个负数。气象员把桌上的日历往后翻了一页。",
    description: "把跨过午夜的时辰放回各自的日期，重排当晚的记录。",
    after: "熄灯十一分钟后，西渡口发出当晚第一封电报：“岸外有一人，随潮向南。”那时你还在海里。",
    doneTitle: "黑暗里的十一分钟",
    doneDescription: "他们看见你了。去问问巡查员，那夜他们是怎么下到岸边的。",
    motives: {
      clock_components: "把钟上的时、分、秒分开读出来。",
      parse_schedule: "照班次单上的格式，把那串字读成日期和时间。",
      date_time_parts: "把年、月、日对准。过了午夜，记得看第二天的日期。",
      duration_arithmetic: "两趟车一趟在午夜前，一趟在午夜后，中间隔了多久？",
    },
    outcomes: {
      clock_components: "你把钟上的时、分、秒分别记了下来。",
      parse_schedule: "车次单上连着写的日期和时刻分清了。",
      date_time_parts: "把两张日历并在一起，夜车的到站时间就对上了。",
      duration_arithmetic: "灯灭到电报发出，中间隔了十一分钟。",
    },
    scenes: [
      {
        anchor: "clock_components", title: "倒着开的车", requires: [],
        lines: [
          ["气象员", "你把车开出去的日子念一遍，再念念进站那天。"],
          ["小灯", "咦，我用的是同一天。"],
          ["气象员", "这趟车跑得不远，可每晚都得用两张日历。来，这张也给你。"],
        ],
      },
      {
        anchor: "parse_schedule", title: "两张纸接起来", requires: ["clock_components"],
        lines: [
          ["气象员", "晚上十一点五十九分，灯还亮着。下面该看哪张了？"],
          ["小灯", "第二张。零点整，岸灯全灭。零点十一分，西渡口发报。"],
          ["小灯", "他们关了灯才看见你的。"],
        ],
      },
      {
        anchor: "duration_arithmetic", title: "当时你还在海里", requires: ["章末"],
        lines: [
          ["气象员", "先有人在水里看见你，后头才有人在岸上捡到鞋。差了好一阵呢。"],
          ["小禾", "我想起来了。那晚有人挨家拍门，问有没有绳子。"],
          ["小禾", "我拿了根晾衣绳出去，他说，要带铃铛的。"],
        ],
      },
    ],
  },
  {
    id: "exception_and_unpacking", number: 54,
    title: "伞都朝一边歪", place: "应急分流岗",
    open: "山口一阵横雨扫过来，檐下的伞齐刷刷歪向一边。巡查员撑开一把补了三层的红伞，给你指那晚下山的路。",
    description: "给不同的险情各留条出路，试试消息最后送到谁手上。",
    after: "正路那晚淹了。阿岚沿旧水渠爬到南滩，回来时怀里护着几张湿纸。巡查员说，后来是小禾接了过去。",
    doneTitle: "从水渠绕出去的人",
    doneDescription: "去溪边的亭子。小禾在那儿晾纸。",
    motives: {
      exception_type_dispatch: "碰到不同的险情，该分别通知谁？别把几种异常都报到同一个人那里。",
      exception_event_flow: "从头走一遍，记下不管出不出错都得做的事。",
      starred_manifest: "清单有长有短。先认准头尾，再把中间剩下的都接住。",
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
          ["巡查员", "那晚风从这个方向来，伞一撑开，差点把我也拽下去。"],
          ["小灯", "怎么不收了呀？"],
          ["巡查员", "得让底下的人认得出回来的路。天那么黑，远远的就剩这一块红布还看得见。"],
        ],
      },
      {
        anchor: "exception_event_flow", title: "走不了的正路", requires: ["exception_type_dispatch"],
        lines: [
          ["巡查员", "阿岚是从旧水渠爬下去的。她叫我守着岔道，看见伞冲她晃两下，她就知道往哪儿走。"],
          ["小灯", "她没跟我们说过。"],
          ["巡查员", "回来我叫她歇歇，她把伞塞给我，说还没找着人呢，又下去了。"],
        ],
      },
      {
        anchor: "keyword_dispatch", title: "带回来的东西", requires: ["章末"],
        lines: [
          ["小灯", "头一趟回来的时候，她手里拿着什么？"],
          ["巡查员", "一只鞋，几张湿纸。还有个铃铛，里头塞满了沙子，怎么摇都不响。"],
        ],
      },
    ],
  },
  {
    id: "regex_fieldwork", number: 55,
    title: "水线尽头的字", place: "溪边拾页亭",
    open: "溪边小亭里，小禾正拿针尖挑开几张粘在一起的纸。泥点底下露出半个字，最后那一笔一直拖到了下一行。你认得这个写法。",
    description: "找出纸上的地名和里程，分清几段反复出现的字。",
    after: "纸上是你的名字。气球落海前，你在摇晃的吊篮里匆匆写下它，把纸塞进了衣袋。后来你漂到了营地，这张纸却先到了南滩。",
    doneTitle: "纸上的名字",
    doneDescription: "值班室里还有那晚的记录。有人把你的名字抄了下来。",
    motives: {
      regex_signal_locations: "找出每处路标在纸上的起止位置，方便拼回去。",
      regex_pattern_boundaries: "看清字的边界，别把长地名里夹着的几个字错认成另一站。",
      regex_distance_report: "把距离和单位一起取出来，写成能读的路单。",
      regex_cleanup_frequency: "清掉泥点似的杂符号，数一数哪几个词出现得最多。",
    },
    outcomes: {
      regex_signal_locations: "你在纸上标出了每个路标从哪儿开始、到哪儿结束。",
      regex_pattern_boundaries: "长地名里的几个字没再被当成另一站。",
      regex_distance_report: "距离和单位对上了，这一段路有多远也读得出来了。",
      regex_cleanup_frequency: "泥点底下露出一行熟悉的字。",
    },
    scenes: [
      {
        anchor: "regex_signal_locations", title: "针尖底下", requires: [],
        lines: [
          ["小禾", "先别碰，底下还有一笔。你看，这个钩都钩到下一行去了。"],
          ["你", "是我写的。那天在吊篮里，笔尖根本停不稳。"],
          ["小灯", "你坐在我旁边写字也这样。我的“灯”字，最后那一笔老是跑到格子外头去。"],
        ],
      },
      {
        anchor: "regex_pattern_boundaries", title: "半个地名", requires: ["regex_signal_locations"],
        lines: [
          ["小禾", "这半截像个岛名。你看看，眼熟吗？"],
          ["小灯", "把旁边那一小条拼到前头试试。"],
          ["你", "是我出发的地方。吊篮里那一叠纸，每张上头都印着这个。"],
        ],
      },
      {
        anchor: "regex_cleanup_frequency", title: "拼回去的纸", requires: ["章末"],
        lines: [
          ["小禾", "纸上空着这么大一块，怎么就写了个名字？"],
          ["你", "我怕有人捡到我，不知道该叫我什么。"],
          ["巡查员", "我们知道。那晚一路都在喊你的名字。"],
          ["巡查员", "风那么大，你大概没听见。"],
        ],
      },
    ],
  },
];
