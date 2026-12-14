"""从创建伙伴到用两个对象的方法完成演练。"""
from .forest_battle import BATTLE_TEMPLATE, BATTLE_VALIDATOR

LESSONS = {
    "blueprint": {
        "id": "blueprint", "name": "伙伴蓝图", "label": "巡林训练地", "chapter": 7, "number": "23",
        "title": "给巡林伙伴起个名字", "description": "先写一份造伙伴的蓝图，叫作 Scout 类。再照这份蓝图造出一个伙伴，让它记住自己的名字。",
        "clue": "class定义类，Scout(...)创建对象。__init__在创建时接收输入，self代表这一次创建的对象；self.name保存它自己的名字。",
        "materials": [], "scaffold": "write", "seed": "",
        "goal": "定义 Scout 类，创建时用 name 参数设置同名属性。用 partner_name 创建一个实例，再打印这个实例保存的名字。",
        "syntax": [
            {"code": "class 与实例", "text": "class 后写类名和冒号，缩进内定义方法。像调用函数一样调用类，会创建一个独立的实例。"},
            {"code": "__init__ 与 self", "text": "初始化方法的第一个参数通常叫 self，指向新实例，其余参数接收创建时传入的值。普通参数在本次调用结束后就离开作用域。"},
            {"code": "实例属性", "text": "用点号连接对象与属性名。给属性赋值能把数据保存在对象上，之后可以通过该对象读回。"}
        ],
        "hints": [
            "伙伴创建后，名字要在哪个对象上一直保留？",
            "区分初始化时传进来的参数和创建后仍能访问的属性。",
            "换个名字再创建一次。确认最后读到的是对象保存的状态。"
        ],
        "activate": "唤醒巡林伙伴", "done": "伙伴有了自己的名字。接下来同时照看两位伙伴。", "concept": "你学会了：类是蓝图，对象有自己的属性",
        "reference": "Chinese/21_classes_and_objects_cn.md", "reference_title": "第 21 天 · 类与对象",
        "roles": {"partner_name": "这次创建的伙伴名字"},
        "scenarios": [{"label": "青禾", "inputs": {"partner_name": "青禾"}}, {"label": "石头", "inputs": {"partner_name": "石头"}}, {"label": "小岚", "inputs": {"partner_name": "小岚"}}]
    },
    "buddy_battery": {
        "id": "buddy_battery", "name": "伙伴整备架", "label": "巡林训练地", "chapter": 7, "number": "24",
        "title": "两位伙伴各有多少电？", "description": "用同一个 Scout 类造出两个伙伴。一个带队，一个巡检，各自记住自己的名字和电量。",
        "clue": "每次调用Scout都会创建新的对象。初始化参数会交给这一个对象，self.energy保存它自己的电量。",
        "materials": [], "scaffold": "write", "seed": "",
        "goal": "定义 Scout 类，让每个实例保存自己的 name 和 energy。用两组现场数据创建两个实例，先后打印带队和巡检伙伴的名字与电量，每人一行，中间一个空格。",
        "syntax": [
            {"code": "实例状态", "text": "同一个类可以创建多个实例。实例属性归各自对象所有，两个变量若指向同一对象，则会看到相同的修改。"},
            {"code": "__init__ · 位置参数", "text": "创建实例时，Python 自动传入 self。其余位置参数按定义顺序绑定，顺序颠倒时值就会存错位置。"},
            {"code": "str(8) · 内置类型转换", "text": "用 + 拼接名字和电量时，先用 str 把整数转成文字，比如 \"电量：\" + str(8)。电量是对象的属性，假设伙伴叫 scout，就写 str(scout.energy)。只想输出时，也可以用逗号把多个值传给 print，默认用空格隔开。"}
        ],
        "hints": [
            "两位伙伴共用一份类定义，各自需要保留哪些值？",
            "按参数顺序核对每次创建对象时传入的名字和电量。",
            "分别查看两位伙伴的属性。创建第二位后，第一位的信息应仍能读到。"
        ],
        "activate": "完成伙伴整备", "done": "两位伙伴保管着各自的状态，可以开始分工。", "concept": "你学会了：同一个类的不同实例拥有独立属性",
        "reference": "Chinese/21_classes_and_objects_cn.md", "reference_title": "第 21 天 · 类与对象",
        "roles": {"lead_name": "第一位伙伴名字", "lead_energy": "第一位伙伴初始电量", "scout_name": "第二位伙伴名字", "scout_energy": "第二位伙伴初始电量"},
        "scenarios": [{"label": "搬运8，巡检3", "inputs": {"lead_name": "搬运者", "lead_energy": 8, "scout_name": "巡检者", "scout_energy": 3}}, {"label": "青禾5，石头9", "inputs": {"lead_name": "青禾", "lead_energy": 5, "scout_name": "石头", "scout_energy": 9}}, {"label": "小岚2，小灯7", "inputs": {"lead_name": "小岚", "lead_energy": 2, "scout_name": "小灯", "scout_energy": 7}}]
    },
    "field_charge": {
        "id": "field_charge", "name": "林间充能台", "label": "巡林训练地", "chapter": 7, "number": "25",
        "title": "给伙伴充一次电", "description": "充完电再查，伙伴记住的应该是新的电量。把加电这件事写进伙伴自己的 charge 方法里。",
        "clue": "方法是在类里面定义的函数。partner.charge(...)调用时，Python会自动把partner交给self；括号内只写新增电量。",
        "materials": [], "scaffold": "write", "seed": "",
        "goal": "定义 Scout 类，用 initial_energy 创建伙伴并保存 energy 属性。实现并调用 charge 方法，让伙伴充入 charge_gain，再打印更新后的电量。",
        "syntax": [
            {"code": "实例方法", "text": "类内部用 def 定义方法。通过实例调用时，Python 会自动把该实例作为第一个参数，括号里只写其余实参。"},
            {"code": "局部名字与属性", "text": "修改方法中的局部名字只影响本次调用。通过 self 和点号写回属性，下一次访问同一对象才能读到新状态。"}
        ],
        "hints": [
            "操作前后的电量应属于同一个伙伴。",
            "方法里的临时值和调用结束后对象记住的值有什么区别？",
            "设想连续充能两次，第二次应该从哪一个数开始算？"
        ],
        "activate": "为巡林伙伴充能", "done": "伙伴可以通过自己的方法改变状态。前方的旧拦路装置适合做一次演练。", "concept": "你学会了：对象方法通过self更新自己的状态",
        "reference": "Chinese/21_classes_and_objects_cn.md", "reference_title": "第 21 天 · 对象方法",
        "roles": {"initial_energy": "伙伴当前电量", "charge_gain": "这一次充入的电量"},
        "scenarios": [{"label": "3加4", "inputs": {"initial_energy": 3, "charge_gain": 4}}, {"label": "0加5", "inputs": {"initial_energy": 0, "charge_gain": 5}}, {"label": "8加1", "inputs": {"initial_energy": 8, "charge_gain": 1}}]
    },
    "forest_battle": {
        "id": "forest_battle", "name": "林间演练场", "label": "巡林训练地", "chapter": 7, "number": "26",
        "title": "先护住伙伴，再打开通路", "description": "伙伴每碰一下拦路的装置，自己也会受到反震。你来写它怎么防御、怎么出手。写好后，演练场会照着行动清单一回合一回合地试。",
        "clue": "伙伴 Bot 管护盾，拦路装置 Guardian 管障碍。伙伴攻击时，两边的状态都会改变。系统会按顺序调用你的方法。",
        "materials": [], "scaffold": "methods", "seed": BATTLE_TEMPLATE, "validator": BATTLE_VALIDATOR,
        "goal": "补全伙伴 Bot 和装置 Guardian 的方法。用 __init__ 保存各自的参数。defend 让 guard 增加 guard_gain；strike 让 god.barrier 减少 power（最低为 0），让 guard 减去 god.retaliation（护盾可为负）。系统用 test() 循环判定，不用写 print。",
        "syntax": [
            {"code": "__init__ 与 self", "text": "在 Bot 里用 self 保存 guard、guard_gain 和 power。在 Guardian 里保存 barrier 和 retaliation。方法之间靠这些属性共享状态。"},
            {"code": "bot.strike(god)", "text": "调用时，self 指向发起动作的 bot，参数 god 指向传进来的装置。修改 god.barrier 后，test() 读到的就是这个新值。"},
            {"code": "max(0, -2) · 内置函数", "text": "max 直接接收两个数，返回较大的那个，这里是 0。只给障碍值设下限，护盾要保留负数，系统才能判断伙伴有没有撑住。"}
        ],
        "hints": [
            "先看 test() 创建两个对象时传了哪些值，再分别补全两个 __init__。",
            "defend 只改自己的护盾。strike 既要改装置的障碍值，也要扣掉自己的护盾。",
            "切到“护盾不足”：障碍归零时，护盾应该是 -1。“再试一次”才是这组的正确结果。"
        ],
        "activate": "打开巡林通路", "done": "伙伴挡住了反震，通路打开。到山谷通讯站，请通讯员联络塔博尔岛的东岸哨点。", "concept": "你学会了：把一个对象传给另一个对象的方法，让它们在同一回合里更新各自的状态",
        "reference": "Chinese/21_classes_and_objects_cn.md", "reference_title": "第 21 天 · 类、对象与方法",
        "roles": {"barrier": "拦路装置初始障碍值，归零才通路", "power": "每次攻击减少的障碍值", "guard_gain": "一次防御增加的护盾", "retaliation": "每次攻击受到的反震消耗", "actions": "本次行动顺序；运行后可以逐回合观看"},
        "scenarios": [
            {"label": "轻型装置", "inputs": {"barrier": 4, "power": 2, "guard_gain": 3, "retaliation": 1, "actions": ["防御", "攻击", "攻击"]}},
            {"label": "重型装置", "inputs": {"barrier": 6, "power": 3, "guard_gain": 4, "retaliation": 2, "actions": ["防御", "攻击", "攻击"]}},
            {"label": "护盾不足", "inputs": {"barrier": 3, "power": 2, "guard_gain": 3, "retaliation": 2, "actions": ["防御", "攻击", "攻击"]}}
        ]
    }
}
