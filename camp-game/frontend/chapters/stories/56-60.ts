import type { ChapterStory } from '../../shared/world.js';

export const stories56: ChapterStory[] = [
  {
    id: "file_io_workshop", number: 56,
    title: "熄灯以后", place: "东岸值班室",
    open: "值班室的窗闩坏了，风把半桌子记录都卷到了地上。档案员索性搬把椅子坐到门口，拦下一张，捡起来念一张。",
    description: "把夜班的记录存好。明天换个人来，也能接着往下读。",
    after: "档案员把那张纸抚平，照着念了一遍：“人已到营地。会说话，爱逞强。左脚没鞋。”纸在这儿就断了，没留下发报人的名字。",
    doneTitle: "谁报的平安",
    doneDescription: "收件台应该还有别的岸站寄回来的副本。去找找，哪一份留着落款。",
    motives: {
      file_read_methods: "先一口气读完整页，再试着一行行读。第二回从哪儿开始读？",
      file_modes_and_delete: "试试往末尾添一行和从头重写有什么不同。用完只删试写的那份。",
      json_persistence_lab: "把今夜的记录存成 JSON，再关掉文件重新打开。还能读回原来的内容吗？",
    },
    outcomes: {
      file_read_methods: "整页念过，逐行也念过。门缝底下又滑出一张纸。",
      file_modes_and_delete: "旧字没叫新字盖住。试写的那张也收拾干净了。",
      json_persistence_lab: "合上再翻开，夜班写的最后一句还在。",
    },
    scenes: [
      {
        anchor: "file_read_methods", title: "门口的椅子", requires: [],
        lines: [
          ["档案员", "帮我堵一下门缝！刚有张三月的雨量表从我脚底下溜过去了。"],
          ["小灯", "在这儿呢。我压住了。您先拿书来，我一起来它又得跑。"],
        ],
      },
      {
        anchor: "file_modes_and_delete", title: "念到你的名字", requires: ["file_read_methods"],
        lines: [
          ["档案员", "这张有你的名字。“会说话，爱逞强。”谁写的，倒是挺了解你。"],
          ["小灯", "别看我，我才不会这样写。"],
          ["你", "那你会怎么写？"],
          ["小灯", "请他坐下歇会儿，请了三回，他不肯。"],
        ],
      },
      {
        anchor: "json_persistence_lab", title: "还差个落款", requires: ["章末"],
        lines: [
          ["小灯", "那晚我只说了几句广播。电报台那么高，我站凳子上都够不着。"],
          ["档案员", "我信你。来，帮我把这一联夹好，咱们再去看看收件台那几联。"],
        ],
      },
    ],
  },
  {
    id: "structured_file_formats", number: 57,
    title: "同一封信的三副模样", place: "东岸值班室",
    open: "三家岸站各寄来一份抄件。第一份是一卷窄纸带，第二份是满页的格子，第三份里，大框套着小框，名字和时刻藏在最里头。",
    description: "把三份记录都读出来，找出报信的那一行。",
    after: "三份抄件的落款一字不差：“西渡口，末班”。小禾拿来了那天的轮班表。值夜的人让风雨困在了东岸，压根儿没过桥。",
    doneTitle: "那晚没人当班",
    doneDescription: "把岸上和桥头的记录放在一起读。看看哪几句话一模一样。",
    motives: {
      csv_schema_reader: "照 CSV 的栏名读纸带。引号里的逗号要留下，别在这儿拆成两栏。",
      excel_real_workbook: "打开工作簿，找到指定的那张表，再读出格子里的数字。",
      xml_tree_reader: "在 XML 里一层层往下找。同名的记录可能不止一条。",
    },
    outcomes: {
      csv_schema_reader: "引号里的逗号留在了原来那一栏。",
      excel_real_workbook: "表格里的数读对了，没有串到下一行。",
      xml_tree_reader: "最里头那一格，写的也是同一个落款。",
    },
    scenes: [
      {
        anchor: "csv_schema_reader", title: "纸带窄，话可不少", requires: [],
        lines: [
          ["档案员", "不对，从发报人这格开始，后头全错开了。你看，“末班”怎么跑到时刻那栏去了？"],
          ["小灯", "我刚才念到逗号就换了一格。您把纸带往回卷一点，我再试一次。"],
        ],
      },
      {
        anchor: "excel_real_workbook", title: "多出来的一栏", requires: ["csv_schema_reader"],
        lines: [
          ["档案员", "这儿有个引号。你一直往后念，念到另一个引号再停。"],
          ["小禾", "“西渡口，末班。”这下连起来了。可那晚谁在西渡口啊？"],
        ],
      },
      {
        anchor: "xml_tree_reader", title: "空班", requires: ["章末"],
        lines: [
          ["档案员", "那晚该值班的人困在东岸，钥匙也在他身上。到第二天早上，门都没开过。"],
          ["小灯", "可是报平安的电报上，三家都抄了西渡口。"],
          ["小灯", "要是屋里没人，电报从哪儿发出来的？"],
        ],
      },
    ],
  },
  {
    id: "file_analysis_pipeline", number: 58,
    title: "有一句话一模一样", place: "东岸值班室",
    open: "小禾把桥头的来信和营地的抄件并排摊开。读到你的名字，她停了一下，又往下念了几行，拿铅笔在两张纸的同一个地方各画了个圈。",
    description: "数数来信里的字句，找找两份记录相似的地方。",
    after: "最早那份电报从海上发来。风暴那晚，有人借了西渡口的台号，替没能过桥的人值了一夜班。发报的船还在附近。",
    doneTitle: "海上还有一封原件",
    doneDescription: "去联网小站问问。船上也许还听得见。",
    motives: {
      text_file_statistics: "把文件读完，分别数一数有几行、几个词。",
      country_json_ranking: "从各地的记录里找出排在前面的几条，同名次的别漏了。",
      text_similarity_pipeline: "先把两份抄件整理成同样的格式，再看里面有多少话是一样的。",
    },
    outcomes: {
      text_file_statistics: "一封信有几行、几个词，都数清了。",
      country_json_ranking: "排在前头的几条记录从长名单里挑出来了。",
      text_similarity_pipeline: "两份信里连写错的那个字都对上了。",
    },
    scenes: [
      {
        anchor: "text_file_statistics", title: "错在一处", requires: [],
        lines: [
          ["小禾", "你自己念，左脚没什么？"],
          ["小灯", "左脚没……蛙？这儿写错了吧。"],
          ["小禾", "你再看这张。连写错的字都一样。多半是照着同一份抄的。"],
        ],
      },
      {
        anchor: "country_json_ranking", title: "谁抄的谁", requires: ["text_file_statistics"],
        lines: [
          ["小禾", "桥头这份多了个日期，营地这份右边还写了“代转”。"],
          ["档案员", "把收信时刻也念给我听听。"],
          ["档案员", "等会儿，海上这份比桥头还早。你把两张换个位置。"],
        ],
      },
      {
        anchor: "text_similarity_pipeline", title: "方向反了", requires: ["章末"],
        lines: [
          ["小禾", "我一直以为是桥下的人看见你，赶紧给海上的船发了报。"],
          ["小灯", "可船上先有了这句话。"],
          ["小禾", "对。得问问那条船，岸灯一灭，他们在水里看见了什么。"],
        ],
      },
    ],
  },
  {
    id: "real_http_clients", number: 59,
    title: "海上那双眼睛", place: "联网小站",
    open: "小站的窗口前排着长队。旅人听说你们要给海上发信，把你让到自己前头，又拉了拉你的袖口：“也替我问问，那晚他们看见白光了吗？”",
    description: "从小站送出请求，读读远处送回来的原话。",
    after: "那晚，你死死攥着的绳子勾住了浮标。岸灯一灭，尼摩就看清了水面上那只手。隔了好些时候，他又在广播里听见了你的声音。",
    doneTitle: "他一直看着岸上",
    doneDescription: "艾尔通在门边等了你一会儿。他也想捎句话给尼摩。",
    motives: {
      requests_real_text: "向船上要一段原文，看看请求有没有成功，对方回了什么。",
      requests_json_analysis: "回信是 JSON 格式。打开看看，把需要的数字挑出来。",
      webbrowser_open_request: "请浏览器打开回信里的地址，核对一下，是不是你要找的那一页。",
    },
    outcomes: {
      requests_real_text: "远处传回了头一段原文。",
      requests_json_analysis: "回信里的数字单独抄在了纸条上。",
      webbrowser_open_request: "原件打开了。发信人留的小字也看得清了。",
    },
    scenes: [
      {
        anchor: "requests_real_text", title: "窗口的位子", requires: [],
        lines: [
          ["旅人", "你们先问，我还能再等一班。"],
          ["小灯", "您别走呀。就多一句话，我把您要问的也写上了。"],
        ],
      },
      {
        anchor: "requests_json_analysis", title: "第一封回话", requires: ["requests_real_text"],
        lines: [
          ["旅人", "那点白光，船上能看见吗？"],
          ["小灯", "能！他说岸灯灭了，水上还有个亮点。"],
          ["小灯", "不过他说那是浮标。等一下，后头还有一行……浮标边上有只手，攥着一根绳子。"],
        ],
      },
      {
        anchor: "webbrowser_open_request", title: "原件的末尾", requires: ["章末"],
        onsite: "小禾",
        lines: [
          ["旅人", "人在水里，船上能看见。可你爱不爱逞强，他也看得见？"],
          ["小禾", "这句阿岚记得。那天广播还没关，她问你脚疼不疼，你说一点都不疼，明天就能走。"],
          ["小禾", "尼摩也在听。"],
        ],
      },
      {
        anchor: "webbrowser_open_request", title: "艾尔通的口信", requires: ["章末"],
        lines: [
          ["艾尔通", "能再替我问他一句吗？"],
          ["小禾", "能。你说吧，我来写。"],
          ["艾尔通", "那天，你既然听见我敲墙了，怎么不进来坐坐？"],
          ["小禾", "写好了。我就照这句话发。他一回信，我就来找你。"],
        ],
      },
    ],
  },
  {
    id: "local_package_workshop", number: 60,
    title: "一整箱家当", place: "营地工坊",
    open: "师傅收拾了一箱工具，准备托小船送出去。小灯把箱盖合上，盯着看了一会儿，又请师傅把盖子撬开。",
    description: "把常用工具装进同一个包，到另一处试着取出来用。",
    after: "工具箱跟船走了。傍晚小船回来，捎给艾尔通一行字：“那天我也在等人来接。”",
    doneTitle: "尼摩的回话",
    doneDescription: "工坊里，阿岚正给要走和要留的人分账。去帮她一把。",
    motives: {
      local_package_modules: "把几件工具分别放进模块，再装成一个包。对方只拿到这个包，也得能用上里面的每一件工具。",
    },
    outcomes: {
      local_package_modules: "隔壁作坊收下了整箱工具。师傅在门口等了半天，头一次没人回来借漏装的那件。",
    },
    scenes: [
      {
        anchor: "local_package_modules", title: "箱外的撬棍", requires: [],
        lines: [
          ["师傅", "又开一回干什么？你瞧，清单上最后一件也在。"],
          ["小灯", "就是最后这件。撬棍得绑在外头。"],
          ["小灯", "您刚才开盖都得用它，他们拿到箱子怎么办？"],
        ],
      },
      {
        anchor: "local_package_modules", title: "送回的口信", requires: ["章末"],
        lines: [
          ["师傅", "小禾，船上回的那句话，你再念一遍。"],
          ["小禾", "“那天我也在等人来接。”"],
          ["师傅", "就这些？"],
          ["小禾", "嗯。我把这张纸直接拿给艾尔通吧。"],
        ],
      },
    ],
  },
];
