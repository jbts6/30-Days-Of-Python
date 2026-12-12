import type { ChapterStory } from '../../shared/world.js';

export const stories71: ChapterStory[] = [
  {
    id: "complete_flask", number: 71,
    title: "来问路的船员", place: "来访服务亭",
    open: "船还没系稳，就有人隔着栏杆打听温室。小禾一手攥着缆绳，一手在空中比画了半天。那人点点头，往反方向走了。",
    description: "让来客在亭子里自己查路，也能留张领苗的单子。",
    after: "船员回来时，臂弯里护着三盆苗。他特地绕到窗前，把一张画着绿箭头的纸贴在玻璃外面。",
    doneTitle: "从外面看才对",
    doneDescription: "有人来还缆绳了。去记录所帮他找昨天的回执。",
    motives: {
      flask_routes_templates: "给不同的去处各开一页，顺着 Flask 路由看看来人能读到什么。",
      flask_forms_layout: "试着填一张领用单，再故意空一格，看看哪里会提醒你。",
      flask_production_delivery: "像值夜的人那样单独启动服务，从外面敲一敲这扇窗。",
    },
    outcomes: {
      flask_routes_templates: "从哪扇窗问路，就能翻到哪一页。",
      flask_forms_layout: "领苗单递进去了，忘填的地方有人提醒。",
      flask_production_delivery: "有人从亭子外头查到了温室。小禾终于腾出手来系缆绳。",
    },
    scenes: [
      {
        anchor: "flask_routes_templates", title: "隔着栏杆", requires: [],
        lines: [
          ["小禾", "我明明往左指的！"],
          ["小灯", "可他面对着你。你看，我现在举的是哪只手？"],
        ],
      },
      {
        anchor: "flask_forms_layout", title: "换边站站", requires: ["flask_routes_templates"],
        lines: [
          ["小禾", "我站到外面了。能查到温室，还有个地方能写名字。"],
          ["小灯", "你少填一格试试。别真替他领三十盆。"],
        ],
      },
      {
        anchor: "flask_production_delivery", title: "绿色的箭头", requires: ["章末"],
        onsite: "船员",
        lines: [
          ["船员", "我让你们来回比画了三次，怪过意不去的。这个贴外头，省得下一个人也走错。"],
          ["小禾", "谢谢你。等等，你回去那条路，朝这边！"],
        ],
      },
    ],
  },
  {
    id: "complete_mongodb", number: 72,
    title: "绳子已经还了", place: "东岸寄存处",
    open: "船员说昨天还过一卷绳。档案员说昨天收了十七卷。两人谈得挺投机，就是谁也记不得那张回执搁在哪儿了。",
    description: "按编号收好回执。取走一张时，旁边的还得查得着。",
    after: "绳子找到了，回执也找到了。纸背面写着艾尔通借灯时留的话：“我若过了点还没回来，劳驾摇一摇铃。”",
    doneTitle: "借灯人的字条",
    doneDescription: "去服务站看看，今晚有没有人替艾尔通回话。",
    motives: {
      mongo_connect_documents: "把回执写进 MongoDB，再按编号查回来。",
      mongo_filter_update: "只改指定的那张回执，顺便看看旁边的原件还好不好。",
      mongo_delete_scope: "撤掉试填的那张，再把前后两张调出来核对。",
    },
    outcomes: {
      mongo_connect_documents: "头一张回执存进去，又凭编号取了回来。",
      mongo_filter_update: "该改的那笔改了，前后两张都还在。",
      mongo_delete_scope: "试填的单子撤了，船员的回执还查得着。",
    },
    scenes: [
      {
        anchor: "mongo_connect_documents", title: "十七卷绳", requires: [],
        lines: [
          ["档案员", "您那卷有什么记号？"],
          ["船员", "盘得特别圆。"],
          ["小灯", "我看了一眼。有十六卷都特别圆。"],
        ],
      },
      {
        anchor: "mongo_filter_update", title: "一张一张来", requires: ["mongo_connect_documents"],
        lines: [
          ["档案员", "这下可以直接查了。劳驾念念编号。"],
          ["小禾", "等会儿，我还拿着试填的那张。上头签的是我家猫。"],
        ],
      },
      {
        anchor: "mongo_delete_scope", title: "纸背的铅笔字", requires: ["章末"],
        lines: [
          ["档案员", "这笔是艾尔通写的。借灯时找不到纸，借了这张回执的背面。"],
          ["小灯", "绳子还了。有人告诉借他灯的那位，他也回来了吗？"],
        ],
      },
    ],
  },
  {
    id: "complete_http", number: 73,
    title: "敲几下才算数", place: "东岸服务站",
    open: "船上要一箱淡水，岸上回了个“六”。过了半天，船上又问：“六桶？六点？还是六个人抬？”",
    description: "把问库存和领东西分开。办到哪一步，也给人家回个准信。",
    after: "船上收到了淡水。桥下也回了话：“人到了。正替我煮茶。”小禾把这几个字抄给了等在岸上的人。",
    doneTitle: "他在桥下煮茶",
    doneDescription: "夜班要关窗交班了。明早还得有人来取寄存的行李。",
    motives: {
      http_resource_contract: "认准 HTTP 请求送到的地址，看看回来的状态码是什么意思。",
      http_wire_headers: "分开读请求头、响应头和正文，找找那个“六”到底写在哪儿。",
      http_methods_lifecycle: "用不同的方法查单、交单、改单和撤单，每次都看看结果。",
    },
    outcomes: {
      http_resource_contract: "船上问的是哪一单、办到了哪一步，这回都写明白了。",
      http_wire_headers: "数字旁边的几行小字也读到了。",
      http_methods_lifecycle: "来单和回话接上了。那一箱淡水终于出了库。",
    },
    scenes: [
      {
        anchor: "http_resource_contract", title: "一个六字", requires: [],
        lines: [
          ["巡查员", "我指的是库里还剩六箱。"],
          ["小灯", "那他们要的那一箱呢？"],
          ["巡查员", "……还在库里。"],
        ],
      },
      {
        anchor: "http_wire_headers", title: "写全了再念", requires: ["http_resource_contract"],
        lines: [
          ["巡查员", "一箱淡水，送到二号泊位。这样清楚了吧？"],
          ["小灯", "还有，您打算什么时候送？"],
        ],
      },
      {
        anchor: "http_methods_lifecycle", title: "桥下的口信", requires: ["章末"],
        lines: [
          ["巡查员", "有人问借灯的那位回去了没有。"],
          ["旅人", "到了。沏了两杯茶，嫌我的茶叶不好，已经开始找活儿干了。"],
        ],
      },
    ],
  },
  {
    id: "complete_rest", number: 74,
    title: "明早凭票来取", place: "东岸服务站",
    open: "夜深了，来寄行李的人还排到窗外。一只旧帆布袋搁在队尾，袋口拴着截鞋带。小禾认得，那是艾尔通的。",
    description: "关窗再开，凭昨天的回执找回寄存单。",
    after: "艾尔通凭票领走了布袋。他从里面摸出一双旧鞋，弯腰系好鞋带，又把船票递回了窗口。",
    doneTitle: "退回来的一张船票",
    doneDescription: "接应船天亮就走。带着交班的钥匙到广场去。",
    motives: {
      rest_mongo_reads: "重新开门后，从原来的入口查出先前存下的寄存单。",
      rest_validated_writes: "拿不合要求的单子试一试，别让错单改掉原来的记录。",
      rest_client_delivery: "站在访客那一边，从同一处地址把寄存到取回的手续走一遍。",
    },
    outcomes: {
      rest_mongo_reads: "窗子关过一夜，昨天寄存的东西还查得到。",
      rest_validated_writes: "填错的单子退回去了，原来的记录一笔没动。",
      rest_client_delivery: "客人凭票领回布袋，手里还剩一张船票。",
    },
    scenes: [
      {
        anchor: "rest_mongo_reads", title: "一根旧鞋带", requires: [],
        lines: [
          ["小禾", "我认得这绳结。艾尔通说，在石屋养伤的时候，他拿它把鞋绑在床脚。"],
          ["小灯", "怕丢吗？"],
          ["小禾", "他说一睁眼就看得见鞋，才肯试着下地。"],
        ],
      },
      {
        anchor: "rest_validated_writes", title: "早班第一位客人", requires: ["rest_mongo_reads"],
        lines: [
          ["小禾", "他只带了昨天那张票。"],
          ["档案员", "那就只凭这张票替他查。别因为认识他，就把柜子里的东西全搬出来。"],
        ],
      },
      {
        anchor: "rest_client_delivery", title: "布袋里装着什么", requires: ["章末"],
        lines: [
          ["小禾", "他退票的时候，我差点就问出口了。"],
          ["小灯", "问他为什么留下？"],
          ["小禾", "想问他早上吃不吃葱。我明天得多做一份饼。"],
        ],
      },
    ],
  },
  {
    id: "complete_capstone", number: 75,
    title: "天亮以前", place: "补给交接广场",
    open: "广场的长凳上放着一串钥匙。海上起了第一声汽笛，艾尔通坐在凳子另一头，把一根旧鞋带慢慢搓直。",
    description: "点清补给和回执，试一次换班。钥匙要亲手交给艾尔通。",
    after: "“交接已完成。”艾尔通签完字，想了想，又在底下补了一行：“小禾，明早那张饼，我要葱。”",
    doneTitle: "艾尔通留下了",
    doneDescription: "船已驶过东岸。艾尔通和小禾轮着守夜，桥下那盏灯还亮着。",
    motives: {
      capstone_manifest: "把来单里的错漏标出来，算清每样补给，给早班留一份能照着念的清单。",
      capstone_failure_repair: "试一次交班时出了岔子怎么办。账上的存量不能丢，出了什么事也得查得到。",
      capstone_independent_delivery: "关门，再由接班的人独自启动。昨天的账能接着记，钥匙就能交了。",
    },
    outcomes: {
      capstone_manifest: "清单念完了。没人再把退回去的货也算进存量。",
      capstone_failure_repair: "坏单没动到账上的补给，值夜的人也查得到缘由。",
      capstone_independent_delivery: "换了一个人开门，账还接得上。长凳上那串钥匙可以交出去了。",
    },
    scenes: [
      {
        anchor: "capstone_manifest", title: "长凳原来是条船", requires: [],
        lines: [
          ["小禾", "他说要留下。我怕他是看我一个人守不过来。"],
          ["小灯", "你问过他吗？"],
          ["小禾", "问了。他让我先坐下，说这条凳子从前一趟能载十二个人。"],
        ],
      },
      {
        anchor: "capstone_failure_repair", title: "最后一张回执", requires: ["capstone_manifest"],
        lines: [
          ["小禾", "十一件行李，十一张回执。最底下那张空的也拿走吗？"],
          ["巡查员", "留着吧。船还没解缆，说不准谁会来。"],
        ],
      },
      {
        anchor: "capstone_independent_delivery", title: "轮到我等门", requires: ["章末"],
        onsite: "艾尔通",
        handover: { action: "把钥匙交给艾尔通", receipt: "艾尔通把钥匙穿进那截旧鞋带，打了个结。“好。明早我来开门。”" },
        lines: [
          ["艾尔通", "我在那间石屋里，总想有一天轮到我，坐在门里头，听见有人敲门。"],
          ["小灯", "要是等一晚上都没人呢？"],
          ["艾尔通", "那就睡个好觉。钥匙给我吧。"],
        ],
      },
      {
        anchor: "capstone_independent_delivery", title: "每一盏灯都能回答", requires: ["全程"],
        finale: true,
        lines: [
          ["阿岚", "今早去洗菜，水渠边有个小孩，正蹲在咱们捞箱子的地方，给一只鞋刷泥。"],
          ["小禾", "我拆了奶奶那封信。里头就一句话：“饭在锅里，自己盛。”我也照样写了一张，压在了桥头。"],
          ["小灯", "你看咱们那扇窗。这回我从外头看过了，是真的亮。"],
        ],
      },
    ],
  },
];
