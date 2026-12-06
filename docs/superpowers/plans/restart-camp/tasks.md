# 重启营地 — 任务分解

## 拆分原则

- 按端到端行为拆分，每项都包含完成标准和可执行的验证方式。
- `AFK` 表示可独立完成；本方案五项均不依赖新的用户决策或外部凭据。
- 全量测试只在阶段完成时运行；Docker 和浏览器验收使用本方案专属测试脚本与临时存档。

## 任务列表

- [√] 任务一（AFK）：受限执行 Python 并返回结果（依赖：无；涉及文件：`camp-game/camp/runner.py`、`camp-game/camp/limits.py`、`camp-game/check_runner.py`、`camp-game/tests/test_runner.py`；预期变更：真实 Python 仅在资源受限、无网络、无宿主挂载的 Docker 容器运行，并在结束后清理；完成标准：输出 `2 + 3` 得到 `5`，无限循环和超量输出被终止，网络和宿主目录不可达，执行结束后无本应用残留容器；验证方式：`python -m unittest discover -s camp-game/tests -v`；`python camp-game/check_runner.py --docker`；验证结果：PASS，全量测试 23 项通过，真实容器隔离检查通过且无残留容器。）

- [√] 任务二（AFK）：机器人准备、代码运行和重启恢复（依赖：任务一；涉及文件：`camp-game/start.py`、`camp-game/camp/catalog.py`、`camp-game/camp/progress.py`、`camp-game/camp/store.py`、`camp-game/camp/service.py`、`camp-game/camp/http_server.py`、`camp-game/tests/test_progress.py`、`camp-game/tests/test_store.py`、`camp-game/tests/test_http.py`；预期变更：玩家经服务端完成取物、安装、运行问候和机器人激活，存档持久化并拒绝跨来源请求；完成标准：接口流程能激活机器人，服务重启后任务状态与草稿逐项相同，跨来源请求不能改变存档；验证方式：`python -m unittest discover -s camp-game/tests -v`；独立临时服务重启前后比较存档；`node camp-game/.test-artifacts/ui_robot.cjs`；验证结果：PASS，23 项测试通过，临时 SQLite 存档重启后 `robot/lamp/radio` 状态与三份草稿一致，真实网页机器人流程通过。）

- [√] 任务三（AFK）：地图探索与动手修复可在网页完成（依赖：任务二；涉及文件：`camp-game/web/index.html`、`camp-game/web/styles/tokens.css`、`camp-game/web/styles/layout.css`、`camp-game/web/styles/world.css`、`camp-game/web/styles/panel.css`、`camp-game/web/app.js`、`camp-game/web/api.js`、`camp-game/web/map.js`、`camp-game/web/panel.js`、`camp-game/web/editor.js`、`camp-game/web/assets/camp.svg`；预期变更：网页呈现地图、设备预览、任务步骤、Python 编辑器和反馈；完成标准：鼠标和键盘都能完成机器人流程，编辑时能看到设备预览，窄屏无横向溢出，Python 输出中的网页标记作为文字展示；验证方式：对 `camp-game/web/*.js` 逐模块执行 `node --check`；`node camp-game/.test-artifacts/ui_robot.cjs`；`node camp-game/.test-artifacts/ui_keyboard.cjs`；`node camp-game/.test-artifacts/ui_companion.cjs`；验证结果：PASS，11 个前端模块语法检查通过，桌面/手机鼠标与键盘流程通过，屏幕输出保持纯文本。）

- [√] 任务四（AFK）：路灯与广播形成两条可自由选择的完整分支（依赖：任务三；涉及文件：`camp-game/camp/catalog.py`、`camp-game/camp/progress.py`、`camp-game/web/map.js`、`camp-game/web/panel.js`、`camp-game/tests/test_gameplay.py`；预期变更：机器人完成后解锁两个顺序可选的修复分支；完成标准：路灯先行和广播先行都能完成三处修复；首次完成各任务都要求非编程操作、实际 Python 运行及现场试用；错误代码保留草稿与既有进度，过期运行结果不能推进新任务；验证方式：`python -m unittest discover -s camp-game/tests -v`；`node camp-game/.test-artifacts/ui_branches.cjs`；验证结果：PASS，游戏单元测试通过，两种分支顺序均通过真实 Docker 运行、网页操作与刷新恢复。）

- [√] 任务五（AFK）：备份恢复、故障反馈与整体交付（依赖：任务四；涉及文件：`camp-game/camp/store.py`、`camp-game/camp/http_server.py`、`camp-game/web/settings.js`、`camp-game/README.md`、`camp-game/.gitignore`、相关关键测试；预期变更：可导出并恢复存档，对无效导入、Docker 不可用、超时、取消及保存失败提供清晰反馈；完成标准：合法导入恢复进度，非法导入不覆盖当前存档，超时和取消释放容器，故障状态保留代码并可重试，服务重启和键盘流程可恢复；验证方式：`python -m unittest discover -s camp-game/tests -v`；`python camp-game/check_runner.py --docker`；`node camp-game/.test-artifacts/ui_delivery.cjs`；`node camp-game/.test-artifacts/ui_unavailable.cjs`；验证结果：PASS，23 项测试、容器超时/取消/清理、备份导入保护、Docker 失败反馈、窄屏保存错误状态均通过。）

## Codex /goal 执行入口

本方案未创建 `/goal`。五项 AFK 任务均已完成；后续若继续执行本方案，先按 `requirements.md`、`plan.md`、`contract.json` 和本清单核对，最终必须通过 `~qa` 质量闭环。

## 进度

2026-12-06：五项实现任务与针对性验收全部通过。全量游戏单元测试 23 项通过；Docker 隔离检查通过；11 个前端 JavaScript 模块语法检查通过；两条修复分支、机器人鼠标与键盘流程、存档恢复、错误状态和桌面/窄屏浏览器检查通过。当前会话证据已写入 `.helloagents/sessions/feat-restart-camp/default/artifacts/{qa-review.json,visual.json,closeout.json}`。
