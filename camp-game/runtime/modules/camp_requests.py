"""离线HTTP课例适配器；仅响应明确列出的.camp地址，从不访问网络。"""
import json as _json

_STATIONS = {
    "north": {"station": "北坡站", "message": "山路畅通", "temperature": 18},
    "river": {"station": "水渠站", "message": "水流稳定", "temperature": 23},
    "camp": {"station": "营地站", "message": "路灯常亮", "temperature": 16},
}
_attempts = {}


class Timeout(TimeoutError):
    """课例模拟的一次连接超时。"""


class Response:
    """响应拥有状态码、文字内容和可解析的JSON副本。"""
    def __init__(self, status_code, data):
        self.status_code = status_code
        self.text = _json.dumps(data, ensure_ascii=False)

    def json(self):
        """每次解析返回独立的数据对象。"""
        return _json.loads(self.text)


def get(url, *, timeout=1):
    """只查询固定离线节点；unstable每次执行的首次请求超时。"""
    if type(timeout) not in (int, float) or not 0 < timeout <= 10:
        raise ValueError("timeout需在0到10秒之间；课例不会真的等待。")
    for host, data in _STATIONS.items():
        if url == f"https://{host}.camp/unstable":
            _attempts[url] = _attempts.get(url, 0) + 1
            if _attempts[url] == 1:
                raise Timeout("离线课例：第一次请求超时，可以重试一次。")
            return Response(200, data)
        if url == f"https://{host}.camp/status":
            return Response(200, data)
        if url == f"https://{host}.camp/missing":
            return Response(404, {"error": "没有这个记录"})
        if url == f"https://{host}.camp/busy":
            return Response(503, {"error": "节点暂忙"})
    raise ValueError("这是离线课程适配器，只响应公开的.camp节点，不会访问外网。")
