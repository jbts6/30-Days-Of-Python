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
SOLUTION = """def language_summary(records, limit):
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
    "题目已提供教材的历史数据 countries，每条记录包含 name、population、languages。实现 language_summary 和 most_populated，均接收记录与 n。输出语言种类数、前 n 种语言及国家数、前 n 个国家及人口。每种语言在一国内只算一次，均按数值降序、同值按名称升序。empty 为真时使用空数据。",
    "每条国家记录包含名称、人口和语言列表，来自教材中的历史数据。频次字典把类别映射到次数，集合可用于识别重复项。sorted 的 key 接收函数，元组形式的比较键会先比较第一项，仅在相等时比较下一项。",
    "嵌套记录、频次与多字段排序",
    ["每条记录可以有多种语言，但人口属于国家。", "排名数量决定截取多少条，不能改变种类总数。", "检查并列项、空资料和请求数量大于总数的情况。"],
    SOLUTION,
    [("空资料前10", {"countries": COUNTRIES, "n": 10, "empty": True}, (0, [], [])),
     ("前1", {"countries": COUNTRIES, "n": 1, "empty": False}, (14, LANGUAGE_RANKING[:1], POPULATION_RANKING[:1])),
     ("前10", {"countries": COUNTRIES, "n": 10, "empty": False}, (14, LANGUAGE_RANKING[:10], POPULATION_RANKING[:10])),
     ("前20超过数量", {"countries": COUNTRIES, "n": 20, "empty": False}, (14, LANGUAGE_RANKING, POPULATION_RANKING))],
    "node:FunctionDef node:For call:sorted call:items call:set",
    {"countries": "题目提供的12条国家记录", "n": "排名数量", "empty": "是否使用空数据"})]
GROUPS = [group("dataset_function_reports", "国家资料函数报告", LESSONS, "statistics_functions")]
