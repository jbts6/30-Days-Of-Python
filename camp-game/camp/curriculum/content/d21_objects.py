"""默认参数、继承与两个有业务状态的类。"""
from .d15_support import group, lesson

DEFAULTS = lesson("instance_defaults_isolation", "每位伙伴自己的清单", "d21.constructor_defaults",
    "定义Scout(name='新手',energy=10)，每次构造self.skills=[]。创建默认a、只覆盖name的b、覆盖name和energy的c；仅给a.skills追加skill。输出三对象[name,energy,skills]。",
    "构造函数默认参数让调用者省略常见值，但显式传参会覆盖默认值。可变列表必须在__init__里每次创建，不能把skills=[]写成默认参数或类属性，否则不同对象可能共享同一列表。实例的self.name等属性表示各自状态；本关通过只修改第一个对象检验第二、第三个对象不受影响。",
    "class Bag:\n    def __init__(self,name='新包'):\n        self.name=name\n        self.items=[]\na=Bag(); b=Bag('备用'); a.items.append('绳')\nprint(b.items)  # []",
    ["__init__(self,name='新手',energy=10)中设置三个实例属性。", "a=Scout()，b=Scout(name)，c=Scout(name,energy)。", "只改a.skills，输出时不共用临时列表。"],
    """class Scout:
    def __init__(self,name='新手',energy=10):
        self.name,self.energy,self.skills=name,energy,[]
a,b,c=Scout(),Scout(name),Scout(name,energy)
a.skills.append(skill)
result=[[x.name,x.energy,x.skills] for x in [a,b,c]]
print(repr(result))""",
    [("常规",dict(name='阿青',energy=5,skill='攀爬'),[['新手',10,['攀爬']],['阿青',10,[]],['阿青',5,[]]]),
     ("零电量",dict(name='乙',energy=0,skill='观察'),[['新手',10,['观察']],['乙',10,[]],['乙',0,[]]]),
     ("空技能文本",dict(name='',energy=2,skill=''),[['新手',10,['']],['',10,[]],['',2,[]]]),
     ("高电量",dict(name='北',energy=99,skill='维修'),[['新手',10,['维修']],['北',10,[]],['北',99,[]]])], "node:ClassDef call:Scout call:append")

INHERIT = lesson("inheritance_dispatch", "同一接口两种职责", "d21.inheritance_super_override",
    "定义Worker(name)保存name，describe返回name；定义Scout(Worker)、Medic(Worker)，各用super().__init__(name)并存area；重写describe分别返回name+':巡逻:'+area和name+':救护:'+area。输出两对象[name,area,describe()]。",
    "继承允许子类复用父类状态和接口；super().__init__把初始化交回父类，避免重复实现或遗漏。子类可以增加area属性，并用同名方法覆盖父行为。调用者遍历Worker风格对象并调用describe，无需判断对象具体类型，这就是同一接口下的不同行为。不要直接调用父方法来绕过覆盖。",
    "class Base:\n    def __init__(self,name): self.name=name\nclass Child(Base):\n    def __init__(self,name):\n        super().__init__(name)\n    def describe(self): return self.name+'值班'",
    ["先写Worker保存name，两个子类都调用super().__init__。", "各自保存area并重写describe，文字必须不同。", "创建Scout(name,area)、Medic(name,area)，统一遍历调用describe。"],
    """class Worker:
    def __init__(self,name):
        self.name=name
    def describe(self):
        return self.name
class Scout(Worker):
    def __init__(self,name,area):
        super().__init__(name)
        self.area=area
    def describe(self):
        return self.name+':巡逻:'+self.area
class Medic(Worker):
    def __init__(self,name,area):
        super().__init__(name)
        self.area=area
    def describe(self):
        return self.name+':救护:'+self.area
result=[[x.name,x.area,x.describe()] for x in [Scout(name,area),Medic(name,area)]]
print(repr(result))""",
    [(label,dict(name=name,area=area),[[name,area,name+':巡逻:'+area],[name,area,name+':救护:'+area]]) for label,name,area in [('北区','甲','北门'),('南区','乙','南坡'),('空姓名','','中心'),('数字编号','7','2')]], "node:ClassDef call:super call:describe")

STATISTICS = lesson("statistics_class_report", "统计对象与明确口径", "d21.statistics_class d24.central_dispersion d24.data_statistics_roles",
    "实现Statistics类，提供count/sum/min/max/range/mean/median/mode/variance/std/percentile/frequency方法。输出依次这些结果，percentile取25，浮点round到6位；mode返回所有并列众数升序，frequency返回[值,次数]。空样本count/sum为0，mode/frequency为空列表，其余None。",
    "统计类应封装同一份数据及一致口径。总体方差把平方偏差和除以n，总体标准差是其平方根；样本估计通常除以n-1，本课不采用。百分位使用排序后位置(n-1)*p/100的线性插值。均值容易受离群值影响，中位数更稳健；仅看均值无法知道波动。工具用途属于原教材概览：结构化表格适合Pandas，数值数组适合NumPy，文本先清理；少量基础统计可用标准库statistics。这里的实际练习是完整统计类。",
    "import statistics\nvalues=[1,2,9]\nprint(statistics.mean(values),statistics.median(values))  # 4 2\nprint(statistics.pvariance([1,3]))  # 1",
    ["保存list(values)，空数据按规则返回，避免min或mean报错。", "标准库mean、median、multimode、pvariance、pstdev能表达口径；频表使用Counter。", "percentile将排序后位置拆成上下标和小数权重；所有方法都必须实际调用。"],
    """import statistics,math
from collections import Counter
class Statistics:
    def __init__(self,values):
        self.values=list(values)
    def count(self):
        return len(self.values)
    def sum(self):
        return sum(self.values)
    def min(self):
        return min(self.values) if self.values else None
    def max(self):
        return max(self.values) if self.values else None
    def range(self):
        return self.max()-self.min() if self.values else None
    def mean(self):
        return round(statistics.mean(self.values),6) if self.values else None
    def median(self):
        return statistics.median(self.values) if self.values else None
    def mode(self):
        return sorted(statistics.multimode(self.values))
    def variance(self):
        return round(statistics.pvariance(self.values),6) if self.values else None
    def std(self):
        return round(statistics.pstdev(self.values),6) if self.values else None
    def percentile(self,p):
        if not self.values:
            return None
        ordered=sorted(self.values)
        index=(len(ordered)-1)*p/100
        lo,hi=math.floor(index),math.ceil(index)
        return round(ordered[lo]+(ordered[hi]-ordered[lo])*(index-lo),6)
    def frequency(self):
        return [[value,count] for value,count in sorted(Counter(self.values).items())]
s=Statistics(values)
result=[s.count(),s.sum(),s.min(),s.max(),s.range(),s.mean(),s.median(),s.mode(),s.variance(),s.std(),s.percentile(25),s.frequency()]
print(repr(result))""",
    [("离群值",{'values':[1,2,2,5]},[4,10,1,5,4,2.5,2.0,[2],2.25,1.5,1.75,[[1,1],[2,2],[5,1]]]),
     ("空样本",{'values':[]},[0,0,None,None,None,None,None,[],None,None,None,[]]),
     ("零波动",{'values':[2,2]},[2,4,2,2,0,2,2.0,[2],0,0.0,2.0,[[2,2]]]),
     ("并列众数",{'values':[1,3]},[2,4,1,3,2,2,2.0,[1,3],1,1.0,1.5,[[1,1],[3,1]]])], "node:ClassDef call:percentile call:frequency call:variance call:std")

ACCOUNT = lesson("person_account_ledger", "带描述的个人账本", "d21.account_state_model",
    "实现PersonAccount(name)，add_income/add_expense接收amount和description并以记录列表保存；提供total_income/total_expense/balance/info。将income_amounts与income_descriptions、expense_amounts与expense_descriptions分别配对写入a，b保持空。输出[a.info(),收入总额,支出总额,余额,收入记录,支出记录,b.balance()]；info为name+'账户'。",
    "账户状态必须属于每个实例。金额不能当字典唯一键，因为同样金额可能对应不同收入或支出，使用[金额,描述]记录列表可以保留重复交易。余额是收入总额减支出总额；描述用于追溯，不参与计算。新增操作改变账户，查询方法返回当前状态，第二个空账户用于检查实例间隔离。",
    "records=[[10,'早餐'],[10,'午餐']]\nprint(sum(row[0] for row in records))  # 20\n# 用{10:'早餐',10:'午餐'}会丢掉一笔记录",
    ["__init__里分别创建incomes=[]与expenses=[]。", "新增方法append([amount,description])，总额用sum。", "用zip配对金额和描述，创建a与b后只向a记账。"],
    """class PersonAccount:
    def __init__(self,name):
        self.name,self.incomes,self.expenses=name,[],[]
    def add_income(self,amount,description):
        self.incomes.append([amount,description])
    def add_expense(self,amount,description):
        self.expenses.append([amount,description])
    def total_income(self):
        return sum(row[0] for row in self.incomes)
    def total_expense(self):
        return sum(row[0] for row in self.expenses)
    def balance(self):
        return self.total_income()-self.total_expense()
    def info(self):
        return self.name+'账户'
a,b=PersonAccount(name),PersonAccount('备用')
for amount, description in zip(income_amounts, income_descriptions):
    a.add_income(amount, description)
for amount, description in zip(expense_amounts, expense_descriptions):
    a.add_expense(amount, description)
result=[a.info(),a.total_income(),a.total_expense(),a.balance(),a.incomes,a.expenses,b.balance()]
print(repr(result))""",
    [("重复金额",dict(name='甲',income_amounts=[10,10],income_descriptions=['A','B'],expense_amounts=[5],expense_descriptions=['午餐']),['甲账户',20,5,15,[[10,'A'],[10,'B']],[[5,'午餐']],0]),
     ("空账本",dict(name='乙',income_amounts=[],income_descriptions=[],expense_amounts=[],expense_descriptions=[]),['乙账户',0,0,0,[],[],0]),
     ("负余额",dict(name='丙',income_amounts=[2],income_descriptions=['补贴'],expense_amounts=[5],expense_descriptions=['支出']),['丙账户',2,5,-3,[[2,'补贴']],[[5,'支出']],0]),
     ("零金额",dict(name='',income_amounts=[0],income_descriptions=['赠送'],expense_amounts=[0],expense_descriptions=['登记']),['账户',0,0,0,[[0,'赠送']],[[0,'登记']],0])], "node:ClassDef call:add_income call:add_expense call:balance")

GROUPS = [group("objects_state_models", "对象状态与统计模型", [DEFAULTS,INHERIT,STATISTICS,ACCOUNT], "local_package_modules", "forest")]
