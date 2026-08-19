# 中文版内容补全实施计划

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 修复简体中文版的入口、章节目录、遗留导航和图片路径，使现有译文可以从 `Chinese/README.md` 连贯阅读。

**Architecture:** 保留当前 `Chinese/` 目录和已有译文文件，不创建重复的第 1 天文件。以 `_cn.md` 作为第 15～30 天的目录入口，并把旧版第 15、16 天文件的相邻章节链接收敛到中文目录。

**Tech Stack:** Markdown、Node.js 内置 `fs`/`path`、Git。

## Global Constraints

- 不重写已有中文正文，不修改 Python 代码或数据文件。
- 相对链接必须按实际文件名精确匹配，兼容大小写敏感文件系统。
- 第 15～30 天目录统一指向 `_cn.md` 译文。
- 保留旧版第 15、16 天文件，但不得让其章节导航跳转到英文章节目录。

---

### Task 1: 修复中文版目录与资源入口

**Files:**
- Modify: `Chinese/README.md:5,19-34,212`
- Modify: `Chinese/02_variables_builtin_functions.md:17,307`

**Interfaces:**
- Consumes: 现有 `Chinese/*.md` 文件名和仓库根目录 `images/` 资源。
- Produces: 可解析的第 1～30 天中文目录链接，以及正确的 Shell 截图路径。

- [ ] **Step 1: 将第 1 天入口改为当前文件名**

把 `Chinese/README.md` 第 5 行的 `./readme.md` 改为 `./README.md`。第 1 天正文已经在同一文件中，不创建副本。

- [ ] **Step 2: 将第 15～30 天目录指向 canonical 中文译文**

把目录目标改为：

```text
15_python_type_errors_cn.md
16_python_datetime_cn.md
17_exception_handling_cn.md
18_regular_expressions_cn.md
19_file_handling_cn.md
20_python_package_manager_cn.md
21_classes_and_objects_cn.md
22_web_scraping_cn.md
23_virtual_environment_cn.md
24_statistics_cn.md
25_pandas_cn.md
26_python_web_cn.md
27_python_with_mongodb_cn.md
28_API_cn.md
29_building_API_cn.md
30_conclusions_cn.md
```

- [ ] **Step 3: 修复第 1 天 Shell 图片路径**

把 `Chinese/README.md` 中的 `./images/writing_string_on_shell.png` 改为 `../images/writing_string_on_shell.png`，因为图片实际位于仓库根目录的 `images/`。

- [ ] **Step 4: 检查本任务 diff**

运行：

```bash
git diff -- Chinese/README.md
```

预期：仅出现第 1 天入口、第 15～30 天目录目标、一处图片路径和第 2 天回链的 Markdown 修改。

### Task 2: 修复遗留章节导航

**Files:**
- Modify: `Chinese/15_python_type_errors.md`
- Modify: `Chinese/16_python_datetime.md`

**Interfaces:**
- Consumes: `Chinese/14_higher_order_functions.md`、`Chinese/15_python_type_errors_cn.md`、`Chinese/16_python_datetime_cn.md`、`Chinese/17_exception_handling_cn.md`。
- Produces: 旧版第 15、16 天文件仍可在中文章节链路中前后导航。

- [ ] **Step 1: 修正旧版第 15 天前后链接**

在 `Chinese/15_python_type_errors.md` 中，将上一章改为 `./14_higher_order_functions.md`，下一章改为 `./16_python_datetime_cn.md`。

- [ ] **Step 2: 修正旧版第 16 天前后链接**

在 `Chinese/16_python_datetime.md` 中，将上一章改为 `./15_python_type_errors_cn.md`，下一章改为 `./17_exception_handling_cn.md`。

- [ ] **Step 3: 确认旧版文件不再指向英文日程目录**

运行：

```bash
git grep -n -E '../[0-9]{2}_Day_' -- 'Chinese/*.md'
```

预期：无输出。

### Task 3: 运行链接验收

**Files:**
- Test: `Chinese/*.md`（只读扫描，不生成测试文件）

**Interfaces:**
- Consumes: 所有中文 Markdown 中的 Markdown 图片/文档相对链接和实际目录项。
- Produces: 缺失链接数、英文章节跳转数和第 15～30 天目录后缀的确定性检查结果。

- [ ] **Step 1: 扫描大小写敏感的本地链接**

运行以下 Node.js 脚本；脚本逐段按目录项匹配路径，避免 Windows 文件系统大小写不敏感造成误报：

```bash
node - <<'NODE'
const fs = require('fs');
const path = require('path');
const root = process.cwd();
const dir = path.join(root, 'Chinese');
const missing = [];
const outside = [];
const resolveExact = (base, target) => {
  const segments = target.split('/');
  let current = path.resolve(base);
  for (const segment of segments) {
    if (!segment || segment === '.') continue;
    if (segment === '..') { current = path.dirname(current); continue; }
    const exact = fs.readdirSync(current).find(name => name === segment);
    if (!exact) return null;
    current = path.join(current, exact);
  }
  return current;
};
const files = fs.readdirSync(dir).filter(name => name.endsWith('.md'));
for (const file of files) {
  const full = path.join(dir, file);
  const body = fs.readFileSync(full, 'utf8');
  for (const match of body.matchAll(/!?\[[^\]]*\]\(([^)]+)\)/g)) {
    const raw = match[1].split('#')[0].trim();
    if (!raw || /^(?:https?:|mailto:|#)/i.test(raw)) continue;
    const target = resolveExact(path.dirname(full), raw);
    if (!target) missing.push(`${file} -> ${raw}`);
    else if (/^\.\.[\\/]\d{2}_Day_/.test(raw)) outside.push(`${file} -> ${raw}`);
  }
}
const index = fs.readFileSync(path.join(dir, 'README.md'), 'utf8');
const directoryTargets = [...index.matchAll(/^\|\s*(1[5-9]|2[0-9]|30)\s+\|.*?\((\.\/[^)]+)\)/gm)].map(m => m[2]);
const badSuffix = directoryTargets.filter(target => !/_cn\.md$/.test(target));
console.log(`missing=${missing.length}`);
console.log(`outside_english_navigation=${outside.length}`);
console.log(`bad_day_15_30_suffix=${badSuffix.length}`);
if (missing.length || outside.length || badSuffix.length) {
  console.error([...missing, ...outside, ...badSuffix].join('\n'));
  process.exitCode = 1;
}
NODE
```

预期输出：`missing=0`、`outside_english_navigation=0`、`bad_day_15_30_suffix=0`。

- [ ] **Step 2: 查看最终状态与差异统计**

运行：

```bash
git status --short
git diff --stat
```

预期：只有设计/计划文档和 4 个中文 Markdown 文件发生修改，无代码文件变更。
