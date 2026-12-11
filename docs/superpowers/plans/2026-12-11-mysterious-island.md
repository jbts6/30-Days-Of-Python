# 《神秘岛》剧情接入计划

**目标** 在现有关卡里串起林肯岛求救、塔博尔岛救援、追查发信人和救援后的营地生活。

**结构** 地图开场、任务缘由和可回看的对白沿用现有场景。求救纸条与补给板共用一段文字，物资数量继续由当次清单提供。

## 第一阶段 · 灯、温室与水渠

- [x] 在 `camp-game/frontend/chapters/homeward.ts` 和 `camp-game/frontend/chapters/story-scenes.ts` 把前三章串为风暴登岛、修好灯和广播、去温室接应阿岚、打开水渠。水位降下后，小灯发现漂来的箱子。
- [x] 在 `camp-game/frontend/chapters/camp-map.ts`、`camp-game/frontend/chapters/maps.ts`、`camp-game/web/index.html` 和 `camp-game/camp/chapters/camp_content.py` 对齐地图标题、加载文字和营地任务反馈。广播课保留现有输入与预期输出。
- [x] 用第一章新存档和前置已完成的独立存档确认前三章故事能回看，水渠尚未修复时只显示巡检提示。

## 第二阶段 · 求救纸条与补给

- [x] 在 `camp-game/frontend/chapters/supply-data.ts` 提供求救纸条。让 `camp-game/frontend/chapters/story-scenes.ts` 与 `camp-game/frontend/chapters/supply-notice.ts` 共用该文本。补给板显示当前署名、需要携带的物资、放置地点和包裹标签。
- [x] 在 `camp-game/frontend/chapters/homeward.ts`、`camp-game/frontend/chapters/supply-map.ts`、`camp-game/frontend/chapters/registry.ts`、`camp-game/camp/chapters/supply_content.py` 和 `camp-game/camp/chapters/supply_chapter.py` 对齐救援补给章节名称、任务缘由和交接完成反馈。第四章结束时，阿岚去联系船，小灯去工坊检查工具。
- [x] 用旧结构的第四章独立存档恢复上次条件。打开便条，修改补给后重新看清单，运行并完成交接，刷新后打开章末回话。
- [x] 运行前端独立编译核对和补给站现有定点测试。每阶段只提交对应文件。

## 第三阶段 · 去塔博尔岛救人

- [x] 写完第 5–10 章的任务缘由、地图对白和交接反馈。阿岚备船和工具，值班簿指出旧登岸点，通讯站确认伤者，气象站安排出发，广场章末交代艾尔通获救。
- [x] 把第四章求救纸条留到救援后的回话里再提起，接出石屋外的旧电报线。

## 第四阶段 · 追查是谁放的箱子

- [x] 用第 11–18 章的整理路线、分派巡查和往返任务找到电报线沿途的站点。
- [x] 用第 19–25 章排序和查找信标的任务确认电报接线位置，第 25 章由尼摩回话，交代他送出求救信的缘由。

## 第五阶段 · 救援之后

- [x] 第 26–50 章改写开场、章末地图对白和收尾文字。准备泊位、岸灯、物资、岸路与夜班工具，让接应船能在东岸靠岸。玩家提前进入续篇时，普通对白仍保留求救纸条和发信人的悬念。
- [x] 第 51–75 章沿着岸站联络、天气观测、船员来访和交班写开场与章末对白。第 75 章交代艾尔通留岛守望，完成全部课程后可在广场回看水渠与温室的后日谈。
