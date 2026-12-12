import type { ChapterStory } from '../../shared/world.js';

export const stories16: ChapterStory[] = [
  {
    id: "decisions", number: 16,
    title: "路牌还指着昨天", place: "三岔哨所 · 云影",
    open: "木箭头指向一片齐膝的积水。哨兵坐在高处的石头上，正往外倒靴子里的水。",
    description: "看看天气和闸门，给后来的人指一条今天能走的路。",
    after: "哨兵把箭头扳向高地。远处有人跟着转了弯，朝你们扬了扬手。",
    doneTitle: "第一个问路的人",
    doneDescription: "路通了。去调度台看看，还有哪几处线桩没人巡。",
    motives: {
      weather_branch: "晴天走的近路，下雨时未必好走。按天气选路。",
      gate_logic: "闸门开着还不够，另一项通行条件也得过关。",
      warning_logic: "哪怕只碰上一种险情，也得叫人停一停。",
      route_choice: "把几条路的条件放在一起看，挑条合适的。",
    },
    outcomes: {
      weather_branch: "哨兵照着气温换好了告示。",
      gate_logic: "两项条件都看过了，闸口有了准话。",
      warning_logic: "只响一处警报，值班台也收得到。",
      route_choice: "木箭头转了个向，来人朝高地去了。",
    },
    scenes: [
      {
        anchor: "weather_branch", title: "哨兵的靴子", requires: [],
        lines: [
          ["哨兵", "本来想蹚过去把牌子拔了，走了三步，想起来。"],
          ["你", "想起什么？"],
          ["哨兵", "箭头能转。"],
        ],
      },
      {
        anchor: "route_choice", title: "隔着水打招呼", requires: ["章末"],
        lines: [
          ["哨兵", "来的是谁？"],
          ["小灯", "看不清。他也叫我别下水。"],
          ["哨兵", "嗯。那就算他看懂了。"],
        ],
      },
    ],
  },
  {
    id: "scheduling", number: 17,
    title: "没人去的三号站", place: "调度台 · 路口",
    open: "巡查员把两张派工单叠在一起，往太阳底下一举。纸上的“二”严丝合缝。三号站那条路上，连个脚印也没有。",
    description: "把人名和站号重新排一遍，留个碰头的地方。",
    after: "林子里响起两声口哨，一近一远。去三号站的人在第一块路标底下等你。",
    doneTitle: "头一块路标",
    doneDescription: "往山脚走。巡检员在那里等各路的消息。",
    motives: {
      index_route: "挨个儿标清先后，免得两个人都以为自己第一个走。",
      paired_route: "对照人名和各人要跑的站数，照顺序念一遍。",
      skip_stops: "暂时封着的站先绕过，其余各站照走。",
      first_marker: "找到头一块合适的路标就停，别让来碰头的人追着跑。",
    },
    outcomes: {
      index_route: "沿线的每一站都编好了号。",
      paired_route: "派工单上的名字和数目一一对上了。",
      skip_stops: "不能停的那几站，巡查员顺利绕过去了。",
      first_marker: "头一块路标找到了，后面的人不用再往远处赶。",
    },
    scenes: [
      {
        anchor: "index_route", title: "两张二号单", requires: [],
        lines: [
          ["巡查员", "他去二号，我也去二号。路上还彼此客气，让了半天。"],
          ["小灯", "你们谁先发现的？"],
          ["巡查员", "二号站的人。他说他管不起两顿饭。"],
        ],
      },
      {
        anchor: "first_marker", title: "一远一近", requires: ["章末"],
        lines: [
          ["小灯", "这声是三号站来的。"],
          ["你", "你听得出是谁？"],
          ["小灯", "听得出。他吹口哨总是漏一点风。"],
        ],
      },
    ],
  },
  {
    id: "patrol_tools", number: 18,
    title: "少了一顶草帽", place: "山脚巡检棚",
    open: "巡检员把回来的草帽一顶顶挂上墙。有颗钉子空着。最靠山的那一排线桩，地图上还没人画勾。",
    description: "按行按列找一趟，约好什么情况该往回走。",
    after: "最后那顶草帽底下，压着一块泥糊糊的铁牌。巡检员拿袖子蹭了两下。号码还在。",
    doneTitle: "草帽带回的东西",
    doneDescription: "把铁牌给巡灯人看看。他认得沿路的站号。",
    motives: {
      grid_patrol: "照着方格逐排巡过去，最边上那盏也别漏。",
      swap_posts: "两人换了岗，图上的位置也得对调。",
      rescue_return: "从头找第一个达到要求的读数。走到头还找不到，就报 -1。",
    },
    outcomes: {
      grid_patrol: "走到最后一排，边角上的灯也查过了。",
      swap_posts: "两处岗哨换了人，原来的值班表还在。",
      rescue_return: "该停下的地方，小灯停住了。身后有人赶了上来。",
    },
    scenes: [
      {
        anchor: "grid_patrol", title: "空着的钉子", requires: [],
        lines: [
          ["巡检员", "这一排归我，山脚那排归你。找到就往回走。"],
          ["小灯", "要是只找到帽子呢？"],
          ["巡检员", "那就叫我。千万别自己进山。"],
        ],
      },
      {
        anchor: "rescue_return", title: "帽檐里的泥", requires: ["章末"],
        lines: [
          ["巡检员", "他没事。趴在那儿掏断线下头的铁牌，叫也听不见。"],
          ["小灯", "那他听见什么了？"],
          ["巡检员", "他说，土底下有个东西在打拍子。"],
        ],
      },
    ],
  },
  {
    id: "linear_search", number: 19,
    title: "一盏一盏找过去", place: "沿线信标 · 傍晚",
    open: "铁牌上的号很好认。麻烦的是，沿岸的灯从来不按号排。巡灯人提起油壶，给自己挑了根顺手的拐杖。",
    description: "从近处找起，记下第一处对得上的位置。",
    after: "在一座矮矮的中继站前，巡灯人放下油壶。墙里的响动隔一阵就来一次。短，短，长。",
    doneTitle: "墙里的拍子",
    doneDescription: "沿堤还有好几箱站牌。趁天没黑，给它们排个序。",
    motives: {
      compare_first: "先比眼前这一盏，看看站号对不对。",
      linear_position: "沿路挨个找，头一回碰上这个号就记下位置。",
      linear_cost: "从起点走到这里，一共对了几盏灯？",
    },
    outcomes: {
      compare_first: "第一盏对过了。没有灯的那一段也做了记号。",
      linear_position: "从近往远，头一处对得上号的位置记下了。",
      linear_cost: "巡灯人低头，给拐杖添了一道新刻痕。",
    },
    scenes: [
      {
        anchor: "compare_first", title: "巡灯人的拐杖", requires: [],
        lines: [
          ["小灯", "这根棍子上怎么有那么多道印？"],
          ["巡灯人", "从这头走到那头，遇着一盏我就刻一道。"],
          ["小灯", "借我摸一摸。数印子可比走路快。"],
        ],
      },
      {
        anchor: "linear_cost", title: "短，短，长", requires: ["章末"],
        lines: [
          ["巡灯人", "别出声。又来了。"],
          ["你", "是钟吗？"],
          ["巡灯人", "我在这儿干了十七年，头一回听见钟会停下来等人答话。"],
        ],
      },
    ],
  },
  {
    id: "bubble_step", number: 20,
    title: "河堤只够两人并肩", place: "运货河堤 · 日落",
    open: "河堤一边是水，一边是堆到肩头的箱子。搬箱人想抄近道，才走两步，就得侧着身子退回来。",
    description: "一次只能挪动相邻的两箱。让最大的号先走到队尾。",
    after: "最大的号码到了堤尾。搬箱人坐上那只箱子，拧开水壶：“这只归我坐，谁也别动了啊。”",
    doneTitle: "堤尾多了个座位",
    doneDescription: "还有几对前后颠倒的箱子，回到队头再走一趟。",
    motives: {
      adjacent_swap: "相邻两箱的号要是颠倒了，就让它们换个位。",
      bubble_pass: "从头比到尾，看看这一趟箱子挪成了什么样。",
      bubble_peak: "找找最大的号，看看它停在了哪里。",
    },
    outcomes: {
      adjacent_swap: "最前面的两只箱子各找到了地方。",
      bubble_pass: "你从堤头走到堤尾，箱子也跟着挪了一趟。",
      bubble_peak: "最大的号到了末尾。搬箱人一屁股坐了上去。",
    },
    scenes: [
      {
        anchor: "adjacent_swap", title: "侧身让一让", requires: [],
        lines: [
          ["搬箱人", "小个子，靠水那边站站。我要跟他换个位置。"],
          ["小灯", "是你俩换，还是你俩的箱子换？"],
          ["搬箱人", "好问题。你先帮我接住帽子！"],
        ],
      },
      {
        anchor: "bubble_peak", title: "新添的凳子", requires: ["章末"],
        lines: [
          ["小灯", "他倒会挑地方。"],
          ["你", "怎么？"],
          ["小灯", "那一只正好不用再搬了。"],
        ],
      },
    ],
  },
];
