import { storyById } from './stories/index.js';
/** 算法前置补课与算法章节按需加载。 */
export const progressionChapters = {
  "basics_return": { id: "basics_return", number: "第十四章", title: storyById.basics_return.title, ids: ["type_desk","cast_labels","truth_labels","share_measure"],
    controller: () => import("./basics-return.js"), experiment: true, editorLabel: "把规则写进工具", help: "输入由现场提供；全部公开条件都会运行。Ctrl / ⌘ + Enter 运行。", outputLabel: "程序实际输出 · 可在现场逐条回看" },
  "measurements": { id: "measurements", number: "第十五章", title: storyById.measurements.title, ids: ["crate_divide","power_check","charge_update","daily_total"],
    controller: () => import("./measurements.js"), experiment: true, editorLabel: "把规则写进工具", help: "输入由现场提供；全部公开条件都会运行。Ctrl / ⌘ + Enter 运行。", outputLabel: "程序实际输出 · 可在现场逐条回看" },
  "decisions": { id: "decisions", number: "第十六章", title: storyById.decisions.title, ids: ["weather_branch","gate_logic","warning_logic","route_choice"],
    controller: () => import("./decisions.js"), experiment: true, editorLabel: "把规则写进工具", help: "输入由现场提供；全部公开条件都会运行。Ctrl / ⌘ + Enter 运行。", outputLabel: "程序实际输出 · 可在现场逐条回看" },
  "scheduling": { id: "scheduling", number: "第十七章", title: storyById.scheduling.title, ids: ["index_route","paired_route","skip_stops","first_marker"],
    controller: () => import("./scheduling.js"), experiment: true, editorLabel: "把规则写进工具", help: "输入由现场提供；全部公开条件都会运行。Ctrl / ⌘ + Enter 运行。", outputLabel: "程序实际输出 · 可在现场逐条回看" },
  "patrol_tools": { id: "patrol_tools", number: "第十八章", title: storyById.patrol_tools.title, ids: ["grid_patrol","swap_posts","rescue_return"],
    controller: () => import("./patrol-tools.js"), experiment: true, editorLabel: "把规则写进工具", help: "输入由现场提供；全部公开条件都会运行。Ctrl / ⌘ + Enter 运行。", outputLabel: "程序实际输出 · 可在现场逐条回看" },
  "linear_search": { id: "linear_search", number: "第十九章", title: storyById.linear_search.title, ids: ["compare_first","linear_position","linear_cost"],
    controller: () => import("./linear-search.js"), experiment: true, editorLabel: "观察比较与状态", help: "输入由现场提供；全部公开条件都会运行。Ctrl / ⌘ + Enter 运行。", outputLabel: "程序实际输出 · 可在现场逐条回看" },
  "bubble_step": { id: "bubble_step", number: "第二十章", title: storyById.bubble_step.title, ids: ["adjacent_swap","bubble_pass","bubble_peak"],
    controller: () => import("./bubble-step.js"), experiment: true, editorLabel: "观察比较与状态", help: "输入由现场提供；全部公开条件都会运行。Ctrl / ⌘ + Enter 运行。", outputLabel: "程序实际输出 · 可在现场逐条回看" },
  "bubble_sort": { id: "bubble_sort", number: "第二十一章", title: storyById.bubble_sort.title, ids: ["bubble_rounds","bubble_stop","bubble_count"],
    controller: () => import("./bubble-sort.js"), experiment: true, editorLabel: "观察比较与状态", help: "输入由现场提供；全部公开条件都会运行。Ctrl / ⌘ + Enter 运行。", outputLabel: "程序实际输出 · 可在现场逐条回看" },
  "selection_sort": { id: "selection_sort", number: "第二十二章", title: storyById.selection_sort.title, ids: ["minimum_position","selection_place","selection_rounds"],
    controller: () => import("./selection-sort.js"), experiment: true, editorLabel: "观察比较与状态", help: "输入由现场提供；全部公开条件都会运行。Ctrl / ⌘ + Enter 运行。", outputLabel: "程序实际输出 · 可在现场逐条回看" },
  "insertion_sort": { id: "insertion_sort", number: "第二十三章", title: storyById.insertion_sort.title, ids: ["prefix_insert","shift_gap","insertion_rounds","insertion_transfer"],
    controller: () => import("./insertion-sort.js"), experiment: true, editorLabel: "观察比较与状态", help: "输入由现场提供；全部公开条件都会运行。Ctrl / ⌘ + Enter 运行。", outputLabel: "程序实际输出 · 可在现场逐条回看" },
  "binary_window": { id: "binary_window", number: "第二十四章", title: storyById.binary_window.title, ids: ["sorted_gate","middle_window","halve_window"],
    controller: () => import("./binary-window.js"), experiment: true, editorLabel: "观察比较与状态", help: "输入由现场提供；全部公开条件都会运行。Ctrl / ⌘ + Enter 运行。", outputLabel: "程序实际输出 · 可在现场逐条回看" },
  "binary_search": { id: "binary_search", number: "第二十五章", title: storyById.binary_search.title, ids: ["binary_trace","binary_edges","binary_cost"],
    controller: () => import("./binary-search.js"), experiment: true, editorLabel: "观察比较与状态", help: "输入由现场提供；全部公开条件都会运行。Ctrl / ⌘ + Enter 运行。", outputLabel: "程序实际输出 · 可在现场逐条回看" }
};
