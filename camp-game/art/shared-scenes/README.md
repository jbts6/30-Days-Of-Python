# 营地共享环境与家具

10种环境家族和12件共享家具覆盖50章159课。环境识别由周边建筑、窗、植物、材质和光线承担；家具与课程物件独立叠放，中央不烘焙家具、课程道具、道路、文字或界面。

## 文件与使用

- catalog.json：10环境与12家具的语义、提示词、家具锚点及承接面。
- chapters.json：50章的family、0至3布局编号，以及159课各自的家具ID。
- sheets.json：10环境提示词和3张四家具母版，格序为左上、右上、左下、右下。
- floors.json：measurement、outdoor、stream、plaza的图像校准可走外边界，坐标统一为1200×900；其他家族使用构建器默认开放边界。

环境家族为paper/workshop/measurement/storage/outdoor/service/lab/repair/stream/plaza。原生环境PNG实际1448×1086，严格4:3，运行时按1200×900坐标布局，文件本身不缩放。原生家具母版实际1254×1254，分离后保留完整原像素，无损装入2048×2048图集。正式PNG不量化、不使用有损编码。预览、候选、生成日志和本地审查报告仅保留在忽略目录。

在camp-game目录执行：

```text
python -m tools.shared_art.scenes --generated <已选定环境母版目录> --selected <已选定家具PNG目录>
node tools/check_scene_objects.mjs
npm run typecheck
```

环境目录按background_<family>存放，每个家族恰好一个选定PNG。家具目录每件一个同名PNG。可用--families指定家族试点；完整构建覆盖全部50章。构建输出运行场景配置与家具图集，不重复烘焙背景。

## 家具格序与承接面

| 母版 | 左上 | 右上 | 左下 | 右下 |
|---|---|---|---|---|
| furniture_01 | writing_desk | reading_lectern | repair_bench | measurement_table |
| furniture_02 | sorting_counter | archive_cabinet | cargo_trolley | narrow_console |
| furniture_03 | open_shelf | folding_table | lab_table | display_pedestal |

家具顶面保持空，接收器单独放置于surface指定的归一化面内。承接面和物件锚点是运行叠放契约，修改素材后须以实际轮廓校准。桌、柜、架、车的差异服务于原场所语义，不为每课另生背景。

四家族可走多边形避开图中真实花坛、石块、绳栏与前景屋檐，保留宽敞中央、家具点与(600,815)起点。寻路还须结合家具障碍和玩家半径验证；背景空白不能直接视为全屏可走。

运行验收覆盖环境家族、四种布局、fit/sort/sequence/dial、2.8倍镜头和1920×960短视口。静态母版不能证明实际遮挡与可操作性。

