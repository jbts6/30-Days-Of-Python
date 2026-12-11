"""原教材国家数据快照的去重、频次与前N函数。"""
from .d01_support import group, lesson

# 来自仓库 data/countries_data.json 的前12条，保留原教材历史数值。
COUNTRIES = [
    {"name": "Afghanistan", "population": 27657145, "languages": ["Pashto", "Uzbek", "Turkmen"]},
    {"name": "Åland Islands", "population": 28875, "languages": ["Swedish"]},
    {"name": "Albania", "population": 2886026, "languages": ["Albanian"]},
    {"name": "Algeria", "population": 40400000, "languages": ["Arabic"]},
    {"name": "American Samoa", "population": 57100, "languages": ["English", "Samoan"]},
    {"name": "Andorra", "population": 78014, "languages": ["Catalan"]},
    {"name": "Angola", "population": 25868000, "languages": ["Portuguese"]},
    {"name": "Anguilla", "population": 13452, "languages": ["English"]},
    {"name": "Antarctica", "population": 1000, "languages": ["English", "Russian"]},
    {"name": "Antigua and Barbuda", "population": 86295, "languages": ["English"]},
    {"name": "Argentina", "population": 43590400, "languages": ["Spanish", "Guaraní"]},
    {"name": "Armenia", "population": 2994400, "languages": ["Armenian", "Russian"]},
]
LANGUAGE_RANKING = [("English", 4), ("Russian", 2), ("Albanian", 1), ("Arabic", 1),
                    ("Armenian", 1), ("Catalan", 1), ("Guaraní", 1), ("Pashto", 1),
                    ("Portuguese", 1), ("Samoan", 1), ("Spanish", 1), ("Swedish", 1),
                    ("Turkmen", 1), ("Uzbek", 1)]
POPULATION_RANKING = [("Argentina", 43590400), ("Algeria", 40400000),
                      ("Afghanistan", 27657145), ("Angola", 25868000),
                      ("Armenia", 2994400), ("Albania", 2886026),
                      ("Antigua and Barbuda", 86295), ("Andorra", 78014),
                      ("American Samoa", 57100), ("Åland Islands", 28875),
                      ("Anguilla", 13452), ("Antarctica", 1000)]
DATA_CODE = "countries = " + repr(COUNTRIES) + "\n"
SOLUTION = DATA_CODE + """def language_summary(records, limit):
    counts = {}
    for country in records:
        for language in set(country['languages']):
            counts[language] = counts.get(language, 0) + 1
    ranked = sorted(counts.items(), key=lambda pair: (-pair[1], pair[0]))
    return len(counts), ranked[:max(limit, 0)]

def most_populated(records, limit):
    ranked = sorted(records, key=lambda row: (-row['population'], row['name']))
    return [(row['name'], row['population']) for row in ranked[:max(limit, 0)]]

records = [] if empty else countries
unique, languages = language_summary(records, n)
print((unique, languages, most_populated(records, n)))
"""
LESSONS = [lesson("dataset_topn_functions", "参数化国家数据报告", "d10.dataset_topn d11.dataset_functions",
    "实现language_summary(records,n)与most_populated(records,n)，输出 (语言种类数,前n语言及国家数,人口前n国家及人口)。empty为True时使用空数据。",
    "种子保留原教材国家数据前12条历史快照，不代表当今人口。嵌套遍历语言列表，每个国家每种语言只计一次；不同语言用字典累计。频次降序、并列语言名升序，人口降序、并列国家名升序。把n做参数后同一函数适用于前10、前20，n超过总数时返回全部；空数据返回(0,[],[])。",
    "rows = [{'name': '甲', 'population': 8}, {'name': '乙', 'population': 3}]\nprint([r['name'] for r in sorted(rows, key=lambda r: -r['population'])[:1]])  # ['甲']",
    ["循环国家，再循环set(country['languages'])，用get累加。", "语言排序key为(-数量,名称)，人口排序key为(-人口,国家名)。", "函数返回数据，由外层按empty选择records，最后输出三项元组。"],
    SOLUTION,
    [("空资料前10", {"n": 10, "empty": True}, (0, [], [])),
     ("前1", {"n": 1, "empty": False}, (14, LANGUAGE_RANKING[:1], POPULATION_RANKING[:1])),
     ("前10", {"n": 10, "empty": False}, (14, LANGUAGE_RANKING[:10], POPULATION_RANKING[:10])),
     ("前20超过数量", {"n": 20, "empty": False}, (14, LANGUAGE_RANKING, POPULATION_RANKING))],
    "node:FunctionDef node:For call:sorted call:items call:set",
    {"n": "排名数量", "empty": "是否使用空数据"},
    seed=DATA_CODE + "# 实现两个返回报告数据的函数，再使用 n 和 empty。\nprint(None)")]
GROUPS = [group("dataset_function_reports", "国家资料函数报告", LESSONS, "statistics_functions")]
