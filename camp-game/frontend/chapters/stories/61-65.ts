import type { ChapterStory } from '../../shared/world.js';

export const stories61: ChapterStory[] = [
  {
    id: "objects_state_models", number: 61,
    title: "各人的账各人记", place: "营地工坊",
    open: "阿岚摊开两本账，一本管上船的行李，一本管留岛的家当。艾尔通把名字填在两本上，哪一本也不肯划掉。",
    description: "把各人的领用和归还分开记，免得动一笔，两本都跟着变。",
    after: "艾尔通把借的毯子还了，借走一盏手提灯。阿岚问他准备上哪儿，他说想试试从东岸走到桥头要多久。",
    doneTitle: "他想自己走一趟",
    doneDescription: "去旧站看看船期。先别替他划去名字。",
    motives: {
      instance_defaults_isolation: "一人一本账。新来的人翻开第一页，不该看见别人的东西。",
      inheritance_dispatch: "同一声招呼，换个当班人试试他怎么答。",
      statistics_class_report: "把几天的读数收进一本，按需要取出统计结果。",
      person_account_ledger: "分开记每个人的收入和开支，看看各自还剩多少。",
    },
    outcomes: {
      instance_defaults_isolation: "两本新账各记各的，谁也没多欠一笔。",
      inheritance_dispatch: "同样的问话，值班的两位各有各的答法。",
      statistics_class_report: "这几天的数进了同一本，想查哪一项都翻得到。",
      person_account_ledger: "毯子和提灯各有去处，艾尔通在账末签了名。",
    },
    scenes: [
      {
        anchor: "instance_defaults_isolation", title: "两本都签了名", requires: [],
        lines: [
          ["阿岚", "我叫他填想去哪儿。他把笔借走，问能不能填两遍。"],
          ["小灯", "能啊。我想去的地方，一本都写不下。"],
        ],
      },
      {
        anchor: "inheritance_dispatch", title: "划掉一笔", requires: ["instance_defaults_isolation"],
        lines: [
          ["阿岚", "你瞧，这本划掉一床毯子，那本还有。"],
          ["小灯", "先别收。他抱着一盏灯过来了。"],
        ],
      },
      {
        anchor: "person_account_ledger", title: "借灯的人", requires: ["章末"],
        lines: [
          ["阿岚", "腿刚好就走那么远。万一半路走不动了呢？"],
          ["小禾", "那就在桥头添把凳子。我陪他坐会儿。"],
        ],
      },
    ],
  },
  {
    id: "html_scraping_workshop", number: 62,
    title: "墙上那张泊位表", place: "旧站信息亭",
    open: "候船室里，泊位表比人还高。最下面一行让长凳挡住了半截。旅人搬开凳子，抖落一地瓜子壳。",
    description: "把旧表逐行抄成能查的记录。空着的格子也有位置。",
    after: "接应船停东岸，只留一夜。后面那格写着“可携家眷”。小禾把这四个字念给小灯听了两遍。",
    doneTitle: "只留一夜",
    doneDescription: "把泊位表带到隔壁屋试试，看看换个人能不能查到。",
    motives: {
      html_table_to_json: "从网页表格逐行取出单元格，照原来的行列关系存成 JSON。",
    },
    outcomes: {
      html_table_to_json: "墙上的表抄完了。挪走长凳才看见的那一行也在。",
    },
    scenes: [
      {
        anchor: "html_table_to_json", title: "凳子挪开了", requires: [],
        lines: [
          ["旅人", "底下还有一行，谁来念念？"],
          ["小灯", "我来。平时这么低的地方都归我。"],
        ],
      },
      {
        anchor: "html_table_to_json", title: "家眷算谁", requires: ["章末"],
        lines: [
          ["旅人", "你们俩算一家人吗？"],
          ["小禾", "你问小灯。它逢人就说，屋里那条干毛巾有一半归它。"],
        ],
      },
    ],
  },
  {
    id: "isolated_python_environment", number: 63,
    title: "借间空屋", place: "隔壁作坊",
    open: "隔壁刚搬空，墙上留着一圈浅印子。师傅把门一关，隔墙喊道：“这回，不许从我桌上拿东西！”",
    description: "照清单在空屋里装好查表工具，试着单独用一次。",
    after: "隔壁报出了准确的船期。师傅拉开门，脚边多出一张小纸条：“借把扫帚。清单上没写。”",
    doneTitle: "空屋开张",
    doneDescription: "气象员送来一长卷读数。去帮他腾张够大的桌子。",
    motives: {
      venv_dependency_lifecycle: "建好独立环境，照清单装依赖，再试试卸下和装回时各有什么变化。",
    },
    outcomes: {
      venv_dependency_lifecycle: "隔壁报出了船期。师傅终于肯把门打开了。",
    },
    scenes: [
      {
        anchor: "venv_dependency_lifecycle", title: "隔墙有耳", requires: [],
        lines: [
          ["师傅", "少什么就记什么，别伸手。"],
          ["小灯", "那能借支笔记一下吗？"],
        ],
      },
      {
        anchor: "venv_dependency_lifecycle", title: "第一件要借的东西", requires: ["章末"],
        lines: [
          ["师傅", "工具一件没少。扫帚不算。"],
          ["小灯", "听见了。我扫完就还。还有，您那头比这头响得多。"],
        ],
      },
    ],
  },
  {
    id: "numpy_array_basics", number: 64,
    title: "一卷比桌子长的纸", place: "气象网格棚",
    open: "气象员抱着纸卷往后退，退到门外还没退到头。每隔一刻钟，沿岸各站就往纸上添一行风和雾的消息。",
    description: "把读数排成网格，找出哪几处最先起雾。",
    after: "小灯在图上按下三枚图钉。起雾的几个地方，恰好全在艾尔通今夜要走的路上。",
    doneTitle: "三枚蓝图钉",
    doneDescription: "去栽培庭借一排浅盘。气象员要给你看雾是怎么走的。",
    motives: {
      numpy_array_types: "把纸上的读数装进数组，先核对形状和数据类型。",
      numpy_vector_operations: "整排读数要做同一种换算，试着一次算完。",
      numpy_index_grids: "按行和列取出那几个站的数，再看看它们附近。",
    },
    outcomes: {
      numpy_array_types: "长纸卷收起来了，读数排成了方方正正的几行。",
      numpy_vector_operations: "一整排测点换好了单位。",
      numpy_index_grids: "三枚图钉钉在了最先起雾的地方。",
    },
    scenes: [
      {
        anchor: "numpy_array_types", title: "纸卷的尽头", requires: [],
        lines: [
          ["气象员", "别把门关上，我这儿还有半里地呢。"],
          ["小灯", "要不您把那头递回来？咱们一行压一行。"],
        ],
      },
      {
        anchor: "numpy_vector_operations", title: "一刻钟一行", requires: ["numpy_array_types"],
        lines: [
          ["气象员", "这样看，这一溜蓝点是同一时候起的雾。"],
          ["小灯", "往下一格看。下一刻钟，它就过桥了。"],
        ],
      },
      {
        anchor: "numpy_index_grids", title: "图钉扎在哪儿", requires: ["章末"],
        lines: [
          ["小灯", "三枚够吗？"],
          ["气象员", "够。你替我跑一趟，问小禾借点东西。顺便告诉她，今夜桥上会起雾。"],
        ],
      },
    ],
  },
  {
    id: "numpy_shape_patterns", number: 65,
    title: "窗台上的小岛", place: "栽培试验庭",
    open: "小禾把育苗盘里的土倒干净，一格一格放进深浅不同的石子。最西边缺一排，她把自己的饭盒也摆了上去。",
    description: "换几种排法，把观测图上的明暗搬到浅盘里。",
    after: "窗外一阵潮风，白雾顺着低处涌进院子。小岛上那条用黑石子摆成的路，转眼在真岛上看不见了。",
    doneTitle: "饭盒里的西渡口",
    doneDescription: "桥头的灯得再抬高些。去量一量灯架。",
    motives: {
      numpy_reshape_copy: "把长排改成方盘，动一格看看原来那排会不会跟着变。",
      numpy_stack_repeat: "把几只浅盘拼起来，缺的那排照原样补齐。",
      numpy_checkerboard: "深浅两色交错着摆，先看清第一格从哪种颜色起。",
    },
    outcomes: {
      numpy_reshape_copy: "长盘换成了方盘，哪几格连着原来的读数也查清了。",
      numpy_stack_repeat: "拼上最后一排，西渡口有了落脚的地方。",
      numpy_checkerboard: "深浅相间的格子一直排到了窗沿。",
    },
    scenes: [
      {
        anchor: "numpy_reshape_copy", title: "借了饭盒", requires: [],
        lines: [
          ["小禾", "别碰那两颗白的。"],
          ["小灯", "也是石子？"],
          ["小禾", "是我午饭剩的两颗饭粒。"],
        ],
      },
      {
        anchor: "numpy_stack_repeat", title: "对着窗外摆", requires: ["numpy_reshape_copy"],
        lines: [
          ["小禾", "这里是桥，那是你住的小屋。"],
          ["小灯", "我的屋子这么小？"],
          ["小禾", "你把脑袋往后仰一点，就能看见整座岛了。"],
        ],
      },
      {
        anchor: "numpy_checkerboard", title: "雾过了桥", requires: ["章末"],
        lines: [
          ["小禾", "天哪，跟您说的一模一样。"],
          ["气象员", "把图收好。去告诉桥下的人，灯再往高处挪一格。"],
        ],
      },
    ],
  },
];
