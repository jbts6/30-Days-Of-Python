import type { ChapterStory } from '../../shared/world.js';

export const stories21: ChapterStory[] = [
  {
    id: "bubble_sort", number: 21,
    title: "不必再搬的那一回", place: "运货河堤 · 日落",
    open: "河堤上，末尾几只箱子已经排得整整齐齐。你从队头往回走，才发现同一个人又在搬同一只箱子。",
    description: "每趟少走一段。哪一趟从头到尾都没换过，就可以歇了。",
    after: "最后一趟，搬箱人两手空空走到了头。他折回来，非要请你也走一趟。",
    doneTitle: "空着手走完河堤",
    doneDescription: "下一批箱子里装着玻璃灯罩。想个少搬几回的办法。",
    motives: {
      bubble_rounds: "走完一趟，记下箱子的次序。再走时，已经就位的那头就不用管了。",
      bubble_stop: "要是整趟都用不着换，今天的活儿就到这儿。",
      bubble_count: "搬箱人想知道，今天到底换了多少回。",
    },
    outcomes: {
      bubble_rounds: "箱子逐趟排开，号小的都到了前头。",
      bubble_stop: "这一趟没人换位，大家可以放下箱子了。",
      bubble_count: "小灯报完换箱的次数，搬箱人揉了揉肩膀。",
    },
    scenes: [
      {
        anchor: "bubble_rounds", title: "又是你", requires: [],
        lines: [
          ["搬箱人", "我认得这只箱子。右下角那道划痕，是我皮带扣刮的。"],
          ["小灯", "左下角那道呢？"],
          ["搬箱人", "……还是我。"],
        ],
      },
      {
        anchor: "bubble_count", title: "最后一趟", requires: ["章末"],
        lines: [
          ["小灯", "我数过了。一回也没换。"],
          ["你", "他特地叫咱们走这一趟，就为这个？"],
          ["小灯", "嗯。原来这条堤上看得见落日。"],
        ],
      },
    ],
  },
  {
    id: "selection_sort", number: 22,
    title: "玻璃箱里的一声响", place: "山腰瞭望台 · 晨雾",
    open: "瞭望员在箱盖上写了四个大字：里头有灯。写完想了想，又在“灯”前面挤进去一个“薄”字。",
    description: "每回看准最小的号再动手。灯罩经不起一路颠。",
    after: "最后一箱落地，里头叮的一响。瞭望员屏住气揭开盖子。是枚纽扣。",
    doneTitle: "少了一枚纽扣",
    doneDescription: "阿岚在档案架边等你。她还找到了一张站卡。",
    motives: {
      minimum_position: "哪只箱子的号最小？先指出它的位置。",
      selection_place: "把挑中的箱子换到这段最前头。",
      selection_rounds: "每次排定一只，余下的接着挑，直到全排好。",
    },
    outcomes: {
      minimum_position: "最小的号找到了，指的是头一只。",
      selection_place: "一抬一放，头一只箱子就位了。",
      selection_rounds: "箱子全都排好了。瞭望员低头找起了纽扣。",
    },
    scenes: [
      {
        anchor: "minimum_position", title: "四个半字", requires: [],
        lines: [
          ["瞭望员", "我说怎么越看越别扭。薄灯，哪有这种词？"],
          ["你", "写个“轻”字呢？"],
          ["瞭望员", "那他们就敢一人扛两箱了。"],
        ],
      },
      {
        anchor: "selection_rounds", title: "一枚铜扣", requires: ["章末"],
        lines: [
          ["瞭望员", "谁的衣服少颗扣子？"],
          ["小灯", "您先低头瞧瞧。"],
          ["瞭望员", "哎哟。吓得我连扣子都崩了。"],
        ],
      },
    ],
  },
  {
    id: "insertion_sort", number: 23,
    title: "钉在墙上的那一张", place: "哨所档案室 · 午后",
    open: "阿岚举着一张被烟熏黄的卡片。卡片左上角有个洞。她说从记事起，这张纸就钉在哨所的墙上。",
    description: "替迟来的站卡找个位置。前头排好的那叠别弄乱。",
    after: "卡片滑进空隙。两旁那些断掉的墨线接成了一条，越过山脊，停在海边一个小小的圆圈上。",
    doneTitle: "墨线越过了山脊",
    doneDescription: "带齐站号，去山脊核对那块缺角的接线牌。",
    motives: {
      prefix_insert: "从排好的那一段里，找出新卡该插在哪儿。",
      shift_gap: "把挡路的卡往后挪一格，给新卡留个空。",
      insertion_rounds: "后面的卡一张张插，每插好一张就理一遍手里的牌。",
      insertion_transfer: "把新来的哨点编进路册，再看看整条线通到哪儿。",
    },
    outcomes: {
      prefix_insert: "新卡插进去了，旁边的卡还排得好好的。",
      shift_gap: "空位让出来了，迟到的那张卡刚好放得下。",
      insertion_rounds: "卡片一张张归了位，桌边空出来了。",
      insertion_transfer: "换了一叠新卡，墨线还是稳稳接上了。",
    },
    scenes: [
      {
        anchor: "prefix_insert", title: "墙上白了一块", requires: [],
        lines: [
          ["阿岚", "撬了半天。钉子底下还压着我小时候量身高画的道道。"],
          ["小灯", "高到哪儿？"],
          ["阿岚", "你再长个轮子，差不多。"],
        ],
      },
      {
        anchor: "insertion_transfer", title: "海边的圆圈", requires: ["章末"],
        lines: [
          ["阿岚", "小时候我问过那是什么地方。他们说，等你长到钉子那么高就带你去。"],
          ["你", "后来呢？"],
          ["阿岚", "后来我就忘了问。走，趁我还记得。"],
        ],
      },
    ],
  },
  {
    id: "binary_window", number: 24,
    title: "山脊从中间分开", place: "山脊信标台 · 晴日",
    open: "从山脊往下看，信标一直排到海雾里。巡灯人摘下帽子，扣住图的一头：“这半边，今儿能省点脚力。”",
    description: "先看站号排好了没有，再从正中那盏往两头找。",
    after: "纸上只剩一小段露在外面。就在那一段的尽头，测距站窗子里亮起了光。",
    doneTitle: "雾里的小窗",
    doneDescription: "带接线牌去测距站。那里能往指定的信标发报。",
    motives: {
      sorted_gate: "号码要是乱的，光看中间那盏可没用。先查顺序。",
      middle_window: "找出眼下这段路正中的站号，和铁牌上的比一比。",
      halve_window: "划去肯定不在的那一边，把余下的范围圈出来。",
    },
    outcomes: {
      sorted_gate: "这段站号有没有排好，巡灯人已经知道了。",
      middle_window: "正中那盏找到了，两头的站号也标好了。",
      halve_window: "图上又折起半边，剩下的路一眼就看得过来。",
    },
    scenes: [
      {
        anchor: "sorted_gate", title: "帽檐底下", requires: [],
        lines: [
          ["巡灯人", "比中间这盏小，是吧？那就往回走。"],
          ["小灯", "帽子底下那些都不看了？"],
          ["巡灯人", "脚底板要是会说话，这会儿该谢你了。"],
        ],
      },
      {
        anchor: "halve_window", title: "等一等", requires: ["章末"],
        lines: [
          ["小灯", "先别把图收起来。你看那扇窗。"],
          ["你", "亮了两下，又亮了一长下。"],
          ["小灯", "跟线里的声音一模一样。"],
        ],
      },
    ],
  },
  {
    id: "binary_search", number: 25,
    title: "海底来的电报", place: "远眺测距站 · 夜空",
    open: "你把接线牌搁到电键旁。阿岚在纸上写了三个问题，划掉两个。最后递过来的一行是：“箱子是您放的吗？”",
    description: "按铁牌上的号码接通电报线，等那头回话。",
    after: "“是我。尼摩。”那头答应替你们转发坐标。临收线，他问了一件怪事：西渡口的船还开吗？",
    doneTitle: "署名尼摩",
    doneDescription: "接应船正在问东岸的水深。回信都送到了工坊。",
    motives: {
      binary_trace: "从排好序的站号里找目标，每一轮查到哪儿都印出来。",
      binary_edges: "头一盏和末一盏都试试。名单上没有的号也得有回音。",
      binary_cost: "比一比两种找法各查了多少处，下回就知道该带哪张表。",
    },
    outcomes: {
      binary_trace: "每回查到的站号，都留在了电报台旁。",
      binary_edges: "两端都查过了。找不到的号码也有了答复。",
      binary_cost: "两种找法各要走多远，巡灯人这回能挑条近路了。",
    },
    scenes: [
      {
        anchor: "binary_trace", title: "删掉的两行", requires: [],
        lines: [
          ["阿岚", "“您是谁？”划了。“您在哪儿？”也划了。"],
          ["小灯", "为什么呀？"],
          ["阿岚", "人家救了人，连张署名的纸也没留。我倒先查起户口来了。"],
        ],
      },
      {
        anchor: "binary_cost", title: "接线员抄下的原文", requires: ["章末"],
        lines: [
          ["尼摩", "是我。那天他敲了七下墙。我把信装进箱子，赶上了往林肯岛去的潮水。"],
          ["阿岚（电报）", "艾尔通已平安上岸。烦请转告接应船，我们在林肯岛东岸。"],
          ["尼摩", "坐标已转。另问：西渡口还开船吗？我每天都收到一份过河名单。尼摩。"],
        ],
      },
    ],
  },
];
