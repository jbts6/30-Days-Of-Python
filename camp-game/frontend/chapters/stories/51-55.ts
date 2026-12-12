import type { ChapterStory } from '../../shared/world.js';

export const stories51: ChapterStory[] = [
  {
    id: "functional_pipelines", number: 51,
    title: "一条做完的工作线", place: "溪边流水间",
    open: "东岸送来的几桶读数混到了一块。有人问哪段码头最滑，我只找得到汇总，找不到原单。 那就给每道工序留张单。挑出来的数也要能找回它是哪一桶的。",
    description: "检查映射迭代器生成的结果和消费行为。",
    after: "最滑的是东岸第二段，已经找到巡查员写的那张原单了。 我把核过的放左边。写得不清的那几张，留给我明天去问。",
    doneTitle: "头一名来自哪一桶",
    doneDescription: "我把核过的放左边。写得不清的那几张，留给我明天去问。",
    motives: {
      map_iterators: "检查映射迭代器生成的结果和消费行为。",
      filter_predicates: "为清单定义筛选条件并核对实际通过的项目。",
      reduce_accumulator: "用累积函数合并记录，核对初值与执行顺序。",
      functional_pipeline: "将转换、筛选和累积串起来，从原数据重跑。",
      group_and_rank_records: "对实际记录分组和排名，留下可追查的排序依据。",
    },
    scenes: [
      {
        anchor: "map_iterators", title: "上游多捞来一筐", requires: [],
        lines: [
          ["阿岚", "东岸送来的几桶读数混到了一块。有人问哪段码头最滑，我只找得到汇总，找不到原单。"],
          ["小灯", "那就给每道工序留张单。挑出来的数也要能找回它是哪一桶的。"],
        ],
      },
      {
        anchor: "filter_predicates", title: "水轮只转过这一遍", requires: ["map_iterators"],
        lines: [
          ["阿岚", "第一道改好了。我回来再翻，才发现用过的那只篮已经空了。"],
          ["小灯", "需要翻第二遍的地方，我留一份。筛选也把条件写下来。"],
        ],
      },
      {
        anchor: "group_and_rank_records", title: "头一名来自哪一桶", requires: ["章末"],
        lines: [
          ["阿岚", "最滑的是东岸第二段，已经找到巡查员写的那张原单了。"],
          ["小禾", "我把核过的放左边。写得不清的那几张，留给我明天去问。"],
        ],
      },
    ],
  },
  {
    id: "error_diagnosis", number: 52,
    title: "坏掉的四张纸条", place: "故障诊断屋",
    open: "夜班夹了四张故障纸条在门上，说灯架时好时坏。换一班来，谁也弄不出同样的毛病。 我照纸条上一项项重做。哪一张能重现，就先查那一处。",
    description: "复现和修复语法、名称错误，辨明停在解析还是执行。",
    after: "四张都试过了。今天修的是灯架那一处，别的现象怎么查也留了记号。 原条别扔。后半夜再响，值班的人可以照着查。",
    doneTitle: "旧纸还夹在板上",
    doneDescription: "原条别扔。后半夜再响，值班的人可以照着查。",
    motives: {
      repair_syntax_names: "复现和修复语法、名称错误，辨明停在解析还是执行。",
      repair_lookup_errors: "修复索引和键查询，再跑一次验证目标确实存在。",
      repair_value_errors: "找到转换不了或不合要求的值，验证修法和结果。",
      repair_import_errors: "核对可用模块和导入名称，运行以确定取到正确对象。",
    },
    scenes: [
      {
        anchor: "repair_syntax_names", title: "四张纸条压在门槛上", requires: [],
        lines: [
          ["师傅", "夜班夹了四张故障纸条在门上，说灯架时好时坏。换一班来，谁也弄不出同样的毛病。"],
          ["小灯", "我照纸条上一项项重做。哪一张能重现，就先查那一处。"],
        ],
      },
      {
        anchor: "repair_lookup_errors", title: "第一张念通了", requires: ["repair_syntax_names"],
        lines: [
          ["师傅", "语句和名字修好了。下一张要第三格，抽屉只有两格。"],
          ["小灯", "那就顺着抽屉查。值不合用的、借不到工具的，各沿自己的来路找。"],
        ],
      },
      {
        anchor: "repair_import_errors", title: "旧纸还夹在板上", requires: ["章末"],
        lines: [
          ["小灯", "四张都试过了。今天修的是灯架那一处，别的现象怎么查也留了记号。"],
          ["师傅", "原条别扔。后半夜再响，值班的人可以照着查。"],
        ],
      },
    ],
  },
  {
    id: "time_workbench", number: 53,
    title: "末班车跨过午夜", place: "山口时刻房",
    open: "夜里最后一辆物资车过了十二点才到岸站。旧表给算成了比出发还早。 我把出发和到达分两天写，再算它走了多久。",
    description: "从钟点对象提取所需的小时、分钟等分量。",
    after: "两天的班次分开了。接船那班可以照着末车的时间安排。 我去跟夜班说一声。十二点以后翻一页，别站在雨里等昨天的车。",
    doneTitle: "檐下挂两页班次",
    doneDescription: "我去跟夜班说一声。十二点以后翻一页，别站在雨里等昨天的车。",
    motives: {
      clock_components: "从钟点对象提取所需的小时、分钟等分量。",
      parse_schedule: "按原单明确的日期和时刻格式解析输入。",
      date_time_parts: "分别提取同一时刻的日期和时间部分。",
      duration_arithmetic: "计算跨日时长与抵达时刻，核对日期是否随结果翻页。",
    },
    scenes: [
      {
        anchor: "clock_components", title: "钟灭后还有一站", requires: [],
        lines: [
          ["气象员", "夜里最后一辆物资车过了十二点才到岸站。旧表给算成了比出发还早。"],
          ["小灯", "我把出发和到达分两天写，再算它走了多久。"],
        ],
      },
      {
        anchor: "parse_schedule", title: "桌历还差一页", requires: ["clock_components"],
        lines: [
          ["气象员", "小时和分钟看清了。到站这一行得翻到下一页。"],
          ["小灯", "我按原单的格式再读一遍，用两根不同颜色的针来记。"],
        ],
      },
      {
        anchor: "duration_arithmetic", title: "檐下挂两页班次", requires: ["章末"],
        lines: [
          ["气象员", "两天的班次分开了。接船那班可以照着末车的时间安排。"],
          ["小禾", "我去跟夜班说一声。十二点以后翻一页，别站在雨里等昨天的车。"],
        ],
      },
    ],
  },
  {
    id: "exception_and_unpacking", number: 54,
    title: "出了岔子也能交接", place: "应急分流岗",
    open: "岸路要是被雨冲断，接应的人该去哪儿报到？旧交接单只写了平时那一条。 把几种走不通的情况写清楚，每张单都留个能找到人的地方。",
    description: "按异常类型分派处理，验证每一条失败路径。",
    after: "岸路断了，先去渡口岗。那里也走不通，就在原岗留回执。 我跑一遍夜路给他们看。等下一班到，试试只凭回执能不能找着我。",
    doneTitle: "最后一把伞收起来",
    doneDescription: "我跑一遍夜路给他们看。等下一班到，试试只凭回执能不能找着我。",
    motives: {
      exception_type_dispatch: "按异常类型分派处理，验证每一条失败路径。",
      exception_event_flow: "记录正常、异常和总会执行的收尾顺序。",
      starred_manifest: "用星号拆装散件，核对必需项与剩余项。",
      keyword_dispatch: "按名字解包并转发参数，确认交给下一岗的字段齐全。",
    },
    scenes: [
      {
        anchor: "exception_type_dispatch", title: "伞下摆了两张交接单", requires: [],
        lines: [
          ["巡查员", "岸路要是被雨冲断，接应的人该去哪儿报到？旧交接单只写了平时那一条。"],
          ["小灯", "把几种走不通的情况写清楚，每张单都留个能找到人的地方。"],
        ],
      },
      {
        anchor: "exception_event_flow", title: "走到该去的岔岗", requires: ["exception_type_dispatch"],
        lines: [
          ["巡查员", "不同的错能进不同岗棚了。晴天才签的那张纸，先别盖戳。"],
          ["小灯", "我把正常走完、出错和总要收尾的动作挨个跑一遍。"],
        ],
      },
      {
        anchor: "keyword_dispatch", title: "最后一把伞收起来", requires: ["章末"],
        lines: [
          ["小灯", "岸路断了，先去渡口岗。那里也走不通，就在原岗留回执。"],
          ["巡查员", "我跑一遍夜路给他们看。等下一班到，试试只凭回执能不能找着我。"],
        ],
      },
    ],
  },
  {
    id: "regex_fieldwork", number: 55,
    title: "风吹乱的路边纸", place: "溪边拾页亭",
    open: "小灯沿着溪边找到拾页亭，摊开刚捡到的湿纸。路边捡回几张湿纸。东岸近路的路标还在，可标的距离被泥点盖住了。 我照原纸先提取路标和距离。看不清的地方圈出来，别替写纸的人补数。",
    description: "用匹配位置把提取的信号标回原文本。",
    after: "路标和距离能分别查了，改过的地方也都能对原纸。 等雨停，我按这几张去认路。真走不到的那段，早点从船员的路册里划掉。 天快黑了。小灯收好湿纸，从溪边拾页亭走进东岸值班室，把来船时间留给早班。",
    doneTitle: "湿纸摊在檐下",
    doneDescription: "等雨停，我按这几张去认路。真走不到的那段，早点从船员的路册里划掉。",
    motives: {
      regex_signal_locations: "用匹配位置把提取的信号标回原文本。",
      regex_pattern_boundaries: "验证模式边界，避免把相邻文字和不完整路标匹配进去。",
      regex_distance_report: "提取距离报告，保留数值和原记录的对应关系。",
      regex_cleanup_frequency: "按规则清理噪声并统计剩余词频，抽查结果。",
    },
    scenes: [
      {
        anchor: "regex_signal_locations", title: "湿纸边上写着半句话", requires: [],
        lines: [
          ["小禾", "路边捡回几张湿纸。东岸近路的路标还在，可标的距离被泥点盖住了。"],
          ["小灯", "我照原纸先提取路标和距离。看不清的地方圈出来，别替写纸的人补数。"],
        ],
      },
      {
        anchor: "regex_pattern_boundaries", title: "认出的字还有针脚", requires: ["regex_signal_locations"],
        lines: [
          ["小禾", "路标找得回原纸了。背面有张写距离的，正好试试会不会多圈。"],
          ["小灯", "我另开一张单来记清掉的纸屑。问起来还能拿原件对。"],
        ],
      },
      {
        anchor: "regex_cleanup_frequency", title: "湿纸摊在檐下", requires: ["章末"],
        lines: [
          ["小禾", "路标和距离能分别查了，改过的地方也都能对原纸。"],
          ["巡查员", "等雨停，我按这几张去认路。真走不到的那段，早点从船员的路册里划掉。"],
        ],
      },
    ],
  },
];
