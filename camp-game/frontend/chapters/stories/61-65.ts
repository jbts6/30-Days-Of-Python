import type { ChapterStory } from '../../shared/world.js';

export const stories61: ChapterStory[] = [
  {
    id: "objects_state_models", number: 61,
    title: "各人的账各人记", place: "营地工坊",
    open: "工坊里摊着两本账，一本记上船的行李，一本记留在岛上的家当。艾尔通拄着桌沿站了一会儿，把两本都拉到跟前，签了两次名。",
    description: "把各人的领用和归还分开记，免得动一笔，两本都跟着变。",
    after: "艾尔通来还毯子，又借走一盏手提灯。阿岚追到门口问他去哪儿。他抬起手腕看了看表：“我想试试，从东岸走到桥头，得花多长时间。”",
    doneTitle: "他想自己走一趟",
    doneDescription: "去候船室看看船期。艾尔通的名字先留在两本账上，等他自己拿主意。",
    motives: {
      instance_defaults_isolation: "给每人一本新账。刚翻开第一页，里头不该有上一个人的东西。",
      inheritance_dispatch: "换两个人当班，听听他们怎么回答同一句问话。",
      statistics_class_report: "把几天的读数收在一起，想查哪项统计结果就取哪一项。",
      person_account_ledger: "每个人的收入、开支分开算，看看各自还剩多少。",
    },
    outcomes: {
      instance_defaults_isolation: "两本新账各记各的，谁也没多欠一笔。",
      inheritance_dispatch: "同样的问话，值班的两位各有各的答法。",
      statistics_class_report: "这几天的数进了同一本，想查哪一项都翻得到。",
      person_account_ledger: "毯子和提灯各有去处，艾尔通在账末签了名。",
    },
    scenes: [
      {
        anchor: "instance_defaults_isolation", title: "两本都签了名", requires: [],
        lines: [
          ["阿岚", "我问他行李是要装船，还是搬回屋去。他说能不能两边都先给他留个地方。"],
          ["小灯", "那他的东西怎么办？"],
          ["阿岚", "就一个小包，搁我这儿吧。等他想好了再搬也来得及。"],
        ],
      },
      {
        anchor: "inheritance_dispatch", title: "划掉一笔", requires: ["instance_defaults_isolation"],
        lines: [
          ["阿岚", "这床毯子得从他账上划掉。咦，他人呢？刚才还在这儿。"],
          ["小灯", "在灯架那边。他试了好几盏，挑了个提起来最轻的。"],
        ],
      },
      {
        anchor: "person_account_ledger", title: "借灯的人", requires: ["章末"],
        lines: [
          ["阿岚", "他这条腿，去一趟桥头，怕是走到一半就得歇。"],
          ["小禾", "我知道哪儿有条长凳，咱们挪到半道去吧。"],
          ["小禾", "他要是愿意坐，我就陪他坐一会儿。"],
        ],
      },
    ],
  },
  {
    id: "html_scraping_workshop", number: 62,
    title: "墙上那张泊位表", place: "旧站信息亭",
    open: "候船室的泊位表从房梁一直挂到地上。旅人说船期就在最底下一行，得先把靠墙的长凳挪开。你们一抬，一地瓜子壳。",
    description: "把旧表逐行抄成能查的记录。空着的格子也有位置。",
    after: "接应船泊在东岸，只停一夜。小禾念完开船的时辰，手指又往右挪了挪。末尾那格还有四个字：“可携家眷”。",
    doneTitle: "只留一夜",
    doneDescription: "把抄好的泊位表带到隔壁，看看换间屋、换个人，还能不能查到船期。",
    motives: {
      html_table_to_json: "逐行读出网页表格里的每一格，按原来的行列顺序存成 JSON。",
    },
    outcomes: {
      html_table_to_json: "墙上的表抄完了。挪走长凳才看见的那一行也在。",
    },
    scenes: [
      {
        anchor: "html_table_to_json", title: "凳子挪开了", requires: [],
        lines: [
          ["旅人", "让这凳子挡了多少年了。底下那行谁看得清，帮忙念念？"],
          ["小灯", "我看得清。您先别放手，我还差最后一格没抄。"],
        ],
      },
      {
        anchor: "html_table_to_json", title: "家眷算谁", requires: ["章末"],
        lines: [
          ["旅人", "可携家眷。你们俩要是一块儿上船，算不算一家人？"],
          ["小禾", "你问小灯。"],
          ["小禾", "上回我去借条干毛巾，它捏着一头不肯撒手，说另一半得留给家里那个人擦脸。"],
        ],
      },
    ],
  },
  {
    id: "isolated_python_environment", number: 63,
    title: "借间空屋", place: "隔壁作坊",
    open: "隔壁屋子刚搬空，靠墙的地方还有一圈浅印。师傅把清单从门缝里塞进来：“这回你们就照着这张纸装。我那张桌子，谁也不许再翻了。”",
    description: "照清单在空屋里装好查表工具，试着单独用一次。",
    after: "隔着木板，你听见有人一字不差地报出了船期。师傅拉开门，一张纸条从门缝里掉了下来：“还想借把扫帚，清单上没写。”",
    doneTitle: "空屋开张",
    doneDescription: "气象员送来一长卷读数。去帮他腾张够大的桌子。",
    motives: {
      venv_dependency_lifecycle: "新建一个独立环境，照清单装好需要的包。卸下一个，再装回去，看看查表时有什么变化。",
    },
    outcomes: {
      venv_dependency_lifecycle: "只用清单上的东西，隔壁也查到了接应船的泊位和开船时刻。",
    },
    scenes: [
      {
        anchor: "venv_dependency_lifecycle", title: "隔墙有耳", requires: [],
        lines: [
          ["师傅", "装到一半缺什么，就在纸上记一笔。先别回来拿，我要看看单子上漏了什么。"],
          ["小灯", "那我现在就缺一样。"],
          ["师傅", "缺什么？"],
          ["小灯", "写字的笔。"],
        ],
      },
      {
        anchor: "venv_dependency_lifecycle", title: "第一件要借的东西", requires: ["章末"],
        lines: [
          ["师傅", "扫帚在门后头。刚才不是说一件也没缺吗？"],
          ["小灯", "查船期没缺。可您一挪桌子，墙角底下全是瓜子壳，我总得扫扫吧。"],
        ],
      },
    ],
  },
  {
    id: "numpy_array_basics", number: 64,
    title: "一卷比桌子长的纸", place: "气象网格棚",
    open: "气象员抱着纸卷往后退，退出门去还没展开一半。沿岸各站每隔一刻钟报一次风和雾，一回就占一整行。",
    description: "把读数排成网格，找出哪几处最先起雾。",
    after: "小灯把三枚图钉按进地图里。你顺着图钉连起来的那条路看过去，一头是东岸，另一头正是艾尔通要去的溪桥。",
    doneTitle: "三枚蓝图钉",
    doneDescription: "去栽培庭借几只育苗盘。气象员想照着岛上的地势摆一遍，看看雾会往哪儿走。",
    motives: {
      numpy_array_types: "把读数放进数组，先查查有几行几列，每个数是什么类型。",
      numpy_vector_operations: "这一整排都要换单位，试试一次算完。",
      numpy_index_grids: "按行列找出那几座站的读数，再看看附近的站报了什么。",
    },
    outcomes: {
      numpy_array_types: "长纸卷收起来了，读数排成了方方正正的几行。",
      numpy_vector_operations: "一整排测点换好了单位。",
      numpy_index_grids: "三枚图钉钉在了最先起雾的地方。",
    },
    scenes: [
      {
        anchor: "numpy_array_types", title: "纸卷的尽头", requires: [],
        lines: [
          ["气象员", "门给我留着！纸还有好长一截呢。"],
          ["小灯", "您别再往后退了，后头是台阶。把那一头递回来吧，咱们在桌上折着看。"],
        ],
      },
      {
        anchor: "numpy_vector_operations", title: "一刻钟一行", requires: ["numpy_array_types"],
        lines: [
          ["气象员", "顺着这一行看，涂蓝的几处是同时起雾的。"],
          ["小灯", "我找到桥了。这一行还是白的，下一行就蓝了。"],
          ["气象员", "只隔了一刻钟？把图拿来，咱们得看看他走到哪儿了。"],
        ],
      },
      {
        anchor: "numpy_index_grids", title: "图钉扎在哪儿", requires: ["章末"],
        lines: [
          ["小灯", "三枚图钉够吗？我还可以去隔壁拿。"],
          ["气象员", "够了。你快去找小禾，告诉她今晚桥上有雾。"],
          ["气象员", "对了，问她借几只空的育苗盘，我想再看得仔细些。"],
        ],
      },
    ],
  },
  {
    id: "numpy_shape_patterns", number: 65,
    title: "窗台上的小岛", place: "栽培试验庭",
    open: "小禾腾空几只育苗盘，把深浅不一的石子摆进小格子里。摆到岛的西边，盘子不够了。她看看窗台，把自己的饭盒推了过去。",
    description: "照着观测图，把深浅两色的石子排进浅盘里，拼出一座小岛。",
    after: "一阵潮风从院里吹进来。你低头看着盘里那条黑石子铺的路，再抬头朝窗外找。雾刚漫过桥，整条路都不见了。",
    doneTitle: "饭盒里的西渡口",
    doneDescription: "桥头的灯得再抬高些。去量一量灯架。",
    motives: {
      numpy_reshape_copy: "把长排改成方盘，动一格看看原来那排会不会跟着变。",
      numpy_stack_repeat: "把几只浅盘拼起来，缺的那排照原样补齐。",
      numpy_checkerboard: "深浅两色交错着摆，先看清第一格从哪种颜色起。",
    },
    outcomes: {
      numpy_reshape_copy: "长排改成了方盘。你试着挪动一格，回头看了看原先那排。",
      numpy_stack_repeat: "接上最后一排，西渡口也摆进去了。",
      numpy_checkerboard: "深浅相间的格子一路排到窗沿。",
    },
    scenes: [
      {
        anchor: "numpy_reshape_copy", title: "借了饭盒", requires: [],
        lines: [
          ["小禾", "等一下，饭盒里那两颗白的别算。"],
          ["小灯", "那不是海边的石头吗？"],
          ["小禾", "那是米饭。刚才急着过来，我还没来得及洗饭盒。"],
        ],
      },
      {
        anchor: "numpy_stack_repeat", title: "对着窗外摆", requires: ["numpy_reshape_copy"],
        lines: [
          ["小禾", "这道是桥。顺着这排再往上走三格，就是你们家。"],
          ["小灯", "能把我们家这颗换大一点吗？我一眨眼就找不着了。"],
          ["小禾", "行，换颗红的吧。这下你从哪边都认得出来。"],
        ],
      },
      {
        anchor: "numpy_checkerboard", title: "雾过了桥", requires: ["章末"],
        lines: [
          ["小禾", "雾过桥了！您刚才指的那条路，我在窗前都看不见了。"],
          ["气象员", "帮我把盘子留在这儿。快去跟桥下的人说一声，趁还看得见灯架，把灯往上抬一格。"],
        ],
      },
    ],
  },
];
