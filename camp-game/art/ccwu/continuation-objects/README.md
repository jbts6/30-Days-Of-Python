# 第26—75章独立物件与交互

后50章的159课均已接入物件准备操作，共318张独立透明 PNG。
每课包含一张手持物件和一张承接器，尺寸均为384×384。
原有75章、255课及课程前置关系保持不变。

## 操作与存档

| 操作 | 课程数 | 行为 |
| --- | ---: | --- |
| 装入 | 53 | 把物件拖入对应承接器 |
| 分类 | 43 | 按名称放进正确目标 |
| 顺序 | 39 | 按指定次序装入物件 |
| 校准 | 24 | 拖动旋钮或调整刻度，确认正确数值 |

拖放支持取消和错误归位。键盘可选择物件并放入目标，也可调整旋钮。
只有服务端确认后才显示保存成功。失败后可直接重试。
刷新可恢复准备进度；“重新操作”仅清除本课物件状态。
物件准备与 Python 程序验收分别记录，不能代替真实代码运行。
试玩使用独立状态，不写入正式存档。

## 资源与来源

- 课程声明：`web/chapters/continuation/objects/*.json`。
- 正式图片：`web/assets/continuation/objects/<chapter>/<lesson>-{source,target}.png`。
- 物件设计：本目录 `designs.json`；提示词：`prompts/`。
- 最终来源、裁切范围及 SHA-256：`provenance.json`。
- 本地下载记录：`downloaded-files.json`，路径相对 `camp-game/`，不纳入 Git。
- 本地逐课验收：`verification.json`，不纳入 Git。

最终采用 CCWu 源图19章、55520源图31章，模型为 `gpt-image-2.6`。
后续缺图使用用户恢复额度后的 `config.55520.json` 完成。
配置和凭据位于本机技能目录，不纳入仓库。
第40章采用重新生成的 PNG，未将损坏的 WebP 转成正式资源。
`generation-overrides.json` 记录实际站点及源图目录调整。
各批次清单保留生成过程；实际采用结果以 `provenance.json` 为准。

源图、截图及含绝对路径的完整下载清单保留在
`.test-artifacts/continuation-objects/`，该目录不提交。
提取脚本保留真实透明通道，去除假棋盘背景和邻格碎片，再居中缩放。
全部五张分批图集已经目视复核；最终图片没有1 MB限制。

## 复查与重新提取

以下命令在 `camp-game/` 下运行。提取需要本地源图和 Pillow。
`prepare.mjs` 会重写课程声明与初始生成清单，仅在修改设计时使用。

```text
node tools/check_scene_objects.mjs
node tools/check_continuation.mjs
python art/ccwu/continuation-objects/extract.py --first 66
node --test tests/scene-objects.test.mjs
python -m unittest tests.test_scene_objects tests.test_http
```

浏览器脚本仅创建临时 SQLite 存档，退出时关闭临时服务。
需要 Chrome 和 `playwright-core`；默认读取
`.test-artifacts/tools/node_modules/playwright-core`。
可用 `PLAYWRIGHT_CORE_PATH` 指定包目录，用 `CHROME_PATH` 指定浏览器。

```text
node tools/scene-object-browser/check-browser.cjs 26
node tools/scene-object-browser/check-browser.cjs 36
node tools/scene-object-browser/check-browser.cjs 46
node tools/scene-object-browser/check-browser.cjs 56
node tools/scene-object-browser/check-browser.cjs 66
```

指定 `SCENE_EXTRA=1` 可检查边界状态，指定 `SCENE_ASSETS=1` 可检查全部图片HTTP返回。
这两项可与 `26 batch_work` 参数一起运行，避免重复检查全部课程。
