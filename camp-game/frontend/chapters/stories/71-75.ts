import type { ChapterStory } from '../../shared/world.js';

export const stories71: ChapterStory[] = [
  {
    id: "complete_flask", number: 71,
    title: "让远客自己查询", place: "来访服务亭",
    open: "小灯从东岸观测站来到码头旁的来访服务亭，温室路牌已经挂在窗口边。接应船靠稳了。几位船员想去温室取苗，我正在清点缆绳，腾不出手一趟趟带路。 让他们到亭子里查吧。要去的地方自己选，缺什么也可以在这儿留张单。",
    description: "从真实 Flask 路由返回模板并验证不同页面内容。",
    after: "船员已经查到了温室，还给我们留了领取时间。我去桥头帮阿岚接下一批人。 我用了一次，回去的路也查到了。以后就算半夜来，知道该往哪边走。",
    doneTitle: "小禾把凳子推回桌下",
    doneDescription: "我用了一次，回去的路也查到了。以后就算半夜来，知道该往哪边走。",
    motives: {
      flask_routes_templates: "从真实 Flask 路由返回模板并验证不同页面内容。",
      flask_forms_layout: "用实际表单提交测试页面布局和校验反馈。",
      flask_production_delivery: "启动生产交付入口并核对服务能接受实际请求。",
    },
    scenes: [
      {
        anchor: "flask_routes_templates", title: "远客在窗外等一句话", requires: [],
        lines: [
          ["小禾", "接应船靠稳了。几位船员想去温室取苗，我正在清点缆绳，腾不出手一趟趟带路。"],
          ["小灯", "让他们到亭子里查吧。要去的地方自己选，缺什么也可以在这儿留张单。"],
        ],
      },
      {
        anchor: "flask_forms_layout", title: "第一扇窗已有回话", requires: ["flask_routes_templates"],
        lines: [
          ["小禾", "路线查到了，回来的页也跟着换了。再试试访客递一张漏填的纸。"],
          ["小灯", "白天能用还不够。最后从值夜的入口启动一次。"],
        ],
      },
      {
        anchor: "flask_production_delivery", title: "小禾把凳子推回桌下", requires: ["章末"],
        onsite: "船员",
        lines: [
          ["船员", "我查到温室了，回来的路也找到了。领取时间我留在窗边。"],
          ["小禾", "好。我去桥头帮阿岚接下一批人，你下回靠岸还走这条路。"],
        ],
      },
    ],
  },
  {
    id: "complete_mongodb", number: 72,
    title: "记录住进能回访的柜子", place: "持久记录所",
    open: "船员的领用回执塞满了袋子。有人说昨天还过一卷绳，我一时翻不出他的那页。 给回执自己的编号吧。拿走一页核对，旁边的页还得查得着。",
    description: "连接真实 MongoDB 并验证文档的写入与查询。",
    after: "找到昨天那张了。他还的是给岸灯留的旧绳，回执上签着名字。 我把这一单交回去。下一个人拿着编号来，也能直接找到他的那页。 小灯带上有编号的回执，离开记录所，到东岸服务站交给下一班。",
    doneTitle: "取走一页，旁边的页还在",
    doneDescription: "我把这一单交回去。下一个人拿着编号来，也能直接找到他的那页。",
    motives: {
      mongo_connect_documents: "连接真实 MongoDB 并验证文档的写入与查询。",
      mongo_filter_update: "用精确筛选更新目标文档，检查其他文档的状态。",
      mongo_delete_scope: "验证删除操作的范围，以真实查询复点相邻记录。",
    },
    scenes: [
      {
        anchor: "mongo_connect_documents", title: "纸袋上的线快断了", requires: [],
        lines: [
          ["档案员", "船员的领用回执塞满了袋子。有人说昨天还过一卷绳，我一时翻不出他的那页。"],
          ["小灯", "给回执自己的编号吧。拿走一页核对，旁边的页还得查得着。"],
        ],
      },
      {
        anchor: "mongo_filter_update", title: "柜子第一次返还单子", requires: ["mongo_connect_documents"],
        lines: [
          ["档案员", "存进去和查回来的对上了。下一张改谁的，只在他自己的标签下动笔。"],
          ["小禾", "拿掉试验单之前，我数数旁边的页。它们还要留给明早。"],
        ],
      },
      {
        anchor: "mongo_delete_scope", title: "取走一页，旁边的页还在", requires: ["章末"],
        lines: [
          ["档案员", "找到昨天那张了。他还的是给岸灯留的旧绳，回执上签着名字。"],
          ["小灯", "我把这一单交回去。下一个人拿着编号来，也能直接找到他的那页。"],
        ],
      },
    ],
  },
  {
    id: "complete_http", number: 73,
    title: "约定怎样敲门", place: "东岸服务站",
    open: "小灯从持久记录所来到东岸服务站，在交换窗口接过船上的补给单。刚才船上送来一份补给单。值班的人看成问库存，只回了个还剩多少。 把查库存和交新单的办法写清。收到以后也该让船上知道这次办到了哪一步。",
    description: "按资源地址与响应状态验证真实 HTTP 交换。",
    after: "两种来信都试过了。今天这份补给单已经登记，回执也发给了船上。 明天我替夜班接单。照这张说明就知道该查哪一份、回哪一句。 换夜班时小灯仍留在服务站，接着核对关门再开后还能不能找回旧单。",
    doneTitle: "敲门纸上有了下一班的笔迹",
    doneDescription: "明天我替夜班接单。照这张说明就知道该查哪一份、回哪一句。",
    motives: {
      http_resource_contract: "按资源地址与响应状态验证真实 HTTP 交换。",
      http_wire_headers: "读取实际线路上的请求头、响应头和内容。",
      http_methods_lifecycle: "验证不同 HTTP 方法改变资源的实际生命周期。",
    },
    scenes: [
      {
        anchor: "http_resource_contract", title: "两个人用同一处门环", requires: [],
        lines: [
          ["巡查员", "刚才船上送来一份补给单。值班的人看成问库存，只回了个还剩多少。"],
          ["小灯", "把查库存和交新单的办法写清。收到以后也该让船上知道这次办到了哪一步。"],
        ],
      },
      {
        anchor: "http_wire_headers", title: "有一封回话写清了门牌", requires: ["http_resource_contract"],
        lines: [
          ["巡查员", "正确的资源找到了，错门牌也有回话。信纸外侧的几笔，接班人也要看得懂。"],
          ["小灯", "我让几种来意各走一遍，查问、增补和拿走，会留下不同痕迹。"],
        ],
      },
      {
        anchor: "http_methods_lifecycle", title: "敲门纸上有了下一班的笔迹", requires: ["章末"],
        lines: [
          ["巡查员", "两种来信都试过了。今天这份补给单已经登记，回执也发给了船上。"],
          ["旅人", "明天我替夜班接单。照这张说明就知道该查哪一份、回哪一句。"],
        ],
      },
    ],
  },
  {
    id: "complete_rest", number: 74,
    title: "重开门时记录还在", place: "东岸服务站",
    open: "小灯还在同一处东岸服务站，夜班刚试着关门再开。今晚靠岸的人多，临时关过一次亭子。刚开的几张寄存单，明早还有人来取。 我试一回关门再开。那几张单能拿回来，再让下一班接管。",
    description: "通过 REST 读取持久数据库中的真实记录并检查返回。",
    after: "旧单都拿回来了。刚才那位船员凭昨天的回执，找到了他的寄存记录。 把钥匙放到广场吧。下次开门，接班的人自己来。 小灯从服务站走到补给交接广场，把钥匙交给早班。",
    doneTitle: "访客从第一步走到了最后一步",
    doneDescription: "把钥匙放到广场吧。下次开门，接班的人自己来。",
    motives: {
      rest_mongo_reads: "通过 REST 读取持久数据库中的真实记录并检查返回。",
      rest_validated_writes: "用有效和无效请求验证写入校验以及数据库后果。",
      rest_client_delivery: "让实际客户端走完服务交付和记录生命周期。",
    },
    scenes: [
      {
        anchor: "rest_mongo_reads", title: "柜门重开的时候", requires: [],
        lines: [
          ["小禾", "今晚靠岸的人多，临时关过一次亭子。刚开的几张寄存单，明早还有人来取。"],
          ["小灯", "我试一回关门再开。那几张单能拿回来，再让下一班接管。"],
        ],
      },
      {
        anchor: "rest_validated_writes", title: "关门再开，旧单取回来了", requires: ["rest_mongo_reads"],
        lines: [
          ["小禾", "我用早班的入口查到了旧单。接下来让两张坏单从同一个窗口试试。"],
          ["档案员", "都从访客那边进。用同一个真实地址，把收、改和撤回分别走过。"],
        ],
      },
      {
        anchor: "rest_client_delivery", title: "访客从第一步走到了最后一步", requires: ["章末"],
        lines: [
          ["小禾", "旧单都拿回来了。刚才那位船员凭昨天的回执，找到了他的寄存记录。"],
          ["小灯", "把钥匙放到广场吧。下次开门，接班的人自己来。"],
        ],
      },
    ],
  },
  {
    id: "complete_capstone", number: 75,
    title: "把钥匙交到伙伴手里", place: "补给交接广场",
    open: "小灯从东岸服务站走到补给交接广场，船上的补给和交接旗已经摆在广场边。接应船天亮就走。艾尔通说要留下来帮我守东岸，钥匙在广场。今晚点完东西，我们就能交班。 那就在广场点一遍库存和回执。明天有人来借东西，早班得知道从哪儿找。",
    description: "从真实输入整理交接清单，核对清洗、计算和输出。",
    after: "清单和回执都核对过了。接应船已驶过东岸灯，艾尔通留下来和小禾轮班。",
    doneTitle: "艾尔通留在广场",
    doneDescription: "清单和回执已核对。艾尔通留下来和小禾轮班。",
    motives: {
      capstone_manifest: "从真实输入整理交接清单，核对清洗、计算和输出。",
      capstone_failure_repair: "复现并恢复故障，核对库存保护和可追溯记录。",
      capstone_independent_delivery: "从独立入口重启并验收交付，验证状态能接续。",
    },
    scenes: [
      {
        anchor: "capstone_manifest", title: "长凳上放着一串钥匙", requires: [],
        lines: [
          ["小禾", "接应船天亮就走。艾尔通说要留下来帮我守东岸，钥匙在广场。今晚点完东西，我们就能交班。"],
          ["小灯", "那就在广场点一遍库存和回执。明天有人来借东西，早班得知道从哪儿找。"],
        ],
      },
      {
        anchor: "capstone_failure_repair", title: "第一张交接清单可以念了", requires: ["capstone_manifest"],
        lines: [
          ["小禾", "原件里的毛病都有标注，排完的清单已经核过。现在换那袋故障输入。"],
          ["巡查员", "关过门以后再开。账上原有的数量，夜里还要能对得上。"],
        ],
      },
      {
        anchor: "capstone_independent_delivery", title: "把钥匙交到艾尔通手里", requires: ["章末"],
        onsite: "艾尔通",
        handover: { action: "把钥匙交给艾尔通", receipt: "艾尔通接过钥匙，收进口袋。“早班我来开门。东岸的灯我也会看着。”" },
        lines: [
          ["艾尔通", "接应船已经过了东岸灯。我留下来跟小禾换班。长凳上的钥匙带来了吗？"],
          ["小灯", "带来了。回执也核过了，放在值班桌上。"],
        ],
      },
      {
        anchor: "capstone_independent_delivery", title: "每一盏灯都能回答", requires: ["全程"],
        finale: true,
        lines: [
          ["阿岚", "我去过一趟水渠。咱们捞箱子的那几块石头还在，今天有人在那里洗菜。"],
          ["小禾", "艾尔通今天能自己沿岸走一小段了。刚才他还问我，明早要不要一起去看新苗。"],
          ["小灯", "我也去温室看看。早上送走三盘苗，窗沿一下空了。"],
        ],
      },
    ],
  },
];
