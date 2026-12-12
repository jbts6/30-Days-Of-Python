import type { ChapterStory } from '../../shared/world.js';

export const stories36: ChapterStory[] = [
  {
    id: "tuple_operations", number: 36,
    title: "不能改的旧路线", place: "路册定稿室",
    open: "阿岚想在旧路册上描一条去东岸的新路。原来那条线是守岸人记的，先别擦。 我另描一份给她。哪条是原路，哪条是现在能走的，等试走再定。",
    description: "查询固定路线的次数与位置，再建立改版；不靠强改元组来覆盖历史。",
    after: "原稿和新路线已经分开了。旧路上的礁石记号还在。 我带新稿去走一遍，原稿留在柜里。",
    doneTitle: "新旧卷轴各自收好",
    doneDescription: "我带新稿去走一遍，原稿留在柜里。",
    motives: {
      tuple_methods: "查询固定路线的次数与位置，再建立改版；不靠强改元组来覆盖历史。",
      tuple_unpack_delete: "旅人需要按组携带路线；解包出正确部分，并明确删除名字不会变成编辑元组内容。",
    },
    scenes: [
      {
        anchor: "tuple_methods", title: "旧路线不能擦掉", requires: [],
        lines: [
          ["档案员", "阿岚想在旧路册上描一条去东岸的新路。原来那条线是守岸人记的，先别擦。"],
          ["小灯", "我另描一份给她。哪条是原路，哪条是现在能走的，等试走再定。"],
        ],
      },
      {
        anchor: "tuple_unpack_delete", title: "新稿离开了石柜", requires: ["tuple_methods"],
        lines: [
          ["档案员", "旧路线里有几处重复已经查到，改版得到的是新记录，旧卷没有被撬开。"],
          ["旅人", "我来核对分组。名字拿走和物件被改坏，是两件不同的事。"],
        ],
      },
      {
        anchor: "tuple_unpack_delete", title: "新旧卷轴各自收好", requires: ["章末"],
        lines: [
          ["档案员", "原稿和新路线已经分开了。旧路上的礁石记号还在。"],
          ["小灯", "我带新稿去走一遍，原稿留在柜里。"],
        ],
      },
    ],
  },
  {
    id: "set_method_operations", number: 37,
    title: "两支队伍的背包", place: "汇合处物资棚",
    open: "我们两队都拿了斧头。照这张领用单，岸边却连一根备用缆绳都没有。 先把两队都有的和两队都缺的圈出来。",
    description: "背包要取出和清理种类；验证集合方法对现有值与空集合的实际行为。",
    after: "共用的工具上架了，少什么各队也看得到。 我把补领单给船上送一份。今晚就知道码头还有什么缺口。",
    doneTitle: "共享架旁有了两份补单",
    doneDescription: "我把补领单给船上送一份。今晚就知道码头还有什么缺口。",
    motives: {
      set_lifecycle: "背包要取出和清理种类；验证集合方法对现有值与空集合的实际行为。",
      set_union_intersection: "两队要分清总共有哪些与共同有哪些；用并集和交集形成可核对的种类清单。",
      set_relations_differences: "检查包含关系和各自缺口，让补给只补真正缺的种类。",
      unique_word_kinds: "路册要统计不同词的种类，而非总出现次数，为索引准备去重结果。",
    },
    scenes: [
      {
        anchor: "set_lifecycle", title: "两队都背了一把斧头", requires: [],
        lines: [
          ["阿岚", "我们两队都拿了斧头。照这张领用单，岸边却连一根备用缆绳都没有。"],
          ["巡查员", "先把两队都有的和两队都缺的圈出来。"],
        ],
      },
      {
        anchor: "set_union_intersection", title: "空包还放在架上", requires: ["set_lifecycle"],
        lines: [
          ["巡查员", "取出和清空的行为都核对过，空集合也能正确处理。"],
          ["小禾", "现在看共同需要和各自缺口，路册用到多少种词也一起登记。"],
        ],
      },
      {
        anchor: "unique_word_kinds", title: "共享架旁有了两份补单", requires: ["章末"],
        lines: [
          ["阿岚", "共用的工具上架了，少什么各队也看得到。"],
          ["小灯", "我把补领单给船上送一份。今晚就知道码头还有什么缺口。"],
        ],
      },
    ],
  },
  {
    id: "dictionary_mutation", number: 38,
    title: "借出去的指南针", place: "器具借还室",
    open: "阿岚拿了指南针去试走东岸。下午有人看见空槽，又去库房找了一只。 在槽边留张签吧。谁借的，什么时候还，得分开写。",
    description: "器具和借用者各有字段；建立真实嵌套字典，留下可查询的借还结构。",
    after: "指南针回来了。阿岚顺手把新测的方向也记在了卡上。 还借得出去。我把旧借条留档，别人来查就知道是谁量的。",
    doneTitle: "指南针回到自己的槽",
    doneDescription: "还借得出去。我把旧借条留档，别人来查就知道是谁量的。",
    motives: {
      dictionary_record: "器具和借用者各有字段；建立真实嵌套字典，留下可查询的借还结构。",
      dictionary_get_membership: "缺少记录时仍要安全回答；区分成员检查、直接索引与带默认值查询。",
      dictionary_pop_del: "归还只移除指定键；分别检查pop与del的结果和缺键行为。",
      dictionary_popitem_clear: "清理末次登记与清空整表适用情形不同；核对popitem与clear，也区分删除名字。",
    },
    scenes: [
      {
        anchor: "dictionary_record", title: "空槽不等于丢失", requires: [],
        lines: [
          ["小禾", "阿岚拿了指南针去试走东岸。下午有人看见空槽，又去库房找了一只。"],
          ["档案员", "在槽边留张签吧。谁借的，什么时候还，得分开写。"],
        ],
      },
      {
        anchor: "dictionary_get_membership", title: "借用人有了独立一栏", requires: ["dictionary_record"],
        lines: [
          ["档案员", "嵌套记录能放下器具和借用者，不再把不同信息挤成一句话。"],
          ["小灯", "遇到缺键先给出约定结果。归还后移除哪一项，也要保留明确的返回或错误行为。"],
        ],
      },
      {
        anchor: "dictionary_popitem_clear", title: "指南针回到自己的槽", requires: ["章末"],
        lines: [
          ["小禾", "指南针回来了。阿岚顺手把新测的方向也记在了卡上。"],
          ["档案员", "还借得出去。我把旧借条留档，别人来查就知道是谁量的。"],
        ],
      },
    ],
  },
  {
    id: "dictionary_views_copy", number: 39,
    title: "留住昨天的一页", place: "双册核对台",
    open: "我改了今天的岸线读数，昨天那一页也跟着变了。再这样记，涨没涨潮都说不清。 先把昨天的抄开。里面每站的几格也要各抄一份。",
    description: "档案员需要当前视图也需要当时快照；比较keys、values、items与列表化后的变化。",
    after: "昨天的潮位总算留住了。今天再补哪一站，也有旧数可对。 我把两天的读数都给气象员，问问靠岸时该看哪一列。",
    doneTitle: "旧页不用再追着今日跑",
    doneDescription: "我把两天的读数都给气象员，问问靠岸时该看哪一列。",
    motives: {
      dictionary_views: "档案员需要当前视图也需要当时快照；比较keys、values、items与列表化后的变化。",
      dictionary_shallow_copy: "浅副本只分开外层；通过嵌套记录的真实修改，识别哪些内容仍由两份共享。",
    },
    scenes: [
      {
        anchor: "dictionary_views", title: "昨天的页也跟着变了", requires: [],
        lines: [
          ["档案员", "我改了今天的岸线读数，昨天那一页也跟着变了。再这样记，涨没涨潮都说不清。"],
          ["小灯", "先把昨天的抄开。里面每站的几格也要各抄一份。"],
        ],
      },
      {
        anchor: "dictionary_shallow_copy", title: "快照被夹进透明袋", requires: ["dictionary_views"],
        lines: [
          ["档案员", "视图会随记录改变，快照则保留截取时的样子；两种用途终于分开。"],
          ["小禾", "还有内层清单。外壳复制一份，不代表里面的东西都独立了。"],
        ],
      },
      {
        anchor: "dictionary_shallow_copy", title: "旧页不用再追着今日跑", requires: ["章末"],
        lines: [
          ["档案员", "昨天的潮位总算留住了。今天再补哪一站，也有旧数可对。"],
          ["小灯", "我把两天的读数都给气象员，问问靠岸时该看哪一列。"],
        ],
      },
    ],
  },
  {
    id: "guarded_records", number: 40,
    title: "只改允许的一格", place: "门廊登记岗",
    open: "给船员留的登记卡被水泡坏了一角。我知道他换了联络地点，其他格得请他自己核对。 那就先改这一格。旧卡留下，免得连名字也认错。",
    description: "登记资料只有满足类型与内容条件才允许变更；失败时保持原记录，避免留下半成品。",
    after: "联络地点已经换好。其余登记卡我放回原处了。 我会请他到东岸来拿自己的卡。带不走的先存在这里。",
    doneTitle: "没动过的卡仍在原处",
    doneDescription: "我会请他到东岸来拿自己的卡。带不走的先存在这里。",
    motives: {
      guarded_collection_update: "登记资料只有满足类型与内容条件才允许变更；失败时保持原记录，避免留下半成品。",
    },
    scenes: [
      {
        anchor: "guarded_collection_update", title: "破了一角的登记卡", requires: [],
        lines: [
          ["巡查员", "给船员留的登记卡被水泡坏了一角。我知道他换了联络地点，其他格得请他自己核对。"],
          ["小灯", "那就先改这一格。旧卡留下，免得连名字也认错。"],
        ],
      },
      {
        anchor: "guarded_collection_update", title: "没动过的卡仍在原处", requires: ["章末"],
        lines: [
          ["巡查员", "联络地点已经换好。其余登记卡我放回原处了。"],
          ["旅人", "我会请他到东岸来拿自己的卡。带不走的先存在这里。"],
        ],
      },
    ],
  },
];
