import type { ChapterStory } from '../../shared/world.js';

export const stories46: ChapterStory[] = [
  {
    id: "standard_library_tools", number: 46,
    title: "箱底那截绳", place: "标准工具库",
    open: "师傅把库里的绳子都翻了出来。旅人没看粗细，先闻了闻，挑中最短的一截：“那晚背我的人，袖子上也有这股味儿。”",
    description: "清点借来的五件工具，替师傅腾出手来查旧绳。",
    after: "绳子泡过桐油，绳芯搓着一股红毛线。小禾凑近一闻，鼻子忽然酸了。",
    doneTitle: "奶奶的针线筐",
    doneDescription: "把工具送到隔壁。小禾要回家翻翻针线筐。",
    motives: {
      statistics_module: "用统计工具算一算，这几次测量差多少。",
      math_module_tools: "从数学工具里挑合适的，把尺寸算准。",
      string_character_pools: "给零件编签，先备好能用的字母和数字。",
      random_range_contract: "抽签前看清范围，最末那个数到底抽不抽得到？",
      shuffle_sample_contract: "分清打乱整盒和抽出几件，清点完东西还得归还。",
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
          ["师傅", "这一截早该扔了。老有人来问，我就给留下了。"],
          ["小灯", "有多少人？"],
          ["师傅", "有个问了三十年，有个今天头一回问。"],
        ],
      },
      {
        anchor: "math_module_tools", title: "红线", requires: ["statistics_module"],
        lines: [
          ["师傅", "你奶奶认东西有个笨法子，什么都得缝上一针红的。"],
          ["小禾", "连我袜子底下都有。她怕我跟别人穿混。"],
        ],
      },
      {
        anchor: "shuffle_sample_contract", title: "桐油味", requires: ["章末"],
        lines: [
          ["师傅", "闻出来了？"],
          ["小禾", "嗯。她每年入冬都要熬一小锅。我从前最讨厌这个味儿。"],
        ],
      },
    ],
  },
  {
    id: "module_workspace_labs", number: 47,
    title: "隔着一道薄墙", place: "两间相连的小作坊",
    open: "两个作坊只隔着一层木板。小禾在这头喊“借把尺”，那头就从墙洞里递来一把。有一天她没喊，尺子也递过来了。",
    description: "让两间作坊共用量尺的办法，各自保管好自己的文件。",
    after: "针线筐底有一封没寄出去的信。信封上没写地址，只有一行铅笔字：“给还没到的人。”",
    doneTitle: "没写地址的信",
    doneDescription: "信先交给小禾。阿岚正要去桥下，去帮她收拾行囊。",
    motives: {
      local_module_imports: "把两边都用得到的量法写进同一个模块，再从隔壁调用。",
      os_workspace_lab: "换个工作目录，试试能不能照样找到要用的文件。",
    },
    outcomes: {
      local_module_imports: "一把尺，两张桌子都用得上了。",
      os_workspace_lab: "换了间屋，工具照样找得到。",
    },
    scenes: [
      {
        anchor: "local_module_imports", title: "墙那头的人", requires: [],
        lines: [
          ["小禾", "师傅怎么知道我要尺子？"],
          ["小灯", "我听见他那边说，准又忘带了。"],
        ],
      },
      {
        anchor: "os_workspace_lab", title: "从墙洞里递过来", requires: ["local_module_imports"],
        lines: [
          ["小禾", "谢谢。还有那只针线筐，够得着吗？"],
          ["师傅", "接稳。你奶奶说过，最底下那层别拿磁铁吸。"],
        ],
      },
      {
        anchor: "os_workspace_lab", title: "没贴邮票", requires: ["章末"],
        lines: [
          ["小灯", "我想问问她，这封信给谁。"],
          ["小禾", "你来晚了一年。去年春天，她走的时候，窗下那棵梨树刚开花。"],
        ],
      },
    ],
  },
  {
    id: "runtime_generation_labs", number: 48,
    title: "一捆会响的绳子", place: "出发检查棚",
    open: "阿岚背起袋子走了几步，又倒回来。她说脚步声不对。巡查员低头点了点，少了根拴铜铃的救生绳。",
    description: "试试出发前的检查。漏一样东西，也该听得见提醒。",
    after: "绳子一进袋，铃铛就响了。小禾隔着窗子喊了一句：“我奶奶晚上回来，就是这个声音。”",
    doneTitle: "听脚步认人",
    doneDescription: "带齐行李，去工具库给桥头那盏旧灯配个新扣。",
    motives: {
      sys_process_lab: "用几份不同的清单试着启动，看看退出时怎样报出缺项。",
      random_generation_lab: "给试走的人抽一组记号，核对个数和取值范围。",
    },
    outcomes: {
      sys_process_lab: "缺东西的时候，门口的铃会响了。",
      random_generation_lab: "队员们各领了一枚记号，阿岚低头数了一遍。",
    },
    scenes: [
      {
        anchor: "sys_process_lab", title: "袋子太安静", requires: [],
        lines: [
          ["巡查员", "你背这么满，还有哪样没带？"],
          ["小灯", "你让她再走两步。少了个叮当声。"],
        ],
      },
      {
        anchor: "random_generation_lab", title: "铜铃的用处", requires: ["sys_process_lab"],
        lines: [
          ["巡查员", "雾里看不见手势。听见铃，就知道岸上有人拉绳了。"],
          ["小禾", "小时候我一直以为她拴着这个，是怕我睡过头。"],
        ],
      },
      {
        anchor: "random_generation_lab", title: "响了一路", requires: ["章末"],
        lines: [
          ["巡查员", "嫌吵就拿手捂着。"],
          ["小灯", "不捂。让她再听一会儿吧。"],
        ],
      },
    ],
  },
  {
    id: "comprehension_transformations", number: 49,
    title: "折叠桌上少一件", place: "岸站工具库",
    open: "岸站的折叠桌只有三条腿一般长。师傅拿本子一垫，桌面上几十颗铜扣沿旧折痕滚成了两行。",
    description: "把灯罩和铜扣按尺寸配好，留心中间少的那一件。",
    after: "配到最后，桌上剩下一只没有灯罩的底座。底下刻着一行小字：“搁在朝海的窗上。”",
    doneTitle: "朝海的窗",
    doneDescription: "把这一套送到桥那头。别忘了写清怎么装。",
    motives: {
      combined_comprehension: "挑出合用的尺寸再换算，太小的先留在桌上。",
      comprehension_record_shapes: "同一批零件，按要用的清单样式分别整理。",
      nested_unpack_powers: "拆开成组的尺寸，照要求算出各次幂。",
      lambda_multiple_arguments: "一把尺量两样东西，让短算式接住两个参数。",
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
          ["师傅", "我年轻那会儿，这张桌子平得能打台球。"],
          ["小灯", "现在也能。每一杆都能进同一个洞。"],
        ],
      },
      {
        anchor: "comprehension_record_shapes", title: "缺口对不上", requires: ["combined_comprehension"],
        lines: [
          ["师傅", "上一排少一颗，下一排就都错位了。"],
          ["小禾", "别按位置配了。灯罩边上有尺寸，我念给您听。"],
        ],
      },
      {
        anchor: "lambda_multiple_arguments", title: "老底座", requires: ["章末"],
        lines: [
          ["小灯", "朝海的窗。我记得桥下那间屋，窗子明明朝河。"],
          ["师傅", "是。你再想想，岛上还有哪间屋，推窗就能看见海？"],
        ],
      },
    ],
  },
  {
    id: "higher_order_functions", number: 50,
    title: "过桥的包裹", place: "岸站工具库",
    open: "桥那头送回一个空纸套，外面有个大大的问号。小灯把自己的口袋翻出来。要寄的东西，一件没少，全在这里。",
    description: "把工具和用法一起交出去，请对岸的人亲手试一次。",
    after: "桥那头亮了一盏灯。隔了一阵，海边也亮了一盏。师傅用袖口擦开玻璃上的雾，招手叫你过来看。",
    doneTitle: "海边也亮了",
    doneDescription: "去溪边找阿岚。她在查风暴那夜的值班记录。",
    motives: {
      function_objects: "把工具本身交出去，让收到它的人决定何时用。",
      closure_factories: "配好尺寸再封装，下一次打开还得记得这一回的数。",
      decorator_manual_syntax: "先亲手给工具添一道工序，再试试用装饰器来做。",
      decorator_order: "裹两层的时候，看看先裹哪一层、先拆哪一层。",
      decorator_forward_arguments: "对方递来什么参数，就照原样传进去，别把回话落在里面。",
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
          ["小灯", "我寄出去了。我亲眼看着它过的桥。"],
          ["师傅", "嗯。你寄的是说明书。工具还在你肚子上那只兜里。"],
        ],
      },
      {
        anchor: "closure_factories", title: "对岸敲了两下", requires: ["function_objects"],
        lines: [
          ["师傅", "听见没？两下是说收到了。"],
          ["小灯", "这回我知道了。我要等他真用上再走。"],
        ],
      },
      {
        anchor: "decorator_forward_arguments", title: "两处灯火", requires: ["章末"],
        lines: [
          ["小灯", "海边那盏，离咱们头一回见面的营地很近。"],
          ["师傅", "近？你把脸贴到这儿看。就是那扇窗。"],
        ],
      },
    ],
  },
];
