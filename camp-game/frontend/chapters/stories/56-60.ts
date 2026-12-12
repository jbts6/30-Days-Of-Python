import type { ChapterStory } from '../../shared/world.js';

export const stories56: ChapterStory[] = [
  {
    id: "file_io_workshop", number: 56,
    title: "熄灯以后", place: "东岸值班室",
    open: "值班室的窗闩坏了。风一钻进来，桌上的纸就沿地板往外跑。档案员干脆坐在门口，拦一张，念一张。",
    description: "把夜班的记录存好。明天换个人来，也能接着往下读。",
    after: "档案员念到最后一张：“人已到营地。会说话，爱逞强。左脚没鞋。”小灯坚持说，后面两句绝对不是它发的。",
    doneTitle: "谁报的平安",
    doneDescription: "收件台还留着几份副本，去对对落款。",
    motives: {
      file_read_methods: "把整页读完，再按行细看。留心读到了哪里。",
      file_modes_and_delete: "分清续写和重写。试完只清理那份临时文件。",
      json_persistence_lab: "把今夜的记录存成 JSON，关上再打开，看还能读回什么。",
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
          ["档案员", "帮我拦住门缝，刚才跑了一张三月的雨量表。"],
          ["小灯", "我拦住了。现在三月在我肚皮底下。"],
        ],
      },
      {
        anchor: "file_modes_and_delete", title: "念到你的名字", requires: ["file_read_methods"],
        lines: [
          ["档案员", "“会说话，爱逞强。”嗯，字迹很工整。"],
          ["小灯", "我从来不写别人逞强。"],
          ["你", "那你平常怎么写？"],
          ["小灯", "“不肯坐下。”"],
        ],
      },
      {
        anchor: "json_persistence_lab", title: "还差个落款", requires: ["章末"],
        lines: [
          ["小灯", "我没发过这一封。我只在广播里说了两句话。那会儿我连电报键都够不着。"],
          ["档案员", "别急。这一联没有落款，另外几联兴许有。"],
        ],
      },
    ],
  },
  {
    id: "structured_file_formats", number: 57,
    title: "同一封信的三副模样", place: "东岸值班室",
    open: "三家岸站回了话。一家写在窄纸带上，一家画了满页的格子，第三家把姓名和时辰层层套进小框里。",
    description: "把三份记录都读出来，找出报信的那一行。",
    after: "发报人一栏，三份都写着“西渡口，末班”。小禾记得，那天桥上风大，值夜的人没能过去。",
    doneTitle: "那晚没人当班",
    doneDescription: "把岸上和桥头的记录放在一起读。看看哪几句话一模一样。",
    motives: {
      csv_schema_reader: "按 CSV 的栏名读纸带，别把引号里的逗号当作分栏。",
      excel_real_workbook: "打开工作簿，找到那张表，从格子里读数。",
      xml_tree_reader: "沿 XML 的层次往里找，别漏掉同名的下一条。",
    },
    outcomes: {
      csv_schema_reader: "引号里的逗号留在了人名中间。",
      excel_real_workbook: "工作簿翻到了该看的那一页，格子里的数字一个没串行。",
      xml_tree_reader: "从最里层小框里，读出了同一个落款。",
    },
    scenes: [
      {
        anchor: "csv_schema_reader", title: "纸带窄，话可不少", requires: [],
        lines: [
          ["档案员", "这人的名字里有个逗号。"],
          ["小灯", "也许他叫到一半，打了个喷嚏。"],
        ],
      },
      {
        anchor: "excel_real_workbook", title: "多出来的一栏", requires: ["csv_schema_reader"],
        lines: [
          ["档案员", "你把开头那个引号找着，后头那半句就能接上了。"],
          ["小禾", "接上了。“西渡口，末班。”这回在一格里了。"],
        ],
      },
      {
        anchor: "xml_tree_reader", title: "空班", requires: ["章末"],
        lines: [
          ["档案员", "轮班的人被困在东岸，老屋门上还上着锁。"],
          ["小灯", "那是谁在一间锁着的屋子里，替我们报了平安？"],
        ],
      },
    ],
  },
  {
    id: "file_analysis_pipeline", number: 58,
    title: "有一句话一模一样", place: "东岸值班室",
    open: "桌子这头是桥头的来信，那头是营地的抄件。小禾在两封信的同一个错别字底下，轻轻画了个圈。",
    description: "数数来信里的字句，找找两份记录相似的地方。",
    after: "两头的抄件连错字都一样。风暴那夜，有人在海上借用西渡的台号，替空着的渡口值了末班。发报的船还没走远。",
    doneTitle: "海上还有一封原件",
    doneDescription: "去联网小站问问。船上也许还听得见。",
    motives: {
      text_file_statistics: "读完文件，按要求分别数清行数和词数。",
      country_json_ranking: "从各地的资料里挑出排在前面的记录，别漏了同一名次。",
      text_similarity_pipeline: "先把文字整理成可比较的样子，再量量两封信有多像。",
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
          ["小禾", "两封都把“鞋”写成了“蛙”。左脚没蛙。"],
          ["小灯", "这倒也没写错。"],
        ],
      },
      {
        anchor: "country_json_ranking", title: "谁抄的谁", requires: ["text_file_statistics"],
        lines: [
          ["小禾", "这边多了日期。那边多了一句“代转”。"],
          ["档案员", "去看收信的时辰，早的那份在海上。"],
        ],
      },
      {
        anchor: "text_similarity_pipeline", title: "方向反了", requires: ["章末"],
        lines: [
          ["小禾", "咱们一直以为，是桥下有人朝海上发报。"],
          ["小灯", "要是海上的人先看见了你呢？"],
        ],
      },
    ],
  },
  {
    id: "real_http_clients", number: 59,
    title: "海上那双眼睛", place: "联网小站",
    open: "小站外排着等回音的人。旅人把自己的位置让给你，又凑到你耳边：“替我问问，他们看见那盏白灯没有？”",
    description: "从小站送出请求，读读远处送回来的原话。",
    after: "船上回话了。那晚，你攥着的缆绳勾住了浮标。岸灯一熄，海上的人就看清了水里那只手。尼摩先看见了你，又在广播里听见了你。",
    doneTitle: "他一直看着岸上",
    doneDescription: "艾尔通在门边等你。他也有件事，想托人带给尼摩。",
    motives: {
      requests_real_text: "向远处取一段文字，读清对方回的状态和正文。",
      requests_json_analysis: "把回信里的 JSON 逐项拆开，找出要用的数字。",
      webbrowser_open_request: "请浏览器打开回信指向的地址，确认送去的是哪一页。",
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
          ["旅人", "我可以再等一班。你先问。"],
          ["小灯", "你想知道的，我一道问了。"],
        ],
      },
      {
        anchor: "requests_json_analysis", title: "第一封回话", requires: ["requests_real_text"],
        lines: [
          ["旅人", "看见没有？"],
          ["小灯", "看见了。他说，灯一熄，水面上还有一小点亮。是浮标。"],
        ],
      },
      {
        anchor: "webbrowser_open_request", title: "原件的末尾", requires: ["章末"],
        onsite: "小禾",
        lines: [
          ["旅人", "报平安的那句呢？他怎么知道你爱逞强？"],
          ["小禾", "阿岚认出来了。广播一接通，你就说脚不疼，明天能走。尼摩在海上也听着呢。"],
        ],
      },
      {
        anchor: "webbrowser_open_request", title: "艾尔通的口信", requires: ["章末"],
        lines: [
          ["艾尔通", "劳你问一声。他当初既然听见了我敲墙，为什么不进来坐坐？"],
          ["小禾", "我照你的话发。等他回了，我去找你。"],
        ],
      },
    ],
  },
  {
    id: "local_package_workshop", number: 60,
    title: "一整箱家当", place: "营地工坊",
    open: "师傅打算把工具借给海上的人。小灯盯着空箱子看了很久，先把撬箱盖的那件系到了外头。",
    description: "把常用工具装进同一个包，到另一处试着取出来用。",
    after: "箱子运走了。傍晚，回来的小船捎了一句话给艾尔通：“那天我也在等人来接。”",
    doneTitle: "尼摩的回话",
    doneDescription: "阿岚在工坊里给要走和要留的人分账。去搭把手吧。",
    motives: {
      local_package_modules: "把几件工具分装成模块。借用的人只拿到整个包，也能各取所需。",
    },
    outcomes: {
      local_package_modules: "隔壁拿走一整箱工具，头一回没回头借东西。",
    },
    scenes: [
      {
        anchor: "local_package_modules", title: "箱外的撬棍", requires: [],
        lines: [
          ["师傅", "上次那封空信，倒叫你长了记性。"],
          ["小灯", "我还打算在撬棍上系根绳。免得他们开完箱，找不着地方还。"],
        ],
      },
      {
        anchor: "local_package_modules", title: "送回的口信", requires: ["章末"],
        lines: [
          ["师傅", "他说的原话，劳你再念一遍。"],
          ["小禾", "“那天我也在等人来接。”后头就没了。"],
          ["师傅", "嗯。那就把原话带给他。"],
        ],
      },
    ],
  },
];
