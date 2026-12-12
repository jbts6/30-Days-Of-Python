# 《重启营地》第 13 章整套工位 UI 推广 TODO

2026-12-13 用户确认将第 13 章的完整试验推广至其余 74 章、249 个任务。原先的 138 项清单只统计拖放，保留文件路径以便旧会话接手。第 13 章的 6 个工位继续作为对照。

## 接手入口

本次推广已完成。新会话优先查看下方执行记录和复验命令。这个文件沿用最初的拖放清单路径，范围已包含完整工位布局。

- [√] 按公开目录核对 75 章、255 个任务。第 1—12、14—25 章合计 90 项，第 26—75 章合计 159 项。
- [√] 范围已确认。下列四类按实际入口去重，覆盖 138 项拖放、24 项旋钮、9 项学习活动及 78 项其他任务。
- [√] 全部 249 项共用第 13 章的全屏工位、简洁顶栏、场景近景和任务说明。只展示当前操作，保留返回地图和进度恢复。
- [√] 编程时左侧显示现场和输入，右侧保留目标、编辑器、运行反馈、提示及语法。展开检查时在左侧对齐预期和实际，关闭后还原，避免挤走编辑器。
- [√] 通过后呈现实际结果、现场变化、确认和继续入口。保留实验控件、多文件、标准输入、图表和特殊判题结果。
- [√] 非拖放入口也使用新布局。验证观察、学习活动、旋钮、实验和多文件项目。仅在原本有拖放的入口加强吸附反馈，详见下方分批清单。
- [√] 验证跨章切换、重进、失败和通过，记录覆盖数、抽查范围、剩余问题及提交号。复验入口见下方。

样板提交为 `f193337`（工位流程）、`06749b5`（逐组检查）、`46e8254`（共用手势）和 `24019c3`（六工位交互）。从游戏测试入口 `?test=classification` 进入「标签筐」和「到货车」。对照 `camp-game/frontend/chapters/classification-scene.ts`、`camp-game/frontend/focus/` 和 `camp-game/web/styles/classification.css`。在 `camp-game/` 运行 `node tools/classification-browser.cjs` 可重现样板，截图在 `.test-artifacts/classification/`，重点看 `arrival_log-drop.png`、`arrival_log-wrong.png` 和 `arrival_log-placed.png`。

## 执行记录

- `9939276` 提取第 13 章的工位和检查组件，接入其他章节。第 1、14 章用真实 Python 跑通试用和完成。
- `b8c5e42` 续篇 5 批从地图进入 159 个任务，132 项拖放、24 项旋钮及 3 项学习入口通过。独立存档下另验取消、键盘、保存失败、图片重试和刷新恢复。测试结果位于 `camp-game/.test-artifacts/continuation-objects/browser-*.json`。
- `a539f52` 第 1、2、4 章共 6 个维修、装箱工位改用整框判定。保留点击装配和箱内加减。
- `9d4d6e8` 修正跨章残留、学习活动回到代码、近景裁切和现场预览，补充浏览器复验。工位共用 `frontend/focus/view.ts` 和 `inspection.ts`。其他章节的接入、原有控件和近景分别由 `workspace.ts`、`closeup.ts` 管理。样板保留专用近景，其他章按原场景的设施位置取景。
- `49172c5` 第 68 章绘图结果在宽屏上并排展示，摘要列出本次生成的文件，逐组检查中保留原始输出。

### 如何复验

在 `camp-game/` 执行，先用 `node node_modules/typescript/bin/tsc -p tsconfig.json` 生成前端模块。浏览器检查使用 Chrome 和 playwright-core，可用 `PLAYWRIGHT_CORE_PATH` 指向已安装的模块。需要实际运行课程代码时启动项目原有的 Python 执行环境。所有浏览器检查使用独立临时存档。

- [√] `node tools/focus-browser.cjs all` 以预置进度从目录逐章打开 249 个任务。1920×1080 下逐项核对近景覆盖、双栏、输入区、唯一编辑器、首屏运行按钮及课程专用控件，包含 57 个项目任务和 9 个学习活动。这两项数量有重叠。数据和截图在 `.test-artifacts/focus/`。此项只验证界面，不代表逐题运行了 Python。
- [√] `node tools/focus-browser.cjs flow` 验证早期 6 个拖放任务和另外 3 个工位。覆盖下沿落点、错槽、Esc、触摸取消、装箱回执和 1024×720 的交接柜。第 1、14、47、68 章从示例失败到真实运行通过、试用、完成并回到代码。第 14 章从工位直接切章，第 47 章切换两个文件，第 68 章核对生成的折线图和文件名。
- [√] `node tools/learning-play-browser.cjs` 逐项验证 9 个学习活动的实验、真实代码、迁移和刷新恢复。
- [√] `node tools/classification-browser.cjs` 复验第 13 章 6 个工位的准备、运行、试用、恢复和切章。
- [√] `python -X utf8 tools/verify_frontend.py` 核对 155 个模块。`node --test tests/classification-focus.test.mjs tests/learning-play.test.mjs tests/project-ui.test.mjs tests/scene-objects.test.mjs tests/supply-display.test.mjs tests/waterway-preview.test.mjs` 通过 28 项。

## 拖放子任务的交互

- [√] 拿起物件后跟随指针，可放位置有清晰轮廓。整个可见框都能接收物件，不能只命中一小条名称。相邻目标不重叠。
- [√] 移到正确位置时，物件吸附到框内预览，绿色高亮并显示「松手放入」。物件避开名称和提示。预览与松手共用同一判定，移出即撤销。
- [√] 移到错误位置时显示红框和「位置不对」。顺序不对时指明先放哪件。落空、取消或拖动中断后清除拖影，物件可重新拿起，进度不变。
- [√] 只有实际状态更新后才显示对勾和「已放入／已装好」。多件任务逐件反馈，全部到位后才允许进入下一步。保存失败可重试，不提前显示成功。
- [√] 保留各处已有的点击、键盘和触摸操作。分拣题仍让玩家判断归类，拿起时只标出候选区域，移入具体位置后再给对错反馈。

## 拖放实施批次

以下代码路径以 `camp-game/` 为根目录。按共用入口改动，每个任务保留自己的物件、目标和规则。

### 1. 第 1、2 章 · 维修台，4 个任务、5 个零件

- [√] 第 1 章 `robot` 先验证备用电池放入电池仓，包含拖到仓口边缘、拖空、直接点击、装好后进入编程。
- [√] 第 1 章 `lamp` 验证两块电池与左右槽的对应关系，错槽不安装。`radio` 验证天线装入广播接口。
- [√] 第 2 章 `water` 验证温室传感器安装、保存后回到现场及已安装状态。

入口为 `frontend/panel.ts`、`frontend/material-board.ts`、`frontend/object-drop.ts` 和 `web/styles/panel.css`。现有单击直接安装要保留。成功以 `save.installed` 为准，避免将同一次拖放又当作点击。

### 2. 第 4 章 · 补给装箱，2 个任务

- [√] `packing` 打包台。饮水、干粮、绷带都能放入纸箱，单次加一份，换品种重新试配，不消耗库存。
- [√] `handover` 交接柜。保留混装、每种最多三份和箱内至少一份的规则。按箱内清单确认实际数量，满额或保存失败不报成功。

入口为 `frontend/chapters/supply-packing.ts`、`frontend/chapters/supply.ts`、`frontend/object-drop.ts` 和 `web/styles/supply.css`。保留加减按钮。单个纸箱没有错误槽位，落空时提示拖回纸箱即可。

### 3. 第 26—75 章 · 地图工位，132 个任务、290 件物件

- [√] 先用第 26 章 `convert_readings`、`filter_readings`、`flatten_batches` 分别验证装配、分拣、按序放入。它们计入第一批，不重复计数。
- [√] 复用 `frontend/scene-objects/gestures.ts` 的 `bindSceneDrag` 和 `hover`，在 `view.ts`、`index.ts`、`drop-preview.ts` 和 `web/styles/station-objects.css` 接入。预览和正式放置均遵守 `frontend/scene-objects/rules.ts` 的 `placementProblem`，按服务返回的安装记录确认结果。
- [√] 工位命中框独立于地图缩放，核对位置，错槽、跳步、重复放入、重置、保存失败、切章均不遗留错误状态。

- [√] 第 26—35 章，共 29 项（装配 11、分拣 10、按序 8）。
- [√] 第 36—45 章，共 24 项（装配 9、分拣 9、按序 6）。
- [√] 第 46—55 章，共 33 项（装配 14、分拣 8、按序 11）。
- [√] 第 56—65 章，共 21 项（装配 9、分拣 5、按序 7）。
- [√] 第 66—75 章，共 25 项（装配 10、分拣 8、按序 7）。

### 4. 验收和交接

- [√] 使用独立测试存档，从游戏入口完成每种操作。先检查原先会失败的下半部落点，再验证移出、错误目标、Esc、触摸取消与成功确认。检查 1920×1080、2560×1440 和小窗口下提示是否被遮挡。
- [√] 每批只运行相关验证。第 1、2、4 章补齐实际拖放路径的浏览器检查。后续章节可用 `node tools/scene-object-browser/check-browser.cjs 26 filter_readings` 单独检查课程。批量入口的起始章为 `26`、`36`、`46`、`56`、`66`，逐章结果区分拖放、旋钮与学习活动。
- [√] 阶段完成时核对 `python -X utf8 tools/verify_frontend.py` 和受影响的定向测试。第 13 章样板回归后，按批次记录证据和本地提交号。

## 范围边界与计数

- 第 3、5—12、14—25 章没有走上述物件拖放入口。本次不为这些章节新增拖放，也不把旋钮校准、地图平移或面板拉伸改成放置操作。
- 第 13 章的独立近景、编程双栏、逐组输出和结果回看全部推广。保留其他章节的场景、美术、题目、判题、解锁和存档格式。
- 第 26—75 章的 159 个任务中，24 个是旋钮校准，另有 3 个虽配置分拣却优先进入 `learning_play`，分别为第 34 章 `list_copy_alias`、第 52 章 `repair_lookup_errors`、第 56 章 `file_modes_and_delete`。其余 132 个任务中装配 53、分拣 40、按序 39。
- 复核时以 `camp/catalog.py` 的 `public_catalog()` 和 `frontend/scene-objects/index.ts` 的 `open()` 为准，按 `web/chapters/continuation/objects/*.json` 核对章号。按任务 ID 去重，多个零件只算一个任务。

## 第 26—75 章拖放任务索引

<details>
<summary>第 26—35 章 · 29 个任务</summary>

| 章节 | 装配 | 分拣 | 按序放入 |
| --- | --- | --- | --- |
| 26 · 第一摞回信 | `convert_readings` | `filter_readings` | `flatten_batches`、`order_labels` |
| 27 · 小禾说她会晕船 | `repair_syntax` | `container_shapes` | — |
| 28 · 灯架上的铜扣 | `cast_workbench` | `identifier_gate` | `minimum_arguments` |
| 29 · 四寸还是四厘米 | `builtin_help_lab` | — | `stdin_geometry` |
| 30 · 空箱有多重 | `augmented_bits` | `comparison_board`、`identity_and_membership` | — |
| 31 · 折起来才看得见 | `string_literals`、`format_styles` | — | `string_unpack` |
| 32 · 一站两个名字 | `text_case_methods` | `count_and_edges` | — |
| 33 · 晾衣绳上的地址 | — | `letter_predicates`、`numeric_unicode` | `join_strip_replace` |
| 34 · 末班车的空位 | `list_construction`、`insert_and_pop` | `list_delete_clear` | `list_star_and_step` |
| 35 · 装订线下的名字 | `list_join_methods` | `median_partition` | `list_inplace_order` |

</details>

<details>
<summary>第 36—45 章 · 24 个任务</summary>

| 章节 | 装配 | 分拣 | 按序放入 |
| --- | --- | --- | --- |
| 36 · 没人敢擦的那条线 | `tuple_methods` | — | `tuple_unpack_delete` |
| 37 · 两份行李 | `set_union_intersection` | `set_lifecycle`、`set_relations_differences`、`unique_word_kinds` | — |
| 38 · 空着的木槽 | `dictionary_record`、`dictionary_get_membership` | `dictionary_pop_del` | `dictionary_popitem_clear` |
| 39 · 昨天也跟着变了 | `dictionary_views` | `dictionary_shallow_copy` | — |
| 40 · 轮到谁等门 | — | `guarded_collection_update` | — |
| 41 · 桥头还差七步 | `while_control_else` | `for_iterable_shapes` | `loop_filter_reverse` |
| 42 · 最矮的钩子 | `function_return_types`、`function_varargs`、`function_kwargs` | — | `function_argument_binding` |
| 43 · 借一本不能带走的账 | — | `collection_function_contract` | `collection_edit_function` |
| 44 · 坡上看见几盏灯 | — | `factorial_prime_functions` | — |
| 45 · 路册的空白页 | — | — | `dataset_topn_functions` |

</details>

<details>
<summary>第 46—55 章 · 33 个任务</summary>

| 章节 | 装配 | 分拣 | 按序放入 |
| --- | --- | --- | --- |
| 46 · 箱底那截绳 | `statistics_module` | `string_character_pools`、`shuffle_sample_contract` | — |
| 47 · 隔着一道薄墙 | `os_workspace_lab` | — | `local_module_imports` |
| 48 · 一捆会响的绳子 | `random_generation_lab` | — | `sys_process_lab` |
| 49 · 折叠桌上少一件 | `comprehension_record_shapes`、`lambda_multiple_arguments` | `combined_comprehension` | `nested_unpack_powers` |
| 50 · 过桥的包裹 | `function_objects`、`closure_factories`、`decorator_forward_arguments` | — | `decorator_manual_syntax`、`decorator_order` |
| 51 · 那夜谁守着岸 | — | `filter_predicates` | `map_iterators`、`functional_pipeline`、`group_and_rank_records` |
| 52 · 四张报修单 | `repair_syntax_names`、`repair_import_errors` | `repair_value_errors` | — |
| 53 · 午夜有两张日历 | `parse_schedule` | `date_time_parts` | `duration_arithmetic` |
| 54 · 伞都朝一边歪 | `starred_manifest`、`keyword_dispatch` | `exception_type_dispatch` | `exception_event_flow` |
| 55 · 水线尽头的字 | `regex_pattern_boundaries` | `regex_distance_report` | `regex_cleanup_frequency` |

</details>

<details>
<summary>第 56—65 章 · 21 个任务</summary>

| 章节 | 装配 | 分拣 | 按序放入 |
| --- | --- | --- | --- |
| 56 · 熄灯以后 | `json_persistence_lab` | — | `file_read_methods` |
| 57 · 同一封信的三副模样 | `csv_schema_reader`、`excel_real_workbook` | — | `xml_tree_reader` |
| 58 · 有一句话一模一样 | `country_json_ranking` | `text_file_statistics` | `text_similarity_pipeline` |
| 59 · 海上那双眼睛 | `requests_real_text`、`webbrowser_open_request` | `requests_json_analysis` | — |
| 60 · 一整箱家当 | — | — | `local_package_modules` |
| 61 · 各人的账各人记 | `inheritance_dispatch`、`statistics_class_report` | `instance_defaults_isolation`、`person_account_ledger` | — |
| 62 · 墙上那张泊位表 | — | — | `html_table_to_json` |
| 63 · 借间空屋 | — | — | `venv_dependency_lifecycle` |
| 64 · 一卷比桌子长的纸 | `numpy_array_types` | — | — |
| 65 · 窗台上的小岛 | — | `numpy_checkerboard` | `numpy_stack_repeat` |

</details>

<details>
<summary>第 66—75 章 · 25 个任务</summary>

| 章节 | 装配 | 分拣 | 按序放入 |
| --- | --- | --- | --- |
| 66 · 把灯再抬高一格 | `numpy_linear_algebra` | — | — |
| 67 · 一格空白 | — | `numpy_missing_values` | — |
| 68 · 等在廊下的人 | `seaborn_normal_distribution` | — | `matplotlib_relation_line` |
| 69 · 给每盏灯一个名字 | `pandas_series_sources`、`pandas_csv_exploration` | — | `pandas_dataframe_sources` |
| 70 · 改过的一行字 | `pandas_aligned_columns` | `pandas_outlier_replacement` | `pandas_title_report` |
| 71 · 来问路的船员 | `flask_routes_templates` | `flask_forms_layout` | `flask_production_delivery` |
| 72 · 绳子已经还了 | `mongo_connect_documents` | `mongo_filter_update`、`mongo_delete_scope` | — |
| 73 · 敲几下才算数 | `http_resource_contract` | `http_methods_lifecycle` | `http_wire_headers` |
| 74 · 明早凭票来取 | `rest_mongo_reads` | `rest_validated_writes` | `rest_client_delivery` |
| 75 · 天亮以前 | `capstone_failure_repair` | `capstone_manifest` | `capstone_independent_delivery` |

</details>
