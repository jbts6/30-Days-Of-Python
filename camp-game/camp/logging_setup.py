"""本机结构化错误日志，不记录请求正文或会话令牌。"""
from datetime import datetime, timezone
import json
import logging


class JsonFormatter(logging.Formatter):
    """日志只保存操作与异常，不保存学习源码。"""

    def format(self, record):
        value = {
            "time": datetime.now(timezone.utc).isoformat(),
            "level": record.levelname, "module": record.name,
            "message": record.getMessage(),
        }
        if record.exc_info:
            value["exception"] = self.formatException(record.exc_info)
        return json.dumps(value, ensure_ascii=False)


def configure_logging():
    """为启动器配置一份标准错误日志输出。"""
    handler = logging.StreamHandler()
    handler.setFormatter(JsonFormatter())
    logger = logging.getLogger()
    logger.setLevel(logging.WARNING)
    logger.handlers[:] = [handler]
