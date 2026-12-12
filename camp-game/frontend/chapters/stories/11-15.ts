import type { ChapterStory } from '../../shared/world.js';

export const stories11: ChapterStory[] = [
  {
    id: "valley", number: 11,
    title: "溪谷工具箱", place: "溪谷工具棚 · 午后",
    open: "溪谷工具箱还留着巡线用的钳子、绳子和旧卡片。小灯想先查清林肯岛这头的电报线从哪儿走。",
    description: "建议完成第四章后前来。用长度、切片与原地修改，照料不同的清单。",
    after: "轻一点的工具包备好了。箱底还压着一张旧路线卡，第一站标在溪桥边。",
    doneTitle: "工具箱齐了，前方有两条新路。",
    doneDescription: "已完成第四章交接柜后的序列补课。第十二章路线记录与第十三章物资分类所已分别开放，可以任选其一。",
    motives: {
      rack_count: "先数完工具再出发，少一件就没法在山口补修。",
      trail_cut: "从长长的路单剪出这次要走的一段。",
      date_tag: "给零件贴上巡检日，别把新、旧工具拿混。",
      stock_note: "去之前查清想带的东西到底有没有。",
      pack_change: "路变了，把用不上的东西换下来。",
      light_pick: "选出够用又好背的一套，给过路时扶栏留一只手。",
    },
    scenes: [
      {
        anchor: "rack_count", title: "巡线要带什么", requires: [],
        lines: [
          ["工具管理员", "想找这岛上的旧电报线？工具架有钳子和绳子。箱子留这儿吧，过溪得空一只手。"],
          ["小灯", "我先挑几件够用的。看看箱里还有没有旧路线卡。"],
        ],
      },
      {
        anchor: "light_pick", title: "箱底的溪桥", requires: ["章末"],
        lines: [
          ["阿岚", "箱底还有张巡线卡。第一站写的是溪桥，拿着去问。"],
        ],
      },
    ],
  },
  {
    id: "route_records", number: 12,
    title: "固定的路线记录", place: "溪边路线档案站 · 薄暮",
    open: "一张旧卡从溪桥写起，另一张从木牌写起。小灯要把两段巡线记录接起来。",
    description: "前置是溪谷工具箱，不需要先学集合。创建固定记录，再改一份不会覆盖原档的草稿。",
    after: "两段接在了木牌边。再往前的线路牌褪了色，库房里还有巡线员留下的标牌。",
    doneTitle: "原档与草稿，各有自己的位置。",
    doneDescription: "这里的记录可以随时回访与重新试验。",
    motives: {
      waypoint: "认准一张站点卡上各项写的是什么。",
      route_check: "看看想找的站点是否真的在这条线上。",
      route_join: "把两段能接起来的路排在一张纸上。",
      shift_swap: "让交接巡路的伙伴对上各自负责的站点。",
      draft_route: "在草稿上改路线，再留下大家都能照着走的定稿。",
    },
    scenes: [
      {
        anchor: "waypoint", title: "桥和木牌隔多远", requires: [],
        lines: [
          ["早班巡查员", "我这张到溪桥。你那张从哪儿起？"],
          ["晚班巡查员", "木牌。上回涨水，我从桥上只看见它半截。"],
        ],
      },
      {
        anchor: "draft_route", title: "接在木牌边", requires: ["章末"],
        lines: [
          ["早班巡查员", "两段接得上。再往前牌子掉了，库房存着几块旧的。"],
        ],
      },
    ],
  },
  {
    id: "classification", number: 13,
    title: "物资分类所", place: "溪口物资分类所 · 晨光",
    open: "库房把旧线路牌和巡线物资放在一起。好几只袋子的纸签重复了，先弄清能带走什么。",
    description: "完成溪谷工具箱即可进入，不要求先完成元组章。集合按内容归类，不靠先后位置。",
    after: "巡线用品凑齐了。从旧标牌上抄下的几个编号，得拿去核对是不是站号。",
    doneTitle: "分类清楚了，可以出发了。",
    doneDescription: "这里的记录可以随时回访与重新试验。",
    motives: {
      unique_tags: "重复的标签不能当成两袋东西。先认清这里有几种。",
      arrival_log: "把今天送来的物资补进记录。",
      checkout_log: "借出去的先划掉，别让别人以为还在。",
      shared_needs: "找出两边都需要的东西，让大家先凑这一份。",
      gap_check: "找出袋子里还缺什么，省下回头跑的一趟。",
      expedition_kit: "把两处现成的用品凑成一套能带上山的行装。",
    },
    scenes: [
      {
        anchor: "unique_tags", title: "同一袋写了两遍", requires: [],
        lines: [
          ["库房帮手", "绳子就一袋。这张纸抄了两遍，可别按两袋领。"],
        ],
      },
      {
        anchor: "expedition_kit", title: "铁牌上的数字", requires: ["章末"],
        lines: [
          ["库房帮手", "备用物资在门边。还有这几块从电报线旁捡的铁牌，带去问问编号。"],
        ],
      },
    ],
  },
  {
    id: "basics_return", number: 14,
    title: "回到基础工位", place: "基础工位 · 晨光",
    open: "旧铁牌和物资纸签上都有数字。一张写的是站号，另一张写的是份数，得先分清。",
    description: "用三组不同记录核对同一套规则；每组输入都提前公开。",
    after: "数目和站号分开了。巡线队先到箱场分物资，顺便给夜里要用的灯充电。",
    doneTitle: "这一段路，已经走通了。",
    doneDescription: "草稿与记录已经保留。完整目录列出后续路线与前置条件。",
    motives: {
      type_desk: "先看看纸条上各项是什么类型，才不会拿站名去算加法。",
      cast_labels: "把应该用来数份数的文字换成能计算的数字。",
      truth_labels: "分清哪些值真的表示有东西，哪些只是空着。",
      share_measure: "把东西按人数分一分，分不完的也要记下来。",
    },
    scenes: [
      {
        anchor: "type_desk", title: "这个四是哪一种", requires: [],
        lines: [
          ["小灯", "这张写四号，另一张也写四。箱里有四份，还是这箱送去四号站？"],
        ],
      },
      {
        anchor: "share_measure", title: "站号单放", requires: ["章末"],
        lines: [
          ["工位帮手", "份数可以拿来分。站号另抄一张，去箱场时别混在发货单里。"],
        ],
      },
    ],
  },
  {
    id: "measurements", number: 15,
    title: "量具与计数台", place: "量具台 · 箱场",
    open: "分好物资以后，巡线的人要摸黑过山口。箱场先按每队的份数准备，再核对灯的电量。",
    description: "用三组不同记录核对同一套规则；每组输入都提前公开。",
    after: "灯和物资分好了。哨所的人要等路况合适才放行，先把他们手里的路线和信号对上。",
    doneTitle: "这一段路，已经走通了。",
    doneDescription: "草稿与记录已经保留。完整目录列出后续路线与前置条件。",
    motives: {
      crate_divide: "先算能装满几箱，再看看还有多少东西没入箱。",
      power_check: "出发前看看电量到没到安全线。",
      charge_update: "给灯充过电后，别再拿旧数字判断它能走多远。",
      daily_total: "把一天送来的几趟物资加在一起，才知道能帮多少人。",
    },
    scenes: [
      {
        anchor: "crate_divide", title: "给夜巡分箱", requires: [],
        lines: [
          ["箱场帮手", "每队领一箱。散的留给值班台，别让谁提着半箱就走。"],
        ],
      },
      {
        anchor: "daily_total", title: "灯在门边", requires: ["章末"],
        lines: [
          ["箱场帮手", "东西齐了。到哨所先问一句，昨晚山口又下了雨。"],
        ],
      },
    ],
  },
];
