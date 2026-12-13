"""缺失值与可复现的随机样本。"""
from .d15_support import group, lesson, project

MISSING = project(lesson("numpy_missing_values", "缺失不等于零", "d24.numpy_missing_values_commitment",
    "values中的null转换为NaN。输出[缺失数,真实零数量,忽略缺失的均值或None,用均值填补后的列表]；全部缺失保持None，空数组返回空。均值与填补值round6。",
    "NaN代表缺失或无法表示的数值，不能用==np.nan判断，应该用np.isnan。零是有效观测，必须参与均值。nanmean忽略缺失，但全缺失时没有有效均值，本课明确返回None而不伪造0。填补只是教学规则，真实分析中应解释缺失原因和填补影响；保留缺失数量方便追溯。",
    "NaN、isnan 与 nanmean",
    ["缺失数据和真实的零会怎样影响均值？", "缺失值的相等比较有特殊规则，考虑专门的判断函数。", "所有值都缺失时，还能求出可用于填补的平均值吗？"],
    """import numpy as np
a=np.array(data['values'],dtype=float)
mask=np.isnan(a)
if (~mask).any():
    mean=round(float(np.nanmean(a)),6)
    filled=np.round(np.where(mask,mean,a),6).tolist()
else:
    mean=None
    filled=[None]*len(a)
result=[int(mask.sum()),int((a==0).sum()),mean,filled]""",
    [("零与缺失",{'values':[0,None,6]},[1,1,3.0,[0.0,3.0,6.0]]),
     ("全部缺失",{'values':[None,None]},[2,0,None,[None,None]]),
     ("没有缺失",{'values':[-1,1,0]},[0,1,0.0,[-1.0,1.0,0.0]]),
     ("空样本",{'values':[]},[0,0,None,[]])], "call:isnan call:nanmean call:where"))

UNIFORM = project(lesson("numpy_uniform_random", "半开区间随机数", "d24.numpy_random_uniform",
    "用 seed 初始化 RandomState，依次生成均匀标量、长度 n 的向量、两行 n 列的矩阵和 n 个在 low 到 high 之间的整数（不含上界）。按 scalar、vector、matrix、integers 保存到 uniform.npz。输出标量范围检查、三组形状、整数范围检查和相同种子能否复现首个标量。",
    "随机不代表不可验证。固定seed让同一发生器和调用顺序产生可复现样本；random/rand生成[0,1)均匀浮点，randint的上界也不包含。size或位置维度控制形状。RandomState用于对应教材random/rand/randint接口，现代新代码也可用default_rng；这里不混用两类发生器。四组真实样本保存后由校验器独立重建比较。",
    "RandomState · 形状、整数边界与复现",
    ["先确认每一次取样需要几个维度。", "同一个发生器的每次调用都会推进内部状态。", "核对重建发生器时的第一份样本，以及保存文件中的数组名称。"],
    """import numpy as np
rng=np.random.RandomState(data['seed'])
scalar=rng.random()
vector=rng.rand(data['n'])
matrix=rng.rand(2,data['n'])
integers=rng.randint(data['low'],data['high'],size=data['n'])
np.savez('uniform.npz',scalar=scalar,vector=vector,matrix=matrix,integers=integers)
result=[bool(0<=scalar<1),list(vector.shape),list(matrix.shape),list(integers.shape),bool(np.all((integers>=data['low'])&(integers<data['high']))),bool(scalar==np.random.RandomState(data['seed']).random())]""",
    [(label,dict(seed=seed,n=n,low=lo,high=hi),[True,[n],[2,n],[n],True,True]) for label,seed,n,lo,hi in [('常规',0,4,1,5),('空样本',1,0,0,1),('负区间',8,3,-3,0),('单值范围',42,2,7,8)]], "call:RandomState call:random call:rand call:randint call:savez"),
    extra_validator="""import numpy as np
saved=np.load(workspace/'uniform.npz')
rng=np.random.RandomState(input_data['seed'])
reference=[rng.random(),rng.rand(input_data['n']),rng.rand(2,input_data['n']),rng.randint(input_data['low'],input_data['high'],size=input_data['n'])]
actual_samples=all(np.array_equal(saved[key],value) for key,value in zip(['scalar','vector','matrix','integers'],reference))
checks.append({'id':'stored-random-samples','expected':True,'actual':actual_samples,'passed':actual_samples})
""",extra_expected=lambda d:[{'id':'stored-random-samples','expected':True}])

NORMAL = project(lesson("numpy_normal_samples", "正态参数与样本波动", "d24.numpy_random_normal",
    "用 seed 初始化 RandomState，按 mean 和 std 生成 2000 个正态样本 samples。用同一发生器生成 2 行 3 列的标准正态样本 standard，保存为 normal.npz。输出两组形状、均值与标准差偏差是否分别小于 0.15 倍 std、重建样本是否完全一致。std 为 0 时检查所有值是否等于 mean。",
    "normal接受理论均值loc、标准差scale与样本数量size；randn生成标准正态，理论均值0、标准差1。有限样本统计量会波动，不能要求样本均值精确等于参数。这里固定2000项与宽容差检查合理性，并用固定seed验证复现。std=0退化为常量，单独处理避免容差0造成严格小于判断失败。",
    "正态分布 · loc、scale 与样本统计",
    ["理论参数和一批样本算出来的统计量有何不同？", "重复实验要核对发生器的初始状态和取样顺序。", "标准差为零时，样本应该还有波动吗？"],
    """import numpy as np
rng=np.random.RandomState(data['seed'])
samples=rng.normal(loc=data['mean'],scale=data['std'],size=2000)
standard=rng.randn(2,3)
np.savez('normal.npz',samples=samples,standard=standard)
if data['std']:
    mean_ok=abs(samples.mean()-data['mean'])<.15*data['std']
    std_ok=abs(samples.std()-data['std'])<.15*data['std']
else:
    mean_ok=std_ok=np.all(samples==data['mean'])
repeat=np.random.RandomState(data['seed']).normal(loc=data['mean'],scale=data['std'],size=2000)
result=[list(samples.shape),list(standard.shape),bool(mean_ok),bool(std_ok),bool(np.array_equal(samples,repeat))]""",
    [(label,dict(seed=s,mean=m,std=d),[[2000],[2,3],True,True,True]) for label,s,m,d in [('标准正态',0,0,1),('平移缩放',1,10,2),('负均值',8,-5,3),('零波动',42,7,0)]], "call:normal call:randn call:savez call:std"),
    extra_validator="""import numpy as np
saved=np.load(workspace/'normal.npz')
rng=np.random.RandomState(input_data['seed'])
samples=rng.normal(loc=input_data['mean'],scale=input_data['std'],size=2000)
standard=rng.randn(2,3)
actual_samples=bool(np.array_equal(saved['samples'],samples) and np.array_equal(saved['standard'],standard))
checks.append({'id':'stored-normal-samples','expected':True,'actual':actual_samples,'passed':actual_samples})
""",extra_expected=lambda d:[{'id':'stored-normal-samples','expected':True}])

GROUPS=[group("numpy_samples_missing","缺失值与随机样本",[MISSING,UNIFORM,NORMAL],"numpy_axis_statistics","weather")]
