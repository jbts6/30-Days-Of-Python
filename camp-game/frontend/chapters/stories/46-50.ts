import type { ChapterStory } from '../../shared/world.js';

export const stories46: ChapterStory[] = [
  {
    id: "standard_library_tools", number: 46,
    title: "工具箱里的五件新物", place: "标准工具库",
    open: "船上借来五件工具。等他们要带走，咱们得说得清哪件是量尺、哪件是备用件。 每件我都单试一回，试完就写在盒盖内侧。",
    description: "比较旧读数的中心与波动，把统计结果留给夜班。",
    after: "五件都验过了，自己的旧工具也没装进去。 我先借一把去修岸灯。盒盖上写了该还哪一格。",
    doneTitle: "五件工具各归一格",
    doneDescription: "我先借一把去修岸灯。盒盖上写了该还哪一格。",
    motives: {
      statistics_module: "比较旧读数的中心与波动，把统计结果留给夜班。",
      math_module_tools: "用数学模块核对取整、距离和常数工具。",
      string_character_pools: "从标准字符集合选字母、数字和符号，配齐路牌的模具。",
      random_range_contract: "用随机接口模拟巡查抽签，检查上界能否被抽中。",
      shuffle_sample_contract: "分别洗牌和无放回抽样，核对清单顺序和抽中物件的唯一性。",
    },
    scenes: [
      {
        anchor: "statistics_module", title: "门边有只空箱", requires: [],
        lines: [
          ["师傅", "船上借来五件工具。等他们要带走，咱们得说得清哪件是量尺、哪件是备用件。"],
          ["小灯", "每件我都单试一回，试完就写在盒盖内侧。"],
        ],
      },
      {
        anchor: "math_module_tools", title: "读数压住一张纸", requires: ["statistics_module"],
        lines: [
          ["师傅", "中间那笔找到了。几张偏得很远的纸，也请你给它们留个说法。"],
          ["小禾", "等会儿我试抽签。签筒盖上之前，先让我看看最后一格能不能抽到。"],
        ],
      },
      {
        anchor: "shuffle_sample_contract", title: "五件工具各归一格", requires: ["章末"],
        lines: [
          ["师傅", "五件都验过了，自己的旧工具也没装进去。"],
          ["小禾", "我先借一把去修岸灯。盒盖上写了该还哪一格。"],
        ],
      },
    ],
  },
  {
    id: "module_workspace_labs", number: 47,
    title: "隔壁桌也能接着做", place: "两间相连的小作坊",
    open: "东岸巡查得留人在外头，隔壁临时作坊也要看得懂这把尺怎么用。 把共用的那一套放在两边都能取到的地方。各自开工的步骤分开写。",
    description: "从另一份程序导入本地模块并验证实际调用结果。",
    after: "用同一把尺，两边算出来的数一样。我试过从两扇门进去。 我去管岸站。那边的人照着自己的清单也能开工。",
    doneTitle: "两道门都能进来",
    doneDescription: "我去管岸站。那边的人照着自己的清单也能开工。",
    motives: {
      local_module_imports: "从另一份程序导入本地模块并验证实际调用结果。",
      os_workspace_lab: "操作工作目录并检查真实路径、文件和目录列表。",
    },
    scenes: [
      {
        anchor: "local_module_imports", title: "从隔壁那扇门进来", requires: [],
        lines: [
          ["小禾", "东岸巡查得留人在外头，隔壁临时作坊也要看得懂这把尺怎么用。"],
          ["小灯", "把共用的那一套放在两边都能取到的地方。各自开工的步骤分开写。"],
        ],
      },
      {
        anchor: "os_workspace_lab", title: "隔壁递来一把尺", requires: ["local_module_imports"],
        lines: [
          ["小禾", "隔壁的工具已经借到了。可墙两边都有工作柜。"],
          ["师傅", "让程序说自己从哪一间屋启动，再照那个位置找。"],
        ],
      },
      {
        anchor: "os_workspace_lab", title: "两道门都能进来", requires: ["章末"],
        lines: [
          ["小灯", "用同一把尺，两边算出来的数一样。我试过从两扇门进去。"],
          ["小禾", "我去管岸站。那边的人照着自己的清单也能开工。"],
        ],
      },
    ],
  },
  {
    id: "runtime_generation_labs", number: 48,
    title: "出门前的行囊检查", place: "出发检查棚",
    open: "阿岚已经要出门了。她的袋子里有绳，可救援用的那卷没有放进去。 先按这次的行囊单过一遍。少了哪件就写哪件，让人能回去拿。",
    description: "把不同参数交给真实进程，检查两条路径的输出与退出状态。",
    after: "两袋都检查过了。哪一袋是去岸站、哪一袋是留营地，袋口写着。 我把备用单绑在袋口。交到另一个人手上，也能照单复查。",
    doneTitle: "两张纸扎在袋口",
    doneDescription: "我把备用单绑在袋口。交到另一个人手上，也能照单复查。",
    motives: {
      sys_process_lab: "把不同参数交给真实进程，检查两条路径的输出与退出状态。",
      random_generation_lab: "生成符合约定的随机对象，核对数量、组成和迭代结果。",
    },
    scenes: [
      {
        anchor: "sys_process_lab", title: "少装一件也会响的铃", requires: [],
        lines: [
          ["巡查员", "阿岚已经要出门了。她的袋子里有绳，可救援用的那卷没有放进去。"],
          ["小灯", "先按这次的行囊单过一遍。少了哪件就写哪件，让人能回去拿。"],
        ],
      },
      {
        anchor: "random_generation_lab", title: "坏清单换了灯号", requires: ["sys_process_lab"],
        lines: [
          ["巡查员", "缺项会退出，袋口也有状态单了。临时加进去的东西怎么算？"],
          ["小禾", "我抽一遍给你看。每回抽到的东西可以不同，总数和种类得对。"],
        ],
      },
      {
        anchor: "random_generation_lab", title: "两张纸扎在袋口", requires: ["章末"],
        lines: [
          ["巡查员", "两袋都检查过了。哪一袋是去岸站、哪一袋是留营地，袋口写着。"],
          ["小灯", "我把备用单绑在袋口。交到另一个人手上，也能照单复查。"],
        ],
      },
    ],
  },
  {
    id: "comprehension_transformations", number: 49,
    title: "摊开一张折叠桌", place: "岸站工具库",
    open: "小灯来到岸站工具库的配件台。这一叠是旧灯罩的尺寸，那一叠是新扣子的清单。我一照位置配，少的一件就全错了位。 把缺的先放一边。配好的要能翻回旧页看当时量的是哪一条。",
    description: "用组合推导式生成并筛选有效配对。",
    after: "已对上的放这边。少扣子的那张已经单独拿出来了。 旧页我收回桌底。船上若还有同款扣子，拿那张纸去比。 灯罩和扣子核对完，小灯留在工具库，去包装桌给下一个岸站备一套工具。",
    doneTitle: "旧折痕还能找到",
    doneDescription: "旧页我收回桌底。船上若还有同款扣子，拿那张纸去比。",
    motives: {
      combined_comprehension: "用组合推导式生成并筛选有效配对。",
      comprehension_record_shapes: "将原始记录变成要求的容器和字段形状。",
      nested_unpack_powers: "解包嵌套项并计算幂，保留内外层的归属。",
      lambda_multiple_arguments: "调用接收多个参数的匿名函数，检查传参和结果。",
    },
    scenes: [
      {
        anchor: "combined_comprehension", title: "摊开桌子的活页", requires: [],
        lines: [
          ["师傅", "这一叠是旧灯罩的尺寸，那一叠是新扣子的清单。我一照位置配，少的一件就全错了位。"],
          ["小灯", "把缺的先放一边。配好的要能翻回旧页看当时量的是哪一条。"],
        ],
      },
      {
        anchor: "comprehension_record_shapes", title: "两只空篮摆开了", requires: ["combined_comprehension"],
        lines: [
          ["师傅", "配对那张能对照原件了。下面的几份还得把里层拆出来看。"],
          ["小禾", "一篮收重新排好的记录，一篮装还要算的数字。"],
        ],
      },
      {
        anchor: "lambda_multiple_arguments", title: "旧折痕还能找到", requires: ["章末"],
        lines: [
          ["小灯", "已对上的放这边。少扣子的那张已经单独拿出来了。"],
          ["师傅", "旧页我收回桌底。船上若还有同款扣子，拿那张纸去比。"],
        ],
      },
    ],
  },
  {
    id: "higher_order_functions", number: 50,
    title: "包好再交给伙伴", place: "岸站工具库",
    open: "小灯在同一间工具库的包装桌上摊开说明。给下一个岸站捎的只有一张说明。他们照着做，才发现工具和箱底的配件都没到。 我重新包一套。固定要用的放一层，哪站要加的就另包。",
    description: "把函数作为值交给接手者，从另一处调用验证。",
    after: "整套已经包好了。换一站借，里面多添什么也能写清楚。 我叫夜班顺路送过去。他们明天一开门就能修灯。",
    doneTitle: "封套也认得借用人的东西",
    doneDescription: "我叫夜班顺路送过去。他们明天一开门就能修灯。",
    motives: {
      function_objects: "把函数作为值交给接手者，从另一处调用验证。",
      closure_factories: "用闭包保存预设，为不同借用者保留独立设置。",
      decorator_manual_syntax: "手动包装并对照装饰器写法，验证实际执行。",
      decorator_order: "记录双层装饰器的装配与调用顺序。",
      decorator_forward_arguments: "完整转交位置和关键字参数，再核对原工具的返回。",
    },
    scenes: [
      {
        anchor: "function_objects", title: "桥头只收到一张纸", requires: [],
        lines: [
          ["小灯", "给下一个岸站捎的只有一张说明。他们照着做，才发现工具和箱底的配件都没到。"],
          ["师傅", "我重新包一套。固定要用的放一层，哪站要加的就另包。"],
        ],
      },
      {
        anchor: "closure_factories", title: "隔桥有人接住了", requires: ["function_objects"],
        lines: [
          ["师傅", "晚班已经能在自己的桌上调用它。两层封套的顺序，还得试一回。"],
          ["小灯", "我拿两种厚度的纸。哪层在外头，拆的时候摸得出来。"],
        ],
      },
      {
        anchor: "decorator_forward_arguments", title: "封套也认得借用人的东西", requires: ["章末"],
        lines: [
          ["小灯", "整套已经包好了。换一站借，里面多添什么也能写清楚。"],
          ["师傅", "我叫夜班顺路送过去。他们明天一开门就能修灯。"],
        ],
      },
    ],
  },
];
