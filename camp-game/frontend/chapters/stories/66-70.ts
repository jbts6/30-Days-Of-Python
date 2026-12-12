import type { ChapterStory } from '../../shared/world.js';

export const stories66: ChapterStory[] = [
  {
    id: "numpy_numeric_tools", number: 66,
    title: "灯架的受力记录", place: "灯架测量庭",
    open: "小灯离开栽培试验庭，沿岸走到灯架测量庭。岸灯一亮船就知道往哪靠。昨夜下雨，灯架脚往外滑了一截。 我把每个测点的受力对回灯架的位置。先找出偏的是哪只脚。",
    description: "生成数值序列并验证复数分量和间距。",
    after: "向外滑的是靠海那只。固定之后，巡查员又照原位测了一遍。 我去告诉阿岚，夜里可以用这盏灯引船。 灯架已经固定，小灯沿溪走到外侧采样棚，把雾里看不清的风标记下来。",
    doneTitle: "架脚留下两支箭头",
    doneDescription: "我去告诉阿岚，夜里可以用这盏灯引船。",
    motives: {
      numpy_sequences_complex: "生成数值序列并验证复数分量和间距。",
      numpy_linear_algebra: "使用矩阵运算核对受力记录的组合结果。",
      numpy_axis_statistics: "分别按指定轴计算统计量并检查形状与分组。",
    },
    scenes: [
      {
        anchor: "numpy_sequences_complex", title: "灯架上多压了一块石头", requires: [],
        lines: [
          ["巡查员", "岸灯一亮船就知道往哪靠。昨夜下雨，灯架脚往外滑了一截。"],
          ["小灯", "我把每个测点的受力对回灯架的位置。先找出偏的是哪只脚。"],
        ],
      },
      {
        anchor: "numpy_linear_algebra", title: "测点之间的刻度对上了", requires: ["numpy_sequences_complex"],
        lines: [
          ["巡查员", "间距和成对的分量有了。下一张纸该试试两行读数如何合在一起。"],
          ["小灯", "我把行、列的方向钉在架脚。换一种汇总时，也能知道在算谁。"],
        ],
      },
      {
        anchor: "numpy_axis_statistics", title: "架脚留下两支箭头", requires: ["章末"],
        lines: [
          ["巡查员", "向外滑的是靠海那只。固定之后，巡查员又照原位测了一遍。"],
          ["小灯", "我去告诉阿岚，夜里可以用这盏灯引船。"],
        ],
      },
    ],
  },
  {
    id: "numpy_samples_missing", number: 67,
    title: "空白读数也要留下", place: "雾中采样棚",
    open: "小灯从灯架测量庭来到溪边采样棚，雾已经漫到外侧风标。雾一上来，最外侧的风标就看不见了。刚才有人把空格当成了没风。 看不见的那格照样保留。我给它一个记号，另外说明去哪里补测。",
    description: "用适当的缺失值表示漏测，检查忽略缺测的统计。",
    after: "缺的那格已经标出来，其他几个站的风速也还在各自那一行。 雾没散之前，我只把确认过的数报给船。外侧那条先留空。 小灯把还能确认的读数带回东岸观测站，给接船的人画一张路况图。",
    doneTitle: "空格有了自己的记号",
    doneDescription: "雾没散之前，我只把确认过的数报给船。外侧那条先留空。",
    motives: {
      numpy_missing_values: "用适当的缺失值表示漏测，检查忽略缺测的统计。",
      numpy_uniform_random: "用指定分布和范围生成均匀样本，核对实际结果。",
      numpy_normal_samples: "生成正态样本并检查大小、中心与波动。",
    },
    scenes: [
      {
        anchor: "numpy_missing_values", title: "雾里有一支笔没落下去", requires: [],
        lines: [
          ["气象员", "雾一上来，最外侧的风标就看不见了。刚才有人把空格当成了没风。"],
          ["小灯", "看不见的那格照样保留。我给它一个记号，另外说明去哪里补测。"],
        ],
      },
      {
        anchor: "numpy_uniform_random", title: "一格空出来了", requires: ["numpy_missing_values"],
        lines: [
          ["气象员", "缺测没有被算成零。旁边的新纸是两种取样，能帮我们看清读数会怎样散开。"],
          ["小禾", "我把采样办法写在背面。过几天再遇到大雾，能照着重做。"],
        ],
      },
      {
        anchor: "numpy_normal_samples", title: "空格有了自己的记号", requires: ["章末"],
        lines: [
          ["气象员", "缺的那格已经标出来，其他几个站的风速也还在各自那一行。"],
          ["小灯", "雾没散之前，我只把确认过的数报给船。外侧那条先留空。"],
        ],
      },
    ],
  },
  {
    id: "scientific_plot_workshop", number: 68,
    title: "把差异看给人看", place: "东岸观测站",
    open: "小灯从雾中采样棚来到东岸观测站，在展示台摊开岸坡图。我想请接船的人看两处岸坡。只念读数给他们听，转头就记混了。 画在同一张图上吧。让人一眼找到哪一块要绕，哪一块能推车。",
    description: "用实际样本生成直方图并核对分组。",
    after: "来接缆的人都看过了。下船那头顺路，靠山那头还软，车走外侧。 我把图留在廊下。晚班到了，还能自己找要走的那条线。 小灯留在观测站，走到索引柜，把岸站新送来的读数按灯号收好。",
    doneTitle: "廊下有人指着一处看",
    doneDescription: "我把图留在廊下。晚班到了，还能自己找要走的那条线。",
    motives: {
      matplotlib_histogram: "用实际样本生成直方图并核对分组。",
      matplotlib_relation_line: "从真实配对数据生成关系线，检查横纵坐标。",
      seaborn_normal_distribution: "用 Seaborn 绘制正态样本分布并检查输入与成图。",
    },
    scenes: [
      {
        anchor: "matplotlib_histogram", title: "把同行人请到廊子里", requires: [],
        lines: [
          ["阿岚", "我想请接船的人看两处岸坡。只念读数给他们听，转头就记混了。"],
          ["小灯", "画在同一张图上吧。让人一眼找到哪一块要绕，哪一块能推车。"],
        ],
      },
      {
        anchor: "matplotlib_relation_line", title: "泥点落进各自的格子", requires: ["matplotlib_histogram"],
        lines: [
          ["阿岚", "这一张能看出读数集中在哪里了。另一张得让人沿两种读数的关系往前看。"],
          ["小禾", "最后留一幅做对照。看出哪儿不同的人，回桌上找原样本。"],
        ],
      },
      {
        anchor: "seaborn_normal_distribution", title: "廊下有人指着一处看", requires: ["章末"],
        lines: [
          ["阿岚", "来接缆的人都看过了。下船那头顺路，靠山那头还软，车走外侧。"],
          ["小灯", "我把图留在廊下。晚班到了，还能自己找要走的那条线。"],
        ],
      },
    ],
  },
  {
    id: "pandas_table_basics", number: 69,
    title: "每行都找得到名字", place: "东岸观测站",
    open: "小灯走到同一座观测站的索引柜。我收到一袋岸站的读数。灯号写在袋面，纸上只有一排排的数字。 我把每行都跟灯号绑在一起。明天补进来一张，也能看出是哪盏灯。",
    description: "从多种来源建立有索引的 Pandas Series 并核对查值。",
    after: "东岸那盏的读数已经单独找得到了。岸站刚送来的也对上了。 我给船上的人抄一份。下次他们报出灯号，我们这边能马上翻到同一行。 读数找齐了。小灯走到观测站的报告桌，核对接船前最后一次改动。",
    doneTitle: "读数从袋里进了册",
    doneDescription: "我给船上的人抄一份。下次他们报出灯号，我们这边能马上翻到同一行。",
    motives: {
      pandas_series_sources: "从多种来源建立有索引的 Pandas Series 并核对查值。",
      pandas_dataframe_sources: "以实际数据创建 DataFrame，检查列、索引和数值。",
      pandas_csv_exploration: "读取真实 CSV，探索前后行、数据结构与缺失情况。",
    },
    scenes: [
      {
        anchor: "pandas_series_sources", title: "灯号与读数分开了", requires: [],
        lines: [
          ["档案员", "我收到一袋岸站的读数。灯号写在袋面，纸上只有一排排的数字。"],
          ["小灯", "我把每行都跟灯号绑在一起。明天补进来一张，也能看出是哪盏灯。"],
        ],
      },
      {
        anchor: "pandas_dataframe_sources", title: "一行有了叫得出来的名字", requires: ["pandas_series_sources"],
        lines: [
          ["档案员", "单列的读数已经能按名字找了。有两人用的整张表，还得把列也说清。"],
          ["小灯", "我从真实的旧文件起一张表。先翻前几页，再看缺了哪些格。"],
        ],
      },
      {
        anchor: "pandas_csv_exploration", title: "读数从袋里进了册", requires: ["章末"],
        lines: [
          ["档案员", "东岸那盏的读数已经单独找得到了。岸站刚送来的也对上了。"],
          ["小禾", "我给船上的人抄一份。下次他们报出灯号，我们这边能马上翻到同一行。"],
        ],
      },
    ],
  },
  {
    id: "pandas_transform_report", number: 70,
    title: "改过的格子留证据", place: "东岸观测站",
    open: "小灯仍在东岸观测站，把进港报告移到修订桌上。我把进港报告里的风速改了。问起原来记了多少，我找不到那一格了。 新旧两份先对行。把改过哪格、为什么改都记下来。",
    description: "按索引对齐列并计算新列，检查错位和缺失。",
    after: "复核过了。那一格是气象员补测的，原数和补测时间都能看见。 我签完就发到岸站。今晚船靠岸，值班人拿这份报。 报告送出后，小灯从观测站往码头走，接应船靠稳后就去来访服务亭帮忙。",
    doneTitle: "复核的人看见了改过的格",
    doneDescription: "我签完就发到岸站。今晚船靠岸，值班人拿这份报。",
    motives: {
      pandas_aligned_columns: "按索引对齐列并计算新列，检查错位和缺失。",
      pandas_outlier_replacement: "替换实际异常读数并核对修改已写回目标数据。",
      pandas_title_report: "按标题条件生成可复查的报告，保留筛选依据。",
    },
    scenes: [
      {
        anchor: "pandas_aligned_columns", title: "修过以后还有旧墨", requires: [],
        lines: [
          ["巡查员", "我把进港报告里的风速改了。问起原来记了多少，我找不到那一格了。"],
          ["小灯", "新旧两份先对行。把改过哪格、为什么改都记下来。"],
        ],
      },
      {
        anchor: "pandas_outlier_replacement", title: "两张表的行号没对齐", requires: ["pandas_aligned_columns"],
        lines: [
          ["巡查员", "单位那份接上了。这里有两格错位，原值得跟它自己的索引走。"],
          ["小灯", "我回到实际表格把替换做完。送出去的报告，要能查到哪些标题被挑中。"],
        ],
      },
      {
        anchor: "pandas_title_report", title: "复核的人看见了改过的格", requires: ["章末"],
        lines: [
          ["巡查员", "复核过了。那一格是气象员补测的，原数和补测时间都能看见。"],
          ["档案员", "我签完就发到岸站。今晚船靠岸，值班人拿这份报。"],
        ],
      },
    ],
  },
];
