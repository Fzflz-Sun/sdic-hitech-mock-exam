# 国投高新 2027届校招（运营管理岗·数字化转型方向）在线模拟笔试系统

专为 **12月11日 14:00–16:00 国考云线上笔试（120 分钟）** 打造的在线全真模考与算法刷题系统。

## 网页访问链接

- **在线部署版（GitHub Pages，手机/电脑免安装直接刷题，支持 Python 3 / JavaScript / SQLite 浏览器端 WASM 实时评测）**：
  - 🔗 **[https://fzflz-sun.github.io/sdic-hitech-mock-exam/](https://fzflz-sun.github.io/sdic-hitech-mock-exam/)**
- **GitHub 仓库地址**：
  - 📦 [https://github.com/Fzflz-Sun/sdic-hitech-mock-exam](https://github.com/Fzflz-Sun/sdic-hitech-mock-exam)
- **本地部署完整版（额外支持 C++ 17 与 Java 本地原生编译评测）**：
  - [http://127.0.0.1:8765](http://127.0.0.1:8765) / [http://localhost:8765](http://localhost:8765)

## 本地启动方式（如需使用 C++ / Java 编译评测）

```bash
git clone https://github.com/Fzflz-Sun/sdic-hitech-mock-exam.git
cd sdic-hitech-mock-exam
./start.sh
# 或自定义端口启动：
PORT=8765 python3 server.py
```

> 启动本地服务后访问 [http://127.0.0.1:8765](http://127.0.0.1:8765)，可解锁 **Python 3 / C++ 17 / Java / Node.js / SQLite** 全套原生评测；直接访问上方 **GitHub Pages 链接** 即可通过浏览器端 Pyodide & sql.js WASM 零配置运行 **Python 3 / JavaScript / SQL** 评测。

## 试卷结构（共 61 题）

1. **计算机数据结构与算法·客观专项（20 题）**：时间复杂度、栈/循环队列、二叉树/哈夫曼树/B+树、排序与稳定性、图论最短路/拓扑排序/AOE、二分查找、0-1 背包、哈希线性探测、KMP、OS（LRU/死锁）、计网（TCP TIME_WAIT）、数据库联合索引与事务隔离级别。
2. **ACM 模式编程与 SQL 实战（5 题算法 + 2 题 SQL）**：仿国考云标准输入输出（stdin/stdout）在线 IDE，支持实时判题、隐藏用例检测与多语言参考题解：
   - 产线设备日志告警 Top-K 频次统计（哈希表 + 自定义排序）
   - 算力集群运维窗口合并（贪心 + 区间合并）
   - 数字化转型预算最优项目组合（0-1 背包 DP）
   - 智慧园区巡检机器人最短路径（网格 BFS）
   - 数据中台低延迟最长稳定窗口（O(n) 双指针滑动窗口）
   - SQL-1：控股子公司 2026 年项目预算与交付率统计（JOIN + GROUP BY + HAVING + 条件聚合）
   - SQL-2：各战略性新兴板块产值增速 Top-2（CTE + `RANK()` 窗口函数）
3. **数字化转型与运营管理（12 题）**：MES/ERP/MDM、湖仓一体、BPMN 2.0、OEE、IaaS/PaaS/SaaS、数据分类分级、敏捷 Scrum、数字孪生、TCO、国资委数字化政策与企业大模型 RAG 安全落地。
4. **国投集团与国投高新企业文化与时政（10 题）**：国投 1995 成立/2014 试点、四大业务板块、国投高新定位与价值观、亚普股份/国投智能/神州高铁/赢双科技等控股企业矩阵、国投系基金、新质生产力与“耐心资本”。
5. **央企高频行测 EPI（10 题）**：言语理解、工程数量、数字推理、逻辑判断 + 1 篇 4 问战略性新兴产业资料分析。
6. **案例分析与申论写作（2 题）**：制造企业数字化落地方案设计 + 800 字“耐心资本与数智新质生产力”议论文（支持实时字数统计、评分点勾选自评与高分范文对照）。
