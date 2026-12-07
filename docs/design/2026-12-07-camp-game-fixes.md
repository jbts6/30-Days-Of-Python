# 重启营地：评审后的修改方案

> 2026-12-07 最新桌面调整：代码与真实输出在两列下部同高对齐；提示、条件与公开检查在上方各自滚动。保留4:3:3，验收1920×960、1920×1080、2560×1440。用户已完成第三章；第五至第十章已按GDD逐章实现和验证，累计十张地图、38项主线任务。

日期：2026-12-07　基线：`feat/restart-camp` @ `84b32a6`

执行说明：下文分项保留评审时的代码位置和设计草案；最新实现以本页进度、`docs/superpowers/plans/chapter-maps-waterway/`、`docs/superpowers/plans/supply-station/`、代码与验证证据为准。M7实际旧存档版本为2，当前迁移到3；不照搬草案中的版本号。

来源：本次评审的实测结果，以及 [2026-12-07 规划与设计评审](2026-12-07-camp-game-review.md) 中经本次复核成立的条目（M4 的温室部分、M8、M9、M14）。文中路径均相对仓库根目录，行号均已在基线上核对。

交付范围：仅面向桌面浏览器，保证 1920×1080（1080P）分辨率下正常使用，同时检查常用的 2560×1440（2K）环境。浏览器按 100% 缩放验收，并为浏览器工具栏预留高度。

## 阅读方式

每项按四部分写：

- **为什么修**：问题与证据（代码位置或实测结果）。
- **改成什么样**：修改后玩家或系统应有的行为。
- **怎么改**：按文件列出的具体做法。
- **怎么验证**：验收方式与建议的提交信息。

优先级定义：

| 级别 | 含义 |
| --- | --- |
| P0 | 不修会坏档，或误导每一位玩家；下一次改内容之前必须完成 |
| P1 | 第三章开工前必须完成 |
| P2 | 影响体验或流程，不阻塞开发 |
| P3 | 收尾，或对外发布前完成 |

## 总览

| 编号 | 级别 | 修改 | 依赖 |
| --- | --- | --- | --- |
| M1 | P0 | 存档与课程内容解耦，存档问题不再导致服务无法启动 | — |
| M2 | P0 | 报错只显示玩家代码，行号与编辑器一致，指出具体行 | — |
| M3 | P1 | 判题接受等价写法，未达标时说明原因 | M1 |
| M4 | P1 | 落实“修改 → 补全 → 书写”教学阶梯，预测从边界开始 | M1、M3 |
| M5 | P1 | 多组检查在同一个容器里完成 | M2 |
| M6 | P1 | 确定第六、八、九、十章的执行环境 | M5 |
| M7 | P1 | 抽出章节接口，共享模块不再写章节特判 | M1、M5 |
| M8 | P2 | 温室实验可回访，只显示相关读数，运行处显示现场结果 | — |
| M9 | P2 | 维修手记在游戏内显示中文原教程 | — |
| M10 | P2 | 路线图补齐 while、elif、and/or/not | — |
| M11 | P2 | 同步 master 上过期的方案状态 | 需用户选择 |
| M12 | P3 | 测试在等待后断言线程结束，并保留完整日志 | — |
| M13 | P3 | 角色设定改为自有描述 | — |
| M14 | P3 | 启动前环境检查与首次体验观察 | M6 |

## 执行顺序

```text
阶段一（试玩前）   M1 → M2 → M3 → M4 → M8 → M9        （M11、M13 随时可做）
试玩记录           持续收集零基础玩家反馈；2026-12-07 用户已批准继续后续章节
阶段二（第三章前） M5 → M7 → M6 → M10 → M12
阶段三（发布前）   M14
```

M1 必须最先完成：M3、M4 以及试玩后的提示调整都会修改课程内容；在 M1 之前，每一次这样的修改都可能让已有存档无法读取。

### 执行进度（2026-12-07）

- [√] M1：存档内容兼容与只读恢复；提交 `22aa7be`。
- [√] M2：玩家代码报错与行号；提交 `eaa8c2d`，阶段复核补正行号栏标记裁切。
- [√] M3：等价写法与具体未达标原因；提交 `fc51cd7`。
- [√] M4：修改、补全的教学阶梯；提交 `1260197`。
- [√] M8：温室回访、相关读数和就近反馈；提交 `1f0be12`，按桌面范围验收。
- [√] M9：游戏内阅读本地中文教材；提交 `7d5469a`。
- [√] M11：用户选择 A；master 的本地旧方案已同步完成状态并归档，功能分支保留。
- [√] M13：自有角色描述；提交 `1ee5f71`。
- [ ] 学习效果记录：当前用户先理解并独立写出代码，之后发现常驻提示过详；提示与布局已修复并获认可。三位零基础玩家记录及 32°C/33°C 迁移表现尚不完整，继续如实记录。用户已明确批准继续后续章节，该目标不再作为本批开发前置。
- [√] 阶段二 M5、M7、M6、M10、M12：按用户最新授权完成。M5单容器多组执行、M7章节注册与v1/v2→v3迁移已落地；M6后续环境、M10概念覆盖已同步GDD；M12等待断言与日志已补齐，遵循减少测试要求，不做二十轮全量重复。
- [√] 温室独立地图、第三章水渠四项主线与章节回访：已制作并通过真实Docker、浏览器和阶段验收；见 `docs/superpowers/plans/chapter-maps-waterway/plan.md`。
- [√] 第四章补给站：用户认可4:3:3后授权继续，完成独立地图及便条、货架、打包台、交接柜四项字符串/字典任务；三个桌面视口与真Docker验证通过，试玩服务已更新，保留九项既有完成记录和全部旧草稿。见 `docs/superpowers/plans/supply-station/plan.md`。
- [ ] 阶段三 M14：发布前推进。

阶段一验证：64 项 Python 测试、8 项前端测试、14 个模块语法检查通过；真实 Docker、桌面浏览器和后续试玩反馈见 `camp-game/VERIFICATION.md`。真人学习效果仍待完整试玩记录验证，不以自动化通过代替试玩。

### 首轮试玩后的调整（已确认并完成）

- M4 提示入口：语法说明不再常驻展示，优先并入已有“给我一点提示”，依次提供观察方向、语法说明、平行示例；不得在常驻说明或分级提示中直接展示本关需要补全的答案。保留初学者查阅语法的途径。
- M8 桌面布局：任务展开后，以场景约 60%、操作约 40% 分配宽度，替换温室手记固定 450px 的限制；目标、相关读数、编辑器、运行与反馈保持连续，详细帮助按需展开。保留现有字号和营地视觉风格。该比例按用户实际试玩后的最新反馈调整，原先操作区占 60% 显得过宽。
- 范围：仍只验证 1080P、2K 桌面；不调整判题规则、通关条件和玩家草稿，不提前开展阶段二。
- 验收：检查补全关卡默认状态不露答案、提示逐级展开和键盘操作；检查两个桌面尺寸下的实际代码区宽度、长文换行、运行反馈可见性和滚动。此次纯界面及文案修改无需重复完整容器或全量单元测试。
- 实施顺序：
  1. 修改 `camp-game/web/panel.js`、`index.html` 和 `styles/editor.css`，把语法说明放入第二级提示，沿用现有三次提示及存档计数；修订两份课程目录中的语法片段与平行示例，避免提供本关待补的答案。
  2. 修改 `styles/layout.css`、`greenhouse.css` 及必要的面板间距，任务展开时采用 3:2 两栏，保留关闭手记后的完整地图；维持原有字号、图形风格和编辑器行为。
  3. 使用独立存档在 1920×960、1920×1080、2560×1440 检查提示递进、键盘操作、场景辨识、编辑宽度与结果滚动；记录前后尺寸和截图，分别提交提示与布局改动。
  4. 更新本页与 `camp-game/VERIFICATION.md`，备份真实玩家存档后更新本地试玩服务，核对草稿、读数、提示计数与完成进度不变。
- 验收结果：四个补全关卡的提示递进、键盘展开与刷新持久化通过；按最新反馈复核后，三个桌面视口均为场景 60% / 操作 40%，代码输入区在 1080P 约 650px、2K 约 762px，未发生页面或手记横向溢出。传感器设置与只读变量在桌面并排，准备完成后的空占位已移除；运行按钮与紧邻状态反馈在 1920×960 可见，水位预测和读数控件仍正常排列，长代码和长输出分别在自身区域滚动。
- 交付状态：已复核温室、水位预测、第一章手记和初次观察安装的截图与交互；玩家服务更新前已备份 SQLite，更新后完整存档逐字段一致。该次界面调整已交付。随后用户批准继续：保留章节、每章独立地图，先完善温室再做水渠，第一场战斗放后续巡林章节。

### 水渠巡检牌试玩反馈（2026-12-07）

- 玩家反馈：“我试了好多次那个巡检盘的代码，我才明白你是在教会我使用两个变量。”具体尝试次数与代码未记录，不据此认定已掌握列表索引迁移。
- 问题：初始代码使用固定索引 `0`，原说明没有充分突出地点清单与位置编号的不同角色，以及用后者从前者取值的联系。本关学习目标应明确为“用变量提供的索引读取列表项”。
- 本次调整：任务目标先解释两个变量的职责；输入区逐个标注清单与位置编号，说明系统已提供、无需重新赋值；提示依次帮助识别角色、理解索引语法、参考另一份颜色清单，默认不展示本关完整解答。
- 范围：只改巡检牌教学说明、输入标签和分级提示，保留初始代码、判题与玩家草稿；不扩展新任务。
- 验收结果：Python/JavaScript 语法检查通过；独立存档的三级提示、桌面显示、跨章回访和草稿保留检查通过（1920×960、1920×1080、2560×1440），没有横向溢出或浏览器错误。最新玩家存档已备份，更新原试玩服务后完整数据一致，保留玩家刚完成的第七项进度。

### 桌面三列布局（2026-12-07，取代此前60/40比例）

- 玩家反馈：分水闸的提示应先于代码，代码和输出应并排，避免反复上下滚动。用户最新指定整体按场景、提示代码、输出划分为4:3:3，先做可试玩版本。
- 结构：场景占40%；中间30%上部放任务说明、提示和试验条件，下部固定代码、运行与停止按钮；右侧30%独立显示输出、错误说明、公开检查与现场试用。关闭任务后仍显示完整地图，准备阶段尚无输出时不显示空结果列。
- 交互：保留现有三层按需提示；上部帮助与条件独立滚动，长内容不挤走代码和运行按钮；右侧长输出与检查独立滚动，不带动编辑器。沿用原有色彩、字号、键盘输入与存档逻辑。
- 验收结果：1920×960、1920×1080、2560×1440实测三列比例均约4:3:3；默认/三级提示、运行成功与错误、长代码/输出滚动、停止运行、观察准备、温室条件、营地回访与教材键盘入口通过，编辑器和运行按钮始终保留，无横向溢出或浏览器错误。只运行本次定向检查，未重复全量。
- 交付：原试玩地址已提供新HTML/脚本/样式，无需重启；最新玩家存档已备份，完整数据比对一致。GDD与桌面设计约束已同步，较早章节方案中的60/40仅代表当时已交付版本。

---

## M1　存档与课程内容解耦（P0）

### 为什么修

`SaveStore.load()`（`camp-game/camp/store.py:47`）和 `mutate()`（`store.py:54`）每次都用 `validate_save` 完整校验存档。其中有四类检查依赖“当前课程内容”，而不只是存档本身：

| 检查 | 位置 | 内容一改就会失败的情形 |
| --- | --- | --- |
| 提示次数不超过当前提示条数 | `camp-game/camp/save_schema.py:85-86` | 精简某关的提示 |
| 已完成设施必须装有当前要求的全部物件 | `save_schema.py:70-71`（调用 `prepared`） | 给已有设施新增一件物件 |
| 待激活证据按当前判题规则重新判定 | `save_schema.py:102,104`；温室还逐项比对公开条件，`camp-game/camp/greenhouse.py:110` | 收紧判题，或调整温室测试值 |
| 草稿的关卡集合必须等于当前关卡集合 | `save_schema.py:75` | 新增关卡（因此每加一章都要升存档版本） |

实测：先在存档里展开机器人的 3 条提示，再把课程中的提示精简为 2 条，`SaveStore(path)` 抛出“存档内容不完整或状态不一致”。`camp-game/start.py:73-78` 随后以“营地未能启动”退出，玩家完全进不了游戏。

游戏的核心承诺是“退出再回来，变化仍在”，而后续每一项工作（M3、M4、试玩后的文案调整、每一章新内容）都要修改课程内容。

### 改成什么样

- 存档中的数据分两类：
  - **玩家事实**：发现、取用、安装、完成记录、草稿、提示次数。永久保留，不因内容调整而失效。
  - **派生数据**：`ready` 待激活证据。重新运行一次就能得到，与当前内容不一致时可以丢弃。
- 加载时，结构严格校验；派生数据宽容对齐：失效的证据丢弃，提示次数截到当前上限，新增关卡自动补齐草稿，未编辑过的旧种子换成新种子。
- 物件或关卡的重命名、删除，通过显式的内容迁移处理。
- 无论存档出什么问题，服务都能启动；无法自动修复时进入恢复模式，原文件不被覆盖。

### 怎么改

1. **新建 `camp-game/camp/content.py`**
   - `CONTENT_VERSION = 1`。
   - `CONTENT_MIGRATIONS = {}`：版本号 → 迁移函数，用于 ID 重命名或删除。
   - `RETIRED_SEEDS = {}`：关卡 → 历史种子列表，供下文第 2 步替换未编辑的草稿。

2. **拆分 `camp-game/camp/save_schema.py`**，用四个函数替代现在的单个 `validate_save`：
   - `check_structure(save)`：严格检查字段集合、类型、长度、ID 格式，失败即抛错。
   - `upgrade(save)`：用迁移表 `SCHEMA_MIGRATIONS = {1: _v1_to_v2, 2: _v2_to_v3}` 逐级升级，取代 `validate_save` 里的 `if version == 1` 分支（`save_schema.py:31-39`）。v3 只新增 `content_version` 字段，默认为 1；之后按 `CONTENT_MIGRATIONS` 升到 `CONTENT_VERSION`。
   - `reconcile(save) -> (save, notes)`：与当前内容宽容对齐，依次执行：
     1. 缺失的关卡补 `drafts[id] = {"code": seed, "revision": 0}` 与 `hints[id] = 0`。今后新增章节不再需要升存档版本。
     2. 若 `drafts[id]["revision"] == 0` 且代码属于 `RETIRED_SEEDS[id]`，就替换为当前种子。版本号为 0 说明玩家从未编辑过；只替换已登记的旧种子，避免误伤导入文件里的自定义代码。
     3. `hints[id] = min(hints[id], len(LESSONS[id]["hints"]))`。
     4. 逐条检查 `ready`：证据不再成立的直接移除。
     5. 每项改动写入 notes，例如“路灯的待试用状态已重置，重新运行即可”。
   - `check_relations(save)`：保留开放顺序（`opened_targets`）、库存与安装互斥、物件归属等检查；删除“已完成设施必须装有当前全部物件”这一条，改为“已完成设施的前置设施都已完成”。

3. **修改 `camp-game/camp/store.py`**
   - `load()`：`check_structure → upgrade → reconcile → check_relations`，只读，不写回。
   - `mutate()`：用同一流程取得当前存档，再执行 transform；`_encode` 只做 `check_structure + check_relations`，因为新写入的数据一定属于当前内容版本。
   - `__init__`：如果 `upgrade` 或 `reconcile` 改变了存档，先 `backup()` 到 `backup-content-<时间>.sqlite3`，再在同一事务里写回，并把 notes 写进日志。

4. **修改 `camp-game/camp/service.py` 的 `import_save`**：走同一流程，旧版本的导出文件也能导入。

5. **恢复模式**（建议作为 M1 的第二个提交）
   - `start.py:73`：`SaveStore` 初始化失败时不退出，改为以恢复模式启动服务。
   - `/api/bootstrap` 返回 `{"recovery": {"message": ..., "backups": [...]}}`，此时只开放导入，以及原样导出库里的 JSON 字符串。
   - 前端显示“存档需要恢复”页面，提供导入入口和备份列表。原数据库文件始终不被改写。

### 怎么验证

新增 `camp-game/tests/test_content_drift.py`，用 `unittest.mock.patch.dict` 临时修改课程内容：

- 提示减少：提示次数为 3 的存档，在提示改为 2 条后可以加载，读到的值为 2。
- 物件增加：路灯已完成后给路灯新增一件物件，存档可以加载，路灯仍是已完成。
- 判题收紧、测试值变化：待激活的 `lamp`、`water` 证据被移除，完成记录与草稿不变。
- 新增关卡：注入一个临时关卡，旧存档自动补齐草稿与提示次数。
- 旧种子替换：版本号为 0 的旧种子被换新；版本号为 0 但代码不在 `RETIRED_SEEDS` 中的草稿保持原样。
- v1、v2 导出文件都能导入。
- 数据库里存的不是合法 JSON 时，服务以恢复模式启动，原数据库文件逐字节不变。

建议提交：

- `fix: 存档加载与课程内容迭代解耦`
- `feat: 存档无法读取时进入恢复模式`

---

## M2　报错只显示玩家代码，行号与编辑器一致（P0）

### 为什么修

- **报错开头是内部代码。** 启动语句是一行 `-c` 代码（`camp-game/camp/runner.py:18-24`），学习代码在它内部通过 `exec` 执行。因此任何运行时错误的回溯，第一帧都是 `File "<string>", line 1`，接着是整行启动语句和一串 `~~~^^^`。
- **温室的行号整体偏移 2 行。** 温室把两行传感器赋值拼在学习代码前面（`camp-game/camp/greenhouse_run.py:20`），而编辑器行号从 1 开始（`camp-game/web/editor.js:80`）。

实测：在温室代码第 1 行写成 `print(water_levl < 50)`，真实输出如下。

```text
Traceback (most recent call last):
  File "<string>", line 1, in <module>
    import sys; sys.stdout.buffer.write(b'\x1eRESTART_CAMP_READY\x1f\n'); sys.stdout.flush(); exec(compile(sys.stdin.read(), '<学习代码>', 'exec'), {'__name__': '__main__'})
                                                                                              ~~~~^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
  File "<学习代码>", line 3, in <module>
NameError: name 'water_levl' is not defined. Did you mean: 'water_level'?
```

第 1 行漏写冒号时，同样报 `line 3`。而前端提示让玩家“检查报错指向的那一行”（`editor.js:195`），等于把零基础玩家引到错误的行。

设计规格承诺“保留原始 Python 信息，显示对应行和可操作的中文解释”，DESIGN.md 给出的示例是“第 2 行少了右括号，在末尾补上 )。”，目前都没有做到。

### 改成什么样

- 回溯只包含 `<学习代码>` 的帧，行号与编辑器一致。
- 运行面板说出具体行，例如“第 1 行：Python 没找到 water_levl，是不是想写 water_level？”，同时在行号栏高亮该行。
- 原始英文报错仍完整保留在输出区。

### 怎么改

1. **新建 `camp-game/camp/launcher.py`**
   - 这个文件只作为文本读取，宿主从不执行它。
   - `runner.py` 把它 base64 编码后，用单行引导 `-c "import base64;exec(base64.b64decode('...'))"` 传入容器。这样不受 Windows 命令行多行参数和引号的影响，学习代码也仍然不进入命令参数。
   - 标准输入改为 JSON 信封：`{"code": "...", "globals": {...}}`。草图：

   ```python
   import json, sys, traceback

   sys.stdout.buffer.write(b"\x1eRESTART_CAMP_READY\x1f\n")
   sys.stdout.flush()
   envelope = json.loads(sys.stdin.buffer.read())

   try:
       program = compile(envelope["code"], "<学习代码>", "exec")
   except SyntaxError as error:
       sys.stderr.write("".join(traceback.format_exception_only(error)))
       sys.exit(1)

   def learner_frames(tb):
       while tb is not None and tb.tb_frame.f_code.co_filename != "<学习代码>":
           tb = tb.tb_next
       return tb

   try:
       exec(program, {"__name__": "__main__", **envelope["globals"]})
   except SystemExit:
       raise
   except BaseException as error:
       traceback.print_exception(type(error), error, learner_frames(error.__traceback__))
       sys.exit(1)
   ```

   - 传感器通过 globals 注入，学习代码从第 1 行开始编号。
   - `NameError` 的 “Did you mean” 会参考 globals，仍能提示 `water_level`。

2. **修改 `camp-game/camp/runner.py`**
   - `LAUNCHER` 改为读取并编码 `launcher.py`。
   - 签名改为 `run(code, cancel_event=None, globals=None)`。
   - `send_source`（`camp-game/camp/execution_io.py:53`）写入 `json.dumps({"code": code, "globals": globals or {}}, ensure_ascii=False)`。
   - `validate_source` 仍按源码本身计算字节数。
   - 宿主校验 `globals`：键必须是合法标识符，值只能是 `int`、`str` 或 `bool`。

3. **修改 `camp-game/camp/greenhouse_run.py:20`**：不再拼接源码，改为 `runner.run(code, cancel, globals={"water_level": water, "temperature": temperature})`。

4. **修改 `camp-game/web/editor.js` 的 `explain()`**（`editor.js:191-200`）
   - 用 `/File "<学习代码>", line (\d+)/g` 取最后一个匹配作为行号，文案统一为“第 N 行：……”。
   - `NameError` 用 `/name '(\w+)' is not defined(?:\. Did you mean: '(\w+)'\?)?/` 提取名字和建议，输出“第 N 行：Python 没找到 X，是不是想写 Y？”。
   - 删去“报错指向的那一行”这类模糊说法。
   - `lineNumbers()` 把行号栏从纯文本改为逐行 `span`（仍然用 `textContent` 填充），给出错的行加 `error-line` 类，并在 `styles/editor.css` 中定义样式。高亮不能只靠颜色，可以加左侧标记。

5. **更新测试夹具**：`SensorRunner`（`camp-game/tests/test_greenhouse.py:125`）改为读取 `globals` 参数，不再解析源码前两行。

### 怎么验证

- `camp-game/check_runner.py --docker` 新增三项真实容器检查：
  - 运行时错误的输出中不含 `File "<string>"`；
  - 带传感器 globals 时，第 1 行的 `NameError` 报 `line 1`；
  - 第 1 行漏冒号的 `SyntaxError` 报 `line 1`。
- `camp-game/tests/test_runner.py`：信封编码，以及非法 globals 被拒绝。
- 浏览器：在路灯和温室各制造一次第 2 行错误，面板显示“第 2 行”，行号栏第 2 行高亮。

建议提交：`fix: 学习代码报错只显示玩家代码并对齐行号`

---

## M3　判题接受等价写法，未达标时说明原因（P1）

### 为什么修

以下结果都直接调用现有判题函数实测得到：

| 写法 | 结果 | 位置 |
| --- | --- | --- |
| `left = 2`、`right = 3`、`print(left + right)`，输出 5 | 不通过：变量名必须是 `battery_a`、`battery_b` | `camp-game/camp/progress.py:135` |
| `battery_b = 1 + 2` | 不通过：只认整数字面量赋值 | `progress.py:126-131` |
| `camp_name = "微光"` 加上 `print("欢迎大家来到" + camp_name + "营地！")` | 不通过：欢迎词必须逐字等于模板 | `progress.py:159` |
| `camp_name = "微光营地"`（设计规格自己的示例） | 通过，但广播读出“欢迎来到微光营地营地！” | `camp-game/camp/catalog.py:47` |
| 温室中 `dry = water_level < 50`，再 `print(dry)` | 不通过，提示“只需要 print、比较和 if / else”。第一章刚教的变量，第二章被禁用 | `greenhouse.py:80-83` |
| 第一章任何未达标的情况 | 只回复“代码运行成功了。再按任务提示改一改” | `camp-game/camp/service.py:164` |

设计规格里的三条承诺都没有落实：

- “按运行结果与目标判定，接受等价写法，不按示例逐字匹配”；
- 路灯“未达标时提示目标与当前值的差别”；
- 机器人“输出默认问候时提示再修改一句”。

最伤玩家的情形是：路灯输出 5，目标也是 5，界面却说没达标，也不说为什么。

### 改成什么样

- 判题只检查本关要学的东西，命名和措辞由玩家自由决定。
- 每次未达标都由服务端返回一句具体原因，前端不自行推断。

### 怎么改

1. **`camp-game/camp/progress.py`**：把 `goal_met(lesson, code, stdout) -> bool`（`progress.py:114`）换成 `judge(lesson, code, stdout) -> (passed, reason)`。`apply_run` 和 `save_schema` 只使用 `passed`。

2. **机器人**：通过条件不变。输出仍等于“你好，小灯”时，原因写“这是原来的问候。把引号里的文字换成你想对小灯说的话，再运行一次。”

3. **路灯**
   - 通过条件：
     - 输出为 5；
     - 源码中有两个不同的名字，分别被赋值为 2 和 3（值可以是整数字面量，也可以是整数字面量之间的加减式，用一个小的常量求值函数计算，不调用 `eval`）；
     - 有一次 `+` 运算，两侧正好是这两个变量名。
   - 未通过时，按以下顺序取第一条原因：

     | 情形 | 原因文案 |
     | --- | --- |
     | 没有输出 | 设备没有收到读数。用 print 把总电量显示出来。 |
     | 输出是数字但不等于 5 | 检测到 {n} 格，目标是 5 格，还差 {5−n} 格。（超过时改为“多了 {n−5} 格”） |
     | 输出 5，但没有用变量相加（如 `print(5)`、`print(2 + 3)`） | 电量算对了！这次请用两个变量分别记下两块电池，再把变量相加。 |
     | 变量的值与标签不符 | 变量的值要和电池标签一致：一块 2 格，一块 3 格。 |

4. **广播**
   - 内容调整：种子改为 `camp_name = "未命名营地"` 与 `print("欢迎来到" + camp_name + "！")`，提示里的示例名改为“松果营地”。这样规格示例“微光营地”也能读通顺。
   - 通过条件：
     - 最后一次赋给 `camp_name` 的字符串不是“未命名营地”，长度 1–24，不含控制字符；
     - 源码中有 `+` 运算，其中一侧是 `camp_name`；
     - 输出包含这个名字，总长度 2–80。欢迎词的其他措辞不限。
   - 未通过的原因：
     - 名字没改：“先把‘未命名营地’改成你取的名字。”
     - 输出里没有名字：“广播里没有听到营地的名字。用 + 把 camp_name 接进欢迎词。”
     - 用了 f-string：“f 字符串也能做到。这一关先练习用 + 把文字接起来。”

5. **温室的语法检查 `rule_error`**（`greenhouse.py:80-83`）
   - 白名单加入第一章已经学过的 `ast.Assign`、`ast.Store`、`ast.BinOp`、`ast.operator`。给传感器名赋值仍然禁止（`greenhouse.py:78`）。
   - 遇到尚未学过的语法时，说出它的名字和对应章节，例如：“这段实验暂时用不到 for 循环（第三章会学到），只用 print、比较和 if / else 就够了。”

6. **`service.py:164`**：未达标时，消息改用 `judge` 返回的原因。

7. **对已有存档的影响**：判题只放宽不收紧，已有待激活证据仍然成立。广播种子的变化只影响新存档和“恢复示例”按钮；旧种子登记进 `RETIRED_SEEDS`，由 M1 替换玩家未编辑的草稿。

### 怎么验证

- `camp-game/tests/test_gameplay.py`：
  - 用表驱动测试覆盖上表每一行，以及 `print(5)`、`print(2 + 3)` 仍然不通过；
  - 逐条断言原因文案。
- `camp-game/tests/test_greenhouse.py`：使用变量的写法通过；使用 `for` 的写法返回的原因中包含“第三章”。

建议提交：`fix: 判题接受等价写法并给出未达标原因`

---

## M4　落实“修改 → 补全 → 书写”教学阶梯（P1）

### 为什么修

- 设计规格写明“先修改示例，再补全，最后独立书写”，以及“查看答案后有一个可亲手修改的小变化”。
- 现有 6 关都只是“改一个字面量”，或者“直接运行完整答案”：
  - 机器人：改问候语；
  - 路灯：把 1 改成 3；
  - 广播：改营地名；
  - 温室三关的种子本身就是正确答案（`camp-game/camp/greenhouse_catalog.py:10,25,40`），运行后按下开关即可通关。这一点 12-07 评审已经指出，本次复核成立。
- 末级提示给出的是本关原样答案（例如“把第二行改成 battery_b = 3”），看过之后没有任何需要玩家自己完成的部分。
- 水位预测的默认水位是 30（`greenhouse.py:13-15`），结果一眼可判；而且只有两个选项、可以无限重试，难以证明玩家理解了布尔值。真正值得预测的是边界值 50。

### 改成什么样

- 每关标注脚手架级别：`modify`（修改）、`complete`（补全）、`write`（书写）。
- 每章至少有一关是“补全”；从第三章起出现“书写”。
- 末级提示给出“平行示例”：结构相同、数据不同，玩家仍需改成自己的情况。
- 水位预测从边界值开始。

### 怎么改

**1. 关卡内容**（`camp-game/camp/catalog.py`、`greenhouse_catalog.py`）

每关新增 `"scaffold"` 字段；`goal`、`syntax`、`hints` 随新种子重写。

| 关卡 | 级别 | 新种子 | 玩家要做的 |
| --- | --- | --- | --- |
| robot | modify | 不变 | 修改问候语 |
| lamp | complete | `battery_a = 2`<br>`battery_b = 3`<br>`power = battery_a`<br>`print(power)` | 运行后看到“检测到 2 格，还差 3 格”，再补上 `+ battery_b` |
| radio | complete | `camp_name = "未命名营地"`<br>`print("欢迎来到")` | 修改营地名，再用 `+ camp_name` 把名字接进欢迎词 |
| water | modify + 预测 | 不变，但初始水位改为 50 | 先预测边界值的结果，再运行 |
| irrigation | complete（修正错误） | `if water_level <= 50:`<br>`    print("浇水")` | 看到反例“水位 50 时应该不浇水”，修改比较符 |
| shade | complete | `if temperature > 30:`<br>`    print("展开")`<br>`# 不高于 30 时，帘子应该收起` | 补写 else 分支 |

路灯和广播是可以自由选择先后的两条分支，所以两关都写成可以独立完成的“补全”，各自的语法说明里都解释了 `+`，不依赖另一关先完成。

**2. 平行示例**

末级提示改为平行示例，例如：

- 路灯：“另一盏灯是这样写的：`left = 1`、`right = 4`、`power = left + right`。照这个样子，把你的两块电池加起来。”
- 遮阳帘：“保温灯的规则是：`if temperature < 15:` 时开灯，`else:` 时关灯。你的帘子正好相反。”

**3. 水位预测**

- `initial_conditions()`（`greenhouse.py:13-15`）的 `water_level` 从 30 改为 50。
- 预测区文案（`camp-game/web/greenhouse.js:25`）改为“水位正好是 50 时，water_level < 50 会得到什么？”
- 揭晓结果后，无论猜对与否都显示一句解释：“50 不小于 50，所以结果是 False。”
- 已有存档的温室读数保持不变。

**4. 旧种子登记**：旧种子登记进 M1 的 `RETIRED_SEEDS`，没开始做这些关卡的老玩家会自动拿到新种子。

**5. 写入设计规则**：在 `docs/design/GDD.md`“固定体验”一节加入：“每章至少一关‘补全’；从第三章起，出现过两次以上的语法以‘书写’级别出现；末级提示使用平行示例。”

### 怎么验证

- `test_gameplay.py`：
  - 除水位计外，每关种子原样运行都不能通过，并返回非空原因（水位计的学习点在预测）；
  - 按预期补全后能通过。
- 真实 Docker：逐一运行六关的种子和补全后的代码。
- 浏览器：路灯首次运行显示“还差 3 格”；浇水装置首次运行显示水位 50 的反例。
- 最终由试玩关口验证效果。

建议提交：`feat: 第一、二章按修改、补全逐级引导`

---

## M5　多组检查在同一个容器里完成（P1，第三章前）

### 为什么修

- 温室每检查一组条件，就调用一次 `runner.run`（`greenhouse_run.py:17-20`），也就是一次容器的创建、启动和删除。
- 实测本机单次执行约 0.57 秒（连续 5 次在 0.56–0.58 秒之间）。温室一次运行 4 组，约 2.3 秒，前端还要再加上 250 毫秒的轮询间隔（`editor.js:140`）。
- 第三章（列表、循环）、第四章（字典）需要更多组检查才能排除“写死答案”，耗时会线性增长；在更慢的机器上，或 Docker 冷启动时，还会成倍放大。
- `camp-game/VERIFICATION.md` 里没有任何延迟数据，这个问题目前没人看护。

### 改成什么样

- 一次运行只启动一个容器。容器内每组条件各 fork 一个子进程执行，组与组之间的全局变量互不影响。
- 耗时目标（本机）：4 组检查 ≤ 1.0 秒，8 组 ≤ 1.2 秒。
- 隔离边界仍是容器。时限和输出限额照常生效，并能定位到具体是哪一组超时。

### 怎么改

1. **扩展 `launcher.py`（M2 新建）**
   - 信封升级为 `{"code": "...", "cases": [{"globals": {...}}, ...]}`。第一章固定为一个空 globals 的用例。
   - 父进程先 `compile` 一次。语法错误直接输出并结束，不进入各组。
   - 对每一组：
     - 创建管道并 `fork`。子进程把标准输出和错误都 `dup2` 到管道，执行代码，按 M2 的方式打印精简回溯，最后 `os._exit(退出码)`。
     - 父进程用 `select` 读取管道。单组输出上限为 `floor(12 KiB / 组数)`，给 JSON 包装留出余量，保证总量不超过宿主的 16 KiB 上限。
     - 单组时限：单组运行时 5 秒，多组运行时每组 2 秒。超时则 `os.kill(pid, SIGKILL)`。
   - 全部结束后，父进程在就绪标记之后输出一份 JSON：`{"cases": [{"status", "exit_code", "output", "truncated"}]}`。

2. **修改 `camp-game/camp/runner.py`**
   - `RunResult` 增加 `cases: tuple = ()`。
   - 签名改为 `run(code, cancel_event=None, cases=None)`。
   - 宿主侧总时限 = 启动 10 秒 + `min(单组时限 × 组数 + 1, 15)` 秒，作为兜底。
   - `OutputCapture` 上限保持 16 KiB；JSON 解析失败时归为 `unavailable`。

3. **修改 `greenhouse_run.py`**：只调用一次 `runner.run(code, cancel, cases=[...])`，再把 `result.cases` 映射为现有的 `checks` 结构。

4. **修改 `camp-game/camp/limits.py`**：新增 `CASE_SECONDS_MULTI = 2` 和 `MAX_CASES = 8`。

5. **更新测试夹具**：`SensorRunner`、`ControlledRunner`（`camp-game/tests/test_service.py:17`）按新签名返回 `cases`。

6. **说明**：学习代码理论上可以通过 `/proc` 伪造父进程的输出，从而骗过判题。这只影响玩家自己的单机进度，不触及容器隔离，不必为此加防护。

### 怎么验证

- `check_runner.py --docker` 新增以下检查：
  - 4 组用例在一次运行中完成；
  - 第 2 组死循环时，只有第 2 组超时，其他组正常返回；
  - 第 1 组设置的全局变量在第 2 组中不可见；
  - 输出总量仍受 16 KiB 限制；
  - 结束后没有残留容器；
  - 打印 5 次运行耗时的中位数，超过 1.0 秒时给出警告。
- 在 `VERIFICATION.md` 记录耗时中位数，作为以后章节的回归基线。

建议提交：`perf: 一次运行在同一容器内完成全部检查`

---

## M6　确定第六、八、九、十章的执行环境（P1，只改文档；第三章不依赖）

### 为什么修

现在的执行器：

- `--network=none`、`--read-only`；
- `/work` 与 `/tmp` 是不可执行的 16 MiB tmpfs；
- 单次 5 秒，不开放端口；
- 使用官方 `python:3.14-slim` 镜像（`runner.py:59-73`、`limits.py`）。

GDD 对后续章节只写了“具体权限随对应章节另行设计”，但下面这些内容和执行方式本身冲突，不是放宽某个权限就能解决的：

- **第八章 pip / 虚拟环境**：容器没有网络、文件系统只读、临时目录不可执行，装包和建虚拟环境都做不到；就算做到，也只存在于用完即删的容器里，对玩家自己的电脑没有意义。
- **第八章网络请求**：需要一个能访问到的服务。
- **第九章 Pandas**：slim 镜像里没有 pandas，而且 `import pandas` 本身就要占用可观的时间和内存。
- **第十章 Web**：玩家写的服务需要长时间运行并被访问，而现在的模型是一次性运行 5 秒、不开放端口。

如果到做这些章节时才发现，要么只能破坏隔离，要么要推翻章节设计。M5 的启动协议也需要提前为此预留。

### 改成什么样

建议方案如下，写入 GDD“制作顺序与边界”一节。

| 章 | 内容 | 方案 |
| --- | --- | --- |
| 六 | 文件、JSON、日期、异常 | 课程文件打包进自建镜像的 `/course`（只读）；写入只发生在 `/work`；不挂载宿主目录 |
| 八 | 网络请求、接口解析 | 仍然 `--network=none`。启动器安装“营地网络”替身：给 `urllib.request` 装一个处理器，给预装的 `requests` 装一个适配器，把 `*.camp` 域名映射到镜像内的固定响应。替身可以按脚本制造超时或断线，正好服务“断线重试”玩法 |
| 八 | pip、虚拟环境 | 不在游戏里真实执行。游戏内只教阅读 `requirements.txt` 和导入预装库；创建虚拟环境、pip install 作为手记里的“游戏外练习”，链接中文教程第 20、23 天 |
| 九 | 统计、表格、Pandas | 自建镜像预装固定版本的 pandas。立项前实测 `import pandas` 在 256 MiB、5 秒下的耗时与内存；不够时由章节声明专属限额（catalog 增加 `limits` 字段，上限仍由服务端决定） |
| 十 | Web、接口构建 | 玩家编写 WSGI 应用（或使用预装的 Flask），启动器在同一次运行里用测试客户端发出模拟请求并返回响应，不开放端口。响应默认按文本显示；如果要渲染网页预览，需要单独做安全设计（不允许脚本的 sandbox iframe，以及相应的 CSP 调整） |

**自建镜像**：

- 新增 `camp-game/lab/Dockerfile`，基于 `python:3.14-slim@sha256:<固定摘要>`。
- `start.py --prepare` 改为执行 `docker build`（首次仍需要联网）。
- 镜像打上 `io.restartcamp.lab-version` 标签；`availability()` 校验标签版本，不匹配时提示重新运行 `--prepare`。
- `--pull=never` 保持不变。
- 有了自建镜像后，`launcher.py` 也可以直接打包进镜像，不必再通过 `-c` 传入。

### 怎么改

本项只改文档：在 GDD 中新增“执行环境演进”一节，写入上表。各章立项时，再把对应的一行展开成该章的需求，以及 `check_runner.py` 的检查项。

### 怎么验证

- 文档评审。
- 第九章立项前附上 pandas 的实测数据。

建议提交：`docs: 确定后续章节的执行环境方案`

---

## M7　抽出章节接口，共享模块不再写章节特判（P1，第三章前）

### 为什么修

- 才加了一章，共享模块里已经有 66 处温室专用分支。按 `GREENHOUSE_TARGETS|isGreenhouse|greenhouse[...]|experiment|record.conditions` 统计：

  | 文件 | 处数 |
  | --- | --- |
  | `service.py` | 19 |
  | `save_schema.py` | 10 |
  | `map.js` | 9 |
  | `editor.js` | 9 |
  | `progress.py` | 8 |
  | `panel.js` | 5 |
  | `app.js` | 4 |
  | `http_server.py` | 2 |

- 存档结构也按章节扩散：顶层多了 `greenhouse` 键，`validate_save` 里按版本切换字段集合。
- GDD 规划了“每章一种主要玩法”。再加八章，这些分支会在同一批文件里成倍增长，改任何一章都可能碰坏别的章节。

### 改成什么样

- 共享模块（progress、service、save_schema、app、map、panel、editor）里不出现任何章节名。
- 新增一章 = 新增一个章节包 + 在注册表里登记一行。
- 各章专属的存档状态放在 `chapters.<id>` 下。

### 怎么改

1. **后端新建 `camp-game/camp/chapters/`**
   - `base.py` 定义接口：

     ```python
     class Chapter(Protocol):
         id: str
         lessons: dict                    # 本章关卡定义
         prerequisites: dict[str, tuple]  # 关卡开放条件
         def initial_state(self) -> dict: ...
         def check_state(self, state: dict) -> None: ...
         def apply_action(self, save: dict, action: dict) -> bool: ...  # 不认识的动作返回 False
         def cases(self, lesson: str, code: str, state: dict) -> list[dict]: ...
         def judge(self, lesson: str, code: str, results: list, state: dict) -> "Judgement": ...
         def check_proof(self, lesson: str, code: str, state: dict, proof: dict) -> bool: ...
     ```

   - `camp_chapter.py`：第一章的 robot、lamp、radio。`cases` 恒为 `[{}]`，`judge` 使用 M3 的规则。
   - `greenhouse_chapter.py`：迁入现有的 `greenhouse.py`、`greenhouse_run.py`、`greenhouse_catalog.py`。
   - `registry.py`：`CHAPTERS = (CAMP, GREENHOUSE)`，并提供 `lessons()`、`chapter_of(lesson)`。

2. **修改 `progress.py`、`service.py`、`save_schema.py`**
   - 所有 `if lesson in GREENHOUSE_TARGETS` 改为调用 `chapter_of(lesson)` 上的方法。
   - `RunRecord.conditions` 改名为 `state_snapshot`，所有章节统一绑定（第一章为空字典）。

3. **存档升到 v4**（使用 M1 的迁移表）
   - `greenhouse` 移到 `chapters.greenhouse`。
   - `ready` 证据统一为 `{revision, code_hash, output, state_revision, checks}`。

4. **前端新建 `camp-game/web/chapters/`**
   - 每章一个模块，导出 `{ ids, mount(root), render(save, id, result, dirty), sceneSummary(result) }`。
   - `app.js`、`map.js`、`panel.js`、`editor.js` 通过注册表调用这些模块；地图热点和章节入口由章节模块自己声明。

5. **只搬迁，不改行为**：本项不调整任何玩法和文案，用现有 42 项测试和浏览器回归保证前后等价。

### 怎么验证

- 现有测试全部通过；新增 v3 → v4 的迁移测试。
- 以下命令没有任何输出：

  ```text
  grep -nE "GREENHOUSE_TARGETS|isGreenhouse|'greenhouse'|\"greenhouse\"" camp-game/camp/progress.py camp-game/camp/service.py camp-game/camp/save_schema.py camp-game/web/app.js camp-game/web/map.js camp-game/web/panel.js camp-game/web/editor.js
  ```

- 浏览器回归：第一、二章完整通关，刷新后恢复。

建议提交：

- `refactor: 抽出后端章节接口`
- `refactor: 存档按章节存放专属状态`
- `refactor: 前端按章节模块渲染`

---

## M8　温室实验可回访，只显示相关读数，运行处显示现场结果（P2，试玩前）

### 为什么修

这一项由 12-07 评审提出，本次已核对代码：

- **完成后回不去。**
  - 从地图进入温室，总是选中第一项未完成的实验；全部完成后固定为遮阳帘（`camp-game/web/greenhouse.js:7`、`camp-game/web/map.js:27`）。
  - 三段进度是不可点击的 `li`（`greenhouse.js:106-116`）。
  - 完成面板只列出未完成的设施（`camp-game/web/panel.js:147-150`）。

  所以玩家修好浇水装置后，想回去把水位调到 50，看看自己的规则如何工作，常规界面做不到。
- **显示无关控件。** 三个实验始终同时显示水位和温度两个滑杆（`greenhouse.js:21-22`）；只有预测区会按关卡隐藏（`greenhouse.js:93`）。遮阳帘关卡里的水位控件与本关规则无关。

### 改成什么样

- 三段进度兼作设备选择器：已开放的实验都能点击切换；首次进入仍然指向当前任务。
- 每关只显示相关读数：水位计和浇水装置只显示水位，遮阳帘只显示温度。另一项保留为只读文字。
- 运行按钮旁新增一行现场结果，例如“水位 50% · 阀门关闭”、“30°C · 遮阳帘收起”。

### 怎么改

1. **`greenhouse.js` 的 `renderProgress`**：已开放的实验渲染为按钮，保留 `aria-current="step"`，点击时调用 `select(id)`；未开放的保持 `li`，并说明“完成上一段后开放”。开放与否根据 `save.completed` 和课程里的前置关系判断，因此 `public_catalog()` 需要公开 `prerequisites` 字段。
2. **`map.js` 的 `visit('greenhouse')`**：如果 `save.selected` 已经是某个温室关卡，就进入它；否则使用 `greenhouseTarget`。
3. **`panel.js` 的 `renderComplete`**：温室关卡完成后，增加“回到水位计 / 浇水装置 / 遮阳帘”的切换入口（不含当前关卡）。
4. **`greenhouse.js` 的 `render`**：按关卡隐藏无关的传感器行；隐藏的读数仍在只读的 `sensor-source` 中以文字显示，让玩家知道它存在。
5. **`camp-game/web/index.html`**：在运行按钮附近加入 `<p id="run-scene" role="status">`，由 `greenhouse.js` 写入与 `scene-response` 相同的文字（使用 `textContent`）。
6. **`camp-game/web/styles/greenhouse.css`**：
   - 桌面保留场景与维修手记并列布局，语法说明直接展示；
   - 现场结果紧邻运行按钮，保持编辑、运行与查看反馈的操作连贯。

### 怎么验证

在 1920×1080 和 2560×1440 的桌面环境下检查；同时使用 1920×960 视口覆盖 1080P 屏幕扣除浏览器工具栏后的可用高度：

- 完成三段后，可以在三台装置之间切换，草稿与读数都保留；
- 遮阳帘关卡没有水位滑杆；
- 桌面布局没有横向溢出或控件遮挡，运行按钮附近能看到现场结果；
- 只用键盘也能完成切换。

截图存入 `camp-game/.test-artifacts/`，结论写入 VERIFICATION。

建议提交：`feat: 温室实验可回访并就近显示现场结果`

---

## M9　维修手记在游戏内显示中文原教程（P2）

### 为什么修

- 每关课程都有 `reference` 字段（如 `catalog.py:20`），但在 `camp-game/web/` 里检索 `reference` 没有任何结果，前端从未渲染它。GDD 承诺过“手记始终链接原教程的相关章节”。
- 现有引用指向英文原版（如 `01_Day_Introduction/01_introduction.md`），而仓库里已经有中文译文：`Chinese/README.md` 就是第 1 天，另有 `Chinese/02_variables_builtin_functions.md` 等。玩家是中文零基础。

### 改成什么样

手记底部出现“想多了解一点：第 N 天 · 主题”入口，点击后在游戏内以纯文本打开对应的中文教程，离线也能用。

### 怎么改

1. **更新课程引用**（`catalog.py`、`greenhouse_catalog.py`），同时新增 `reference_title` 字段：

   | 关卡 | 引用 |
   | --- | --- |
   | robot | `Chinese/README.md` |
   | lamp | `Chinese/02_variables_builtin_functions.md` |
   | radio | `Chinese/04_strings.md` |
   | water | `Chinese/03_operators.md` |
   | irrigation、shade | `Chinese/09_conditionals.md` |

2. **新增接口 `GET /api/reference/{lesson}`**（`camp-game/camp/routes.py`）
   - 按 lesson 在课程中查到固定路径；URL 里的任何内容都不参与拼接路径。
   - 读取仓库根目录下的该文件，限制 512 KiB，返回 `{title, text}`。
3. **`panel.js`**：在手记里加入按钮，点击后打开侧栏，用 `textContent` 显示原文。不渲染 Markdown，避免引入解析器和 HTML 注入风险。
4. **`camp-game/tests/test_http.py`**：
   - 未知 lesson 返回 404；
   - 返回内容与文件一致；
   - 路径中带 `..` 不起作用。

### 怎么验证

浏览器中六关各打开一次；断网状态下仍然可用。

建议提交：`feat: 维修手记链接中文原教程`

---

## M10　路线图补齐控制流语法（P2，只改 GDD）

### 为什么修

- 对照原教程第 3、9、10 天，`docs/design/GDD.md` 的章节表里缺少 `while`、`break` / `continue`、`elif`，以及逻辑运算 `and` / `or` / `not`。
- 第一章已经教了字符串拼接，但表里没有写。

照现在的表做完十章，这几项会被漏掉，而它们都是入门阶段的基础控制流。

### 怎么改

修改 `docs/design/GDD.md`：

- 第一章的 Python 内容补上“字符串拼接”。
- 第二章增加一段可选实验，或在第三章开头加入 `elif` 和 `and` / `or` / `not`。例如遮阳帘改为“高温并且晴天才展开”。
- 第三章补上 `while` 与 `break`，例如“水箱没满就继续放水，满了就停”，与 for 巡检并列；`continue` 用于“跳过已经检查过的检查点”。
- 同步更新“与原教程的关系”一节中对应的天数。

### 怎么验证

文档交叉检查：原教程主线的每个语法点，都至少出现在章节表的某一章里。

建议提交：`docs: 补齐章节路线中的控制流语法`

---

## M11　同步 master 上过期的方案状态（P2，需用户选择）

### 为什么修

- master 工作区里 `.helloagents/plans/restart-camp/tasks.md` 的五项任务仍是未完成状态（这个目录没有纳入 Git）。master 上已提交的 `docs/superpowers/plans/restart-camp/tasks.md` 也还写着“尚未开始”。
- 实际上五项都已经在 `feat/restart-camp` 上完成。
- 本次会话的提示钩子已经根据这些文件判断“restart-camp 仍有 5 个未完成任务，应执行 ~build”。以后的会话如果照此执行，可能会在 master 上把首版再实现一遍。

### 怎么改

二选一：

- **A（推荐，可逆，不产生提交）**：在 master 工作区，把 `.helloagents/plans/restart-camp/` 移到 `.helloagents/archive/2026-12/restart-camp/`；或者用功能分支上已完成的版本替换其中的 `tasks.md`。
- **B**：把 `feat/restart-camp` 合并回 master。是否现在合并，由用户决定。

### 怎么验证

新会话的提示钩子不再报告 restart-camp 有未完成任务。

---

## M12　测试在等待后断言线程结束，并保留完整日志（P3）

### 为什么修

- VERIFICATION 记录过一次最终回归的首轮失败（1 项），当时没有保留错误栈。
- 本次连续 5 次运行 42 项全部通过，没能复现。
- 可疑点：多处 `self.service.worker.join(5)` 之后没有断言线程已经结束，就直接读取结果（`camp-game/tests/test_service.py:61,71,97`；`test_greenhouse.py:294,307,322,345`）。机器繁忙时，可能读到“运行中”的状态。

### 怎么改

- 在两个测试类中加入 `finish_worker()` 辅助方法：先 `join(5)`，再 `assertFalse(self.service.worker.is_alive())`；用它替换上述调用。
- 全量回归统一保留完整日志，例如：

  ```text
  python -m unittest discover -s camp-game/tests -v 2>&1 | tee camp-game/.test-artifacts/unit-<时间>.log
  ```

### 怎么验证

连续运行 20 次，没有失败。

建议提交：`test: 等待执行线程结束后再断言结果`

---

## M13　角色设定改为自有描述（P3）

### 为什么修

`docs/design/GDD.md:21` 写明小灯“参考《宇宙机器人》圆润的比例、步伐和表情”。现在的造型是自制矢量图，但设计文档以一款具体商业游戏的主角为参照，后续美术迭代容易越改越像；如果以后对外发布，这是没有必要的风险。

### 怎么改

删去该参照，改为自有描述，例如：“矮胖圆润的身体，短腿小步，屏幕上用两点暖黄光表达情绪。”现有的配色、苔绿披肩和维修包设定保持不变。

建议提交：`docs: 小灯造型改为自有描述`（可与 M10 合并为一次提交）

---

## M14　启动前环境检查与首次体验观察（P3，对外发布前）

### 为什么修

这一项由 12-07 评审提出：

- 本机环境符合首版“个人使用”的范围。
- 但面向其他零基础玩家时，Python 3.14、Docker Desktop、WSL2、首次 `--prepare` 下载镜像，都发生在写第一行代码之前。
- 目前启动失败时只在终端打印一行信息（`start.py:66,78`），玩家很难自己排查。

### 改成什么样

- 一条命令告诉玩家缺什么、下一步该做什么。
- “从拿到游戏到叫醒小灯”的过程，单独观察并记录一次。

### 怎么改

- **新增 `start.py --check`**，依次检查以下各项，每项输出“通过 / 未通过”和中文的下一步：
  - Python 版本；
  - `docker` 命令是否可用；
  - Docker 引擎是否在运行、是否为 Linux 容器；
  - 实验镜像是否就绪（M6 之后还要校验版本标签）；
  - 端口是否空闲；
  - 数据目录是否可写。
- **README**：“打开营地”一节改为三步清单，并写明镜像的下载体积和预计耗时。
- **首次体验观察**：公开分发前，找 1–2 位新玩家，从拿到文件开始计时。分别记录“启动阶段的耗时与卡点”和“关卡中的卡点”，结果写入 VERIFICATION。

### 怎么验证

分别在 Docker 未启动、镜像未准备、端口被占用三种情况下运行 `--check`，每种情况都给出正确的下一步。

建议提交：`feat: 启动前检查运行环境`

---

## 不需要改的部分

以下设计经实测仍然成立，是后续章节的地基。上面所有修改都不应削弱它们：

- 执行器的隔离参数（`runner.py:59-73`）、有界输出、取消与清理，以及只清理本应用标签的容器。
- 存档事务、导入前自动备份。
- 运行结果与草稿版本、存档代次、实验条件的绑定和失效机制。
- 地图点击探索，以及“先选物件、再选位置”的非编程交互。

## 附：本次实测记录

| 项目 | 结果 |
| --- | --- |
| 单次 Docker 执行耗时 | 5 次分别为 0.57、0.58、0.57、0.56、0.57 秒 |
| 温室报错行号 | 第 1 行的 `NameError` 与 `SyntaxError` 都报 `line 3` |
| 提示条数减少 | 重新创建 `SaveStore` 时报“存档内容不完整或状态不一致” |
| 等价写法 | `left`/`right` 写法、改写欢迎词、温室中使用变量，三者均判为不通过 |
| 测试稳定性 | `python -m unittest discover -s camp-game/tests` 连续 5 次，42 项全部通过，每次约 4.3 秒 |

实测使用临时目录和独立的容器标签，没有触碰玩家存档；测试用的容器已全部清理。
