"""离线响应有公开协议；这里不把模拟请求说成真实联网。"""
STATIONS = {
    "north": {"station": "北坡站", "message": "山路畅通", "temperature": 18},
    "river": {"station": "水渠站", "message": "水流稳定", "temperature": 23},
    "camp": {"station": "营地站", "message": "路灯常亮", "temperature": 16},
}
LESSONS = {
    "signal_status": {
        "id": "signal_status", "name": "信号测试台", "label": "山谷通讯站", "chapter": 8, "number": "27",
        "title": "看看哪座站回了话", "description": "站里回了一个数字，叫作状态码。200 表示接通了，404 表示没找到这个地址，503 表示对方暂时忙。这里的通讯由营地模拟，不用联网。",
        "clue": "想知道请求有没有成功，看 response.status_code。想读对方说了什么，再看 response.text。",
        "materials": [], "scaffold": "write", "seed": "",
        "goal": "用 camp_requests.get 请求 node_url，只打印收到的状态码。即使是 404 或 503，也照样打印这个数字。",
        "syntax": [
            {"code": "camp_requests.get(node_url) · 模块函数", "text": "先写 import camp_requests，再调用模块里的 get。它会返回一个代表这次回复的对象，可以把它存到 response 里。可选参数 timeout 表示最多等几秒。"},
            {"code": "response.status_code · 属性", "text": "点号前是你保存的回复。读状态码用 response.status_code，读正文用 response.text。它们都是属性，末尾不加括号。"}
        ],
        "hints": [
            "要抄的是回复里的数字，不是整段文字。",
            "把 get 的返回值存起来。它的哪个属性表示状态码？",
            "换到“找不到地址”那组试试。没有站点资料，仍然能读出 404。"
        ],
        "activate": "接通信号", "done": "通讯员在地图上圈出了能接通的站。接下来，帮气象员问问各处的气温。", "concept": "你学会了：看状态码，判断请求有没有成功",
        "reference": "Chinese/20_python_package_manager_cn.md", "reference_title": "第 20 天 · 包与请求工具",
        "roles": {"node_url": "要联系的站点地址。这些地址只在营地里使用。"},
        "scenarios": [{"label": "接通了（200）", "inputs": {"node_url": "https://north.camp/status"}}, {"label": "找不到地址（404）", "inputs": {"node_url": "https://north.camp/missing"}}, {"label": "暂时忙（503）", "inputs": {"node_url": "https://north.camp/busy"}}]
    },
    "signal_data": {
        "id": "signal_data", "name": "气象接收器", "label": "山谷通讯站", "chapter": 8, "number": "28",
        "title": "读出回信里的气温", "description": "每封回信里都有站名、消息和气温。试着把回信读成字典，找出 temperature 这一项。只要数字，不用加“度”。",
        "clue": "调用 response.json() 会得到一个字典。温度就存在 temperature 这个键下面。",
        "materials": [], "scaffold": "write", "seed": "",
        "goal": "用 camp_requests.get 请求 node_url，把收到的 JSON 读成字典，只打印 temperature 的值。",
        "syntax": [
            {"code": "response.text · 属性", "text": "假设你把 get 返回的回复存进了 response。要看原文，直接读这个属性，末尾不用加括号。"},
            {"code": "response.json() · 方法", "text": "想把这封回信读成字典，就调用回复对象的 json 方法。即使不用传参数，也要写上那对空括号。"},
            {"code": "dict · 字段", "text": "这封回信会变成一个字典。用字段名作键，就能单独取出站名、消息或温度。"}
        ],
        "hints": [
            "上一关读的是状态码。这次要找的气温在回信的正文里。",
            "拿到回复后，调用它的 json() 方法。别漏掉小括号。",
            "如果输出里还有大括号，你打印的可能是整本字典。看看 temperature 对应的值是什么。"
        ],
        "activate": "显示气温", "done": "气象员把温度填进了航行簿。耳机里忽然没声了，试试再联系一次。", "concept": "你学会了：从 JSON 回信里取出需要的值",
        "reference": "Chinese/20_python_package_manager_cn.md", "reference_title": "第 20 天 · 包与请求工具",
        "roles": {"node_url": "要查询气温的站点地址"},
        "scenarios": [{"label": "北坡18度", "inputs": {"node_url": "https://north.camp/status"}}, {"label": "水渠23度", "inputs": {"node_url": "https://river.camp/status"}}, {"label": "营地16度", "inputs": {"node_url": "https://camp.camp/status"}}]
    },
    "signal_retry": {
        "id": "signal_retry", "name": "断线重连器", "label": "山谷通讯站", "chapter": 8, "number": "29",
        "title": "没收到回信，再试一次", "description": "第一次请求会超时。再点“运行代码”只会从头开始，还是收不到回信。试着让程序自己再发一次请求，把收到的消息打印出来。",
        "clue": "第六章读坏掉的记录时用过 try 和 except。这里要处理的是 camp_requests.Timeout。只有超时了，才再请求一次。",
        "materials": [], "scaffold": "write", "seed": "",
        "goal": "用 camp_requests.get 请求 node_url。如果遇到 camp_requests.Timeout，就再请求一次。收到回复后，只打印 message 的内容。",
        "syntax": [
            {"code": "camp_requests.Timeout", "text": "等到规定的时间还没收到回复，get 就会抛出 camp_requests.Timeout。和收到 404 不同，这时没有回复可读。"},
            {"code": "try 与 except", "text": "把第一次请求放在 try 里。只有遇到指定的异常，才会执行对应的 except。把第二次请求写在这里，就不会一直重试。"},
            {"code": "response.json() · 方法", "text": "不管是哪次请求成功，把回复存到同一个变量里，比如 response。再调用它的 json 方法，从字典里取出 message。"}
        ],
        "hints": [
            "第一次请求超时了，还能直接读它的回复吗？",
            "还记得第六章怎么处理读不出来的记录吗？这次用 except 捕获 camp_requests.Timeout。",
            "把重试放在 except 里。等拿到回复，再从字典中取出 message，只打印一次。"
        ],
        "activate": "再呼叫一次", "done": "听清了！通讯员把这条消息记了下来。还有几座站等着回话。", "concept": "你学会了：请求超时后，只再试一次",
        "reference": "Chinese/17_exception_handling_cn.md", "reference_title": "第 17 天 · 异常与补救",
        "roles": {"node_url": "要联系的站点地址。每次运行时，第一次请求都会超时，第二次就能收到回复。"},
        "scenarios": [{"label": "北坡重连", "inputs": {"node_url": "https://north.camp/unstable"}}, {"label": "水渠重连", "inputs": {"node_url": "https://river.camp/unstable"}}, {"label": "营地重连", "inputs": {"node_url": "https://camp.camp/unstable"}}]
    },
    "relay_messages": {
        "id": "relay_messages", "name": "消息汇流台", "label": "山谷通讯站", "chapter": 8, "number": "30",
        "title": "记下每座站的回话", "description": "照清单从上往下联系，每座站的回话记一行。比如北坡站回了“山路畅通”，就写成“北坡站：山路畅通”。",
        "clue": "用 for 依次取出每个地址。每次收到回信，就把站名和消息一起打印出来。",
        "materials": [], "scaffold": "write", "seed": "",
        "goal": "用 for 按顺序读出 node_urls 里的地址，逐个用 camp_requests.get 发请求。每座站打印一行“站名：消息”，站名取自 station，消息取自 message。",
        "syntax": [
            {"code": "for · 顺序迭代", "text": "每轮循环处理一个地址。想让每座站都占一行，就把打印那一步也写进循环。"},
            {"code": "camp_requests.get(url) 和 response.json()", "text": "前一个是模块函数，传入这一轮的地址 url。把回复存到 response 里，再调用它的 json 方法。得到的字典里有 station 和 message。"},
            {"code": "print · sep", "text": "打印多个值时，sep 决定它们之间用什么隔开。这次用中文冒号“：”，两边不加空格。"}
        ],
        "hints": [
            "清单里有几个地址，最后就该有几行回话。",
            "如果每行都是同一座站，检查一下：每轮请求用的是当前地址吗？",
            "调换清单顺序，第一行也应该跟着变。再看看站名后面是不是中文冒号。"
        ],
        "activate": "把消息交给通讯员", "done": "东岸哨点确认，艾尔通还在北边的石屋里。阿岚去找气象员和船主商量出发时间。", "concept": "你学会了：按顺序联系各站，逐条读出回复",
        "reference": "Chinese/20_python_package_manager_cn.md", "reference_title": "第 20 天 · 包与请求工具",
        "roles": {"node_urls": "要联系的站点地址，排在前面的先联系"},
        "scenarios": [{"label": "北坡到水渠", "inputs": {"node_urls": ["https://north.camp/status", "https://river.camp/status"]}}, {"label": "先营地再北坡", "inputs": {"node_urls": ["https://camp.camp/status", "https://north.camp/status"]}}, {"label": "三站联络", "inputs": {"node_urls": ["https://river.camp/status", "https://camp.camp/status", "https://north.camp/status"]}}]
    }
}
