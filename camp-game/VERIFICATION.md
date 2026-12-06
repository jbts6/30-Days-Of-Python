# 首版验收记录

日期：2026-12-06。范围：第一章“营地的第一盏灯”，单机个人使用。

## 已验证

- 23 项关键测试全部通过：任务前置、两种分支顺序、判题、草稿版本、代次、切换设施、取消、单次执行、非法导入、备份恢复、事务回滚、同源请求、保存失败与单实例。
- 实际 Docker 验收通过：输出 5、普通用户、无宿主挂载、只读系统、临时目录读写、无外网和 Docker 接口、异常、5 秒超时、16 KiB 输出（含中文截断）、取消与无残留容器。
- 浏览器鼠标完整机器人流程通过；390×844 窗口的完整键盘流程通过。
- 两种分支顺序均通过网页真实操作和 Docker 运行，完成后刷新恢复 3/3 设施与草稿。
- 1440×900 桌面及 390×844 窄窗口截图检查通过；热点、面板、物件安装、编辑器、焦点回归和减弱动效均已检查。
- HTML 形式的学习输出作为纯文本显示；真实 Python 错误配有中文提示。
- 导出 JSON、预览和取消恢复、有效恢复、非法导入保护、自动备份均通过网页验证。
- 实际运行的取消和超时反馈、模拟保存 503 后重试与刷新恢复通过。
- 通过独立服务的无效 Docker 连接测试不可用状态，未停止用户 Docker；探索和保存仍可用，草稿保留。
- Python 语法检查、7 个 JavaScript 模块语法检查及 Git 空白检查通过。

## 环境与边界

Windows / Docker Desktop 29.6.1，Linux WSL2 后端；宿主 Python 3.14.2、Node 24.15.0。准备镜像为 python:3.14-slim，本次摘要：

```text
python@sha256:f57c4c23b985d95deea5bc5249e2f9c8a512b4cc9d5d3fd31900cbd2f5f0a604
```

Docker 配置的限制经过 inspect 检查；这不构成对 Docker 或宿主内核不存在漏洞的保证。首版面向本机个人课程，不提供公网或不可信多人托管。后续文件/网络课程未纳入本章。

## 复查入口

```powershell
python -m unittest discover -s "camp-game/tests" -v
python "camp-game/check_runner.py" --docker
```

浏览器采用本机 Chrome 独立无头会话；内置浏览器未连接，因此改用本机浏览器。自动化工具仅在忽略的 `.test-artifacts/` 中安装，不是游戏运行依赖。验收截图保存在该目录，包括 desktop-initial.png、desktop-editor.png、desktop-error.png、mobile-map.png、mobile-panel.png、robot-lamp-radio-complete.png、desktop-import-confirm.png、desktop-docker-unavailable.png、mobile-error-header.png。

## 实施记录

实现按安全执行器、机器人与存档、地图交互、两条分支、备份与交付分次提交。已修复失败重跑残留待试用标记，以及中文输出截断超过字节限额的边界。原课程内容未改动。
