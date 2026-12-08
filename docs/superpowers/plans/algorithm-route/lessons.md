# 算法前置补课与算法课例

本稿由实际课程定义、参考解法和公开条件导出。参考解法只用于维护与验收，不随玩家课程目录下发。算法额外记账，不计入原教程覆盖分母。

## 回到基础工位

### 56 · 类型铭牌（type_desk）

目标：分两行打印value和items的类型；在代码中保留一行说明性注释。

线索：type(value)返回类型，打印后会看到class标记。#后是给人看的注释，不参与计算；文字数字和数字不是同一种类型。

前置：light_pick

教材入口：Chinese/02_variables_builtin_functions.md

语法卡：

type(value)返回类型，打印后会看到class标记。#后是给人看的注释，不参与计算；文字数字和数字不是同一种类型。

```python
# 说明
type(value)
```

三级提示：

1. 第一组的12带引号，第二组没有；打印它们的值容易看错。
2. 语法形状：# 说明
type(value)
3. 另一个题材的例子：
name = "松林"
print(type(name))

种子代码：

```python
print(value)
print(items)
```

参考解法：

```python
# 先读铭牌，再决定用什么工具
print(type(value))
print(type(items))
```

全部公开条件与预期：

1. 日常记录

```json
{"value": "12", "items": ["灯"]}
```

```text
<class 'str'>
<class 'list'>
```

2. 另一份记录

```json
{"value": 12, "items": []}
```

```text
<class 'int'>
<class 'list'>
```

3. 边界记录

```json
{"value": true, "items": [1, 2]}
```

```text
<class 'bool'>
<class 'list'>
```

### 57 · 读数转接器（cast_labels）

目标：分两行打印count_text转成整数、weight_text转成小数后的值。

线索：int(text)把整数文字转成整数；float(text)保留小数。只有格式有效的数字文字才能转换，本关输入均有效。

前置：type_desk

教材入口：Chinese/02_variables_builtin_functions.md

语法卡：

int(text)把整数文字转成整数；float(text)保留小数。只有格式有效的数字文字才能转换，本关输入均有效。

```python
int(text) / float(text)
```

三级提示：

1. 原样打印会让第一行的错误暂时藏起来；第二行的0.0能帮助核对类型。
2. 语法形状：int(text) / float(text)
3. 另一个题材的例子：
age = "7"
height = "1.25"
print(int(age) + 1)
print(float(height) * 2)

种子代码：

```python
print(count_text)
print(weight_text)
```

参考解法：

```python
print(int(count_text))
print(float(weight_text))
```

全部公开条件与预期：

1. 日常记录

```json
{"count_text": "12", "weight_text": "2.5"}
```

```text
12
2.5
```

2. 另一份记录

```json
{"count_text": "-3", "weight_text": "0.75"}
```

```text
-3
0.75
```

3. 边界记录

```json
{"count_text": "0", "weight_text": "0.0"}
```

```text
0
0.0
```

### 58 · 标记转接器（truth_labels）

目标：第一行打印count的文字表示，第二行打印items的真假值。

线索：str(value)得到文字表示；bool(value)得到真假。空列表为False，非空列表为True，不看里面的数字是不是0。

前置：cast_labels

教材入口：Chinese/02_variables_builtin_functions.md

语法卡：

str(value)得到文字表示；bool(value)得到真假。空列表为False，非空列表为True，不看里面的数字是不是0。

```python
str(value) / bool(values)
```

三级提示：

1. 装着0的盒子仍然不是空盒子。
2. 语法形状：str(value) / bool(values)
3. 另一个题材的例子：
print(str(25))
print(bool([False]))
print(bool([]))

种子代码：

```python
print(count)
print(items)
```

参考解法：

```python
print(str(count))
print(bool(items))
```

全部公开条件与预期：

1. 日常记录

```json
{"count": 3, "items": [0]}
```

```text
3
True
```

2. 另一份记录

```json
{"count": -2, "items": ["灯"]}
```

```text
-2
True
```

3. 边界记录

```json
{"count": 0, "items": []}
```

```text
0
False
```

### 59 · 分配量尺（share_measure）

目标：把total平均分给people，只打印保留两位小数后的数值，不补末尾的0。

线索：/做普通除法，可能得到小数；round(value, 2)返回保留两位小数的数值，不负责补齐显示宽度。人数始终大于0。

前置：truth_labels

教材入口：Chinese/02_variables_builtin_functions.md

语法卡：

/做普通除法，可能得到小数；round(value, 2)返回保留两位小数的数值，不负责补齐显示宽度。人数始终大于0。

```python
round(amount / count, 2)
```

三级提示：

1. 10分给3人不该只剩3；7分给2人也不是3。
2. 语法形状：round(amount / count, 2)
3. 另一个题材的例子：
print(round(5 / 4, 2))

种子代码：

```python
print(total // people)
```

参考解法：

```python
print(round(total / people, 2))
```

全部公开条件与预期：

1. 日常记录

```json
{"total": 10, "people": 3}
```

```text
3.33
```

2. 另一份记录

```json
{"total": 7, "people": 2}
```

```text
3.5
```

3. 边界记录

```json
{"total": 0, "people": 4}
```

```text
0.0
```

## 量具与计数台

### 60 · 整箱计数台（crate_divide）

目标：分两行打印total能装多少整箱，以及还剩多少件；箱容量size大于0。

线索：//给出向下取整的商，%给出余数。本关数量非负；total = 商 × size + 余数，余数小于size。

前置：share_measure

教材入口：Chinese/03_operators.md

语法卡：

//给出向下取整的商，%给出余数。本关数量非负；total = 商 × size + 余数，余数小于size。

```python
amount // size / amount % size
```

三级提示：

1. 整除的一组余数应为0，空库存的整箱数也为0。
2. 语法形状：amount // size / amount % size
3. 另一个题材的例子：
print(17 // 5)
print(17 % 5)

种子代码：

```python
print(total / size)
print(size)
```

参考解法：

```python
print(total // size)
print(total % size)
```

全部公开条件与预期：

1. 日常记录

```json
{"total": 14, "size": 4}
```

```text
3
2
```

2. 另一份记录

```json
{"total": 12, "size": 3}
```

```text
4
0
```

3. 边界记录

```json
{"total": 0, "size": 5}
```

```text
0
0
```

### 61 · 能量校准盘（power_check）

目标：分两行打印base的exponent次方，以及offset到0的距离。

线索：**是乘方；abs(value)返回绝对值，距离不会为负。这里指数非负，不用^表示乘方。

前置：crate_divide

教材入口：Chinese/03_operators.md

语法卡：

**是乘方；abs(value)返回绝对值，距离不会为负。这里指数非负，不用^表示乘方。

```python
base ** power / abs(delta)
```

三级提示：

1. 指数为0时结果不是0；负偏移的距离也不该是负数。
2. 语法形状：base ** power / abs(delta)
3. 另一个题材的例子：
print(5 ** 2)
print(abs(-7))

种子代码：

```python
print(base * exponent)
print(offset)
```

参考解法：

```python
print(base ** exponent)
print(abs(offset))
```

全部公开条件与预期：

1. 日常记录

```json
{"base": 2, "exponent": 3, "offset": -4}
```

```text
8
4
```

2. 另一份记录

```json
{"base": -2, "exponent": 2, "offset": 5}
```

```text
4
5
```

3. 边界记录

```json
{"base": 3, "exponent": 0, "offset": 0}
```

```text
1
0
```

### 62 · 电量接线台（charge_update）

目标：先把gain加到charge，再把更新后的charge乘以multiplier，最后打印charge；使用+=和*=。

线索：x += amount相当于x = x + amount；x *= factor继续更新同一个变量。顺序不同，结果可能不同。

前置：power_check

教材入口：Chinese/03_operators.md

语法卡：

x += amount相当于x = x + amount；x *= factor继续更新同一个变量。顺序不同，结果可能不同。

```python
value += amount
value *= factor
```

三级提示：

1. 先补充再翻倍，不等于先翻倍再补充。
2. 语法形状：value += amount
value *= factor
3. 另一个题材的例子：
score = 4
score += 3
score *= 2
print(score)

种子代码：

```python
charge += gain
print(charge)
```

参考解法：

```python
charge += gain
charge *= multiplier
print(charge)
```

全部公开条件与预期：

1. 日常记录

```json
{"charge": 3, "gain": 2, "multiplier": 4}
```

```text
20
```

2. 另一份记录

```json
{"charge": 0, "gain": 5, "multiplier": 2}
```

```text
10
```

3. 边界记录

```json
{"charge": 7, "gain": 0, "multiplier": 1}
```

```text
7
```

### 63 · 巡检汇总台（daily_total）

目标：分两行打印readings的总和、最大值与最小值之差。清单保证非空。

线索：sum(values)累计所有数值；max和min读取两端。总和描述整体，最大值减最小值描述跨度。

前置：charge_update

教材入口：Chinese/03_operators.md

语法卡：

sum(values)累计所有数值；max和min读取两端。总和描述整体，最大值减最小值描述跨度。

```python
sum(values) / max(values) - min(values)
```

三级提示：

1. 单个读数的跨度是0；有负数时总和也可能为0。
2. 语法形状：sum(values) / max(values) - min(values)
3. 另一个题材的例子：
rain = [1, 3, 2]
print(sum(rain))
print(max(rain) - min(rain))

种子代码：

```python
print(len(readings))
print(max(readings))
```

参考解法：

```python
print(sum(readings))
print(max(readings) - min(readings))
```

全部公开条件与预期：

1. 日常记录

```json
{"readings": [2, 4, 6]}
```

```text
12
4
```

2. 另一份记录

```json
{"readings": [-3, 1, 2]}
```

```text
0
5
```

3. 边界记录

```json
{"readings": [5]}
```

```text
5
0
```

## 岔路上的判断

### 64 · 三色温标（weather_branch）

目标：temperature低于0打印结冰，低于20但不低于0打印凉爽，其他打印温暖。只输出一行。

线索：elif是前一个if未成立时才检查的分支。一条if/elif/else链只执行其中一块；注意0和20的边界。

前置：daily_total、shade

教材入口：Chinese/09_conditionals.md

语法卡：

elif是前一个if未成立时才检查的分支。一条if/elif/else链只执行其中一块；注意0和20的边界。

```python
if 条件:
    ...
elif 另一条件:
    ...
else:
    ...
```

三级提示：

1. 两个独立if可能对同一个温度打印两次。
2. 语法形状：if 条件:
    ...
elif 另一条件:
    ...
else:
    ...
3. 另一个题材的例子：
score = 75
if score < 60:
    print("补练")
elif score < 90:
    print("通过")
else:
    print("熟练")

种子代码：

```python
if temperature < 20:
    print("凉爽")
else:
    print("温暖")
```

参考解法：

```python
if temperature < 0:
    print("结冰")
elif temperature < 20:
    print("凉爽")
else:
    print("温暖")
```

全部公开条件与预期：

1. 日常记录

```json
{"temperature": -2}
```

```text
结冰
```

2. 另一份记录

```json
{"temperature": 0}
```

```text
凉爽
```

3. 边界记录

```json
{"temperature": 20}
```

```text
温暖
```

### 65 · 出发门闩（gate_logic）

目标：ready为真且raining为假时打印出发，否则打印等待。用and和not表达。

线索：and要求两边都成立；not反转真假。准备好和没有下雨必须同时满足。

前置：weather_branch

教材入口：Chinese/09_conditionals.md

语法卡：

and要求两边都成立；not反转真假。准备好和没有下雨必须同时满足。

```python
condition_a and not condition_b
```

三级提示：

1. 第二组已经准备好，但仍然下雨。
2. 语法形状：condition_a and not condition_b
3. 另一个题材的例子：
charged = True
broken = False
print(charged and not broken)

种子代码：

```python
if ready:
    print("出发")
else:
    print("等待")
```

参考解法：

```python
if ready and not raining:
    print("出发")
else:
    print("等待")
```

全部公开条件与预期：

1. 日常记录

```json
{"ready": true, "raining": false}
```

```text
出发
```

2. 另一份记录

```json
{"ready": true, "raining": true}
```

```text
等待
```

3. 边界记录

```json
{"ready": false, "raining": false}
```

```text
等待
```

### 66 · 双路警铃（warning_logic）

目标：smoke或alarm任意一个为真打印巡检，两个都为假才打印安静。

线索：or只需一边成立。它不同于and；把三个条件组逐一代入会看出差别。

前置：gate_logic

教材入口：Chinese/09_conditionals.md

语法卡：

or只需一边成立。它不同于and；把三个条件组逐一代入会看出差别。

```python
condition_a or condition_b
```

三级提示：

1. 两种警报只响一种，也不能漏掉。
2. 语法形状：condition_a or condition_b
3. 另一个题材的例子：
door_open = False
window_open = True
print(door_open or window_open)

种子代码：

```python
if smoke and alarm:
    print("巡检")
else:
    print("安静")
```

参考解法：

```python
if smoke or alarm:
    print("巡检")
else:
    print("安静")
```

全部公开条件与预期：

1. 日常记录

```json
{"smoke": true, "alarm": false}
```

```text
巡检
```

2. 另一份记录

```json
{"smoke": false, "alarm": true}
```

```text
巡检
```

3. 边界记录

```json
{"smoke": false, "alarm": false}
```

```text
安静
```

### 67 · 雨棚路牌（route_choice）

目标：下雨时，有棚covered打印室内，无棚打印等待；不下雨打印山路。第二行fuel至少5打印够用，否则补给。

线索：缩进的if可以放在另一个if里面，表示先作一层决定。a if condition else b是有返回值的条件表达式，用于简短的二选一。

前置：warning_logic

教材入口：Chinese/09_conditionals.md

语法卡：

缩进的if可以放在另一个if里面，表示先作一层决定。a if condition else b是有返回值的条件表达式，用于简短的二选一。

```python
if 外层条件:
    if 内层条件:
        ...
value_a if condition else value_b
```

三级提示：

1. 雨棚只在下雨后才影响路线，燃料说明仍要单独输出。
2. 语法形状：if 外层条件:
    if 内层条件:
        ...
value_a if condition else value_b
3. 另一个题材的例子：
score = 3
print("长线" if score > 4 else "短线")

种子代码：

```python
print("山路")
print(fuel)
```

参考解法：

```python
if raining:
    if covered:
        print("室内")
    else:
        print("等待")
else:
    print("山路")
print("够用" if fuel >= 5 else "补给")
```

全部公开条件与预期：

1. 日常记录

```json
{"raining": true, "covered": true, "fuel": 5}
```

```text
室内
够用
```

2. 另一份记录

```json
{"raining": true, "covered": false, "fuel": 2}
```

```text
等待
补给
```

3. 边界记录

```json
{"raining": false, "covered": false, "fuel": 8}
```

```text
山路
够用
```

## 巡检调度台

### 68 · 位置刻度尺（index_route）

目标：用range(len(items))依次打印下标与对应条目，以空格分隔；空清单没有输出。

线索：len(items)给出长度，range(length)从0到length之前。items[i]读取该位置；最后一个合法下标是长度减1。

前置：route_choice、shift_swap、parts_cost

教材入口：Chinese/10_loops.md

语法卡：

len(items)给出长度，range(length)从0到length之前。items[i]读取该位置；最后一个合法下标是长度减1。

```python
for i in range(len(values)):
    print(i, values[i])
```

三级提示：

1. 从1开始会漏掉第一项，也可能访问到不存在的位置。
2. 语法形状：for i in range(len(values)):
    print(i, values[i])
3. 另一个题材的例子：
letters = ["甲", "乙"]
for n in range(len(letters)):
    print(n, letters[n])

种子代码：

```python
for item in items:
    print(item)
```

参考解法：

```python
for i in range(len(items)):
    print(i, items[i])
```

全部公开条件与预期：

1. 日常记录

```json
{"items": ["门", "桥", "塔"]}
```

```text
0 门
1 桥
2 塔
```

2. 另一份记录

```json
{"items": ["树"]}
```

```text
0 树
```

3. 边界记录

```json
{"items": []}
```

```text
（无输出）
```

### 69 · 并排行程表（paired_route）

目标：把names与counts按位置配对，再从1开始编号；每行打印编号、名字和数量。长度不同时以较短清单为准。

线索：zip把多张清单按位置配对，到最短清单结束。enumerate(pairs, 1)同时给出从1开始的编号；可用嵌套解包接住一对值。

前置：index_route

教材入口：Chinese/10_loops.md

语法卡：

zip把多张清单按位置配对，到最短清单结束。enumerate(pairs, 1)同时给出从1开始的编号；可用嵌套解包接住一对值。

```python
for number, (key, value) in enumerate(zip(keys, values), 1):
    ...
```

三级提示：

1. 第三组没有记录，第二组多出来的名字也不该被猜一个数量。
2. 语法形状：for number, (key, value) in enumerate(zip(keys, values), 1):
    ...
3. 另一个题材的例子：
for n, (city, rain) in enumerate(zip(["北", "南"], [1, 4]), 1):
    print(n, city, rain)

种子代码：

```python
for name in names:
    print(name)
```

参考解法：

```python
for number, (name, count) in enumerate(zip(names, counts), 1):
    print(number, name, count)
```

全部公开条件与预期：

1. 日常记录

```json
{"names": ["桥", "塔"], "counts": [2, 5]}
```

```text
1 桥 2
2 塔 5
```

2. 另一份记录

```json
{"names": ["门", "树"], "counts": [3]}
```

```text
1 门 3
```

3. 边界记录

```json
{"names": [], "counts": []}
```

```text
（无输出）
```

### 70 · 暂停检修牌（skip_stops）

目标：stops中只打印正数；遇到0先用pass保留检修占位，再用continue跳过非正数。

线索：pass什么也不做，只让暂未填写的代码块保持合法。continue立刻跳到下一轮；它和结束整个循环的break不同。

前置：paired_route

教材入口：Chinese/10_loops.md

语法卡：

pass什么也不做，只让暂未填写的代码块保持合法。continue立刻跳到下一轮；它和结束整个循环的break不同。

```python
if placeholder:
    pass
if should_skip:
    continue
```

三级提示：

1. 非正数后面可能还有正常站点，不能把整段巡检结束。
2. 语法形状：if placeholder:
    pass
if should_skip:
    continue
3. 另一个题材的例子：
for value in [4, -1, 6]:
    if value < 0:
        continue
    print(value)

种子代码：

```python
for stop in stops:
    print(stop)
```

参考解法：

```python
for stop in stops:
    if stop == 0:
        pass
    if stop <= 0:
        continue
    print(stop)
```

全部公开条件与预期：

1. 日常记录

```json
{"stops": [1, -1, 2, 0]}
```

```text
1
2
```

2. 另一份记录

```json
{"stops": [0, -2]}
```

```text
（无输出）
```

3. 边界记录

```json
{"stops": [3]}
```

```text
3
```

### 71 · 找到即停旗（first_marker）

目标：打印items里wanted第一次出现的下标，找到后break；如果整轮未找到，用循环else打印-1。

线索：break结束最近一层循环；for的else仅在没有被break打断时执行，包括空列表。循环else与if的else不要混淆。

前置：skip_stops

教材入口：Chinese/10_loops.md

语法卡：

break结束最近一层循环；for的else仅在没有被break打断时执行，包括空列表。循环else与if的else不要混淆。

```python
for item in values:
    if condition:
        break
else:
    ...
```

三级提示：

1. 有重复目标时只打印第一次；空清单也要说明没有找到。
2. 语法形状：for item in values:
    if condition:
        break
else:
    ...
3. 另一个题材的例子：
for number in [3, 7]:
    if number == 7:
        print("到了")
        break
else:
    print("未到")

种子代码：

```python
for i in range(len(items)):
    if items[i] == wanted:
        print(i)
```

参考解法：

```python
for i in range(len(items)):
    if items[i] == wanted:
        print(i)
        break
else:
    print(-1)
```

全部公开条件与预期：

1. 日常记录

```json
{"items": [3, 2, 2], "wanted": 2}
```

```text
1
```

2. 另一份记录

```json
{"items": [1, 3], "wanted": 8}
```

```text
-1
```

3. 边界记录

```json
{"items": [], "wanted": 1}
```

```text
-1
```

## 巡检工具架

### 72 · 方格巡检区（grid_patrol）

目标：按行优先打印rows×columns的坐标，格式为行号:列号，从0开始；任一维为0则没有输出。

线索：外层循环每走到一行，内层循环都完整走过列。内层用自己的变量，不要覆盖行号。

前置：first_marker

教材入口：Chinese/10_loops.md

语法卡：

外层循环每走到一行，内层循环都完整走过列。内层用自己的变量，不要覆盖行号。

```python
for row in range(height):
    for column in range(width):
        ...
```

三级提示：

1. 两行三列应产生六个位置，而不是两个。
2. 语法形状：for row in range(height):
    for column in range(width):
        ...
3. 另一个题材的例子：
for floor in range(2):
    for room in range(2):
        print(f"{floor}-{room}")

种子代码：

```python
for row in range(rows):
    print(row, columns)
```

参考解法：

```python
for row in range(rows):
    for column in range(columns):
        print(f"{row}:{column}")
```

全部公开条件与预期：

1. 日常记录

```json
{"rows": 2, "columns": 3}
```

```text
0:0
0:1
0:2
1:0
1:1
1:2
```

2. 另一份记录

```json
{"rows": 1, "columns": 2}
```

```text
0:0
0:1
```

3. 边界记录

```json
{"rows": 0, "columns": 3}
```

```text
（无输出）
```

### 73 · 换位轨道（swap_posts）

目标：先用list(items)建副本，交换副本的a、b位置；分两行打印副本和原items。

线索：左侧可以是两个列表位置；右侧先取出原来的两个值，再一起赋给左侧。先复制，才能保留原清单。

前置：grid_patrol

教材入口：Chinese/10_loops.md

语法卡：

左侧可以是两个列表位置；右侧先取出原来的两个值，再一起赋给左侧。先复制，才能保留原清单。

```python
copy = list(values)
copy[left], copy[right] = copy[right], copy[left]
```

三级提示：

1. 分两次直接覆盖会丢掉其中一个旧值；同一位置交换应保持不变。
2. 语法形状：copy = list(values)
copy[left], copy[right] = copy[right], copy[left]
3. 另一个题材的例子：
seats = [10, 20]
seats[0], seats[1] = seats[1], seats[0]
print(seats)

种子代码：

```python
work = list(items)
work[a] = work[b]
print(work)
print(items)
```

参考解法：

```python
work = list(items)
work[a], work[b] = work[b], work[a]
print(work)
print(items)
```

全部公开条件与预期：

1. 日常记录

```json
{"items": [3, 1, 2], "a": 0, "b": 2}
```

```text
[2, 1, 3]
[3, 1, 2]
```

2. 另一份记录

```json
{"items": [4, 4], "a": 0, "b": 1}
```

```text
[4, 4]
[4, 4]
```

3. 边界记录

```json
{"items": [1, 2], "a": 1, "b": 1}
```

```text
[1, 2]
[1, 2]
```

### 74 · 及时返回哨（rescue_return）

目标：定义first_ready(values, limit)，返回首个至少为limit的值，找不到返回-1；调用它处理items与threshold并打印。

线索：return结束整个函数，不只结束这一轮循环。没有命中时的return应放在循环外，否则还没检查后续条目就退出了。

前置：swap_posts

教材入口：Chinese/10_loops.md

语法卡：

return结束整个函数，不只结束这一轮循环。没有命中时的return应放在循环外，否则还没检查后续条目就退出了。

```python
def find(values):
    for value in values:
        if condition:
            return value
    return fallback
```

三级提示：

1. 第一项不合格，不代表后面的项也不合格。
2. 语法形状：def find(values):
    for value in values:
        if condition:
            return value
    return fallback
3. 另一个题材的例子：
def first_even(values):
    for value in values:
        if value % 2 == 0:
            return value
    return -1
print(first_even([3, 6, 8]))

种子代码：

```python
def first_ready(values, limit):
    for value in values:
        return -1
    return -1
print(first_ready(items, threshold))
```

参考解法：

```python
def first_ready(values, limit):
    for value in values:
        if value >= limit:
            return value
    return -1
print(first_ready(items, threshold))
```

全部公开条件与预期：

1. 日常记录

```json
{"items": [1, 7, 8], "threshold": 5}
```

```text
7
```

2. 另一份记录

```json
{"items": [2, 3], "threshold": 4}
```

```text
-1
```

3. 边界记录

```json
{"items": [], "threshold": 0}
```

```text
-1
```

## 一盏一盏找过去

### 75 · 第一盏信标（compare_first）

目标：清单非空时打印首项是否等于wanted；空清单打印False。

线索：查找从一次相等比较开始。先用长度保护下标0；空列表不能直接访问第一项。

前置：rescue_return

教材入口：docs/design/algorithm-field-guide.md

语法卡：

查找从一次相等比较开始。先用长度保护下标0；空列表不能直接访问第一项。

```python
if len(values) > 0:
    values[0] == target
```

三级提示：

1. 没有第一盏灯的时候，不能假装比较过一次。
2. 语法形状：if len(values) > 0:
    values[0] == target
3. 另一个题材的例子：
letters = ["北"]
if len(letters) > 0:
    print(letters[0] == "南")

种子代码：

```python
print(items[0] == wanted)
```

参考解法：

```python
if len(items) > 0:
    print(items[0] == wanted)
else:
    print(False)
```

全部公开条件与预期：

1. 空清单

```json
{"items": [], "wanted": 4}
```

```text
False
```

2. 单项命中

```json
{"items": [5], "wanted": 5}
```

```text
True
```

3. 重复目标

```json
{"items": [2, 2, 4], "wanted": 2}
```

```text
True
```

4. 负数目标

```json
{"items": [-4, -1, 3], "wanted": -1}
```

```text
False
```

5. 首项目标

```json
{"items": [1, 3, 5], "wanted": 1}
```

```text
True
```

6. 末项目标

```json
{"items": [1, 3, 5], "wanted": 5}
```

```text
False
```

7. 目标不存在

```json
{"items": [1, 3, 5], "wanted": 4}
```

```text
False
```

### 76 · 逐项探测尺（linear_position）

目标：定义查找函数，按下标从左到右检查items；打印wanted第一次出现的位置，不存在打印-1。

线索：顺序查找逐项比较。命中就return下标；循环结束后才return -1。重复值返回第一次出现的位置。

前置：compare_first

教材入口：docs/design/algorithm-field-guide.md

语法卡：

顺序查找逐项比较。命中就return下标；循环结束后才return -1。重复值返回第一次出现的位置。

```python
for i in range(len(values)):
    if values[i] == target:
        return i
```

三级提示：

1. 第一项不相等时应继续；重复目标则要在第一次相等时停下。
2. 语法形状：for i in range(len(values)):
    if values[i] == target:
        return i
3. 另一个题材的例子：
def first_small(values):
    for i in range(len(values)):
        if values[i] < 3:
            return i
    return -1

种子代码：

```python
def find(values, target):
    for i in range(len(values)):
        if values[i] != target:
            return i
    return -1
print(find(items, wanted))
```

参考解法：

```python
def find(values, target):
    for i in range(len(values)):
        if values[i] == target:
            return i
    return -1
print(find(items, wanted))
```

全部公开条件与预期：

1. 空清单

```json
{"items": [], "wanted": 4}
```

```text
-1
```

2. 单项命中

```json
{"items": [5], "wanted": 5}
```

```text
0
```

3. 重复目标

```json
{"items": [2, 2, 4], "wanted": 2}
```

```text
0
```

4. 负数目标

```json
{"items": [-4, -1, 3], "wanted": -1}
```

```text
1
```

5. 首项目标

```json
{"items": [1, 3, 5], "wanted": 1}
```

```text
0
```

6. 末项目标

```json
{"items": [1, 3, 5], "wanted": 5}
```

```text
2
```

7. 目标不存在

```json
{"items": [1, 3, 5], "wanted": 4}
```

```text
-1
```

### 77 · 实际步数表（linear_cost）

目标：按同样的顺序查找，分两行打印首次下标、实际相等比较次数；空清单次数为0。

线索：每检查一个条目，次数加1；return可把位置和次数打包返回，再解包。不存在时要检查全部条目。

前置：linear_position

教材入口：docs/design/algorithm-field-guide.md

语法卡：

每检查一个条目，次数加1；return可把位置和次数打包返回，再解包。不存在时要检查全部条目。

```python
steps += 1
return position, steps
```

三级提示：

1. 最后一个位置和找不到时都走得很远，但返回值不同。
2. 语法形状：steps += 1
return position, steps
3. 另一个题材的例子：
checks = 0
for value in [8, 4]:
    checks += 1
print(checks)

种子代码：

```python
print(-1)
print(len(items))
```

参考解法：

```python
def find(values, target):
    steps = 0
    for i in range(len(values)):
        steps += 1
        if values[i] == target:
            return i, steps
    return -1, steps
position, count = find(items, wanted)
print(position)
print(count)
```

全部公开条件与预期：

1. 空清单

```json
{"items": [], "wanted": 4}
```

```text
-1
0
```

2. 单项命中

```json
{"items": [5], "wanted": 5}
```

```text
0
1
```

3. 重复目标

```json
{"items": [2, 2, 4], "wanted": 2}
```

```text
0
1
```

4. 负数目标

```json
{"items": [-4, -1, 3], "wanted": -1}
```

```text
1
2
```

5. 首项目标

```json
{"items": [1, 3, 5], "wanted": 1}
```

```text
0
1
```

6. 末项目标

```json
{"items": [1, 3, 5], "wanted": 5}
```

```text
2
3
```

7. 目标不存在

```json
{"items": [1, 3, 5], "wanted": 4}
```

```text
-1
3
```

## 相邻货箱的换位

### 78 · 相邻双轨（adjacent_swap）

目标：复制items；若至少两项且前两项逆序，交换这两项，其他位置不动；打印副本。

线索：升序要求左值不大于右值。交换时先保留两边原值；只有一项或空清单时没有一对可比较。

前置：swap_posts、rescue_return

教材入口：docs/design/algorithm-field-guide.md

语法卡：

升序要求左值不大于右值。交换时先保留两边原值；只有一项或空清单时没有一对可比较。

```python
if left_value > right_value:
    values[i], values[i + 1] = values[i + 1], values[i]
```

三级提示：

1. 本关只比较第一对，后面的货箱还不该全部排好。
2. 语法形状：if left_value > right_value:
    values[i], values[i + 1] = values[i + 1], values[i]
3. 另一个题材的例子：
balls = [7, 3]
if balls[0] > balls[1]:
    balls[0], balls[1] = balls[1], balls[0]
print(balls)

种子代码：

```python
work = list(items)
if work[0] > work[1]:
    work[0] = work[1]
print(work)
```

参考解法：

```python
work = list(items)
if len(work) > 1 and work[0] > work[1]:
    work[0], work[1] = work[1], work[0]
print(work)
```

全部公开条件与预期：

1. 空清单

```json
{"items": []}
```

```text
[]
```

2. 单个条目

```json
{"items": [4]}
```

```text
[4]
```

3. 重复值

```json
{"items": [2, 2, 1]}
```

```text
[2, 2, 1]
```

4. 负数读数

```json
{"items": [-3, 1, -1]}
```

```text
[-3, 1, -1]
```

5. 已经有序

```json
{"items": [1, 2, 3]}
```

```text
[1, 2, 3]
```

6. 逆序到货

```json
{"items": [3, 2, 1]}
```

```text
[2, 3, 1]
```

7. 一般到货

```json
{"items": [4, 1, 3, 2]}
```

```text
[1, 4, 3, 2]
```

### 79 · 沿河推送带（bubble_pass）

目标：复制items，从左向右逐对比较，逆序就交换；完整走一趟后打印列表。

线索：一趟比较的左下标是0到长度减2；交换后继续向右。较大的值会一路移动，一趟不保证整个列表都有序。

前置：adjacent_swap

教材入口：docs/design/algorithm-field-guide.md

语法卡：

一趟比较的左下标是0到长度减2；交换后继续向右。较大的值会一路移动，一趟不保证整个列表都有序。

```python
for i in range(length - 1):
    if values[i] > values[i + 1]:
        ...
```

三级提示：

1. 观察逆序的三项：走一趟后，大值应停在最右侧。
2. 语法形状：for i in range(length - 1):
    if values[i] > values[i + 1]:
        ...
3. 另一个题材的例子：
for step in range(3 - 1):
    print(step, step + 1)

种子代码：

```python
work = list(items)
for i in range(len(work) - 1):
    if work[i] < work[i + 1]:
        work[i], work[i + 1] = work[i + 1], work[i]
print(work)
```

参考解法：

```python
work = list(items)
for i in range(len(work) - 1):
    if work[i] > work[i + 1]:
        work[i], work[i + 1] = work[i + 1], work[i]
print(work)
```

全部公开条件与预期：

1. 空清单

```json
{"items": []}
```

```text
[]
```

2. 单个条目

```json
{"items": [4]}
```

```text
[4]
```

3. 重复值

```json
{"items": [2, 2, 1]}
```

```text
[2, 1, 2]
```

4. 负数读数

```json
{"items": [-3, 1, -1]}
```

```text
[-3, -1, 1]
```

5. 已经有序

```json
{"items": [1, 2, 3]}
```

```text
[1, 2, 3]
```

6. 逆序到货

```json
{"items": [3, 2, 1]}
```

```text
[2, 1, 3]
```

7. 一般到货

```json
{"items": [4, 1, 3, 2]}
```

```text
[1, 3, 2, 4]
```

### 80 · 右端确认灯（bubble_peak）

目标：先做一趟从左到右的相邻交换；第一行打印列表，第二行打印右端值；空列表第二行打印None。

线索：一趟后最右端是这批最大值。这里通过比较得到它，不调用max；空列表没有右端条目，用None说明。

前置：bubble_pass

教材入口：docs/design/algorithm-field-guide.md

语法卡：

一趟后最右端是这批最大值。这里通过比较得到它，不调用max；空列表没有右端条目，用None说明。

```python
values[-1] if values else None
```

三级提示：

1. 确认了右端，不代表左边几项已经互相排好。
2. 语法形状：values[-1] if values else None
3. 另一个题材的例子：
readings = []
print(readings[-1] if readings else None)

种子代码：

```python
print(items)
print(items[-1])
```

参考解法：

```python
work = list(items)
for i in range(len(work) - 1):
    if work[i] > work[i + 1]:
        work[i], work[i + 1] = work[i + 1], work[i]
print(work)
print(work[-1] if work else None)
```

全部公开条件与预期：

1. 空清单

```json
{"items": []}
```

```text
[]
None
```

2. 单个条目

```json
{"items": [4]}
```

```text
[4]
4
```

3. 重复值

```json
{"items": [2, 2, 1]}
```

```text
[2, 1, 2]
2
```

4. 负数读数

```json
{"items": [-3, 1, -1]}
```

```text
[-3, -1, 1]
1
```

5. 已经有序

```json
{"items": [1, 2, 3]}
```

```text
[1, 2, 3]
3
```

6. 逆序到货

```json
{"items": [3, 2, 1]}
```

```text
[2, 1, 3]
3
```

7. 一般到货

```json
{"items": [4, 1, 3, 2]}
```

```text
[1, 3, 2, 4]
4
```

## 一趟之后还有下一趟

### 81 · 多趟调度台（bubble_rounds）

目标：复制items，用从左到右的冒泡完成升序；每趟后打印列表，最后再打印最终列表。空或单项也打印最终列表。

线索：一趟确定一个右端位置。外层安排多趟，内层比较相邻项；下一趟可以缩短右边界。允许提前结束，末尾相同状态会归并比较。

前置：bubble_peak

教材入口：docs/design/algorithm-field-guide.md

语法卡：

一趟确定一个右端位置。外层安排多趟，内层比较相邻项；下一趟可以缩短右边界。允许提前结束，末尾相同状态会归并比较。

```python
for end in range(length - 1, 0, -1):
    for i in range(end):
        ...
```

三级提示：

1. 逆序数据需要不止一趟；只打印最终有序结果不能证明过程。
2. 语法形状：for end in range(length - 1, 0, -1):
    for i in range(end):
        ...
3. 另一个题材的例子：
for remaining in range(3, 0, -1):
    print("待检查", remaining)

种子代码：

```python
work = list(items)
for i in range(len(work) - 1):
    if work[i] > work[i + 1]:
        work[i], work[i + 1] = work[i + 1], work[i]
print(work)
```

参考解法：

```python
work = list(items)
for end in range(len(work) - 1, 0, -1):
    for i in range(end):
        if work[i] > work[i + 1]:
            work[i], work[i + 1] = work[i + 1], work[i]
    print(work)
print(work)
```

全部公开条件与预期：

1. 空清单

```json
{"items": []}
```

```text
[]
```

2. 单个条目

```json
{"items": [4]}
```

```text
[4]
```

3. 重复值

```json
{"items": [2, 2, 1]}
```

```text
[2, 1, 2]
[1, 2, 2]
[1, 2, 2]
```

4. 负数读数

```json
{"items": [-3, 1, -1]}
```

```text
[-3, -1, 1]
[-3, -1, 1]
[-3, -1, 1]
```

5. 已经有序

```json
{"items": [1, 2, 3]}
```

```text
[1, 2, 3]
[1, 2, 3]
[1, 2, 3]
```

6. 逆序到货

```json
{"items": [3, 2, 1]}
```

```text
[2, 1, 3]
[1, 2, 3]
[1, 2, 3]
```

7. 一般到货

```json
{"items": [4, 1, 3, 2]}
```

```text
[1, 3, 2, 4]
[1, 2, 3, 4]
[1, 2, 3, 4]
[1, 2, 3, 4]
```

### 82 · 无交换停机牌（bubble_stop）

目标：完成同样的冒泡轨迹；每趟前清空changed标记，发生交换设为True，一整趟没有交换时break。最后打印结果。

线索：如果一整趟相邻项都无需交换，列表已经有序。标记必须每趟重新清空；不能只比较一对就提前停。

前置：bubble_rounds

教材入口：docs/design/algorithm-field-guide.md

语法卡：

如果一整趟相邻项都无需交换，列表已经有序。标记必须每趟重新清空；不能只比较一对就提前停。

```python
changed = False
# 一整趟检查
if not changed:
    break
```

三级提示：

1. 已经有序时一次确认即可；逆序时第一趟有交换，不能停。
2. 语法形状：changed = False
# 一整趟检查
if not changed:
    break
3. 另一个题材的例子：
for row in [[0, 0], [1, 0]]:
    active = False
    for lamp in row:
        if lamp:
            active = True
    if not active:
        break

种子代码：

```python
work = list(items)
changed = False
for end in range(len(work) - 1, 0, -1):
    if not changed:
        break
print(work)
```

参考解法：

```python
work = list(items)
for end in range(len(work) - 1, 0, -1):
    changed = False
    for i in range(end):
        if work[i] > work[i + 1]:
            work[i], work[i + 1] = work[i + 1], work[i]
            changed = True
    print(work)
    if not changed:
        break
print(work)
```

全部公开条件与预期：

1. 空清单

```json
{"items": []}
```

```text
[]
```

2. 单个条目

```json
{"items": [4]}
```

```text
[4]
```

3. 重复值

```json
{"items": [2, 2, 1]}
```

```text
[2, 1, 2]
[1, 2, 2]
[1, 2, 2]
```

4. 负数读数

```json
{"items": [-3, 1, -1]}
```

```text
[-3, -1, 1]
[-3, -1, 1]
[-3, -1, 1]
```

5. 已经有序

```json
{"items": [1, 2, 3]}
```

```text
[1, 2, 3]
[1, 2, 3]
[1, 2, 3]
```

6. 逆序到货

```json
{"items": [3, 2, 1]}
```

```text
[2, 1, 3]
[1, 2, 3]
[1, 2, 3]
```

7. 一般到货

```json
{"items": [4, 1, 3, 2]}
```

```text
[1, 3, 2, 4]
[1, 2, 3, 4]
[1, 2, 3, 4]
[1, 2, 3, 4]
```

### 83 · 比较次数记事板（bubble_count）

目标：仍逐趟打印列表并最后打印最终列表；另起最后一行打印比较次数。本关固定做长度减1趟，每趟右边界缩短1，不提前停止。

线索：计数应在每次相邻比较时加1，不能只在交换时加。长度n需比较(n-1)+(n-2)+...+1次；这是本关固定调度的次数，不是所有冒泡变体的次数。

前置：bubble_stop

教材入口：docs/design/algorithm-field-guide.md

语法卡：

计数应在每次相邻比较时加1，不能只在交换时加。长度n需比较(n-1)+(n-2)+...+1次；这是本关固定调度的次数，不是所有冒泡变体的次数。

```python
for i in range(end):
    comparisons += 1
    if ...:
        ...
```

三级提示：

1. 已经有序也要比较，只是不用交换；不要把两种次数混为一谈。
2. 语法形状：for i in range(end):
    comparisons += 1
    if ...:
        ...
3. 另一个题材的例子：
attempts = 0
for group in [2, 1]:
    for task in range(group):
        attempts += 1
print(attempts)

种子代码：

```python
print(items)
print(0)
```

参考解法：

```python
work = list(items)
comparisons = 0
for end in range(len(work) - 1, 0, -1):
    for i in range(end):
        comparisons += 1
        if work[i] > work[i + 1]:
            work[i], work[i + 1] = work[i + 1], work[i]
    print(work)
print(work)
print(comparisons)
```

全部公开条件与预期：

1. 空清单

```json
{"items": []}
```

```text
[]
0
```

2. 单个条目

```json
{"items": [4]}
```

```text
[4]
0
```

3. 重复值

```json
{"items": [2, 2, 1]}
```

```text
[2, 1, 2]
[1, 2, 2]
[1, 2, 2]
3
```

4. 负数读数

```json
{"items": [-3, 1, -1]}
```

```text
[-3, -1, 1]
[-3, -1, 1]
[-3, -1, 1]
3
```

5. 已经有序

```json
{"items": [1, 2, 3]}
```

```text
[1, 2, 3]
[1, 2, 3]
[1, 2, 3]
3
```

6. 逆序到货

```json
{"items": [3, 2, 1]}
```

```text
[2, 1, 3]
[1, 2, 3]
[1, 2, 3]
3
```

7. 一般到货

```json
{"items": [4, 1, 3, 2]}
```

```text
[1, 3, 2, 4]
[1, 2, 3, 4]
[1, 2, 3, 4]
[1, 2, 3, 4]
6
```

## 先找到，再换过去

### 84 · 最低值指针（minimum_position）

目标：逐项比较，打印最小值第一次出现的下标；空清单打印-1。不要调用min或index。

线索：扫描时保留目前最小值的位置，比较的是值，保存的是下标。遇到相等值不更新，可保留第一次出现的位置。

前置：bubble_rounds

教材入口：docs/design/algorithm-field-guide.md

语法卡：

扫描时保留目前最小值的位置，比较的是值，保存的是下标。遇到相等值不更新，可保留第一次出现的位置。

```python
if best == -1 or values[i] < values[best]:
    best = i
```

三级提示：

1. 最小值可能不在第一项；重复最小值按第一次的位置记录。
2. 语法形状：if best == -1 or values[i] < values[best]:
    best = i
3. 另一个题材的例子：
lowest = 0
values = [8, 3]
if values[1] < values[lowest]:
    lowest = 1
print(lowest)

种子代码：

```python
best = 0
for i in range(len(items)):
    if items[i] > items[best]:
        best = i
print(best)
```

参考解法：

```python
best = -1
for i in range(len(items)):
    if best == -1 or items[i] < items[best]:
        best = i
print(best)
```

全部公开条件与预期：

1. 空清单

```json
{"items": []}
```

```text
-1
```

2. 单个条目

```json
{"items": [4]}
```

```text
0
```

3. 重复值

```json
{"items": [2, 1, 1]}
```

```text
1
```

4. 负数读数

```json
{"items": [-3, 1, -1]}
```

```text
0
```

5. 已经有序

```json
{"items": [1, 2, 3]}
```

```text
0
```

6. 逆序到货

```json
{"items": [3, 2, 1]}
```

```text
2
```

7. 一般到货

```json
{"items": [4, 1, 3, 2]}
```

```text
1
```

### 85 · 首位装箱台（selection_place）

目标：复制items，扫描最小值的位置，最后把它与位置0交换；打印列表。空列表不交换。

线索：选择排序先看完未整理区域，再做交换。它不是一遇到小值就连着交换；本关只安放第一个位置。

前置：minimum_position

教材入口：docs/design/algorithm-field-guide.md

语法卡：

选择排序先看完未整理区域，再做交换。它不是一遇到小值就连着交换；本关只安放第一个位置。

```python
# 扫描完成后
values[start], values[best] = values[best], values[start]
```

三级提示：

1. 交换后其余区域仍可能无序；不要悄悄调用完整排序。
2. 语法形状：# 扫描完成后
values[start], values[best] = values[best], values[start]
3. 另一个题材的例子：
boxes = [9, 2, 6]
smallest = 1
boxes[0], boxes[smallest] = boxes[smallest], boxes[0]
print(boxes)

种子代码：

```python
work = list(items)
print(work)
```

参考解法：

```python
work = list(items)
if work:
    best = 0
    for i in range(1, len(work)):
        if work[i] < work[best]:
            best = i
    work[0], work[best] = work[best], work[0]
print(work)
```

全部公开条件与预期：

1. 空清单

```json
{"items": []}
```

```text
[]
```

2. 单个条目

```json
{"items": [4]}
```

```text
[4]
```

3. 重复值

```json
{"items": [2, 1, 1]}
```

```text
[1, 2, 1]
```

4. 负数读数

```json
{"items": [-3, 1, -1]}
```

```text
[-3, 1, -1]
```

5. 已经有序

```json
{"items": [1, 2, 3]}
```

```text
[1, 2, 3]
```

6. 逆序到货

```json
{"items": [3, 2, 1]}
```

```text
[1, 2, 3]
```

7. 一般到货

```json
{"items": [4, 1, 3, 2]}
```

```text
[1, 4, 3, 2]
```

### 86 · 逐位整理场（selection_rounds）

目标：完成选择排序；每放好一个位置打印一次列表，最后再打印最终列表。只需放好前n-1个位置。

线索：外层start标明已整理前缀的末端；每趟只在start到末尾找最小值，然后放到start。相等时保留先遇到的位置。

前置：selection_place

教材入口：docs/design/algorithm-field-guide.md

语法卡：

外层start标明已整理前缀的末端；每趟只在start到末尾找最小值，然后放到start。相等时保留先遇到的位置。

```python
for start in range(length - 1):
    best = start
    # 扫描剩余区域，再换位
```

三级提示：

1. 选择排序和冒泡的最终结果相同，逐趟状态却不同。
2. 语法形状：for start in range(length - 1):
    best = start
    # 扫描剩余区域，再换位
3. 另一个题材的例子：
for fixed in range(3):
    print("已确定前缀长度", fixed + 1)

种子代码：

```python
work = list(items)
print(work)
```

参考解法：

```python
work = list(items)
for start in range(len(work) - 1):
    best = start
    for i in range(start + 1, len(work)):
        if work[i] < work[best]:
            best = i
    work[start], work[best] = work[best], work[start]
    print(work)
print(work)
```

全部公开条件与预期：

1. 空清单

```json
{"items": []}
```

```text
[]
```

2. 单个条目

```json
{"items": [4]}
```

```text
[4]
```

3. 重复值

```json
{"items": [2, 1, 1]}
```

```text
[1, 2, 1]
[1, 1, 2]
[1, 1, 2]
```

4. 负数读数

```json
{"items": [-3, 1, -1]}
```

```text
[-3, 1, -1]
[-3, -1, 1]
[-3, -1, 1]
```

5. 已经有序

```json
{"items": [1, 2, 3]}
```

```text
[1, 2, 3]
[1, 2, 3]
[1, 2, 3]
```

6. 逆序到货

```json
{"items": [3, 2, 1]}
```

```text
[1, 2, 3]
[1, 2, 3]
[1, 2, 3]
```

7. 一般到货

```json
{"items": [4, 1, 3, 2]}
```

```text
[1, 4, 3, 2]
[1, 2, 3, 4]
[1, 2, 3, 4]
[1, 2, 3, 4]
```

## 把新记录插进队伍

### 87 · 两张记录夹（prefix_insert）

目标：复制items，用保存待插入值、移动与插回的方式整理前两项，其他位置保持不动；打印列表。

线索：先把第二项存到key。大于key的前项向右移动，空出来的位置最后填key；不是把key覆盖掉。

前置：bubble_count

教材入口：docs/design/algorithm-field-guide.md

语法卡：

先把第二项存到key。大于key的前项向右移动，空出来的位置最后填key；不是把key覆盖掉。

```python
key = values[i]
values[j + 1] = values[j]
values[j + 1] = key
```

三级提示：

1. 先拿住待插入值，移动其他记录时才不会丢失它。
2. 语法形状：key = values[i]
values[j + 1] = values[j]
values[j + 1] = key
3. 另一个题材的例子：
cards = [7, 2]
held = cards[1]
cards[1] = cards[0]
cards[0] = held
print(cards)

种子代码：

```python
work = list(items)
if len(work) > 1:
    work[1] = work[0]
print(work)
```

参考解法：

```python
work = list(items)
if len(work) > 1:
    key = work[1]
    j = 0
    while j >= 0 and work[j] > key:
        work[j + 1] = work[j]
        j -= 1
    work[j + 1] = key
print(work)
```

全部公开条件与预期：

1. 空清单

```json
{"items": []}
```

```text
[]
```

2. 单个条目

```json
{"items": [4]}
```

```text
[4]
```

3. 重复值

```json
{"items": [2, 2, 1]}
```

```text
[2, 2, 1]
```

4. 负数读数

```json
{"items": [-3, 1, -1]}
```

```text
[-3, 1, -1]
```

5. 已经有序

```json
{"items": [1, 2, 3]}
```

```text
[1, 2, 3]
```

6. 逆序到货

```json
{"items": [3, 2, 1]}
```

```text
[2, 3, 1]
```

7. 一般到货

```json
{"items": [4, 1, 3, 2]}
```

```text
[1, 4, 3, 2]
```

### 88 · 末尾插入槽（shift_gap）

目标：输入除最后一项外已升序。复制后只把末项插到前缀的正确位置，打印结果；空或单项保持。

线索：从有序前缀右端往左比较，较大条目逐一右移。j可以降到-1；先检查j>=0，再访问该位置。

前置：prefix_insert

教材入口：docs/design/algorithm-field-guide.md

语法卡：

从有序前缀右端往左比较，较大条目逐一右移。j可以降到-1；先检查j>=0，再访问该位置。

```python
while j >= 0 and values[j] > key:
    values[j + 1] = values[j]
    j -= 1
```

三级提示：

1. 新项比所有前项小时，要一路移动到位置0。
2. 语法形状：while j >= 0 and values[j] > key:
    values[j + 1] = values[j]
    j -= 1
3. 另一个题材的例子：
print("前缀先有序，才能在遇到不大于key的值时停止")

种子代码：

```python
work = list(items)
print(work)
```

参考解法：

```python
work = list(items)
if len(work) > 1:
    key = work[-1]
    j = len(work) - 2
    while j >= 0 and work[j] > key:
        work[j + 1] = work[j]
        j -= 1
    work[j + 1] = key
print(work)
```

全部公开条件与预期：

1. 空清单

```json
{"items": []}
```

```text
[]
```

2. 单个条目

```json
{"items": [4]}
```

```text
[4]
```

3. 重复值

```json
{"items": [1, 2, 2]}
```

```text
[1, 2, 2]
```

4. 负数读数

```json
{"items": [-3, -1, -4]}
```

```text
[-4, -3, -1]
```

5. 已经有序

```json
{"items": [1, 2, 3]}
```

```text
[1, 2, 3]
```

6. 逆序到货

```json
{"items": [1, 2, 3, 0]}
```

```text
[0, 1, 2, 3]
```

7. 一般到货

```json
{"items": [1, 3, 5, 2]}
```

```text
[1, 2, 3, 5]
```

### 89 · 逐项入架台（insertion_rounds）

目标：完成插入排序；从第二项起，每插好一项打印列表，最后再打印最终列表。

线索：已整理区域在左边。每一轮保存当前key，向右移动较大前项，再把key放进空位；下一轮只多纳入一项。

前置：shift_gap

教材入口：docs/design/algorithm-field-guide.md

语法卡：

已整理区域在左边。每一轮保存当前key，向右移动较大前项，再把key放进空位；下一轮只多纳入一项。

```python
for i in range(1, length):
    key = values[i]
    # 移动前项，填回key
```

三级提示：

1. 每轮左边应有序，右边尚未纳入的记录不该预先排好。
2. 语法形状：for i in range(1, length):
    key = values[i]
    # 移动前项，填回key
3. 另一个题材的例子：
for length in range(2, 5):
    print("本轮整理前", length, "项")

种子代码：

```python
work = list(items)
print(work)
```

参考解法：

```python
work = list(items)
for i in range(1, len(work)):
    key = work[i]
    j = i - 1
    while j >= 0 and work[j] > key:
        work[j + 1] = work[j]
        j -= 1
    work[j + 1] = key
    print(work)
print(work)
```

全部公开条件与预期：

1. 空清单

```json
{"items": []}
```

```text
[]
```

2. 单个条目

```json
{"items": [4]}
```

```text
[4]
```

3. 重复值

```json
{"items": [2, 2, 1]}
```

```text
[2, 2, 1]
[1, 2, 2]
[1, 2, 2]
```

4. 负数读数

```json
{"items": [-3, 1, -1]}
```

```text
[-3, 1, -1]
[-3, -1, 1]
[-3, -1, 1]
```

5. 已经有序

```json
{"items": [1, 2, 3]}
```

```text
[1, 2, 3]
[1, 2, 3]
[1, 2, 3]
```

6. 逆序到货

```json
{"items": [3, 2, 1]}
```

```text
[2, 3, 1]
[1, 2, 3]
[1, 2, 3]
```

7. 一般到货

```json
{"items": [4, 1, 3, 2]}
```

```text
[1, 4, 3, 2]
[1, 3, 4, 2]
[1, 2, 3, 4]
[1, 2, 3, 4]
```

### 90 · 异地档案箱（insertion_transfer）

目标：新一批读数仍用插入排序。自行写代码，按每插一项、最终结果的顺序打印状态；不要导入排序工具。

线索：把上两站的规则迁移到新数据。保留原输入副本；负数、重复值和已排序清单都遵守同一个有序前缀规则。

前置：insertion_rounds

教材入口：docs/design/algorithm-field-guide.md

语法卡：

把上两站的规则迁移到新数据。保留原输入副本；负数、重复值和已排序清单都遵守同一个有序前缀规则。

```python
key / 向右移动 / 插回空位
```

三级提示：

1. 数据内容变了，判断规则不应跟着改成固定答案。
2. 语法形状：key / 向右移动 / 插回空位
3. 另一个题材的例子：
queue = [6, 1]
held = queue[1]
queue[1] = queue[0]
queue[0] = held
print(queue)

种子代码：

```python
# 独立写出插入排序和逐趟输出
pass
```

参考解法：

```python
work = list(items)
for i in range(1, len(work)):
    key = work[i]
    j = i - 1
    while j >= 0 and work[j] > key:
        work[j + 1] = work[j]
        j -= 1
    work[j + 1] = key
    print(work)
print(work)
```

全部公开条件与预期：

1. 空清单

```json
{"items": []}
```

```text
[]
```

2. 单个条目

```json
{"items": [9]}
```

```text
[9]
```

3. 重复值

```json
{"items": [5, 1, 5, 1]}
```

```text
[1, 5, 5, 1]
[1, 5, 5, 1]
[1, 1, 5, 5]
[1, 1, 5, 5]
```

4. 负数读数

```json
{"items": [0, -8, 2, -2]}
```

```text
[-8, 0, 2, -2]
[-8, 0, 2, -2]
[-8, -2, 0, 2]
[-8, -2, 0, 2]
```

5. 已经有序

```json
{"items": [2, 4, 6, 8]}
```

```text
[2, 4, 6, 8]
[2, 4, 6, 8]
[2, 4, 6, 8]
[2, 4, 6, 8]
```

6. 逆序到货

```json
{"items": [8, 6, 4, 2]}
```

```text
[6, 8, 4, 2]
[4, 6, 8, 2]
[2, 4, 6, 8]
[2, 4, 6, 8]
```

7. 一般到货

```json
{"items": [7, 2, 6, 1, 4]}
```

```text
[2, 7, 6, 1, 4]
[2, 6, 7, 1, 4]
[1, 2, 6, 7, 4]
[1, 2, 4, 6, 7]
[1, 2, 4, 6, 7]
```

## 先看清一半在哪里

### 91 · 有序检查门（sorted_gate）

目标：逐对检查items是否为非递减顺序，打印True或False；空表、单项与相等相邻值都算有序。

线索：二分查找依靠有序关系排除半边。逐对检查相邻值即可发现逆序；本关不排序输入，只报告是否具备前提。

前置：crate_divide、rescue_return

教材入口：docs/design/algorithm-field-guide.md

语法卡：

二分查找依靠有序关系排除半边。逐对检查相邻值即可发现逆序；本关不排序输入，只报告是否具备前提。

```python
if values[i] > values[i + 1]:
    ordered = False
```

三级提示：

1. 有重复值也可能有序；逆序的一对就足以破坏前提。
2. 语法形状：if values[i] > values[i + 1]:
    ordered = False
3. 另一个题材的例子：
print(2 <= 2)
print(-3 <= 0)

种子代码：

```python
print(True)
```

参考解法：

```python
ordered = True
for i in range(len(items) - 1):
    if items[i] > items[i + 1]:
        ordered = False
        break
print(ordered)
```

全部公开条件与预期：

1. 空清单

```json
{"items": []}
```

```text
True
```

2. 单个条目

```json
{"items": [4]}
```

```text
True
```

3. 重复值

```json
{"items": [2, 2, 1]}
```

```text
False
```

4. 负数读数

```json
{"items": [-3, 1, -1]}
```

```text
False
```

5. 已经有序

```json
{"items": [1, 2, 3]}
```

```text
True
```

6. 逆序到货

```json
{"items": [3, 2, 1]}
```

```text
False
```

7. 一般到货

```json
{"items": [4, 1, 3, 2]}
```

```text
False
```

### 92 · 中点标尺（middle_window）

目标：非空items分一行打印left mid right，初始left为0、right为最后下标、mid用整数除法；空表打印空区间。

线索：闭区间包含左右两端。mid=(left+right)//2；它是下标，不是中间条目的值。空表初始right=-1，不能取中点条目。

前置：sorted_gate

教材入口：docs/design/algorithm-field-guide.md

语法卡：

闭区间包含左右两端。mid=(left+right)//2；它是下标，不是中间条目的值。空表初始right=-1，不能取中点条目。

```python
left = 0
right = len(values) - 1
mid = (left + right) // 2
```

三级提示：

1. 长度为3时最右下标是2；不要把长度当成位置。
2. 语法形状：left = 0
right = len(values) - 1
mid = (left + right) // 2
3. 另一个题材的例子：
left, right = 2, 6
print((left + right) // 2)

种子代码：

```python
left = 0
right = len(items)
print(left, (left + right) / 2, right)
```

参考解法：

```python
left = 0
right = len(items) - 1
if left <= right:
    mid = (left + right) // 2
    print(left, mid, right)
else:
    print("空区间")
```

全部公开条件与预期：

1. 空清单

```json
{"items": []}
```

```text
空区间
```

2. 单个条目

```json
{"items": [4]}
```

```text
0 0 0
```

3. 重复值

```json
{"items": [2, 2, 1]}
```

```text
0 1 2
```

4. 负数读数

```json
{"items": [-3, 1, -1]}
```

```text
0 1 2
```

5. 已经有序

```json
{"items": [1, 2, 3]}
```

```text
0 1 2
```

6. 逆序到货

```json
{"items": [3, 2, 1]}
```

```text
0 1 2
```

7. 一般到货

```json
{"items": [4, 1, 3, 2]}
```

```text
0 1 3
```

### 93 · 半边路障（halve_window）

目标：left=0、right=最后下标；非空时比较中点，小于wanted则left=mid+1，大于则right=mid-1，相等保持；打印更新后的left right。空表打印0 -1。

线索：中点已经比较过，未命中时不能把它留在新区间中。升序下，中点太小可排除左半边，太大则排除右半边。

前置：middle_window

教材入口：docs/design/algorithm-field-guide.md

语法卡：

中点已经比较过，未命中时不能把它留在新区间中。升序下，中点太小可排除左半边，太大则排除右半边。

```python
left = mid + 1 / right = mid - 1
```

三级提示：

1. 漏掉+1或-1可能让同一个中点反复出现，后面就无法终止。
2. 语法形状：left = mid + 1 / right = mid - 1
3. 另一个题材的例子：
left, right, mid = 0, 6, 3
left = mid + 1
print(left, right)

种子代码：

```python
left = 0
right = len(items) - 1
print(left, right)
```

参考解法：

```python
left = 0
right = len(items) - 1
if left <= right:
    mid = (left + right) // 2
    if items[mid] < wanted:
        left = mid + 1
    elif items[mid] > wanted:
        right = mid - 1
print(left, right)
```

全部公开条件与预期：

1. 空清单

```json
{"items": [], "wanted": 4}
```

```text
0 -1
```

2. 单项命中

```json
{"items": [5], "wanted": 5}
```

```text
0 0
```

3. 重复目标

```json
{"items": [2, 2, 4], "wanted": 2}
```

```text
0 2
```

4. 负数目标

```json
{"items": [-4, -1, 3], "wanted": -1}
```

```text
0 2
```

5. 首项目标

```json
{"items": [1, 3, 5], "wanted": 1}
```

```text
0 0
```

6. 末项目标

```json
{"items": [1, 3, 5], "wanted": 5}
```

```text
2 2
```

7. 目标不存在

```json
{"items": [1, 3, 5], "wanted": 4}
```

```text
2 2
```

## 把范围缩到答案处

### 94 · 闭区间搜索台（binary_trace）

目标：用闭区间二分：每轮先打印left mid right，最终打印下标；找不到打印-1。重复目标允许返回实际检查到的任一正确位置。

线索：while left<=right时区间仍有候选。相等可return；其他情况排除已比较的中点。循环结束仍未命中才返回-1。

前置：halve_window、linear_cost

教材入口：docs/design/algorithm-field-guide.md

语法卡：

while left<=right时区间仍有候选。相等可return；其他情况排除已比较的中点。循环结束仍未命中才返回-1。

```python
while left <= right:
    mid = (left + right) // 2
    print(left, mid, right)
```

三级提示：

1. 只剩一个位置时仍要比较；把<=写成<会漏掉它。
2. 语法形状：while left <= right:
    mid = (left + right) // 2
    print(left, mid, right)
3. 另一个题材的例子：
left, right = 0, 0
print(left <= right)
print(left < right)

种子代码：

```python
def search(values, target):
    left = 0
    right = len(values) - 1
    while left < right:
        mid = (left + right) // 2
        print(left, mid, right)
        return -1
    return -1
print(search(items, wanted))
```

参考解法：

```python
def search(values, target):
    left = 0
    right = len(values) - 1
    while left <= right:
        mid = (left + right) // 2
        print(left, mid, right)
        if values[mid] == target:
            return mid
        if values[mid] < target:
            left = mid + 1
        else:
            right = mid - 1
    return -1
print(search(items, wanted))
```

全部公开条件与预期：

1. 空清单

```json
{"items": [], "wanted": 4}
```

```text
-1
```

2. 单项命中

```json
{"items": [5], "wanted": 5}
```

```text
0 0 0
0
```

3. 重复目标

```json
{"items": [2, 2, 4], "wanted": 2}
```

```text
0 1 2
1
```

4. 负数目标

```json
{"items": [-4, -1, 3], "wanted": -1}
```

```text
0 1 2
1
```

5. 首项目标

```json
{"items": [1, 3, 5], "wanted": 1}
```

```text
0 1 2
0 0 0
0
```

6. 末项目标

```json
{"items": [1, 3, 5], "wanted": 5}
```

```text
0 1 2
2 2 2
2
```

7. 目标不存在

```json
{"items": [1, 3, 5], "wanted": 4}
```

```text
0 1 2
2 2 2
-1
```

### 95 · 边界复核站（binary_edges）

目标：在新的有序清单上独立写出同样的闭区间二分轨迹与结果。必须真实访问返回的位置；不要求首个或最后一个重复值。

线索：先想空表初始区间，再想首尾命中和目标落在间隙。重复值只需找到一个相等位置，无需额外遍历全表。

前置：binary_trace

教材入口：docs/design/algorithm-field-guide.md

语法卡：

先想空表初始区间，再想首尾命中和目标落在间隙。重复值只需找到一个相等位置，无需额外遍历全表。

```python
空表right=-1 / 单项left==right
```

三级提示：

1. 不要为重复值写固定位置，换组条件下相等位置会改变。
2. 语法形状：空表right=-1 / 单项left==right
3. 另一个题材的例子：
values = [4, 4]
print(values[0] == values[1])

种子代码：

```python
# 自行定义查找函数并打印实际窗口
pass
```

参考解法：

```python
def search(values, target):
    left = 0
    right = len(values) - 1
    while left <= right:
        mid = (left + right) // 2
        print(left, mid, right)
        if values[mid] == target:
            return mid
        if values[mid] < target:
            left = mid + 1
        else:
            right = mid - 1
    return -1
print(search(items, wanted))
```

全部公开条件与预期：

1. 空清单

```json
{"items": [], "wanted": 0}
```

```text
-1
```

2. 单项命中

```json
{"items": [-2], "wanted": 1}
```

```text
0 0 0
-1
```

3. 重复目标

```json
{"items": [1, 1, 1, 1], "wanted": 1}
```

```text
0 1 3
1
```

4. 负数目标

```json
{"items": [-8, -3, 2, 9], "wanted": -3}
```

```text
0 1 3
1
```

5. 首项目标

```json
{"items": [0, 2, 4, 6], "wanted": 0}
```

```text
0 1 3
0 0 0
0
```

6. 末项目标

```json
{"items": [0, 2, 4, 6], "wanted": 6}
```

```text
0 1 3
2 2 3
3 3 3
3
```

7. 目标不存在

```json
{"items": [0, 2, 4, 6], "wanted": 3}
```

```text
0 1 3
2 2 3
-1
```

### 96 · 两条搜索路线表（binary_cost）

目标：先打印二分每轮left mid right，再打印找到的下标；最后两行分别打印顺序查找的比较次数、二分实际轮数。两种方法都在命中时停止。

线索：一次二分轮次检查一个中点。记录真实轮数，再和顺序从头找的次数对照；二分并非每一组都更少，首项命中就是反例。

前置：binary_edges

教材入口：docs/design/algorithm-field-guide.md

语法卡：

一次二分轮次检查一个中点。记录真实轮数，再和顺序从头找的次数对照；二分并非每一组都更少，首项命中就是反例。

```python
steps += 1
# 返回结果时同时返回steps
```

三级提示：

1. 先看真实次数，不要把“二分总是更快”写成固定结论。
2. 语法形状：steps += 1
# 返回结果时同时返回steps
3. 另一个题材的例子：
walk_steps = 1
jump_steps = 2
print(walk_steps < jump_steps)

种子代码：

```python
print(-1)
print(len(items))
print(0)
```

参考解法：

```python
def binary(values, target):
    left, right, steps = 0, len(values) - 1, 0
    while left <= right:
        mid = (left + right) // 2
        print(left, mid, right)
        steps += 1
        if values[mid] == target:
            return mid, steps
        if values[mid] < target:
            left = mid + 1
        else:
            right = mid - 1
    return -1, steps
def linear_steps(values, target):
    steps = 0
    for value in values:
        steps += 1
        if value == target:
            return steps
    return steps
position, count = binary(items, wanted)
print(position)
print(linear_steps(items, wanted))
print(count)
```

全部公开条件与预期：

1. 空清单

```json
{"items": [], "wanted": 4}
```

```text
-1
0
0
```

2. 单项命中

```json
{"items": [5], "wanted": 5}
```

```text
0 0 0
0
1
1
```

3. 重复目标

```json
{"items": [2, 2, 4], "wanted": 2}
```

```text
0 1 2
1
1
1
```

4. 负数目标

```json
{"items": [-4, -1, 3], "wanted": -1}
```

```text
0 1 2
1
2
1
```

5. 首项目标

```json
{"items": [1, 3, 5], "wanted": 1}
```

```text
0 1 2
0 0 0
0
1
2
```

6. 末项目标

```json
{"items": [1, 3, 5], "wanted": 5}
```

```text
0 1 2
2 2 2
2
3
2
```

7. 目标不存在

```json
{"items": [1, 3, 5], "wanted": 4}
```

```text
0 1 2
2 2 2
-1
3
2
```
