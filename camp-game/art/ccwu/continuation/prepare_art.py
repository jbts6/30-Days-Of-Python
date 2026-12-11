"""按续篇简报准备双站点任务，并压缩、检查已生成的章节场景。"""
import argparse
import hashlib
import json
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont, ImageOps

ROOT = Path(__file__).resolve().parent
GAME = ROOT.parents[2]
SCRATCH = GAME / ".test-artifacts" / "story-expansion"
ASSETS = GAME / "web" / "assets" / "continuation"


def read_json(path):
    """读取UTF-8 JSON文件。"""
    return json.loads(path.read_text(encoding="utf-8"))


def write_json(path, value):
    """以稳定缩进保存可审查JSON。"""
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(value, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


def style_reference():
    """用局部材质组成画风参考，避免把旧地图构图强加给新地点。"""
    tiles = [
        ("workshop-art.webp", (100, 110, 550, 410)),
        ("archive-art.webp", (80, 70, 530, 370)),
        ("services-art.webp", (640, 140, 1090, 440)),
        ("weather-art.webp", (300, 130, 750, 430)),
    ]
    sheet = Image.new("RGB", (900, 600), "#173739")
    for index, (name, crop) in enumerate(tiles):
        with Image.open(GAME / "web" / "assets" / name) as original:
            sheet.paste(original.convert("RGB").crop(crop), ((index % 2) * 450, (index // 2) * 300))
    sheet.save(ROOT / "style-reference.webp", quality=90, method=6)


def prompt_for(brief, source):
    """将独立事件和真实游戏坐标编排为单张场景提示词。"""
    geometry = source["geometry"]
    facilities = []
    for index, lesson in enumerate(source["lessons"]):
        anchor = geometry["anchors"][lesson["id"]]
        point = geometry["points"][lesson["id"]]
        prop = brief["props"][index]
        facilities.append(
            f"设施{index + 1}：{prop}。实物视觉中心约({anchor["x"]},{anchor["y"]})；"
            f"它附近({point["x"]},{point["y"]})必须是空地，供角色停靠，不得画实体或水。"
        )
    nodes = "; ".join(f"({p["x"]},{p["y"]})" for p in geometry["nodes"])
    return "\n".join([
        f"为中文剧情游戏《重启营地：回信的路》第{brief["number"]}章“{brief["title"]}”创作一张完整可探索场景。",
        "画幅1200×900，4:3。上传的是四个旧场景的局部材质拼板，只参考手绘笔触、色彩和材质，不复制拼板分格、裁切、旧布局或任何UI。输出必须是一个连续空间，不能是拼贴。",
        "俯视略倾斜的三分之四镜头，温柔而有生活痕迹的手绘游戏插画。边缘清楚、木材与石材有细腻笔触，冷青绿环境中有暖琥珀灯光。非摄影、非3D渲染、非像素画、非极简图标。",
        f"地点：{brief["place"]}。空间：{brief["setting"]}",
        f"本章发生的具体事情：{brief["event"]}。通过物件和环境暗示这件事，不画角色，不画抽象编程符号。",
        f"色彩和时间：{brief["palette"]}。构图意图：{brief["composition"]}",
        "下面坐标以左上角为(0,0)，只是给美术师的空间说明，绝不可把坐标、数字、导线、光圈或标记画进成品：",
        *facilities,
        f"这些坐标附近保持可行走的平坦地面，前后连贯：{nodes}。道路要融入真实环境，不画发光网络或像流程图的直线框。",
        "每件主要设施各出现一次，形状可辨认，操作面朝向附近空地。道具不挡行走线；不放多余的空工作台去占用活动区。前景和边缘适当框景，中部保留呼吸感；不要夸张景深模糊。",
        "严格禁止：人物、机器人、动物主体、文字、汉字、字母、数字、水印、logo、对话框、标题条、鼠标、按钮、悬浮图标、编号标记、发光目标圈、代码、数据图表、看起来已经运行成功的答案。纸张、标签和屏幕只能留空白或无语义的材质痕迹。",
        "让这张图独属于本章事件，而非旧地图的换色副本。完成后直接返回一张无边框的完整游戏环境插画。",
        "",
    ])


def prepare():
    """准备50份提示词和互不重叠的双站点分组清单。"""
    briefs = read_json(ROOT / "briefs.json")
    sources = read_json(SCRATCH / "source-chapters.json")
    if len(briefs) != 50 or [x["id"] for x in briefs] != [x["id"] for x in sources]:
        raise ValueError("美术简报必须与50章目录完全一致。")
    style_reference()
    jobs = []
    for brief, source in zip(briefs, sources):
        if len(brief["props"]) != len(source["lessons"]):
            raise ValueError(f"{brief["id"]}的设施数与课程数不一致。")
        folder = ROOT / "prompts"
        folder.mkdir(exist_ok=True)
        (folder / f"{brief["id"]}.txt").write_text(prompt_for(brief, source), encoding="utf-8")
        jobs.append({"id": brief["id"], "model": "gpt-image-2.6",
                     "prompt_file": f"prompts/{brief["id"]}.txt",
                     "image_file": ["style-reference.webp"], "size": "1200x900",
                     "quality": "high", "output_format": "png"})
    write_json(ROOT / "batch.json", jobs)
    assignment = {job["id"]: "CCWu" if index % 2 == 0 else "55520"
                  for index, job in enumerate(jobs)}
    write_json(ROOT / "providers.json", assignment)
    for name, indexes in [("pilot", [0, 26, 33, 49]), ("chapters-26-45", range(20)),
                          ("chapters-46-60", range(20, 35)), ("chapters-61-75", range(35, 50))]:
        selected = [jobs[i] for i in indexes]
        write_json(ROOT / f"{name}.json", selected)
        for provider in ("CCWu", "55520"):
            write_json(ROOT / f"{name}-{provider.lower()}.json",
                       [job for job in selected if assignment[job["id"]] == provider])
    write_json(ROOT / "layout.json", [{"number": x["number"], "id": x["id"],
               "points": x["geometry"]["points"], "anchors": x["geometry"]["anchors"],
               "nodes": x["geometry"]["nodes"], "edges": x["geometry"]["edges"]} for x in sources])
    print("已准备50章提示词、坐标清单和CCWu/55520分组任务。")


def optimize():
    """从原图导出正式PNG并保存来源证明，不自动标记视觉审查通过。"""
    records = []
    providers = read_json(ROOT / "providers.json")
    replacements_file = ROOT / "replacements.json"
    replacements = read_json(replacements_file) if replacements_file.exists() else {}
    ASSETS.mkdir(parents=True, exist_ok=True)
    for brief in read_json(ROOT / "briefs.json"):
        identifier = brief["id"]
        replacement = replacements.get(identifier, {})
        if replacement.get("source"):
            source = GAME / replacement["source"]
        else:
            result_file = SCRATCH / replacement.get("folder", "raw") / identifier / "result.json"
            if not result_file.exists():
                continue
            result = read_json(result_file)
            if result.get("status") != "completed":
                continue
            sources = result.get("downloaded_files", [])
            if len(sources) != 1:
                raise ValueError(f"{brief["id"]}必须只有一张明确生成结果。")
            source = Path(sources[0])
        target = ASSETS / f"{brief["id"]}.png"
        with Image.open(source) as original:
            image = ImageOps.fit(original.convert("RGB"), (1200, 900), Image.Resampling.LANCZOS)
            image.save(target, format="PNG", optimize=True)
        records.append({"number": brief["number"], "id": identifier,
                        "provider": replacement.get("provider", providers[identifier]),
                        "model": replacement.get("model", "gpt-image-2.6"), "quality": replacement.get("quality", "high"),
                        "source": source.relative_to(GAME).as_posix(),
                        "sourceSha256": hashlib.sha256(source.read_bytes()).hexdigest(),
                        "asset": target.relative_to(GAME).as_posix(),
                        "assetSha256": hashlib.sha256(target.read_bytes()).hexdigest(),
                        "bytes": target.stat().st_size, "width": 1200, "height": 900})
    write_json(ROOT / "provenance.json", records)
    print(f"已导出{len(records)}张正式PNG并记录原图来源。")


def contact():
    """生成带章节标识的接触表供逐图人工检查。"""
    records = read_json(ROOT / "provenance.json")
    try:
        font = ImageFont.truetype("C:/Windows/Fonts/msyh.ttc", 15)
    except OSError:
        font = ImageFont.load_default()
    for start in range(0, len(records), 12):
        rows = records[start:start + 12]
        sheet = Image.new("RGB", (1200, ((len(rows) + 2) // 3) * 330), "#142c30")
        draw = ImageDraw.Draw(sheet)
        for index, row in enumerate(rows):
            x, y = (index % 3) * 400, (index // 3) * 330
            with Image.open(GAME / row["asset"]) as image:
                sheet.paste(image.resize((400, 300)), (x, y))
            draw.text((x + 8, y + 304), f"{row["number"]} · {row["id"]}", fill="#edf1e9", font=font)
        target = SCRATCH / f"contact-{start // 12 + 1:02d}.png"
        sheet.save(target, format="PNG", optimize=True)
        print(str(target))


def install():
    """按成图复核的工位坐标生成游戏地图，保持课程任务键不变。"""
    if (ROOT.parents[2] / 'web/assets/shared/scenes.json').exists():
        raise ValueError('场景已迁移至共享母版；请运行 python -m tools.shared_art.scenes，不能恢复逐章背景。')
    coordinates = read_json(ROOT / "review-coordinates.json")
    layouts = {item["id"]: item for item in read_json(ROOT / "layout.json")}
    records = read_json(ROOT / "provenance.json")
    sections = {26: [], 46: [], 61: []}
    for record in records:
        identifier = record["id"]
        positions = coordinates[str(record["number"])]
        lessons = list(layouts[identifier]["points"])
        if len(positions) != len(lessons) + 2:
            raise ValueError(f"{identifier}的工位定位数与课程数不符。")
        def point(x, y):
            return {"x": x * 3, "y": y * 3}
        anchors = [point(x, y) for x, y in positions[2:]]
        stops = [point(x, y + 22) for x, y in positions[2:]]
        nodes = [point(*positions[0]), point(*positions[1]), *stops]
        edges = [[0, 1], *[[1, index] for index in range(2, len(nodes))]]
        values = {
            "art": "/" + record["asset"].removeprefix("web/"),
            "overlay": "",
            "start": nodes[0],
            "points": dict(zip(lessons, stops)),
            "anchors": dict(zip(lessons, anchors)),
            "nodes": nodes,
            "edges": edges,
        }
        number = record["number"]
        lines = sections[61 if number >= 61 else 46 if number >= 46 else 26]
        lines.append("  " + json.dumps(identifier) + ": {")
        lines.extend("    " + key + ": " + json.dumps(value) + "," for key, value in values.items())
        lines.append("  },")
    target = GAME / "frontend" / "chapters" / "continuation"
    type_import = "import type { MapArt } from '../../shared/world.js';"
    imports = [type_import, "/** 由 prepare_art.py install 根据审查坐标生成。 */"]
    for start, lines in sections.items():
        name = f"art{start}"
        filename = f"art-{start}.ts"
        module = [type_import, f"export const {name}: Record<string, MapArt> = {{", *lines, "};", ""]
        (target / filename).write_text("\n".join(module), encoding="utf-8")
        imports.append(f"import {{ {name} }} from './art-{start}.js';")
    imports.extend(["import { floorArt } from './floor-art.js';", "",
                    "export const continuationArt: Record<string, MapArt> = { ...art26, ...art46, ...art61, ...floorArt };", ""])
    (target / "art.ts").write_text("\n".join(imports), encoding="utf-8")
    print(f"已接入{len(records)}张场景及导航坐标。")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("action", choices=["prepare", "optimize", "contact", "install"])
    args = parser.parse_args()
    {"prepare": prepare, "optimize": optimize, "contact": contact, "install": install}[args.action]()
