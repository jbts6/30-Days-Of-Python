"""宿主侧项目协议验证与有界的临时运行结果。"""
import base64
from copy import deepcopy
import hashlib
import json
import re
from .project_workspace import relative_path, validate_workspace

LAB_IMAGE = "restart-camp-lab:2026-12-09"
MONGO_IMAGE = "mongo@sha256:9441accde1ef1963cd2c03f8b375d0e68fd0eec1ee087fb5735a4a688023e4f4"
PROJECT_SECONDS = 120
RESPONSE_BYTES = 3 * 1024 * 1024


def checked_request(workspace, cases, profile):
    """再次检查服务器构造的载荷，不接受任意容器配置。"""
    workspace = validate_workspace(workspace)
    if not isinstance(cases, list) or len(cases) != 4:
        raise ValueError("项目必须覆盖四组公开输入。")
    identifiers = set()
    for case in cases:
        if not isinstance(case, dict) or not {"id", "inputs"} <= set(case) <= {"id", "inputs", "stdin"}:
            raise ValueError("项目输入字段不正确。")
        if not isinstance(case["id"], str) or not re.fullmatch(r"[a-zA-Z0-9_-]{1,48}", case["id"]):
            raise ValueError("项目输入标识不正确。")
        identifiers.add(case["id"])
        if not isinstance(case["inputs"], dict) or not isinstance(case.get("stdin", ""), str):
            raise ValueError("项目输入必须是对象，标准输入必须是文字。")
    if len(identifiers) != 4 or len(json.dumps(cases, ensure_ascii=False, allow_nan=False).encode()) > 32768:
        raise ValueError("项目输入重复或过大。")
    required = {"validator", "fixtures", "mongo", "artifacts", "version"}
    if not isinstance(profile, dict) or set(profile) != required:
        raise ValueError("项目执行配置不完整。")
    if type(profile["mongo"]) is not bool or not isinstance(profile["version"], str):
        raise ValueError("项目执行配置类型不正确。")
    if not isinstance(profile["validator"], str) or not 0 < len(profile["validator"].encode()) <= 65536:
        raise ValueError("课程校验器内容不正确。")
    _check_profile_files(profile, workspace)
    return workspace, deepcopy(cases), deepcopy(profile)


def _check_profile_files(profile, workspace):
    fixtures, artifacts = profile["fixtures"], profile["artifacts"]
    if not isinstance(fixtures, dict) or len(fixtures) > 24:
        raise ValueError("课程输入文件过多。")
    for name, content in fixtures.items():
        relative_path(name)
        if name in workspace["files"] or not isinstance(content, str) or "\x00" in content:
            raise ValueError("课程文件不能覆盖玩家文件。")
    if len(json.dumps(fixtures, ensure_ascii=False).encode()) > 256 * 1024:
        raise ValueError("课程输入文件过大。")
    if not isinstance(artifacts, list) or len(artifacts) > 2 or len(set(artifacts)) != len(artifacts):
        raise ValueError("每个项目最多展示两张图片。")
    for name in artifacts:
        relative_path(name)


def check_artifact(artifact, allowed):
    """核对图片类型、字节数和摘要，拒绝损坏或越界的信封。"""
    keys = {"path", "mime", "bytes", "width", "height", "sha256", "data"}
    if not isinstance(artifact, dict) or set(artifact) != keys or artifact["path"] not in allowed:
        raise ValueError("项目产物字段不正确。")
    if artifact["mime"] not in ("image/png", "image/jpeg") or type(artifact["bytes"]) is not int:
        raise ValueError("项目产物类型不正确。")
    if not 0 < artifact["bytes"] < 1_000_000:
        raise ValueError("单张图片必须严格小于 1,000,000 字节。")
    if any(type(artifact[key]) is not int or artifact[key] <= 0 for key in ("width", "height")):
        raise ValueError("图片尺寸无效。")
    if artifact["width"] * artifact["height"] > 16_000_000:
        raise ValueError("图片尺寸过大。")
    data = base64.b64decode(artifact["data"], validate=True)
    if len(data) != artifact["bytes"] or hashlib.sha256(data).hexdigest() != artifact["sha256"]:
        raise ValueError("图片内容与摘要不一致。")
    signature = b"\x89PNG\r\n\x1a\n" if artifact["mime"] == "image/png" else b"\xff\xd8\xff"
    if not data.startswith(signature):
        raise ValueError("图片签名不正确。")
    return artifact


def parse_case(output, case_id, artifacts):
    """只接受执行器协议，学生终端输出不能充当核验结果。"""
    row = json.loads(output)
    keys = {"case_id", "status", "stdout", "exit_code", "checks", "artifacts", "message"}
    if not isinstance(row, dict) or set(row) != keys or row["case_id"] != case_id:
        raise ValueError("项目执行结果字段不正确。")
    if row["status"] not in ("succeeded", "failed", "timeout", "output_limit"):
        raise ValueError("项目执行结果状态不正确。")
    if row["exit_code"] is not None and type(row["exit_code"]) is not int:
        raise ValueError("项目退出码不正确。")
    if row["status"] == "succeeded" and row["exit_code"] != 0:
        raise ValueError("项目成功状态与退出码不符。")
    for key, maximum in (("stdout", 65536), ("message", 2000)):
        if not isinstance(row[key], str) or len(row[key].encode()) > maximum:
            raise ValueError("项目终端结果过大。")
    if not isinstance(row["checks"], list) or len(json.dumps(row["checks"]).encode()) > 32768:
        raise ValueError("项目核验结果过大。")
    if not isinstance(row["artifacts"], list) or len(row["artifacts"]) > 2:
        raise ValueError("项目图片过多。")
    for artifact in row["artifacts"]:
        check_artifact(artifact, artifacts)
    return row


def result_from_cases(rows, *, status=None, message=""):
    """完整日志只留在临时结果，图片总数固定上限。"""
    from .runner import RunResult
    chosen = next((row for row in rows if row["status"] != "succeeded"), rows[0] if rows else {})
    status = status or chosen.get("status", "failed")
    artifacts, public_rows, transcripts = [], [], []
    for row in rows:
        case_artifacts = []
        for artifact in row["artifacts"]:
            case_artifacts.append({key: value for key, value in artifact.items() if key != "data"})
            if len(artifacts) < 2:
                artifacts.append({**artifact, "case_id": row["case_id"]})
        public_rows.append({**row, "artifacts": case_artifacts})
        transcripts.append(f"[{row["case_id"]}]\n{row["stdout"]}")
    transcript = "\n".join(transcripts)
    project = {"version": 1, "transcript": transcript, "cases": public_rows, "artifacts": artifacts}
    return RunResult(status, transcript, chosen.get("exit_code"),
                     message or chosen.get("message") or "项目已真实运行，检查结果已返回。", project=project)
