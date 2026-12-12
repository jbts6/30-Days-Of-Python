import type { ChapterStory } from '../../shared/world.js';

export const stories31: ChapterStory[] = [
  {
    id: "text_layout", number: 31,
    title: "折起来才看得见", place: "岸站资料室",
    open: "资料室的桌腿短了一截，底下垫着本旧票簿。小禾一抽，满桌铅笔纷纷向她滚来。",
    description: "替夜班排好便条。折起来时，换班的时辰得露在外面。",
    after: "顺着旧折痕合上船票，两行残字拼齐了：“末班开过，灯留给晚归的人。”",
    doneTitle: "晚归的人",
    doneDescription: "票根背面印着两个站名，去旧册架上找一找。",
    motives: {
      string_literals: "把换行和引号原样写进便条。",
      format_styles: "把地点和时辰填到各自的位置，试试不同的写法。",
      string_unpack: "拆开这行字，一人认领一段。",
      string_steps: "按指定的间隔取字，看看折在一起时能读出什么。",
    },
    outcomes: {
      string_literals: "便条上的引号一个没少，换行也在原处。",
      format_styles: "日期和地点印在了留好的空格里。",
      string_unpack: "纸带拆开了，每个人手里都有一段。",
      string_steps: "沿着折痕合起来，末行也读得清。",
    },
    scenes: [
      {
        anchor: "string_literals", title: "桌子晃了一下", requires: [],
        lines: [
          ["小禾", "接一下！左边，左边那支红的！"],
          ["小灯", "接住了六支。还有一支在你耳朵上。"],
        ],
      },
      {
        anchor: "format_styles", title: "折痕", requires: ["string_literals"],
        lines: [
          ["小禾", "这道折痕正压在字上，怎么人人都这么折？"],
          ["师傅", "夜里举着票对灯看，纸薄，会透字的。"],
        ],
      },
      {
        anchor: "string_steps", title: "灯留给谁", requires: ["章末"],
        lines: [
          ["小禾", "晚归的人。那时候回家晚，还能赶上船吗？"],
          ["小灯", "我不知道。不过有人肯留盏灯，我能走快一点。"],
        ],
      },
    ],
  },
  {
    id: "text_search", number: 32,
    title: "一站两个名字", place: "岸站资料室",
    open: "旧册上，西渡和西渡口各占一行。小禾说她家门口的站牌倒还有第三种写法：西边儿。",
    description: "查查地名写法，找出旧册里同一站的几条记录。",
    after: "同一个地点，前半本叫西渡，后半本叫溪桥。改名那天，过河的名册一页也没断。",
    doneTitle: "换了招牌的渡口",
    doneDescription: "去晾衣绳下看看。有一批旧纸昨夜才捞出来。",
    motives: {
      text_case_methods: "把大小写理齐，再核对两块站牌。",
      count_and_edges: "数一数地名出现几回，再看它写在开头还是结尾。",
      find_and_index: "找出站名的位置，也试试查一个册上没有的名字。",
      tab_columns: "按制表位对齐各栏，别把站名读到了隔壁去。",
    },
    outcomes: {
      text_case_methods: "几种大小写放到一起，原来是同一站。",
      count_and_edges: "抬头、落款和正文里的站名都点过了。",
      find_and_index: "查不到的名字也有了明确的答复。",
      tab_columns: "纸边一抖，三列站名齐刷刷排在了一起。",
    },
    scenes: [
      {
        anchor: "text_case_methods", title: "西边儿", requires: [],
        lines: [
          ["档案员", "库房里没有一个站名带儿字。"],
          ["小禾", "您到我家门口问问。叫西渡口，十个人里有九个不答应。"],
        ],
      },
      {
        anchor: "count_and_edges", title: "同一枚印", requires: ["text_case_methods"],
        lines: [
          ["档案员", "两行末尾都盖了同一枚章，右下角缺块肉。"],
          ["小灯", "这下好办了。名字会换，缺口总不能搬家吧。"],
        ],
      },
      {
        anchor: "tab_columns", title: "改名那天", requires: ["章末"],
        lines: [
          ["档案员", "头一天还在卖票，第二天桥就通了。"],
          ["小禾", "那我奶奶讲的是真的。开桥那天，她走过去又走回来，走到人家问她丢了什么。"],
        ],
      },
    ],
  },
  {
    id: "text_classification", number: 33,
    title: "晾衣绳上的地址", place: "岸站资料室",
    open: "湿纸一张挨一张挂在檐下。风一来，满院子都是扑簌簌的声音。小禾从中间挑出一张，纸上有她家的门牌。",
    description: "分清被雨泡在一起的字母和数字，誊一份地址。",
    after: "地址下面有一行小字：“若过了时辰还没消息，就到这里敲门。”墨水洇开了，末尾是个歪歪扭扭的禾字。",
    doneTitle: "小禾认出了笔迹",
    doneDescription: "纸张是跟着晚车送来的。去推车场问问车夫。",
    motives: {
      letter_predicates: "哪些是字母，哪些夹了别的符号？把模糊的字逐个认清。",
      numeric_unicode: "有些数字换了种写法。试试几种判断方法各认得哪些。",
      join_strip_replace: "去掉两头的污点，换掉错字，再把地址接起来。",
    },
    outcomes: {
      letter_predicates: "晾干的第一批纸上，字母和杂点分开了。",
      numeric_unicode: "门牌上的数字换了种写法，小禾也认出来了。",
      join_strip_replace: "碎纸拼回了完整的地址，夹子可以取下来了。",
    },
    scenes: [
      {
        anchor: "letter_predicates", title: "我家的门牌", requires: [],
        lines: [
          ["小禾", "这个七底下有一横。我们家只有一个人这么写。"],
          ["档案员", "别急着摘。纸还没干，扯破了就少一半。"],
        ],
      },
      {
        anchor: "numeric_unicode", title: "衣夹底下", requires: ["letter_predicates"],
        lines: [
          ["小禾", "刚才我还以为是个一。"],
          ["小灯", "你把夹子往旁边挪一点。瞧，多出个小拐弯。"],
        ],
      },
      {
        anchor: "join_strip_replace", title: "歪歪扭扭的禾", requires: ["章末"],
        lines: [
          ["档案员", "你的字？"],
          ["小禾", "我奶奶的。她给我缝书包，绣了个禾，最后一捺也这么长。"],
        ],
      },
    ],
  },
  {
    id: "list_mutation_methods", number: 34,
    title: "末班车的空位", place: "推车编排场",
    open: "推车出发前，车夫总把最后一格空着。今天迟来的那辆车倒先挤到了队头，谁也腾不出手来挪。",
    description: "理顺车队，留心迟到的车和卸空的车架。",
    after: "车夫拍拍空位底下的暗格。一天的过桥条都在里面，薄薄一摞，压着好些人回家的时辰。",
    doneTitle: "最后一格装什么",
    doneDescription: "送到装订间去。车夫说，每晚都有人收。",
    motives: {
      list_construction: "照着车场的样子建一列车队。空着的车架也算一辆。",
      list_star_and_step: "把头尾两辆单拎出来，再按间隔看中间的车。",
      insert_and_pop: "在该停的地方插进晚车，把要出发的车取出来。",
      list_delete_clear: "有的车要撤走，有的一整排都要腾空。",
      list_copy_alias: "给调度员抄份车单，别让他一改就改了你的原件。",
    },
    outcomes: {
      list_construction: "空车架也编进了车队，没落在场外。",
      list_star_and_step: "队头、队尾和中间那几辆都点到了。",
      insert_and_pop: "晚车插进了空位，头一辆车可以走了。",
      list_delete_clear: "该走的都走了，车场空出好大一块地。",
      list_copy_alias: "调度员改了手里的副本，你的车单纹丝没动。",
    },
    scenes: [
      {
        anchor: "list_construction", title: "空位不坐人", requires: [],
        lines: [
          ["师傅", "你倒挺会挑座儿。下来，这个位置留给赶不上车的。"],
          ["小灯", "可他要是赶不上，怎么坐？"],
        ],
      },
      {
        anchor: "list_star_and_step", title: "车过桥头", requires: ["list_construction"],
        lines: [
          ["师傅", "收车的时候顺道把条子带上。雨大，替我裹层布。"],
          ["小禾", "我奶奶也托过这趟车？"],
          ["师傅", "她呀，赶车的见了她，比见了钟还准时。"],
        ],
      },
      {
        anchor: "list_copy_alias", title: "薄薄一摞", requires: ["章末"],
        lines: [
          ["师傅", "过桥条都收齐了？"],
          ["小灯", "我数了两遍。十一张。跟尼摩收到的人数一样。"],
        ],
      },
    ],
  },
  {
    id: "list_analysis_methods", number: 35,
    title: "装订线下的名字", place: "回信装订间",
    open: "四个纸篮，只剩一根装订线。巡查员拿起锥子，却迟迟没往下扎。最上头两张纸，写了同一个名字。",
    description: "把四摞纸合成一册，查查重名的两张分别排在哪儿。",
    after: "一张写着“去”，一张写着“回”。小禾把纸页一对一对摊在桌上。到最后，手里还捏着一张。",
    doneTitle: "单出来的一页",
    doneDescription: "去定稿室翻翻老路册。也许还有半张夹在里面。",
    motives: {
      list_join_methods: "把几篮纸接成一列，留意整篮加进去和逐张添进去的区别。",
      list_count_index: "这个名字一共出现几次？第一次在哪儿？",
      list_inplace_order: "就在原来的单子上排好，再倒过来读一遍。",
      median_partition: "从正中分开。碰到单出来的一张，先找准它的位置。",
    },
    outcomes: {
      list_join_methods: "四只篮子空了，纸页全在桌上。",
      list_count_index: "重名那两张找出来了，头一张在上面。",
      list_inplace_order: "纸页翻过来，回程的人名排在了前面。",
      median_partition: "装订线落在中间，单出来的那张露出一截白边。",
    },
    scenes: [
      {
        anchor: "list_join_methods", title: "锥子停在半空", requires: [],
        lines: [
          ["巡查员", "这两张要是钉到一起，翻页就看不见底下那张了。"],
          ["小禾", "别扎。名字一样，背后的箭头可不一样。"],
        ],
      },
      {
        anchor: "list_count_index", title: "去和回", requires: ["list_join_methods"],
        lines: [
          ["巡查员", "天黑前一张，天黑后一张。他跑了两趟？"],
          ["小灯", "也可能，一趟是去，一趟是回。"],
        ],
      },
      {
        anchor: "median_partition", title: "手里还剩一张", requires: ["章末"],
        lines: [
          ["巡查员", "谁的？"],
          ["小禾", "没写名字。上头只画了个小小的方框。"],
        ],
      },
    ],
  },
];
