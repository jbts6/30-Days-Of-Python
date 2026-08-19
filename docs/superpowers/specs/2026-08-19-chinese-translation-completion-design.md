# 中文版内容补全设计

## 目标

让 `Chinese/` 成为可直接阅读的简体中文入口：第 1 天从现有中文 `README.md` 进入，目录中的第 15～30 天指向实际的 `_cn.md` 译文，章节前后导航保持在中文目录内，图片链接可正常解析。

## 现状与边界

- `Chinese/README.md` 已包含完整的第 1 天中文正文，不新增重复文件。
- 第 17～30 天的实际译文文件使用 `_cn.md` 后缀，但中文版目录仍指向无后缀文件名。
- 第 15、16 天同时存在旧译文和 `_cn.md` 译文；目录统一使用 `_cn.md` 版本，旧文件保留并修正其前后导航，避免遗留入口跳回英文内容。
- 本次只修改中文文档入口、章节导航和已确认失效的本地图片路径，不重写已有译文，不改 Python 示例逻辑。

## 设计

### 入口与目录

将 `Chinese/README.md` 第 1 天链接改为 `./README.md`，消除大小写敏感文件系统上的失效链接。第 15～30 天目录链接统一改为对应的 `_cn.md` 文件。

### 章节导航

将 `Chinese/02_variables_builtin_functions.md` 中指向第 1 天的回链改为大小写正确的 `README.md`。将旧版 `Chinese/15_python_type_errors.md` 与 `Chinese/16_python_datetime.md` 的上一章、下一章链接改为同目录下的中文译文，保证即使访问旧文件也不会跳到英文章节。

### 资源链接

将 `Chinese/README.md` 中错误的 `./images/writing_string_on_shell.png` 改为仓库共享图片目录的 `../images/writing_string_on_shell.png`。

## 验收标准

1. `Chinese/README.md` 的 30 个目录链接全部解析到仓库内存在的 Markdown 文件。
2. 第 15～30 天目录目标全部为 `_cn.md` 文件。
3. 所有 `Chinese/*.md` 中的相对 Markdown 链接和图片链接均存在，并且章节导航不再指向英文日程目录。
4. 不新增重复的第 1 天正文，不修改代码文件。

## 验证方式

使用大小写敏感的 Node.js 链接检查脚本扫描 `Chinese/*.md`：逐段解析相对路径，按目录项精确匹配实际文件名，并分别报告缺失链接、图片和指向仓库英文日程目录的章节链接。
