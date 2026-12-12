import type { ChapterStory } from '../../shared/world.js';

export const stories61: ChapterStory[] = [
  {
    id: "objects_state_models", number: 61,
    title: "各有各的账本", place: "营地工坊",
    open: "工具箱已经借出去了。小灯走到同一间工坊的账桌旁，和阿岚核对领用单。阿岚擦掉自己的一笔，艾尔通的账上竟也少了一笔。",
    description: "验证每个实例各有独立的默认可变状态。",
    after: "艾尔通还回的缆绳已经记到他账上。交还账本后，小灯要从工坊去旧站信息亭，给接应船抄一份泊位表。",
    doneTitle: "账本交给各自的主人",
    doneDescription: "接下来去旧站信息亭，给接应船抄一份泊位表。",
    motives: {
      instance_defaults_isolation: "验证每个实例各有独立的默认可变状态。",
      inheritance_dispatch: "用继承与方法分派验证不同角色的实际行为。",
      statistics_class_report: "让统计对象从实际记录生成可复算的汇总。",
      person_account_ledger: "验证人物与账户的交易流水、余额与记录口径。",
    },
    scenes: [
      {
        anchor: "instance_defaults_isolation", title: "擦掉一行以后", requires: [],
        lines: [
          ["阿岚", "领用单就在这张账桌上。我擦掉自己的一笔，艾尔通的账上也少了一笔。他等会儿还要来清账。"],
          ["小灯", "我给两本各留一份，谁来还东西就只记在他的簿上。"],
        ],
      },
      {
        anchor: "inheritance_dispatch", title: "两本账分开摆", requires: ["instance_defaults_isolation"],
        lines: [
          ["阿岚", "改左边时右边没动了。可巡查员的记账办法和我不一样，也要能按自己的规则写。"],
          ["小灯", "把共用的动作挂在墙上，各人的职责留在自己的本子里。"],
        ],
      },
      {
        anchor: "person_account_ledger", title: "账本交给各自的主人", requires: ["章末"],
        lines: [
          ["阿岚", "艾尔通的账已经点清。他还回的那捆缆绳，也已经记到了他那一页。"],
          ["小禾", "我把账本交还给他们。小灯，接下来去旧站信息亭吧。接应船还缺一份墙上的泊位表。"],
        ],
      },
    ],
  },
  {
    id: "html_scraping_workshop", number: 62,
    title: "墙上旧表的再利用", place: "旧站信息亭",
    open: "离开营地工坊后，小灯来到旧站信息亭，给接应船抄一份墙上的泊位表。早年补上的几格要记下原位置，方便回查。",
    description: "解析真实 HTML 表格并导出 JSON，逐行核对实际单元格。",
    after: "副本已经夹进东岸的路册，原表挂回了墙上。接下来去工坊隔壁的独立环境屋，试试把核对工具搬过去还能不能用。",
    doneTitle: "原表旁多了一张透明纸",
    doneDescription: "下一站是工坊隔壁的独立环境屋，要在那里重新装好核对工具。",
    motives: {
      html_table_to_json: "解析真实 HTML 表格并导出 JSON，逐行核对实际单元格。",
    },
    scenes: [
      {
        anchor: "html_table_to_json", title: "墙下积了一层灰", requires: [],
        lines: [
          ["旅人", "旧站墙上有张泊位表。船上的人想带走一份，我怕抄错早年补上的那几格。"],
          ["小灯", "我按行抄到新表。每个补过的数都记一下它在墙上的位置。"],
        ],
      },
      {
        anchor: "html_table_to_json", title: "原表旁多了一张透明纸", requires: ["章末"],
        lines: [
          ["旅人", "新表带出门能用，圈起来的数在墙上也找得到出处。"],
          ["小禾", "副本进路册，原表挂回墙上。下一站去工坊隔壁的独立环境屋，看看核对工具搬过去还能不能用。"],
        ],
      },
    ],
  },
  {
    id: "isolated_python_environment", number: 63,
    title: "换间屋也能开工", place: "独立环境屋",
    open: "工坊要留给接船的值班人。把核对工具搬到隔壁后，它少了原屋里才有的东西。 我从空桌面装一回。带走哪几样能开工，全部写在借用单上。",
    description: "用独立解释器完成环境和依赖生命周期，验证安装、使用、移除后的真实状态。",
    after: "隔壁也跑通了。现在两边晚上都能做核对。 我把门打开。接船的人用这间，小禾在原来的屋里收材料。",
    doneTitle: "另一间屋也响起了声",
    doneDescription: "我把门打开。接船的人用这间，小禾在原来的屋里收材料。",
    motives: {
      venv_dependency_lifecycle: "用独立解释器完成环境和依赖生命周期，验证安装、使用、移除后的真实状态。",
    },
    scenes: [
      {
        anchor: "venv_dependency_lifecycle", title: "干净桌面上只放一张清单", requires: [],
        lines: [
          ["师傅", "工坊要留给接船的值班人。把核对工具搬到隔壁后，它少了原屋里才有的东西。"],
          ["小灯", "我从空桌面装一回。带走哪几样能开工，全部写在借用单上。"],
        ],
      },
      {
        anchor: "venv_dependency_lifecycle", title: "另一间屋也响起了声", requires: ["章末"],
        lines: [
          ["师傅", "隔壁也跑通了。现在两边晚上都能做核对。"],
          ["小灯", "我把门打开。接船的人用这间，小禾在原来的屋里收材料。"],
        ],
      },
    ],
  },
  {
    id: "numpy_array_basics", number: 64,
    title: "把读数排成阵列", place: "气象网格棚",
    open: "气象员让我拿着这长条纸决定船往哪边绕。东岸和西岸的风向全抄在一根线上。 我把同一段岸的读数放进同一行。这样风从哪头变了，能顺着看。",
    description: "用 NumPy 建立不同类型的数组并核对形状。",
    after: "东岸三处风向都能分清了。中间那点刚变，岸站要再测一次。 我把它圈上。报给船的时候，说清是哪个位置、几点测的。 风向读数交给岸站后，小灯离开网格棚，替接应船去温室外的试验庭整理苗盘。",
    doneTitle: "拐角扎了三枚小针",
    doneDescription: "我把它圈上。报给船的时候，说清是哪个位置、几点测的。",
    motives: {
      numpy_array_types: "用 NumPy 建立不同类型的数组并核对形状。",
      numpy_vector_operations: "对真实阵列执行向量化运算并验证结果。",
      numpy_index_grids: "用索引和网格定位所需区域，检查取值或修改的范围。",
    },
    scenes: [
      {
        anchor: "numpy_array_types", title: "把长笺还给气象员", requires: [],
        lines: [
          ["气象员", "气象员让我拿着这长条纸决定船往哪边绕。东岸和西岸的风向全抄在一根线上。"],
          ["小灯", "我把同一段岸的读数放进同一行。这样风从哪头变了，能顺着看。"],
        ],
      },
      {
        anchor: "numpy_vector_operations", title: "网格排满了", requires: ["numpy_array_types"],
        lines: [
          ["气象员", "行列和数据类型都清楚了。接下来换单位，这一溜得一起算。"],
          ["小灯", "拐角那几格单独核对。我要看清它们原先在第几行。"],
        ],
      },
      {
        anchor: "numpy_index_grids", title: "拐角扎了三枚小针", requires: ["章末"],
        lines: [
          ["小灯", "东岸三处风向都能分清了。中间那点刚变，岸站要再测一次。"],
          ["气象员", "我把它圈上。报给船的时候，说清是哪个位置、几点测的。"],
        ],
      },
    ],
  },
  {
    id: "numpy_shape_patterns", number: 65,
    title: "阵列换个摆法", place: "栽培试验庭",
    open: "小灯从气象网格棚走到温室外的栽培试验庭，苗盘架就摆在窗边。接应船要带几盘温室的苗走。窗沿这么窄，原来那种摆法会少一排。 我先换一种摆法。每棵苗还是原来的那棵，不能重排完就不知道哪盘是哪盘。",
    description: "改变数组形状并检查副本与共享数据的关系。",
    after: "窗沿放得下了。你把最怕冷的那盘留在里面，等船靠稳再搬。 我把原位置也记上。到船上按他们的架子再摆一回。 苗盘放稳后，小灯沿岸去灯架测量庭，帮巡查员确认引船的岸灯还能不能撑住。",
    doneTitle: "深浅石子从第一角数起",
    doneDescription: "我把原位置也记上。到船上按他们的架子再摆一回。",
    motives: {
      numpy_reshape_copy: "改变数组形状并检查副本与共享数据的关系。",
      numpy_stack_repeat: "用堆叠和重复构造目标阵列，核对轴与顺序。",
      numpy_checkerboard: "在真实数组中生成交错的棋盘格并检查首尾位置。",
    },
    scenes: [
      {
        anchor: "numpy_reshape_copy", title: "苗盘少了一排的地方", requires: [],
        lines: [
          ["小禾", "接应船要带几盘温室的苗走。窗沿这么窄，原来那种摆法会少一排。"],
          ["小灯", "我先换一种摆法。每棵苗还是原来的那棵，不能重排完就不知道哪盘是哪盘。"],
        ],
      },
      {
        anchor: "numpy_stack_repeat", title: "长盘摆上窗沿", requires: ["numpy_reshape_copy"],
        lines: [
          ["小禾", "形状换好了。我压了一下新盘，旧盘哪些格跟着动也查到了。"],
          ["小灯", "接着把两排接在一起，再试按格重复。隔一格布水，我拿深浅两种石子表示。"],
        ],
      },
      {
        anchor: "numpy_checkerboard", title: "深浅石子从第一角数起", requires: ["章末"],
        lines: [
          ["小禾", "窗沿放得下了。你把最怕冷的那盘留在里面，等船靠稳再搬。"],
          ["气象员", "我把原位置也记上。到船上按他们的架子再摆一回。"],
        ],
      },
    ],
  },
];
