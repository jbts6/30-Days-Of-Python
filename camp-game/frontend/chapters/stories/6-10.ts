import type { ChapterStory } from '../../shared/world.js';

export const stories6: ChapterStory[] = [
  {
    id: "archive", number: 6,
    title: "雨水洇过的那一页", place: "旧档案室 · 雨夜",
    open: "值班簿厚得能垫桌脚。翻到去年这个月，几粒沙从书脊里落下来。小灯拿手指蘸起一粒，问你海滩上是不是还有这么多。",
    description: "替船主查一查，去年在塔博尔岛走的是哪道湾。",
    after: "旧图上，东边的小湾旁画着一只锚。值班员把图转了半圈，用铅笔在锚边添了个问号。",
    doneTitle: "铅笔画的问号",
    doneDescription: "去林子那头的通讯站，问问风暴后的水道还能不能走。",
    motives: {
      logbook: "值班簿头一行通常记着航线。把它读出来。",
      station_record: "站名和路线写在同一张卡上，抄的时候别拆散了。",
      date_trail: "两次巡查隔了几天？船主要看这份记录有多旧。",
      record_repair: "遇到泡烂的卡就做个记号，接着往下读。",
    },
    outcomes: {
      logbook: "头一行找到了，字小得像一溜蚂蚁。",
      station_record: "站名和航线对上了。小灯把它们抄在一张纸上。",
      date_trail: "两次巡查隔了几天，总算有了准数。",
      record_repair: "坏页做了记号。剩下的记录里，东湾清清楚楚。",
    },
    scenes: [
      {
        anchor: "logbook", title: "书脊里的沙", requires: [],
        lines: [
          ["值班员", "船主去年给我捎了满满一靴子沙。你瞧，抖到今天还没抖干净。"],
          ["小灯", "那他到底停在哪儿了？"],
          ["值班员", "找小字。他嫌格子小，总爱往第一行挤。"],
        ],
      },
      {
        anchor: "record_repair", title: "一只锚", requires: ["章末"],
        lines: [
          ["值班员", "东边，小湾，没错。可昨晚这场风能把我家屋顶搬到隔壁。"],
          ["小灯", "那水底的沙呢？"],
          ["值班员", "你替我问问对岸。巡林员认得去通讯站的路。"],
        ],
      },
    ],
  },
  {
    id: "forest", number: 7,
    title: "林子里的铁家伙", place: "巡林训练地 · 雨后",
    open: "拦路的旧机器已经锈穿了半边。小灯壮着胆子往前挪了一步。咣！整片林子里的鸟都飞了。",
    description: "巡林员带来两台小伙伴。帮它们分好工，把路清出来。",
    after: "枝头又有鸟叫了。顺着巡林员指的方向，你看见山谷里探出一根细细的天线。",
    doneTitle: "树梢上那根天线",
    doneDescription: "去山谷通讯站。船主还等着东岸的回话。",
    motives: {
      blueprint: "照蓝图叫醒两台伙伴，让它们各自报个名字。",
      buddy_battery: "一台要挡在前面，一台要走远路。分别看看还剩多少电。",
      field_charge: "电量见底的那台到不了路口，先给它充电。",
      forest_battle: "旧机器会反弹。让伙伴先撑起护盾，再把路障清掉。",
    },
    outcomes: {
      blueprint: "点了名，两台伙伴各应了一声。",
      buddy_battery: "一台的电量变了，另一台的读数好好地待在原处。",
      field_charge: "充完电，落在后头的伙伴追了上来。",
      forest_battle: "咣的一声过后，旧机器让开了路。",
    },
    scenes: [
      {
        anchor: "blueprint", title: "咣！", requires: [],
        lines: [
          ["小灯", "它刚才还没这么响。"],
          ["巡林员", "你刚才也没凑那么近。往后站站，瞧我带谁来了。"],
        ],
      },
      {
        anchor: "forest_battle", title: "林子里又静了", requires: ["章末"],
        lines: [
          ["巡林员", "你们瞧树梢，细的那根。"],
          ["小灯", "松树？"],
          ["巡林员", "再往左。那棵树要是结了松果，我把帽子吃了。"],
        ],
      },
    ],
  },
  {
    id: "signal", number: 8,
    title: "东岸请回答", place: "山谷通讯站 · 入夜",
    open: "耳机里传来半句话：“石屋里……”接着是一阵像撕布似的响声。通讯员伸出一根指头，屋里谁也没再说话。",
    description: "找出还能接通的站点，再试一次东岸。",
    after: "通讯员把耳机摘下来，揉了揉耳朵。纸上那个人终于有了名字。阿岚念了一遍：“艾尔通。”",
    doneTitle: "石屋里的艾尔通",
    doneDescription: "小船能进东湾。还得请气象站看看，几时能走。",
    motives: {
      signal_status: "把接得通和暂时没回音的站分开，免得白等。",
      signal_data: "接通的站送来了气温。把报文里的数字抄给气象员。",
      signal_retry: "过了等候时间还没回音，就再呼叫一次。",
      relay_messages: "把各站的回报和站名对好，交给阿岚。",
    },
    outcomes: {
      signal_status: "通讯员在接通的站名边上画了个圈。",
      signal_data: "断断续续的报文里，气温读得很清楚。",
      signal_retry: "第二声呼叫刚落，耳机里就有人答话了。",
      relay_messages: "东岸报来了伤员的位置。阿岚拿着抄件往码头跑了。",
    },
    scenes: [
      {
        anchor: "signal_status", title: "半句话", requires: [],
        lines: [
          ["通讯员", "别碰旋钮。刚才那声在右耳，你听呢？"],
          ["小灯", "我两边都听见了。"],
          ["通讯员", "你只有一根天线，倒省事。"],
        ],
      },
      {
        anchor: "relay_messages", title: "请把名字再说一遍", requires: ["章末"],
        onsite: false,
        lines: [
          ["东岸哨点", "艾尔通。艾，尔，通。腿伤了，下不了石阶。小船走东湾，千万别走北面。"],
          ["阿岚", "记下了。劳驾告诉他，船已经借着了。"],
          ["东岸哨点", "他问几个人来。说他那儿只剩两只碗。"],
        ],
      },
    ],
  },
  {
    id: "weather", number: 9,
    title: "等风转向", place: "山坡气象站 · 晨光",
    open: "船上什么都有了，连第三只碗也有了。只差一阵合适的风。气象员还在坡顶等今天的第一张记录。",
    description: "整理气温和雨量。阿岚出海这几天，温室也得有人浇水。",
    after: "风向袋软了下来。气象员夹着本子下了坡，在船主摊开的手心里写了两个字：明早。",
    doneTitle: "明早开船",
    doneDescription: "阿岚要去广场找人接夜班。陪她走一段吧。",
    motives: {
      temperature_mean: "这几天平均有多冷？气象员等着往航行簿上填。",
      temperature_span: "最冷和最暖差几度，关系到船上要添几条毯子。",
      rain_table: "逐日读出雨量。回来的时候，岸上哪天积过水得有个底。",
      water_plan: "算好每天还要浇多少水，留张单子给看温室的人。",
    },
    outcomes: {
      temperature_mean: "气象员在温度表下添了一道横线。",
      temperature_span: "最冷和最暖差多少，船主心里有数了。",
      rain_table: "每天的雨量都抄好了，连没下雨的那天也在。",
      water_plan: "浇水的单子挂在了棚门口，谁来照看都成。",
    },
    scenes: [
      {
        anchor: "temperature_mean", title: "船头那只碗", requires: [],
        lines: [
          ["阿岚", "多带了一只，万一磕破呢。"],
          ["小灯", "你刚才又拿了一只。"],
          ["阿岚", "你怎么什么都数？那只是给你洗零件的。"],
        ],
      },
      {
        anchor: "water_plan", title: "风向袋垂下来了", requires: ["章末"],
        lines: [
          ["气象员", "明早。东湾。告诉船主，早饭在船上吃。"],
          ["阿岚", "我这就去找人接夜班。回来的时候，岸上得有盏灯。"],
        ],
      },
    ],
  },
  {
    id: "services", number: 10,
    title: "请替我留一盏灯", place: "营地服务广场 · 黄昏",
    open: "阿岚的船出海了。广场上，来接夜班的人把地图举到灯底下，转了两回，海还在山的上头。",
    description: "把路和取水处写进营地指南，夜里有人来问也能找到。",
    after: "靠岸时，艾尔通坚持自己迈最后一步。上了岸，他看完你递来的求救信，摇摇头：“这字我不认得。”",
    doneTitle: "谁替他写了信",
    doneDescription: "艾尔通提起石屋外有条旧电报线。溪谷的工具棚里还留着巡线用的家什。",
    motives: {
      guide_data: "夜里看不清招牌。把营地名和问候语放在指南开头。",
      route_desk: "有人问路，有人找水。答不上来的问题也别叫人空等。",
      wsgi_gate: "从柜台试问一次，看看来人能读到什么。",
      camp_guide: "让夜班的人自己翻翻指南，试着找到码头。",
    },
    outcomes: {
      guide_data: "营地的名字和你的问候写在了指南首页。",
      route_desk: "问路的和找水的，各得了一句答复。",
      wsgi_gate: "从柜台这头问，另一头已经能收到回话。",
      camp_guide: "夜班的人拿走了指南，码头那头也亮起了灯。",
    },
    scenes: [
      {
        anchor: "guide_data", title: "倒过来的海", requires: [],
        lines: [
          ["阿岚", "你看这姑娘，拿着地图都快走进海里去了。"],
          ["小灯", "也许她是在看回来的路。"],
          ["阿岚", "那就劳驾你，把去的路也给她画上。"],
        ],
      },
      {
        anchor: "camp_guide", title: "艾尔通上岸", requires: ["章末"],
        onsite: "艾尔通",
        lines: [
          ["阿岚", "这张纸，你在哪儿放进箱子的？"],
          ["艾尔通", "我？门槛离床七步。头几天我连第三步都没走到。"],
          ["小灯", "那屋里还有谁？"],
          ["艾尔通", "有一回，墙外的电报线响了。我敲了敲墙。那头也敲了敲。"],
        ],
      },
    ],
  },
];
