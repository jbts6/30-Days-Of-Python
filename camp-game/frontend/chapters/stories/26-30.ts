import type { ChapterStory } from '../../shared/world.js';

export const stories26: ChapterStory[] = [
  {
    id: "batch_work", number: 26,
    title: "第一摞回信", place: "回信工坊",
    open: "尼摩转来的回信堆了一桌。船上问东岸能不能靠，随信还夹着昨天的过河名单。巡查员看了眼抬头：“西渡口？船早拆了。”",
    description: "先把岸站寄来的尺寸理好。阿岚等着下锯。",
    after: "工坊里响起锯木头的声音。小灯在那张名单上找到了一个熟人。昨天过河的第三个，叫小禾。",
    doneTitle: "过河的第三个人",
    doneDescription: "小禾正在测量棚。把这张单子带给她看看。",
    motives: {
      convert_readings: "有人用米，有人用厘米。都换成厘米，次序照旧。",
      filter_readings: "把达到要求的读数挑出来，压线的也要，先来的排在前头。",
      flatten_batches: "按送到的次序摊开各批回信。撞了号的两张都留着。",
      order_labels: "按去掉两端空白后的长度排短签。原字照抄，同长的别换位。",
    },
    outcomes: {
      convert_readings: "绳长都记成了厘米。师傅把卷尺往腰间一挂。",
      filter_readings: "不够长的料挑出来了，刚好够的那根还在。",
      flatten_batches: "几摞纸接成一长列，同号的签子一张没丢。",
      order_labels: "短签放进衣袋，最长的那张露出半个角。",
    },
    scenes: [
      {
        anchor: "convert_readings", title: "纸篓里的渡船", requires: [],
        lines: [
          ["巡查员", "旧船拆了做长凳。我昨天还坐上头吃过饭。"],
          ["小灯", "那它昨晚可忙了。送了十一人过河。"],
        ],
      },
      {
        anchor: "filter_readings", title: "谁用的尺子", requires: ["convert_readings"],
        lines: [
          ["师傅", "这要是米，阿岚得锯倒半片林子。"],
          ["巡查员", "您翻个面。写在背后了，厘米。"],
        ],
      },
      {
        anchor: "order_labels", title: "小禾的名字", requires: ["章末"],
        lines: [
          ["巡查员", "第三行，小禾。要不，你自己问她？"],
          ["小灯", "我想好了。先问她坐船晕不晕。"],
        ],
      },
    ],
  },
  {
    id: "foundation_shapes", number: 27,
    title: "小禾说她会晕船", place: "测量棚",
    open: "测量棚里，一个扎短辫的姑娘趴在地上找螺丝。听了小灯的问题，她一脑袋撞上了桌沿。",
    description: "把尺架扶正，量出两根系船桩之间的距离。",
    after: "两根桩的间距量准了。小禾拿走一张纸，画出她昨天走的路。河上横着一座桥。",
    doneTitle: "小禾走的是桥",
    doneDescription: "她记得桥头有盏灯。灯架上的坏卡扣送去了修配间。",
    motives: {
      repair_syntax: "测量稿有一处写法不对。修到能算，别改题里的数。",
      complex_meter: "双针各指一个方向，分开读复数的实部和虚部。",
      container_shapes: "盘里有几种装法，认清每种容器的类型。",
      coordinate_distance: "用两根桩的坐标算距离，给船主一个准数。",
    },
    outcomes: {
      repair_syntax: "纸上的错处补好了，测量架总算肯报数。",
      complex_meter: "两根针各指一边，读数不再挤在一起。",
      container_shapes: "零件盘分清了，认准形状就能找到它们。",
      coordinate_distance: "尺子绷直了。两根桩之间的距离落在纸上。",
    },
    scenes: [
      {
        anchor: "repair_syntax", title: "桌底下的问话", requires: [],
        lines: [
          ["小禾", "晕啊。问这个干吗？扶一下桌子，别动。"],
          ["师傅", "你俩都别动。螺丝在你辫子上。"],
        ],
      },
      {
        anchor: "complex_meter", title: "铅笔画的桥", requires: ["repair_syntax"],
        lines: [
          ["小禾", "我昨晚是过了河。走桥，风大得能把人吹回去。"],
          ["小灯", "那谁替你买的船票？"],
        ],
      },
      {
        anchor: "coordinate_distance", title: "一张小地图", requires: ["章末"],
        lines: [
          ["师傅", "准了。这张我送去给阿岚。你那张画的什么？"],
          ["小禾", "我回家的路。你看，过了桥，就在这盏灯底下，我还跟人说了晚安。"],
        ],
      },
    ],
  },
  {
    id: "value_operations", number: 28,
    title: "灯架上的铜扣", place: "木盒修配间",
    open: "师傅手边摆着三只木盒，盖上都写着“零件”。听说你要找桥头那盏灯的旧扣子，他顺手把三只盒盖全摘了。",
    description: "给木盒分个名，找出能穿过灯架小孔的那枚扣子。",
    after: "铜扣落在绒垫上，背面露出一点蓝漆。师傅拿指甲刮去油泥，念出两个小字：“西渡。”",
    doneTitle: "渡口拆下来的灯",
    doneDescription: "去廊下找把尺，量一量旧渡口留下的东西。",
    motives: {
      identifier_gate: "三只木盒得各有各的名字。看看哪些写法能当变量名。",
      cast_workbench: "旧签上的尺寸写成了字，换成数字才好比大小。",
      minimum_arguments: "把几枚扣子的尺寸放在一起比，找出最小的。",
    },
    outcomes: {
      identifier_gate: "三只盒子各有了名字，师傅再也不用全掀开找。",
      cast_workbench: "小数、整件和标签上的字，都换成了用得上的样子。",
      minimum_arguments: "最小的那颗铜扣躺在绒垫正中。",
    },
    scenes: [
      {
        anchor: "identifier_gate", title: "三个一样的盒盖", requires: [],
        lines: [
          ["师傅", "一个装新的，一个装旧的，还有一个……"],
          ["小灯", "装分不清新旧的？"],
        ],
      },
      {
        anchor: "cast_workbench", title: "绒垫铺开了", requires: ["identifier_gate"],
        lines: [
          ["师傅", "就搁这儿比。上回掉下一枚，我跪在地上找了半天。"],
          ["小灯", "我离地近。掉了我找。"],
        ],
      },
      {
        anchor: "minimum_arguments", title: "铜扣背面", requires: ["章末"],
        lines: [
          ["师傅", "西渡。桥头那盏灯，原先是挂在船上的。"],
          ["小灯", "那小禾说晚安的时候，是跟谁说的呢？"],
        ],
      },
    ],
  },
  {
    id: "input_and_help", number: 29,
    title: "四寸还是四厘米", place: "廊下询问台",
    open: "廊下有人削了两只木套，一只套得进指头，一只能套进手腕。两张图纸上都只写了个“四”。",
    description: "把量到的尺寸读进程序，让借尺的人也知道怎么填。",
    after: "引缆孔正好四厘米宽。旅人收起小木套，把大的一只套上手腕，朝小禾晃了晃。",
    doneTitle: "多出来的一只镯子",
    doneDescription: "配重房还有一架从渡口搬来的秤。",
    motives: {
      stdin_geometry: "量尺的人报长和宽，咱们算木料的面积和周长。",
      builtin_help_lab: "翻翻内置帮助，给后来的人找出准确的用法。",
    },
    outcomes: {
      stdin_geometry: "尺上的长和宽一报，木套的尺寸就算出来了。",
      builtin_help_lab: "手册摊在尺子边。谁来问，都能翻到那几行。",
    },
    scenes: [
      {
        anchor: "stdin_geometry", title: "多削了一只", requires: [],
        lines: [
          ["旅人", "阿岚说照着孔做个套。你倒说说，哪个四？"],
          ["小禾", "我只负责记，你量的时候可没说后面那两个字。"],
        ],
      },
      {
        anchor: "builtin_help_lab", title: "再量一回", requires: ["stdin_geometry"],
        lines: [
          ["旅人", "我手没换，尺子没换，这回怎么就对了？"],
          ["小灯", "你这回开口就说了厘米。我作证。"],
        ],
      },
      {
        anchor: "builtin_help_lab", title: "回礼", requires: ["章末"],
        lines: [
          ["小禾", "这只大的怎么办？"],
          ["旅人", "送你。下次我忘说单位，你就拿它敲桌子。"],
        ],
      },
    ],
  },
  {
    id: "operator_semantics", number: 30,
    title: "空箱有多重", place: "配重房",
    open: "秤盘上明明只有一只空箱，账上却多出一份配重。师傅翻出五张旧检查单，背面盖着西渡口的印。",
    description: "挨张查过去，找出秤把箱皮算进去的地方。",
    after: "箱皮扣了，秤也准了。小灯把五张纸翻过来，拼出一行褪色的字：“末班开过，灯留给……”",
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
      augmented_arithmetic: "秤上每加一件东西，账上就跟着变一回。",
      augmented_bits: "开关拨过，指示灯各自亮在该亮的地方。",
      comparison_board: "两边刚好一样重的那次也记上了。",
      identity_and_membership: "同一件和同一种，师傅这回分开记了。",
      formula_models: "检查单填满了。师傅把它折好，垫在秤脚下。",
    },
    scenes: [
      {
        anchor: "augmented_arithmetic", title: "秤盘上那只箱子", requires: [],
        lines: [
          ["师傅", "空的。你要不信，倒过来抖抖。"],
          ["小灯", "掉出来五张纸。纸也有分量。"],
        ],
      },
      {
        anchor: "augmented_bits", title: "半张船票", requires: ["augmented_arithmetic"],
        lines: [
          ["师傅", "从前缺纸，作废的船票翻过来还能记一回。"],
          ["巡查员", "这一沓可够老的。我爹那时候还在这儿摇船呢。"],
        ],
      },
      {
        anchor: "formula_models", title: "留给谁", requires: ["章末"],
        lines: [
          ["师傅", "末班开过，灯留给……留给谁？"],
          ["小灯", "先别撕。等我找张整的，咱们就知道了。"],
        ],
      },
    ],
  },
];
