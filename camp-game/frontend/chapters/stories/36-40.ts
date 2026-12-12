import type { ChapterStory } from '../../shared/world.js';

export const stories36: ChapterStory[] = [
  {
    id: "tuple_operations", number: 36,
    title: "没人敢擦的那条线", place: "路册定稿室",
    open: "石柜里有卷湿漉漉的旧图。溪桥画在渡船上面，桥头还留着个方框，和过桥条上的一模一样。",
    description: "照原图另誊一份。要添记号，添在新图上。",
    after: "方框在每一版图上都没挪过窝。旅人指指窗外：“那地方现在还有间屋子。矮，站在桥上看不见。”",
    doneTitle: "桥下有间屋",
    doneDescription: "想去桥下得走河滩。先到物资棚问问路。",
    motives: {
      tuple_methods: "在定稿上数数这个记号出现几次，第一次落在哪儿。",
      tuple_unpack_delete: "把路上的站点分开抄。草稿用完可以删，原件得留下。",
    },
    outcomes: {
      tuple_methods: "图上的方框都数过了，第一处就在桥边。",
      tuple_unpack_delete: "新笔迹全在草稿上。石柜里那卷图一点没改。",
    },
    scenes: [
      {
        anchor: "tuple_methods", title: "刮过的纸", requires: [],
        lines: [
          ["档案员", "桥名刮过三回。这一小块倒没人舍得碰。"],
          ["小灯", "不是污点。四条边，四个直角，画得比桥还仔细。"],
        ],
      },
      {
        anchor: "tuple_unpack_delete", title: "纸背透出一个角", requires: ["tuple_methods"],
        lines: [
          ["档案员", "你站这儿看，桥边有条路。"],
          ["旅人", "退两步才看得见。要是走到桥上，反倒瞧不着了。"],
        ],
      },
      {
        anchor: "tuple_unpack_delete", title: "蹲下才看得见", requires: ["章末"],
        lines: [
          ["档案员", "你确定桥下有间屋？"],
          ["旅人", "我小时候蹲在河滩上钓鱼。里头的人老嫌我把鱼钓走，催我回家吃饭。"],
        ],
      },
    ],
  },
  {
    id: "set_method_operations", number: 37,
    title: "两份行李", place: "汇合处物资棚",
    open: "阿岚打算沿河滩走。巡查员要从桥那头下去。两人报完要带的东西，都伸手去拿墙上的同一捆绳。",
    description: "摊开两张单子，看看哪些能合用，哪些得多找一份。",
    after: "两队在桥下碰头，门锁着。窗台底下一行浅浅的字：“钥匙随指南针借出。”",
    doneTitle: "钥匙借给谁了",
    doneDescription: "去借还室看看指南针的木槽。",
    motives: {
      set_lifecycle: "从空包开始，一样样装进去。已经有的别再添。",
      set_union_intersection: "两队合在一起要哪些东西？两边都要的又有哪些？",
      set_relations_differences: "对照行李和清单，找出还缺的那几种。",
      unique_word_kinds: "沿路告示写得长，数一数用了多少种不同的词。",
    },
    outcomes: {
      set_lifecycle: "重复装进包里的东西只占了一格。",
      set_union_intersection: "两张行李单并排放好，合用的几件摆到了中间。",
      set_relations_differences: "缺的那几样，巡查员拿笔打了个圈。",
      unique_word_kinds: "路牌上有多少种词，小灯一口气数完了。",
    },
    scenes: [
      {
        anchor: "set_lifecycle", title: "各走一边", requires: [],
        lines: [
          ["阿岚", "你走桥上，要绳子干吗？"],
          ["巡查员", "我下桥得用啊。你沿河滩走，又要它干吗？"],
          ["阿岚", "你下桥的时候，我得在底下拽着你啊。"],
        ],
      },
      {
        anchor: "set_union_intersection", title: "同一捆绳", requires: ["set_lifecycle"],
        lines: [
          ["巡查员", "明白了。这东西还真得两头都有人。"],
          ["小禾", "那就从桥上放下来。我替你们接着。"],
        ],
      },
      {
        anchor: "unique_word_kinds", title: "窗台底下", requires: ["章末"],
        lines: [
          ["阿岚", "借指南针还能搭把钥匙？"],
          ["小灯", "也可能是借钥匙的时候，怕人找不到回来那条路。"],
        ],
      },
    ],
  },
  {
    id: "dictionary_mutation", number: 38,
    title: "空着的木槽", place: "器具借还室",
    open: "指南针的槽里放了只空火柴盒。小禾说，奶奶从前出门，钥匙就爱搁在这种小盒子里。",
    description: "查借还簿。东西不在架上，借用人的名字也许还在。",
    after: "指南针还了，钥匙没还。借用人那栏写着“末班”。小禾把火柴盒翻了个身，盒底粘着根红毛线。",
    doneTitle: "借用人叫末班",
    doneDescription: "去找昨天的借还簿，对一对两天的名字。",
    motives: {
      dictionary_record: "把借出的东西、借用人和日期分栏记好。",
      dictionary_get_membership: "先看看有没有这一栏，再查里头写着什么。",
      dictionary_pop_del: "办完归还，取出该撤的那条记录，别误删旁边的。",
      dictionary_popitem_clear: "试验簿可以撤最后一笔，也可以整本清空。看清是哪本再动手。",
    },
    outcomes: {
      dictionary_record: "物件和借用人写进了同一张卡。",
      dictionary_get_membership: "有的栏空着，有的根本没填过，这下看得出来了。",
      dictionary_pop_del: "归还的那件销了账，另一件还记在簿上。",
      dictionary_popitem_clear: "试验簿腾空了。旧借条一张没碰。",
    },
    scenes: [
      {
        anchor: "dictionary_record", title: "一只空盒", requires: [],
        lines: [
          ["小禾", "我奶奶拿它装钥匙。塞团棉花，跑起来也不响。"],
          ["档案员", "这只可别扔。有时候东西还了，盒子还得拿来认人。"],
        ],
      },
      {
        anchor: "dictionary_get_membership", title: "一物两借", requires: ["dictionary_record"],
        lines: [
          ["档案员", "指南针昨天还的。钥匙那栏倒还空着。"],
          ["小灯", "我趴低点看看。嗯，没有擦过的印子。"],
        ],
      },
      {
        anchor: "dictionary_popitem_clear", title: "一个怪名字", requires: ["章末"],
        lines: [
          ["小禾", "“末班”也能借东西？这人姓末吗？"],
          ["档案员", "拿昨天那本来。我要是没记错，昨天他还姓别的。"],
        ],
      },
    ],
  },
  {
    id: "dictionary_views_copy", number: 39,
    title: "昨天也跟着变了", place: "双册核对台",
    open: "档案员当着你的面改了今天的借用人。再翻到昨天，昨天那人竟也改了姓。小灯伸手按住前天那一页。",
    description: "给昨天的记录留份不会跟着今天一起变的底稿。",
    after: "两页终于各管各的了。昨晚当“末班”的是个车夫，再往前是个洗衣裳的姑娘。夜夜换人。",
    doneTitle: "末班原来是个差事",
    doneDescription: "门廊下有张轮班表。瞧瞧今晚轮到谁。",
    motives: {
      dictionary_views: "留意原簿改过之后，先前取出的那几栏会不会跟着变。",
      dictionary_shallow_copy: "给旧簿留份副本，再查一查里头夹的小单子是否还连着原件。",
    },
    outcomes: {
      dictionary_views: "今天改过的那行，隔页也能看见了。",
      dictionary_shallow_copy: "副本另装了一袋，共用的夹页也找着了。",
    },
    scenes: [
      {
        anchor: "dictionary_views", title: "按住前天", requires: [],
        lines: [
          ["档案员", "你按着也没用。"],
          ["小灯", "我知道。可我两只手总得干点什么。"],
        ],
      },
      {
        anchor: "dictionary_shallow_copy", title: "隔页的字", requires: ["dictionary_views"],
        lines: [
          ["档案员", "你看，这一栏分开了，可这夹页还是共用的。"],
          ["小禾", "怪不得我问谁拿的钥匙，您天天给我一个新答案。"],
        ],
      },
      {
        anchor: "dictionary_shallow_copy", title: "昨晚的末班", requires: ["章末"],
        lines: [
          ["档案员", "洗衣裳的、赶车的、教书的。轮到谁，谁就拿钥匙。"],
          ["小灯", "好。总算有一个问题可以直接问人了。"],
        ],
      },
    ],
  },
  {
    id: "guarded_records", number: 40,
    title: "轮到谁等门", place: "门廊登记岗",
    open: "门廊下挤满了赶路的人。轮班表叫雨泡破一个角。巡查员取下它的时候，人人都伸长了脖子。",
    description: "核准登记卡，只补能认准的那一格。",
    after: "今晚的名字找到了。旅人从领口拉出一根红毛线，底下拴着把钥匙。他问：“你们愿意陪我等到最后一个人回来吗？”",
    doneTitle: "今晚轮到他",
    doneDescription: "跟他去溪桥。走到桥头还不算到，要下到岸灯底下。",
    motives: {
      guarded_collection_update: "看清卡片的格式和要改的那一格。条件不对，就让原件保持原样。",
    },
    outcomes: {
      guarded_collection_update: "登记卡补好了。没破的那几张还在原位。",
    },
    scenes: [
      {
        anchor: "guarded_collection_update", title: "一角纸", requires: [],
        lines: [
          ["巡查员", "都别挤。昨晚谁把钥匙交出去的？"],
          ["小灯", "先看看纸背。签字的时候，笔尖把纸划透了。"],
        ],
      },
      {
        anchor: "guarded_collection_update", title: "红线上的钥匙", requires: ["章末"],
        lines: [
          ["巡查员", "老兄，您倒是早说呀。"],
          ["旅人", "我喊了好几声“我在这儿”。你们一个劲儿问我，“末班在哪儿”？"],
        ],
      },
    ],
  },
];
