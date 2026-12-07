/** 元组与草稿分栏留存，集合不是本章前置。 */
import { ScenarioLab } from './scenario-lab.js';
import { ContainerScene } from './container-scene.js';
export default class RouteRecordsLab extends ScenarioLab {
  constructor(action) { super(action, 'route_records', new ContainerScene('route_records', {"waypoint":["固定坐标 · 元组","第一项"],"route_check":["站点数量","目标站在吗","最后两站 · 元组"],"route_join":["接驳后 · 新元组","原路线 · 未改变"],"shift_swap":["换班后的带队伙伴","换班后的探路伙伴"],"draft_route":["改道草稿 · 列表","固定原档 · 元组"]}, '圆括号表示元组，方括号表示列表。原始输出保留在右侧；变更草稿时对照原记录。')); }
}
