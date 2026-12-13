"""固定的本机 JSON 接口及请求字段校验。"""
from .errors import RequestError
from .catalog import expected_output_for, public_catalog
from .reference import read_guide, read_reference
from .learning_play import learning_feedback


def require_fields(data, fields):
    """接口只接受约定的字段。"""
    if not isinstance(data, dict) or set(data) != set(fields):
        raise ValueError("请求字段不完整，或包含未支持的字段。")


def dispatch(server, method, path, body, *, service, compact=False):
    """为工位附带当前预期输出和已经揭晓的学习解析。"""
    status, result = _dispatch(server, method, path, body, service=service, compact=compact)
    if isinstance(result, dict) and isinstance(result.get("save"), dict):
        save = result["save"]
        if path != "/api/save/export":
            result["expected_output"] = expected_output_for(save)
        result["learning_feedback"] = {target: learning_feedback(save, target)
                                       for target in save.get("learning", {})}
    return status, result


def _dispatch(server, method, path, body, *, service, compact):
    """返回 HTTP 状态与响应数据，不动态导入或执行请求内容。"""
    if method == "GET" and path == "/api/bootstrap":
        data = service.bootstrap(compact=True) if compact else service.bootstrap()
        return 200, {**data, "token": server.token}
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
    if len(parts) == 3 and parts[:2] == ["api", "catalog"] and method == "GET":
        return 200, public_catalog(parts[2])
    if len(parts) == 3 and parts[:2] == ["api", "guide"] and method == "GET":
        return 200, read_guide(parts[2])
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
            return 200, service.get_run(parts[2], compact=True) if compact else service.get_run(parts[2])
        if method == "DELETE":
            return 200, service.cancel_run(parts[2])
    raise RequestError(404, "not_found", "没有找到这个接口。")
