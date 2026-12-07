# 第八章配套练习：包与虚拟环境

游戏中的`camp_requests`是预装离线课例，模仿状态码、JSON响应和超时这些常见概念。它只认识公开的`.camp`地址，不连接真实互联网，也不会安装第三方包。`.camp`课例不能粘到浏览器当成实际服务使用。

虚拟环境是在游戏外为一个Python项目准备独立依赖目录，让不同项目的包版本互不干扰。以下练习在你另建的空文件夹里执行，不在游戏代码框中执行。

1. 用`python -m venv .venv`创建环境。
2. Windows用`.venv\Scripts\python.exe -m pip --version`查看这个环境自己的包管理工具。无需修改PowerShell执行策略，也不必先激活环境。
3. 用`.venv\Scripts\python.exe -m pip list`观察当前环境安装了什么。
4. 项目确实需要第三方包时，才用该环境的`python -m pip install 包名`安装明确需要的依赖，并记录版本。安装会访问包源；游戏主线不依赖此步骤。

`import`让代码使用已经存在的模块；`pip install`把第三方包安装到环境，两者不是同一个动作。标准库里的`json`、`datetime`、`statistics`和`csv`随Python提供，不需要再安装。
