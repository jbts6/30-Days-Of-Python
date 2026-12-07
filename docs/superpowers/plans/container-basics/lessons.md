# 首批逐关课例与验收样本

三章共 17 项。下列种子、解法和三组条件是本批实现依据；真实执行结果记录在 `execution-evidence.md`，没有执行前不标为通过。

每关按三组公开条件检查；输入由现场提供，不要求重复赋值。提示使用“观察方向、语法形状、其他题材示例”三级，地图反馈只来自真实运行结果。

## 39 工具架 `rack_count`

目标：分两行打印工具总数，以及 needed 是否在 tools 中。不要只判断第一件。

说明：len(容器)返回条目数量；物件 in 容器得到 True 或 False，不返回位置。列表从 0 开始的下标与数量不同。

### 种子

```python
print(tools)
print(needed == tools)
```

### 参考解法

```python
print(len(tools))
print(needed in tools)
```

### 三组公开条件

```json
[
  {
    "label": "常用工具",
    "inputs": {
      "tools": [
        "扳手",
        "绳子",
        "灯"
      ],
      "needed": "绳子"
    }
  },
  {
    "label": "缺一盏灯",
    "inputs": {
      "tools": [
        "水壶"
      ],
      "needed": "灯"
    }
  },
  {
    "label": "空工具架",
    "inputs": {
      "tools": [],
      "needed": "锤子"
    }
  }
]
```

输出类型：text、text。文本行精确核对；集合行按设计中的受限集合语义核对。

预期输出由对应章节的 `expected_output(target, values)` 计算；执行验收须记录每组的预期与实际，不能只记录最终通过。

## 40 路段图板 `trail_cut`

目标：打印 stops 从 start 开始、到 stop 之前的切片列表。结果可以为空，终点超出长度时取到末尾。

说明：列表[start:stop]是切片：从 start 开始，停在 stop 之前，和 range 的终点不包含规则相同。省略 start 从头开始，省略 stop 到末尾。负下标从末尾计数：-1 是最后一项，-2 是倒数第二项，也能作切片端点。

### 种子

```python
print(stops[start])
```

### 参考解法

```python
print(stops[start:stop])
```

### 三组公开条件

```json
[
  {
    "label": "倒数一段",
    "inputs": {
      "stops": [
        "棚屋",
        "溪口",
        "石桥",
        "山坡",
        "营地"
      ],
      "start": -3,
      "stop": 4
    }
  },
  {
    "label": "走到尽头",
    "inputs": {
      "stops": [
        "林口",
        "湖边",
        "塔楼"
      ],
      "start": 1,
      "stop": 8
    }
  },
  {
    "label": "原地休整",
    "inputs": {
      "stops": [
        "营地",
        "果园"
      ],
      "start": 1,
      "stop": 1
    }
  }
]
```

输出类型：text。文本行精确核对；集合行按设计中的受限集合语义核对。

预期输出由对应章节的 `expected_output(target, values)` 计算；执行验收须记录每组的预期与实际，不能只记录最终通过。

## 41 日期木牌 `date_tag`

目标：第一行打印两位月份，第二行用负索引切片打印两位日号，保留前导 0；第三行用单个负索引打印最后一个字符。

说明：字符串也能用从 0 开始的下标和切片。负下标从末尾计数：-1 是最后一个字符，[-2:] 取得最后两个字符；切片不会改动原文字。

### 种子

```python
print(date_text[4:6])
print(date_text[8])
```

### 参考解法

```python
print(date_text[5:7])
print(date_text[-2:])
print(date_text[-1])
```

### 三组公开条件

```json
[
  {
    "label": "冬日修路",
    "inputs": {
      "date_text": "2026-12-07"
    }
  },
  {
    "label": "春日巡检",
    "inputs": {
      "date_text": "2027-03-19"
    }
  },
  {
    "label": "新年出发",
    "inputs": {
      "date_text": "2028-01-01"
    }
  }
]
```

输出类型：text、text、text。文本行精确核对；集合行按设计中的受限集合语义核对。

预期输出由对应章节的 `expected_output(target, values)` 计算；执行验收须记录每组的预期与实际，不能只记录最终通过。

## 42 留言板 `stock_note`

目标：打印一行“物品名：数量件”，使用现场的 item_name 和 quantity，包括库存为 0 的情况。

说明：f-string 是前面加 f 的引号文字。花括号里的表达式会求值，再转成文字放进句子；括号外的文字原样保留。

### 种子

```python
print(item_name + "：" + quantity + "件")
```

### 参考解法

```python
print(f"{item_name}：{quantity}件")
```

### 三组公开条件

```json
[
  {
    "label": "灯具上架",
    "inputs": {
      "item_name": "营灯",
      "quantity": 6
    }
  },
  {
    "label": "毯子用尽",
    "inputs": {
      "item_name": "毛毯",
      "quantity": 0
    }
  },
  {
    "label": "绳子补货",
    "inputs": {
      "item_name": "绳子",
      "quantity": 12
    }
  }
]
```

输出类型：text。文本行精确核对；集合行按设计中的受限集合语义核对。

预期输出由对应章节的 `expected_output(target, values)` 计算；执行验收须记录每组的预期与实际，不能只记录最终通过。

## 43 背包台 `pack_change`

目标：先加入 arrived，再移除一件 used，最后只打印修改后的 pack 列表。

说明：pack.append(x)在末尾加入一项，pack.remove(x)移除第一个匹配项。它们直接改动 pack，返回 None（没有结果值）；要查看背包，应在操作后打印 pack。本关 used 一定存在。

### 种子

```python
print(pack.append(arrived))
pack.remove(used)
```

### 参考解法

```python
pack.append(arrived)
pack.remove(used)
print(pack)
```

### 三组公开条件

```json
[
  {
    "label": "换一根绳子",
    "inputs": {
      "pack": [
        "绳子",
        "灯"
      ],
      "arrived": "水壶",
      "used": "绳子"
    }
  },
  {
    "label": "取走一件重物",
    "inputs": {
      "pack": [
        "石块"
      ],
      "arrived": "干粮",
      "used": "石块"
    }
  },
  {
    "label": "只用掉一份",
    "inputs": {
      "pack": [
        "干粮",
        "干粮",
        "毯子"
      ],
      "arrived": "灯",
      "used": "干粮"
    }
  }
]
```

输出类型：text。文本行精确核对；集合行按设计中的受限集合语义核对。

预期输出由对应章节的 `expected_output(target, values)` 计算；执行验收须记录每组的预期与实际，不能只记录最终通过。

## 44 挑货秤 `light_pick`

目标：第一行打印最轻的 take 件重量列表，第二行打印未改动的原 weights；take 为 0 时第一行是空列表。

说明：sorted(weights)返回从小到大排列的新列表，原 weights 不变。把新列表切片，再对照原清单。本关只讲 sorted；会原地改动列表的 sort 留到后续。

### 种子

```python
print(weights[:take])
print(weights)
```

### 参考解法

```python
ordered = sorted(weights)
print(ordered[:take])
print(weights)
```

### 三组公开条件

```json
[
  {
    "label": "长途轻装",
    "inputs": {
      "weights": [
        7,
        2,
        5,
        2
      ],
      "take": 2
    }
  },
  {
    "label": "全部带走",
    "inputs": {
      "weights": [
        9,
        1,
        4
      ],
      "take": 3
    }
  },
  {
    "label": "留在营地",
    "inputs": {
      "weights": [
        3,
        8,
        1
      ],
      "take": 0
    }
  }
]
```

输出类型：text、text。文本行精确核对；集合行按设计中的受限集合语义核对。

预期输出由对应章节的 `expected_output(target, values)` 计算；执行验收须记录每组的预期与实际，不能只记录最终通过。

## 45 坐标石 `waypoint`

目标：创建元组 pair，第一行打印整个坐标元组，第二行打印第一项 east。

说明：用 (east, north) 创建两个条目的元组，用 pair[0] 读取第一项。打印时元组用圆括号，列表用方括号；这里先创建和读取，改道时再处理不可变性。

### 种子

```python
pair = [east, north]
print(pair)
print(pair[0])
```

### 参考解法

```python
pair = (east, north)
print(pair)
print(pair[0])
```

### 三组公开条件

```json
[
  {
    "label": "石桥坐标",
    "inputs": {
      "east": 3,
      "north": 8
    }
  },
  {
    "label": "溪口坐标",
    "inputs": {
      "east": -2,
      "north": 5
    }
  },
  {
    "label": "营地原点",
    "inputs": {
      "east": 0,
      "north": 0
    }
  }
]
```

输出类型：text、text。文本行精确核对；集合行按设计中的受限集合语义核对。

预期输出由对应章节的 `expected_output(target, values)` 计算；执行验收须记录每组的预期与实际，不能只记录最终通过。

## 46 路线档案柜 `route_check`

目标：把 stops 转成元组 route，依次打印长度、needed 是否在内，以及最后至多两项组成的元组。

说明：tuple(stops)把列表转换成元组；空列表得到 ()。[-2:] 在少于两项时取已有的全部条目，不会补项。

### 种子

```python
route = stops
print(len(route))
print(needed in route)
print(route[-2:])
```

### 参考解法

```python
route = tuple(stops)
print(len(route))
print(needed in route)
print(route[-2:])
```

### 三组公开条件

```json
[
  {
    "label": "三站路线",
    "inputs": {
      "stops": [
        "溪口",
        "石桥",
        "山坡"
      ],
      "needed": "石桥"
    }
  },
  {
    "label": "单站路线",
    "inputs": {
      "stops": [
        "营地"
      ],
      "needed": "塔楼"
    }
  },
  {
    "label": "尚未排路",
    "inputs": {
      "stops": [],
      "needed": "湖边"
    }
  }
]
```

输出类型：text、text、text。文本行精确核对；集合行按设计中的受限集合语义核对。

预期输出由对应章节的 `expected_output(target, values)` 计算；执行验收须记录每组的预期与实际，不能只记录最终通过。

## 47 接驳路牌 `route_join`

目标：第一行打印接上 branch 的新路线元组，第二行打印未改变的原 route。

说明：元组 + 元组得到新的元组。(branch,) 是只有一项的元组，逗号不能省；(branch) 仍只是原来的文字。

### 种子

```python
route = tuple(stops)
print(route + (branch))
print(route)
```

### 参考解法

```python
route = tuple(stops)
print(route + (branch,))
print(route)
```

### 三组公开条件

```json
[
  {
    "label": "接到湖边",
    "inputs": {
      "stops": [
        "营地",
        "石桥"
      ],
      "branch": "湖边"
    }
  },
  {
    "label": "从单站延伸",
    "inputs": {
      "stops": [
        "塔楼"
      ],
      "branch": "山坡"
    }
  },
  {
    "label": "第一条支线",
    "inputs": {
      "stops": [],
      "branch": "溪口"
    }
  }
]
```

输出类型：text、text。文本行精确核对；集合行按设计中的受限集合语义核对。

预期输出由对应章节的 `expected_output(target, values)` 计算；执行验收须记录每组的预期与实际，不能只记录最终通过。

## 48 值班表 `shift_swap`

目标：保留两行初始赋值，用一次解包赋值交换 lead 和 scout，再分两行打印交换后的名字。

说明：逗号可以把多个值打包成元组，也能按相同数量解包到多个变量。a, b = b, a 先求右边两个旧值，再赋给左边，因此能交换。

### 种子

```python
lead = first_name
scout = second_name
lead = scout
scout = lead
print(lead)
print(scout)
```

### 参考解法

```python
lead = first_name
scout = second_name
lead, scout = scout, lead
print(lead)
print(scout)
```

### 三组公开条件

```json
[
  {
    "label": "晨间换班",
    "inputs": {
      "first_name": "阿青",
      "second_name": "小河"
    }
  },
  {
    "label": "夜间换班",
    "inputs": {
      "first_name": "林叔",
      "second_name": "小灯"
    }
  },
  {
    "label": "雨天换班",
    "inputs": {
      "first_name": "小月",
      "second_name": "石头"
    }
  }
]
```

输出类型：text、text。文本行精确核对；集合行按设计中的受限集合语义核对。

预期输出由对应章节的 `expected_output(target, values)` 计算；执行验收须记录每组的预期与实际，不能只记录最终通过。

## 49 改道草稿台 `draft_route`

目标：把 route 转成列表 draft，替换 change_index 对应站点。第一行打印草稿列表，第二行打印未改动的原元组。

说明：元组的条目不能重新赋值。list(route)创建可修改的列表草稿；这里的条目都是文字，改 draft 的一项不会改动 route。

### 种子

```python
route = tuple(stops)
route[change_index] = replacement
print(route)
print(route)
```

### 参考解法

```python
route = tuple(stops)
draft = list(route)
draft[change_index] = replacement
print(draft)
print(route)
```

### 三组公开条件

```json
[
  {
    "label": "绕开石桥",
    "inputs": {
      "stops": [
        "营地",
        "石桥",
        "山坡"
      ],
      "change_index": 1,
      "replacement": "木桥"
    }
  },
  {
    "label": "另选起点",
    "inputs": {
      "stops": [
        "溪口"
      ],
      "change_index": 0,
      "replacement": "湖边"
    }
  },
  {
    "label": "换一个终点",
    "inputs": {
      "stops": [
        "塔楼",
        "果园",
        "营地"
      ],
      "change_index": 2,
      "replacement": "温室"
    }
  }
]
```

输出类型：text、text。文本行精确核对；集合行按设计中的受限集合语义核对。

预期输出由对应章节的 `expected_output(target, values)` 计算；执行验收须记录每组的预期与实际，不能只记录最终通过。

## 50 标签筐 `unique_tags`

目标：把 labels 转成集合 tags，依次打印集合、种类数、wanted 是否在集合中；空列表应得到 set()、0 和 False。

说明：set(labels)创建不重复的集合。集合没有固定顺序，不能按下标读取；空集合写 set()，{} 是空字典。打印顺序可能每次不同，内容相同就算符合。第十一章的 in 也能用于集合，仍按内容判断是否存在。

### 种子

```python
tags = labels
print(tags)
print(len(tags))
print(wanted in tags)
```

### 参考解法

```python
tags = set(labels)
print(tags)
print(len(tags))
print(wanted in tags)
```

### 三组公开条件

```json
[
  {
    "label": "重复到货",
    "inputs": {
      "labels": [
        "绳子",
        "灯",
        "绳子"
      ],
      "wanted": "绳子"
    }
  },
  {
    "label": "不同种类",
    "inputs": {
      "labels": [
        "水壶",
        "毯子",
        "干粮"
      ],
      "wanted": "灯"
    }
  },
  {
    "label": "空标签筐",
    "inputs": {
      "labels": [],
      "wanted": "灯"
    }
  }
]
```

输出类型：set、text、text。文本行精确核对；集合行按设计中的受限集合语义核对。

预期输出由对应章节的 `expected_output(target, values)` 计算；执行验收须记录每组的预期与实际，不能只记录最终通过。

## 51 到货台 `arrival_log`

目标：从 stock 建集合，加入 single，再把 batch 中的每种物品加入，最后只打印集合。

说明：add(value)加入一项；update(items)逐项加入列表中的内容。列表本身不能作为集合元素，add(batch) 会报 TypeError；这批标签都使用文字。

### 种子

```python
tags = set(stock)
tags.add(single)
tags.add(batch)
print(tags)
```

### 参考解法

```python
tags = set(stock)
tags.add(single)
tags.update(batch)
print(tags)
```

### 三组公开条件

```json
[
  {
    "label": "混合到货",
    "inputs": {
      "stock": [
        "灯"
      ],
      "single": "绳子",
      "batch": [
        "毯子",
        "灯",
        "毯子"
      ]
    }
  },
  {
    "label": "第一批物资",
    "inputs": {
      "stock": [],
      "single": "水壶",
      "batch": [
        "干粮"
      ]
    }
  },
  {
    "label": "重复送达",
    "inputs": {
      "stock": [
        "灯",
        "绳子"
      ],
      "single": "灯",
      "batch": []
    }
  }
]
```

输出类型：set。文本行精确核对；集合行按设计中的受限集合语义核对。

预期输出由对应章节的 `expected_output(target, values)` 计算；执行验收须记录每组的预期与实际，不能只记录最终通过。

## 52 出库台 `checkout_log`

目标：对一定存在的 sent 用 remove，对可能缺少的 optional 用 discard，最后打印集合；可能为空。

说明：remove(x)要求 x 存在，否则报 KeyError；discard(x)在缺少 x 时也能继续。两者都改动原集合，返回 None。

### 种子

```python
tags = set(stock)
tags.remove(sent)
tags.remove(optional)
print(tags)
```

### 参考解法

```python
tags = set(stock)
tags.remove(sent)
tags.discard(optional)
print(tags)
```

### 三组公开条件

```json
[
  {
    "label": "缺少备用毯子",
    "inputs": {
      "stock": [
        "绳子",
        "灯"
      ],
      "sent": "绳子",
      "optional": "毯子"
    }
  },
  {
    "label": "发出最后一件",
    "inputs": {
      "stock": [
        "水壶"
      ],
      "sent": "水壶",
      "optional": "杯子"
    }
  },
  {
    "label": "两种都发出",
    "inputs": {
      "stock": [
        "灯",
        "毯子"
      ],
      "sent": "灯",
      "optional": "毯子"
    }
  }
]
```

输出类型：set。文本行精确核对；集合行按设计中的受限集合语义核对。

预期输出由对应章节的 `expected_output(target, values)` 计算；执行验收须记录每组的预期与实际，不能只记录最终通过。

## 53 合单桌 `shared_needs`

目标：第一行打印两队需求的并集，第二行打印交集。第二组没有共同项，交集必须打印 set()。

说明：a | b 是并集：任一边有就保留；a & b 是交集：两边都有才保留。结果仍是集合，不代表固定排列。

### 种子

```python
left = set(team_a)
right = set(team_b)
print(left)
print(right)
```

### 参考解法

```python
left = set(team_a)
right = set(team_b)
print(left | right)
print(left & right)
```

### 三组公开条件

```json
[
  {
    "label": "共同需要灯",
    "inputs": {
      "team_a": [
        "绳子",
        "灯"
      ],
      "team_b": [
        "灯",
        "毯子"
      ]
    }
  },
  {
    "label": "两队不同",
    "inputs": {
      "team_a": [
        "水壶"
      ],
      "team_b": [
        "干粮"
      ]
    }
  },
  {
    "label": "一队暂不出发",
    "inputs": {
      "team_a": [],
      "team_b": [
        "灯",
        "灯"
      ]
    }
  }
]
```

输出类型：set、set。文本行精确核对；集合行按设计中的受限集合语义核对。

预期输出由对应章节的 `expected_output(target, values)` 计算；执行验收须记录每组的预期与实际，不能只记录最终通过。

## 54 对照架 `gap_check`

目标：第一行打印 needed 相对 available 的缺口，第二行打印双方独有项。两份清单相同时两行都是 set()。

说明：a - b 是差集，只保留 a 中有而 b 中没有的元素；a ^ b 是对称差，保留只出现在其中一边的元素。差集的左右顺序会影响结果。

### 种子

```python
left = set(needed)
right = set(available)
print(right - left)
print(left & right)
```

### 参考解法

```python
left = set(needed)
right = set(available)
print(left - right)
print(left ^ right)
```

### 三组公开条件

```json
[
  {
    "label": "少毯子多水壶",
    "inputs": {
      "needed": [
        "灯",
        "毯子"
      ],
      "available": [
        "灯",
        "水壶"
      ]
    }
  },
  {
    "label": "清单一致",
    "inputs": {
      "needed": [
        "绳子"
      ],
      "available": [
        "绳子"
      ]
    }
  },
  {
    "label": "现有架子为空",
    "inputs": {
      "needed": [
        "干粮",
        "灯"
      ],
      "available": []
    }
  }
]
```

输出类型：set、set。文本行精确核对；集合行按设计中的受限集合语义核对。

预期输出由对应章节的 `expected_output(target, values)` 计算；执行验收须记录每组的预期与实际，不能只记录最终通过。

## 55 远行配货站 `expedition_kit`

目标：分四行打印：需求是否是库存子集、库存是否是需求超集、库存是否与禁带集合无交集、需求缺口集合。前两行含义相同，应得到相同布尔值。

说明：needs <= stock 判断需求是否为库存的子集；stock >= needs 是反向的超集判断，两者都允许相等。stock.isdisjoint(banned) 判断有没有共同项，没有时才是 True；空需求总是子集。

### 种子

```python
stock = set(available)
needs = set(required)
banned = set(forbidden)
print(needs == stock)
print(stock == needs)
print(stock in banned)
print(stock - needs)
```

### 参考解法

```python
stock = set(available)
needs = set(required)
banned = set(forbidden)
print(needs <= stock)
print(stock >= needs)
print(stock.isdisjoint(banned))
print(needs - stock)
```

### 三组公开条件

```json
[
  {
    "label": "充足且安全",
    "inputs": {
      "available": [
        "灯",
        "绳子",
        "毯子"
      ],
      "required": [
        "灯",
        "绳子"
      ],
      "forbidden": [
        "燃油"
      ]
    }
  },
  {
    "label": "缺粮且有禁带",
    "inputs": {
      "available": [
        "灯",
        "燃油"
      ],
      "required": [
        "灯",
        "干粮"
      ],
      "forbidden": [
        "燃油"
      ]
    }
  },
  {
    "label": "空需求休整",
    "inputs": {
      "available": [],
      "required": [],
      "forbidden": [
        "燃油"
      ]
    }
  }
]
```

输出类型：text、text、text、set。文本行精确核对；集合行按设计中的受限集合语义核对。

预期输出由对应章节的 `expected_output(target, values)` 计算；执行验收须记录每组的预期与实际，不能只记录最终通过。
