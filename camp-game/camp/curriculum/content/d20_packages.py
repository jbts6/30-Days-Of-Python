"""包目录与真实隔离环境中的依赖生命周期。"""
from .d15_support import group, lesson, project

PACKAGE = project(lesson("local_package_modules", "自己的两模块包", "d20.local_package",
    "创建campkit/__init__.py、campkit/units.py、campkit/report.py。units.to_cm把米乘100，report.label(name,value)返回name+':'+数值字符串；main从包导入两个模块调用，result为[厘米数,标签]。",
    "模块通常对应一个 .py 文件，普通包目录中的 __init__.py 会在导入包时执行。绝对导入从可查找的包名开始，相对导入用前导点表示当前包或上级包。定义函数时不会执行函数体，模块顶层语句则在首次导入时运行。",
    "包、__init__.py 与相对导入",
    ["画出包目录和各模块之间的关系。", "工具模块公开了哪些名字，报告模块从哪里取得它们？", "用包外的调用者检查导入路径和返回值。"],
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
