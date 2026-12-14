"""仅供本机个人游戏使用的 HTTP 服务与同源保护。"""
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from functools import lru_cache
import hashlib
import json
import logging
from pathlib import Path
import secrets
import socket
import sqlite3
import threading
from urllib.parse import urlsplit

from .chapters import CHAPTERS
from .errors import ConflictError, RequestError
from .limits import REQUEST_BYTES
from .routes import dispatch
from .preview import ChapterPreviews
from .reference import TEXTBOOK_IMAGES
from .scene_objects import SPECS as SCENE_OBJECTS
from .shared_art import SPRITES, art_url, scene_urls

LOGGER = logging.getLogger(__name__)
WEB_ROOT = Path(__file__).resolve().parents[1] / "web"
IMAGE_TYPES = {".png": "image/png", ".webp": "image/webp", ".svg": "image/svg+xml"}


@lru_cache(maxsize=96)
def _asset_etag(path, modified, size):
    """文件更新时重新计算内容标识，重复请求无需再次读取图集。"""
    digest = hashlib.blake2s(path.read_bytes(), digest_size=16).hexdigest()
    return f'"{digest}"'


STATIC_TYPES = {
    "index.html": "text/html; charset=utf-8",
    **dict.fromkeys(TEXTBOOK_IMAGES, "image/png"),
    **{name + ".js": "text/javascript; charset=utf-8" for name in [
        "app", "api", "map", "panel", "editor", "settings", "dom",
        "chapter-index", "editor/robot-step", "editor/robot-guide-view", "editor/result-view", "editor/workspace-layout",
        "editor/run-feedback",
        "shared/lesson-access", "shared/svg", "shared/experiment", "shared/save-order", "shared/errors",
        "scenes/story-encounters", "scenes/story-scenery", "scenes/story-actors", "scenes/props-catalog", "scenes/marker-layout",
        "chapters/greenhouse-feedback", "chapters/scenario-controller",
        *(f"chapters/scenes/{name}-scene" for name in
          ("archive", "forest", "greenhouse", "services", "signal", "weather", "workshop")),
        "project-workspace", "project-editor", "project-results",
        "focus/view", "focus/workspace", "focus/inspection", "focus/closeup",
        "scene-furniture", "scene-objects/drop-preview", "scene-objects/index", "scene-objects/view", "scene-objects/sprite-view", "scene-objects/gestures", "scene-objects/rules",
        "learning-play/index", "learning-play/view", "learning-play/labs", "learning-play/scenes", "learning-play/progress",
        "chapters/curriculum-registry", "chapters/curriculum-lab",
        "navigation", "walk-floor", "walk-overlay", "camera", "companion", "map-input", "error-explainer", "reference", "scene-props", "scene-silhouettes", "wardrobe", "material-board", "object-drop",
        "chapters/registry", "chapters/controllers", "chapters/greenhouse", "chapters/maps", "chapters/camp-map",
        "chapters/waterway", "chapters/waterway-replay",
        "chapters/supply", "chapters/supply-data", "chapters/supply-scene", "chapters/supply-map",
        "chapters/supply-display", "chapters/supply-shelves", "chapters/supply-notice", "chapters/supply-packing",
        "chapters/scenario-lab", "chapters/workshop", "chapters/workshop-map",
        "chapters/archive", "chapters/archive-map",
        "chapters/forest", "chapters/forest-map", "chapters/battle-replay",
        "chapters/signal", "chapters/signal-map",
        "chapters/weather", "chapters/weather-map",
        "chapters/services", "chapters/services-map",
        "chapters/valley", "chapters/valley-map", "chapters/container-scene",
        "chapters/route-records", "chapters/route-records-map",
        "chapters/classification", "chapters/classification-map", "chapters/classification-view-data",
        "chapters/classification-view", "chapters/classification-scene",
        "chapters/algorithm-scene", "chapters/progression-registry", "chapters/progression-maps",
        "chapters/basics-return", "chapters/basics-return-map",
        "chapters/measurements", "chapters/measurements-map",
        "chapters/patrol-tools", "chapters/patrol-tools-map",
        "chapters/decisions", "chapters/decisions-map",
        "chapters/scheduling", "chapters/scheduling-map",
        "chapters/linear-search", "chapters/linear-search-map",
        "chapters/bubble-step", "chapters/bubble-step-map",
        "chapters/bubble-sort", "chapters/bubble-sort-map",
        "chapters/selection-sort", "chapters/selection-sort-map",
        "chapters/insertion-sort", "chapters/insertion-sort-map",
        "chapters/binary-window", "chapters/binary-window-map",
        "chapters/binary-search", "chapters/binary-search-map",
        "chapters/batch-work", "chapters/batch-work-map",
    ]},
    **{"styles/" + name + ".css": "text/css; charset=utf-8" for name in [
        "tokens", "layout", "world", "panel", "editor", "companion", "greenhouse", "reference", "chapters", "supply", "scenarios", "containers", "classification", "focus", "station-objects", "algorithms", "project", "scene-objects", "shared-furniture", "story-scenery", "learning-play",
        "workspace", "journal", "atlas",
    ]},
    **{f"chapters/continuation/{name}.js": "text/javascript; charset=utf-8" for name in ("art", "shared-scenes")},
    **{f"chapters/stories/{name}.js": "text/javascript; charset=utf-8" for name in (
        "index", *(f"{start}-{start + 4}" for start in range(1, 76, 5)),
    )},
    **{url.lstrip('/'): IMAGE_TYPES[Path(url).suffix] for url in (
        *(art_url(spec[field]) for spec in SCENE_OBJECTS.values() for field in ("sourceArt", "targetArt")),
        *(sprite['url'] for sprite in SPRITES.values()), *scene_urls(),
    )},
    **{f"assets/atlas/{name}.png": "image/png" for name in ("residents", "light", "buddy", "machine")},
    **{f"assets/atlas/maps/{name}.png": "image/png" for name in CHAPTERS},
    **{f"assets/story/{name}.webp": "image/webp" for name in (
        "harbour", "shelf", "windows", "bag", "bell-rope", "clock", "crossing", "drift-box", "ferry-bench",
        "flood", "handcart", "hats", "hooks", "keyring", "kit",
        "ledger", "letters", "mail", "names", "notices", "seedlings",
        "stores", "watch-lamp", "wet-pages",
    )},
    "assets/shared/room-workshop.webp": "image/webp",
    "assets/characters/shore-crew.webp": "image/webp",
    # Generated raster scene assets.
    **{f"assets/{chapter}-{layer}.webp": "image/webp"
       for chapter in ("camp", "greenhouse", "waterway", "supply", "workshop", "archive") for layer in ("terrain", "props")},
    "assets/supply-art.webp": "image/webp",
    "assets/supply-live-art.webp": "image/webp",
    **{"assets/supply-" + name + ".webp": "image/webp" for name in ["water", "food", "bandage"]},
    "assets/workshop-art.webp": "image/webp",
    "assets/archive-art.webp": "image/webp",
    "assets/forest-art.webp": "image/webp",
    "assets/signal-art.webp": "image/webp",
    "assets/weather-art.webp": "image/webp",
    "assets/services-art.webp": "image/webp",
    "assets/valley-art.webp": "image/webp",
    "assets/route-records-art.webp": "image/webp",
    "assets/classification-art.webp": "image/webp",
    **{f"assets/classification/{name}.png": "image/png" for name in (
        "tags", "arrival", "checkout", "shared", "gap", "expedition", "tag", "rope", "lamp", "blanket",
    )},
    "assets/basics-return-art.webp": "image/webp",
    "assets/measurements-art.webp": "image/webp",
    "assets/decisions-art.webp": "image/webp",
    "assets/scheduling-art.webp": "image/webp",
    "assets/patrol-tools-art.webp": "image/webp",
    "assets/linear-search-art.webp": "image/webp",
    "assets/bubble-step-art.webp": "image/webp",
    "assets/bubble-sort-art.webp": "image/webp",
    "assets/selection-sort-art.webp": "image/webp",
    "assets/insertion-sort-art.webp": "image/webp",
    "assets/binary-window-art.webp": "image/webp",
    "assets/binary-search-art.webp": "image/webp",
    "assets/camp-art.webp": "image/webp",
    "assets/greenhouse-art.webp": "image/webp",
    "assets/waterway-art.webp": "image/webp",
    **{f"assets/wardrobe/{coat}.webp": "image/webp"
       for coat in ("rust", "clean", "polished", "rain", "courier")},
    **{f"assets/objects/{item}.webp": "image/webp" for item in (
        "battery", "battery-bay", "antenna", "sensor", "lamp-bay",
        "radio-jack", "sensor-mount", "parcel",
    )},
    # End generated raster scene assets.
    "assets/camp.svg": "image/svg+xml",
    "assets/greenhouse.svg": "image/svg+xml",
    "assets/greenhouse-map.svg": "image/svg+xml",
    "assets/waterway-map.svg": "image/svg+xml",
    "assets/supply-map.svg": "image/svg+xml",
    "assets/workshop-map.svg": "image/svg+xml",
    "assets/archive-map.svg": "image/svg+xml",
    "assets/forest-map.svg": "image/svg+xml",
    "assets/signal-map.svg": "image/svg+xml",
    "assets/weather-map.svg": "image/svg+xml",
    "assets/services-map.svg": "image/svg+xml",
    "assets/valley-map.svg": "image/svg+xml",
    "assets/route-records-map.svg": "image/svg+xml",
    "assets/classification-map.svg": "image/svg+xml",
    "assets/basics-return-map.svg": "image/svg+xml",
    "assets/measurements-map.svg": "image/svg+xml",
    "assets/patrol-tools-map.svg": "image/svg+xml",
    "assets/decisions-map.svg": "image/svg+xml",
    "assets/scheduling-map.svg": "image/svg+xml",
    "assets/linear-search-map.svg": "image/svg+xml",
    "assets/bubble-step-map.svg": "image/svg+xml",
    "assets/bubble-sort-map.svg": "image/svg+xml",
    "assets/selection-sort-map.svg": "image/svg+xml",
    "assets/insertion-sort-map.svg": "image/svg+xml",
    "assets/binary-window-map.svg": "image/svg+xml",
    "assets/binary-search-map.svg": "image/svg+xml",
}
CSP = (
    "default-src 'none'; script-src 'self'; style-src 'self'; "
    "img-src 'self' blob:; connect-src 'self'; font-src 'self'; "
    "frame-ancestors 'none'; base-uri 'none'; form-action 'none'"
)


class LocalServer(ThreadingHTTPServer):
    """监听回环地址，限制并发请求线程，保护本机会话。"""

    daemon_threads = True
    allow_reuse_address = True
    request_queue_size = 8

    def __init__(self, address, service):
        if address[0] != "127.0.0.1":
            raise ValueError("营地服务只允许监听 127.0.0.1。")
        self.service = service
        self.test_chapters = ChapterPreviews(service.runner)
        self.token = secrets.token_urlsafe(32)
        self.slots = threading.BoundedSemaphore(16)
        super().__init__(address, Handler)
        self.origin = f"http://127.0.0.1:{self.server_port}"

    def server_close(self):
        """停止监听，并清理测试模式中的运行和进度。"""
        super().server_close()
        self.test_chapters.shutdown()

    def process_request(self, request, client_address):
        if not self.slots.acquire(blocking=False):
            request.close()
            return
        try:
            super().process_request(request, client_address)
        except Exception:
            self.slots.release()
            raise

    def process_request_thread(self, request, client_address):
        try:
            super().process_request_thread(request, client_address)
        finally:
            self.slots.release()


class Handler(BaseHTTPRequestHandler):
    """固定路由，绝不将 URL 拼成宿主文件路径。"""

    server_version = "RestartCamp"

    def setup(self):
        super().setup()
        self.connection.settimeout(4)

    def do_GET(self):
        self._handle("GET")

    def do_POST(self):
        self._handle("POST")

    def do_PUT(self):
        self._handle("PUT")

    def do_DELETE(self):
        self._handle("DELETE")

    def do_OPTIONS(self):
        self._json(403, {"ok": False, "error": {"code": "forbidden", "message": "不接受跨来源请求。"}})

    def _handle(self, method):
        service = self.server.service
        try:
            self._check_source(method)
            path = urlsplit(self.path).path
            if method == "GET" and not path.startswith("/api/"):
                self._static(path)
                return
            test_chapter = self.headers.get("X-Camp-Test-Chapter")
            if test_chapter is not None:
                if path.startswith("/api/save/"):
                    raise RequestError(403, "test_save_disabled", "测试模式不能导入或导出正式存档。")
                service = self.server.test_chapters.select(test_chapter)
            body = self._read_json() if method in ("POST", "PUT") else None
            compact = self.headers.get("X-Camp-View") == "compact"
            status, data = dispatch(self.server, method, path, body, service=service, compact=compact)
            self._json(status, {"ok": True, "data": data})
        except RequestError as error:
            self._error(error.status, error.code, str(error))
        except ConflictError as error:
            self._error(409, "conflict", str(error), service.store.load())
        except (ValueError, UnicodeError, RecursionError) as error:
            self._error(422, "invalid_input", str(error) if isinstance(error, ValueError) else "请求格式不正确。")
        except KeyError as error:
            self._error(404, "not_found", str(error.args[0]))
        except (socket.timeout, TimeoutError):
            self._error(408, "request_timeout", "请求接收超时，请重新操作。")
        except (BrokenPipeError, ConnectionResetError):
            LOGGER.info("Browser disconnected during a response")
        except (sqlite3.Error, OSError):
            LOGGER.exception("Local storage or IO failure")
            self._error(503, "save_unavailable", "暂时无法保存。请保留当前代码，检查存档目录后重试。")
        except Exception:
            LOGGER.exception("Unexpected local request failure")
            self._error(500, "internal_error", "营地服务遇到错误，已保存的进度仍在，请重试。")

    def _check_source(self, method):
        expected = f"127.0.0.1:{self.server.server_port}"
        if self.headers.get("Host") != expected:
            raise RequestError(403, "host_rejected", "请通过启动器显示的本机地址访问营地。")
        origin = self.headers.get("Origin")
        site = self.headers.get("Sec-Fetch-Site")
        if origin not in (None, self.server.origin) or site not in (None, "same-origin", "none"):
            raise RequestError(403, "origin_rejected", "营地只接受当前网页发起的本机请求。")
        if method != "GET":
            token = self.headers.get("X-Camp-Token", "")
            if not token.isascii() or not secrets.compare_digest(token, self.server.token):
                raise RequestError(403, "session_expired", "连接已更新，请重新连接营地后重试；先保留未保存的代码。")

    def _read_json(self):
        if self.headers.get("Transfer-Encoding"):
            raise RequestError(400, "bad_body", "请求传输格式不受支持。")
        content_type = self.headers.get("Content-Type", "").split(";", 1)[0].strip().lower()
        if content_type != "application/json":
            raise RequestError(415, "json_required", "请使用 JSON 格式提交操作。")
        raw_length = self.headers.get("Content-Length", "")
        if not raw_length.isdigit():
            raise RequestError(411, "length_required", "没有收到有效的请求长度。")
        length = int(raw_length)
        if not 0 < length <= REQUEST_BYTES:
            raise RequestError(413, "request_too_large", "请求超过 256 KiB，无法接收。")
        try:
            raw = self.rfile.read(length)
            if len(raw) != length:
                raise ValueError("incomplete")
            value = json.loads(raw.decode("utf-8"))
        except (ValueError, UnicodeError, RecursionError) as error:
            raise RequestError(400, "bad_json", "没有收到完整有效的 JSON 内容。") from error
        if not isinstance(value, dict):
            raise ValueError("请求内容必须是一个对象。")
        return value

    def _static(self, path):
        name = "index.html" if path == "/" else path.removeprefix("/")
        file = TEXTBOOK_IMAGES.get(name, WEB_ROOT / name)
        if name not in STATIC_TYPES or not file.is_file():
            raise RequestError(404, "not_found", "没有找到这个页面或文件。")
        if name.startswith("assets/") or name in TEXTBOOK_IMAGES:
            info = file.stat()
            etag = _asset_etag(file, info.st_mtime_ns, info.st_size)
            if self.headers.get("If-None-Match") == etag:
                return self._reply(304, b"", STATIC_TYPES[name], etag=etag)
            return self._reply(200, file.read_bytes(), STATIC_TYPES[name], etag=etag)
        self._reply(200, file.read_bytes(), STATIC_TYPES[name])

    def _json(self, status, value):
        self._reply(status, json.dumps(value, ensure_ascii=False).encode("utf-8"), "application/json; charset=utf-8")

    def _error(self, status, code, message, save=None):
        error = {"code": code, "message": message}
        if save is not None:
            error["save"] = save
        self._json(status, {"ok": False, "error": error})

    def _reply(self, status, body, content_type, *, etag=None):
        self.send_response(status)
        self.send_header("Content-Type", content_type)
        if status != 304:
            self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "private, no-cache" if etag else "no-store")
        if etag:
            self.send_header("ETag", etag)
        self.send_header("Content-Security-Policy", CSP)
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("Referrer-Policy", "no-referrer")
        self.send_header("Cross-Origin-Resource-Policy", "same-origin")
        self.end_headers()
        self.wfile.write(body)

    def log_message(self, format, *args):
        LOGGER.debug("HTTP %s", args[0] if args else "request")
