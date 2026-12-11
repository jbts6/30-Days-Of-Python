# 补给调度站：独立结营项目

本目录可以单独复制并运行，不依赖游戏包或玩家存档。原教材第30天只有结语和反馈邀请；这个项目是新增综合验收扩展。

任务是把新到货CSV清单清洗、合并到MongoDB，通过真实Flask网站和HTTP接口读取、预约，并在Waitress进程重启后保留库存。input.json是一份可替换的示例输入，未使用硬编码答案。

## 文件与契约

| 文件 | 作用 |
| --- | --- |
| ingest.py | CSV校验、合并，生成clean.csv与report.json |
| app.py | Flask路由、MongoDB查询和原子扣减 |
| serve.py | PORT配置、Waitress生产入口、service.pid |
| templates/、static/ | 真实模板、CSS与可浏览库存 |
| requirements.txt | 固定依赖版本 |
| verify.py | 独立真实HTTP客户端，可核验进程重启 |
| Dockerfile、compose.yaml | 可移植本地生产运行定义 |

CSV列为station、item、quantity。站点和物资去两端空白，数量必须为正整数；无效行计入rejected；相同站点和物资累加，输出按站点、物资排序。标准CSV解析支持引号中的逗号。

| 请求 | 成功响应 | 错误 |
| --- | --- | --- |
| GET / | 200，HTML库存页 | 数据库不可用时查看日志 |
| GET /api/v1/stock | 200，按站点和物资排序的数组 | — |
| GET /api/v1/summary | 200，total/kinds/rejected | — |
| POST /api/v1/reservations | 201，id/remaining | 400字段无效；409库存不足或资源不存在 |

预约JSON包含station、item、quantity，数量为正整数，拒绝布尔值。库存检查与扣减由MongoDB同一次条件更新完成。成功预约写入dispatch.reservations，库存保存在dispatch.stock。

## 本机Python运行

使用Python 3.12或以上与MongoDB 8.0。以下PowerShell命令在本目录执行，所有启动均只针对本项目。

    python -m venv .venv
    .\.venv\Scripts\python.exe -m pip install -r requirements.txt
    docker run --detach --name camp-capstone-mongo --publish 127.0.0.1:27018:27017 --volume camp-capstone-data:/data/db mongo:8.0
    $env:MONGO_URI = 'mongodb://127.0.0.1:27018'
    $env:PORT = '8000'
    .\.venv\Scripts\python.exe ingest.py
    .\.venv\Scripts\python.exe serve.py

serve.py在前台运行。在另一个终端执行：

    .\.venv\Scripts\python.exe verify.py

每次验收会真实预约1件物资。输出JSON说明实际扣减数量，失败非零退出。浏览器打开 http://127.0.0.1:8000 可看库存。验证持久化时记下库存，停止serve.py再用同一MONGO_URI启动，GET /api/v1/stock应保持扣减结果。

Linux/macOS对应解释器为.venv/bin/python，环境变量使用export。服务终端退出非零时先读错误：连接超时检查Mongo进程、地址和端口；找不到模块核对虚拟环境；端口占用更改PORT并给verify.py传--url。

## Docker Compose运行和重启验收

    docker compose up --build --detach
    python -m pip install requests==2.32.5
    python verify.py --restart-compose
    docker compose logs app
    docker compose down

也可使用上面创建的虚拟环境运行verify.py。Compose等待Mongo健康检查后启动Waitress，数据库不映射主机端口，网页只绑定本机127.0.0.1。verify.py确实执行docker compose restart app，再请求同一资源比较库存；未执行这个参数时不会声称验证过重启。docker compose down保留命名数据卷；不要随意删除保存预约与库存的数据卷。

## 重新导入与故障复盘

服务只在dispatch.metadata不存在initialized时导入input.json，重启不会重复补货。修改输入后要做新实验，应使用新的专属Mongo实例或新的数据卷；不能靠重启覆盖已有记录。ingest.py生成文件是独立预检，不修改数据库。

结营修复案例：原预约函数先扣减再判断，缺失键抛KeyError、超量变负数、负量反而增加库存。修复把类型、正值、存在性和足量检查放在修改前；服务使用条件原子更新。回归包含库存3预约1后为2，超量/0/负数/bool均拒绝且库存不变。

## 部署边界与真实限制

覆盖依赖清单、独立目录、环境配置、生产WSGI进程、HTTP客户端、持久存储和重启验收；这些是跨平台可迁移的能力。本项目未使用外部云账户，没有声称获得公网域名、HTTPS证书、云数据库或完成外部平台发布。

这是本机单实例教学项目。首次导入未实现多副本初始化锁；库存扣减与回执写入在独立Mongo中不构成跨集合事务，进程在两者之间退出可能留下需核对的回执缺口。生产交付应使用副本集事务或单文档原子记录。当前项目未实现登录、TLS、外部访问控制；Compose默认仅本机访问，不能直接把示例端口公开。
