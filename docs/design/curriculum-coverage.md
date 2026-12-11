# 原版 30 天教程与游戏课程覆盖对照

此表保留26章100项阶段的历史基线。2026-12-09全量补齐后的逐目标课程、实践方式与验收证据，请阅读[完整覆盖清单](full-course-coverage.md)；下文的“部分覆盖／未形成”描述只适用于补齐前版本。

核对日期：2026-12-09；本批实施与执行验收日期为2026-12-08。扩充前基线：596d71f，10章38项；首批13章55项，第二批25章96项。本批新增工坊回访的4项任务，累计26章100项；新增16组公开条件及四关网页运行、试用与刷新恢复均通过。完整核对见内容优化审查（本地文件：`2026-12-08-course-content-review.md`）。

按下表口径，30天中1天已形成课程、20天部分覆盖、9天未形成课程。这是主题状态统计，不是练习题完成率，也不是学习掌握率。

本表是主题级对照，不是逐道练习题的复刻清单。依据原版正文、示例主题与游戏实际课程定义核对；设计总纲中的天数映射不能作为已完成证据。后续实施需在对应主题下补充实际任务、代码和验收记录，不能只把“计划”改成“完成”。

## 覆盖口径

- 已形成课程：有解释、可运行示例、玩家练习，以及针对多组输入的实际执行检查。
- 部分覆盖：已有上述课程，但原教程的同主题仍有明确缺口。
- 未形成课程：没有对应的系统教学任务。
- 只在可选语法卡、错误种子、示例代码或运行报错里出现过的知识，不算已讲授；链接到原书也不算教完。
- 延伸阅读卡不判题，不计入覆盖；对应知识继续留在“仍需讲授”。
- 结业要求：不为原书的总结或感言单独新建地图，以独立综合任务验证知识迁移。
- 新增算法：单独记录为拓展，不计入原教程覆盖进度，也不作为后续数据与应用课程的通用解锁门槛。

## 现有任务证据

| 现有章 | 任务数 | 课程定义 |
| --- | ---: | --- |
| 一：营地的第一盏灯 | 3 | [输出、变量、拼接](../../camp-game/camp/chapters/camp_content.py) |
| 二：温室醒来 | 3 | [比较、条件与分支](../../camp-game/camp/chapters/greenhouse_content.py) |
| 三：水重新流动 | 4 | [列表索引与循环](../../camp-game/camp/chapters/waterway_content.py) |
| 四：给旅人留一份补给 | 4 | [字符串与字典](../../camp-game/camp/chapters/supply_content.py) |
| 五：小灯的维修工坊 | 4 | [函数与导入](../../camp-game/camp/chapters/workshop_content.py) |
| 六：雨夜留下的记录 | 4 | [文件、JSON、日期与异常](../../camp-game/camp/chapters/archive_content.py) |
| 七：巡林伙伴 | 4 | [对象、属性与方法](../../camp-game/camp/chapters/forest_content.py) |
| 八：来自远方的回声 | 4 | [离线请求课例](../../camp-game/camp/chapters/signal_content.py) |
| 九：森林的天气手记 | 4 | [标准库统计与 CSV](../../camp-game/camp/chapters/weather_content.py) |
| 十：向下一位旅人招手 | 4 | [JSON、路径与进程内服务](../../camp-game/camp/chapters/services_content.py) |
| 十一：溪谷工具箱 | 6 | [长度、成员、切片与列表操作](../../camp-game/camp/chapters/valley_content.py) |
| 十二：固定的路线记录 | 5 | [元组、解包、交换与草稿](../../camp-game/camp/chapters/route_records_content.py) |
| 十三：物资分类所 | 6 | [集合增删、运算与包含关系](../../camp-game/camp/chapters/classification_content.py) |
| 十四：回到基础工位 | 4 | [课程与公开条件](../../camp-game/camp/chapters/basics_return_content.py) |
| 十五：量具与计数台 | 4 | [课程与公开条件](../../camp-game/camp/chapters/measurements_content.py) |
| 十六：岔路上的判断 | 4 | [课程与公开条件](../../camp-game/camp/chapters/decisions_content.py) |
| 十七：巡检调度台 | 4 | [课程与公开条件](../../camp-game/camp/chapters/scheduling_content.py) |
| 十八：巡检工具架 | 3 | [课程与公开条件](../../camp-game/camp/chapters/patrol_tools_content.py) |
| 十九：一盏一盏找过去 | 3 | [课程与公开条件](../../camp-game/camp/chapters/linear_search_content.py) |
| 二十：相邻货箱的换位 | 3 | [课程与公开条件](../../camp-game/camp/chapters/bubble_step_content.py) |
| 二十一：一趟之后还有下一趟 | 3 | [课程与公开条件](../../camp-game/camp/chapters/bubble_sort_content.py) |
| 二十二：先找到，再换过去 | 3 | [课程与公开条件](../../camp-game/camp/chapters/selection_sort_content.py) |
| 二十三：把新记录插进队伍 | 4 | [课程与公开条件](../../camp-game/camp/chapters/insertion_sort_content.py) |
| 二十四：先看清一半在哪里 | 3 | [课程与公开条件](../../camp-game/camp/chapters/binary_window_content.py) |
| 二十五：把范围缩到答案处 | 3 | [课程与公开条件](../../camp-game/camp/chapters/binary_search_content.py) |
| 二十六：工坊里的批量加工 | 4 | [推导式、筛选、嵌套展开与匿名排序键](../../camp-game/camp/chapters/batch_work_content.py) |

判题规则与多组输入检查见同目录的 `*_chapter.py`、`*_rules.py`，执行验收记录见 VERIFICATION.md（本地文件：`../../camp-game/VERIFICATION.md`）。

“去向单元”一列只使用[课程扩充设计](../superpowers/specs/2026-12-07-curriculum-expansion-design.md)路线表中的单元名；各单元的推进阶段见文末台账。

## 第 1–10 天：基础表达与数据组织

| 原教程 | 覆盖状态 | 已有课程 | 仍需讲授 | 去向单元 |
| --- | --- | --- | --- | --- |
| [第 1 天：入门](../../readme.md) | 部分覆盖 | 第一章输出、数字与字符串；第二章缩进；第十四章注释与type()类型检查 | 交互环境、脚本文件与独立运行；游戏在浏览器里运行，不能代替在本机安装Python和运行脚本 | 基础补课；独立开发环境 |
| [第 2 天：变量与内置函数](../../02_Day_Variables_builtin_functions/02_variables_builtin_functions.md) | 部分覆盖 | 变量、赋值、print/max/min；第十一章len/sorted，第十二章打包解包；第十四、十五章int/float/str/bool、round/abs/sum | 其他常用内置函数、类型转换失败的边界、input()；现场提供输入不等于Python的input() | 基础补课；独立开发环境 |
| [第 3 天：运算符](../../03_Day_Operators/03_operators.md) | 部分覆盖 | 算术与比较；第十五章整除、余数、乘方及+=、*=；第十六章and/or/not与组合表达式 | 其余复合赋值、对象同一性is/is not等运算语义 | 基础补课；运算与分支 |
| [第 4 天：字符串](../../04_Day_Strings/04_strings.md) | 部分覆盖 | 拼接、`strip`、`encode`；第十一章日期木牌的索引、切片、负索引与留言板的 f-string | 转义、其余常用方法、反转与步长切片、`format` 与 `%` 旧式格式化的识读 | 文本整理 |
| [第 5 天：列表](../../05_Day_Lists/05_lists.md) | 部分覆盖 | 索引与遍历；第十一章长度、成员、负下标与切片、append/remove、sorted新列表；第十八章list复制与两个下标交换 | sort及与sorted的区别；列表解包；insert/pop/extend/index/count/reverse/clear/del、合并、别名与嵌套复制边界 | 序列整理 |
| [第 6 天：元组](../../06_Day_Tuples/06_tuples.md) | 部分覆盖 | 第十二章：创建、长度、访问、切片、转换、成员判断、单项元组、连接、不可变性与可改草稿 | `del` 与名称的关系、嵌套可变条目的边界；延伸阅读不计覆盖 | 序列整理 |
| [第 7 天：集合](../../07_Day_Sets/07_sets.md) | 部分覆盖 | 第十三章：列表转集合、去重、长度与成员判断、空集合、`add`/`update`、`remove`/`discard`、并交差与对称差、子集/超集、`isdisjoint`；按内容判题，不依赖打印顺序 | 集合转列表、`pop`、`clear`、`del`；延伸阅读不计覆盖 | 序列整理 |
| [第 8 天：字典](../../08_Day_Dictionaries/08_dictionaries.md) | 部分覆盖 | 按键读取、计算后写回、遍历键 | `get` 安全查询、长度、用 `in` 判断键、`keys`/`values`/`items`、条目解包、`pop`/`popitem`/`del`、`copy`、`clear` | 序列整理 |
| [第 9 天：条件](../../09_Day_Conditionals/09_conditionals.md) | 已形成课程 | 第二章if/else；第十六章elif、嵌套、and/or/not、条件表达式及三组分支边界 | 核心语法已形成多组执行课程；后续综合迁移与真人学习效果继续观察 | 运算与分支 |
| [第 10 天：循环](../../10_Day_Loops/10_loops.md) | 部分覆盖 | for/while/range；第十七章索引遍历、continue/pass、break与for...else；第十八章嵌套循环；第二十一章冒泡课例使用range逆向步长 | while...else、一般步长边界与独立综合迁移；算法中的逆向遍历不等于完整步长教学 | 巡检调度 |

## 第 11–19 天：复用、可靠性与记录

| 原教程 | 覆盖状态 | 已有课程 | 仍需讲授 | 去向单元 |
| --- | --- | --- | --- | --- |
| [第 11 天：函数](../../11_Day_Functions/11_functions.md) | 部分覆盖 | 定义、调用、参数与返回值；第十八章在循环中return提前结束函数及未命中返回；第二十六章把lambda作为sorted的key参数 | 默认参数、*args、调用时用**展开字典；自定义函数的关键字参数与函数协作迁移 | 参数与解包；函数协作 |
| [第 12 天：模块](../../12_Day_Modules/12_modules.md) | 部分覆盖 | 导入 `math` 并调用函数 | 自建模块、`from … import`、`as` 别名、`os`/`sys`/`statistics`/`string`/`random` 等常用模块、`sys.path`；不能用预装课程适配器替代这些概念 | 工具包作坊 |
| [第 13 天：推导式](../../13_Day_List_comprehension/13_list_comprehension.md) | 部分覆盖 | 第二十六章逐项换算、条件筛选、双层遍历展开、lambda排序键；包含空列表、空批次、边界和稳定顺序 | 保留嵌套结构或生成复合记录的推导式；多参数lambda及从函数返回lambda的调用与闭包语义 | 批量加工；函数协作 |
| [第 14 天：高阶函数](../../14_Day_Higher_order_functions/14_higher_order_functions.md) | 部分覆盖 | 第二十六章将lambda作为sorted的key参数，解释比较值与原元素的区别 | 自定义高阶函数、函数作为返回值、`map`、`filter`、`reduce`、闭包、装饰器及叠加和参数传递 | 函数协作；有记忆的工具；维修步骤包装 |
| [第 15 天：错误类型](../../15_Day_Python_type_errors/15_python_type_errors.md) | 未形成课程 | 运行失败时的中文提示不等于错误教学 | SyntaxError、NameError、IndexError、ModuleNotFoundError、AttributeError、KeyError、TypeError、ImportError、ValueError、ZeroDivisionError 的定位与修复 | 故障诊断 |
| [第 16 天：日期时间](../../16_Day_Python_date_time/16_python_datetime.md) | 部分覆盖 | `date.fromisoformat` 与日期相减 | `datetime`、`date`、`time` 的区别，`now`、`strftime`、`strptime`、时间格式与 `timedelta` | 排班记录 |
| [第 17 天：异常与解包](../../17_Day_Exception_handling/17_exception_handling.md) | 部分覆盖 | 捕获预期异常与有界重试；第十二章打包解包交换；第十七章enumerate/zip与嵌套解包 | else/finally、避免宽泛捕获；列表解包；*args/**kwargs打包与展开 | 故障诊断；序列整理；参数与解包；巡检调度 |
| [第 18 天：正则](../../18_Day_Regular_expressions/18_regular_expressions.md) | 未形成课程 | 无 | `match`、`search`、`findall`、`sub`、`split`；字符类、量词、转义、边界及模式组合 | 文本线索 |
| [第 19 天：文件](../../19_Day_File_handling/19_file_handling.md) | 部分覆盖 | 读取文本行、`json.load`/`loads`/`dumps`、`csv.DictReader` | 写入、追加、更新、删除、`with` 与关闭、文件不存在；JSON 写回持久化；XLSX 与 XML 示例 | 记录工坊；结构化档案；格式识读 |

## 第 20–30 天：环境、数据与应用

| 原教程 | 覆盖状态 | 已有课程 | 仍需讲授 | 去向单元 |
| --- | --- | --- | --- | --- |
| [第 20 天：包管理](../../20_Day_Python_package_manager/20_python_package_manager.md) | 未形成课程 | 只有预装模块调用和离线请求练习 | `pip` 安装、卸载、`list`、`show`、`freeze`、依赖清单；自建包；用 `requests` 读取真实 URL | 独立开发环境；工具包作坊；网络采样 |
| [第 21 天：类与对象](../../21_Day_Classes_and_objects/21_classes_and_objects.md) | 部分覆盖 | 构造、独立属性、`self` 与修改状态的方法 | 默认值、继承、调用父类方法和方法重写 | 伙伴分工 |
| [第 22 天：网页抓取](../../22_Day_Web_scraping/22_web_scraping.md) | 未形成课程 | JSON 请求解析不等于 HTML 抓取 | 获取页面、HTML 结构、解析元素和整理数据；同时提供固定页面保证复现 | 网页采样 |
| [第 23 天：虚拟环境](../../23_Day_Virtual_environment/23_virtual_environment.md) | 未形成课程 | 无 | 创建、激活、解释器隔离、安装依赖和重建环境；容器隔离不等于玩家学会虚拟环境 | 独立开发环境 |
| [第 24 天：统计与 NumPy](../../24_Day_Statistics/24_statistics.md) | 部分覆盖 | 标准库均值、`max`/`min` 极差 | 中位数、众数、方差与标准差；NumPy 数组创建、形状、类型、运算、索引切片、随机数；多维数组、`reshape`/`flatten`、`arange`/`linspace`、缺失值、矩阵与点积 | 数据观察；数组测量；二维地形 |
| [第 25 天：Pandas](../../25_Day_Pandas/25_pandas.md) | 未形成课程 | `csv` 标准库不等于 Pandas | Series、DataFrame、多种创建方式、CSV 读取、数据探索、类型、增改列、格式化与布尔筛选 | 表格观测；数据整理 |
| [第 26 天：Web](../../26_Day_Python_web/26_python_web.md) | 部分覆盖 | 路径分流、WSGI 状态/响应头/字节正文 | Flask、项目结构、路由、模板、导航、布局、静态资源；依赖配置与部署 | 旅人网站；站点发布 |
| [第 27 天：MongoDB](../../27_Day_Python_with_mongodb/27_python_with_mongodb.md) | 未形成课程 | 游戏自己的 SQLite 存档不算玩家数据库课程 | 文档数据库、连接、库与集合、插入与批量插入、查询、筛选、排序、限制、更新、删除，以及与应用连接 | 共享档案；档案维护 |
| [第 28 天：API](../../28_Day_API/28_API.md) | 部分覆盖 | 第八章：状态码、JSON、超时（离线课例）；第十章：路径分流 | HTTP 请求/响应结构、请求方法、头与正文、资源和接口约定 | 通讯协议 |
| [第 29 天：构建 API](../../29_Day_Building_API/29_building_API.md) | 未形成课程 | 第十章服务只按路径返回 JSON，不区分请求方法，可作为前置 | 按编号获取、POST 创建、PUT 更新、DELETE 删除、输入校验、状态码、数据库持久化与真实客户端联调 | 营地接口；档案维护 |
| [第 30 天：总结](../../30_Day_Conclusions/30_conclusions.md) | 未形成课程 | 第十章营地指南是带脚手架的组合练习，不是独立结业 | 不复制感言；补一个新数据、新需求、减少脚手架的独立项目，分别验证程序、解释与排错能力 | 综合交付 |

## 补课单元台账

阶段依次为：方向已定（只出现在路线表）→ 已设计（书面设计明确范围、任务、前置与判题边界）→ 已实现 → 执行验收通过 → 学习效果已观察。每次推进只改本表对应行，并在“证据”列写明设计文档、提交或验收记录。“已设计”不代表实施计划包齐备，更不代表已经实现或验收通过。

| 单元 | 对应原教程 | 阶段 | 证据 |
| --- | --- | --- | --- |
| 溪谷工具箱（第十一章） | 第 4、5 天 | 执行验收通过 | [首批设计](../superpowers/specs/2026-12-07-curriculum-expansion-design.md#第十一章溪谷工具箱)；逐组执行证据（本地文件：`../superpowers/plans/container-basics/execution-evidence.md`）；学习效果待观察 |
| 固定的路线记录（第十二章） | 第 2、5、6、17 天 | 执行验收通过 | [首批设计](../superpowers/specs/2026-12-07-curriculum-expansion-design.md#第十二章固定的路线记录)；逐组执行证据（本地文件：`../superpowers/plans/container-basics/execution-evidence.md`）；学习效果待观察 |
| 物资分类所（第十三章） | 第 7 天 | 执行验收通过 | [首批设计](../superpowers/specs/2026-12-07-curriculum-expansion-design.md#第十三章物资分类所)；逐组执行证据（本地文件：`../superpowers/plans/container-basics/execution-evidence.md`）；学习效果待观察 |
| 基础补课（第十四、十五章） | 第 1、2、3 天 | 执行验收通过 | [第二批计划](../superpowers/plans/algorithm-route/plan.md)；逐组执行证据（本地文件：`../superpowers/plans/algorithm-route/execution-evidence.md`）；本轮桌面与玩家升级核对（本地文件：`2026-12-08-course-content-review.md`），学习效果待观察 |
| 运算与分支（第十六章） | 第 3、9 天 | 执行验收通过 | [第二批计划](../superpowers/plans/algorithm-route/plan.md)；逐组执行证据（本地文件：`../superpowers/plans/algorithm-route/execution-evidence.md`）；本轮桌面与玩家升级核对（本地文件：`2026-12-08-course-content-review.md`），学习效果待观察 |
| 巡检调度（第十七、十八章） | 第 10、11、17 天 | 执行验收通过 | [第二批计划](../superpowers/plans/algorithm-route/plan.md)；逐组执行证据（本地文件：`../superpowers/plans/algorithm-route/execution-evidence.md`）；本轮桌面与玩家升级核对（本地文件：`2026-12-08-course-content-review.md`），学习效果待观察 |
| 文本整理 | 第 4 天 | 方向已定 | — |
| 序列整理 | 第 5、6、7、8、17 天 | 方向已定 | — |
| 参数与解包 | 第 11、17 天 | 方向已定 | — |
| 批量加工 | 第 13 天 | 基础四项执行验收通过；其余方向已定 | [第26章课程](../../camp-game/camp/chapters/batch_work_content.py)；本批审查与验收（本地文件：`2026-12-08-course-content-review.md`）；复合结果与学习效果待补 |
| 函数协作 | 第 11、13、14 天 | 排序键入门执行验收通过；其余方向已定 | 第26章短签整理台；自定义高阶函数、返回函数等仍未形成课程 |
| 有记忆的工具 | 第 14 天 | 方向已定 | — |
| 维修步骤包装 | 第 14 天 | 方向已定 | — |
| 故障诊断 | 第 15、17 天 | 方向已定 | — |
| 记录工坊 | 第 19 天 | 方向已定 | — |
| 排班记录 | 第 16 天 | 方向已定 | — |
| 文本线索 | 第 18 天 | 方向已定 | — |
| 伙伴分工 | 第 21 天 | 方向已定 | — |
| 工具包作坊 | 第 12、20 天 | 方向已定 | — |
| 独立开发环境 | 第 1、2、20、23 天 | 方向已定 | — |
| 网络采样 | 第 20 天 | 方向已定 | — |
| 网页采样 | 第 22 天 | 方向已定 | — |
| 数据观察 | 第 24 天 | 方向已定 | — |
| 数组测量 | 第 24 天 | 方向已定 | — |
| 二维地形 | 第 24 天 | 方向已定 | — |
| 表格观测 | 第 25 天 | 方向已定 | — |
| 数据整理 | 第 25 天 | 方向已定 | — |
| 结构化档案 | 第 19 天 | 方向已定 | — |
| 格式识读 | 第 19 天 | 方向已定 | — |
| 旅人网站 | 第 26 天 | 方向已定 | — |
| 站点发布 | 第 26 天 | 方向已定 | — |
| 通讯协议 | 第 28 天 | 方向已定 | — |
| 营地接口 | 第 29 天 | 方向已定 | — |
| 共享档案 | 第 27 天 | 方向已定 | — |
| 档案维护 | 第 27、29 天 | 方向已定 | — |
| 综合交付 | 第 30 天 | 方向已定 | — |

## 算法拓展单独记账

第十九至二十五章22项算法任务，不计入原教程1–30天覆盖分母。顺序查找、冒泡两章、选择支线、插入、二分两章均有逐步内容与7组公开条件，真实执行和界面回看已通过；独立迁移和真人学习效果仍按下表分别观察。证据见[本批课例](../superpowers/plans/algorithm-route/lessons.md)与实际执行（本地文件：`../superpowers/plans/algorithm-route/execution-evidence.md`）。

## 不能混同的完成状态

| 现有表现 | 不能据此宣称完成 |
| --- | --- |
| 知识出现在可选语法卡、错误种子或示例里 | 该知识已经讲授 |
| 写成延伸阅读卡 | 该知识已经覆盖 |
| 使用已预装的模块 | 学会 pip、包管理或虚拟环境 |
| 课程适配器返回固定响应 | 学会真实网络调试或网页抓取 |
| 标准库读取 CSV、计算均值 | 学会 NumPy 或 Pandas |
| WSGI 应用在进程内被调用 | 学会 Flask 网站、模板或部署 |
| 按路径返回 JSON | 学会构建 REST 接口 |
| 游戏自己保存到 SQLite | 玩家学会 MongoDB 或数据库编程 |
| 原教程链接可以点击 | 对应主题已获得讲解与实践 |
| 所有关卡均能自动通关 | 零基础玩家已经独立掌握知识 |

## 后续维护规则

1. 每次发布一个独立章节或补课单元，同时更新对应原教程行和补课单元台账。
2. 阶段只在台账中推进，每一步都要有证据；没有真实学习记录时，停在“执行验收通过”。
3. 不以一天对应一章，不以原教程的一个方法对应一张地图。
4. 原书中的平台操作先核对实际支持情况，再实现等价学习目标；替换具体工具时写明原因。
5. 进阶、格式识读和开发环境练习可以分支呈现，但不得从完整覆盖清单中静默删除。
6. 去向单元名必须与设计路线表一致；改名时两处同时修改。
7. 算法教学的范围和进度见[课程扩充设计](../superpowers/specs/2026-12-07-curriculum-expansion-design.md)。
