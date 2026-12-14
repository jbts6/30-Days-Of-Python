import type { ChapterStory } from '../../shared/world.js';

export const stories41: ChapterStory[] = [
  {
    id: "loop_boundaries", number: 41,
    title: "桥头还差七步", place: "路册试走场",
    open: "路册上最后四个字是“到桥头为止”。旅人已经走下了河滩，阿岚提起裤脚跟了上去。你这才看清，水边还有一溜石阶。",
    description: "沿岸灯走一遍。中途折返和走完全程要分开记。",
    after: "从桥头往下，刚好七步。你一脚跨上门槛，旅人的钥匙在锁眼里转了一圈。旧船灯晃了晃，墙上突然挤满了人影。",
    doneTitle: "七步以外",
    doneDescription: "屋里有一排挂过河条的钩子，最矮那只松动了。",
    motives: {
      while_control_else: "记下每趟是半路折返，还是一直走到了头。",
      for_iterable_shapes: "手里拿到的可能是一个站名，也可能是一整张路单。试试能不能逐项读出来。",
      range_directions: "上去、下来各数一遍台阶，别漏掉最后一级。",
      loop_filter_reverse: "跳过不能落脚的地方，再倒过来看一遍回程的路。",
    },
    outcomes: {
      while_control_else: "哪趟半道折回，哪趟走到头，脚印看得明明白白。",
      for_iterable_shapes: "换了一张路单，小灯照样能念完。",
      range_directions: "上下两趟的台阶数对上了。",
      loop_filter_reverse: "回头一看，滑石旁边恰好留了个空。",
    },
    scenes: [
      {
        anchor: "while_control_else", title: "地图的尽头", requires: [],
        lines: [
          ["阿岚", "小灯，怎么不走了？"],
          ["小灯", "我在找下一页。上次来咱们走的河滩，今天怎么从桥上下来？"],
          ["阿岚", "把书收起来吧。趁潮还没涨，跟着我的脚印走。"],
        ],
      },
      {
        anchor: "for_iterable_shapes", title: "一道鞋印", requires: ["while_control_else"],
        lines: [
          ["阿岚", "这儿有个湿鞋印。脚尖朝下，应该是旅人刚踩过的。"],
          ["巡查员", "靠里边走。外头那半块石头常年泡在水里，踩上去就打滑。"],
        ],
      },
      {
        anchor: "loop_filter_reverse", title: "矮屋开门", requires: ["章末"],
        lines: [
          ["阿岚", "嚯，屋里怎么这么多人！"],
          ["小灯", "阿岚，你举一下手。"],
          ["阿岚", "哎，那三个都跟着我动。"],
          ["小灯", "门背后还有一面镜子。刚才我差点跟自己打了个招呼。"],
        ],
      },
    ],
  },
  {
    id: "function_contracts", number: 42,
    title: "最矮的钩子", place: "握柄定制铺",
    open: "门边钉着一排高高低低的挂钩，最矮的那只一碰就晃。师傅跪下来拧螺丝，刚把手伸进去，手肘就磕在了墙上。",
    description: "把工具改得顺手些，让小灯能伸进去拧紧那只挂钩。",
    after: "小灯踮起来试了试，新拧紧的钩子正好够得着。它拨开底下的过河条，露出一小块长方形的白印。",
    doneTitle: "一小块没晒黑的木头",
    doneDescription: "借旧物清单看看，矮钩上原先挂的是什么。",
    motives: {
      function_return_types: "同一把工具用两次，看看每次返回的是什么类型。",
      function_argument_binding: "一次按位置装，一次按名字装，看看零件能不能装到同一个地方。",
      function_varargs: "零件有时一件，有时一把，来了多少就收多少。",
      function_kwargs: "要调的地方都有名字。别人点了哪几项，就只调那几项。",
    },
    outcomes: {
      function_return_types: "两次用下来，你认出了工具每次返回的类型。",
      function_argument_binding: "不管按位置还是按名字，零件都装对了。",
      function_varargs: "师傅又递来一把螺丝，这次托盘里全放下了。",
      function_kwargs: "小禾要改的那几处调好了，其他地方没动。",
    },
    scenes: [
      {
        anchor: "function_return_types", title: "谁用这把工具", requires: [],
        lines: [
          ["师傅", "你握握看。这个把儿我攥着刚好，小禾说她使不上劲。"],
          ["小灯", "我两只手合起来也差一点。能不能换个细的？"],
          ["师傅", "能。你别松手，我比着你的手量。"],
        ],
      },
      {
        anchor: "function_argument_binding", title: "手小也有手小的好处", requires: ["function_return_types"],
        lines: [
          ["师傅", "还是差这么一点儿。阿岚，你从那头看看，螺丝对上了吗？"],
          ["阿岚", "歪了。您往旁边让让，小灯这会儿正好能看见。"],
          ["阿岚", "小灯，你接过去试试。对，就这么拧。"],
        ],
      },
      {
        anchor: "function_kwargs", title: "钩子下的印子", requires: ["章末"],
        lines: [
          ["师傅", "怪了，别处的木头都晒深了，就钩子底下这一小块还白着。"],
          ["小灯", "有两个小钉眼。您看，跟上面那些姓名牌的钉眼一样远。"],
        ],
      },
    ],
  },
  {
    id: "collection_function_design", number: 43,
    title: "借一本不能带走的账", place: "借阅修配台",
    open: "档案员答应借旧物清单，只有一条，账本不能带出屋。小禾把凳子搬到门槛边，膝盖朝外，手里的书朝里。",
    description: "船上要一份物资单。把需要的内容抄给他们，屋里的账本还要接着用。",
    after: "一盏灯，四面镜子，十二只挂钩，十一块姓名牌。你刚要合上本子，档案员指给你看，装订线边上还有一行小字。",
    doneTitle: "第十二块牌",
    doneDescription: "牌子是从岸坡那头送来的。去问问测量的人。",
    motives: {
      collection_function_contract: "先看交来的清单合不合要求，再按约定交回结果。",
      collection_edit_function: "改动借来的那一份。合上本子时，原件还得和先前一样。",
    },
    outcomes: {
      collection_function_contract: "不合要求的单子挑出来了。",
      collection_edit_function: "借出去的副本改好了，原件还在门槛里头。",
    },
    scenes: [
      {
        anchor: "collection_function_contract", title: "门槛正中间", requires: [],
        lines: [
          ["小禾", "我坐这儿行吗？外头亮堂，书也没出门。"],
          ["档案员", "往里坐点，别硌着腿。等着，我给你拿块板子垫纸。"],
        ],
      },
      {
        anchor: "collection_edit_function", title: "抄到一半", requires: ["collection_function_contract"],
        lines: [
          ["小禾", "一盏灯，四面镜子。怪不得昨晚一开门，满屋子都是咱们。"],
          ["小灯", "下面写的是十二只钩子吗？"],
          ["小禾", "对啊。可是姓名牌……你帮我再数一遍。"],
        ],
      },
      {
        anchor: "collection_edit_function", title: "末尾一行小字", requires: ["章末"],
        lines: [
          ["档案员", "这儿还记了一块白牌，没刻名字。每年开春都得换一块新的。"],
          ["小禾", "这块又不用改名字，怎么年年换？"],
          ["档案员", "我只管收。牌子是岸坡上送来的，你们去问问做牌子的人。"],
        ],
      },
    ],
  },
  {
    id: "numerical_function_design", number: 44,
    title: "坡上看见几盏灯", place: "坡地计算棚",
    open: "气象员在岸坡上架好了望远镜，招呼你过来搭把手。他想知道，起雾的时候，坐在小船上的人还能不能看到桥下那盏灯。",
    description: "帮忙算一算，哪里能看见灯，哪一段会被山坡挡住。",
    after: "你退到坡脚，屋檐挡住了灯。又往后退了两步，一点白光从雾里闪出来。风把门边的白牌吹得转了个面，正好映着灯光。",
    doneTitle: "海面上那一点白",
    doneDescription: "过路的旅人也见过这点光。听听他怎么说。",
    motives: {
      factorial_prime_functions: "把阶乘和素数分开验算，小数目也值得试一试。",
      quadratic_function: "沿坡画条曲线，算出它和地面能碰上几回。",
      statistics_functions: "几组测量值放到一起，看看中间落在哪儿，彼此差多远。",
    },
    outcomes: {
      factorial_prime_functions: "气象员拿过两张草稿，核对了最小的几个数。",
      quadratic_function: "你在图上标出了曲线和地面相交的地方。",
      statistics_functions: "几次测量的中间值和相差的幅度都标在了图上。",
    },
    scenes: [
      {
        anchor: "factorial_prime_functions", title: "两盏小灯", requires: [],
        lines: [
          ["气象员", "底下怎么亮着两盏？昨天我来量，分明只有一盏。"],
          ["小灯", "靠左边那个是我。我躲到您身后，您再看一眼。"],
          ["气象员", "好，这回看准了。你先别动啊。"],
        ],
      },
      {
        anchor: "quadratic_function", title: "半坡没了光", requires: ["factorial_prime_functions"],
        lines: [
          ["气象员", "在我这儿，灯刚好能从屋檐底下露出来。"],
          ["师傅", "您蹲下试试。坐在船里，眼睛也就到这儿。"],
          ["气象员", "哎，这么一蹲，整盏灯都让屋檐挡住了。"],
        ],
      },
      {
        anchor: "statistics_functions", title: "意外的一闪", requires: ["章末"],
        lines: [
          ["气象员", "刚才又亮了一下。小灯，你出来了？"],
          ["小灯", "我还在您身后呢。您看门口，有块白牌在转。"],
          ["气象员", "等风再吹一阵。你盯着牌子，我看水面，咱们对一对。"],
        ],
      },
    ],
  },
  {
    id: "dataset_function_reports", number: 45,
    title: "路册的空白页", place: "远行资料亭",
    open: "一听说你们在量那点白光，旅人就借了支笔，把路册翻到最后一张空白页。他先画了条海岸线，又把笔尖移到了离岸很远的地方。",
    description: "照旅人要去的地方找几条路给他看。册子末尾那页空白，留给他自己画。",
    after: "旅人在岸边画了只光脚丫。“我的鞋叫浪卷走了。上岸踩了一脚碎贝壳，最后那七步，是人家背我上去的。”",
    doneTitle: "光脚上岸的人",
    doneDescription: "工具库里有条那晚用过的旧绳。旅人想再看一眼。",
    motives: {
      dataset_topn_functions: "按来人的要求筛一遍记录，只取排在前面的几条。换一份路册、换个条数，也得能查。",
    },
    outcomes: {
      dataset_topn_functions: "旅人挑走了合适的几条路，末页还留着一片空白。",
    },
    scenes: [
      {
        anchor: "dataset_topn_functions", title: "一条水路", requires: [],
        lines: [
          ["旅人", "差不多就是这儿，船散了架。我在水里转了好几圈，连哪边是岸都弄不清。"],
          ["小灯", "后来您看见那块白牌了？"],
          ["旅人", "一闪一闪的。我就朝那儿游。后来光没了，脚也能踩到底了。"],
        ],
      },
      {
        anchor: "dataset_topn_functions", title: "空白页的用处", requires: ["章末"],
        lines: [
          ["旅人", "那天连我自己都不知道会游到这儿。可门一开，你猜背我那人说什么？"],
          ["档案员", "说什么？"],
          ["旅人", "说，等你好久了。"],
          ["档案员", "这句话也写上吧。你画的那条路旁边，还有地方。"],
        ],
      },
    ],
  },
];
