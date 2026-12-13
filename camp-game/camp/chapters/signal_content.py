"""离线响应有公开协议；这里不把模拟请求说成真实联网。"""
STATIONS = {
    "north": {"station": "北坡站", "message": "山路畅通", "temperature": 18},
    "river": {"station": "水渠站", "message": "水流稳定", "temperature": 23},
    "camp": {"station": "营地站", "message": "路灯常亮", "temperature": 16},
}
LESSONS = {
    "signal_status": {
        "id": "signal_status", "name": "信号测试台", "label": "山谷通讯站", "chapter": 8, "number": "27",
        "title": "收到响应，先看状态", "description": "本章使用离线模拟节点，不会访问外网。预装camp_requests的get返回响应对象，先区分成功、缺失和暂忙。",
        "clue": "response.status_code是状态码：200成功，404没有找到，503暂时无法服务。response.text则是内容，两者用途不同。",
        "materials": [], "scaffold": "write", "seed": "",
        "goal": "用 camp_requests 请求 node_url，只打印响应状态码。节点缺失或暂忙时也要显示返回的数字。",
        "syntax": [
            {"code": "camp_requests.get(url, timeout=…)", "text": "这是营地的离线请求模块。get 接收地址，timeout 按秒限制等待时间。请求收到回信时返回响应对象。"},
            {"code": "status_code 与 text", "text": "响应的 status_code 是整数状态码，text 是正文字符串。服务器报告错误时也可能有完整的响应。"}
        ],
        "hints": [
            "回信有正文，也有描述这次请求结果的数字。",
            "先辨认 get 的返回类型，再查看它公开的属性。",
            "切换到缺失节点。即使正文里没有站点资料，也应能读到状态。"
        ],
        "activate": "接通测试信号", "done": "你能区分成功和失败状态了。下一站从成功响应里取出数据。", "concept": "你学会了：请求响应包含状态码和内容",
        "reference": "Chinese/20_python_package_manager_cn.md", "reference_title": "第 20 天 · 包与请求工具",
        "roles": {"node_url": "离线课例地址，只在预装适配器内响应"},
        "scenarios": [{"label": "成功200", "inputs": {"node_url": "https://north.camp/status"}}, {"label": "缺失404", "inputs": {"node_url": "https://north.camp/missing"}}, {"label": "暂忙503", "inputs": {"node_url": "https://north.camp/busy"}}]
    },
    "signal_data": {
        "id": "signal_data", "name": "气象接收器", "label": "山谷通讯站", "chapter": 8, "number": "28",
        "title": "从响应里取出一项数据", "description": "成功响应的JSON包括station、message和temperature。接收器只需要气温，不需要把整份数据贴在显示屏上。",
        "clue": "response.json()把响应内容解析为字典。先调用方法得到数据，再按temperature这个键读取数值。",
        "materials": [], "scaffold": "write", "seed": "",
        "goal": "用 camp_requests 请求 node_url，解析响应的 JSON 正文，只打印 temperature 对应的温度值。",
        "syntax": [
            {"code": "camp_requests · 响应", "text": "get 接收节点地址并返回响应。text 是原始字符串，json() 是解析正文的方法，调用时需要括号。"},
            {"code": "dict · 字段", "text": "JSON 对象会变成字典。字段名作为键，字段值各有自己的类型，取出数字后可以直接计算。"}
        ],
        "hints": [
            "响应对象、原始正文和解析后的数据是三个不同层次。",
            "检查节点给出的字段名，区分站名和温度。",
            "最终显示的是一个数。若仍带花括号，看看手里的值是否还是一整份记录。"
        ],
        "activate": "点亮气象接收器", "done": "各站的温度能准确读出来了。林间偶尔断线，还需要处理超时。", "concept": "你学会了：解析响应JSON并读取所需字段",
        "reference": "Chinese/20_python_package_manager_cn.md", "reference_title": "第 20 天 · 包与请求工具",
        "roles": {"node_url": "返回station、message、temperature的离线节点"},
        "scenarios": [{"label": "北坡18度", "inputs": {"node_url": "https://north.camp/status"}}, {"label": "水渠23度", "inputs": {"node_url": "https://river.camp/status"}}, {"label": "营地16度", "inputs": {"node_url": "https://camp.camp/status"}}]
    },
    "signal_retry": {
        "id": "signal_retry", "name": "断线重连器", "label": "山谷通讯站", "chapter": 8, "number": "29",
        "title": "超时以后，再试一次", "description": "这三条离线课例每次运行的首次请求都会抛出Timeout，第二次成功。用上一章的异常处理，把一次失败变成有界重试。",
        "clue": "try内先请求，except camp_requests.Timeout只处理超时。重试成功后，从response.json()读出message；本题不需要无限循环。",
        "materials": [], "scaffold": "write", "seed": "",
        "goal": "用 camp_requests 请求 node_url。首次超时后只重试一次，打印成功响应中的 message，不打印额外说明。",
        "syntax": [
            {"code": "camp_requests.Timeout", "text": "超过等待时间会抛出这个异常，此时拿不到本次响应。与收到具有错误状态码的响应不同。"},
            {"code": "try 与 except", "text": "发生匹配的异常时会跳过 try 中余下的语句，进入 except 分支。分支中再次发生的异常不会由同一个 except 接住。"},
            {"code": "响应与正文", "text": "get 的每次调用都是一次新请求。成功响应的 json() 方法把正文解析成 Python 对象。"}
        ],
        "hints": [
            "想一想请求超时时，程序还能读到响应对象吗？",
            "只让超时这一条路径有第二次机会，正常返回时应跳过它。",
            "两条路径最终需要相同的信息。检查每次运行的请求次数和输出行数。"
        ],
        "activate": "启用一次重连", "done": "断线不再让通讯直接停住。最后把几个节点的消息排在一起。", "concept": "你学会了：识别超时并进行一次明确的重试",
        "reference": "Chinese/17_exception_handling_cn.md", "reference_title": "第 17 天 · 异常与补救",
        "roles": {"node_url": "首次超时、第二次成功的固定离线节点"},
        "scenarios": [{"label": "北坡重连", "inputs": {"node_url": "https://north.camp/unstable"}}, {"label": "水渠重连", "inputs": {"node_url": "https://river.camp/unstable"}}, {"label": "营地重连", "inputs": {"node_url": "https://camp.camp/unstable"}}]
    },
    "relay_messages": {
        "id": "relay_messages", "name": "消息汇流台", "label": "山谷通讯站", "chapter": 8, "number": "30",
        "title": "按清单接起远方的回声", "description": "沿用水渠学到的for，逐个读取列表中的节点。每行要说明消息来自哪里，清单换顺序时，输出也要跟着换。",
        "clue": "一次请求得到一个响应；循环里依次请求、解析、打印。无需一次把所有数据拼成一个很长的字符串。",
        "materials": [], "scaffold": "write", "seed": "",
        "goal": "用 for 按 node_urls 的顺序逐一通过 camp_requests 请求节点。每行打印“站名：消息”，分别取自 station 和 message 字段。",
        "syntax": [
            {"code": "for · 顺序迭代", "text": "遍历列表时，循环变量每轮指向一个新元素。缩进内和缩进外的输出次数不同。"},
            {"code": "camp_requests.get 与 json()", "text": "get 一次接收一个地址，返回响应对象。响应的 json() 方法解析正文，其中的 JSON 对象会变成字典。"},
            {"code": "print · sep", "text": "传入多个值时，sep 控制值之间的分隔文本。中文和英文标点是不同的字符。"}
        ],
        "hints": [
            "清单里每个地址都对应一行回信。",
            "每轮都要从当次响应中读取所需字段，避免沿用上一站的数据。",
            "在清单顺序改变时，确认第一行也随之改变。注意站名与消息之间的标点。"
        ],
        "activate": "让通讯站收到回声", "done": "东岸哨点确认，艾尔通还在北边石屋。阿岚去找气象员和船主商量出发时间。", "concept": "你学会了：把循环、请求、解析与消息拼接组成完整流程",
        "reference": "Chinese/20_python_package_manager_cn.md", "reference_title": "第 20 天 · 包与请求工具",
        "roles": {"node_urls": "本次需要联系的离线节点，按列表顺序处理"},
        "scenarios": [{"label": "北坡到水渠", "inputs": {"node_urls": ["https://north.camp/status", "https://river.camp/status"]}}, {"label": "先营地再北坡", "inputs": {"node_urls": ["https://camp.camp/status", "https://north.camp/status"]}}, {"label": "三站联络", "inputs": {"node_urls": ["https://river.camp/status", "https://camp.camp/status", "https://north.camp/status"]}}]
    }
}
