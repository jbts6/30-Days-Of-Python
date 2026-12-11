"""可信调用插桩：只记录学生程序实际执行的调用，不执行替代解法。"""

LIVE_OBSERVER = r'''import contextlib,io,os,shutil,tempfile,sys
from pathlib import Path
events=[]
def compact(value):
    if hasattr(value,'tolist'):
        try:
            return value.tolist()
        except (TypeError,ValueError):
            return None
    if isinstance(value,(str,int,float,bool,list,dict,type(None))):
        return value
    return None
def record_call(function,invoked,*args,**kwargs):
    name=getattr(function,'__name__','')
    owner=getattr(function,'__self__',None)
    module=getattr(function,'__module__','') or type(owner if owner is not None else function).__module__
    event={'name':name,'invoked':invoked,'module':module,'owner':getattr(owner,'name',None),'args':compact(list(args))}
    events.append(event)
    try:
        value=function(*args,**kwargs)
        event['returned']=compact(value)
        return value
    except Exception as error:
        event['error']=type(error).__name__
        raise
class Calls(ast.NodeTransformer):
    def visit_Call(self,node):
        self.generic_visit(node)
        invoked=node.func.attr if isinstance(node.func,ast.Attribute) else node.func.id if isinstance(node.func,ast.Name) else ''
        replacement=ast.Call(func=ast.Name(id='_camp_record_call',ctx=ast.Load()),args=[node.func,ast.Constant(invoked),*node.args],keywords=node.keywords)
        return ast.copy_location(replacement,node)
namespace={'__name__':'__main__','_camp_record_call':record_call}
original_cwd=os.getcwd()
original_path=list(sys.path)
execution_error=None
try:
    with tempfile.TemporaryDirectory(prefix='course-observe-') as directory:
        sandbox=Path(directory)
        for source in workspace.rglob('*'):
            relative=source.relative_to(workspace)
            if any(part in ('.venv','rebuild','__pycache__') for part in relative.parts):
                continue
            if source.is_file() and (source.suffix=='.py' or str(relative)=='input.json' or relative.parts[0]=='fixtures'):
                destination=sandbox/relative
                destination.parent.mkdir(parents=True,exist_ok=True)
                shutil.copyfile(source,destination)
        tree=Calls().visit(ast.parse((sandbox/'main.py').read_text(encoding='utf-8')))
        ast.fix_missing_locations(tree)
        namespace['__file__']=str(sandbox/'main.py')
        os.chdir(sandbox)
        sys.path.insert(0,str(sandbox))
        with contextlib.redirect_stdout(io.StringIO()),contextlib.redirect_stderr(io.StringIO()):
            exec(compile(tree,str(sandbox/'main.py'),'exec'),namespace)
except Exception as error:
    execution_error=type(error).__name__+': '+str(error)
finally:
    os.chdir(original_cwd)
    sys.path[:]=original_path
required=[rule[5:] for rule in requirements if rule.startswith('call:')]
optional=set()
if target=='numpy_reshape_copy' and input_data['rows']*input_data['cols']!=len(input_data['values']):
    optional.add('flatten')
if target=='numpy_missing_values' and not any(value is not None for value in input_data['values']):
    optional.update(['nanmean','where'])
if target=='numpy_normal_samples' and input_data['std']==0:
    optional.add('std')
if target=='requests_json_analysis' and expected[0] is None:
    optional.add('pstdev')
if target=='pandas_aligned_columns' and expected[0]=='非法数字':
    optional.update(['astype','Series','round'])
if target=='pandas_outlier_replacement' and not expected[1]:
    optional.add('mean')
if target=='xml_tree_reader' and not expected[2]:
    optional.add('itertext')
if target=='html_table_to_json' and not expected[3]:
    optional.update(['find_all','get_text'])
allowed_modules=('builtins','_io','io','numpy','pandas','json','csv','_csv','xml','openpyxl','collections','requests','bs4','webbrowser','subprocess','posixpath','genericpath','pathlib','os','posix','matplotlib','seaborn','campkit','re','statistics')
if target.startswith(('numpy_','pandas_')):
    allowed_modules=('numpy','pandas')
observed_names={name for event in events if event['module'].startswith(allowed_modules) for name in (event['name'],event['invoked'])}
actual_calls=[name in observed_names or name in optional for name in required]
checks.append({'id':'live-required-calls','expected':[True]*len(required),'actual':actual_calls,'passed':all(actual_calls) and execution_error is None})
live_result=namespace.get('result')
checks.append({'id':'live-computation','expected':expected,'actual':live_result,'passed':live_result==expected and execution_error is None})
if target=='file_read_methods':
    file_calls=[event for event in events if event['name'] in ('read','readlines') and Path(str(event['owner'])).name=='notes.txt']
    reads=[event.get('returned') for event in file_calls if event['name']=='read']
    lines=[event.get('returned') for event in file_calls if event['name']=='readlines']
    concrete=input_data['text'] in reads and input_data['text'][:input_data['n']] in reads and expected[2] in lines
    checks.append({'id':'target-api-values','expected':True,'actual':concrete,'passed':concrete})
if target=='numpy_reshape_copy':
    reshapes=[event for event in events if event['name']=='reshape' and event['module'].startswith('numpy')]
    flattened=[event.get('returned') for event in events if event['name']=='flatten' and event['module'].startswith('numpy')]
    if expected=='形状不匹配':
        concrete=any(event.get('error')=='ValueError' for event in reshapes)
    else:
        concrete=any(event.get('returned')==expected[0] for event in reshapes) and input_data['values'] in flattened
    checks.append({'id':'target-api-values','expected':True,'actual':concrete,'passed':concrete})
'''


def live_expected(entry, inputs, expected):
    """与运行时观察一致的宿主断言，不把预期交给学生程序。"""
    required=[rule for rule in entry['requires'] if rule.startswith('call:')]
    checks=[{'id':'live-required-calls','expected':[True]*len(required)},
            {'id':'live-computation','expected':expected}]
    if entry['id'] in ('file_read_methods','numpy_reshape_copy'):
        checks.append({'id':'target-api-values','expected':True})
    return checks
