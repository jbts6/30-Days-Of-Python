# 第二章：温室醒来 — 实施规划
## 目标与范围
落实已确认的章节总纲，完成可游玩的三段温室实验及永久世界变化。执行期间不扩大到后续章节。
## 架构与实现策略
沿用现有模块，新增温室课程、实验规则和试验台界面模块，不改写隔离执行器。课程标识固定为 `water`、`irrigation`、`shade`，共用地图温室设施。完成 robot/lamp/radio 才开放 water，之后按序开放。water 负责安装唯一的传感器；后两段仅需现场查看。
快照升级至版本 2，增加 `greenhouse`：`water_level`（0–100 整数）、`temperature`（10–45 整数）、`prediction`（布尔或 null）、`revision`（递增整数）。版本 1 严格校验后补齐新课程和实验默认值，保留所有原字段及草稿。无数据库表结构变化。
`POST /api/actions` 增加 `type=experiment`：字段为 type、target、water_level、temperature、prediction；返回原有 save。修改条件递增实验版本并清除相应待激活证据。运行记录绑定该版本，过期结果不能推进进度。
学习代码上方只读显示当前传感器赋值。每个条件由服务把赋值前缀送入原有 runner 真实执行；不得在宿主执行学习代码。公开检查包含当前条件及低值、边界值、高值。水位判断 `water_level < 50` 输出 True/False；浇水在低于 50 时输出“浇水”，否则无输出；遮阳在高于 30 时输出“展开”，否则“收起”。多组输出和必要语法共同判题。
运行响应保留现有字段，温室新增 `experiment`，包含传感器条件、预测是否正确、`checks`（每项 water_level、temperature、expected、actual、passed）及 passed。失败保留代码并显示反例，成功由玩家按设备开关推进。
## 领域语言
温室是地图设施，水位计/浇水装置/遮阳帘是同一试验台上的连续实验。传感器赋值为只读输入；玩家编辑规则。
## 完成定义
三段可真实通关、固定输出被拒绝、预测可重试、旧存档无损升级、第二章完成出现新芽，后续章节没有可点击假入口。qaMode=standard；重点为迁移、多组判题、条件和草稿竞态、桌面布局和键盘可用性。
## 文件结构
后端：`camp-game/camp/greenhouse*.py` 及 catalog/progress/save_schema/service/routes。
前端：`camp-game/web/greenhouse*.js`、`styles/greenhouse.css`、温室 SVG、app/panel/editor/map/navigation/index 和静态白名单。
验证：`camp-game/tests/test_greenhouse.py`、实际 Docker 和浏览器验收证据。
## UI / 设计约束
延续 `docs/superpowers/plans/restart-camp/DESIGN.md`。主要视口 1920×1080 和 2560×1440；暖色灯光与苔绿植株呈现温室恢复。试验台是主要构图，读数、传感器赋值、可编辑规则和设备反应的关系必须可见。沿用现有 token、中文排版、焦点和面板机制。滑杆带同值数值框，结果不能只靠颜色表达。覆盖运行、空结果、语法错误、反例、成功、取消、服务不可用和恢复。
## 风险与验证
先用针对性测试证明旧存档升级，再证明多组实际执行与结果过期。后台使用临时数据库，浏览器使用隔离存档，避免覆盖玩家存档。每个逻辑阶段完成后本地提交；最终只在新增失败或改动后补跑相关回归。
## 决策记录
- 2026-12-06：按用户已批准总纲执行，不重复方向探索；优先证明三个实验可玩和可解释，再收敛场景表现。
