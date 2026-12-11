# 本机实践：从安装 Python 到运行独立程序

对应原教程第1天的安装、交互命令行和编辑器实践，以及第23、26天的环境与运行方式。游戏实验台运行在临时容器中；完成容器关卡不会替你安装本机 Python。本指南把两种环境分开说明，保留可重复的验收步骤。

## 1. 安装并确认解释器

Windows：从 Python 官方下载页进入 Windows 安装说明，使用官方 Python 安装管理器或官方安装包。先打开新的 PowerShell 窗口，运行 `py --version`；已有 Python 3.14 可直接继续。使用安装管理器时，可用 `py install 3.14` 安装指定系列，再运行 `py -3.14 --version`。传统启动器没有 `install` 子命令，应通过官方安装包安装，不把“子命令不存在”当成 Python 代码错误。

macOS：使用 Python 官方 macOS 安装包后重新打开终端，运行 `python3 --version`。Linux：通过发行版的软件管理器安装 Python 3 和 venv 支持，再运行 `python3 --version`。本课程参考环境为 Python 3.14；系统工具可能依赖系统自带 Python，不需要替换系统解释器。

确认命令实际指向哪个解释器：

```powershell
py -3.14 -c "import sys; print(sys.version); print(sys.executable)"
```

macOS/Linux 把开头的 `py -3.14` 换成 `python3`。输出应包含版本号和解释器绝对路径。出现“找不到命令”时，重新打开终端，检查安装是否成功及官方 PATH/启动器说明；不要在 Python 的 `>>>` 提示符后输入这条终端命令。

## 2. 交互命令行：一行一行求值

在终端输入 `py -3.14`（macOS/Linux 为 `python3`），看到 `>>>` 后输入下面代码。`>>>` 和 `...` 是提示符，复制时不要带上。

```python
2 + 3
type(5)
name = '小灯'
print('你好，' + name)
len(name)
help(str.upper)
```

前四个可见结果依次为 `5`、`<class 'int'>`、赋值不显示结果、`你好，小灯`；`len(name)` 为 `2`。`help()` 会打开帮助，分页时按 q 返回。继续输入：

```python
for number in range(3):
    print(number)

```

循环体前是4个空格；最后输入空行，程序才开始执行并依次显示0、1、2。缩进是语法的一部分。`1 / 0` 会产生 ZeroDivisionError，解释器仍可继续使用；输入 `exit()` 退出。也可在 Windows 用 Ctrl+Z 后回车，在 macOS/Linux 用 Ctrl+D 结束输入。

验收：能解释终端与 `>>>` 的区别，能观察“表达式自动显示结果、赋值不显示结果”，能完成一次多行循环并退出。

## 3. 用编辑器保存脚本

使用已有文本编辑器或 VS Code，新建一个练习文件夹；在编辑器中打开整个文件夹，新建 `hello.py`，以 UTF-8 保存。VS Code 可安装官方 Python 扩展，再通过“Python: Select Interpreter”选择上一步确认的解释器。不要把文件保存成 `hello.py.txt`。

```python
from pathlib import Path
import sys

name = input('你的名字：').strip() or '旅人'
message = f'你好，{name}！'
print(message)
Path('greeting.txt').write_text(message, encoding='utf-8')
print('解释器：', sys.executable)
print('工作目录：', Path.cwd())
```

在编辑器内置终端中进入该文件夹，运行 `py -3.14 hello.py`（macOS/Linux 为 `python3 hello.py`）。输入“小灯”后应显示“你好，小灯！”，并在打印出的工作目录生成 `greeting.txt`。打开文件确认内容，再把名字改为空行，观察默认值“旅人”。

相对路径由工作目录决定，不一定等于脚本所在目录。出现“找不到文件”时先检查终端当前目录和实际文件名。脚本不像交互模式那样自动显示每个表达式的值，需要 `print()` 或明确写文件。修改代码后先保存再运行，错误提示中的文件名和行号指向执行的版本。

验收：保存、运行、修改并再次运行；能找到真正生成的文件；知道编辑器、解释器、工作目录分别负责什么。示例参考文件位于 `camp-game/guides/first_program.py`。

## 4. 为独立项目建立虚拟环境

每个项目建立自己的依赖环境。在项目目录执行：

```powershell
py -3.14 -m venv .venv
.venv/Scripts/python.exe -m pip --version
.venv/Scripts/python.exe -c "import sys; print(sys.prefix != sys.base_prefix)"
```

最后应输出 True。macOS/Linux 用 `python3 -m venv .venv`，随后把解释器路径换成 `.venv/bin/python`。直接调用环境内的解释器就能使用环境；激活只是缩短命令。PowerShell 的激活命令为 `.venv/Scripts/Activate.ps1`，macOS/Linux 为 `source .venv/bin/activate`；激活后用 `deactivate` 退出。不必为激活而修改系统执行策略。

```powershell
.venv/Scripts/python.exe -m pip install Flask==3.1.3 waitress==3.0.2
.venv/Scripts/python.exe -m pip list
.venv/Scripts/python.exe -m pip freeze > requirements.txt
.venv/Scripts/python.exe -m pip install -r requirements.txt
```

这些命令需要联网下载依赖；游戏项目实验台使用镜像内的离线 wheelhouse，学习的是同一个 pip/venv 机制。`python -m pip` 明确把包安装到对应解释器；切换解释器后找不到包，应检查环境，不能只重复执行裸 `pip`。需要卸载时使用同一解释器的 `-m pip uninstall 包名`。

## 5. 项目实验台与独立运行

项目关卡包含文件、运行命令和标准输入。每次提交会在四个独立临时环境中重建工作区；公开条件保存在 `input.json`。文件标签切换时修改会保留，刷新也会恢复完整项目草稿。产生的终端输出和图片用于观察；只有真实运行检查通过，才能启用对应工位。

文件不能使用绝对路径或 `..` 返回上级目录。临时工作区不会挂载玩家存档，也不会把实验代码写入个人目录。每张图必须严格小于1,000,000字节；绘图时可降低画布尺寸或 dpi，再检查文件实际字节数。

第26天使用 Flask 处理真实 HTTP 请求，Waitress 负责稳定的本地 WSGI 服务；第27天连接隔离的 MongoDB；第29天检查 API 状态码、数据校验和重启后的持久化。结营交付目录为 `camp-game/guides/capstone/`，按其 README 在独立目录运行和验收。

原教程的特定云平台发布流程会随服务政策变化。本课程提供实际可运行的本地生产服务、固定依赖和可移植部署文件，覆盖应用准备、配置与部署检查；没有执行任何第三方云账户开通或公网发布，不把本地成功等同于线上已经部署。

## 自查清单

- 能用版本命令找到实际解释器，并说明本机和游戏容器的区别。
- 能进入和退出交互命令行，输入表达式、变量、多行循环并查看帮助。
- 能用编辑器保存 UTF-8 的 `.py` 文件，在正确目录运行并观察输入、输出和文件。
- 能创建项目虚拟环境，把依赖安装到正确解释器并保存依赖清单。
- 能按结营项目说明启动、停止并重新启动服务，检查数据与错误响应。

## 官方说明

Python Windows 安装与启动器：https://docs.python.org/3.14/using/windows.html
Python 交互解释器：https://docs.python.org/3.14/tutorial/interpreter.html
虚拟环境：https://docs.python.org/3.14/library/venv.html
Flask 部署说明：https://flask.palletsprojects.com/en/stable/deploying/

本机实践由学习者按上述检查点实际完成；课程提供完整步骤和可运行参考，游戏不会凭阅读自动认定你的本机操作已通过。
