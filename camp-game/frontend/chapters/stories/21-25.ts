import type { ChapterStory } from '../../shared/world.js';

export const stories21: ChapterStory[] = [
  {
    id: "bubble_sort", number: 21,
    title: "一趟之后还有下一趟", place: "换位河堤 · 日落",
    open: "小灯还在同一段河堤。刚才只走一趟，最远的站号到了尽头，还有卡片夹在错误的位置。小灯得继续核对。",
    description: "先预测一步，再用真实输出核对；所有边界条件公开，可以随时回访。",
    after: "靠河堤的一批卡排完了。瞭望台还有易碎的箱子，不能照这样来回搬。",
    doneTitle: "这一段路，已经走通了。",
    doneDescription: "保留你的草稿与记录。完整目录列出后续路线与前置条件。",
    motives: {
      bubble_rounds: "走完一趟还没全顺好，就缩短一点再走下一趟。",
      bubble_stop: "要是一趟下来什么也没换，就让伙伴歇一歇。",
      bubble_count: "数数搬了多少次；下次伙伴就能决定要不要用别的办法。",
    },
    scenes: [
      {
        anchor: "bubble_rounds", title: "后面还有号放反了", requires: [],
        lines: [
          ["搬箱人", "最后一只对了。你回头看，挨着的这两只还是放反的。"],
        ],
      },
      {
        anchor: "bubble_count", title: "这趟谁也没换", requires: ["章末"],
        lines: [
          ["小灯", "没换过就可以停。后面那批是易碎箱，我们想个少搬的办法。"],
        ],
      },
    ],
  },
  {
    id: "selection_sort", number: 22,
    title: "先找到，再换过去", place: "选择瞭望台 · 晨雾",
    open: "瞭望台这批信标卡夹在薄木箱上。瞭望员请小灯看准位置再搬，免得箱子散掉。",
    description: "先预测一步，再用真实输出核对；所有边界条件公开，可以随时回访。",
    after: "第二批的站号也归位。阿岚来了一趟，带着一张刚从旧哨点取回的卡。",
    doneTitle: "这一段路，已经走通了。",
    doneDescription: "保留你的草稿与记录。完整目录列出后续路线与前置条件。",
    motives: {
      minimum_position: "先指清还没排好的箱子里，站号最小的是哪只。",
      selection_place: "找准之后搬到该到的位置，别拖着其他箱子都动。",
      selection_rounds: "给还在后面的箱子再找一次最小的，前面排好的别碰。",
    },
    scenes: [
      {
        anchor: "minimum_position", title: "薄箱子少搬几次", requires: [],
        lines: [
          ["瞭望员", "这些木箱一抬就歪。你先指准哪个号最小，我只搬那一只。"],
        ],
      },
      {
        anchor: "selection_rounds", title: "两批能合起来了", requires: ["章末"],
        lines: [
          ["瞭望员", "箱子没散，站号也顺了。阿岚在门口，说还有一张新卡。"],
        ],
      },
    ],
  },
  {
    id: "insertion_sort", number: 23,
    title: "把新记录插进队伍", place: "插入档案架 · 午后",
    open: "阿岚拿来最后一张旧哨点的卡。原来的信标已经排好了，只差给这张找到位置。",
    description: "先预测一步，再用真实输出核对；所有边界条件公开，可以随时回访。",
    after: "卡片全了。小灯带着旧接线牌和站号去山脊，看看电报线到底接在哪一段。",
    doneTitle: "这一段路，已经走通了。",
    doneDescription: "保留你的草稿与记录。完整目录列出后续路线与前置条件。",
    motives: {
      prefix_insert: "沿已经排好的那一段给新卡找位置。",
      shift_gap: "先挪开挡在那里的卡，让新来的插进去。",
      insertion_rounds: "后来的新卡一张张插，已经排好的头一截一直整齐。",
      insertion_transfer: "把新找到的哨点补进已有编号，带着整本路册去山脊。",
    },
    scenes: [
      {
        anchor: "prefix_insert", title: "阿岚最后带来的一张卡", requires: [],
        lines: [
          ["阿岚", "哨点墙上还钉着一张。我把它拆下来了。"],
          ["小灯", "放进这叠就行，前面排过的照原样放。"],
        ],
      },
      {
        anchor: "insertion_transfer", title: "山脊上的接线点", requires: ["章末"],
        lines: [
          ["阿岚", "号码都有了。你从山脊那头看看，旧接线牌上的号到底对应哪一段。"],
        ],
      },
    ],
  },
  {
    id: "binary_window", number: 24,
    title: "先看清一半在哪里", place: "区间信标台 · 晴日",
    open: "山脊的信标已经按号码排好了。小灯从中间一盏看起，顺着号码缩小接线点的范围。",
    description: "先预测一步，再用真实输出核对；所有边界条件公开，可以随时回访。",
    after: "能通电报的信标就在剩下的半段里。小灯去测距站，把消息发到正确的线上。",
    doneTitle: "这一段路，已经走通了。",
    doneDescription: "保留你的草稿与记录。完整目录列出后续路线与前置条件。",
    motives: {
      sorted_gate: "先查信标编号有没有排过，再从中间那盏开始找。",
      middle_window: "找出当前这一段中间的编号，和接线牌比较。",
      halve_window: "号码在哪一头，就留下那一半接着查。",
    },
    scenes: [
      {
        anchor: "sorted_gate", title: "从中间那盏看", requires: [],
        lines: [
          ["巡灯人", "你要找的号比这一盏小，往回走。另一边不用去了。"],
        ],
      },
      {
        anchor: "halve_window", title: "剩下这一段", requires: ["章末"],
        lines: [
          ["小灯", "应该在这里。去测距站试着接上，我要问问那只箱子。"],
        ],
      },
    ],
  },
  {
    id: "binary_search", number: 25,
    title: "把范围缩到答案处", place: "远眺测距站 · 夜空",
    open: "最后一座测距站能把消息送到指定的信标。小灯把接线牌放在手边，试着把电报发给它。",
    description: "先预测一步，再用真实输出核对；所有边界条件公开，可以随时回访。",
    after: "尼摩回了电报。他把求救信放进箱里，让水把箱子带到了林肯岛。阿岚请他把营地坐标转给接人的船。此后，回信和巡检记录陆续送到了工坊。",
    doneTitle: "电报线接通了",
    doneDescription: "到测距站旁读回电。工坊已经腾出了桌子，接下来会收到沿线各站的信。",
    motives: {
      binary_trace: "在排好的编号里找接线牌上的号码，打印每一轮查到哪儿。",
      binary_edges: "找编号时也要查到清单的头尾，接线点可能就在边上。",
      binary_cost: "比较两种方法查过多少个位置，以后给其他巡线员用。",
    },
    scenes: [
      {
        anchor: "binary_trace", title: "把电报发到正确的线上", requires: [],
        lines: [
          ["阿岚", "我在这里等回话。东岸接应的人还不知道我们在哪儿，也请他帮忙带句话。"],
          ["小灯", "接上了的话，就问一声塔博尔岛那只箱子是谁放的。"],
        ],
      },
      {
        anchor: "binary_cost", title: "尼摩回了电报", requires: ["章末"],
        lines: [
          ["尼摩", "箱子是我放的。艾尔通受伤后上不了船，我就把求救信装进箱里，让它漂到你们那边。"],
          ["阿岚（电报）", "他已经在营地了。你能把我们的位置转给来接他的船吗？"],
          ["尼摩", "能。以后船到了哪儿，我也从这条线告诉你们。"],
        ],
      },
    ],
  },
];
