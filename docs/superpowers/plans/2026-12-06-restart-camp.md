# 重启营地实施计划

> 执行说明：使用 executing-plans 技能按任务顺序执行。默认在本会话顺序实现，不默认创建子代理；每项以独立验证和本地提交结束。

**目标：** 交付一个适合零基础学习者的本地网页营地，通过探索、安装、真实 Python 编程与现场试用修复机器人、路灯和广播。

**架构：** 原生网页通过同源接口访问本地 Python 服务；服务管理任务、SQLite 存档与执行调度；每次学习代码运行进入受限 Docker 容器。场景状态由服务端判定，草稿与运行结果绑定版本。

**技术栈：** Python 3.14 标准库、SQLite、Docker CLI、HTML、CSS、SVG、JavaScript 模块；不新增前端框架、构建工具或常驻数据库服务。

**实施状态：** 2026-12-06 已完成首版；五项任务及关键行为验收通过，记录见 camp-game/VERIFICATION.md。

## 全局约束

- 设计依据：docs/superpowers/specs/2026-12-06-restart-camp-design.md，用户已认可三处修复及混合交互。
- 首版仅一个营地，先机器人，后路灯与广播自由分支；全部新实现置于 camp-game/。
- 玩家零基础；初期修改示例，每步解释新语法，不使用未讲解的游戏专用命令。
- 鼠标与键盘可探索、取物、安装、对话及试用；代码只承担设备控制与通信步骤。
- 代码在本机 Docker 内执行；基础关卡关闭网络；不挂载宿主目录、存档或 Docker 控制接口。
- 代码和输出各 16 KiB，执行 5 秒，启动 10 秒，内存 256 MiB、CPU 1 核、进程 32 个，并发执行 1 次。
- 保留进度与草稿，支持重启恢复及备份；状态变更与代码运行可追踪到关卡及版本。
- 只测试关键行为；全量验证仅在阶段完成时运行；按独立逻辑多次本地提交，不自动推送。

## 目标与范围

先证明安全运行和可靠存档，再交付可点击的营地与三处完整任务。玩家可在任何步骤关闭网页，恢复后继续。完整需求见 docs/superpowers/plans/restart-camp/requirements.md。

## 架构与实现策略

### 当前到目标

当前仓库提供 Markdown 课程与 Python 示例，没有游戏服务。目标新增独立 camp-game/，读取课程链接作为参考，不修改课程正文。

浏览器 → 本机 HTTP 服务 → 任务规则与存档；HTTP 服务 → 执行管理器 → 临时 Docker 容器。容器只能返回数据，不直接读写游戏存档。

### 本地服务

使用 ThreadingHTTPServer，仅绑定 127.0.0.1，默认端口 8765，提供明确的静态文件白名单及 JSON 接口。此服务仅面向本机个人游戏；不增加公网部署或多用户能力。

启动器先检查 Python、Docker 服务与镜像。镜像不存在时提供单独的 --prepare 入口，执行 docker pull python:3.14-slim；日常执行采用已准备镜像。--no-browser 用于自动化验收，--data-dir 允许临时验收目录。

所有修改接口要求随机会话令牌；校验 Host、Origin、Sec-Fetch-Site、Content-Type 和内容长度。令牌由同源 bootstrap 返回，不写入日志或存档。无跨域许可，不执行学习代码拼接出的 shell 字符串。

静态响应包含 CSP，脚本与样式只允许本地资源；运行结果始终用 textContent 展示。拒绝路径穿越、目录列表和未列出的文件。

### 执行约束

使用 subprocess 的参数数组调用 Docker。先 create，再 start --attach --interactive，把学习代码通过标准输入传入固定 Python 启动语句。每次使用唯一应用标签和容器名。

容器使用 --network=none、--read-only、--cap-drop=ALL、--security-opt=no-new-privileges、普通用户及受限 /work 与 /tmp 临时文件系统。设置内存及同额 swap、CPU、进程数、文件描述符和共享内存上限；不开放端口、不传入宿主环境变量。

输出用有界分块读取，达到上限、取消或超时立即结束容器，避免 communicate 无界积累输出。finally 清理容器；启动仅清理本应用标签的遗留执行实例。

### 存档与状态

使用 sqlite3 存储带版本的 JSON 快照，每次动作在事务内校验并提交；连接不跨线程共享。导入前用 SQLite backup 保存可恢复备份。默认目录来自用户应用数据目录，运行时数据不提交 Git。

存档包含 schema_version=1、generation、selected、inspected、inventory、installed、completed、ready、hints、drafts。三个任务 ID 固定为 robot、lamp、radio。drafts 每项包含 code 和 revision；installed 使用 robot:robot_battery 等固定标识。

导入只接受已知字段、固定枚举、正确类型与长度；拒绝状态不一致的数据，例如机器人未完成却声称广播已完成。导入生成新的 generation，运行中的旧结果不能应用。

保存草稿采用期望 revision，冲突返回 409 与当前草稿。前端串行合并待保存内容，不让较早请求覆盖新的编辑。

### 接口约定

成功响应为 {ok:true,data:...}；失败为 {ok:false,error:{code,message}}。不返回宿主异常堆栈。

| 接口 | 请求或结果 |
| --- | --- |
| GET /api/bootstrap | 返回会话令牌、课程定义、存档、执行器状态 |
| POST /api/actions | {type,target,item}；type 为 inspect、collect、install、activate、select、hint |
| PUT /api/drafts/{lesson} | {code,revision}；返回新草稿版本和存档 |
| POST /api/runs | {lesson,code,revision}；返回 run_id，重复运行返回 409 |
| GET /api/runs/{run_id} | status、stdout、exit_code、message、stale 及最新进度 |
| DELETE /api/runs/{run_id} | 请求取消，不应用本次结果 |
| GET /api/save/export | 下载版本化存档 |
| POST /api/save/import | 校验并恢复存档；执行中返回 409，旧数据保留备份 |


### 初始内容与请求限制

catalog 的代码种子：robot 为 print("你好，小灯")，需要修改问候；lamp 的 battery_b 初始为 1，按电池标签改为 3；radio 的营地名初始为“未命名”，改为自己的名称。完整正确示例仍可通过分级提示查看。

JSON 请求总量上限 256 KiB，单段代码按 UTF-8 计算 16 KiB。代码运行的 stdout 与 stderr 合并显示并统一计入 16 KiB。非零退出不推进目标；输出过量、取消与超时分别返回对应状态。

校验导入时要求库存和安装物件不重复、材料属于已开放任务、已完成设施具备对应安装记录；错误导入必须完全回滚。

## 领域语言

设施是地图上的 robot、lamp、radio；物件是任务所需材料；任务步骤是观察、安装、编程和现场试用；修复完成是服务端验证后的永久进度。

运行成功只表示 Python 正常退出；目标达标表示结果满足本关要求；修复完成还要求材料安装和现场试用。三个状态分别表示。

## 完成定义

- 三处修复包含有意义的非编程动作、实际 Docker 执行与持久场景反馈；两条分支顺序均可通关。
- 示例、提示与报错适合零基础；代码更改、运行失败及返回地图均不丢失草稿。
- 重启恢复、导出导入、过期结果、并发运行和故障反馈通过必要验证。
- 容器隔离与资源限制经实际检查；代码不能接触仓库、个人文件或存档。
- 桌面和窄窗口的地图、任务、编辑器可用，核心流程可键盘操作。
- qaMode=deep，重点为执行隔离、存档一致性、任务判定与交互可用性，详见 docs/superpowers/plans/restart-camp/contract.json。

## 文件结构

| 路径 | 单一职责 |
| --- | --- |
| camp-game/start.py | 参数、准备镜像、启动服务与打开浏览器 |
| camp-game/camp/limits.py | 输入、输出、时间与资源配置 |
| camp-game/camp/runner.py | 容器生命周期、输出收集、取消与清理 |
| camp-game/camp/catalog.py | 三处修复的内容、材料、代码种子与提示 |
| camp-game/camp/progress.py | 纯状态规则、动作校验与运行结果判定 |
| camp-game/camp/store.py | SQLite 事务、存档校验与备份恢复 |
| camp-game/camp/service.py | 执行任务、草稿版本和存档代次协调 |
| camp-game/camp/http_server.py | 本地安全边界、路由、静态与 JSON 响应 |
| camp-game/web/index.html | 语义化应用结构与无脚本说明 |
| camp-game/web/app.js、api.js | 应用协调、同源请求与错误状态 |
| camp-game/web/map.js、panel.js | 地图对象与任务步骤交互 |
| camp-game/web/editor.js、settings.js | 草稿运行与存档备份交互 |
| camp-game/web/styles/*.css | token、布局、世界表现与任务面板 |
| camp-game/web/assets/camp.svg | 本地营地插画，独立于交互热点 |
| camp-game/tests/*.py、check_runner.py | 关键状态验证与实际 Docker 验收 |
| camp-game/README.md、.gitignore | 启动、恢复、限制与运行数据边界 |

文件超过 300 行时评估拆分，超过 400 行按职责拆分；函数超过 40 行评估，超过 60 行拆分。不要为规避行数压缩排版。

## UI / 设计约束

优先级：本计划 → .helloagents/DESIGN.md → hello-ui。可版本管理的设计契约副本为 docs/superpowers/plans/restart-camp/DESIGN.md。

地图为主，任务面板按步骤展开；编程时仍可看到设施预览。桌面目标 1440×900，窄窗口目标 390×844，避免页面横向溢出。

采用冷色傍晚环境与暖色修复光线。营地图使用可缩放 SVG 插画，热点用语义化按钮，具有文字名称和可见焦点。物件采用选物件、选位置，不强制拖拽。

动效只用于安装反馈、面板切换与灯光恢复，均可中断，尊重减弱动效。无需下载字体、依赖外部图像或语音服务。

覆盖未开放、可探索、修复中、已修复；准备条件、执行中、取消、未达标、成功、保存失败与 Docker 不可用均有文字反馈。

## 风险与验证

- 容器启动延迟：先测一次正常执行，时间限制分别约束启动与学习代码；仅在实际延迟影响体验时优化，不预建容器池。
- 输出与死循环：实际执行一次无限循环和超量输出，检查限额、响应与容器清理。
- 任务状态错位：以关卡、草稿哈希、revision 与 generation 校验结果，覆盖取消和切换任务场景。
- 存档中断及非法导入：事务回滚、备份和导入校验分别有关键测试。
- 玩家只看到编辑器：浏览器完整操作安装、编程和现场开关，截图验证地图与设备反馈。
- 不对原课程运行全量测试；阶段结束只运行 camp-game 范围的必要完整检查。

## 任务一：受限执行 Python

类型 AFK；必要技术前置；涉及 limits.py、runner.py、check_runner.py、tests/test_runner.py。

接口固定为 DockerRunner(image).run(code, cancel_event) → RunResult；RunResult 包含 status、stdout、exit_code、message。status 为 succeeded、failed、timeout、cancelled、output_limit、unavailable。

- [√] 先添加代码大小边界测试；缺少实现时应失败。

```python
from pathlib import Path
import sys
import unittest
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from camp.limits import validate_source

class SourceLimitTests(unittest.TestCase):
    def test_unicode_source_uses_byte_limit(self):
        with self.assertRaises(ValueError):
            validate_source("中" * 6000)

    def test_regular_source_is_preserved(self):
        self.assertEqual(validate_source("print(2 + 3)"), "print(2 + 3)")
```

- [√] 运行 python -m unittest discover -s "camp-game/tests" -p "test_runner.py" -v，确认失败来自缺失实现。
- [√] 实现输入限制、固定 Docker 参数与有界输出收集。启动语句为下列固定代码，学习源码仅从标准输入传入。

```python
import sys
exec(compile(sys.stdin.read(), "<学习代码>", "exec"))
```

- [√] 实现取消事件、执行期限、输出限额与 finally 清理；只清理本应用标签。
- [√] 运行本任务测试，并以 check_runner.py --docker 验证 print(2+3)、/work 文件读写、系统只读、无网络、无限循环、超量输出和清理。先 inspect 确认无宿主挂载再执行保护验证。
- [√] 本地提交：feat: 添加受限的本地 Python 执行器。

## 任务二：机器人修复与存档恢复

类型 AFK；依赖任务一；涉及 catalog.py、progress.py、store.py、service.py、http_server.py、start.py 及对应关键测试。

接口固定为 initial_save() → dict、apply_action(save, action) → dict、apply_run(save, lesson, code, stdout, exit_code, generation) → dict；SaveStore(path).load() → dict、mutate(transform) → dict。非法动作抛出含中文原因的 ValueError，版本冲突由服务映射为 409。

- [√] 先添加机器人安装前不得激活、正常动作持久恢复和非法请求拒绝测试。

```python
from pathlib import Path
import sys
import tempfile
import unittest
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from camp.progress import initial_save, apply_action
from camp.store import SaveStore

class ProgressTests(unittest.TestCase):
    def test_robot_cannot_activate_without_preparation(self):
        with self.assertRaises(ValueError):
            apply_action(initial_save(), {"type": "activate", "target": "robot"})

    def test_action_survives_store_restart(self):
        with tempfile.TemporaryDirectory() as directory:
            path = Path(directory) / "save.sqlite3"
            store = SaveStore(path)
            store.mutate(lambda s: apply_action(s, {"type": "inspect", "target": "robot"}))
            self.assertIn("robot", SaveStore(path).load()["inspected"])
```

- [√] 分别运行对应 test_progress.py、test_store.py、test_http.py，确认新增关键行为先失败。
- [√] 实现服务和最小页面：可查看机器人、打开工具箱、取电池、安装、保存草稿、执行并激活；返回保存后的真实状态。
- [√] 会话、来源和体积校验在执行入口之前完成；SQLite 事务包住校验和状态更新。
- [√] 重启服务读取同一数据目录，确认安装状态、草稿和完成记录一致；输出默认问候时提示再修改一句，不直接跳过学习。
- [√] 本地提交：feat: 完成机器人修复与自动存档。

## 任务三：营地地图与物件交互

类型 AFK；依赖任务二；涉及 web/index.html、app.js、api.js、map.js、panel.js、editor.js、styles/ 与 assets/camp.svg。

前端使用 bootstrap 返回的 save 与 catalog；所有世界动作通过 POST /api/actions 提交。浏览器不自行标记完成，渲染只接受服务返回的状态。

- [√] 先搭建地图插画、语义热点、任务面板与机器人反馈；背景和按钮分离，适配窗口而不破坏点击位置。
- [√] 物件选择后在工具栏显示名称；点击插槽提交安装，错误位置显示原因且保留选中物件。
- [√] 编辑器以原生 textarea 起步，提供行号、运行、取消和分级提示；文本输出使用以下唯一渲染方式。

```javascript
export function showOutput(element, output) {
  element.textContent = output;
}
```

- [√] 草稿请求串行，输入期间保留光标；收到旧请求响应只更新版本信息，不回填旧文本。
- [√] 使用 node --check 检查每个新增模块；无需为 CSS、静态插画或简单文案编写镜像测试。
- [√] 浏览器验证点击及键盘完整机器人流程、1440×900 与 390×844、面板焦点回归、输出标记作为普通文字展示。
- [√] 本地提交：feat: 添加可探索的营地与动手修复交互。

## 任务四：路灯与广播分支

类型 AFK；依赖任务三；涉及 catalog.py、progress.py、map.js、panel.js、tests/test_gameplay.py。

沿用 apply_action 与 apply_run 接口。lamp 使用 cell_a 和 cell_b，目标输出为 5；radio 使用 antenna，目标为包含自定义营地名的欢迎消息。安装准备、有效执行与 activate 分别校验。

- [√] 先添加机器人未完成时不可进入分支、缺少安装或运行不可激活的测试。
- [√] 添加过期运行不得推进状态的测试，已完成记录不因试验错误代码撤销。

```python
from pathlib import Path
import sys
import unittest
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from camp.progress import initial_save, apply_action, apply_run

class BranchTests(unittest.TestCase):
    def test_radio_is_locked_before_robot(self):
        with self.assertRaises(ValueError):
            apply_action(initial_save(), {"type": "inspect", "target": "radio"})

    def test_old_generation_cannot_apply_result(self):
        save = initial_save()
        result = apply_run(save, "robot", "print(7)", "7", 0, "old-generation")
        self.assertEqual(result, save)
```

- [√] 实现两条任务内容、安装槽、逐行解释、结果预览和现场试用；地图反映灯光与欢迎词。
- [√] 运行 test_gameplay.py，分别以路灯优先、广播优先完成所有任务；代码运行使用真实 Docker，不用前端假输出代替。
- [√] 本地提交：feat: 完成照明与广播修复分支。

## 任务五：备份恢复、故障与交付

类型 AFK；依赖任务四；涉及 store.py、http_server.py、web/settings.js、README.md、.gitignore 及已有关键测试。

- [√] 先验证非法导入不改变当前存档、备份可恢复、执行中导入返回 409；限制 JSON 体积并逐字段验证。
- [√] 提供导出与导入界面，导入说明会覆盖当前进度；用户选择文件后展示确认信息，不将浏览器本地文件路径传给执行器。
- [√] 验证 Docker 未启动、镜像未准备、执行超时、取消和保存失败的可操作提示；保留草稿及已修复状态。
- [√] README 写明首次 python "camp-game/start.py" --prepare、日常 python "camp-game/start.py"、--no-browser、--data-dir、备份恢复与权限边界。
- [√] 阶段完成后运行 python -m unittest discover -s "camp-game/tests" -v、python "camp-game/check_runner.py" --docker、前端语法检查和浏览器关键状态。
- [√] 读取 qa-review 完成质量闭环；按 contract.json 写视觉与质量证据，修复实际阻断后回归对应范围。
- [√] 本地提交：feat: 完成存档恢复与营地游戏交付；再按实际范围更新文档与归档，保留最终状态快照。

## 决策记录

- 2026-12-06：用户已有 Docker 与 WSL2，因此采用临时容器执行，保留真实 Python 体验。
- 2026-12-06：用户选择地图探索并确认为零基础，设计逐步开放与最短语法引导。
- 2026-12-06：用户强调不能只输入代码，已认可探索、取用、安装、编程和现场试用的组合。
- 2026-12-06：原生前端与 Python 标准库足以覆盖本机单用户场景，首版减少依赖；如进入公网或多用户范围需另立方案。
- 2026-12-06：以关键行为测试和浏览器真实操作为验证重点，不为可逆的视觉细节添加实现镜像测试。
