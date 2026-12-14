import type { ChapterStory } from '../../shared/world.js';

export const stories31: ChapterStory[] = [
  {
    id: "text_layout", number: 31,
    title: "折起来才看得见", place: "岸站资料室",
    open: "岸站的旧船票找到了，整本垫在资料室的桌脚下。小禾伸手一抽，桌子一歪，满桌的铅笔都朝她滚了过去。",
    description: "替夜班排好便条。折起来时，换班的时辰得露在外面。",
    after: "你照着折痕把票一合，举到灯前。隔着薄薄两层纸，那行断掉的字终于能念完了：“末班开过，灯留给晚归的人。”",
    doneTitle: "晚归的人",
    doneDescription: "票根背面印着两个站名，去旧册架上找一找。",
    motives: {
      string_literals: "夜班要照着便条交班。引号和换行都得跟原件一样。",
      format_styles: "把地点和时辰填进便条里，试试还有哪几种写法。",
      string_unpack: "把这行字拆开，分给大家一起认。",
      string_steps: "隔几个字取一个，看看船票对折后能读出什么。",
    },
    outcomes: {
      string_literals: "便条上的引号一个没少，换行也在原处。",
      format_styles: "地点和时辰正好填进了空格。",
      string_unpack: "纸带拆开了，每人手里都有一段。",
      string_steps: "末行那几个字也对上了。",
    },
    scenes: [
      {
        anchor: "string_literals", title: "桌子晃了一下", requires: [],
        lines: [
          ["小禾", "快，接一下！红的那支，别让它滚进地板缝里！"],
          ["小灯", "接住了。你先别松手，我拿什么垫上？"],
          ["小禾", "我兜里有块垫木。左边，不对，你的右边。"],
        ],
      },
      {
        anchor: "format_styles", title: "折痕", requires: ["string_literals"],
        lines: [
          ["小禾", "这一本票，怎么每张都从字中间折过去？"],
          ["师傅", "你把两边对齐了，举起来，冲着灯。纸薄，两面的字都能看见。"],
        ],
      },
      {
        anchor: "string_steps", title: "灯留给谁", requires: ["章末"],
        lines: [
          ["小禾", "“晚归的人”……都赶不上末班船了，留灯还有什么用？"],
          ["小灯", "昨天你走到桥头，看见灯亮了，后来呢？"],
          ["小禾", "后来我就把提灯吹了。那一小段路我最怕踩空，有它照着，看得可清楚了。"],
        ],
      },
    ],
  },
  {
    id: "text_search", number: 32,
    title: "一站两个名字", place: "岸站资料室",
    open: "“西渡”“西渡口”，旧册上各占了一行。小禾凑过来看了看，在嘴里念了两遍，说这两个名字她都不常听见。",
    description: "查查地名写法，找出旧册里同一站的几条记录。",
    after: "你翻到通桥那天。昨天的“西渡”成了今天的“溪桥”。过河的人还往下记，连页都没另起。",
    doneTitle: "换了招牌的渡口",
    doneDescription: "还有几页旧纸在檐下晾着，昨晚刚从水里捞上来。",
    motives: {
      text_case_methods: "把大小写理齐，再核对两块站牌。",
      count_and_edges: "数一数地名出现几回，再看它写在开头还是结尾。",
      find_and_index: "找出站名的位置，也试试查一个册上没有的名字。",
      tab_columns: "按制表位对齐各栏，别把站名读到了隔壁去。",
    },
    outcomes: {
      text_case_methods: "把大小写改成一样，两块站牌上的字就对上了。",
      count_and_edges: "你数过了各处的站名，连开头和结尾也没漏。",
      find_and_index: "你把找到的站名标在页边，没找到的另记了一行。",
      tab_columns: "三栏对齐了，站名和右边的日期一一对上。",
    },
    scenes: [
      {
        anchor: "text_case_methods", title: "西边儿", requires: [],
        lines: [
          ["档案员", "你说的那个“西边儿”，写哪个“边”？我这儿查不着。"],
          ["小禾", "就东西南北的西，旁边的边。您去我家那条街问路，得这么问。"],
          ["小禾", "您说西渡口，人家还以为您要去坐船呢。"],
        ],
      },
      {
        anchor: "count_and_edges", title: "同一枚印", requires: ["text_case_methods"],
        lines: [
          ["档案员", "把这两页的右下角凑到一块儿。看见没，两枚印都缺了一小块。"],
          ["小灯", "连缺的地方都一样。那就用的是同一个章？"],
          ["档案员", "嗯。查查这枚章用到哪天，没准儿能找到改名那一页。"],
        ],
      },
      {
        anchor: "tab_columns", title: "改名那天", requires: ["章末"],
        lines: [
          ["档案员", "这页写着呢，夜里最后一班船靠岸，第二天一早，桥就通了。"],
          ["小禾", "我奶奶说她那天来回走了七八趟。守桥的人还帮她找了半天，以为她掉了什么东西。"],
          ["小禾", "她哪儿掉东西了呀。她就是想过就能过了，高兴。"],
        ],
      },
    ],
  },
  {
    id: "text_classification", number: 33,
    title: "晾衣绳上的地址", place: "岸站资料室",
    open: "檐下牵着几根晾衣绳，湿纸一张挨着一张。小禾弯腰从绳下钻过去，突然又退了回来，仰起脸盯着其中一张。",
    description: "雨把门牌号和旁边的字泡到了一起。帮小禾认清楚，抄下完整的地址。",
    after: "地址底下的小字洇成了一团。等纸干透，你才辨出来：“若过了时辰还没消息，就到这里敲门。”末尾还有个歪歪的“禾”字。",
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
          ["小禾", "这不是我家吗？你看，这个七底下还带一横。"],
          ["档案员", "慢着，别揭！湿纸一扯就破了。我把绳子放低些，你站着看。"],
        ],
      },
      {
        anchor: "numeric_unicode", title: "衣夹底下", requires: ["letter_predicates"],
        lines: [
          ["小禾", "后头这个是一吧？可我家门牌上没这个一啊。"],
          ["小灯", "我托着纸，你把夹子往旁边推一点。"],
          ["小禾", "哦，底下还有个弯儿。差点抄错了。"],
        ],
      },
      {
        anchor: "join_strip_replace", title: "歪歪扭扭的禾", requires: ["章末"],
        lines: [
          ["档案员", "这儿还签了个“禾”。你写的？"],
          ["小禾", "我奶奶写的。她给我缝了个书包，怕我拿混了，在上头也绣了这么个禾字。"],
          ["小禾", "你看，最后这一捺，能拖到别人家门口去。"],
        ],
      },
    ],
  },
  {
    id: "list_mutation_methods", number: 34,
    title: "末班车的空位", place: "推车编排场",
    open: "晚车刚进场，就跟要出门的头一辆顶在了一起。车夫们忙着腾地方。你注意到，每辆车上最后一格都空着，没人往里放东西。",
    description: "理顺车队，留心迟到的车和卸空的车架。",
    after: "车夫掀开最后一格的底板。底下藏着一摞过桥条，裹了两层布，一张都没淋湿。",
    doneTitle: "最后一格装什么",
    doneDescription: "每晚收车后，都得有人把过桥条送到装订间。今天你们替车夫跑一趟。",
    motives: {
      list_construction: "照车场里的顺序把车排成一列。空车架也算一辆。",
      list_star_and_step: "先找出头尾两辆，再隔着数一数中间的车。",
      insert_and_pop: "把晚车插到它该停的位置，再取出要出发的车。",
      list_delete_clear: "有的车得单独撤走，有的得整排清空。",
      list_copy_alias: "给调度员抄一份车单。他改他的，你手上得留着原件。",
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
          ["师傅", "小灯，往前坐一格，最后那块板我待会儿得掀开。"],
          ["小灯", "底下还装东西了？刚才抬车的时候我都没瞧见。"],
          ["师傅", "你过来摸摸，靠里有个拉环。"],
        ],
      },
      {
        anchor: "list_star_and_step", title: "车过桥头", requires: ["list_construction"],
        lines: [
          ["师傅", "过桥收了条子，替我拿布包好。昨天淋湿的那一批，今天都还在晾呢。"],
          ["小禾", "我奶奶也托你们捎过条子吗？"],
          ["师傅", "那可多了。每回我还没把车停稳，她就来帮我垫车轮了。"],
        ],
      },
      {
        anchor: "list_copy_alias", title: "薄薄一摞", requires: ["章末"],
        lines: [
          ["师傅", "数齐了没有？夹缝里也掏掏，纸薄，容易滑进去。"],
          ["小灯", "掏过了，十一张。我又对了一遍，跟尼摩昨天收到的人数一样。"],
        ],
      },
    ],
  },
  {
    id: "list_analysis_methods", number: 35,
    title: "装订线下的名字", place: "回信装订间",
    open: "装订间里摆着四篮过桥条。巡查员把纸墩齐，腾出手来摸锥子。小禾一眼看见，最上面两张写着同一个名字。",
    description: "把四摞纸合成一册，查查重名的两张分别排在哪儿。",
    after: "一张写着“去”，一张写着“回”。小禾把纸条两两配好，分摊在桌上。摊到最后，她手里还留着一张。",
    doneTitle: "单出来的一页",
    doneDescription: "旧路册就收在定稿室。去翻翻看，剩下那张会不会夹在书页里。",
    motives: {
      list_join_methods: "把几篮纸接成一列，留意整篮加进去和逐张添进去的区别。",
      list_count_index: "这个名字一共出现几次？第一次在哪儿？",
      list_inplace_order: "就在原来的单子上排好，再倒过来读一遍。",
      median_partition: "从正中分开。碰到单出来的一张，先找准它的位置。",
    },
    outcomes: {
      list_join_methods: "四只篮子空了，过桥条按顺序摊在桌上。",
      list_count_index: "你数过那个人的名字，还找到了他头一次过桥的记录。",
      list_inplace_order: "把排好的单子倒过来，回程的记录就到了前面。",
      median_partition: "两叠纸中间，多出来的那张露出了一截白边。",
    },
    scenes: [
      {
        anchor: "list_join_methods", title: "锥子停在半空", requires: [],
        lines: [
          ["巡查员", "怎么连着抄了两张？我抽掉一张再订吧。"],
          ["小禾", "等等，翻个面给我看看。这两支箭头指的可不是一边。"],
        ],
      },
      {
        anchor: "list_count_index", title: "去和回", requires: ["list_join_methods"],
        lines: [
          ["巡查员", "一张是天黑前，一张是天黑后。他一晚上跑两趟做什么？"],
          ["小灯", "要是天黑前过去吃饭，吃完了再回来呢？"],
          ["巡查员", "还真是。来，你念名字，我给他们一张去的配一张回的。"],
        ],
      },
      {
        anchor: "median_partition", title: "手里还剩一张", requires: ["章末"],
        lines: [
          ["巡查员", "剩下的是谁？我去翻翻前一天的。"],
          ["小禾", "没名字。你看，上头就这么一个小方框。"],
          ["小禾", "你那儿以前收过这样的条子吗？"],
        ],
      },
    ],
  },
];
