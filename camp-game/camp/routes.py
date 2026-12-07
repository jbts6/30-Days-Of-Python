"""固定的本机 JSON 接口及请求字段校验。"""
from .errors import RequestError
from .reference import read_reference


def require_fields(data, fields):
    """接口只接受约定的字段。"""
    if not isinstance(data, dict) or set(data) != set(fields):
        raise ValueError("请求字段不完整，或包含未支持的字段。")


def dispatch(server, method, path, body):
    """返回 HTTP 状态与响应数据，不动态导入或执行请求内容。"""
    service = server.service
    if method == "GET" and path == "/api/bootstrap":
        return 200, {**service.bootstrap(), "token": server.token}
    if getattr(service, "recovery_mode", False):
        if method == "GET" and path == "/api/save/export":
            return 200, service.export_raw()
        if method == "POST" and path == "/api/save/import":
            require_fields(body, ["save"])
            return 200, service.import_save(body["save"])
        raise RequestError(503, "save_recovery_required", "存档需要恢复；请先导出原文或导入有效备份。")
    if method == "POST" and path == "/api/actions":
        return 200, {"save": service.action(body)}
    if method == "GET" and path == "/api/save/export":
        return 200, {"save": service.store.load()}
    if method == "POST" and path == "/api/save/import":
        require_fields(body, ["save"])
        return 200, service.import_save(body["save"])
    parts = path.strip("/").split("/")
    if len(parts) == 3 and parts[:2] == ["api", "reference"] and method == "GET":
        return 200, read_reference(parts[2])
    if len(parts) == 3 and parts[:2] == ["api", "drafts"] and method == "PUT":
        require_fields(body, ["code", "revision"])
        return 200, {"save": service.save_draft(parts[2], body["code"], body["revision"])}
    if method == "POST" and path == "/api/runs":
        require_fields(body, ["lesson", "code", "revision"])
        if not isinstance(body["lesson"], str):
            raise ValueError("任务标识必须是文字。")
        return 202, service.start_run(body["lesson"], body["code"], body["revision"])
    if len(parts) == 3 and parts[:2] == ["api", "runs"]:
        if method == "GET":
            return 200, service.get_run(parts[2])
        if method == "DELETE":
            return 200, service.cancel_run(parts[2])
    raise RequestError(404, "not_found", "没有找到这个接口。")
