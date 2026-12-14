import type { ChapterStory } from '../../shared/world.js';

export const stories46: ChapterStory[] = [
  {
    id: "standard_library_tools", number: 46,
    title: "箱底那截绳", place: "标准工具库",
    open: "师傅把一捆捆绳子搬到窗下。旅人低头挨个闻，最后从箱底拣起最短的那一截。“那晚背我的人，袖口上也有这股味儿。”",
    description: "清点借来的五件工具，替师傅腾出手来查旧绳。",
    after: "旧绳用桐油浸过。师傅捻开松散的绳头，里头绞着一股红毛线。小禾把那截绳子接过去，低头闻了好久。",
    doneTitle: "奶奶的针线筐",
    doneDescription: "替师傅把工具送到隔壁。小禾说她想翻翻奶奶的针线筐。",
    motives: {
      statistics_module: "把这几次的测量结果放在一起，看看哪个读数最常见。",
      math_module_tools: "从数学工具里挑合适的，把尺寸算准。",
      string_character_pools: "给零件编个号，先备好能用的字母和数字。",
      random_range_contract: "抽签前看清范围，最后那个数到底能不能抽到？",
      shuffle_sample_contract: "把整盒签打乱，跟从里头抽几支出来，有什么不同？试完还得把签还回去。",
    },
    outcomes: {
      statistics_module: "几次读数摆在一起，最常见的那一个挑出来了。",
      math_module_tools: "师傅在量尺上刻下最后一道细线。",
      string_character_pools: "编号用的字母和数字备齐了。",
      random_range_contract: "抽了好几回，签子都没跑出那几格。",
      shuffle_sample_contract: "一盒签子打乱重排，借出去的几枚也点好了。",
    },
    scenes: [
      {
        anchor: "statistics_module", title: "一截旧绳", requires: [],
        lines: [
          ["师傅", "这截绳子短成这样，原本是要扔的。有人隔几年就来问一回，还在不在，我就没舍得。"],
          ["小灯", "是刚才那位吗？"],
          ["师傅", "他呀，他今天头一回来。另一个人问了我三十年。"],
        ],
      },
      {
        anchor: "math_module_tools", title: "红线", requires: ["statistics_module"],
        lines: [
          ["师傅", "小禾，你瞧这绳头。你奶奶经手的东西，总爱拿红毛线缝上一针。"],
          ["小禾", "连我袜底下都有。她说晒在一块儿，收的时候才知道哪双是我的。"],
        ],
      },
      {
        anchor: "shuffle_sample_contract", title: "桐油味", requires: ["章末"],
        lines: [
          ["师傅", "这味儿还闻得出来吗？"],
          ["小禾", "嗯。每年一冷起来，她就在灶上熬这么一小锅桐油。"],
          ["小禾", "我以前一闻见就往外跑。师傅，这截绳子能让我拿回去放两天吗？"],
        ],
      },
    ],
  },
  {
    id: "module_workspace_labs", number: 47,
    title: "隔着一道薄墙", place: "两间相连的小作坊",
    open: "隔壁作坊和这边只隔了一层薄木板。小禾刚放下手里的工具，一把尺子就从墙洞里伸了过来。她还没来得及开口呢。",
    description: "让两间作坊共用量尺的办法，各自保管好自己的文件。",
    after: "小禾一件件取出顶针、线轴和碎布头。筐底压着一封信，没贴邮票，也没写地址。信封上只有一行铅笔字：“给还没到的人。”",
    doneTitle: "没写地址的信",
    doneDescription: "小禾把信收进了衣袋。阿岚在外头喊人，她要去桥下，还差几样东西没装。",
    motives: {
      local_module_imports: "把两边都用得上的量法放在一个模块里，看看隔壁能不能直接拿来用。",
      os_workspace_lab: "换个工作目录，再试试还能不能找到原来的文件。",
    },
    outcomes: {
      local_module_imports: "一把尺，两张桌子都用得上了。",
      os_workspace_lab: "换了间屋，工具照样找得到。",
    },
    scenes: [
      {
        anchor: "local_module_imports", title: "墙那头的人", requires: [],
        lines: [
          ["小禾", "怪了。我还没说要借尺子呢。"],
          ["小灯", "刚才那头有人问，要不要把尺子收起来。"],
          ["小灯", "师傅说，先等等，小禾一会儿准得来借。"],
        ],
      },
      {
        anchor: "os_workspace_lab", title: "从墙洞里递过来", requires: ["local_module_imports"],
        lines: [
          ["小禾", "师傅，劳驾再帮我够一下顶上那只筐。对，我奶奶那只。"],
          ["师傅", "你两只手接啊。底下的针别拿磁铁去吸，你奶奶特意嘱咐过的。"],
          ["小禾", "我知道。她什么都往筐底下藏。"],
        ],
      },
      {
        anchor: "os_workspace_lab", title: "没贴邮票", requires: ["章末"],
        lines: [
          ["小灯", "这封信要送到哪儿去呀？咱们去问问你奶奶吧。"],
          ["小禾", "问不着了。奶奶去年春天就走了。"],
          ["小禾", "那阵子窗外的梨花刚开。她躺着看不见，我每天都给她折一枝。"],
        ],
      },
    ],
  },
  {
    id: "runtime_generation_labs", number: 48,
    title: "一捆会响的绳子", place: "出发检查棚",
    open: "阿岚把袋子往肩上一甩，走出几步，又折了回来。“少带了样东西。”她把袋子放在门槛上，招呼巡查员一道翻。",
    description: "出发前对一遍行李单。漏了东西，得让背包的人知道少了什么。",
    after: "阿岚刚把绳子收进袋里，绳头的铜铃就响了。小禾推开窗，探出半个身子：“就是这个声儿。我奶奶晚上回来，还没到门口我就知道了。”",
    doneTitle: "听脚步认人",
    doneDescription: "带齐行李，去工具库给桥头那盏旧灯配个新扣。",
    motives: {
      sys_process_lab: "用几份不同的清单试着启动，看看退出时怎样报出缺项。",
      random_generation_lab: "给试走的人抽一组记号，核对个数和取值范围。",
    },
    outcomes: {
      sys_process_lab: "试着少装了几样，出门前都收到了提醒。",
      random_generation_lab: "阿岚把记号分下去，又挨个点了一遍人。",
    },
    scenes: [
      {
        anchor: "sys_process_lab", title: "袋子太安静", requires: [],
        lines: [
          ["巡查员", "我照单子装的呀。你连袋子都没打开，怎么知道少了？"],
          ["小灯", "阿岚，你再走两步。"],
          ["小灯", "听，光有脚步声。那捆拴铃铛的绳子呢？"],
        ],
      },
      {
        anchor: "random_generation_lab", title: "铜铃的用处", requires: ["sys_process_lab"],
        lines: [
          ["巡查员", "雾大，岸上打手势，水里的人看不见。铃一响，他就知道有人往回拉了。"],
          ["小禾", "原来是给水里的人听的。"],
          ["小禾", "小时候奶奶一早出门，那铃铛在窗下叮叮当当。我还以为她是故意叫我起床呢。"],
        ],
      },
      {
        anchor: "random_generation_lab", title: "响了一路", requires: ["章末"],
        lines: [
          ["巡查员", "嫌响就把铃铛塞进袋子里，隔层布就听不见了。"],
          ["小灯", "出院子再塞吧。小禾还趴在窗户上听呢。"],
        ],
      },
    ],
  },
  {
    id: "comprehension_transformations", number: 49,
    title: "折叠桌上少一件", place: "岸站工具库",
    open: "师傅把一把铜扣倒在折叠桌上，转身去拿灯罩。等他回来，扣子已经顺着桌面滚到你跟前，在折缝里挤了两排。",
    description: "把灯罩和铜扣按尺寸配好，留心中间少的那一件。",
    after: "配完所有的灯罩，桌上还多出一个底座。小灯把它倒过来，沿着底沿念出一行小字：“搁在朝海的窗上。”",
    doneTitle: "朝海的窗",
    doneDescription: "把这一套送到桥那头。别忘了写清怎么装。",
    motives: {
      combined_comprehension: "先挑出够大的铜扣，再换算尺寸。小的留在桌上。",
      comprehension_record_shapes: "同一批零件，有人按号找，有人挨着数。照他们要的样子各列一份。",
      nested_unpack_powers: "把成组的尺寸逐个取出来，算出各次幂。",
      lambda_multiple_arguments: "这回要同时用两个数。试着把它们传给同一个短函数。",
    },
    outcomes: {
      combined_comprehension: "合用的尺寸留下了，旧扣另搁一边。",
      comprehension_record_shapes: "有的按号查，有的挨个儿拿，两份单子都备好了。",
      nested_unpack_powers: "套在一起的纸条展开了，尺寸一行一行落在纸上。",
      lambda_multiple_arguments: "折叠桌两头的数都对得上了。",
    },
    scenes: [
      {
        anchor: "combined_comprehension", title: "顺着折痕滚", requires: [],
        lines: [
          ["师傅", "这桌子又歪了？你帮我抬一下这边，我找本旧册子垫上。"],
          ["小灯", "先等会儿！底下还有一颗，我一松手它就滚进缝里了。"],
        ],
      },
      {
        anchor: "comprehension_record_shapes", title: "缺口对不上", requires: ["combined_comprehension"],
        lines: [
          ["师傅", "上头这一排少了一颗。从这儿起，后面的全错开了。"],
          ["小禾", "咱别排了。灯罩沿上都刻着尺寸呢，我念一个，您给我找一个。"],
        ],
      },
      {
        anchor: "lambda_multiple_arguments", title: "老底座", requires: ["章末"],
        lines: [
          ["小灯", "“朝海的窗”……桥下那间屋子，窗户明明朝着河呀。"],
          ["师傅", "是朝着河。你想想，刚上岛那天，你们从哪扇窗户往外看过海？"],
        ],
      },
    ],
  },
  {
    id: "higher_order_functions", number: 50,
    title: "过桥的包裹", place: "岸站工具库",
    open: "送过桥的纸套原样退回来了。正面多了个大问号，背面写着：“照着图找了三遍，扣子呢？”小灯低头摸了摸自己的口袋。",
    description: "把工具和用法一起交出去，请对岸的人亲手试一次。",
    after: "桥那头亮起一盏灯。隔了一会儿，海边也亮了一盏。师傅拿袖口在起雾的玻璃上擦出一小块，朝你招了招手。",
    doneTitle: "海边也亮了",
    doneDescription: "去溪边找阿岚。她在查风暴那夜的值班记录。",
    motives: {
      function_objects: "把工具本身交给对岸的人，什么时候用，让他自己定。",
      closure_factories: "先调好尺寸再封起来。下回打开，得记得这回调的数。",
      decorator_manual_syntax: "先动手给工具添一道工序，再试试用装饰器做同样的事。",
      decorator_order: "包上两层，看看先包的是哪一层，先拆的又是哪一层。",
      decorator_forward_arguments: "对方传来哪些参数，就原样交给工具。用完记得把结果传回去。",
    },
    outcomes: {
      function_objects: "工具递过了桥，什么时候用由对岸决定。",
      closure_factories: "师傅调好的那一格，合上盖再开还在。",
      decorator_manual_syntax: "多添一道工序，原来的活儿照样能做。",
      decorator_order: "先包的在里头，先拆的在外头。",
      decorator_forward_arguments: "隔桥递来的东西一样没落下。对岸朝你挥了挥手。",
    },
    scenes: [
      {
        anchor: "function_objects", title: "空纸套", requires: [],
        lines: [
          ["小灯", "我明明把东西装进去了。您看，我还把纸套口折了两道呢。"],
          ["师傅", "你是不是又拿出来，照着画了张图？"],
          ["小灯", "……画完了我把图装进去了。扣子还在我兜里。"],
        ],
      },
      {
        anchor: "closure_factories", title: "对岸敲了两下", requires: ["function_objects"],
        lines: [
          ["师傅", "听见那两下没？对岸说收到了。走吧，吃饭去。"],
          ["小灯", "我想再等一下。等他把灯装上，我才知道这回有没有少寄什么。"],
        ],
      },
      {
        anchor: "decorator_forward_arguments", title: "两处灯火", requires: ["章末"],
        lines: [
          ["小灯", "师傅，您看海边那盏。那一带我认得，顺着小路往上走就是营地。"],
          ["师傅", "你站我这儿，顺着那棵歪脖子树往上看。"],
          ["小灯", "是营地那扇窗！原来从这儿能看见咱们家。"],
        ],
      },
    ],
  },
];
