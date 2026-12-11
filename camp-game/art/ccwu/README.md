# CCWu 营地美术素材

新的生图任务优先分配给 ccwu 和 55520。两者均不可用时，将待生成条目交给 52ccl，并在来源记录中填写实际使用的服务。

使用修订后的生图脚本、`config.ccwu.json` 和 `gpt-image-2.6` 生成。这批新增 18 件物件和一张第一章底图；另把上次验证用的林间小物整理成 6 件透明素材。

本目录只提交提示词、处理脚本、裁切配置及正式资源清单。下面列出的预览、图集、独立中间图和参考截图均为本地制作文件，不随仓库提供；需要重新制作时，在相应位置准备输入。游戏实际使用的图片保留在 `web/assets/`。

| 分组 | 预览 | 透明精灵图 |
| --- | --- | --- |
| 营地设施：帐篷、路灯、广播小屋、告示牌、修理台、松树 | `previews/facilities.webp` | `atlases/facilities.webp` |
| 补给与温室：货架、打包台、交接柜、水箱、育苗台、气象仪 | `previews/supplies.webp` | `atlases/supplies.webp` |
| 小灯衣装：旧外壳、修好的外壳、抛光外壳、雨披、挎包、衣箱 | `previews/wardrobe.webp` | `atlases/wardrobe.webp` |
| 林间小物：松树、木路牌、木桶、林边工作台、木箱、苔石 | `previews/forest-props.webp` | `atlases/forest-props.webp` |

`sprites/` 内有按组存放的本地透明图片；也可读取 [sprites.json](sprites.json) 从本地图集取图。精灵图为 1536 × 1024，`rect` 是左上角起算的 `[x, y, 宽, 高]`，包含透明留边。营地设施参照上一轮的林间小物，衣装使用本地参考截图 `references/xiaodeng.png`；生成提示留在 `prompts/`。

地图上的行走点和点击区域需随摆放位置核对。衣装这批是道具图，可用于奖励和衣箱界面；要穿在可行走的小灯身上，需适配现有动画骨架。货架上的可见包裹画在货架图内，不能直接充当随库存消失的独立物件。

## 小灯全身衣装

本地全身预览 `previews/wardrobe-outfits.webp` 依次为旧外壳、修好的小灯、星点外壳、小调查员雨披和山路邮差。用 CCWu 和小灯原图生成，[裁切索引](wardrobe-outfits.json)记录来源与透明素材表。游戏衣箱直接展示 `web/assets/wardrobe/` 下的全身照，地图小灯继续使用原来的行走动画及对应换装。旧外壳是初见时的造型，衣箱开放后也可重新选用。
