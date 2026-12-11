"""每一步先讲清对象概念，战斗复用已学过的条件与循环。"""
BATTLE_SEED = '''class Guardian:
    def __init__(self):
        self.shield = 0
        self.barrier = barrier

    def guard(self):
        self.shield += guard_gain
        print("防御", self.shield, self.barrier)

    def strike(self):
        # 补全攻击对障碍值和护盾的改变
        print("攻击", self.shield, self.barrier)

partner = Guardian()
for action in actions:
    if action == "防御":
        partner.guard()
    else:
        partner.strike()
if partner.barrier == 0 and partner.shield >= 0:
    print("通路打开")
else:
    print("再试一次")'''

LESSONS = {
    "blueprint": {
        "id": "blueprint", "name": "伙伴蓝图", "label": "巡林训练地", "chapter": 7, "number": "23",
        "title": "蓝图与站在面前的伙伴", "description": "类像一张蓝图，对象是按蓝图造出的具体伙伴。给新伙伴登记名字，不要让所有人都叫“未命名”。",
        "clue": "class定义类，Scout(...)创建对象。__init__在创建时接收输入，self代表这一次创建的对象；self.name保存它自己的名字。",
        "materials": [], "scaffold": "modify", "seed": 'class Scout:\n    def __init__(self, name):\n        self.name = "未命名"\n\npartner = Scout(partner_name)\nprint(partner.name)',
        "goal": "让Scout创建对象时把收到的name存入自己的name属性。外面创建partner后，应该读出本次partner_name。",
        "syntax": [{"code": 'class Flower:\n    def __init__(self, color):\n        self.color = color', "text": "self.color属于这朵花，color是创建时收到的参数。"}, {"code": 'rose = Flower("红")\nprint(rose.color)', "text": "用类创建一个具体对象，再通过对象读取属性。"}],
        "hints": ["名字已经传入__init__，但保存时被固定文字替代了。找出这一步。", "等号左边self.name是对象的属性，右边name是这次收到的参数。", '另一张花朵蓝图：\nclass Flower:\n    def __init__(self, color):\n        self.color = color\nrose = Flower("红")\nprint(rose.color)'],
        "activate": "唤醒巡林伙伴", "done": "伙伴有了自己的名字。接下来同时照看两位伙伴。", "concept": "你学会了：类是蓝图，对象有自己的属性",
        "reference": "Chinese/21_classes_and_objects_cn.md", "reference_title": "第 21 天 · 类与对象",
        "roles": {"partner_name": "这次创建的伙伴名字"},
        "scenarios": [{"label": "青禾", "inputs": {"partner_name": "青禾"}}, {"label": "石头", "inputs": {"partner_name": "石头"}}, {"label": "小岚", "inputs": {"partner_name": "小岚"}}]
    },
    "buddy_battery": {
        "id": "buddy_battery", "name": "伙伴整备架", "label": "巡林训练地", "chapter": 7, "number": "24",
        "title": "每个伙伴保管自己的状态", "description": "搬运伙伴和巡检伙伴使用同一份蓝图，却带着不同电量。改一位伙伴的状态，不应覆盖另一位。",
        "clue": "每次调用Scout都会创建新的对象。初始化参数会交给这一个对象，self.energy保存它自己的电量。",
        "materials": [], "scaffold": "modify", "seed": 'class Scout:\n    def __init__(self, name, energy):\n        self.name = name\n        self.energy = 0\n\nlead = Scout(lead_name, lead_energy)\nscout = Scout(scout_name, scout_energy)\nprint(lead.name, lead.energy)\nprint(scout.name, scout.energy)',
        "goal": "把创建时传入的energy保存到各自对象。先打印lead的名字和电量，再打印scout的名字和电量；两个值用空格分开。",
        "syntax": [{"code": 'first = Flower("红")\nsecond = Flower("黄")', "text": "同一个类可以创建两个对象，属性各自保存。"}],
        "hints": ["两位伙伴的名字不同，电量为什么却都是0？查看初始化时保存电量的那行。", "self.energy属于当前这位伙伴；右侧应该使用这次传来的energy参数。", '两朵花来自同一蓝图：\nfirst = Flower("红")\nsecond = Flower("黄")\nprint(first.color)\nprint(second.color)\n两个对象保留各自的颜色。'],
        "activate": "完成伙伴整备", "done": "两位伙伴保管着各自的状态，可以开始分工。", "concept": "你学会了：同一个类的不同实例拥有独立属性",
        "reference": "Chinese/21_classes_and_objects_cn.md", "reference_title": "第 21 天 · 类与对象",
        "roles": {"lead_name": "第一位伙伴名字", "lead_energy": "第一位伙伴初始电量", "scout_name": "第二位伙伴名字", "scout_energy": "第二位伙伴初始电量"},
        "scenarios": [{"label": "搬运8，巡检3", "inputs": {"lead_name": "搬运者", "lead_energy": 8, "scout_name": "巡检者", "scout_energy": 3}}, {"label": "青禾5，石头9", "inputs": {"lead_name": "青禾", "lead_energy": 5, "scout_name": "石头", "scout_energy": 9}}, {"label": "小岚2，小灯7", "inputs": {"lead_name": "小岚", "lead_energy": 2, "scout_name": "小灯", "scout_energy": 7}}]
    },
    "field_charge": {
        "id": "field_charge", "name": "林间充能台", "label": "巡林训练地", "chapter": 7, "number": "25",
        "title": "让伙伴自己完成动作", "description": "伙伴的方法可以读取和改变自己的属性。充能不是只报一个数字，而是把新增电量存回伙伴。",
        "clue": "方法是在类里面定义的函数。partner.charge(...)调用时，Python会自动把partner交给self；括号内只写新增电量。",
        "materials": [], "scaffold": "complete", "seed": 'class Scout:\n    def __init__(self, energy):\n        self.energy = energy\n\n    def charge(self, amount):\n        pass\n\npartner = Scout(initial_energy)\npartner.charge(charge_gain)\nprint(partner.energy)',
        "goal": "补全charge方法，把amount加到self.energy并存回属性。调用之后打印伙伴的新电量。",
        "syntax": [{"code": 'def grow(self, amount):\n    self.height += amount', "text": "方法通过self读取并更新当前对象的属性。"}],
        "hints": ["pass只是暂时留空。充能后电量不变，说明还没有把新增值存回对象。", "使用self.energy和amount完成加法并写回；方法外不用再加一次。", '一株植物的方法：\ndef grow(self, amount):\n    self.height = self.height + amount\n\nplant.grow(3)\n动作改变了这株植物自己的高度。'],
        "activate": "为巡林伙伴充能", "done": "伙伴可以通过自己的方法改变状态。前方的旧拦路装置适合做一次演练。", "concept": "你学会了：对象方法通过self更新自己的状态",
        "reference": "Chinese/21_classes_and_objects_cn.md", "reference_title": "第 21 天 · 对象方法",
        "roles": {"initial_energy": "伙伴当前电量", "charge_gain": "这一次充入的电量"},
        "scenarios": [{"label": "3加4", "inputs": {"initial_energy": 3, "charge_gain": 4}}, {"label": "0加5", "inputs": {"initial_energy": 0, "charge_gain": 5}}, {"label": "8加1", "inputs": {"initial_energy": 8, "charge_gain": 1}}]
    },
    "forest_battle": {
        "id": "forest_battle", "name": "林间演练场", "label": "巡林训练地", "chapter": 7, "number": "26",
        "title": "先护住伙伴，再打开通路", "description": "失控的旧拦路装置每被攻击一次都会反震。先建立护盾，再连续攻击；回合日志会真实驱动地图中的演练。失败可以直接重试。",
        "clue": "Guardian的两个方法操作同一对象的护盾和障碍值。攻击降低障碍，也受到反震；障碍不能低于0，护盾小于0代表演练未通过。",
        "materials": [], "scaffold": "complete", "seed": BATTLE_SEED,
        "goal": "补全Guardian.strike：障碍值减去power且最低为0，护盾减去retaliation。保留每回合的print。按给定actions执行，障碍归零且护盾不为负时通路打开。",
        "syntax": [{"code": "remaining = max(0, remaining - cost)", "text": "max从两个数中选较大者，可以让剩余值最低为0。"}, {"code": "unit.move()", "text": "通过对象调用方法，方法内使用self更新状态。"}],
        "hints": ["先看完整的guard方法：它修改护盾并打印。strike也需要先更新两个属性，再报告状态。", "用self.barrier记录障碍的剩余值，用self.shield记录护盾。攻击减少power，反震消耗retaliation。", '另一辆运输车：\ndef unload(self, amount):\n    self.cargo = max(0, self.cargo - amount)\n    self.energy -= 1\n    print(self.cargo, self.energy)\n一个方法可以改变同一对象的多个属性。'],
        "activate": "打开巡林通路", "done": "伙伴挡住了反震，通路打开。到山谷通讯站，请通讯员联络塔博尔岛的东岸哨点。", "concept": "你学会了：用对象方法、条件和循环组合一个有状态的回合过程",
        "reference": "Chinese/21_classes_and_objects_cn.md", "reference_title": "第 21 天 · 类、对象与方法",
        "roles": {"barrier": "拦路装置初始障碍值，归零才通路", "power": "每次攻击减少的障碍值", "guard_gain": "一次防御增加的护盾", "retaliation": "每次攻击受到的反震消耗", "actions": "本次行动顺序；运行后可以逐回合观看"},
        "scenarios": [{"label": "轻型装置", "inputs": {"barrier": 4, "power": 2, "guard_gain": 3, "retaliation": 1, "actions": ["防御", "攻击", "攻击"]}}, {"label": "重型装置", "inputs": {"barrier": 6, "power": 3, "guard_gain": 4, "retaliation": 2, "actions": ["防御", "攻击", "攻击"]}}, {"label": "余量归零", "inputs": {"barrier": 3, "power": 2, "guard_gain": 3, "retaliation": 1, "actions": ["防御", "攻击", "攻击"]}}]
    }
}
