"""首批容器课程的真实执行验收解法，不下发给玩家。"""
SOLUTIONS = {
    "rack_count": "print(len(tools))\nprint(needed in tools)",
    "trail_cut": "print(stops[start:stop])",
    "date_tag": "print(date_text[5:7])\nprint(date_text[-2:])",
    "stock_note": "print(f\"{item_name}：{quantity}件\")",
    "pack_change": "pack.append(arrived)\npack.remove(used)\nprint(pack)",
    "light_pick": "ordered = sorted(weights)\nprint(ordered[:take])\nprint(weights)",
    "waypoint": "pair = (east, north)\nprint(pair)\nprint(pair[0])",
    "route_check": "route = tuple(stops)\nprint(len(route))\nprint(needed in route)\nprint(route[-2:])",
    "route_join": "route = tuple(stops)\nprint(route + (branch,))\nprint(route)",
    "shift_swap": "lead = first_name\nscout = second_name\nlead, scout = scout, lead\nprint(lead)\nprint(scout)",
    "draft_route": "route = tuple(stops)\ndraft = list(route)\ndraft[change_index] = replacement\nprint(draft)\nprint(route)",
}
