"""最后一章把已有概念连成真正可调用的营地服务。"""
GUIDE_SEED = '''import json
import camp_web

def app(environ, start_response):
    path = environ["PATH_INFO"]
    if path == "/guide":
        data = {"camp": camp_name, "theme": theme}
        status = "200 OK"
        body = json.dumps(data, ensure_ascii=False)
        content_type = "application/json; charset=utf-8"
    elif path == "/health":
        status = "200 OK"
        body = json.dumps({"ready": False})
        content_type = "application/json; charset=utf-8"
    else:
        status = "200 OK"
        body = "没有这个入口"
        content_type = "text/plain; charset=utf-8"
    start_response(status, [("Content-Type", content_type)])
    return [body.encode("utf-8")]

for path in request_paths:
    response = camp_web.request(app, path)
    print(response.status_code, response.text)'''

LESSONS = {
    "guide_data": {
        "id": "guide_data", "name": "旅人告示牌", "label": "营地服务广场", "chapter": 10, "number": "35",
        "title": "把欢迎词装进可传递的数据", "description": "告示牌上的欢迎词，之后也要交给服务读取。用字典组织字段，再转换成可以传递的JSON文字。",
        "clue": "Python字典和JSON文字不是同一种值。json.dumps把数据编码成JSON；json.loads把文字解析回来。",
        "materials": [], "scaffold": "modify", "seed": 'import json\n\ndata = {"camp": camp_name, "message": welcome}\nprint(data)',
        "goal": "把data转换成JSON文字并打印，保留camp和message两个字段。键顺序、空格或中文转义的差异不影响通过。",
        "syntax": [{"code": 'json.dumps({"name": "小雨"}, ensure_ascii=False)', "text": "把字典编码成JSON，ensure_ascii=False让中文保持可读。"}],
        "hints": ["直接print字典通常会显示单引号，而JSON要求双引号。需要先编码。", "把data交给json.dumps，再打印返回的文字。不是再调用loads。", '另一张名片：\ncard = {"name": "小雨"}\ntext = json.dumps(card, ensure_ascii=False)\nprint(text)\n数据先组织，随后编码。'],
        "activate": "立起旅人告示牌", "done": "欢迎词已经成为结构化数据。接下来让不同入口返回不同内容。", "concept": "你学会了：把字典编码成可传递的JSON文字",
        "reference": "Chinese/19_file_handling_cn.md", "reference_title": "第 19 天 · JSON数据",
        "roles": {"camp_name": "这份告示所属的营地", "welcome": "提供给旅人的欢迎词"},
        "scenarios": [{"label": "微光欢迎词", "inputs": {"camp_name": "微光营地", "welcome": "路灯为你亮着"}}, {"label": "溪边欢迎词", "inputs": {"camp_name": "溪边营地", "welcome": "来喝一杯水"}}, {"label": "林间欢迎词", "inputs": {"camp_name": "林间营地", "welcome": "歇一歇再出发"}}]
    },
    "route_desk": {
        "id": "route_desk", "name": "入口分流台", "label": "营地服务广场", "chapter": 10, "number": "36",
        "title": "同一个服务，认出不同入口", "description": "请求路径说明旅人要找什么。根路径/显示欢迎词，/water显示水渠状态，未知入口要明确告诉对方。",
        "clue": "路由本质上可以先用函数和条件判断理解：接收path，返回对应内容。这个函数在下一关会接到服务请求上。",
        "materials": [], "scaffold": "modify", "seed": 'def route(path):\n    if path == "/":\n        return welcome\n    return "没有这个入口"\n\nprint(route(request_path))',
        "goal": "补上/water分支，返回“水渠通畅”。/仍返回welcome；其他路径返回“没有这个入口”。",
        "syntax": [{"code": 'if path == "/about":\n    return "关于这里"', "text": "用路径文字选择要返回的内容，未知路径单独处理。"}],
        "hints": ["欢迎页和未知入口已有了，只缺水渠状态的路径。", "在默认return之前检查path是否是/water，匹配时返回指定状态。", '另一个指引函数：\ndef choose(path):\n    if path == "/about":\n        return "关于这里"\n    return "入口不存在"\n具体路径放在默认分支之前。'],
        "activate": "接通入口分流台", "done": "入口能分流了。下面让它真正形成一次请求和响应。", "concept": "你学会了：用函数与条件判断理解服务路由",
        "reference": "Chinese/26_python_web_cn.md", "reference_title": "第 26 天 · Python Web",
        "roles": {"request_path": "这次旅人访问的路径", "welcome": "根路径应返回的欢迎内容"},
        "scenarios": [{"label": "访问欢迎页", "inputs": {"request_path": "/", "welcome": "欢迎来到微光营地"}}, {"label": "查看水渠", "inputs": {"request_path": "/water", "welcome": "欢迎来到微光营地"}}, {"label": "未知入口", "inputs": {"request_path": "/missing", "welcome": "欢迎来到微光营地"}}]
    },
    "wsgi_gate": {
        "id": "wsgi_gate", "name": "服务试验台", "label": "营地服务广场", "chapter": 10, "number": "37",
        "title": "真正接住一次请求", "description": "WSGI是Python应用与服务之间的一种约定。app接收请求环境environ和响应回调start_response；课程客户端在同一进程调用它，不开放网络端口。",
        "clue": "start_response先设置状态和内容类型，app返回一组字节作为正文。文字通过encode('utf-8')变成字节；print并不是返回网页内容。",
        "materials": [], "scaffold": "modify", "seed": 'import camp_web\n\ndef app(environ, start_response):\n    start_response("200 OK", [("Content-Type", "text/plain; charset=utf-8")])\n    return ["等待开门".encode("utf-8")]\n\nresponse = camp_web.request(app, "/")\nprint(response.status_code)\nprint(response.text)',
        "goal": "让app以200状态返回本次message的UTF-8正文。客户端会真正调用app，随后依次显示状态码和正文。",
        "syntax": [{"code": 'text.encode("utf-8")', "text": "把文字编码成UTF-8字节，交给响应正文。"}, {"code": "return [body]", "text": "WSGI应用返回可迭代的字节块；本课只需要一个块。"}],
        "hints": ["状态已经是200，但正文被固定成等待开门。找到真正返回正文的那行。", "将message编码成UTF-8，并放进返回的列表。不要只在app里面print它。", '一段可传输的文字：\ntext = "你到了"\nbody = text.encode("utf-8")\nreturn [body]\n返回值会成为响应正文。'],
        "activate": "通过营地服务试验", "done": "你的应用接住了请求。把前面几步组合起来，制作最终营地指南。", "concept": "你学会了：应用通过状态、响应头和字节正文回应请求",
        "reference": "Chinese/26_python_web_cn.md", "reference_title": "第 26 天 · Python Web",
        "roles": {"message": "这次服务应该返回的正文文字"},
        "scenarios": [{"label": "欢迎旅人", "inputs": {"message": "欢迎来到营地"}}, {"label": "补给提醒", "inputs": {"message": "交接柜里有一份补给"}}, {"label": "天气提醒", "inputs": {"message": "雨停了，可以出发"}}]
    },
    "camp_guide": {
        "id": "camp_guide", "name": "营地指南亭", "label": "营地服务广场", "chapter": 10, "number": "38",
        "title": "给下一位旅人留下一份指南", "description": "选择一个指南主题，把营地名字、主题和指引内容连接起来。程序将在同一进程接受指南、健康检查和未知入口三种请求。",
        "clue": "三个分支分别负责不同用途：指南返回JSON数据，健康检查返回ready=true，未知路径返回404和说明。JSON用true，Python字典里写True。",
        "materials": [], "scaffold": "complete", "seed": GUIDE_SEED,
        "goal": "修好三处：/guide的JSON补入message=guide_message；/health报告ready为True；未知入口使用404状态。保持真实请求调用和每行“状态码 正文”的输出。",
        "syntax": [{"code": 'data["message"] = text', "text": "把已有内容加入结构化数据。"}, {"code": 'start_response("404 Not Found", headers)', "text": "未知入口应明确报告404，不能仍声称200成功。"}],
        "hints": ["对照三条公开请求：指南少了内容、健康检查没就绪、未知入口却报告成功。逐个修，不用重写整个服务。", "修改guide分支的数据、health分支的布尔值，以及else分支的状态文字。编码和客户端已经接好。", '另一份活动服务：\ndata = {"event": event_name, "message": notice}\nstatus = "200 OK"\n# 找不到活动时：\nstatus = "404 Not Found"\n返回的数据与状态要共同说明真实结果。'],
        "activate": "保存营地指南，迎接旅人", "done": "营地指南已经就绪。灯光、水流、补给、伙伴和远方的回声，都由你写下的程序连接起来。第一段旅程完成，所有地图仍可回访，原教程还有后续课程等待探索。", "concept": "你完成了：把数据、函数、条件、JSON和请求响应组合成营地服务",
        "reference": "Chinese/26_python_web_cn.md", "reference_title": "第 26 天 · Web与服务",
        "roles": {"camp_name": "营地名称", "theme": "这份指南的主题", "guide_message": "该主题要提供给旅人的指引", "request_paths": "将逐个实际调用应用的三个入口"},
        "scenarios": [{"label": "饮水指南", "inputs": {"camp_name": "微光营地", "theme": "饮水", "guide_message": "沿水车小路取水", "request_paths": ["/guide", "/health", "/missing"]}}, {"label": "补给指南", "inputs": {"camp_name": "溪边营地", "theme": "补给", "guide_message": "交接柜里留着包裹", "request_paths": ["/guide", "/health", "/unknown"]}}, {"label": "巡林指南", "inputs": {"camp_name": "林间营地", "theme": "巡林", "guide_message": "跟随伙伴走过石桥", "request_paths": ["/guide", "/health", "/lost"]}}]
    }
}
