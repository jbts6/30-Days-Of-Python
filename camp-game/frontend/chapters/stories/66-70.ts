import type { ChapterStory } from '../../shared/world.js';

export const stories66: ChapterStory[] = [
  {
    id: "numpy_numeric_tools", number: 66,
    title: "把灯再抬高一格", place: "灯架测量庭",
    open: "巡查员刚把灯架升高，海风就把它吹得朝一边歪。小灯抱住架脚，两只轮子慢慢在泥地上犁出一道沟。",
    description: "量量各处的受力，看看架脚该往哪边挪。",
    after: "两根撑杆落了地。小灯小心翼翼松开手，又张开双臂等了半天。灯没倒。雾里传来一声铜铃响。",
    doneTitle: "雾中一声铃",
    doneDescription: "采样棚在桥对面。问问气象员，铃响的时候他看见了什么。",
    motives: {
      numpy_sequences_complex: "给测点排好刻度，用复数记下两个方向。",
      numpy_linear_algebra: "把几股力放到一起算，找出让灯架站稳的方向。",
      numpy_axis_statistics: "沿不同方向分别统计，看看哪排架脚吃力最多。",
    },
    outcomes: {
      numpy_sequences_complex: "两根指针都读过了。风偏向哪边，图纸上也看得出来。",
      numpy_linear_algebra: "撑杆找好了角度，小灯悄悄松开一只手。",
      numpy_axis_statistics: "四只架脚站稳了。小灯赶紧倒出脚边那道沟。",
    },
    scenes: [
      {
        anchor: "numpy_sequences_complex", title: "抱紧了", requires: [],
        lines: [
          ["巡查员", "先别松手！"],
          ["小灯", "我没松。是地在走。"],
        ],
      },
      {
        anchor: "numpy_linear_algebra", title: "泥里的两道沟", requires: ["numpy_sequences_complex"],
        lines: [
          ["巡查员", "你这两道车辙，倒把风往哪儿吹画得清清楚楚。"],
          ["小灯", "那就请您沿着这两条线，往回拉我一下。"],
        ],
      },
      {
        anchor: "numpy_axis_statistics", title: "松手以后", requires: ["章末"],
        lines: [
          ["巡查员", "谁在摇铃？"],
          ["小灯", "只响了一声。等一等，刚才那声挺远的。"],
        ],
      },
    ],
  },
  {
    id: "numpy_samples_missing", number: 67,
    title: "一格空白", place: "雾中采样棚",
    open: "气象员蘸饱了墨，笔尖悬在纸上。桥那头刚响过铃，偏偏那一刻雾最浓，他没瞧见人。",
    description: "看不见的那一刻留空，别把它当成零。",
    after: "雾散了一点，空格后面添上两笔：灯下一人，手里有根细绳。走得慢，每七步就歇一歇。",
    doneTitle: "桥上有个人",
    doneDescription: "带图去观测站。阿岚在那儿等今夜的消息。",
    motives: {
      numpy_missing_values: "把漏测的位置标出来。算平均数时，别让空白变成一个零。",
      numpy_uniform_random: "在给定范围里取一批均匀样本，看看各段落了多少。",
      numpy_normal_samples: "照给出的均值和波动抽样，和实测的那页分开放。",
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
          ["气象员", "我没看见。这里该写几个人？"],
          ["小灯", "您要写零，我就得告诉别人，桥上一个人都没有。"],
        ],
      },
      {
        anchor: "numpy_uniform_random", title: "墨干了", requires: ["numpy_missing_values"],
        lines: [
          ["气象员", "你怎么也不催我填了？"],
          ["小禾", "我宁愿等您看清。那个走路慢的人，可能是来找我的。"],
        ],
      },
      {
        anchor: "numpy_normal_samples", title: "隔雾数脚步", requires: ["章末"],
        lines: [
          ["气象员", "走七步，停一下。再走七步。"],
          ["小灯", "我认得。他在石屋里量过，从床到门槛就是七步。"],
        ],
      },
    ],
  },
  {
    id: "scientific_plot_workshop", number: 68,
    title: "等在廊下的人", place: "东岸观测站",
    open: "阿岚把几天的雾情摊在长廊里。小禾一个劲儿往桥上看，直到阿岚递来一件外套，她才发觉自己两只袖口都攥湿了。",
    description: "把雾浓和风起的时辰画出来，找找今夜能看清桥面的那一段。",
    after: "风一转，雾从桥心往两岸分开。艾尔通在那头招了招手。他身旁还有一道影子，和他一般高。",
    doneTitle: "桥上的两道影子",
    doneDescription: "去观测站找同一时刻的灯号。看看光从哪边照过来。",
    motives: {
      matplotlib_histogram: "把读数分段画出来，看看哪一段挤得最满。",
      matplotlib_relation_line: "让两组读数落在同一张图上，顺时间看它们怎样变化。",
      seaborn_normal_distribution: "画出样本的分布，看看离中间很远的点多不多。",
    },
    outcomes: {
      matplotlib_histogram: "雾最浓的时段，在图上挤成了一座小山。",
      matplotlib_relation_line: "风转向时，图上那条线也跟着拐了弯。",
      seaborn_normal_distribution: "阿岚看了眼图，招呼小禾到廊边来。",
    },
    scenes: [
      {
        anchor: "matplotlib_histogram", title: "她的两只袖口", requires: [],
        lines: [
          ["阿岚", "要不要我替你去桥头瞧瞧？"],
          ["小灯", "她想去。她已经把鞋换了两回了。"],
        ],
      },
      {
        anchor: "matplotlib_relation_line", title: "风转了", requires: ["matplotlib_histogram"],
        lines: [
          ["阿岚", "照这张图，再等一小会儿，桥中间就能看清。"],
          ["小禾", "我想跟他说，不想上船就留下。可我怕他以为岛上缺人，非留不可。"],
        ],
      },
      {
        anchor: "seaborn_normal_distribution", title: "隔着一条河", requires: ["章末"],
        lines: [
          ["阿岚", "他旁边还有谁？"],
          ["小灯", "那人也在招手。等一下……他俩连挠鼻子都一起挠。"],
        ],
      },
    ],
  },
  {
    id: "pandas_table_basics", number: 69,
    title: "给每盏灯一个名字", place: "东岸观测站",
    open: "几张读数从纸袋里滑出来。灯号掉在桌下，时辰留在桌上。档案员戴好眼镜，叫你先别挪脚。",
    description: "把灯号和读数配回去，查一查桥上当时亮了几盏灯。",
    after: "两盏灯，一盏在身前，一盏在身后。桥上从头到尾只有艾尔通一个人。他把那块白牌翻了过来。",
    doneTitle: "白牌的背面",
    doneDescription: "有一笔灯号改过。核实以后，就知道是谁开了第二盏灯。",
    motives: {
      pandas_series_sources: "从几种来处读进同一列数据，给每项配上名字。",
      pandas_dataframe_sources: "按行、按列分别建表，核对灯号和时辰有没有错位。",
      pandas_csv_exploration: "读进整份 CSV，看看头尾几行，查清哪些格子还空着。",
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
          ["档案员", "左边那张是八，右边是六。还有一张呢？"],
          ["小灯", "我轮子底下。您先记住这个位置，我倒一点。"],
        ],
      },
      {
        anchor: "pandas_dataframe_sources", title: "一人两影", requires: ["pandas_series_sources"],
        lines: [
          ["档案员", "桥头一盏，屋里一盏。你站到中间试试。"],
          ["小灯", "我知道了。得多借两只手，才能和地上的自己握手。"],
        ],
      },
      {
        anchor: "pandas_csv_exploration", title: "桥下的人", requires: ["章末"],
        lines: [
          ["档案员", "白牌背后有字。离得太远，看不清。"],
          ["小禾", "我知道谁能看清。今晚我也去桥下值一回班。"],
        ],
      },
    ],
  },
  {
    id: "pandas_transform_report", number: 70,
    title: "改过的一行字", place: "东岸观测站",
    open: "灯号簿上有个墨疙瘩。巡查员把纸平贴在窗上，旧字从背后透了出来。有人把“熄”改成了“亮”。",
    description: "把两张表按灯号对齐。改过的地方，留下原来那一笔。",
    after: "第二盏是艾尔通点的。他从桥下捎回那块白牌。背面写着：“今夜若有个不在册上的人，也等一等。”",
    doneTitle: "第十二块名牌",
    doneDescription: "东岸传来汽笛声。接应船到了，来客们正往服务亭走。",
    motives: {
      pandas_aligned_columns: "两张表的顺序不同，照各自的行名对齐再添列。",
      pandas_outlier_replacement: "找出偏得离谱的读数，改它的时候别碰旁边的数。",
      pandas_title_report: "把复核过的记录列给大家看，标题要叫人认得出是哪一份。",
    },
    outcomes: {
      pandas_aligned_columns: "站号认准了，倒着送来的那列也能对上。",
      pandas_outlier_replacement: "改的是那笔离群的数，旁边的字迹还在。",
      pandas_title_report: "复核的人签了字，把白牌递给了小禾。",
    },
    scenes: [
      {
        anchor: "pandas_aligned_columns", title: "没刮干净的旧墨", requires: [],
        lines: [
          ["巡查员", "平时他连个错字都划一条细线。今天怎么下手这么重？"],
          ["小灯", "他写完“熄”，笔还没抬，灯就亮了吧。"],
        ],
      },
      {
        anchor: "pandas_outlier_replacement", title: "灯号对上了", requires: ["pandas_aligned_columns"],
        lines: [
          ["巡查员", "是朝海那盏。谁进去过？"],
          ["小灯", "门上挂着根红线。拿钥匙的人把它留给了下一个来的人。"],
        ],
      },
      {
        anchor: "pandas_title_report", title: "空着的那一格", requires: ["章末"],
        lines: [
          ["巡查员", "名单上怎么总多这一张？"],
          ["档案员", "从前有人坐不上末班船，就得在对岸冻一宿。后来老船夫说，多留个座吧，没准儿还有人来。"],
        ],
      },
    ],
  },
];
