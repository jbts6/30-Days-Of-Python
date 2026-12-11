"""包目录与真实隔离环境中的依赖生命周期。"""
from .d15_support import group, lesson, project

PACKAGE = project(lesson("local_package_modules", "自己的两模块包", "d20.local_package",
    "创建campkit/__init__.py、campkit/units.py、campkit/report.py。units.to_cm把米乘100，report.label(name,value)返回name+':'+数值字符串；main从包导入两个模块调用，result为[厘米数,标签]。",
    "模块是.py文件，包是组织模块的目录，传统包包含__init__.py。本课项目根目录是解释器运行入口，因此可直接from campkit import units, report，无需改sys.path或写机器绝对路径。函数定义放在对应模块，主程序负责读输入、调用和输出；导入时不应偷偷运行交互输入。",
    "# tools/units.py\ndef double(value):\n    return value*2\n# main.py\n# from tools import units\n# print(units.double(3))",
    ["编辑器新增三个包文件；__init__.py可只写包说明。", "units和report各负责一个函数，main只做调用。", "result=[units.to_cm(data['meters']),report.label(data['name'],...)]。"],
    """from campkit import units, report
value = units.to_cm(data['meters'])
result = [value,report.label(data['name'],value)]""",
    [("整数",dict(meters=2,name='北'),[200,'北:200']),("零",dict(meters=0,name='零'),[0,'零:0']),
     ("小数",dict(meters=1.5,name='南'),[150.0,'南:150.0']),("负数",dict(meters=-1,name='偏移'),[-100,'偏移:-100'])], "call:to_cm call:label"),
    files={'campkit/__init__.py':'"""营地单位工具包。"""\n','campkit/units.py':'def to_cm(value):\n    """将米转换为厘米。"""\n    return value*100\n','campkit/report.py':'def label(name,value):\n    """生成单项读数标签。"""\n    return name+":"+str(value)\n'},
    extra_validator="""import subprocess,sys
probe = subprocess.check_output([sys.executable,'-c',"from campkit import units,report; import json; print(json.dumps([units.to_cm(0.25),report.label('probe',25)]))"],cwd=workspace,text=True,stderr=subprocess.PIPE)
actual_probe=json.loads(probe)
checks.append({'id':'package-import','expected':[25.0,'probe:25'],'actual':actual_probe,'passed':actual_probe==[25.0,'probe:25']})
""",extra_expected=lambda d:[{'id':'package-import','expected':[25.0,'probe:25']}])

GROUPS = [group("local_package_workshop", "本地包拆分", [PACKAGE], "webbrowser_open_request", "workshop")]
