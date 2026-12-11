"""成员守护与嵌套资料分类。"""
from .d01_support import group, lesson

LESSONS = [
    lesson("guarded_collection_update", "条件守护资料", "d09.collection_conditions",
        "先用has_skills决定是否把provided_skills放进profile的skills键。复制fruits，fruit未出现才追加；profile有skills键时复制其中列表，否则空列表。若同时有Python与SQL为'后端'，只有Python为'脚本'，其余'待学习'。输出 (水果列表,技能数,角色)。",
        "成员条件可防止重复追加；访问可选键前先用 in 判断，避免KeyError。组合条件先判断更具体的分支，否则‘同时拥有两项技能’会被单项分支提前截获。这里仅复制读取的列表，不改原profile。",
        "items = ['水']\nif '灯' not in items:\n    items.append('灯')\nprint(items)  # ['水', '灯']",
        ["fruit not in result时才append。", "用 'skills' in profile 保护下标查询。", "先判断Python和SQL都在，再elif只有Python，最后默认。"],
        "profile = {'skills': list(provided_skills)} if has_skills else {}\nresult = list(fruits)\nif fruit not in result:\n    result.append(fruit)\nskills = list(profile['skills']) if 'skills' in profile else []\nif 'Python' in skills and 'SQL' in skills:\n    role = '后端'\nelif 'Python' in skills:\n    role = '脚本'\nelse:\n    role = '待学习'\nprint((result, len(skills), role))",
        [("空资料", {"fruits": [], "fruit": "梨", "has_skills": False, "provided_skills": []}, (["梨"], 0, "待学习")),
         ("重复与单技能", {"fruits": ["梨"], "fruit": "梨", "has_skills": True, "provided_skills": ["Python"]}, (["梨"], 1, "脚本")),
         ("组合技能", {"fruits": ["桃"], "fruit": "梨", "has_skills": True, "provided_skills": ["SQL", "Python"]}, (["桃", "梨"], 2, "后端")),
         ("空技能", {"fruits": ["桃"], "fruit": "桃", "has_skills": True, "provided_skills": []}, (["桃"], 0, "待学习"))],
        "node:NotIn node:In node:If call:append", {"fruits": "原水果表", "fruit": "待补水果", "has_skills": "资料是否包含skills键", "provided_skills": "待写入资料的技能列表"}),
]
GROUPS = [group("guarded_records", "条件保护与分类", LESSONS, "dictionary_shallow_copy")]
