"""对玩家可解释的请求错误。"""


class ConflictError(ValueError):
    """请求与当前草稿或执行状态冲突。"""


class RequestError(ValueError):
    """有明确 HTTP 状态的输入或边界错误。"""

    def __init__(self, status, code, message):
        super().__init__(message)
        self.status = status
        self.code = code
