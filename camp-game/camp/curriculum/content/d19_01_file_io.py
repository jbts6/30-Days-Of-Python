"""真实文件的读取、写入和多种数据格式。"""
from .d15_support import group, lesson, project

READ = project(lesson("file_read_methods", "同一文件的四种读法", "d19.read_variants",
    "将input.json中的text以UTF-8写入notes.txt。分别重新打开文件调用read、read(n)、readlines、逐行迭代；输出result.json为[全文,前n字符,readlines列表,迭代列表,全文splitlines列表,最后句柄closed]。",
    "文件读取会移动游标，因此比较不同方式时要重新打开文件。read返回字符串，read(n)限制字符数，readlines返回保留换行的行列表，逐行迭代节省内存；splitlines默认去掉换行。with结束会自动关闭文件，即使处理过程发生异常。本题含空行、末尾换行和中文，n按字符而非UTF-8字节计算。",
    "with open('note.txt','w',encoding='utf-8') as f:\n    f.write('甲\\n乙\\n')\nwith open('note.txt',encoding='utf-8') as f:\n    print(f.readlines())  # ['甲\\n','乙\\n']",
    ["先write(text)，每个读取方式另开一个with。", "逐行迭代用[line for line in f]，不strip行。", "离开最后一个with后读取f.closed；result保留原始换行。"],
    """with open('notes.txt','w',encoding='utf-8') as f:
    f.write(data['text'])
with open('notes.txt',encoding='utf-8') as f:
    whole = f.read()
with open('notes.txt',encoding='utf-8') as f:
    prefix = f.read(data['n'])
with open('notes.txt',encoding='utf-8') as f:
    lines = f.readlines()
with open('notes.txt',encoding='utf-8') as f:
    iterated = [line for line in f]
result = [whole,prefix,lines,iterated,whole.splitlines(),f.closed]""",
    [("末尾换行",dict(text='a\nb\n',n=2),['a\nb\n','a\n',['a\n','b\n'],['a\n','b\n'],['a','b'],True]),
     ("中间空行",dict(text='甲\n\n乙',n=1),['甲\n\n乙','甲',['甲\n','\n','乙'],['甲\n','\n','乙'],['甲','','乙'],True]),
     ("空文件",dict(text='',n=5),['','',[],[],[],True]),("零字符",dict(text='abc',n=0),['abc','',['abc'],['abc'],['abc'],True])], "call:open call:read call:readlines call:splitlines"),
    extra_validator="""content = (workspace/'notes.txt').read_text(encoding='utf-8')
checks.append({'id':'file-content','expected':input_data['text'],'actual':content,'passed':content==input_data['text']})
""", extra_expected=lambda d:[{'id':'file-content','expected':d['text']}])

MODES = project(lesson("file_modes_and_delete", "写入模式与安全清理", "d19.file_modes_write_append d19.file_delete_exists",
    "x创建note.txt写first，a追加second，读取后w覆盖replacement；再次x应捕获FileExistsError。用wb/rb往返UTF-8字节。对missing.txt调用exists后按存在才remove，创建并删除remove.txt；keep目录保留。输出[追加文本,覆盖文本,x冲突,字节列表,已删除,缺失反馈,目录保留]。",
    "r只读且要求文件存在，w写入会截断旧内容，a只追加，x拒绝覆盖已有文件；t是默认文本，b按字节读写，二进制模式不接收encoding。os.path.exists只能说明路径存在，目录也可能存在；删除文件前应确认isfile，不能拿remove删除目录。本实验所有操作都限制在容器项目目录，保留keep目录以验证清理边界。",
    "with open('new.txt','x',encoding='utf-8') as f:\n    f.write('一')\nwith open('new.txt','a',encoding='utf-8') as f:\n    f.write('二')  # 内容成为一二",
    ["依次x、a、r、w、r；第二次x捕获FileExistsError。", "data['replacement'].encode('utf-8')写入raw.bin，再rb读成list。", "os.path.exists与os.path.isfile配合remove；keep只mkdir不删除。"],
    """import os
with open('note.txt','x',encoding='utf-8') as f:
    f.write(data['first'])
with open('note.txt','a',encoding='utf-8') as f:
    f.write(data['second'])
with open('note.txt','r',encoding='utf-8') as f:
    appended = f.read()
with open('note.txt','w',encoding='utf-8') as f:
    f.write(data['replacement'])
with open('note.txt','rt',encoding='utf-8') as f:
    replaced = f.read()
try:
    open('note.txt','x').close()
except FileExistsError:
    conflict = True
with open('raw.bin','wb') as f:
    f.write(replaced.encode('utf-8'))
with open('raw.bin','rb') as f:
    raw = list(f.read())
Path('keep').mkdir()
Path('remove.txt').write_text('临时')
if os.path.exists('remove.txt') and os.path.isfile('remove.txt'):
    os.remove('remove.txt')
missing = '不存在' if not os.path.exists('missing.txt') else '存在'
result = [appended,replaced,conflict,raw,not os.path.exists('remove.txt'),missing,Path('keep').is_dir()]""",
    [("正常追加",dict(first='a',second='b',replacement='x'),['ab','x',True,[120],True,'不存在',True]),
     ("空覆盖",dict(first='old',second='',replacement=''),['old','',True,[],True,'不存在',True]),
     ("中文",dict(first='甲',second='乙',replacement='中'),['甲乙','中',True,[228,184,173],True,'不存在',True]),
     ("换行",dict(first='1\n',second='2',replacement='0'),['1\n2','0',True,[48],True,'不存在',True])], "call:open call:remove call:exists"),
    extra_validator="""actual_files = [(workspace/'note.txt').read_text(encoding='utf-8'),list((workspace/'raw.bin').read_bytes()),not (workspace/'remove.txt').exists(),(workspace/'keep').is_dir()]
expected_files = [input_data['replacement'],list(input_data['replacement'].encode('utf-8')),True,True]
checks.append({'id':'disk-state','expected':expected_files,'actual':actual_files,'passed':actual_files==expected_files})
""", extra_expected=lambda d:[{'id':'disk-state','expected':[d['replacement'],list(d['replacement'].encode('utf-8')),True,True]}])

JSON = project(lesson("json_persistence_lab", "关闭之后仍能读取", "d19.json_encode d19.json_file_persistence",
    "将data中的payload用dumps编码（ensure_ascii=False,indent=2），再用dump写record.json；启动另一Python进程load该文件。输出 [编码后loads值,子进程读取值,中文未转义,包含缩进换行]。",
    "JSON只表示数据，不保存Python类或函数。dumps返回字符串，dump向文件写入；loads解析字符串，load从文件读取。UTF-8文件编码和ensure_ascii=False是两件事：前者控制字节，后者控制是否把中文写成\\u转义。indent=2便于人读。另一个进程重读能证明数据确实已持久化，而不是只保留在内存变量中。",
    "import json\ntext=json.dumps({'站点':['北门']},ensure_ascii=False,indent=2)\nprint(json.loads(text))  # {'站点':['北门']}",
    ["encoded=json.dumps(payload,ensure_ascii=False,indent=2)。", "with open(...,'w',encoding='utf-8')后json.dump；退出with再启动子进程。", "subprocess.check_output([sys.executable,'-c',...])读取结果，json.loads还原。"],
    r"""import subprocess, sys
payload = data['payload']
encoded = json.dumps(payload,ensure_ascii=False,indent=2)
with open('record.json','w',encoding='utf-8') as f:
    json.dump(payload,f,ensure_ascii=False,indent=2)
script = "import json; print(json.dumps(json.load(open('record.json',encoding='utf-8')),ensure_ascii=False))"
loaded = json.loads(subprocess.check_output([sys.executable,'-c',script],text=True))
result = [json.loads(encoded),loaded,'\\u' not in encoded,'\n  ' in encoded]""",
    [("嵌套记录",dict(payload={'name':'北门','values':[1,2]}),[{'name':'北门','values':[1,2]},{'name':'北门','values':[1,2]},True,True]),
     ("空数组",dict(payload={'items':[]}),[{'items':[]},{'items':[]},True,True]),
     ("布尔空值",dict(payload={'ready':True,'note':None}),[{'ready':True,'note':None},{'ready':True,'note':None},True,True]),
     ("负数",dict(payload={'温度':-3}),[{'温度':-3},{'温度':-3},True,True])], "call:dumps call:dump call:check_output"),
    extra_validator=r"""raw = (workspace/'record.json').read_text(encoding='utf-8')
persisted = [json.loads(raw), '\\u' not in raw, '\n  ' in raw]
expected_disk = [input_data['payload'],True,True]
checks.append({'id':'persisted-json','expected':expected_disk,'actual':persisted,'passed':persisted==expected_disk})
""", extra_expected=lambda d:[{'id':'persisted-json','expected':[d['payload'],True,True]}])

GROUPS = [group("file_io_workshop", "文件读写与持久化", [READ,MODES,JSON], "regex_cleanup_frequency")]
