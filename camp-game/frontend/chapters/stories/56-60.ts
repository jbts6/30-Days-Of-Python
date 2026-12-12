import type { ChapterStory } from '../../shared/world.js';

export const stories56: ChapterStory[] = [
  {
    id: "file_io_workshop", number: 56,
    title: "关灯后还在的记录", place: "东岸值班室",
    open: "小灯从溪边拾页亭来到东岸值班室。昨夜关灯以后，来船改了预计到岸时间。早班进门，我只剩一句记得不准的话。 今晚的时间写进值班文件吧。明早从柜里拿，接班的人不用再去敲你家门。",
    description: "用三种文件读取方式检查同一份真实来信。",
    after: "晨班已经读到了昨夜的时间。里头还附着谁写的、哪次又改了。 我把文件放在回执旁边。接船的人进门，第一眼就看得到。 早班拿到了时间记录。小灯留在值班室，走到收件台接下一批物资单。",
    doneTitle: "晨班打开柜子",
    doneDescription: "我把文件放在回执旁边。接船的人进门，第一眼就看得到。",
    motives: {
      file_read_methods: "用三种文件读取方式检查同一份真实来信。",
      file_modes_and_delete: "分别验证追加、覆盖和删除对实验文件的影响。",
      json_persistence_lab: "保存结构化记录并重新读取，核对关门前后的字段和值。",
    },
    scenes: [
      {
        anchor: "file_read_methods", title: "熄灯前的最后一句", requires: [],
        lines: [
          ["档案员", "昨夜关灯以后，来船改了预计到岸时间。早班进门，我只剩一句记得不准的话。"],
          ["小灯", "今晚的时间写进值班文件吧。明早从柜里拿，接班的人不用再去敲你家门。"],
        ],
      },
      {
        anchor: "file_modes_and_delete", title: "同一页有三种读法", requires: ["file_read_methods"],
        lines: [
          ["档案员", "整页看和逐行看都数得清。下面这只柜子平时添纸，换整叠时得另开门。"],
          ["小灯", "我拿废页试替换和移除，把关灯后还要用的那份装进柜里。"],
        ],
      },
      {
        anchor: "json_persistence_lab", title: "晨班打开柜子", requires: ["章末"],
        lines: [
          ["小灯", "晨班已经读到了昨夜的时间。里头还附着谁写的、哪次又改了。"],
          ["档案员", "我把文件放在回执旁边。接船的人进门，第一眼就看得到。"],
        ],
      },
    ],
  },
  {
    id: "structured_file_formats", number: 57,
    title: "三种外形的一份单", place: "东岸值班室",
    open: "小灯来到同一间值班室的收件台。岸站、补给棚和船上都寄来物资单。三份写的是同一批货，打开却是三个样子。 我各照原来的格式读一遍，再放到同一张收件表上。",
    description: "按字段和引号规则解析真实 CSV 文件，核对行列。",
    after: "三份都认出来了。船上那条带逗号的备注也还在。 我把原单和收件表夹好。箱子一到，拿它去码头对数。 物资单收齐了。小灯转到值班室的比对桌，两封不同时间的水情信正等在那里。",
    doneTitle: "收件台腾出一张大桌",
    doneDescription: "我把原单和收件表夹好。箱子一到，拿它去码头对数。",
    motives: {
      csv_schema_reader: "按字段和引号规则解析真实 CSV 文件，核对行列。",
      excel_real_workbook: "打开真实工作簿读取指定页与单元格，验证取到的值。",
      xml_tree_reader: "遍历 XML 层级，保留元素、字段和补给记录之间的对应。",
    },
    scenes: [
      {
        anchor: "csv_schema_reader", title: "窗台排着三只匣", requires: [],
        lines: [
          ["档案员", "岸站、补给棚和船上都寄来物资单。三份写的是同一批货，打开却是三个样子。"],
          ["小灯", "我各照原来的格式读一遍，再放到同一张收件表上。"],
        ],
      },
      {
        anchor: "excel_real_workbook", title: "引号把半句话护住了", requires: ["csv_schema_reader"],
        lines: [
          ["档案员", "逗号夹在引号里，那句话仍留在同一格。方格本有好几页，还得找到正确的一页。"],
          ["小禾", "我把三只匣分开摆。名字相同的物件，也按来源留个记号。"],
        ],
      },
      {
        anchor: "xml_tree_reader", title: "收件台腾出一张大桌", requires: ["章末"],
        lines: [
          ["档案员", "三份都认出来了。船上那条带逗号的备注也还在。"],
          ["小灯", "我把原单和收件表夹好。箱子一到，拿它去码头对数。"],
        ],
      },
    ],
  },
  {
    id: "file_analysis_pipeline", number: 58,
    title: "把两份来信放一起", place: "东岸值班室",
    open: "小灯仍在东岸值班室，这次要核对比对桌上的两封信。上游说河水在落，东岸的信却还说涨着。两封都写了时间，不在同一个钟点。 我把两份分开比，从观测时间查起。现在还没看出来是哪边记错。",
    description: "从真实文本文件统计行、词等指标并复算。",
    after: "两次观测隔着半天。哪几处真的不同，已经写在比对页上了。 我给气象员夹两份原信。他能用两次读数重算什么时候开渡口。 小灯把信留给气象员，出门去联网小站核实船的回执。",
    doneTitle: "两枚信夹分别扣好",
    doneDescription: "我给气象员夹两份原信。他能用两次读数重算什么时候开渡口。",
    motives: {
      text_file_statistics: "从真实文本文件统计行、词等指标并复算。",
      country_json_ranking: "读取真实国家资料 JSON，并按任务要求排序与取值。",
      text_similarity_pipeline: "用两份原文执行相似度流程，保留能解释比较结果的依据。",
    },
    scenes: [
      {
        anchor: "text_file_statistics", title: "同一条河写了两遍", requires: [],
        lines: [
          ["小禾", "上游说河水在落，东岸的信却还说涨着。两封都写了时间，不在同一个钟点。"],
          ["小灯", "我把两份分开比，从观测时间查起。现在还没看出来是哪边记错。"],
        ],
      },
      {
        anchor: "country_json_ranking", title: "数完第一页", requires: ["text_file_statistics"],
        lines: [
          ["小禾", "字、词和行的数目有了。另一袋是外站资料，得先按约定排过才能拿来对。"],
          ["档案员", "比较两封信时，把哪些词算进去也留下。过几天再来算，才知道用的是哪把尺。"],
        ],
      },
      {
        anchor: "text_similarity_pipeline", title: "两枚信夹分别扣好", requires: ["章末"],
        lines: [
          ["小禾", "两次观测隔着半天。哪几处真的不同，已经写在比对页上了。"],
          ["小灯", "我给气象员夹两份原信。他能用两次读数重算什么时候开渡口。"],
        ],
      },
    ],
  },
  {
    id: "real_http_clients", number: 59,
    title: "窗口那边真的有回话", place: "联网小站",
    open: "我在岸站发了条消息，请对面回个抵达确认。墙上只显示我刚写的那句。 我直接去看那边的回复。先分清今天的回话和昨天留在这儿的副本。",
    description: "发出真实 HTTP 请求，检查文本、响应信息和来源。",
    after: "回执的时间对上了，是对面刚发的。接应船已经出发。 我去告诉艾尔通。他今天又拄着拐杖到岸上等了一趟。",
    doneTitle: "窗沿夹着新回执",
    doneDescription: "我去告诉艾尔通。他今天又拄着拐杖到岸上等了一趟。",
    motives: {
      requests_real_text: "发出真实 HTTP 请求，检查文本、响应信息和来源。",
      requests_json_analysis: "读取真实 JSON 响应并按任务分析实际字段。",
      webbrowser_open_request: "按指定地址调用浏览器打开流程，核对请求的目标。",
    },
    scenes: [
      {
        anchor: "requests_real_text", title: "先听听窗外", requires: [],
        lines: [
          ["旅人", "我在岸站发了条消息，请对面回个抵达确认。墙上只显示我刚写的那句。"],
          ["小灯", "我直接去看那边的回复。先分清今天的回话和昨天留在这儿的副本。"],
        ],
      },
      {
        anchor: "requests_json_analysis", title: "这一声确实从远处来", requires: ["requests_real_text"],
        lines: [
          ["旅人", "新回话到了。你再问问那边，有没有带着字段的站点资料。"],
          ["小灯", "我先查它传回了什么。最后打开哪一页，让值守者来挑。"],
        ],
      },
      {
        anchor: "webbrowser_open_request", title: "窗沿夹着新回执", requires: ["章末"],
        onsite: "小禾",
        lines: [
          ["旅人", "回执的时间对上了，是对面刚发的。接应船已经出发。"],
          ["小禾", "我去告诉艾尔通。他今天又拄着拐杖到岸上等了一趟。"],
        ],
      },
      {
        anchor: "webbrowser_open_request", title: "艾尔通在门边等消息", requires: ["章末"],
        lines: [
          ["艾尔通", "我刚从岸边回来。那艘船什么时候出发的？"],
          ["小禾", "回执刚到，说船已经出发。下一班把靠岸时间带给你。"],
        ],
      },
    ],
  },
  {
    id: "local_package_workshop", number: 60,
    title: "整只工具箱借出去", place: "营地工坊",
    open: "东岸要借整箱工具。他们明早在岸边独立开工，我得保证开箱就知道怎么用。 那就把这次要用的几件和说明一起包好，找个没用过的人来试。",
    description: "将本地功能拆成包内模块，从外部通过公开入口导入并验证运行。",
    after: "东岸的人开箱就用上了。小禾把领用单放到工坊的账桌，让阿岚接着核对各人借了什么。",
    doneTitle: "借箱的人自己开了盖",
    doneDescription: "领用单就在工坊的账桌上。接下来和阿岚核对借还记录。",
    motives: {
      local_package_modules: "将本地功能拆成包内模块，从外部通过公开入口导入并验证运行。",
    },
    scenes: [
      {
        anchor: "local_package_modules", title: "连箱借的时候", requires: [],
        lines: [
          ["师傅", "东岸要借整箱工具。他们明早在岸边独立开工，我得保证开箱就知道怎么用。"],
          ["小灯", "那就把这次要用的几件和说明一起包好，找个没用过的人来试。"],
        ],
      },
      {
        anchor: "local_package_modules", title: "借箱的人自己开了盖", requires: ["章末"],
        lines: [
          ["师傅", "在东岸试过了。他们把箱子拿去就用上了，中途没回来找配件。"],
          ["小禾", "我把领用单放到旁边的账桌。阿岚正好在那儿，接下来跟她对一下借还记录。"],
        ],
      },
    ],
  },
];
