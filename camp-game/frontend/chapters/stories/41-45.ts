import type { ChapterStory } from '../../shared/world.js';

export const stories41: ChapterStory[] = [
  {
    id: "loop_boundaries", number: 41,
    title: "桥头还差七步", place: "路册试走场",
    open: "路册写着“到桥头为止”。阿岚在桥头站了片刻，忽然提起裤脚，沿着一溜被水磨亮的石头走了下去。",
    description: "沿岸灯走一遍。中途折返和走完全程要分开记。",
    after: "七步。第七步正踩在矮屋的门槛上。钥匙一拧，屋里那盏旧船灯晃了晃，墙上晃着十来个人影。",
    doneTitle: "七步以外",
    doneDescription: "屋里有一排挂过河条的钩子，最矮那只松动了。",
    motives: {
      while_control_else: "走到该停的地方就停。记清是中途退出，还是自然走完。",
      for_iterable_shapes: "手里是路牌、站名或整张路单，都试着逐项走一遍。",
      range_directions: "把上坡、下坡各数一次，别把最后一级落下。",
      loop_filter_reverse: "略过不能落脚的地方，再倒着看看回程的路。",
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
          ["阿岚", "到桥头为止。然后呢？"],
          ["小灯", "然后我就站在这里了。这本书没写接下来的事。"],
        ],
      },
      {
        anchor: "for_iterable_shapes", title: "一道鞋印", requires: ["while_control_else"],
        lines: [
          ["阿岚", "石头上有脚印，脚尖朝下。"],
          ["巡查员", "退潮才露得出来。你靠里走，外头滑。"],
        ],
      },
      {
        anchor: "loop_filter_reverse", title: "矮屋开门", requires: ["章末"],
        lines: [
          ["阿岚", "哪来这么多人？"],
          ["小灯", "你有三个影子，我有四个。屋里还挂着好几面旧镜子呢。"],
        ],
      },
    ],
  },
  {
    id: "function_contracts", number: 42,
    title: "最矮的钩子", place: "握柄定制铺",
    open: "一排挂钩有高有低。最矮那只快掉了，师傅俯身去拧，手肘却总撞在墙上。",
    description: "做一把握得住、拐得过弯的工具，把矮钩安稳。",
    after: "钩子钉牢了。小灯伸手一试，正好够着。钩下露出一小片浅色的木头，像是从前贴过什么。",
    doneTitle: "一小块没晒黑的木头",
    doneDescription: "借旧物清单看看，矮钩上原先挂的是什么。",
    motives: {
      function_return_types: "拿同一把工具试两次，看它交回来的东西是什么类型。",
      function_argument_binding: "按位置装和按名字装，都得把零件装对。",
      function_varargs: "来几件零件就接几件，别把数量写死。",
      function_kwargs: "要改的地方各有名字。谁提了要求，就按哪一项调。",
    },
    outcomes: {
      function_return_types: "工具交回来的东西有了明确的用处。",
      function_argument_binding: "从哪边上手，零件都能各就各位。",
      function_varargs: "多来一把螺丝，托盘也接住了。",
      function_kwargs: "小禾点名要改的地方，师傅都照办了。",
    },
    scenes: [
      {
        anchor: "function_return_types", title: "谁用这把工具", requires: [],
        lines: [
          ["师傅", "我这只手攥上去正好。小禾一攥，能转半圈。"],
          ["小灯", "我试过了。我得抱着它转。"],
        ],
      },
      {
        anchor: "function_argument_binding", title: "手小也有手小的好处", requires: ["function_return_types"],
        lines: [
          ["师傅", "我够不着那颗钉子。"],
          ["阿岚", "往旁边让一让。小灯，你来。"],
        ],
      },
      {
        anchor: "function_kwargs", title: "钩子下的印子", requires: ["章末"],
        lines: [
          ["师傅", "这印子，也就一张小名片那么大。"],
          ["小灯", "没准儿原来写着“请勿悬挂师傅”。"],
        ],
      },
    ],
  },
  {
    id: "collection_function_design", number: 43,
    title: "借一本不能带走的账", place: "借阅修配台",
    open: "档案员肯借清单，条件是书不能出门。小禾坐在门槛上，膝盖朝外，手里的本子朝里。",
    description: "给船上抄一份物资单，原件留在屋里报库存。",
    after: "屋里旧物有灯一盏，镜子四面，钩子十二只，姓名牌十一块。档案员往下指：“还有一块没刻字。”",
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
          ["小禾", "我这样坐，书就没出门，对吧？"],
          ["档案员", "算你有理。墨水可别洒我门槛上。"],
        ],
      },
      {
        anchor: "collection_edit_function", title: "抄到一半", requires: ["collection_function_contract"],
        lines: [
          ["小禾", "一盏灯，四面镜子。难怪昨晚屋里那么亮。"],
          ["小灯", "还有十二只钩子。我摸过，最矮那只特别结实。"],
        ],
      },
      {
        anchor: "collection_edit_function", title: "末尾一行小字", requires: ["章末"],
        lines: [
          ["档案员", "还有一块白牌，没刻名。每年都要换一块新的。"],
          ["小禾", "怪了。谁都不用，怎么还年年换？"],
        ],
      },
    ],
  },
  {
    id: "numerical_function_design", number: 44,
    title: "坡上看见几盏灯", place: "坡地计算棚",
    open: "气象员在坡上支了三脚架。他想知道雾大的时候，从海上能不能看见西渡口那盏小灯。",
    description: "帮忙算一算，哪里能看见灯，哪一段会被山坡挡住。",
    after: "你退到坡下，灯看不见了。再走两步，远处一闪，竟是那块白牌把光反了回来。",
    doneTitle: "海面上那一点白",
    doneDescription: "过路的旅人也见过这点光。听听他怎么说。",
    motives: {
      factorial_prime_functions: "把阶乘和素数分开验算，小数目也值得试一试。",
      quadratic_function: "沿坡画条曲线，算出它和地面能碰上几回。",
      statistics_functions: "几组测量值放到一起，看看中间落在哪儿，彼此差多远。",
    },
    outcomes: {
      factorial_prime_functions: "两道整数题各有了答案，气象员收起了算草纸。",
      quadratic_function: "曲线落到纸上，和地面相交的地方找到了。",
      statistics_functions: "几组测量值放在一块儿，坡上哪段最陡一眼就能看出。",
    },
    scenes: [
      {
        anchor: "factorial_prime_functions", title: "两盏小灯", requires: [],
        lines: [
          ["气象员", "从我这儿往下看，你和桥下那盏灯差不多亮。"],
          ["小灯", "那我闭上眼。您再量一回。"],
        ],
      },
      {
        anchor: "quadratic_function", title: "半坡没了光", requires: ["factorial_prime_functions"],
        lines: [
          ["气象员", "这一段看不见。"],
          ["师傅", "您再蹲低点。坐在小船上的人，可没您站得高。"],
        ],
      },
      {
        anchor: "statistics_functions", title: "意外的一闪", requires: ["章末"],
        lines: [
          ["气象员", "亮了！你刚才眨眼了？"],
          ["小灯", "没有。是门开了，白牌在风里转了个面。"],
        ],
      },
    ],
  },
  {
    id: "dataset_function_reports", number: 45,
    title: "路册的空白页", place: "远行资料亭",
    open: "一位旅人把路册摊得老远，拿笔在末页画了条歪歪扭扭的线。他说有一年夜里，他就是沿着这点白光游回来的。",
    description: "照来人的去处找几条合适的路，留出地方让他们自己画。",
    after: "旅人画完海上的路，在终点添了只光脚丫。那年他丢了鞋，脚底板上全是碎贝壳。有人背他走完了最后七步。",
    doneTitle: "光脚上岸的人",
    doneDescription: "工具库里有条那晚用过的旧绳。旅人想再看一眼。",
    motives: {
      dataset_topn_functions: "按来人的条件挑出排在前面的几条记录。换个数目、换份资料也得查得着。",
    },
    outcomes: {
      dataset_topn_functions: "旅人挑走了合适的几条路，末页还留着一片空白。",
    },
    scenes: [
      {
        anchor: "dataset_topn_functions", title: "一条水路", requires: [],
        lines: [
          ["旅人", "你看我画的这条，地图上准没有。"],
          ["小灯", "这是从海里上来的？"],
          ["旅人", "是啊。坐的船散了架，总不能等它自己拼回去。"],
        ],
      },
      {
        anchor: "dataset_topn_functions", title: "空白页的用处", requires: ["章末"],
        lines: [
          ["旅人", "那天没人知道我要来。门一开，倒有人说，等你好久了。"],
          ["档案员", "这句也写下来吧。旁边还有地方。"],
        ],
      },
    ],
  },
];
