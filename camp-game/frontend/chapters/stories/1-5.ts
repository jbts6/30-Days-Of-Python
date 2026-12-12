import type { ChapterStory } from '../../shared/world.js';
import { rescueNote } from '../supply-data.js';

export const stories1: ChapterStory[] = [
  {
    id: "camp", number: 1,
    title: "营地的第一盏灯", place: "林间营地 · 傍晚",
    open: "气球在暴风雨中坠落，你被冲上了林肯岛。林边营地断了电，工作台上有一台叫小灯的机器人。",
    description: "叫醒小灯，恢复营地的路灯和广播。",
    after: "路灯亮了，广播里也有人回话。阿岚在温室，她说那边的水快用完了。",
    doneTitle: "温室有人回话了",
    doneDescription: "带上小灯去温室找阿岚。",
    motives: {
      robot: "工作台上还有一块电池。装上它，问问小灯附近有没有人。",
      lamp: "雨把路标冲倒了。把岔路口的灯点亮，附近的人就能找到营地。",
      radio: "播一条消息，让岛上其他人知道这个营地已经有人。",
    },
    scenes: [
      {
        anchor: "robot", title: "风暴后的营地", requires: [],
        next: "去看看小灯",
        lines: [
          ["旁白", "气球掉进了海里。你沿林肯岛的海岸走了一段，在林边找到一座营地。灯全灭了，工作台上躺着一个小机器人。"],
          ["你", "桌上还有一块电池。先叫醒它，问问岛上有没有别人。"],
        ],
      },
      {
        anchor: "lamp", title: "小灯醒了", requires: ["robot"],
        lines: [
          ["小灯", "我是小灯。你是从海边过来的？温室那边还有人值班。"],
          ["小灯", "先把路灯打开。天快黑了，回来的人得看得清路。"],
        ],
      },
      {
        anchor: "radio", title: "广播里的回话", requires: ["章末"],
        onsite: false,
        lines: [
          ["阿岚", "这里是温室。我叫阿岚。那场雨把水渠堵了，水箱快空了。你们能来一趟吗？"],
          ["小灯", "能。就走路灯照着的那条路。"],
        ],
      },
    ],
  },
  {
    id: "greenhouse", number: 2,
    title: "温室醒来", place: "林间温室 · 午后",
    open: "阿岚在温室照看菜苗。水箱只剩半桶，得先省着用。",
    description: "查看水位，让喷头和遮阳帘恢复工作。",
    after: "喷头和遮阳帘都能用了。阿岚带你和小灯去上游，找出断水的原因。",
    doneTitle: "去上游找水",
    doneDescription: "温室能撑一会儿。去水渠查看堵住的闸门。",
    motives: {
      water: "先量一下水箱里还有多少水，才知道能不能开喷头。",
      irrigation: "让喷头只在土干的时候开。水要留到上游通了再补。",
      shade: "午后太阳晒得厉害。让遮阳帘自己放下来，免得菜苗晒坏。",
    },
    scenes: [
      {
        anchor: "water", title: "水箱快空了", requires: [],
        lines: [
          ["阿岚", "菜苗还活着。水只剩半桶，你们先帮我看看水位。"],
        ],
      },
      {
        anchor: "irrigation", title: "喷头能用了", requires: ["irrigation"],
        lines: [
          ["阿岚", "土一干，喷头就开。中午太阳太大，咱们再把遮阳帘修好。"],
        ],
      },
      {
        anchor: "shade", title: "去上游找水", requires: ["章末"],
        lines: [
          ["阿岚", "温室这边能撑一会儿了。跟我来，水渠的闸门在上游。"],
        ],
      },
    ],
  },
  {
    id: "waterway", number: 3,
    title: "水重新流动", place: "山溪水渠 · 清晨",
    open: "水堵在上游的石闸前，温室接不到水。溪边有些木板还泡在水里，先看巡检牌。",
    description: "沿水渠检查栈道、分水闸和蓄水池。",
    after: "水流回了温室，溪边的石阶也露出来了。小灯在石阶下发现一个漂来的箱子，阿岚把它搬去了补给站。",
    doneTitle: "水退了，石阶下有个箱子",
    doneDescription: "温室有水了。去补给站和阿岚一起打开漂来的箱子。",
    motives: {
      route: "雨冲掉了路标。先把要去的站点按顺序排好。",
      patrol: "让小灯沿栈道逐站查看，把淹了的地方记下来。",
      gates: "先认准通往温室的闸门，再把水放过去。",
      reservoir: "看着水位，让蓄水池补到够用就停。",
    },
    scenes: [
      {
        anchor: "route", title: "巡检牌上的水线", requires: [],
        lines: [
          ["阿岚的留言", "昨晚的水漫到巡检牌下面了。按牌上的站点走，木板泡在水里的地方先绕开。"],
        ],
      },
      {
        anchor: "gates", title: "水流向温室", requires: ["gates"],
        lines: [
          ["小灯", "水进了温室那条渠。再看一下蓄水池，水够了就关。"],
        ],
      },
      {
        anchor: "reservoir", title: "水退后发现的箱子", requires: ["章末"],
        lines: [
          ["小灯", "水退了。石阶下面卡着一只箱子，盖子还绑着绳。"],
          ["阿岚", "搬到补给站再开。来搭把手。"],
        ],
      },
    ],
  },
  {
    id: "supply", number: 4,
    title: "给救援队备补给", place: "林边补给站 · 暖午",
    open: "漂来的箱子里有张纸条。塔博尔岛上有人受伤，走不了。阿岚去找船，你和小灯帮她备好补给。",
    description: "读箱里的纸条，按清单备好船上要带的物资。",
    after: "补给已经装好。阿岚去联系船，请你带小灯去维修工坊，看看有哪些能带上船的工具。",
    doneTitle: "补给装好了",
    doneDescription: "阿岚去联系船。带小灯去维修工坊，看看哪些工具能带上船。",
    motives: {
      parcel_label: "柜里还有别人的包。先看便条上的署名，把这份补给标清楚。",
      stockroom: "照着清单查货架，看看要带的东西还有多少。",
      packing: "从货架取出要装的份数，再记下还剩多少。",
      handover: "出发前再对一遍清单。核对完，就把包裹留在交接柜。",
    },
    scenes: [
      {
        anchor: "parcel_label", title: "补给箱里的求救纸条", requires: [],
        lines: [
          ["箱里的纸条", rescueNote],
          ["阿岚的留言", "我去找船。给我留一份补给，清单在告示牌上。包上写我的名字，我回交接柜这边来拿。"],
        ],
      },
      {
        anchor: "packing", title: "货架上还剩多少", requires: ["packing"],
        lines: [
          ["小灯", "这包已经装好了。把货架上剩下的记下来，下一趟就知道还能带多少。"],
        ],
      },
      {
        anchor: "handover", title: "交接柜旁的阿岚", requires: ["章末"],
        handover: { action: "把补给交给阿岚", receipt: "阿岚接过补给包，签了收条。“我去联系船，问问东边还能不能靠岸。”" },
        lines: [
          ["阿岚", "我回来了。给船上带的补给都在这包里吧？"],
          ["小灯", "都齐了。我再去工坊看看船上有没有缺的工具。"],
        ],
      },
    ],
  },
  {
    id: "workshop", number: 5,
    title: "小灯的维修工坊", place: "维修工坊 · 午后灯光",
    open: "阿岚问到了船。船上的备用线坏了，她托你们带一捆新的过去。",
    description: "从示范台出发，给小灯装上一套能反复使用的维修工具。",
    after: "备用线备齐了。船主很久没去塔博尔岛，得先到档案室查查东岸的靠岸记录。",
    doneTitle: "小灯有了自己的工具箱。",
    doneDescription: "函数接收输入、交回结果，工坊的灯一盏盏亮起。雨夜的旧档案正在等你。",
    motives: {
      routine: "工具上船前要检查两遍。先让示范台上的检查走完两次。",
      calibration: "用同一套步骤检查不同零件。每次把要查的零件名交给工具。",
      parts_cost: "算清修好损坏部件要用几份零件，再加上船上要留的备用件。",
      measuring: "电线只能整段领。算出够用的段数，让船主到码头就能拿走。",
    },
    scenes: [
      {
        anchor: "routine", title: "船上缺一捆线", requires: [],
        lines: [
          ["阿岚", "船问到了。船主说备用线不能用了，你们帮他领一捆新的吧。"],
          ["小灯", "我先看看工具。等东西备齐，我就送去码头。"],
        ],
      },
      {
        anchor: "measuring", title: "去查靠岸记录", requires: ["章末"],
        lines: [
          ["船主", "线够了，多谢。塔博尔岛我去年只去过一次。你们帮我问问档案室，东边是从哪儿靠的？"],
          ["小灯", "我带张纸去，把路线抄回来。"],
        ],
      },
    ],
  },
];
