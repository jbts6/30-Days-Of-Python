import { storyById } from './stories/index.js';
import { lessonOpen } from '../shared/lesson-access.js';
export { lessonOpen };
/** 章节内容与共享界面的约定。 */
import { progressionChapters } from './progression-registry.js';
import type { Catalog, Chapter, Lesson, SaveSnapshot } from '../shared/contracts.js';
export const chapters: Record<string, Chapter> = {
  // 注册顺序在文件末尾保持公开章号顺序。
  camp: {
    id: 'camp', number: '第1章', title: storyById.camp.title, ids: ['robot', 'lamp', 'radio'],
  experiment: false, editorLabel: 'Python', help: '从空白处写出程序。括号和引号使用英文半角。Ctrl / ⌘ + Enter 运行。',
    outputLabel: '设备的输出',
  },
  greenhouse: {
    controller: () => import('./greenhouse.js'),
    id: 'greenhouse', number: '第2章', title: storyById.greenhouse.title, ids: ['water', 'irrigation', 'shade'],
    experiment: true, editorLabel: '控制温室', help: '读数由传感器提供，不用重复赋值。Tab 输入四个空格；Ctrl / ⌘ + Enter 运行。',
    outputLabel: '当前读数下的输出',
  },
  waterway: {
    controller: () => import('./waterway.js'),
    id: 'waterway', number: '第3章', title: storyById.waterway.title, ids: ['route', 'patrol', 'gates', 'reservoir'],
    experiment: true, editorLabel: '巡检水渠', help: '直接使用现场变量。Tab 输入四个空格；Ctrl / ⌘ + Enter 运行。', outputLabel: '当前条件下的输出',
  },
  supply: {
    controller: () => import('./supply.js'),
    id: 'supply', number: '第4章', title: storyById.supply.title, ids: ['parcel_label', 'stockroom', 'packing', 'handover'],
    experiment: true, editorLabel: '核对补给', help: '现场变量已经提供。Tab 输入四个空格；Ctrl / ⌘ + Enter 运行。', outputLabel: '当前补给条件下的输出',
  },
  workshop: {
    controller: () => import('./workshop.js'),
    id: 'workshop', number: '第5章', title: storyById.workshop.title, ids: ['routine', 'calibration', 'parts_cost', 'measuring'],
    experiment: true, editorLabel: '制作维修工具', help: '定义和调用是两步。Tab 输入四个空格；Ctrl / ⌘ + Enter 运行。', outputLabel: '工具的输出',
  },
  archive: {
    controller: () => import('./archive.js'),
    id: 'archive', number: '第6章', title: storyById.archive.title, ids: ['logbook', 'station_record', 'date_trail', 'record_repair'],
    experiment: true, editorLabel: '整理雨夜档案', help: '课例文件只读；你的草稿会自动保存。Ctrl / ⌘ + Enter 运行。', outputLabel: '从记录取得的结果',
  },
  forest: {
    controller: () => import('./forest.js'),
    id: 'forest', number: '第7章', title: storyById.forest.title, ids: ['blueprint', 'buddy_battery', 'field_charge', 'forest_battle'],
    experiment: true, editorLabel: '编排巡林伙伴', help: '方法里的 self 指的是这位伙伴。Ctrl / ⌘ + Enter 运行。', outputLabel: '伙伴与回合的输出',
  },
  signal: {
    controller: () => import('./signal.js'),
    id: 'signal', number: '第8章', title: storyById.signal.title, ids: ['signal_status', 'signal_data', 'signal_retry', 'relay_messages'],
    experiment: true, editorLabel: '联络山谷节点', help: '用 camp_requests 练习请求，不需要联网。Ctrl / ⌘ + Enter 运行。', outputLabel: '离线请求结果',
  },
  weather: {
    controller: () => import('./weather.js'),
    id: 'weather', number: '第9章', title: storyById.weather.title, ids: ['temperature_mean', 'temperature_span', 'rain_table', 'water_plan'],
    experiment: true, editorLabel: '整理天气与供水', help: '曲线来自当前输入；换组记录看看规则是否通用。Ctrl / ⌘ + Enter 运行。', outputLabel: '统计与供水的结果',
  },
  services: {
    controller: () => import('./services.js'),
    id: 'services', number: '第10章', title: storyById.services.title, ids: ['guide_data', 'route_desk', 'wsgi_gate', 'camp_guide'],
    experiment: true, editorLabel: '制作营地指南', help: '客户端在进程内调用服务，不开放网络端口。Ctrl / ⌘ + Enter 运行。', outputLabel: '服务实际返回的状态与内容',
  },
  valley: {
    controller: () => import("./valley.js"),
    id: "valley", number: "第11章", title: storyById.valley.title, ids: ["rack_count", "trail_cut", "date_tag", "stock_note", "pack_change", "light_pick"],
    experiment: true, editorLabel: "整理序列工具", help: "变量见现场输入。观察空列表和切片边界；Ctrl / ⌘ + Enter 运行。", outputLabel: "序列操作的输出",
  },
  route_records: {
    controller: () => import("./route-records.js"),
    id: "route_records", number: "第12章", title: storyById.route_records.title, ids: ["waypoint", "route_check", "route_join", "shift_swap", "draft_route"],
    experiment: true, editorLabel: "保存路线记录", help: "元组不能替换条目，先建立可编辑草稿。Ctrl / ⌘ + Enter 运行。", outputLabel: "固定记录与草稿的输出",
  },
  classification: {
    controller: () => import("./classification.js"),
    id: "classification", number: "第13章", title: storyById.classification.title, ids: ["unique_tags", "arrival_log", "checkout_log", "shared_needs", "gap_check", "expedition_kit"],
    experiment: true, editorLabel: "核对物资种类", help: "集合没有固定顺序，空集合写 set()。Ctrl / ⌘ + Enter 运行。", outputLabel: "集合操作的输出 · 顺序可能变化",
  },
};

/** 查询章节，不依赖任务名称的专属分支。 */
Object.assign(chapters, progressionChapters);
chapters.batch_work = {
  controller: () => import('./batch-work.js'),
  id: 'batch_work', number: '第26章', title: storyById.batch_work.title,
  ids: ['convert_readings', 'filter_readings', 'flatten_batches', 'order_labels'],
  experiment: true, editorLabel: '加工清单',
  help: '写完后切换一组现场输入，观察同一条规则。Ctrl / ⌘ + Enter 运行。',
  outputLabel: '当前清单的输出',
};

export function chapterFor(id: string) {
  return Object.values(chapters).find(chapter => chapter.ids.includes(id)) || chapters[id];
}

/** 显示章号和章内顺序，保留课程原有的全局课号。 */
export function lessonNumber(lesson: Pick<Lesson, 'chapter' | 'id'>) {
  const chapter = chapters[lesson.chapter];
  const position = chapter.ids.indexOf(lesson.id) + 1;
  return chapter.number.slice(1, -1) + '-' + position;
}

export const chapterTarget = (chapter: Chapter, save: SaveSnapshot, catalog: Catalog) => chapter.ids.find(id => !save.completed.includes(id) && lessonOpen(save, catalog, id)) || chapter.ids.filter(id => lessonOpen(save, catalog, id)).at(-1);
export const stateRevision = (save: SaveSnapshot, id: string) => save.chapters[chapterFor(id).id].revision;
