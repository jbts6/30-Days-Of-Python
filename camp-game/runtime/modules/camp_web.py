"""课程的进程内WSGI客户端；不打开端口、不发送网络请求。"""
from io import BytesIO
import json
from wsgiref.util import setup_testing_defaults
from wsgiref.validate import validator


class Response:
    """已经运行过WSGI应用的状态、响应头与正文。"""
    def __init__(self, status, headers, body):
        self.status_code = int(status.split(" ", 1)[0])
        self.headers = dict(headers)
        self.text = body.decode("utf-8")

    def json(self):
        """解析应用实际返回的JSON内容。"""
        return json.loads(self.text)


def request(application, path="/"):
    """在当前进程调用WSGI应用并验证协议，限制正文为16KiB。"""
    if not callable(application) or not isinstance(path, str) or not path.startswith("/"):
        raise ValueError("需要一个WSGI应用函数，以及以/开头的请求路径。")
    environ = {}
    setup_testing_defaults(environ)
    route, _, query = path.partition("?")
    environ.update({"REQUEST_METHOD": "GET", "PATH_INFO": route, "QUERY_STRING": query, "wsgi.input": BytesIO()})
    response, body = {}, bytearray()

    def write(chunk):
        if not isinstance(chunk, bytes):
            raise TypeError("WSGI正文需要bytes；文字请先encode('utf-8')。")
        if len(body) + len(chunk) > 16 * 1024:
            raise ValueError("课程响应正文超过16KiB。")
        body.extend(chunk)

    def start_response(status, headers, exc_info=None):
        if exc_info and response:
            raise exc_info[1].with_traceback(exc_info[2])
        response.update(status=status, headers=headers)
        return write

    chunks = validator(application)(environ, start_response)
    try:
        for chunk in chunks:
            write(chunk)
    finally:
        if hasattr(chunks, "close"):
            chunks.close()
    if not response:
        raise ValueError("应用还没有调用start_response设置响应状态。")
    return Response(response["status"], response["headers"], bytes(body))
