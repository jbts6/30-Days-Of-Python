import type { ChapterStory } from '../../shared/world.js';

export const stories66: ChapterStory[] = [
  {
    id: "numpy_numeric_tools", number: 66,
    title: "把灯再抬高一格", place: "灯架测量庭",
    open: "岸灯刚升高一格，一阵海风就把架子吹歪了。小灯一把抱住架脚，两只轮子刹得死死的，还是在泥里拖出了两道沟。",
    description: "量量各处的受力，看看架脚该往哪边挪。",
    after: "两根撑杆都钉牢了。小灯试着松开手，胳膊还在半空张了好一会儿。灯稳稳地亮着。桥对面的雾里，传来一声铜铃响。",
    doneTitle: "雾中一声铃",
    doneDescription: "去桥对面的采样棚问问气象员。刚才铃响的时候，他那边看得清吗？",
    motives: {
      numpy_sequences_complex: "标出各个测点的刻度，用一个复数记下两个方向上的读数。",
      numpy_linear_algebra: "把灯架受到的几股力合起来算，看看撑杆该朝哪儿支。",
      numpy_axis_statistics: "分方向算一算，哪一排架脚最吃力？",
    },
    outcomes: {
      numpy_sequences_complex: "你在图上标出了测点，也记下了风偏向哪边。",
      numpy_linear_algebra: "巡查员比着图纸，把撑杆往旁边挪了挪。",
      numpy_axis_statistics: "四只架脚都垫稳了，巡查员朝小灯点点头。",
    },
    scenes: [
      {
        anchor: "numpy_sequences_complex", title: "抱紧了", requires: [],
        lines: [
          ["巡查员", "抱紧了！别撒手，我这就来。"],
          ["小灯", "我没撒手！您先往我轮子后头塞块石头，我快滑到水里去了。"],
        ],
      },
      {
        anchor: "numpy_linear_algebra", title: "泥里的两道沟", requires: ["numpy_sequences_complex"],
        lines: [
          ["巡查员", "正愁看不出风往哪儿吹呢。你看，地上这两道印子，一直斜到河边。"],
          ["小灯", "您先把我往回拉一点，行吗？"],
          ["巡查员", "来，把手给我。脚下那块石头先别踢开。"],
        ],
      },
      {
        anchor: "numpy_axis_statistics", title: "松手以后", requires: ["章末"],
        lines: [
          ["巡查员", "刚才谁在摇铃？是咱们这头吗？"],
          ["小灯", "只响了一声。我听着像是从桥那边来的。"],
          ["小灯", "您听，又没声儿了。"],
        ],
      },
    ],
  },
  {
    id: "numpy_samples_missing", number: 67,
    title: "一格空白", place: "雾中采样棚",
    open: "铃响的时候，气象员就在桥对面的棚子里。笔尖上挂着一滴墨，他不敢下笔。雾最浓的那一刻，桥上连栏杆都看不清。",
    description: "看不清的那一格先空着。要是填了零，别人会以为桥上没人。",
    after: "等雾薄了些，气象员在空格后面补了两笔：“灯下一人，手里牵着根细绳。走得慢，走七步，歇一歇。”",
    doneTitle: "桥上有个人",
    doneDescription: "带图去观测站。阿岚在那儿等今夜的消息。",
    motives: {
      numpy_missing_values: "标出漏测的位置。算平均数时，别拿零来补空白。",
      numpy_uniform_random: "在指定范围内均匀抽样，数数各段各有多少个样本。",
      numpy_normal_samples: "按给出的均值和波动大小抽样，跟实测数据分开存。",
    },
    outcomes: {
      numpy_missing_values: "雾最浓的那格空着。算平均数时，谁也没拿它当零。",
      numpy_uniform_random: "试取的读数落在约好的范围里。",
      numpy_normal_samples: "试算和实测各有一页，没看清的那格还空着。",
    },
    scenes: [
      {
        anchor: "numpy_missing_values", title: "笔尖的墨滴", requires: [],
        lines: [
          ["气象员", "这一格得填过桥的人数。我一个也没瞧见，写零？"],
          ["小灯", "可我听见铃了。要是写零，等会儿阿岚问我，我就得跟她说桥上没人。"],
          ["气象员", "你说得对。我没看清，先空着。"],
        ],
      },
      {
        anchor: "numpy_uniform_random", title: "墨干了", requires: ["numpy_missing_values"],
        lines: [
          ["气象员", "方才还急着要我报数呢，怎么这会儿不催了？"],
          ["小禾", "我怕催得您随便报个数给我。"],
          ["小禾", "有个人说今晚要走到桥头来。他腿刚好，走得慢。"],
        ],
      },
      {
        anchor: "numpy_normal_samples", title: "隔雾数脚步", requires: ["章末"],
        lines: [
          ["气象员", "看见了。有个人，走七步就停一停。你看，又是七步。"],
          ["小灯", "在石屋里，艾尔通就是这么练的。"],
          ["小灯", "从床沿走到门槛，一趟正好七步。"],
        ],
      },
    ],
  },
  {
    id: "scientific_plot_workshop", number: 68,
    title: "等在廊下的人", place: "东岸观测站",
    open: "阿岚把几天的观测图铺在廊下，叫小禾过来看看。叫到第三声，小禾才从桥边转过身。外套搭到肩上，她才发觉自己把两只袖口都攥湿了。",
    description: "把雾浓和风起的时辰画出来，找找今夜能看清桥面的那一段。",
    after: "风转了向，桥心先露出来，接着是两边的栏杆。艾尔通站在那头，抬起手朝这边挥了挥。他身边还有个和他一般高的人影。",
    doneTitle: "桥上的两道影子",
    doneDescription: "去查查那一刻的灯号，看看桥上的光是从哪边照过来的。",
    motives: {
      matplotlib_histogram: "把读数分成几段画出来，看看落在哪一段的最多。",
      matplotlib_relation_line: "在一张图上画出两组读数，按时间看看它们各自的变化。",
      seaborn_normal_distribution: "画出这批样本的分布，看看离中间很远的点有多少。",
    },
    outcomes: {
      matplotlib_histogram: "图上最高的那一段，落进去的读数最多。",
      matplotlib_relation_line: "风转向时，图上那条线也跟着拐了弯。",
      seaborn_normal_distribution: "阿岚对着图看了一会儿，叫小禾到廊边来。",
    },
    scenes: [
      {
        anchor: "matplotlib_histogram", title: "她的两只袖口", requires: [],
        lines: [
          ["阿岚", "小灯，刚才小禾还在这儿，说要去桥头接人。怎么一转眼又跑回屋了？"],
          ["小灯", "她换鞋去了。刚才换了双好跑的，走到门口，又说那双踩在桥板上太响。"],
        ],
      },
      {
        anchor: "matplotlib_relation_line", title: "风转了", requires: ["matplotlib_histogram"],
        lines: [
          ["阿岚", "再等一小会儿，风一转，咱们从这儿就能看见他。你想好跟他说什么了？"],
          ["小禾", "我想说，你要是不想上船，就留下吧。"],
          ["小禾", "可他知道我一个人值夜班。我一开口，他准以为我忙不过来，要他留下帮忙。"],
          ["阿岚", "那就先别提值班。问问他自己想去哪儿。"],
        ],
      },
      {
        anchor: "seaborn_normal_distribution", title: "隔着一条河", requires: ["章末"],
        lines: [
          ["阿岚", "他在招手！旁边那个是谁呀？"],
          ["小灯", "看不清。那个人也举手了。"],
          ["小灯", "咦，艾尔通挠了一下鼻子，他也跟着挠了一下。"],
        ],
      },
    ],
  },
  {
    id: "pandas_table_basics", number: 69,
    title: "给每盏灯一个名字", place: "东岸观测站",
    open: "纸袋底下开了道口子。档案员刚把记录搁上桌，几张灯号签就滑到了地上。他连忙叫住你：“脚别动，先让我看看掉在哪儿了。”",
    description: "把灯号和读数配回去，查一查桥上当时亮了几盏灯。",
    after: "同一刻，桥头和屋里各亮着一盏灯。两道影子，一前一后。桥上只有艾尔通一个人。他俯下身，把那块白牌翻了过来。",
    doneTitle: "白牌的背面",
    doneDescription: "灯号簿上有一笔改过。看看那一行，第二盏灯是谁点的？",
    motives: {
      pandas_series_sources: "把几处送来的读数读成一列，每一项都标上名字。",
      pandas_dataframe_sources: "试着按行建表，再按列建一遍，看看灯号和时刻有没有错位。",
      pandas_csv_exploration: "读入整份 CSV，翻翻开头和结尾几行，再查查哪些格子还空着。",
    },
    outcomes: {
      pandas_series_sources: "从袋里倒出来的读数，每一笔都有了名字。",
      pandas_dataframe_sources: "行和列对上了。两盏灯亮在了同一刻。",
      pandas_csv_exploration: "整本记录翻过了，漏记的那几格也标出来了。",
    },
    scenes: [
      {
        anchor: "pandas_series_sources", title: "别动脚", requires: [],
        lines: [
          ["档案员", "左边那张写着八，右边是六。还有一张，你们看见没有？"],
          ["小灯", "压在我轮子底下了。您把旁边两张捡起来，我往后退一点。"],
        ],
      },
      {
        anchor: "pandas_dataframe_sources", title: "一人两影", requires: ["pandas_series_sources"],
        lines: [
          ["档案员", "桥头亮一盏，屋里亮一盏。小灯，你到中间站站。"],
          ["小灯", "呀，我后头也有个影子。"],
          ["档案员", "你动一动手。瞧见了吧？刚才跟着艾尔通挥手的就是它。"],
        ],
      },
      {
        anchor: "pandas_csv_exploration", title: "桥下的人", requires: ["章末"],
        lines: [
          ["档案员", "他翻过来那块牌子，背后好像有字。隔着河，看不清啊。"],
          ["小禾", "那我过去看。"],
          ["小禾", "我也想看看，他每天晚上走这么远，坐在门口等的到底是谁。"],
        ],
      },
    ],
  },
  {
    id: "pandas_transform_report", number: 70,
    title: "改过的一行字", place: "东岸观测站",
    open: "灯号簿上有一团没干透的墨。巡查员把纸贴在窗玻璃上，从背后透进来的光里，你看见一个“熄”字，上面又写了个“亮”。",
    description: "把两张表按灯号对齐。改过的地方，留下原来那一笔。",
    after: "第二盏灯是艾尔通点的。他把桥下那块白牌带了回来。背面是用铅笔写的一句话：“今夜若有个不在册上的人，也等一等。”",
    doneTitle: "第十二块名牌",
    doneDescription: "东岸传来一声汽笛。接应船靠岸了，先下船的人正在打听服务亭在哪儿。",
    motives: {
      pandas_aligned_columns: "两张表的顺序不一样。先按行名对齐，再把新的一列添进去。",
      pandas_outlier_replacement: "找出偏得太远的那笔读数。只改这一笔，别动旁边的数。",
      pandas_title_report: "把复核过的记录列出来，给表格起个一看就认得出的标题。",
    },
    outcomes: {
      pandas_aligned_columns: "第二张表倒着送来，灯号也一一对上了。",
      pandas_outlier_replacement: "你只改了那一笔，旁边的记录还在原处。",
      pandas_title_report: "巡查员核完最后一行，把白牌递给了小禾。",
    },
    scenes: [
      {
        anchor: "pandas_aligned_columns", title: "没刮干净的旧墨", requires: [],
        lines: [
          ["巡查员", "他写错字，一向拿尺子压着划一道。这一团墨是怎么回事？"],
          ["小灯", "会不会刚写完“熄”，一抬头，那盏灯又亮了？"],
          ["巡查员", "有可能。那咱们再查查，亮的是哪一盏。"],
        ],
      },
      {
        anchor: "pandas_outlier_replacement", title: "灯号对上了", requires: ["pandas_aligned_columns"],
        lines: [
          ["巡查员", "对上了，是朝海的那盏。那会儿谁拿着钥匙？"],
          ["小灯", "我过去的时候，门上挂着一截红毛线，钥匙就插在锁眼里。"],
          ["小灯", "有人特意留着门，等后头的人来。"],
        ],
      },
      {
        anchor: "pandas_title_report", title: "空着的那一格", requires: ["章末"],
        lines: [
          ["巡查员", "每回点名单，点到最后都多一张空的。我还当是谁又数错了。"],
          ["档案员", "从前末班船要是坐满了，落下那个人就得在对岸冻一宿。"],
          ["档案员", "后来老船夫每晚都空出个位子。人都说齐了，他还要再朝路口望一眼。"],
        ],
      },
    ],
  },
];
