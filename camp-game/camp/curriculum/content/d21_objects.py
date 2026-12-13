"""默认参数、继承与两个有业务状态的类。"""
from .d15_support import group, lesson

DEFAULTS = lesson("instance_defaults_isolation", "每位伙伴自己的清单", "d21.constructor_defaults",
    "定义 Scout，名字默认“新手”，电量默认 10，每个实例有独立的 skills 列表。创建默认、只给名字、同时给名字和电量的三位伙伴。只给第一位追加 skill，依次输出三人的名字、电量和技能列表。",
    "默认参数在定义函数时求值，省略相应实参时会复用该对象。__init__ 在每次创建实例时执行，实例属性由具体对象保管，类属性则可能被多个实例共享。可变容器尤其需要注意归属。",
    "实例属性与可变默认值",
    ["构造函数的默认值在什么时候计算？", "区分每个实例独享的容器和所有实例共享的对象。", "只改第一个对象，检查另外两个对象的状态。"],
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
    "定义 Worker 保存 name，describe 返回名字。Scout 和 Medic 继承它，通过 super 初始化名字并保存 area。重写 describe，分别返回“名字:巡逻:区域”和“名字:救护:区域”。输出两个对象的名字、区域和描述组成的列表。",
    "子类可以继承父类的方法和属性。super() 提供沿继承关系调用已有实现的入口。子类定义同名方法时，实例调用会按实际类型找到对应实现，这称为方法重写。",
    "继承、super 与方法重写",
    ["找出两种角色共有的初始化工作。", "哪个属性是子类额外负责的？", "通过同名方法分别调用两个对象，核对角色差异是否来自对象本身。"],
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
    "实例方法与统计口径",
    ["同一对象里的不同指标应该基于哪一份数据？", "检查众数并列以及方差分母的约定。", "空数据和只有一个值时，哪些计算仍然有定义？"],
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
    "实例状态、记录与金额汇总",
    ["每一笔记录除了金额，还需要留下什么？", "把原始流水与通过计算得到的余额区分开。", "生成两份独立账本，检查其中一份的修改是否影响另一份。"],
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
