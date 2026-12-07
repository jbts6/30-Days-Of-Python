/** 集合按已核对内容稳定陈列；真实输出保持原始顺序。 */
import { ScenarioLab } from './scenario-lab.js';
import { ContainerScene } from './container-scene.js';
export default class ClassificationLab extends ScenarioLab {
  constructor(action) { super(action, 'classification', new ContainerScene('classification', {"unique_tags":["不重复的种类","种类数量","所需标签在吗"],"arrival_log":["本批到货后"],"checkout_log":["出库后余下"],"shared_needs":["两队全部需求 · 并集","两队共同需求 · 交集"],"gap_check":["需求缺口 · 差集","双方独有 · 对称差"],"expedition_kit":["需求是库存的子集","库存是需求的超集","与禁带物品没有交集","仍需补齐的缺口"]}, '集合没有固定顺序，内容相同、顺序不同也算符合。符合时此处按固定排列展示；右侧保留真实顺序，不要求你排序。')); }
}
