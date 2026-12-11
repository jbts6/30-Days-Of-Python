"""缺失值与可复现的随机样本。"""
from .d15_support import group, lesson, project

MISSING = project(lesson("numpy_missing_values", "缺失不等于零", "d24.numpy_missing_values_commitment",
    "values中的null转换为NaN。输出[缺失数,真实零数量,忽略缺失的均值或None,用均值填补后的列表]；全部缺失保持None，空数组返回空。均值与填补值round6。",
    "NaN代表缺失或无法表示的数值，不能用==np.nan判断，应该用np.isnan。零是有效观测，必须参与均值。nanmean忽略缺失，但全缺失时没有有效均值，本课明确返回None而不伪造0。填补只是教学规则，真实分析中应解释缺失原因和填补影响；保留缺失数量方便追溯。",
    "import numpy as np\na=np.array([0,None,6],dtype=float)\nprint(np.isnan(a).tolist())  # [False,True,False]\nprint(np.nanmean(a))  # 3.0",
    ["np.array(values,dtype=float)将None变NaN；mask=np.isnan(a)。", "有效值数量>0才np.nanmean，零数量使用(a==0).sum()。", "np.where(mask,mean,a)填补；全缺失输出[None]*len(a)。"],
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
    "用RandomState(seed)依次random()、rand(n)、rand(2,n)、randint(low,high,size=n)；np.savez保存scalar/vector/matrix/integers到uniform.npz。用相同seed重建发生器核对scalar。result=[标量范围,向量shape,矩阵shape,整数shape,整数范围,复现一致]。",
    "随机不代表不可验证。固定seed让同一发生器和调用顺序产生可复现样本；random/rand生成[0,1)均匀浮点，randint的上界也不包含。size或位置维度控制形状。RandomState用于对应教材random/rand/randint接口，现代新代码也可用default_rng；这里不混用两类发生器。四组真实样本保存后由校验器独立重建比较。",
    "import numpy as np\nrng=np.random.RandomState(7)\nprint(rng.randint(2,5,size=3).shape)  # (3,)\n# 结果只可能是2、3、4，不含5",
    ["保持题目规定的四次调用顺序，种子相同但调用次数不同会改变样本。", "np.savez('uniform.npz',scalar=...,vector=...,matrix=...,integers=...)。", "范围用np.all；空整数数组范围判定也为True。"],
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
    "RandomState(seed).normal(loc=mean,scale=std,size=2000)生成samples；同一发生器randn(2,3)生成standard，savez到normal.npz。result=[samples.shape,standard.shape,样本均值偏差小于0.15*std,样本标准差偏差小于0.15*std,重建样本完全一致]；std为0时检查所有样本等于mean。",
    "normal接受理论均值loc、标准差scale与样本数量size；randn生成标准正态，理论均值0、标准差1。有限样本统计量会波动，不能要求样本均值精确等于参数。这里固定2000项与宽容差检查合理性，并用固定seed验证复现。std=0退化为常量，单独处理避免容差0造成严格小于判断失败。",
    "import numpy as np\nrng=np.random.RandomState(3)\nsample=rng.normal(loc=10,scale=2,size=1000)\nprint(sample.shape)  # (1000,)\n# sample.mean()通常接近10但不必等于10",
    ["rng.normal后再rng.randn，保存两份数组。", "std>0时abs(samples.mean()-mean)<0.15*std；标准差用samples.std()总体口径。", "另一个RandomState(seed)重做normal，用np.array_equal检查复现。"],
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
