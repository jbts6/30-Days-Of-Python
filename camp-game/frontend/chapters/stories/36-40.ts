import type { ChapterStory } from '../../shared/world.js';

export const stories36: ChapterStory[] = [
  {
    id: "tuple_operations", number: 36,
    title: "没人敢擦的那条线", place: "路册定稿室",
    open: "档案员从石柜里抱出一卷旧图。纸还潮着，卷边怎么也压不平。你按住溪桥那一角，手指底下正好露出半个方框。",
    description: "照原图另誊一份。要添记号，添在新图上。",
    after: "旧图换了好几版，那间小屋始终画在原来的位置。你把过桥条上的小方框搁在一旁，两个方框一般大，左下角都多出一小截线。",
    doneTitle: "桥下有间屋",
    doneDescription: "站在桥上看不到小屋。去物资棚问问，怎么从河滩绕过去。",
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
          ["档案员", "瞧这纸，桥名刮了三回，都快刮穿了。边上那条细线倒没人动过。"],
          ["小灯", "我把这儿压平一点……是个方框！跟小禾手里那张条子上的一样。"],
        ],
      },
      {
        anchor: "tuple_unpack_delete", title: "纸背透出一个角", requires: ["tuple_methods"],
        lines: [
          ["档案员", "你站到窗前来。这条道从桥边下去，拐个弯就没了。"],
          ["旅人", "没画错。路绕到了桥底下，你得从河滩上才能看见。"],
        ],
      },
      {
        anchor: "tuple_unpack_delete", title: "蹲下才看得见", requires: ["章末"],
        lines: [
          ["档案员", "你说这方框是间屋子？我天天从那儿走，怎么从来没见过？"],
          ["旅人", "你从桥上走，当然看不见。我小时候常蹲在那间屋的窗户底下钓鱼。"],
          ["旅人", "一到饭点儿，里头的人就敲窗户撵我。说再不回去，我妈又得沿河找。"],
        ],
      },
    ],
  },
  {
    id: "set_method_operations", number: 37,
    title: "两份行李", place: "汇合处物资棚",
    open: "阿岚要沿河滩去，巡查员打算从桥的另一头下去。两人各念了一遍行李单，念到一半，同时伸手去摘墙上那捆绳子。",
    description: "摊开两张单子，看看哪些能合用，哪些得多找一份。",
    after: "两队人在桥下碰了头。屋门上挂着把锁。小灯钻到窗台底下，替你念出了一行浅浅的刻字：“钥匙随指南针借出。”",
    doneTitle: "钥匙借给谁了",
    doneDescription: "去借还室看看指南针的木槽。",
    motives: {
      set_lifecycle: "从空包开始装。装过的东西不用再拿一份。",
      set_union_intersection: "把两张单子合在一起，再找出两边都要的东西。",
      set_relations_differences: "对着清单翻一遍包，还缺哪几样？",
      unique_word_kinds: "路上的告示写了好长一段。数数一共用了多少种词。",
    },
    outcomes: {
      set_lifecycle: "每样东西只装了一份。",
      set_union_intersection: "两张行李单并排放好，合用的几件摆到了中间。",
      set_relations_differences: "缺的那几样，巡查员拿笔打了个圈。",
      unique_word_kinds: "路牌上有多少种词，小灯一口气数完了。",
    },
    scenes: [
      {
        anchor: "set_lifecycle", title: "各走一边", requires: [],
        lines: [
          ["阿岚", "你从桥上过，带绳子干什么？"],
          ["巡查员", "到了那头得顺着石坡往下爬。你沿河走，倒要绳子干什么？"],
          ["阿岚", "上回你从那儿下来，一脚踩掉半块石头。你忘啦？我得在底下给你拽着。"],
        ],
      },
      {
        anchor: "set_union_intersection", title: "同一捆绳", requires: ["set_lifecycle"],
        lines: [
          ["巡查员", "那我带上去，拴好这一头，再把另一头放下来。"],
          ["小禾", "行，我在下面接着。你先扔绳子，听见我喊了再往下走啊。"],
        ],
      },
      {
        anchor: "unique_word_kinds", title: "窗台底下", requires: ["章末"],
        lines: [
          ["阿岚", "白跑一趟。借钥匙还得回去找管指南针的人，谁能想得到？"],
          ["小灯", "我认得放指南针的那个木架。咱们从河滩走吧，回去不用爬坡。"],
        ],
      },
    ],
  },
  {
    id: "dictionary_mutation", number: 38,
    title: "空着的木槽", place: "器具借还室",
    open: "借还室里，放指南针的圆槽空着。小禾踮起脚往里摸，摸出一只旧火柴盒。她凑到耳边晃了晃，没响。",
    description: "查借还簿。东西不在架上，借用人的名字也许还在。",
    after: "指南针昨天还了，钥匙却没还。借用人那栏只写了“末班”。小禾翻过火柴盒，从盒底捻下一小截红毛线。",
    doneTitle: "借用人叫末班",
    doneDescription: "去拿昨天的借还簿。看看昨天来借东西的，是不是也叫“末班”。",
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
          ["小禾", "我奶奶也这么装钥匙。盒里塞团棉花，我背着书包怎么跑都不响。"],
          ["档案员", "你抽开看看，棉花底下呢？"],
          ["小禾", "空的。连个钥匙印儿都没了。"],
        ],
      },
      {
        anchor: "dictionary_get_membership", title: "一物两借", requires: ["dictionary_record"],
        lines: [
          ["档案员", "指南针昨天就交回来了。钥匙……这格怎么空着？"],
          ["小灯", "您把本子斜过来一点，让我看看有没有擦过的印子。"],
          ["小灯", "没有。这一格没写过字。"],
        ],
      },
      {
        anchor: "dictionary_popitem_clear", title: "一个怪名字", requires: ["章末"],
        lines: [
          ["小禾", "借东西不用写名字的吗？怎么就填了个“末班”？"],
          ["档案员", "我明明记得自己写了名字的。麻烦你把昨天那本递给我，我查查是谁来还的指南针。"],
        ],
      },
    ],
  },
  {
    id: "dictionary_views_copy", number: 39,
    title: "昨天也跟着变了", place: "双册核对台",
    open: "档案员在今天的借还簿上改了个名字，再翻昨天那本，昨天的名字竟然也跟着变了。小灯赶紧伸手，按住了前天那一页。",
    description: "把昨天的记录单独存好。今天换了人，昨天的名字也得留在原处。",
    after: "三天的记录终于能分开看了。昨天是车夫，前天是个洗衣裳的姑娘。小禾顺着“末班”那一栏往前查，一天一个名字。",
    doneTitle: "末班原来是个差事",
    doneDescription: "门廊下有张轮班表。瞧瞧今晚轮到谁。",
    motives: {
      dictionary_views: "改一笔原簿，看看之前取出来的那几栏会不会跟着变。",
      dictionary_shallow_copy: "抄一份旧簿，再看看夹在里面的小单子，是另抄的还是跟原簿共用的。",
    },
    outcomes: {
      dictionary_views: "今天改过的那行，隔页也能看见了。",
      dictionary_shallow_copy: "副本另装了一袋，共用的夹页也找着了。",
    },
    scenes: [
      {
        anchor: "dictionary_views", title: "按住前天", requires: [],
        lines: [
          ["档案员", "小灯，把手抬一下，我得看清前天那一栏。"],
          ["小灯", "等我把名字念给小禾，她好歹能记下来一个。您一动笔，它又得变了。"],
        ],
      },
      {
        anchor: "dictionary_shallow_copy", title: "隔页的字", requires: ["dictionary_views"],
        lines: [
          ["档案员", "你看，两本簿子是分开了，里头夹的这张单子，咱们抄来抄去用的还是同一张。"],
          ["小禾", "啊，难怪我前天来问，您一口咬定是个洗衣裳的姑娘。"],
          ["档案员", "昨天你来问，我又说是个赶车的。叫你白跑了两趟。"],
        ],
      },
      {
        anchor: "dictionary_shallow_copy", title: "昨晚的末班", requires: ["章末"],
        lines: [
          ["档案员", "再往前还有教书的、打鱼的。看来是轮到谁值末班，钥匙就交给谁。"],
          ["小灯", "那咱们找今晚值班的去。他总得知道钥匙现在在哪儿吧？"],
        ],
      },
    ],
  },
  {
    id: "guarded_records", number: 40,
    title: "轮到谁等门", place: "门廊登记岗",
    open: "门廊下站满了躲雨的人。巡查员踮起脚摘下轮班表，纸角叫雨水泡烂了，正好缺了今晚值班人的半个名字。",
    description: "核准登记卡，只补能认准的那一格。",
    after: "旅人从领口拉出一根红毛线，线头拴着把钥匙。“今晚我得等到最后一个人过桥。你们要不要一起去？”",
    doneTitle: "今晚轮到他",
    doneDescription: "跟旅人去溪桥。过了桥头，还得往下走到岸灯底下。",
    motives: {
      guarded_collection_update: "先认清是哪种登记卡、要补哪一格。要是对不上，就别往原件上写。",
    },
    outcomes: {
      guarded_collection_update: "登记卡补好了。没破的那几张还在原位。",
    },
    scenes: [
      {
        anchor: "guarded_collection_update", title: "一角纸", requires: [],
        lines: [
          ["巡查员", "谁看见昨晚收车那位了？得问问他，钥匙交给了谁。"],
          ["小灯", "您把纸翻过来试试。有人签字的时候太用劲儿，把底下这张也划出印子了。"],
          ["巡查员", "还真有。借个亮，大家往旁边让一让。"],
        ],
      },
      {
        anchor: "guarded_collection_update", title: "红线上的钥匙", requires: ["章末"],
        lines: [
          ["巡查员", "原来是你！我们在里头喊了半天，你也不应一声。"],
          ["旅人", "我在外头答了三回。你听，这么大雨，别说隔着一扇门了。"],
          ["旅人", "来，都往里站站，我给你们看样东西。"],
        ],
      },
    ],
  },
];
