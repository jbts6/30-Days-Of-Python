"""最后一章把已有概念连成真正可调用的营地服务。"""

LESSONS = {
    "guide_data": {
        "id": "guide_data", "name": "旅人告示牌", "label": "营地服务广场", "chapter": 10, "number": "35",
        "title": "把欢迎词装进可传递的数据", "description": "告示牌上的欢迎词，之后也要交给服务读取。用字典组织字段，再转换成可以传递的JSON文字。",
        "clue": "Python字典和JSON文字不是同一种值。json.dumps把数据编码成JSON；json.loads把文字解析回来。",
        "materials": [], "scaffold": "write", "seed": "",
        "goal": "创建字典，camp 字段取 camp_name，message 字段取 welcome。用 json 模块将它转换成 JSON 文字并打印。键顺序、空格和中文转义不影响结果。",
        "syntax": [
            {"code": "dict 与 JSON", "text": "字典把键映射到值。JSON 是文本格式，对象的键必须是字符串，布尔值和空值也有专门的拼写。"},
            {"code": "json.dumps(obj)", "text": "标准库 json 的序列化函数，返回 str。ensure_ascii 控制非 ASCII 字符是否转义，转义前后的数据含义相同。"}
        ],
        "hints": [
            "先辨认现场变量和对外字段名，二者可能不同。",
            "数据结构适合在程序内取值，对外传递时需要文本格式。",
            "把输出想象成另一段程序要解析的输入，检查键和字符串的引号。"
        ],
        "activate": "立起旅人告示牌", "done": "欢迎词已经成为结构化数据。接下来让不同入口返回不同内容。", "concept": "你学会了：把字典编码成可传递的JSON文字",
        "reference": "Chinese/19_file_handling_cn.md", "reference_title": "第 19 天 · JSON数据",
        "roles": {"camp_name": "这份告示所属的营地", "welcome": "提供给旅人的欢迎词"},
        "scenarios": [{"label": "微光欢迎词", "inputs": {"camp_name": "微光营地", "welcome": "路灯为你亮着"}}, {"label": "溪边欢迎词", "inputs": {"camp_name": "溪边营地", "welcome": "来喝一杯水"}}, {"label": "林间欢迎词", "inputs": {"camp_name": "林间营地", "welcome": "歇一歇再出发"}}]
    },
    "route_desk": {
        "id": "route_desk", "name": "入口分流台", "label": "营地服务广场", "chapter": 10, "number": "36",
        "title": "同一个服务，认出不同入口", "description": "请求路径说明旅人要找什么。根路径/显示欢迎词，/water显示水渠状态，未知入口要明确告诉对方。",
        "clue": "路由本质上可以先用函数和条件判断理解：接收path，返回对应内容。这个函数在下一关会接到服务请求上。",
        "materials": [], "scaffold": "write", "seed": "",
        "goal": "定义 route 函数，路径 / 返回 welcome，/water 返回“水渠通畅”，其他路径返回“没有这个入口”。用 request_path 调用并打印返回值。",
        "syntax": [
            {"code": "def 与 return", "text": "函数可以接收路径字符串作为参数。return 交回结果并结束这次调用，函数内显示和函数返回是两个动作。"},
            {"code": "if、elif、else", "text": "按顺序判断，执行第一个成立的分支。else 接住其余情况。比较完整路径时，斜杠也是字符串的一部分。"}
        ],
        "hints": [
            "先把已知路径和未知路径分开。",
            "函数负责给出内容，调用者负责显示内容。",
            "若屏幕多了一行 None，检查函数把什么交回给了调用者。"
        ],
        "activate": "接通入口分流台", "done": "入口能分流了。下面让它真正形成一次请求和响应。", "concept": "你学会了：用函数与条件判断理解服务路由",
        "reference": "Chinese/26_python_web_cn.md", "reference_title": "第 26 天 · Python Web",
        "roles": {"request_path": "这次旅人访问的路径", "welcome": "根路径应返回的欢迎内容"},
        "scenarios": [{"label": "访问欢迎页", "inputs": {"request_path": "/", "welcome": "欢迎来到微光营地"}}, {"label": "查看水渠", "inputs": {"request_path": "/water", "welcome": "欢迎来到微光营地"}}, {"label": "未知入口", "inputs": {"request_path": "/missing", "welcome": "欢迎来到微光营地"}}]
    },
    "wsgi_gate": {
        "id": "wsgi_gate", "name": "服务试验台", "label": "营地服务广场", "chapter": 10, "number": "37",
        "title": "真正接住一次请求", "description": "WSGI是Python应用与服务之间的一种约定。app接收请求环境environ和响应回调start_response；课程客户端在同一进程调用它，不开放网络端口。",
        "clue": "start_response先设置状态和内容类型，app返回一组字节作为正文。文字通过encode('utf-8')变成字节；print并不是返回网页内容。",
        "materials": [], "scaffold": "write", "seed": "",
        "goal": "定义 WSGI 应用 app，以 200 状态返回 message 的 UTF-8 纯文本正文。用 camp_web.request 访问根路径，分两行打印状态码和正文。",
        "syntax": [
            {"code": "WSGI · 应用接口", "text": "应用是可调用对象。第一个参数 environ 是请求环境字典，第二个参数 start_response 是用来提交响应信息的回调。"},
            {"code": "start_response(status, headers)", "text": "状态是含数字和原因的字符串，如 200 OK。响应头是由名称和值组成的二元组列表，Content-Type 描述正文的媒体类型。"},
            {"code": "str.encode 与 bytes", "text": "应用返回可迭代的字节串集合。字符串的 encode 方法按指定编码产生 bytes，直接迭代 bytes 则会得到整数。"},
            {"code": "camp_web.request(app, path)", "text": "营地客户端接收应用本身与路径，返回响应。status_code 是整数，text 是解码后的正文。"}
        ],
        "hints": [
            "分清服务端交出的字节和客户端看到的文字。",
            "状态信息和正文走两个不同的出口。查看 WSGI 回调的参数类型。",
            "检查应用返回的集合中每一项的类型，再确认传给客户端的是应用本身。"
        ],
        "activate": "通过营地服务试验", "done": "你的应用接住了请求。把前面几步组合起来，制作最终营地指南。", "concept": "你学会了：应用通过状态、响应头和字节正文回应请求",
        "reference": "Chinese/26_python_web_cn.md", "reference_title": "第 26 天 · Python Web",
        "roles": {"message": "这次服务应该返回的正文文字"},
        "scenarios": [{"label": "欢迎旅人", "inputs": {"message": "欢迎来到营地"}}, {"label": "补给提醒", "inputs": {"message": "交接柜里有一份补给"}}, {"label": "天气提醒", "inputs": {"message": "雨停了，可以出发"}}]
    },
    "camp_guide": {
        "id": "camp_guide", "name": "营地指南亭", "label": "营地服务广场", "chapter": 10, "number": "38",
        "title": "给下一位旅人留下一份指南", "description": "选择一个指南主题，把营地名字、主题和指引内容连接起来。程序将在同一进程接受指南、健康检查和未知入口三种请求。",
        "clue": "三个分支分别负责不同用途：指南返回JSON数据，健康检查返回ready=true，未知路径返回404和说明。JSON用true，Python字典里写True。",
        "materials": [], "scaffold": "write", "seed": "",
        "goal": "定义 WSGI 应用 app，用 camp_web.request 依次访问 request_paths，每行打印状态码、空格和正文。/guide 返回 200 和 JSON，camp、theme、message 分别取自 camp_name、theme、guide_message。/health 返回 200 和 ready 为真的 JSON 对象。其他路径返回 404 和“没有这个入口”。",
        "syntax": [
            {"code": "WSGI · environ", "text": "请求环境是字典，PATH_INFO 保存当前路径。一次请求对应一次应用调用，各次响应独立。"},
            {"code": "start_response 与正文", "text": "回调接收状态文字和响应头元组列表。正文由可迭代对象提供，每一项都须为 bytes。Content-Type 要与正文格式一致。"},
            {"code": "json.dumps 与 str.encode", "text": "前者把数据序列化为 JSON 字符串，后者把字符串编码成字节。应用可以按路径选择 JSON 或纯文本。"},
            {"code": "camp_web.request", "text": "参数是应用和路径。返回对象的 status_code 表示状态码，text 是解码后的正文。"}
        ],
        "hints": [
            "把每个路径对应的状态、正文类型、字段分别列出来。",
            "同一应用会接到多次请求，某次请求的正文不能流到下一次。",
            "逐行检查未知路径和健康检查。注意 Python 布尔值转成 JSON 后的写法。"
        ],
        "activate": "保存营地指南，迎接旅人", "done": "营地指南交给了夜班的人。船回来后，他们照着指南去岸边接应，阿岚把艾尔通带回了营地。", "concept": "你完成了：把数据、函数、条件、JSON和请求响应组合成营地服务",
        "reference": "Chinese/26_python_web_cn.md", "reference_title": "第 26 天 · Web与服务",
        "roles": {"camp_name": "营地名称", "theme": "这份指南的主题", "guide_message": "该主题要提供给旅人的指引", "request_paths": "将逐个实际调用应用的三个入口"},
        "scenarios": [{"label": "饮水指南", "inputs": {"camp_name": "微光营地", "theme": "饮水", "guide_message": "沿水车小路取水", "request_paths": ["/guide", "/health", "/missing"]}}, {"label": "补给指南", "inputs": {"camp_name": "溪边营地", "theme": "补给", "guide_message": "交接柜里留着包裹", "request_paths": ["/guide", "/health", "/unknown"]}}, {"label": "巡林指南", "inputs": {"camp_name": "林间营地", "theme": "巡林", "guide_message": "跟随伙伴走过石桥", "request_paths": ["/guide", "/health", "/lost"]}}]
    }
}
