# 序列与容器补课实施计划

> 实施状态：2026-12-07 执行验收通过；17项新增任务已交付，真人学习效果待观察。复核与证据见 review.md（本地文件：`review.md`） 和 execution-evidence.md（本地文件：`execution-evidence.md`）。

> 执行方式：使用 executing-plans 在当前会话顺序实施，不使用子代理。

**目标：** 交付第十一至十三章、17 项可玩课程，旧 38 项与存档事实保持。

**架构：** 三章继续继承 `ScenarioChapter`，注册章节、课程与按需加载地图。集合章单独实现受限输出比较，运行与证明校验沿用同一个方法。输入与执行环境不扩展。

**技术栈：** 现有 Python 标准库、Docker 课程镜像、原生 JavaScript/CSS/SVG；不新增依赖。

## 全局约束

- 任务编号 39–55；第十一章依赖 `handover`，第十二、十三章分别依赖 `light_pick`。
- 旧任务标识、种子、提示数和判题保持；只修订必要收尾文案。
- 不改 `camp/limits.py`、`camp/runner.py`、`runtime/`；测试独立数据目录，不操作玩家默认档。
- 桌面 4:3:3，代码与输出顶差不超过 1px；检查 1920×1080、1920×960、2560×1440。
- 首批只教 `sorted` 返回新列表；`list.sort` 仍列入后续“序列整理”。
- 第十二章的打包/解包是一项赋值语义，交换是迁移应用；第十三章子集/超集是一种包含关系的两种方向写法。
- `append/remove` 的原地修改与 `sorted` 的新列表，是同一序列上对操作结果的对照，不要求追踪别名或嵌套可变对象。
- 学习效果无真人记录时保持待观察。

## 文件与接口

- 新建 `camp-game/camp/chapters/{valley,route_records,classification}_{content,chapter}.py`：内容、三组输入、预期与概念规则。
- 修改 `camp-game/camp/chapters/__init__.py` 注册，不改基类和存档格式。
- 新建 `camp-game/container_solutions.py`：17 项执行验收解法；由 `check_lessons.py` 汇总。
- 修改 `camp-game/check_lessons.py`：种子允许教学预期异常，解法仍强制成功，拒绝超时/执行环境异常。
- 新建 `camp-game/tests/test_{valley,route_records,classification}.py`，补解锁与旧档检查。
- 新建 `web/chapters/{valley,route-records,classification}.js` 及对应 `*-map.js`、`web/assets/*-map.svg`；只复用现有场景面板，不改总体布局。
- 新建共享 `web/chapters/container-scene.js`：显示有类型的输入与实际输出行，集合展示固定排列但原始输出保持；集合预期由后端稳定序列化。
- `registry.js`、`maps.js`、`http_server.py` 注册前端模块与白名单。
- `panel.js` 为课程可选 `reading` 字段渲染默认折叠的延伸阅读，旧课程无字段时无变化。
- `error-explainer.js` 按章节补 IndexError、TypeError、ValueError、集合 KeyError；旧字典说明保持。

## 任务 1：第十一章后端

接口：`ValleyChapter(ScenarioChapter)`，`id="valley"`，实现 `rule_error(target, code)`、`expected_output(target, values)`；六项依序前置。内容与解法详见 `lessons.md` 39–44。

- [x] 在 `test_valley.py` 先断言注册、任务顺序和边界预期，运行时因缺少 `valley` 失败。
- [x] 按 `lessons.md` 创建六项内容、AST 概念规则和预期；保留三组公开输入。
- [x] 修改课例验收器，`check_program(..., require_success=True)` 仅种子传 False；容许 succeeded/failed，超时、取消与不可用均失败；解法必须 succeeded。
- [x] 定向运行 `python -m unittest discover -s tests -p test_valley.py -v` 与 `test_chapters.py`。
- [x] 运行 `python check_lessons.py --docker --chapter valley`；六种子均需修改，六解法全部通过；记录三组细节。
- [x] 本地提交：`feat: 增加溪谷工具箱课程与判题`。

## 任务 2：第十一章地图与界面

接口：`ValleyLab extends ScenarioLab`；地图导出 `valleyMap`，六设施 ID 与后端一致。场景 `render(lesson, scenario, check, completed, ruleSatisfied)` 沿用接口。

- [x] 注册六设施独立溪谷地图，石板路径连接工具棚、路牌、留言板、背包台、挑货秤；所有设施可步行与键盘到达。
- [x] 新场景逐行展示真实结果及类型；没有运行时说明等待，错误保留旧草稿，完成只在实际激活后点亮设施。
- [x] 添加默认折叠 `reading`；不占任务、不增加提示计数。
- [x] 为下标越界、列表 remove、文字加数字补解释测试，再实现分支。
- [x] 第十章三处完成文案改“第一段旅程完成”，第四章收尾指向溪谷；README 更新为 11 章 44 项。
- [x] 隔离试玩六关并检查三视口布局、错误与刷新保留；运行对应前端语法与导航测试。
- [x] 本地提交：`feat: 增加溪谷地图与序列现场反馈`。

## 任务 3：第十二章后端

接口：`RouteRecordsChapter(ScenarioChapter)`，`id="route_records"`；五项依序，第一项只依赖 `light_pick`。内容与解法详见 45–49。

- [x] 先写注册、元组类型、空元组、单项元组、交换及草稿不改原档的断言，观察缺少注册导致失败。
- [x] 创建课程与预期；规则检查 tuple 创建/转换、单项元组、解包赋值与列表草稿，不要求集合知识。
- [x] 定向运行 `test_route_records.py` 与 `test_chapters.py`，真实 Docker 五种子需修改、五解法通过，记录三组输出。
- [x] 本地提交：`feat: 增加固定路线记录课程与判题`。

## 任务 4：第十二章地图与界面

接口：`RouteRecordsLab extends ScenarioLab`，地图 `routeRecordsMap`；五设施与记录原档/草稿反馈。

- [x] 创建溪边档案站地图，注册前端和白名单；元组外形与列表外形区别清楚。
- [x] 添加元组赋值 TypeError、解包 ValueError 的解释测试与实现。
- [x] 五关隔离试玩、刷新草稿与三视口检查，README 更新 12 章 49 项。
- [x] 本地提交：`feat: 增加路线档案地图与元组反馈`。

## 任务 5：第十三章后端

接口：`ClassificationChapter(ScenarioChapter)`，`id="classification"`；六项依序，第一项只依赖 `light_pick`。`output_matches(target, actual, expected)` 为唯一运行与证明比较入口。

- [x] 先写语义比较测试：不同排列通过，set() 通过，列表/字典/重复元素/布尔值冒充整数/调用/多行拒绝；真实证明路径顺序变化仍保留。
- [x] 创建课程与规则；集合行用 ast.parse(mode="eval") 检查 Set，元素仅精确 str/int 常量，负整数允许 UnaryOp(USub, Constant int)，重复值拒绝；空集合仅接受精确 set()。
- [x] 比较前验证文本类型、行数与 1000 字符上限，不 eval 输出；其余行精确匹配。预期集合按类型与值稳定排版。
- [x] 定向运行 `test_classification.py`、迁移测试；Docker 六种子需修改、六解法通过；记录空集、交并差、包含与互不相交。
- [x] 本地提交：`feat: 增加物资分类课程与集合语义判题`。

## 任务 6：第十三章地图与界面

接口：`ClassificationLab extends ScenarioLab`，地图 `classificationMap`；集合实际原文保留，场景用公开 expected 内容稳定陈列，明确排列只是展示。

- [x] 创建物资分类所地图，六工位围绕分拣台；注册前端和白名单。
- [x] 补 add(list) TypeError 与集合 remove KeyError 说明测试与实现，旧字典错误保持。
- [x] 六关隔离试玩，包含空集、顺序变化、拒绝列表答案；检查三视口、运行错误、重新进入与刷新，README 更新 13 章 55 项。
- [x] 本地提交：`feat: 增加分类所地图与集合现场反馈`。

## 任务 7：阶段回归与交付

- [x] 运行游戏范围全部 Python 测试、前端测试、`check_runner.py --docker`、55 项 `check_lessons.py --docker`；只在此阶段跑全量。
- [x] 对基线 99f6854 的旧 38 项逐项比对 ID、seed、hints、前置；旧规则文件未变，旧保存数据逐字段一致。
- [x] 55 个中文教材入口、静态白名单、三地图可达、三视口布局、无脚本错误均通过。
- [x] 更新覆盖表具体知识与证据、GDD、README、VERIFICATION、execution-evidence；首批标“执行验收通过”，学习效果待观察。
- [x] 更新试玩服务前在线备份最新玩家 SQLite，在副本中核验自动补新章；只重启已核实的游戏进程，确认旧字段逐项一致，不在玩家档上测试任务。
- [x] 写 qa-review、visual、closeout 证据，归档方案包，提交 `test: 完成容器补课阶段验收与文档同步`；不合并、不推送。
