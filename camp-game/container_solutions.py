"""首批容器课程的真实执行验收解法，不下发给玩家。"""
SOLUTIONS = {
    "rack_count": "print(len(tools))\nprint(needed in tools)",
    "trail_cut": "print(stops[start:stop])",
    "date_tag": "print(date_text[5:7])\nprint(date_text[-2:])",
    "stock_note": "print(f\"{item_name}：{quantity}件\")",
    "pack_change": "pack.append(arrived)\npack.remove(used)\nprint(pack)",
    "light_pick": "ordered = sorted(weights)\nprint(ordered[:take])\nprint(weights)",
}
