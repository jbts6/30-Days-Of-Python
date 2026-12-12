import type { ChapterStory } from '../../shared/world.js';

export const stories11: ChapterStory[] = [
  {
    id: "valley", number: 11,
    title: "箱底有张旧地图", place: "溪谷工具棚 · 午后",
    open: "溪边一排歪歪斜斜的木桩，上头还挂着半截电报线。想沿它走一趟，得先从工具棚里挑几件趁手的。",
    description: "过溪得腾出一只手扶栏。挑一套轻便的工具带上。",
    after: "箱底衬着一张旧巡线图。小灯用指尖顺着折痕往下划，划到了溪桥。桥的两头，各有一座小屋。",
    doneTitle: "溪桥两头",
    doneDescription: "一头存路线，另一头管物资。从哪头逛起都行。",
    motives: {
      rack_count: "出门前数一遍架上的工具，山里可没处借。",
      trail_cut: "长路单有好几站，截下这回要走的那一段。",
      date_tag: "给零件标上巡检日期，别把去年的旧件也背走。",
      stock_note: "想带的东西，架上还有吗？",
      pack_change: "路上用不着的那件放回去，换一件合适的。",
      light_pick: "给扶栏的手留个空，挑出够用的轻便家什。",
    },
    outcomes: {
      rack_count: "工具数过了，要带的那件也查过了。",
      trail_cut: "这么长一张路单，今天只用带这一截。",
      date_tag: "零件签上，月和日各占两格。",
      stock_note: "架边的纸条写清了东西叫什么、还剩几件。",
      pack_change: "新东西进包，用掉的那件也从单子上划了。",
      light_pick: "最轻的几件挑好了。过桥时还能空出手来扶栏。",
    },
    scenes: [
      {
        anchor: "rack_count", title: "箱子过不了桥", requires: [],
        lines: [
          ["工具管理员", "上一个扛箱子过桥的，走到一半就回来了。"],
          ["小灯", "桥太窄？"],
          ["工具管理员", "鼻子痒。两只手都腾不出来挠。"],
        ],
      },
      {
        anchor: "light_pick", title: "旧图翻了个面", requires: ["章末"],
        lines: [
          ["阿岚", "别扔那张衬纸，翻过来。认得这座桥吗？"],
          ["小灯", "认得。画图的人还画了条鱼。"],
          ["阿岚", "那是我画的船。"],
        ],
      },
    ],
  },
  {
    id: "route_records", number: 12,
    title: "两个人画的路", place: "溪边路线档案站 · 薄暮",
    open: "早班拿来半幅图，晚班也拿来半幅。早班画了桥，晚班画了块木牌。谁也说不清中间差着多远。",
    description: "对一对两班的站点，试着把两段路接起来。",
    after: "两张图摊到窗前，桥栏边的一条短线透过纸背，正好落在木牌底下。小灯替他们把窗户扶了好一会儿。",
    doneTitle: "桥头这块牌",
    doneDescription: "原图留在这里。带上誊好的路线，沿河找线桩。",
    motives: {
      waypoint: "瞧瞧站点卡上记了哪几项，哪一项才是地名？",
      route_check: "要找的站在不在这条路上？先翻一遍记录。",
      route_join: "把早班和晚班的路接起来，照走路的顺序排。",
      shift_swap: "交班前对一下，谁从哪站出发，谁在哪站接手。",
      draft_route: "在草稿上改路，旧图还得原样还给人家。",
    },
    outcomes: {
      waypoint: "两枚坐标钉在一张卡上，拆不散了。",
      route_check: "一路查到头，连空白的路线卡也翻过了。",
      route_join: "支线接进了新图，老图还跟从前一样。",
      shift_swap: "两个人换好了班，谁也没落下自己的站。",
      draft_route: "草稿和定稿分开收好了，旧路随时翻得出来。",
    },
    scenes: [
      {
        anchor: "waypoint", title: "你站在哪边", requires: [],
        lines: [
          ["早班巡查员", "我到桥头往左一瞧，看不见你那块牌子。"],
          ["晚班巡查员", "你背对着水呢，还是对着水呢？"],
          ["早班巡查员", "……咱俩上桥说吧。"],
        ],
      },
      {
        anchor: "draft_route", title: "隔着一层纸", requires: ["章末"],
        lines: [
          ["早班巡查员", "你看，我歇脚的那段栏杆，就是他拴木牌的地方。"],
          ["晚班巡查员", "这么些年，我俩的饭盒就隔着一块木头。"],
        ],
      },
    ],
  },
  {
    id: "classification", number: 13,
    title: "一袋绳，两张签", place: "溪口物资分类所 · 晨光",
    open: "库房里，两个小伙子各捏着一张领绳的签子。绳子只有一袋。他们商量好了，一人提一头。",
    description: "清点两边要带的东西，看看有多少能合用。",
    after: "绳子分得正好。腾出来的布袋里，库房帮手装进几块带号码的铁牌。每一块都缺了同一个角。",
    doneTitle: "一袋叮当响的铁片",
    doneDescription: "铁牌捡自旧线桩。去问问，那些数字是站号还是件数。",
    motives: {
      unique_tags: "同一袋贴两张签，也只算一种物资。",
      arrival_log: "把今天送到的几样东西补进库房的记录。",
      checkout_log: "划掉已经借走的东西，免得后来的人扑空。",
      shared_needs: "两边都要带什么？摊开单子找一找。",
      gap_check: "按单子查一遍，包里还差哪几样？",
      expedition_kit: "合起两处现成的物资，凑一套能上山的行装。",
    },
    outcomes: {
      unique_tags: "一袋绳子挂几张签，现在都只数一回。",
      arrival_log: "今天新到的东西上了架。",
      checkout_log: "借走的东西不再占着架上的位置。",
      shared_needs: "两队合用的那几样，已经单独圈出来了。",
      gap_check: "少什么、多什么，摊开就能看见。",
      expedition_kit: "两边的行李凑齐了，绳子留在最上头。",
    },
    scenes: [
      {
        anchor: "unique_tags", title: "抬着走的绳子", requires: [],
        lines: [
          ["库房帮手", "他俩要是一路同行，倒是个好办法。"],
          ["你", "他们不同路？"],
          ["库房帮手", "一个往山上走，一个下河。"],
        ],
      },
      {
        anchor: "expedition_kit", title: "缺角的铁片", requires: ["章末"],
        lines: [
          ["库房帮手", "捡它们的时候，底下还压着根断线。你摸摸这缺口。"],
          ["小灯", "边上挺光滑。是有人特意剪掉的？"],
        ],
      },
    ],
  },
  {
    id: "basics_return", number: 14,
    title: "四和四号", place: "溪口领物处 · 清晨",
    open: "桌上两张纸，一张写着“四”，一张也写着“四”。小灯犹豫了一下，把两张都推到你面前。",
    description: "分清站号和份数。要分的东西得能算，地址可不能拿来除。",
    after: "你在一个“四”旁添了个“号”。小灯盯着它看了半天，说认得路的人写字也太省了。",
    doneTitle: "多写一个字",
    doneDescription: "带着分好的领条去箱场。四号站那份放在最上头。",
    motives: {
      type_desk: "看看每条记录的类型。长得像数字的，也可能是一段字。",
      cast_labels: "把写成文字的份数换成能算的数。",
      truth_labels: "盒子空着和盒里有张写着零的纸，读出来一样吗？",
      share_measure: "把东西按人数平分，算算每人能领多少。",
    },
    outcomes: {
      type_desk: "数和字各有了名字，小灯没再把站号拿来加。",
      cast_labels: "纸上写的份数，现在能拿来算账了。",
      truth_labels: "盒里有没有东西，这回分得清了。",
      share_measure: "每人该分多少，领条上有了准数。",
    },
    scenes: [
      {
        anchor: "type_desk", title: "一张领条", requires: [],
        lines: [
          ["小灯", "四个人去四号站领四份东西。我现在说对了吧？"],
          ["你", "这回对了。"],
          ["小灯", "那就这么写。纸背面还空着呢。"],
        ],
      },
      {
        anchor: "share_measure", title: "站号不能平分", requires: ["章末"],
        lines: [
          ["工位帮手", "幸亏你来问了一句。"],
          ["小灯", "不然呢？"],
          ["工位帮手", "不然四号站分给两个人，就得送到两个二号站去了。"],
        ],
      },
    ],
  },
  {
    id: "measurements", number: 15,
    title: "夜巡的行李", place: "箱场 · 傍晚",
    open: "箱场门口，值夜的人在等最后一车货。有人把手提灯搁在脚边，灯光一寸一寸暗了下去。",
    description: "分箱，给灯补电，再算清今天一共收了多少货。",
    after: "车轮声停了。地上排着一溜充足了电的灯，一直亮到山路拐弯处。有人掂着散件，问谁还背得动。",
    doneTitle: "灯都提走了",
    doneDescription: "山口昨晚下过雨。到岔路先问问哨兵。",
    motives: {
      crate_divide: "算算能装满几箱，散件另外留在值班台。",
      power_check: "灯旁的表有两行：上面算倍率，下面量指针离零有多远。",
      charge_update: "插过电的灯，别再拿充电前的数算了。",
      daily_total: "今天车来了好几趟，把每趟送来的份数加起来。",
    },
    outcomes: {
      crate_divide: "满箱靠墙放，散件留在值班台。",
      power_check: "倍率和偏差都记上了，灯旁的表针稳了下来。",
      charge_update: "充过电的那盏灯，账上也补了这一笔。",
      daily_total: "今天总共送来多少，最多和最少的两车差多少，账本上都记好了。",
    },
    scenes: [
      {
        anchor: "crate_divide", title: "褪色的粉笔字", requires: [],
        lines: [
          ["箱场帮手", "这条粉笔线以上的箱子，今夜都得走。"],
          ["小灯", "你站着的那只呢？"],
          ["箱场帮手", "那是我的凳子。别算，千万别算。"],
        ],
      },
      {
        anchor: "daily_total", title: "最后一样行李", requires: ["章末"],
        lines: [
          ["箱场帮手", "还有谁能捎件东西？"],
          ["小灯", "我试试。"],
          ["箱场帮手", "替我捎句话吧。告诉山口那位，他那双干袜子在箱底。"],
        ],
      },
    ],
  },
];
