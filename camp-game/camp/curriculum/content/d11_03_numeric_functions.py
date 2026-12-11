"""数学函数：循环、实根与统计契约。"""
from .d01_support import group, lesson

LESSONS = [
    lesson("factorial_prime_functions", "阶乘与质数", "d11.numeric_functions",
        "定义factorial(n)、is_prime(n)、is_even(n)，对非负整数n输出 (阶乘,是否质数,是否偶数)。",
        "0!约定为1，阶乘从1累乘到n。质数必须大于等于2，且除1与自身之外没有约数；只需试到平方根，因为较大因子的搭档较小。发现整除即可return False，全部检查后返回True；1不是质数。",
        "result = 1\nfor factor in range(1, 4):\n    result *= factor\nprint(result)  # 6",
        ["factorial初值1，range(1,n+1)累乘。", "is_prime先排除n<2，再while divisor*divisor<=n试除。", "is_even返回n%2==0，输出三个函数结果。"],
        "def factorial(n):\n    result = 1\n    for factor in range(1, n + 1):\n        result *= factor\n    return result\ndef is_prime(n):\n    if n < 2:\n        return False\n    divisor = 2\n    while divisor * divisor <= n:\n        if n % divisor == 0:\n            return False\n        divisor += 1\n    return True\ndef is_even(n):\n    return n % 2 == 0\nprint((factorial(n), is_prime(n), is_even(n)))",
        [("零", {"n": 0}, (1, False, True)), ("一", {"n": 1}, (1, False, False)),
         ("质数", {"n": 5}, (120, True, False)), ("合数", {"n": 4}, (24, False, True))],
        "node:FunctionDef node:For node:While node:Return", {"n": "非负整数"}),
    lesson("quadratic_function", "二次方程实根", "d11.numeric_functions",
        "定义real_roots(a,b,c)，a保证非零。判别式<0返回[]，等于0返回一个根，否则返回升序两个根。每个根round到4位后输出列表。",
        "ax²+bx+c=0 的判别式是b²-4ac，实根公式为(-b±sqrt(判别式))/(2a)。必须把整个分子括起来，不能只除最后一项。重根只输出一次；负判别式在本题的‘实根’契约下返回空列表，而不是执行负数平方根。",
        "# x²-5x+6=0 的根为2和3\nprint((-(-5) - (25-24)**0.5) / 2)  # 2.0",
        ["先求delta=b*b-4*a*c。", "负数直接return []；零返回[-b/(2*a)]。", "正数算两个根并sorted，最后round四位。"],
        "def real_roots(a, b, c):\n    delta = b * b - 4 * a * c\n    if delta < 0:\n        return []\n    if delta == 0:\n        return [round(-b / (2 * a), 4)]\n    root = delta ** 0.5\n    return sorted([round((-b-root)/(2*a), 4), round((-b+root)/(2*a), 4)])\nprint(real_roots(a, b, c))",
        [("两根", {"a": 1, "b": -3, "c": 2}, [1.0, 2.0]), ("重根", {"a": 1, "b": -2, "c": 1}, [1.0]),
         ("无实根", {"a": 1, "b": 0, "c": 1}, []), ("负系数", {"a": -1, "b": 0, "c": 4}, [-2.0, 2.0])],
        "node:FunctionDef node:Return node:Pow", {"a": "二次项系数（非零）", "b": "一次项系数", "c": "常数"}),
    lesson("statistics_functions", "多指标统计函数", "d11.numeric_functions",
        "定义summarize(values)：空列表返回None；否则返回 (均值,中位数,众数,极差,总体方差,总体标准差)，保留4位。众数并列时取最小值。",
        "均值为总和除数量，中位数由排序后的中项确定。众数出现最多，本题明确并列规则。总体方差是各项与均值差的平方的平均，标准差是其平方根；这里除n，不能与除n-1的样本方差混淆。",
        "# [1,3] 的均值2，平方离差为1、1\nprint((1 + 1) / 2)  # 总体方差1.0",
        ["空列表先return None，避免除零。", "排序后求中位数，用max计数并结合较小值打破并列。", "variance=sum((x-mean)**2 for x in values)/n；std=variance**0.5。"],
        "def summarize(values):\n    if not values:\n        return None\n    data = sorted(values)\n    n = len(data)\n    mean = sum(data) / n\n    mid = n // 2\n    median = data[mid] if n % 2 else (data[mid-1] + data[mid]) / 2\n    mode = min(set(data), key=lambda x: (-data.count(x), x))\n    variance = sum((x-mean)**2 for x in data) / n\n    return tuple(round(x, 4) for x in (mean, median, mode, data[-1]-data[0], variance, variance**0.5))\nprint(repr(summarize(values)))",
        [("空", {"values": []}, None), ("单样本", {"values": [5]}, (5.0, 5, 5, 0, 0.0, 0.0)),
         ("并列众数", {"values": [1, 3]}, (2.0, 2.0, 1, 2, 1.0, 1.0)),
         ("重复样本", {"values": [1, 2, 2, 3]}, (2.0, 2.0, 2, 2, 0.5, 0.7071))],
        "node:FunctionDef node:Return call:sum node:Pow", {"values": "数值样本"}),
]
GROUPS = [group("numerical_function_design", "数学函数与统计契约", LESSONS, "collection_edit_function")]
