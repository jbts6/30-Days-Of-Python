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
        "materials": [], "scaffold": "modify", "seed": 'import camp_requests\n\nresponse = camp_requests.get(node_url, timeout=1)\nprint(response.text)',
        "goal": "向node_url发起离线请求，只打印响应状态码。换成缺失或暂忙节点时，也要准确显示返回的数字。",
        "syntax": [{"code": "response.status_code", "text": "读取响应对象的状态码属性。"}, {"code": "response.text", "text": "读取响应的文字内容；这不是状态码。"}],
        "hints": ["现在显示的是一整段JSON文字。任务需要先判断这次请求的状态。", "响应对象用status_code保存状态码，读取属性不加括号。", '某次响应：\nprint(response.status_code)\nprint(response.text)\n前者描述状态，后者是内容；本关只需要其中一种。'],
        "activate": "接通测试信号", "done": "你能区分成功和失败状态了。下一站从成功响应里取出数据。", "concept": "你学会了：请求响应包含状态码和内容",
        "reference": "Chinese/20_python_package_manager_cn.md", "reference_title": "第 20 天 · 包与请求工具",
        "roles": {"node_url": "离线课例地址，只在预装适配器内响应"},
        "scenarios": [{"label": "成功200", "inputs": {"node_url": "https://north.camp/status"}}, {"label": "缺失404", "inputs": {"node_url": "https://north.camp/missing"}}, {"label": "暂忙503", "inputs": {"node_url": "https://north.camp/busy"}}]
    },
    "signal_data": {
        "id": "signal_data", "name": "气象接收器", "label": "山谷通讯站", "chapter": 8, "number": "28",
        "title": "从响应里取出一项数据", "description": "成功响应的JSON包括station、message和temperature。接收器只需要气温，不需要把整份数据贴在显示屏上。",
        "clue": "response.json()把响应内容解析为字典。先调用方法得到数据，再按temperature这个键读取数值。",
        "materials": [], "scaffold": "modify", "seed": 'import camp_requests\n\nresponse = camp_requests.get(node_url, timeout=1)\ndata = response.json()\nprint(data["station"])',
        "goal": "解析离线节点的JSON响应，只打印temperature温度值。保留请求与解析，改正最后取得的字段。",
        "syntax": [{"code": "data = response.json()", "text": "json是方法，需要括号；结果是可以按键访问的数据。"}],
        "hints": ["现在显示站名，说明请求和解析都正常。要换的是字典中的哪个键？", "temperature是温度字段；数据来自当前响应，不要把某一站的数字写死。", '另一份天气数据：\nreport = response.json()\nprint(report["humidity"])\n按你需要的字段名读取，而不是直接打印整个字典。'],
        "activate": "点亮气象接收器", "done": "各站的温度能准确读出来了。林间偶尔断线，还需要处理超时。", "concept": "你学会了：解析响应JSON并读取所需字段",
        "reference": "Chinese/20_python_package_manager_cn.md", "reference_title": "第 20 天 · 包与请求工具",
        "roles": {"node_url": "返回station、message、temperature的离线节点"},
        "scenarios": [{"label": "北坡18度", "inputs": {"node_url": "https://north.camp/status"}}, {"label": "水渠23度", "inputs": {"node_url": "https://river.camp/status"}}, {"label": "营地16度", "inputs": {"node_url": "https://camp.camp/status"}}]
    },
    "signal_retry": {
        "id": "signal_retry", "name": "断线重连器", "label": "山谷通讯站", "chapter": 8, "number": "29",
        "title": "超时以后，再试一次", "description": "这三条离线课例每次运行的首次请求都会抛出Timeout，第二次成功。用上一章的异常处理，把一次失败变成有界重试。",
        "clue": "try内先请求，except camp_requests.Timeout只处理超时。重试成功后，从response.json()读出message；本题不需要无限循环。",
        "materials": [], "scaffold": "complete", "seed": 'import camp_requests\n\ntry:\n    response = camp_requests.get(node_url, timeout=1)\n    print(response.json()["message"])\nexcept camp_requests.Timeout:\n    print("没有收到")',
        "goal": "首次超时后只重试一次，并打印成功响应中的message。不要打印异常或额外说明；每次运行都从首次请求开始。",
        "syntax": [{"code": "except camp_requests.Timeout:", "text": "捕获这个适配器定义的超时类型，在分支内执行一次补救操作。"}],
        "hints": ["异常分支现在只说没有收到。想让它真正恢复，需要再做哪一个动作？", "在except中再请求一次，再解析message并打印；不需要改变node_url。", '另一种重试：\ntry:\n    result = read_once()\nexcept TemporaryError:\n    result = read_once()\nprint(result)\n重试次数是明确有限的。'],
        "activate": "启用一次重连", "done": "断线不再让通讯直接停住。最后把几个节点的消息排在一起。", "concept": "你学会了：识别超时并进行一次明确的重试",
        "reference": "Chinese/17_exception_handling_cn.md", "reference_title": "第 17 天 · 异常与补救",
        "roles": {"node_url": "首次超时、第二次成功的固定离线节点"},
        "scenarios": [{"label": "北坡重连", "inputs": {"node_url": "https://north.camp/unstable"}}, {"label": "水渠重连", "inputs": {"node_url": "https://river.camp/unstable"}}, {"label": "营地重连", "inputs": {"node_url": "https://camp.camp/unstable"}}]
    },
    "relay_messages": {
        "id": "relay_messages", "name": "消息汇流台", "label": "山谷通讯站", "chapter": 8, "number": "30",
        "title": "按清单接起远方的回声", "description": "沿用水渠学到的for，逐个读取列表中的节点。每行要说明消息来自哪里，清单换顺序时，输出也要跟着换。",
        "clue": "一次请求得到一个响应；循环里依次请求、解析、打印。无需一次把所有数据拼成一个很长的字符串。",
        "materials": [], "scaffold": "modify", "seed": 'import camp_requests\n\nfor url in node_urls:\n    response = camp_requests.get(url, timeout=1)\n    data = response.json()\n    print(data["station"])',
        "goal": "按node_urls顺序请求各节点，每行打印“站名：消息”，分别取station和message字段。",
        "syntax": [{"code": "for url in urls:", "text": "当前url每轮会变成列表中的下一项，把它交给请求方法。"}],
        "hints": ["循环已经保留了清单顺序，但每行只有站名。还缺哪一段内容？", "把station、中文冒号和message拼接后打印；每次都使用本轮解析的数据。", '另一份通知清单：\nfor card in cards:\n    print(card["sender"] + "：" + card["text"])\n保持逐项读取和逐行展示。'],
        "activate": "让通讯站收到回声", "done": "东岸哨点确认，艾尔通还在北边石屋。阿岚去找气象员和船主商量出发时间。", "concept": "你学会了：把循环、请求、解析与消息拼接组成完整流程",
        "reference": "Chinese/20_python_package_manager_cn.md", "reference_title": "第 20 天 · 包与请求工具",
        "roles": {"node_urls": "本次需要联系的离线节点，按列表顺序处理"},
        "scenarios": [{"label": "北坡到水渠", "inputs": {"node_urls": ["https://north.camp/status", "https://river.camp/status"]}}, {"label": "先营地再北坡", "inputs": {"node_urls": ["https://camp.camp/status", "https://north.camp/status"]}}, {"label": "三站联络", "inputs": {"node_urls": ["https://river.camp/status", "https://camp.camp/status", "https://north.camp/status"]}}]
    }
}
