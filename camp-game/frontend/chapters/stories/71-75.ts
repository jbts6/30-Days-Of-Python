import type { ChapterStory } from '../../shared/world.js';

export const stories71: ChapterStory[] = [
  {
    id: "complete_flask", number: 71,
    title: "来问路的船员", place: "来访服务亭",
    open: "“温室怎么走？”船员隔着栏杆朝小禾喊。小禾正忙着系缆绳，腾出一只手给他指了指路。等她直起腰，人已经走反了。",
    description: "让来领菜苗的人能在亭子里查路、填单。下回小禾两只手都忙着，也不怕指错了。",
    after: "船员抱着三盆苗又回到了服务亭。他把花盆往地上一搁，隔着窗户比画了几下，示意小禾出来看看。",
    doneTitle: "从外面看才对",
    doneDescription: "昨天有人在寄存处还了缆绳，今天来找那张回执。",
    motives: {
      flask_routes_templates: "要去温室的人和要去码头的人，看的可不是同一张图。用 Flask 路由把他们带到各自要找的页面。",
      flask_forms_layout: "替船员试填一张领苗单。漏填一栏时，他能看出来该补什么吗？",
      flask_production_delivery: "值夜的人得自己把服务开起来。启动后，换到访客这边试试能不能查路。",
    },
    outcomes: {
      flask_routes_templates: "你分别问了两个地方，窗口里换了两张图。",
      flask_forms_layout: "漏填的那一栏标了出来。小禾补好，重新递了进去。",
      flask_production_delivery: "船员自己查到了去温室的路。这回小禾连手里的绳子都没放下。",
    },
    scenes: [
      {
        anchor: "flask_routes_templates", title: "隔着栏杆", requires: [],
        lines: [
          ["小禾", "坏了，他往仓库去了。你快替我喊他一声！"],
          ["小灯", "我去追。过了栏杆往哪边？"],
          ["小禾", "左……等一下。你背朝海站好，往你右手边走。"],
        ],
      },
      {
        anchor: "flask_forms_layout", title: "换边站站", requires: ["flask_routes_templates"],
        lines: [
          ["小禾", "你坐里头，我去外面试试。我要三盆番茄苗，填在这儿？"],
          ["小灯", "对。你没写名字，刚才那张退回来了。"],
          ["小禾", "我看看。嗯，这么写我就知道漏哪儿了。"],
        ],
      },
      {
        anchor: "flask_production_delivery", title: "绿色的箭头", requires: ["章末"],
        onsite: "船员",
        lines: [
          ["船员", "刚才站外头，只看得见你在挥手。箭头贴这面玻璃上行吗？"],
          ["小禾", "你先别贴死。我走远两步看看。"],
          ["小禾", "行，就这儿！从船上下来一眼就能瞧见。"],
        ],
      },
    ],
  },
  {
    id: "complete_mongodb", number: 72,
    title: "绳子已经还了", place: "东岸寄存处",
    open: "船员把两只口袋都翻给档案员看了。几枚硬币，一截铅笔，没回执。“绳子我昨天下午就还了，你还帮我抬了一头。”",
    description: "昨天收了十七卷绳。把回执按编号存好，找出船员那一张。",
    after: "翻过那张回执，小禾又看见几行铅笔字：“灯我借走了。过了点我要是还没回来，麻烦摇一下铃。艾尔通。”",
    doneTitle: "借灯人的字条",
    doneDescription: "艾尔通回来了吗？去东岸服务站问问，有没有人捎话。",
    motives: {
      mongo_connect_documents: "把回执存进 MongoDB。船员下次再来，报个编号就能查。",
      mongo_filter_update: "改的是这一张。改完把旁边那张也找出来，看看有没有弄错。",
      mongo_delete_scope: "试填的那张可以删了。再查一遍它前后两张，别把客人的回执一块儿删了。",
    },
    outcomes: {
      mongo_connect_documents: "档案员念出编号，你找到了第一次存进去的那张回执。",
      mongo_filter_update: "更正的那一笔已经记下，其余两张还是原样。",
      mongo_delete_scope: "试填的回执查不到了。船员那张还在，连背面的字都留着。",
    },
    scenes: [
      {
        anchor: "mongo_connect_documents", title: "十七卷绳", requires: [],
        lines: [
          ["档案员", "昨天下午我收了十七卷绳。您那卷有没有补过？"],
          ["船员", "补过。靠头上那一截，我拿红线缠的。"],
          ["小灯", "有红线的在最底下。先别搬，我够得着那张签。"],
        ],
      },
      {
        anchor: "mongo_filter_update", title: "一张一张来", requires: ["mongo_connect_documents"],
        lines: [
          ["档案员", "找到编号了？念慢点，我试试能不能调出来。"],
          ["小禾", "等一下，我拿了两张。上面这张是我刚才试填的。"],
          ["档案员", "那张搁我手边吧。查完正好删掉，省得下回又拿错。"],
        ],
      },
      {
        anchor: "mongo_delete_scope", title: "纸背的铅笔字", requires: ["章末"],
        lines: [
          ["档案员", "这字我认得。艾尔通来借灯，没带纸，我随手给他翻了个面。"],
          ["小灯", "他让我们几点摇铃？"],
          ["档案员", "这个点早过了。你去问问桥下的人，我在这儿等着。"],
        ],
      },
    ],
  },
  {
    id: "complete_http", number: 73,
    title: "敲几下才算数", place: "东岸服务站",
    open: "船上来人领一箱淡水，手里攥着岸上给的回条。整张纸就一个“六”。他问：“我是在六号泊位等，还是六点钟再来？”",
    description: "船上有人想问还剩多少水，有人已经下了单。别让两拨人拿到同一张回条。",
    after: "淡水刚送上船，桥下也捎来了话：“人到了，正给我煮茶呢。”小禾赶紧跑去告诉等在寄存处的档案员。",
    doneTitle: "他在桥下煮茶",
    doneDescription: "寄存处快交班了。明早来取行李的人，拿的都是今晚开的票。",
    motives: {
      http_resource_contract: "对一对 HTTP 请求的地址和回信的状态码。先弄清问的是哪一单，办成了没有。",
      http_wire_headers: "把请求头、响应头和正文分开看。那个“六”到底写在哪一栏？",
      http_methods_lifecycle: "试着查单、交单、改单，再撤掉它。每一步该用什么方法，船上会收到什么答复？",
    },
    outcomes: {
      http_resource_contract: "回条上能看出是哪一单了，船员也知道该不该继续等。",
      http_wire_headers: "找到了。那个“六”旁边还有一行说明，刚才抄漏了。",
      http_methods_lifecycle: "领水单送到了库房。二号泊位有人来接那箱水了。",
    },
    scenes: [
      {
        anchor: "http_resource_contract", title: "一个六字", requires: [],
        lines: [
          ["巡查员", "六箱啊。他刚才问我库里还有多少水。"],
          ["小灯", "后来又托我带了句话，要领一箱。你收到了吗？"],
          ["巡查员", "没有。我还奇怪他怎么一直在这儿等。快，把单子给我。"],
        ],
      },
      {
        anchor: "http_wire_headers", title: "写全了再念", requires: ["http_resource_contract"],
        lines: [
          ["巡查员", "我再念一遍。一箱淡水，二号泊位，送到船上。"],
          ["小灯", "赶得上开船吗？他们半个钟头后就走。"],
          ["巡查员", "赶得上。你回他，十分钟。"],
        ],
      },
      {
        anchor: "http_methods_lifecycle", title: "桥下的口信", requires: ["章末"],
        lines: [
          ["巡查员", "打扰一下。今晚来借灯的艾尔通，走到你们那儿了吗？"],
          ["旅人", "在我这儿呢。嫌我舍不得放茶叶，自己接手煮了。"],
          ["巡查员", "那就好。我去叫他们别摇铃了。"],
        ],
      },
    ],
  },
  {
    id: "complete_rest", number: 74,
    title: "明早凭票来取", place: "东岸服务站",
    open: "寄存处的窗子快关了，小禾才看见柜台下面还有个旧帆布袋。袋口系着一截鞋带。她一眼就认出了那个结。",
    description: "明早换个人值班，也得能凭今晚开的票找到这只袋子。",
    after: "艾尔通从袋里取出一双旧鞋，坐在台阶上慢慢换好。等队伍散了，他又回到窗口。这回他递进去的是船票。",
    doneTitle: "退回来的一张船票",
    doneDescription: "接应船天亮就走。带上钥匙，去广场找艾尔通。",
    motives: {
      rest_mongo_reads: "把服务关掉再开，从原来的地址查一遍。昨天的寄存单还在吗？",
      rest_validated_writes: "有人填错了单。试试能不能退给他重填，又不动原来那份记录。",
      rest_client_delivery: "换你当一回寄存行李的客人。从寄存到取回，都用窗口给你的那个地址。",
    },
    outcomes: {
      rest_mongo_reads: "早班一报票号，昨晚那张寄存单就找到了。",
      rest_validated_writes: "填错的单子退回去了。昨晚那笔记录没变。",
      rest_client_delivery: "布袋领走了。艾尔通还站在窗口，低头翻着手里另一张票。",
    },
    scenes: [
      {
        anchor: "rest_mongo_reads", title: "一根旧鞋带", requires: [],
        lines: [
          ["小禾", "他以前也这么系。那时候他把鞋绑在床脚，鞋带打个活结。"],
          ["小灯", "在石屋里那会儿？"],
          ["小禾", "嗯。他说早上一睁眼看见鞋，就想，今天再下地试试。"],
        ],
      },
      {
        anchor: "rest_validated_writes", title: "早班第一位客人", requires: ["rest_mongo_reads"],
        lines: [
          ["小禾", "早上头一个来的是艾尔通。他还没掏票，我就知道他要拿哪个袋子了。"],
          ["档案员", "你明天要是歇一天呢？换我来，我可认不出那根鞋带。"],
          ["小禾", "也是。来，你拿票查，我去柜子那儿等你报号。"],
        ],
      },
      {
        anchor: "rest_client_delivery", title: "布袋里装着什么", requires: ["章末"],
        lines: [
          ["小禾", "他把船票退了。我都想好怎么送他了，倒不知道该说什么了。"],
          ["小灯", "你追出去跟他说了什么？"],
          ["小禾", "问他吃不吃葱。明早烙饼，得多烙一张了。"],
        ],
      },
    ],
  },
  {
    id: "complete_capstone", number: 75,
    title: "天亮以前", place: "补给交接广场",
    open: "头一声汽笛响了。艾尔通还坐在广场的长凳上，一点点拆开旧鞋带上的结。你把钥匙放在他身边，他往旁边挪了挪，给你让了个座。",
    description: "陪艾尔通把早班的账过一遍。等他能独自开门，再把钥匙交给他。",
    after: "艾尔通在“交接已完成”下面签了名。笔都还回来了，他又借去添了一行：“小禾，明早那张饼，我要葱。”",
    doneTitle: "艾尔通留下了",
    doneDescription: "船过了东岸。今晚小禾能睡个整觉，桥下那盏灯归艾尔通照看。",
    motives: {
      capstone_manifest: "早班要照着清单点货。把有错漏的单子挑出来，算清每样补给还剩多少。",
      capstone_failure_repair: "要是交班时收到一张坏单，原来的账能保住吗？接班的人能查出哪儿出了错吗？",
      capstone_independent_delivery: "这回让接班的人自己启动服务。能接着记昨天的账，就可以交钥匙了。",
    },
    outcomes: {
      capstone_manifest: "小禾照着单子念，你在架子前点数。退回去的那几件没再算进来。",
      capstone_failure_repair: "账上的数没少。艾尔通自己翻到了出错的那一笔。",
      capstone_independent_delivery: "艾尔通一个人开了门，找到了昨天最后一笔账。他把手伸向长凳上的钥匙。",
    },
    scenes: [
      {
        anchor: "capstone_manifest", title: "长凳原来是条船", requires: [],
        lines: [
          ["小禾", "我跟他说过，值夜的事我忙得过来。他还是把票退了。"],
          ["小灯", "你舍不得他走，怎么还劝他上船？"],
          ["小禾", "我怕他是为了我才留下的。"],
          ["小灯", "那你坐下来听他说吧。他刚才给我讲了半天，说这条长凳以前是艘船，一趟能坐十二个人。"],
        ],
      },
      {
        anchor: "capstone_failure_repair", title: "最后一张回执", requires: ["capstone_manifest"],
        lines: [
          ["小禾", "十一件行李，十一张回执。还剩一张空的，我收起来了？"],
          ["巡查员", "先搁窗台上。你看那头，还有个人提着箱子在跑。"],
        ],
      },
      {
        anchor: "capstone_independent_delivery", title: "轮到我等门", requires: ["章末"],
        onsite: "艾尔通",
        handover: { action: "把钥匙交给艾尔通", receipt: "艾尔通把鞋带穿过钥匙圈，打了个结，往兜里一揣。“你们回去睡吧。明早我开门。”" },
        lines: [
          ["艾尔通", "以前在石屋里，夜里有点动静，我就以为是来接我的人。"],
          ["小灯", "后来呢？"],
          ["艾尔通", "后来你们真来了。"],
          ["艾尔通", "这回换我坐门边。有人敲门，我去开。"],
        ],
      },
      {
        anchor: "capstone_independent_delivery", title: "每一盏灯都能回答", requires: ["全程"],
        finale: true,
        lines: [
          ["阿岚", "今天我在水渠边碰见个孩子，蹲在咱们捞箱子的地方洗鞋。就一只。你猜我先问了他什么？"],
          ["你", "另一只鞋呢？"],
          ["阿岚", "我问他脚冷不冷。"],
          ["小禾", "我把奶奶那封信拆了。她写的是“饭在锅里，自己盛”。我也写了一张，压在桥头了。"],
          ["小灯", "先别进屋。你往回走两步，站在你刚来那天站的地方。"],
          ["小灯", "看见那扇窗了吗？这回不是晚霞了。"],
        ],
      },
    ],
  },
];
