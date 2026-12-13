import type { RunResult } from './shared/contracts.js';
/** 将 Python 回溯转换成可定位、可操作的中文提示。 */
export function explainFailure(result: RunResult | null | undefined, chapter = 'camp') {
  const output = String(result?.stdout ?? "");
  const lines = [...output.matchAll(/File "<学习代码>", line (\d+)/g)];
  const line = lines.length ? Number(lines[lines.length - 1][1]) : null;
  if (result?.status !== "failed") return { line, message: result?.message ?? "" };

  let explanation = result.message ?? "";
  const nameError = output.match(/NameError: name '(\w+)' is not defined(?:\. Did you mean: '(\w+)'\?)?/);
  if (nameError) {
    const module = nameError[1];
    if (module === "math" || module === "json") {
      explanation = "Python 没有找到标准库模块 " + module + "。在代码开头单独写 import " + module + "，再使用它的功能。";
    } else {
      explanation = nameError[2]
        ? "Python 没找到 " + module + "，是不是想写 " + nameError[2] + "？"
        : "Python 没找到 " + module + "。检查拼写；普通文字要放在引号里。";
    }
  } else if (output.includes("IndexError")) {
    explanation = "下标超出范围了。正下标从 0 到 len(序列) - 1；负下标不能小于 -len(序列)，空序列没有可读取的位置。";
  } else if (output.includes("TypeError") && output.includes("tuple") && output.includes("item assignment")) {
    explanation = "元组的条目不能重新赋值。用 list(原元组) 建立可编辑草稿，再修改草稿，保留原记录。";
  } else if (output.includes("ValueError") && output.includes("unpack")) {
    explanation = "解包左右数量不一致。先数清右边有几个值，再让左边用相同数量的变量接收。";
  } else if (output.includes("ValueError") && output.includes("list.remove")) {
    explanation = "remove 要移除的物品没有在列表里。先核对上方列表内容；remove 只移除第一个匹配项。";
  } else if (output.includes("TypeError") && chapter === "valley" && output.includes("concatenate")) {
    explanation = "文字不能用 + 直接拼接整数。用 f-string 把变量放进花括号，或先明确转换为文字。";
  } else if (output.includes("KeyError")) {
    if (chapter === "classification") {
      explanation = "集合里没有要移除的物品。remove 要求物品存在；可能缺少时使用 discard，先核对当前条件。";
      return { line, message: line ? "第 " + line + " 行：" + explanation : explanation };
    }
    const key = output.match(/KeyError: ([^\r\n]+)/)?.[1]?.slice(0, 60) || '这个名称';
    explanation = "字典里没有键 " + key + "。对照上方字典中的键；用变量作为键时，不要给变量名加引号。";
  } else if (output.includes("IndentationError")) {
    explanation = "冒号后属于同一语句块的代码需要缩进，条件、循环、函数和类都一样。下一行开头用四个空格，或在这里按 Tab。";
  } else if (output.includes("SyntaxError") && chapter === 'greenhouse') {
    explanation = "检查 if 条件和 else 的末尾是否有英文冒号 :，下一行是否缩进四个空格。";
  } else if (output.includes("SyntaxError") && ['waterway', 'supply'].includes(chapter)) {
    explanation = "检查英文括号、引号和冒号是否配对；for 或 while 的末尾要有冒号，循环里的语句要缩进。";
  } else if (output.includes("SyntaxError")) {
    explanation = "检查英文括号和引号是否配对；def、class、with、try等语句末尾需要冒号，内部代码需要缩进。";
  } else if (output.includes("FileNotFoundError")) {
    explanation = "找不到这个文件。直接使用上方提供的路径变量，并核对大小写；路径是位置，不是记录内容。";
  } else if (output.includes("JSONDecodeError")) {
    explanation = "这段文字不是完整的JSON。核对引号和括号；如果本关要求处理损坏记录，请在try/except里捕获JSONDecodeError。";
  } else if (output.includes("AttributeError")) {
    explanation = "这个对象没有你调用的属性或方法。检查名称和对象类型；使用self保存的属性，需要通过对象读取。";
  } else if (output.includes("TypeError")) {
    if (chapter === "classification" && output.includes("unhashable") && output.includes("list")) {
      explanation = "列表不能作为集合中的一项。一批物品要用 update 逐项加入，单件文字用 add。";
      return { line, message: line ? "第 " + line + " 行：" + explanation : explanation };
    }
    explanation = output.includes('NoneType') ? "这里收到的是None。函数需要用return交回结果，print只会显示内容。" : "这两种内容暂时不能这样放在一起。检查数字、文字和函数参数是否匹配。";
  } else if (output.includes("ZeroDivisionError")) {
    explanation = "数字不能除以 0。换一个除数再试试。";
  }

  return { line, message: line ? "第 " + line + " 行：" + explanation : explanation };
}
