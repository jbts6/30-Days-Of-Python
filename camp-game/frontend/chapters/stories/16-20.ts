import type { ChapterStory } from '../../shared/world.js';

export const stories16: ChapterStory[] = [
  {
    id: "decisions", number: 16,
    title: "岔路上的判断", place: "三岔哨所 · 云影",
    open: "山口有三条路，巡线队得看雨、水闸和警示再决定从哪边上。",
    description: "用三组不同记录核对同一套规则；学会后再前往算法路线。",
    after: "哨所指了能通行的一路。小灯回头找巡查员，想让大家分别查几处接线点。",
    doneTitle: "这一段路，已经走通了。",
    doneDescription: "保留你的草稿与记录。完整目录列出后续路线与前置条件。",
    motives: {
      weather_branch: "按实际天气换一条合适的路。",
      gate_logic: "看到闸门开了，还要看看另一项安全条件是不是也满足。",
      warning_logic: "只要有一项危险，就先提醒要过路的人。",
      route_choice: "在眼前这几条路里挑出现在最合适的一条。",
    },
    scenes: [
      {
        anchor: "weather_branch", title: "箭头得跟着路况换", requires: [],
        lines: [
          ["哨兵", "昨晚水涨了。路牌还指老方向，照着走会下到积水里。"],
        ],
      },
      {
        anchor: "route_choice", title: "先走能通的一边", requires: ["章末"],
        lines: [
          ["哨兵", "现在能过。去叫巡查员分头查，你手上的那串站号一个人走不完。"],
        ],
      },
    ],
  },
  {
    id: "scheduling", number: 17,
    title: "巡检调度台", place: "调度台 · 路口",
    open: "巡查员都拿到了站点卡。两个人拿了同一站，另一头却还没人去，得先把分工对一遍。",
    description: "用三组不同记录核对同一套规则；每组输入都提前公开。",
    after: "各人拿着自己的站点回报。发现电报线的那片区域还得再走一圈，才能排除接错的线路。",
    doneTitle: "这一段路，已经走通了。",
    doneDescription: "草稿与记录已经保留。完整目录列出后续路线与前置条件。",
    motives: {
      index_route: "给每一站对上次序，让人知道自己是第几个去。",
      paired_route: "把巡路人的名字和负责的站点对在一起。",
      skip_stops: "绕过暂时不能停靠的地方，剩下的照常巡。",
      first_marker: "先找到最早出现的目标路标，别让队伍白跑到更远的地方。",
    },
    scenes: [
      {
        anchor: "index_route", title: "谁去三号站", requires: [],
        lines: [
          ["巡查员", "我们俩都拿了二号。三号没人去的话，夹在中间的接线头就没人查了。"],
        ],
      },
      {
        anchor: "first_marker", title: "在路标下面会合", requires: ["章末"],
        lines: [
          ["小灯", "先在第一块路标下碰头。谁先看见电报线，就把站号记下来。"],
        ],
      },
    ],
  },
  {
    id: "patrol_tools", number: 18,
    title: "巡检工具架", place: "工具架 · 山脚",
    open: "山脚有好几排旧线桩。巡检员拿来格子图，教小灯怎么逐段走过去，还能沿原路回来。",
    description: "用三组不同记录核对同一套规则；每组输入都提前公开。",
    after: "有人在一处断线旁捡到接线牌。牌上有编号，可以到信标站去查。",
    doneTitle: "这一段路，已经走通了。",
    doneDescription: "草稿与记录已经保留。完整目录列出后续路线与前置条件。",
    motives: {
      grid_patrol: "把横排和竖排都走一遍，别漏了地图边上的灯。",
      swap_posts: "两位伙伴临时换岗，纸上、路上的位置得跟着一起换。",
      rescue_return: "出去找人前，先把什么情况该回头想清楚。",
    },
    scenes: [
      {
        anchor: "grid_patrol", title: "沿原路找回来", requires: [],
        lines: [
          ["巡检员", "把走过的线桩做个记号。找到了也先回来，别把同伴留在另一排。"],
        ],
      },
      {
        anchor: "rescue_return", title: "断线旁捡到的牌", requires: ["章末"],
        lines: [
          ["巡检员", "这是从断线旁找到的。号码还认得出来，去问巡灯人。"],
        ],
      },
    ],
  },
  {
    id: "linear_search", number: 19,
    title: "一盏一盏找过去", place: "沿线信标 · 傍晚",
    open: "接线牌上有号码。信标站的卡片没排好，小灯先从手边这张查起。",
    description: "先预测一步，再用真实输出核对；所有边界条件公开，可以随时回访。",
    after: "号码对上了一处中继站。巡灯人说架上还有不少旧卡，要想把整条线找全，先把站号排起来。",
    doneTitle: "这一段路，已经走通了。",
    doneDescription: "保留你的草稿与记录。完整目录列出后续路线与前置条件。",
    motives: {
      compare_first: "先看眼前这张信标卡的编号，看看它和接线牌是不是同一个号。",
      linear_position: "号码对上后，把那张卡的位置记下来，巡灯人好去找。",
      linear_cost: "记下总共查了几张卡，看看下回能不能少跑几步。",
    },
    scenes: [
      {
        anchor: "compare_first", title: "先问离得近的站", requires: [],
        lines: [
          ["小灯", "这张牌的号看得清。你知道它挂在哪一盏下面吗？"],
          ["巡灯人", "手里没顺序，从近的查起吧。"],
        ],
      },
      {
        anchor: "linear_cost", title: "先把号排起来", requires: ["章末"],
        lines: [
          ["巡灯人", "中继站找到了。余下的号码要是也找得这么慢，天黑前查不完。先给这些站号排个顺序。"],
        ],
      },
    ],
  },
  {
    id: "bubble_step", number: 20,
    title: "相邻货箱的换位", place: "换位河堤 · 日落",
    open: "窄河堤上排着一列贴有站号的箱子。小灯和同伴腾不出地方，只能挨着换。",
    description: "先预测一步，再用真实输出核对；所有边界条件公开，可以随时回访。",
    after: "最大站号到了一头。留在这段河堤再走几趟，就能把这些箱上的信标卡排齐。",
    doneTitle: "这一段路，已经走通了。",
    doneDescription: "保留你的草稿与记录。完整目录列出后续路线与前置条件。",
    motives: {
      adjacent_swap: "挨着的两箱放反了，就只换这两箱。",
      bubble_pass: "从河堤这头一路比到另一头，能把错放的大箱子往后送。",
      bubble_peak: "找出这一趟留在尽头的箱子；下一趟不用再搬它。",
    },
    scenes: [
      {
        anchor: "adjacent_swap", title: "河堤上错了两个号", requires: [],
        lines: [
          ["搬箱人", "箱子只挪得开一格。你好好看，先换前后放反的两只。"],
        ],
      },
      {
        anchor: "bubble_peak", title: "最远的站已经归位", requires: ["章末"],
        lines: [
          ["小灯", "这一头的号不用再动了。下一趟查它前面的。"],
        ],
      },
    ],
  },
];
