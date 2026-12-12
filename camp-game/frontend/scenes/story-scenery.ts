/** 固定在地图坐标上的叙事陈设。背景先画，课程家具和人物仍在前景。 */
type Detail = readonly [image: string, x: number, y: number, width: number];
const crossing: Detail[] = [['crossing', 0, 0, 760], ['watch-lamp', 658, 4, 215]];
const view: Detail = ['windows', 56, 0, 1000];
const harbour: Detail = ['harbour', 451, 104, 298];
const toolShelf: Detail[] = [['shelf', 712, 196, 248], ['kit', 739, 107, 193]];
const crates: Detail[] = [['shelf', 665, 196, 310], ['stores', 699, 110, 239]];
const station: Detail[] = [harbour, ['notices', 755, 25, 220], ['ferry-bench', 136, 145, 278]];
const scenes: Record<string, Detail[]> = {
  waterway: [['drift-box', 390, 299, 82]],
  supply: [['mail', 328, 314, 160]],
  decisions: [['flood', -27, 293, 468]],
  patrol_tools: [['hats', 351, 206, 214]],
  selection_sort: [['watch-lamp', 730, 235, 147], ['drift-box', 674, 299, 101]],
  batch_work: [['letters', 162, 137, 195], ['mail', 835, 126, 174]],
  foundation_shapes: [['kit', 412, 176, 168]],
  value_operations: [['shelf', 673, 196, 297], ['stores', 695, 111, 236]],
  input_and_help: [['ledger', 368, 190, 147]],
  operator_semantics: [['notices', 302, 40, 225], ['drift-box', 666, 118, 145]],
  text_layout: [['ledger', 208, 149, 142]],
  text_search: [['ledger', 208, 149, 142], ['notices', 762, 42, 202]],
  text_classification: [['ledger', 208, 149, 142], ['wet-pages', 298, 0, 608]],
  list_mutation_methods: [['handcart', 660, 80, 276], ['stores', 145, 158, 217]],
  list_analysis_methods: [['letters', 385, 130, 168], ['letters', 781, 136, 159]],
  tuple_operations: [['ledger', 290, 135, 201], ['mail', 754, 122, 199]],
  set_method_operations: [['bag', 650, 140, 175], ['bell-rope', 794, 148, 141]],
  dictionary_mutation: [['hooks', 116, 114, 244], ['kit', 753, 172, 170]],
  dictionary_views_copy: [['ledger', 224, 130, 165], ['ledger', 350, 129, 163]],
  guarded_records: [['notices', 466, 37, 259], ['ferry-bench', 706, 144, 260]],
  loop_boundaries: crossing,
  function_contracts: [['hooks', 236, 103, 369], ...toolShelf],
  collection_function_design: [['names', 221, 94, 388], ['shelf', 725, 196, 236], ['ledger', 746, 132, 186]],
  numerical_function_design: [['watch-lamp', 461, 63, 215]],
  dataset_function_reports: [['ledger', 427, 184, 178]],
  standard_library_tools: [['hooks', 235, 92, 305], ['bell-rope', 402, 120, 133], ...toolShelf],
  module_workspace_labs: [['hooks', 272, 93, 304], ...toolShelf],
  runtime_generation_labs: [['bag', 468, 93, 174], ['bell-rope', 658, 114, 146]],
  comprehension_transformations: toolShelf,
  higher_order_functions: [...toolShelf, ['shelf', 247, 194, 263], ['mail', 271, 108, 204]],
  functional_pipelines: [['wet-pages', 472, 0, 636]],
  error_diagnosis: [['notices', 316, 52, 247], ['watch-lamp', 666, 35, 219]],
  time_workbench: [['clock', 526, 11, 145], ['notices', 188, 45, 232]],
  exception_and_unpacking: [['notices', 670, 13, 207], ['watch-lamp', 253, 55, 224]],
  regex_fieldwork: [['wet-pages', 481, -1, 594]],
  file_io_workshop: [['letters', 226, 105, 203]],
  structured_file_formats: [['letters', 226, 105, 203], ['ledger', 799, 124, 178]],
  file_analysis_pipeline: [['letters', 226, 105, 203], ['mail', 811, 119, 179]],
  real_http_clients: [['notices', 797, 23, 178], ['ferry-bench', 233, 147, 273]],
  local_package_workshop: [['shelf', 274, 196, 253], ['kit', 305, 108, 196], ...crates],
  objects_state_models: [['shelf', 231, 196, 351], ['ledger', 265, 151, 153], ['ledger', 411, 149, 154], ...crates],
  html_scraping_workshop: [['notices', 116, 38, 308], ['ferry-bench', 156, 143, 279]],
  numpy_array_basics: [view, ['wet-pages', 202, -4, 718]],
  numpy_shape_patterns: [['seedlings', 263, 117, 188], ['seedlings', 820, 123, 158]],
  numpy_numeric_tools: [['watch-lamp', 288, 34, 272]],
  numpy_samples_missing: crossing,
  scientific_plot_workshop: [view, ['wet-pages', 84, 0, 385]],
  pandas_table_basics: [view, ['ledger', 784, 131, 182]],
  pandas_transform_report: [view, ['wet-pages', 189, -2, 375], ['ledger', 784, 131, 182]],
  complete_flask: [harbour, ['bell-rope', 824, 159, 142], ['seedlings', 315, 168, 175]],
  complete_mongodb: [['bell-rope', 348, 163, 153], ['stores', 701, 146, 244]],
  complete_http: station,
  complete_rest: [...station, ['bag', 379, 160, 152]],
  complete_capstone: [['ferry-bench', 186, 100, 298], ['keyring', 213, 149, 106]],
};

/** 仅为当前章准备素材，不把全书图片预装到首屏。 */
export function sceneryFiles(chapter: string) {
  return (scenes[chapter] ?? []).map(([name]) => '/assets/story/' + name + '.webp');
}

/** 独立于可交互精灵，避免改变拾取区域、家具碰撞或角色遮挡。 */
export function sceneryView(chapter: string) {
  const layer = document.createElement('div');
  layer.className = 'story-scenery';
  layer.setAttribute('aria-hidden', 'true');
  const files = sceneryFiles(chapter);
  (scenes[chapter] ?? []).forEach(([name, x, y, width], index) => {
    const image = document.createElement('img');
    image.src = files[index];
    image.alt = '';
    image.dataset.detail = name;
    image.draggable = false;
    Object.assign(image.style, { left: x + 'px', top: y + 'px', width: width + 'px' });
    layer.append(image);
  });
  return layer;
}
