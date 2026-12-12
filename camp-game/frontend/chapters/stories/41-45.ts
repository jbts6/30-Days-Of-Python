import type { ChapterStory } from '../../shared/world.js';

export const stories41: ChapterStory[] = [
  {
    id: "loop_boundaries", number: 41,
    title: "走到真正的尽头", place: "路册试走场",
    open: "这条新路在册上就到桥头。巡查员说过了桥还有一块滑石，走过去才看得见岸灯。 我把试走的每一步都记下来。脚真的到了，再写终点。",
    description: "试走的自然结束与break退出含义不同；执行while与else并记录真实走向。",
    after: "路册上的终点现在能看见岸灯。空路线、短路线也单独试过了。 我给夜班画个圈。听到桥响了也别停，过了滑石才算到。",
    doneTitle: "试走簿有了四种脚印",
    doneDescription: "我给夜班画个圈。听到桥响了也别停，过了滑石才算到。",
    motives: {
      while_control_else: "试走的自然结束与break退出含义不同；执行while与else并记录真实走向。",
      for_iterable_shapes: "不同容器遍历时交出的内容不同；明确拿到的是元素、键还是成对信息。",
      range_directions: "木桩路线可能正向或反向；用合适起止与步长构造范围，检查端点是否包含。",
      loop_filter_reverse: "从原路线筛选并建立反向新序列，让试走原件仍可回看。",
    },
    scenes: [
      {
        anchor: "while_control_else", title: "终点铃什么时候响", requires: [],
        lines: [
          ["阿岚", "这条新路在册上就到桥头。巡查员说过了桥还有一块滑石，走过去才看得见岸灯。"],
          ["小灯", "我把试走的每一步都记下来。脚真的到了，再写终点。"],
        ],
      },
      {
        anchor: "for_iterable_shapes", title: "这一圈确实走完了", requires: ["while_control_else"],
        lines: [
          ["阿岚", "自然结束和中途退出分开了，终点铃不会提前替它们作证。"],
          ["巡查员", "接着换容器和步幅，反向路线也重新建立一份；不要把旧队列倒着念完就算。"],
        ],
      },
      {
        anchor: "loop_filter_reverse", title: "试走簿有了四种脚印", requires: ["章末"],
        lines: [
          ["阿岚", "路册上的终点现在能看见岸灯。空路线、短路线也单独试过了。"],
          ["小灯", "我给夜班画个圈。听到桥响了也别停，过了滑石才算到。"],
        ],
      },
    ],
  },
  {
    id: "function_contracts", number: 42,
    title: "给每个人合手的工具", place: "握柄定制铺",
    open: "守岸的人要凿两个新挂钩。同一把握柄我拿着好使，小禾一握就滑。 那就留一档常用尺寸。手小的人来，给他单改握柄。",
    description: "借用者要知道函数会返回什么；分别生成并接收不同形状返回值。",
    after: "两把都试过了。小禾戴上湿手套也抓得住。 我把尺寸跟工具一起挂。以后有人单订，照他的手来做。",
    doneTitle: "握柄连同说明一起挂好",
    doneDescription: "我把尺寸跟工具一起挂。以后有人单订，照他的手来做。",
    motives: {
      function_return_types: "借用者要知道函数会返回什么；分别生成并接收不同形状返回值。",
      function_argument_binding: "不同握柄用命名参数与默认值配置；验证位置绑定与关键字绑定的真实规则。",
      function_varargs: "一位伙伴会带来数个无名配件；用可变位置参数收集，不能只接固定数量。",
      function_kwargs: "具名配件需要保留对应关系；用可变关键字参数接收并检查键值。",
    },
    scenes: [
      {
        anchor: "function_return_types", title: "同一握柄并不合手", requires: [],
        lines: [
          ["师傅", "守岸的人要凿两个新挂钩。同一把握柄我拿着好使，小禾一握就滑。"],
          ["小灯", "那就留一档常用尺寸。手小的人来，给他单改握柄。"],
        ],
      },
      {
        anchor: "function_argument_binding", title: "成品从哪一格出来", requires: ["function_return_types"],
        lines: [
          ["师傅", "几种返回值都能接住了。不是每个函数都只会给回一个数。"],
          ["阿岚", "现在换传参方式试试。多件配件和有名字的配件，别装进同一只没说明的袋子。"],
        ],
      },
      {
        anchor: "function_kwargs", title: "握柄连同说明一起挂好", requires: ["章末"],
        lines: [
          ["师傅", "两把都试过了。小禾戴上湿手套也抓得住。"],
          ["小灯", "我把尺寸跟工具一起挂。以后有人单订，照他的手来做。"],
        ],
      },
    ],
  },
  {
    id: "collection_function_design", number: 43,
    title: "借清单时不改原件", place: "借阅修配台",
    open: "接应船想照着我们的物资单备货，我得借他们一份。我们自己那本还要报库存。 我给他一份可以圈画的副本。少东西也先记在他那张上。",
    description: "列表工具先守住输入契约与空列表边界，防止收到别的类型时误改资料。",
    after: "旧清单和船上的领用单都收好了。原件还是昨天点过的数。 船到了，我就拿他们的副本去码头。看见哪箱就勾哪箱。",
    doneTitle: "原件封条仍然完整",
    doneDescription: "船到了，我就拿他们的副本去码头。看见哪箱就勾哪箱。",
    motives: {
      collection_function_contract: "列表工具先守住输入契约与空列表边界，防止收到别的类型时误改资料。",
      collection_edit_function: "增删函数返回新列表并保留原件，支持伙伴自行比较和决定是否采纳。",
    },
    scenes: [
      {
        anchor: "collection_function_contract", title: "借来的清单还要还", requires: [],
        lines: [
          ["小禾", "接应船想照着我们的物资单备货，我得借他们一份。我们自己那本还要报库存。"],
          ["档案员", "我给他一份可以圈画的副本。少东西也先记在他那张上。"],
        ],
      },
      {
        anchor: "collection_edit_function", title: "不合要求的输入停在盒外", requires: ["collection_function_contract"],
        lines: [
          ["小禾", "边界情况也核对了，工具不会拿错形状的数据继续改。"],
          ["小灯", "接下来真做增删。返回的是新清单，原件要在旁边一项项对照。"],
        ],
      },
      {
        anchor: "collection_edit_function", title: "原件封条仍然完整", requires: ["章末"],
        lines: [
          ["档案员", "旧清单和船上的领用单都收好了。原件还是昨天点过的数。"],
          ["小禾", "船到了，我就拿他们的副本去码头。看见哪箱就勾哪箱。"],
        ],
      },
    ],
  },
  {
    id: "numerical_function_design", number: 44,
    title: "山坡上的三道量题", place: "坡地计算棚",
    open: "岸坡量了三回，一位要桩距，一位要平均坡度，还有一位只问哪段最陡。 我要分别拿原来的读数算。把三个答案挤成一个，谁也没法用。",
    description: "气象员需要可复用整数工具；实现阶乘与质数判断，明确零、一及非法范围。",
    after: "桩距给修桩的人，坡度给拉车的人。最陡的那段已经标出来了。 我去摆一块牌，让夜里从船上下来的人也能绕开。",
    doneTitle: "三页各自装进量具盒",
    doneDescription: "我去摆一块牌，让夜里从船上下来的人也能绕开。",
    motives: {
      factorial_prime_functions: "气象员需要可复用整数工具；实现阶乘与质数判断，明确零、一及非法范围。",
      quadratic_function: "坡弧计算需区分二次方程的实根情况，按输入与判别式返回正确结果形状。",
      statistics_functions: "多项统计服务同一批观测；逐项实现并明确口径，不用一个均值冒充完整报告。",
    },
    scenes: [
      {
        anchor: "factorial_prime_functions", title: "三个问题不能共用一个数", requires: [],
        lines: [
          ["气象员", "岸坡量了三回，一位要桩距，一位要平均坡度，还有一位只问哪段最陡。"],
          ["小灯", "我要分别拿原来的读数算。把三个答案挤成一个，谁也没法用。"],
        ],
      },
      {
        anchor: "quadratic_function", title: "整数那页先能复算", requires: ["factorial_prime_functions"],
        lines: [
          ["气象员", "阶乘和质数的边界清楚了，小数和不合范围的输入不会被糊弄过去。"],
          ["师傅", "坡弧那页还要分辨实根，再把多项统计各自算出；别只抄最熟悉的均值。"],
        ],
      },
      {
        anchor: "statistics_functions", title: "三页各自装进量具盒", requires: ["章末"],
        lines: [
          ["气象员", "桩距给修桩的人，坡度给拉车的人。最陡的那段已经标出来了。"],
          ["小灯", "我去摆一块牌，让夜里从船上下来的人也能绕开。"],
        ],
      },
    ],
  },
  {
    id: "dataset_function_reports", number: 45,
    title: "路册留出空白页", place: "远行资料亭",
    open: "我到岸站后还想去温室。有的人只来领货，走的是另一条道。 路册留几页空的吧。常走的先排好，新地点以后还能加。",
    description: "旅行计划需要不同长度的国家数据报告；用参数控制Top N，按实际数据聚合排序而非写死名单。",
    after: "现在去温室和去补给棚都能单独找。岛上再开新站，也有地方记。 我先给船上的人带一份。谁走过了，回来给这一页添个记号。",
    doneTitle: "空白页还有余地",
    doneDescription: "我先给船上的人带一份。谁走过了，回来给这一页添个记号。",
    motives: {
      dataset_topn_functions: "旅行计划需要不同长度的国家数据报告；用参数控制Top N，按实际数据聚合排序而非写死名单。",
    },
    scenes: [
      {
        anchor: "dataset_topn_functions", title: "旅人不都去同一个地方", requires: [],
        lines: [
          ["旅人", "我到岸站后还想去温室。有的人只来领货，走的是另一条道。"],
          ["小灯", "路册留几页空的吧。常走的先排好，新地点以后还能加。"],
        ],
      },
      {
        anchor: "dataset_topn_functions", title: "空白页还有余地", requires: ["章末"],
        lines: [
          ["旅人", "现在去温室和去补给棚都能单独找。岛上再开新站，也有地方记。"],
          ["档案员", "我先给船上的人带一份。谁走过了，回来给这一页添个记号。"],
        ],
      },
    ],
  },
];
