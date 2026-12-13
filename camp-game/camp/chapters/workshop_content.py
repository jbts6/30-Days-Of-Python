"""维修工坊的四级教学内容；详细示例使用不同题材。"""
LESSONS = {
    "routine": {
        "id": "routine", "name": "示范台", "label": "小灯维修工坊", "chapter": 5, "number": "15",
        "title": "写好工具，还要调用它", "description": "小灯要在工具上船前做两次检查。示范台上的函数已经写好，现在让它实际运行两次。",
        "clue": "def 后面的缩进代码先被保存下来。只有调用函数时，它们才会执行；定义本身不会打印。",
        "materials": [], "scaffold": "complete", "seed": 'def inspect_device():\n    print(device_name + "：检查完成")\n\n# 在函数外使用这个工具，完成两次检查',
        "goal": "保留 inspect_device 的定义，在函数外调用它两次。每次显示当前设备的检查完成信息；换设备后也应成立。",
        "syntax": [
            {"code": "def · 定义函数", "text": "函数名后有参数括号，定义行以冒号结束。缩进块记录函数的动作，定义时并不会执行这些动作。"},
            {"code": "调用", "text": "函数名后加圆括号才会执行函数体。调用结束后，程序回到发起调用的位置继续执行。"}
        ],
        "hints": [
            "运行空白的示范台，看看定义函数是否会自动执行。你要补的是调用，不是另一条 print。",
            "调用时写函数名和一对括号；想重复用一个工具，可以再次调用。",
            "看定义结束后的第一行。若调用仍缩进在函数体内，会在哪个时刻执行？"
        ],
        "activate": "把检查工具交给小灯", "done": "小灯学会了重复使用同一个检查工具。下一站给工具传入不同零件。", "concept": "你学会了：定义保存步骤，调用才执行步骤",
        "reference": "Chinese/11_functions.md", "reference_title": "第 11 天 · 函数",
        "roles": {"device_name": "本次要检查的设备名称"},
        "scenarios": [{"label": "检查小灯", "inputs": {"device_name": "小灯"}}, {"label": "检查路灯", "inputs": {"device_name": "路灯"}}, {"label": "检查水车", "inputs": {"device_name": "水车"}}]
    },
    "calibration": {
        "id": "calibration", "name": "校准架", "label": "小灯维修工坊", "chapter": 5, "number": "16",
        "title": "一个工具，接收不同零件", "description": "给每种零件复制一个函数，很快就会乱。校准架需要一个能接收名称的工具。",
        "clue": "参数是函数内部用来接住输入的名字。调用时传进去的值不同，同一个函数就能处理不同零件。",
        "materials": [], "scaffold": "modify", "seed": 'def calibrate(part):\n    print("齿轮：校准完成")\n\ncalibrate(part_name)\ncalibrate(spare_name)',
        "goal": "修改 calibrate(part) 内部的动作，让它使用收到的 part。依次打印 part_name 和 spare_name 各自的“名称：校准完成”。",
        "syntax": [
            {"code": "形参与实参", "text": "定义时括号里的名字叫形参，调用时传入的值叫实参。每次调用都会重新绑定形参。"},
            {"code": "局部变量", "text": "形参只在本次函数调用内部有效。加了引号的名字是固定文字，不会随传入的值变化。"}
        ],
        "hints": [
            "函数已经调用了两次，为什么两次都打印齿轮？找出写死的文字。",
            "函数里面用参数 part 接收的值拼接消息，外面的两个变量由调用传入。",
            "把两个实参想成完全不同的零件名。如果两次结果相同，检查函数体内有没有固定名称。"
        ],
        "activate": "启用通用校准工具", "done": "同一把工具能接收不同零件。小灯又少记了几份重复步骤。", "concept": "你学会了：用参数把不同输入传给同一个函数",
        "reference": "Chinese/11_functions.md", "reference_title": "第 11 天 · 函数",
        "roles": {"part_name": "先校准的零件", "spare_name": "随后校准的备用零件"},
        "scenarios": [{"label": "齿轮与轴承", "inputs": {"part_name": "齿轮", "spare_name": "轴承"}}, {"label": "喷头与阀门", "inputs": {"part_name": "喷头", "spare_name": "阀门"}}, {"label": "灯座与电线", "inputs": {"part_name": "灯座", "spare_name": "电线"}}]
    },
    "parts_cost": {
        "id": "parts_cost", "name": "回收秤", "label": "小灯维修工坊", "chapter": 5, "number": "17",
        "title": "把结果交给下一步", "description": "每个损坏部件要用两个零件修好，出发时还要带上 reserve 份备用。计算工具应该交回一个数字，供外面继续相加。",
        "clue": "print 把内容显示出来；return 把结果交还给调用它的地方。没有 return 的函数，返回的是 None。",
        "materials": [], "scaffold": "complete", "seed": 'def parts_needed(count):\n    return 0\n\nprint(parts_needed(damaged) + reserve)',
        "goal": "补全 parts_needed(count)，返回修好 count 个部件所需的零件数，每个部件需要2份。外面的代码会再加备用量并打印总数。",
        "syntax": [
            {"code": "return · 返回值", "text": "把一个值交还调用方，并立即结束本次函数调用。没执行到带值的 return 时，默认返回 None。"},
            {"code": "print 与数值", "text": "打印只把内容写到屏幕，返回值是 None。调用结果要继续参与乘法或加法时，需要相应的数值类型。"}
        ],
        "hints": [
            "先把修理用量和备用量分开：函数只负责修理用量，外面负责加备用。",
            "在 return 后面计算 count 个部件的总用量，不要把 return 换成 print。",
            "在纸上分别记录函数交回的数量和最后显示的数量。备用量只应出现一次。"
        ],
        "activate": "连接零件计算工具", "done": "输入、计算和后续用途连起来了。小灯能拿到结果继续工作。", "concept": "你学会了：return 让计算结果可以被下一步复用",
        "reference": "Chinese/11_functions.md", "reference_title": "第 11 天 · 函数",
        "roles": {"damaged": "损坏部件个数，每个需要2份零件", "reserve": "计算之后额外增加的备用份数"},
        "scenarios": [{"label": "修2个，备1份", "inputs": {"damaged": 2, "reserve": 1}}, {"label": "修4个，备2份", "inputs": {"damaged": 4, "reserve": 2}}, {"label": "无需修理，备3份", "inputs": {"damaged": 0, "reserve": 3}}]
    },
    "measuring": {
        "id": "measuring", "name": "精密尺", "label": "小灯维修工坊", "chapter": 5, "number": "18",
        "title": "借用现成的工具箱", "description": "电线按整段领取。需要10米而每段4米时，领取2段不够，3段才够；整除时不要多领。",
        "clue": "标准库已经装好一些常用工具。import 载入模块，math.ceil 能把数字向上取到最近的整数。",
        "materials": [], "scaffold": "modify", "seed": 'import math\n\nprint(length / segment)',
        "goal": "使用 math 模块的向上取整功能，打印覆盖 length 米至少需要多少段电线，每段 segment 米。既不能少领，也不要在刚好整除时多领。",
        "syntax": [
            {"code": "import · 模块", "text": "用 import 加模块名加载模块。模块名与成员名之间用点号连接，调用函数时用圆括号传入参数。"},
            {"code": "math.ceil(x)", "text": "返回大于或等于 x 的最小整数。小数会向上取整，整数保持原值。普通除法 / 可以得到小数。"}
        ],
        "hints": [
            "除法给出了几段，但仓库只能发完整的一段。想想2.5段和2段应分别领取多少。",
            "把除法结果交给 math.ceil；这个函数会返回足够覆盖需求的最小整数。",
            "比较恰好够用和只差一点两种情况。直接丢掉小数或总是多加一段，各会在哪种情况下出错？"
        ],
        "activate": "完成工坊工具架", "done": "备用电线数好了。船主请你去档案室查一查，旧船当年从哪儿靠岸。", "concept": "你学会了：导入模块并调用标准库提供的函数",
        "reference": "Chinese/12_modules.md", "reference_title": "第 12 天 · 模块",
        "roles": {"length": "需要覆盖的总长度，单位米", "segment": "每段电线长度，单位米"},
        "scenarios": [{"label": "10米，每段4米", "inputs": {"length": 10, "segment": 4}}, {"label": "12米，每段4米", "inputs": {"length": 12, "segment": 4}}, {"label": "1米，每段3米", "inputs": {"length": 1, "segment": 3}}]
    }
}
