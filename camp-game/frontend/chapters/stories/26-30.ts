import type { ChapterStory } from '../../shared/world.js';

export const stories26: ChapterStory[] = [
  {
    id: "batch_work", number: 26,
    title: "第一摞回信", place: "回信工坊",
    open: "船上等着东岸的水深，工坊里等着木料的尺寸。你正给尼摩转来的回信分堆，巡查员忽然伸手，从废纸篓里捡回了一张过河名单。",
    description: "先把岸站寄来的尺寸理好。阿岚等着下锯。",
    after: "锯子一响，说话就听不清了。小灯扯扯你的衣角，指着名单上昨天过河的第三个人。小禾。",
    doneTitle: "过河的第三个人",
    doneDescription: "小禾正在测量棚。把这张单子带给她看看。",
    motives: {
      convert_readings: "阿岚的卷尺上标的是厘米。把用米记的长度也换成厘米，按原来的顺序报给她。",
      filter_readings: "巡查员又送来一叠水箱的读数：“你替我看看，有哪几个水箱得赶紧去一趟？”",
      flatten_batches: "一批批回信按送到的顺序排开。两张信签撞了号，也都留着。",
      order_labels: "按字数从少到多排列信签。数的时候不计两头的空白，抄的时候照原样。一样长的别换位置。",
    },
    outcomes: {
      convert_readings: "绳长都记成了厘米。师傅把卷尺往腰间一挂。",
      filter_readings: "巡查员接过你圈好的读数，指着其中一个说：“这个刚好到线，我先去看看。”",
      flatten_batches: "几摞纸接成一长列，同号的签子一张没丢。",
      order_labels: "短签放进衣袋，最长的那张露出半个角。",
    },
    scenes: [
      {
        anchor: "convert_readings", title: "纸篓里的渡船", requires: [],
        lines: [
          ["巡查员", "谁把西渡口的名单扔了？这上头写的可是昨天。"],
          ["小灯", "我扔的。你不是说那条船早拆了吗？"],
          ["巡查员", "拆了啊，木头都打成长凳了。我昨天还坐在上面吃饭呢。"],
          ["小灯", "那这十一个人是怎么过的河？"],
        ],
      },
      {
        anchor: "filter_readings", title: "谁用的尺子", requires: ["convert_readings"],
        lines: [
          ["师傅", "先别锯！这张上头写的三百，三百米？"],
          ["巡查员", "我看他们量的时候，就从门口拉到了窗边。您翻过来看看。"],
          ["师傅", "嗐，厘米。去跟阿岚说一声，刚才我报得不对。"],
        ],
      },
      {
        anchor: "order_labels", title: "小禾的名字", requires: ["章末"],
        lines: [
          ["巡查员", "小禾？扎短辫的那个小禾？她就在隔壁帮忙呢。"],
          ["小灯", "我去问问她。"],
          ["巡查员", "你慢点儿，她正趴桌子底下找东西，别吓着她。"],
        ],
      },
    ],
  },
  {
    id: "foundation_shapes", number: 27,
    title: "小禾说她会晕船", place: "测量棚",
    open: "你一进测量棚，就听见小灯冲着桌子底下问：“小禾，你坐船晕不晕？”咚的一声，桌上的螺丝滚了一地。",
    description: "把尺架扶正，量出两根系船桩之间的距离。",
    after: "阿岚拿走了系船桩的尺寸。小禾把另一张纸转过来给你看，那是她昨天回家的路。河面上，她画了一座桥。",
    doneTitle: "小禾走的是桥",
    doneDescription: "小禾认得桥头那盏灯。灯架上的卡扣坏了，刚送去修配间。",
    motives: {
      repair_syntax: "测量稿有一处写法不对。修到能算，别改题里的数。",
      complex_meter: "双针各指一个方向，分开读复数的实部和虚部。",
      container_shapes: "盘里有几种装法，认清每种容器的类型。",
      coordinate_distance: "用两根桩的坐标算距离，给船主一个准数。",
    },
    outcomes: {
      repair_syntax: "改好那一处写错的地方，测量架上就有了读数。",
      complex_meter: "两根针各指一个方向，你把两个读数分别记了下来。",
      container_shapes: "你在每只零件盘上标出了容器的类型。",
      coordinate_distance: "小禾检查了一遍桩距，把数写在纸上。",
    },
    scenes: [
      {
        anchor: "repair_syntax", title: "桌底下的问话", requires: [],
        lines: [
          ["小禾", "晕啊。晕得我上回下了船，坐在地上还觉得地在晃。哎，扶我一把。"],
          ["师傅", "等会儿，小禾，你别甩头。"],
          ["小禾", "怎么了？"],
          ["师傅", "找了半天的那颗螺丝，挂你辫子上了。"],
        ],
      },
      {
        anchor: "complex_meter", title: "铅笔画的桥", requires: ["repair_syntax"],
        lines: [
          ["小禾", "昨天我是过了河，可我走的是桥呀。谁说我坐船了？"],
          ["小灯", "你看，第三行。"],
          ["小禾", "还真是我。连我过去的时辰都没写错。"],
        ],
      },
      {
        anchor: "coordinate_distance", title: "一张小地图", requires: ["章末"],
        lines: [
          ["师傅", "桩距我送去给阿岚。你这张也要带走吗？"],
          ["小禾", "这张给他们。我昨晚走到这儿，桥头的灯刚亮，我还跟人说了声晚安。"],
          ["小禾", "那人举着灯，照着我过了桥才回屋。就是我画圈的地方。"],
        ],
      },
    ],
  },
  {
    id: "value_operations", number: 28,
    title: "灯架上的铜扣", place: "木盒修配间",
    open: "你说要找桥头换下来的卡扣，师傅就从架上抱下三只木盒。盒盖上都是他的字，写的都是“零件”。",
    description: "给三个盒子分别贴上标签，再找一枚穿得过灯架小孔的卡扣。",
    after: "师傅把最小的那枚铜扣翻过来。背面沾着一点蓝漆，他用指甲刮掉边上的油泥，露出两个小字：“西渡”。",
    doneTitle: "渡口拆下来的灯",
    doneDescription: "去廊下找把尺，量一量旧渡口留下的东西。",
    motives: {
      identifier_gate: "三只盒子得分开标。看看哪些名字可以在程序里当变量名。",
      cast_workbench: "标签上的尺寸是用文字写的。先转成数字，才能比大小。",
      minimum_arguments: "量量这几枚扣子，哪一枚最小？",
    },
    outcomes: {
      identifier_gate: "师傅贴好三张新签，把盖子一一扣了回去。",
      cast_workbench: "标签上的尺寸能拿来比了。",
      minimum_arguments: "最小的那枚铜扣放在绒垫正中。",
    },
    scenes: [
      {
        anchor: "identifier_gate", title: "三个一样的盒盖", requires: [],
        lines: [
          ["师傅", "新的放左边，旧的放右边。中间这盒……你们谁动过？"],
          ["小灯", "您刚才为了给我腾地方，把左边那盒端到右边去了。"],
          ["师傅", "得，还是全打开看吧。你给我拿三张空签来。"],
        ],
      },
      {
        anchor: "cast_workbench", title: "绒垫铺开了", requires: ["identifier_gate"],
        lines: [
          ["师傅", "在这块绒布上比。上回滚下去一颗，我在地上趴了半天。"],
          ["小灯", "底下那条缝我替您挡着。您慢慢挑。"],
        ],
      },
      {
        anchor: "minimum_arguments", title: "铜扣背面", requires: ["章末"],
        lines: [
          ["师傅", "西渡。怪不得这扣子得拧两圈，原来是船上的灯，怕浪打下来。"],
          ["小灯", "船拆了，灯还在桥头亮着。那昨天小禾跟谁说的晚安？"],
        ],
      },
    ],
  },
  {
    id: "input_and_help", number: 29,
    title: "四寸还是四厘米", place: "廊下询问台",
    open: "廊下的旅人削了两只木套。一只勉强能塞进手指，另一只戴在腕上还有富余。他递来两张图纸，孔径那一栏都写着“四”。",
    description: "把量到的长和宽输进去，算算得用多少木料。再给下一位借尺的人留下用法。",
    after: "引缆孔量准了，四厘米。旅人把小木套塞进口袋，举起戴着大木套的手，隔着窗户叫小禾。",
    doneTitle: "多出来的一只镯子",
    doneDescription: "配重房还有一架从渡口搬来的秤。",
    motives: {
      stdin_geometry: "量尺的人报长和宽，咱们算木料的面积和周长。",
      builtin_help_lab: "翻翻内置帮助，给后来的人找出准确的用法。",
    },
    outcomes: {
      stdin_geometry: "长和宽一报，木料的面积和周长就算出来了。",
      builtin_help_lab: "你在手册里找到了用法，把那页折了个角。",
    },
    scenes: [
      {
        anchor: "stdin_geometry", title: "多削了一只", requires: [],
        lines: [
          ["旅人", "小禾，我让你记的到底是四寸，还是四厘米？"],
          ["小禾", "你喊了个“四”，就叫我去扶梯子了。"],
          ["旅人", "我没说完吗？"],
          ["小禾", "你倒是还说了句“哎哟”，那句我没记。"],
        ],
      },
      {
        anchor: "builtin_help_lab", title: "再量一回", requires: ["stdin_geometry"],
        lines: [
          ["旅人", "尺头抵住那边。好，四厘米。小灯，你也看一眼。"],
          ["小灯", "是四厘米。这回我连您说的带尺子上的，一块儿记下来了。"],
        ],
      },
      {
        anchor: "builtin_help_lab", title: "回礼", requires: ["章末"],
        lines: [
          ["小禾", "这么大一个，白削了，多可惜。"],
          ["旅人", "送你了。下次我要是又只说个“四”，你就拿它敲一下桌子。"],
          ["小禾", "我还是挂你尺子上吧。省得我不在，你又得削俩。"],
        ],
      },
    ],
  },
  {
    id: "operator_semantics", number: 30,
    title: "空箱有多重", place: "配重房",
    open: "秤盘上那只箱子已经搬空了，指针却没回到零。师傅从箱底揭出五张粘在一块儿的旧检查单，背面都印着“西渡口”。",
    description: "顺着五张检查单往回查，看看哪一步忘了扣掉空箱的重量。",
    after: "扣掉空箱的分量，指针回了零。小灯把晾干的检查单翻过来，一张挨一张，拼出了一行字：“末班开过，灯留给……”",
    doneTitle: "少了最后两个字",
    doneDescription: "岸站资料室存着旧船票，去看看有没有完整的背面。",
    motives: {
      augmented_arithmetic: "逐步算出秤上的数，每次加减都接着上一步。",
      augmented_bits: "对照开关的位标记，看看改动后哪盏指示灯亮。",
      comparison_board: "比较两边读数，留心刚好相等的那格。",
      identity_and_membership: "看着相同的两件东西，是同一件吗？再查它在不在箱里。",
      formula_models: "检查单最后一页有三格：奇偶、直线和抛物线。用同一个数填。",
    },
    outcomes: {
      augmented_arithmetic: "每添一件东西，你都记下了秤上的新读数。",
      augmented_bits: "你照着开关的位置核对了指示灯。",
      comparison_board: "两边刚好一样重的那次也记上了。",
      identity_and_membership: "师傅把“就是这一件”和“还有一件一样的”分开记了。",
      formula_models: "最后三格填完，师傅把纸铺在窗台上晾着。",
    },
    scenes: [
      {
        anchor: "augmented_arithmetic", title: "秤盘上那只箱子", requires: [],
        lines: [
          ["师傅", "里头真没东西了。你来，帮我把这箱子抬下去。"],
          ["小灯", "咦，针回去了。"],
          ["师傅", "那秤多半没坏。翻翻那几张单子，看谁最后称的。"],
        ],
      },
      {
        anchor: "augmented_bits", title: "半张船票", requires: ["augmented_arithmetic"],
        lines: [
          ["师傅", "翻过来瞧瞧，原来是半张船票。那阵子纸紧，废票背面也得省着用。"],
          ["巡查员", "这道豁口我认得。我爹摇船那会儿就爱这么撕，一只手还得扶着桨。"],
        ],
      },
      {
        anchor: "formula_models", title: "留给谁", requires: ["章末"],
        lines: [
          ["师傅", "“末班开过，灯留给……”下一张呢？"],
          ["小灯", "就这五张。您别揭了，底下那层全是木头。"],
          ["小灯", "我去岸站找找。要是还有一张整票，就能看清后面写的什么了。"],
        ],
      },
    ],
  },
];
