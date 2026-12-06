# 重启营地 — 任务分解

## 拆分原则
- 按端到端行为拆分，每项可独立说明、验证、提交。
- AFK 表示代理独立完成；本计划五项均为 AFK，不依赖新的用户选择或外部凭据。
- 仅任务一为必要的执行基础；其余围绕实际游玩行为交付。

## 任务列表
- [√] 任务一（AFK）：受限执行 Python 并返回结果。依赖：无。涉及 camp-game/camp/runner.py、camp-game/camp/limits.py、camp-game/check_runner.py、camp-game/tests/test_runner.py。完成标准：输出 5 成功；无限循环与超量输出被终止；网络与宿主目录不可达；结束后不存在本应用的残留容器。验证：python -m unittest discover -s "camp-game/tests" -p "test_runner.py" -v；python "camp-game/check_runner.py" --docker。
- [√] 任务二（AFK）：机器人准备、代码运行和重启恢复。依赖：一。涉及 camp-game/start.py、camp-game/camp/catalog.py、camp-game/camp/progress.py、camp-game/camp/store.py、camp-game/camp/service.py、camp-game/camp/http_server.py、camp-game/tests/test_progress.py、camp-game/tests/test_store.py、camp-game/tests/test_http.py。完成标准：通过接口查看、取电池、安装、运行问候并激活机器人；服务重启后状态和草稿一致；跨来源请求被拒绝。验证：各对应 unittest 文件，启动页面完成一次机器人流程。
- [√] 任务三（AFK）：地图探索与动手修复可在网页完成。依赖：二。涉及 camp-game/web/index.html、camp-game/web/styles/tokens.css、camp-game/web/styles/layout.css、camp-game/web/styles/world.css、camp-game/web/styles/panel.css、camp-game/web/app.js、camp-game/web/api.js、camp-game/web/map.js、camp-game/web/panel.js、camp-game/web/editor.js、camp-game/web/assets/camp.svg。完成标准：点击与键盘均可完成机器人流程；编程时设备预览可见；窄窗口不遮挡操作；输出中的网页标记按文字显示。验证：逐模块 node --check 与浏览器 1440×900、390×844 的真实交互和截图。
- [√] 任务四（AFK）：路灯与广播形成两条可自由选择的完整分支。依赖：三。涉及 camp-game/camp/catalog.py、camp-game/camp/progress.py、camp-game/web/map.js、camp-game/web/panel.js、camp-game/tests/test_gameplay.py。完成标准：两种任务顺序均可完成三处修复；非编程动作、实际 Python 运行与现场试用缺一不能首次完成；错误代码保留草稿和已修复进度；迟到结果不能误推进其他任务。验证：test_gameplay.py、三段课程代码的 Docker 实际运行、浏览器交互。
- [ ] 任务五（AFK）：备份恢复、故障反馈与整体交付。依赖：四。涉及 camp-game/camp/store.py、camp-game/camp/http_server.py、camp-game/web/settings.js、camp-game/README.md、camp-game/.gitignore、已有关键测试。完成标准：导出再导入恢复完整进度；非法导入不覆盖当前存档；Docker 不可用、超时、取消、保存失败有可操作反馈；重启恢复及键盘流程通过。验证：阶段完成后运行 camp-game/tests 全部测试、check_runner.py --docker、前端语法检查与浏览器关键状态验收。

## Codex /goal 执行入口
本次未创建 /goal。后续需要长程执行时，以本任务清单为顺序，默认在当前会话逐项执行，不默认创建子代理；最终进行 qa-review 与收尾。

## 进度
2026-12-06：已认可设计及非编程交互，方案编制完成；任务一已完成并通过真实 Docker 隔离、资源、异常、超时、取消与清理验证；任务二的动作、真实HTTP/Docker运行、SQLite重开恢复与同源保护均已通过；任务三的桌面鼠标、窄窗口键盘完整流程、纯文本输出、错误及草稿恢复通过；任务四两种分支顺序均经浏览器与真实Docker完成，版本过期、取消、错误保留进度通过；继续任务五。
