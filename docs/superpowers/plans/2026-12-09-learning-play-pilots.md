# 六课学习实验实施计划

用户于 2026-12-09 确认设计。使用 executing-plans 直接实施六课，不扩展全课程。

## 目标与范围
面向零基础成年人。irrigation、gates、parts_cost、list_copy_alias、repair_lookup_errors、file_modes_and_delete 六课具有不同语义操作。真实代码仍由隔离执行器运行；旧存档、素材和课程完成保留。

## 架构与实现策略
camp/learning_play_content.py 定义题目与反馈；learning_play_labs.py 执行固定 Python 实验，文件仅用临时目录；learning_play.py 验证动作和学习证据。通过既有 /api/actions，动作 learning_play，字段 target、step、value。客户端不提交判分。save_schema.py 兼容可选 learning 字段，缺失补空。progress.py 在真实运行达标后写证据；catalog.py 声明试点。
web/learning-play/{index,view,labs}.js 和 styles/learning-play.css 在学习指南显示实验；panel.js、map.js、index.html、http_server.py 接入。六课进入时以实验取代机械装配，可直接编程。

## 领域语言
已体验=实验；辅助完成=提示或重试后通过；独立应用=真实代码达标且迁移题首次无提示选择与理由正确；间隔巩固=至少三天后的新题首次通过。旧完成不能自动升级为掌握。

## 任务1：学习证据与存档
先写 tests/test_learning_play.py 验证旧存档补空、未知动作和非法结构拒绝、旧 completed 不产生掌握、首答不被覆盖；运行目标文件得到缺模块失败后实现。记录代码哈希/版本/提示/时间，当前代码变更后旧证据不解锁迁移。提交 feat: 增加独立于通关的六课学习证据。

## 任务2：六种实际操作
先测再实现水位阈值、range 终点、print/return 交接、浅拷贝共享、IndexError/KeyError 诊断和修复、a/w/x 文件后果。仅接受枚举和有界数字，不执行任意代码。返回真实状态、操作代码和原因。提交 feat: 实现六种知识点操作实验。

## 任务3：统一入口
使用现有 token 与中文语气，折叠区支持先判断/动手操作/换情境/到期复习。保留首答、显示错误及原因、失败可重试、串行操作和焦点恢复、切课隔离。node --check 检查脚本；tools/learning-play-browser.cjs 用 Chrome 操作六课并刷新、键盘验证和截图。提交 feat: 接入六课互动学习面板。

## 任务4：阶段收尾
完成后一次 Python 全量和现有 Node 回归，失败只重跑受影响项。检查真实容器可用性，不用模拟通过冒充真实执行。写文档、QA/视觉/收尾证据并归档。真实新手试用属于后续教学效果依据，不宣称达到成功率目标。

## UI / 设计约束
延续 .helloagents/DESIGN.md 安静营地、暖色焦点与原生按钮。实验在指南内按需展开，支持键盘、保存中/错误/成功/空状态。验收 1920×960、2560×1440 和窄视口。

## 完成定义与风险
六课语义、首答和帮助证据、旧存档、过期运行、文件隔离以及浏览器操作通过。qaMode=standard。避免答题替代编程、提示后算独立、切课污染及界面遮挡。

## 决策记录
2026-12-09：用户已确认设计，本轮直接完成六课，不重复审批；后续全量扩展依据新手反馈。

2026-12-09 用户补充：不要求旧存档兼容，后续不再为兼容增加工作；验收重点为六课玩法和知识反馈。

2026-12-09 用户确认：新增六课模块采用严格模式 TypeScript，其余前端逐步迁移。源文件 frontend/learning-play/*.ts，编译到 web/learning-play/*.js；类型边界 frontend/{dom,api}.d.ts。npm run typecheck / npm run build。编译产物随仓库交付，普通启动无需 Node。
