# 前端类型与构建

新增六课学习实验使用严格模式 TypeScript，源文件在 `frontend/learning-play/`。现有地图、编辑器和章节模块继续使用 JavaScript。

日常改动编辑 `.ts`；`web/learning-play/*.js` 是随仓库交付的编译产物。普通玩家运行 `python start.py` 无需安装 Node。

```sh
npm ci
npm run typecheck
npm run build
npm run test:learning
```

提交时同时包含源文件和编译产物。构建没有捆绑器，也没有新增浏览器运行时依赖。

`types.ts` 定义课程、题目、学习证据、实验输入与结果。实验结果以 `kind` 区分六种类型，渲染器通过分支获得对应字段；动作请求以 `step` 区分答案、实验和提示。`dom.d.ts`、`api.d.ts` 是现有 JS 工具的边界声明，改这些工具的公开接口时应同步更新。

Python 服务负责运行时校验和判分。TypeScript 不能替代服务端验证，浏览器不能自行提交“答对”或“掌握”等级。

实验台位于 `index.ts`，控件在 `labs.ts`，结果绘制在 `scenes.ts`，题目与基础控件在 `view.ts`，证据标签在 `progress.ts`。单个模块不承担整个课程引擎。

真实浏览器检查：安装 Playwright Core 和 Chrome 后，运行 `node tools/learning-play-browser.cjs`；可通过 `PLAYWRIGHT_CORE_PATH` 指定 Playwright Core 的本地路径。检查使用临时存档和真实 Docker；产物写入 `.test-artifacts/learning-play/`。传入课 ID 可只检查一课。
