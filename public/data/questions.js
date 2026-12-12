// 国投高新 2027届校园招聘（运营管理岗·数字化转型方向）模拟笔试题库 V2.1
// 模块覆盖：计算机算法与Java/设计模式/架构(36) + ACM编程与SQL(8) + 数字化转型与IT项目管理(18) + 国投企业文化与时政(12) + 央企高频行测(12) + 技术简答/高可用架构/项目管理/申论(9) = 95 题

window.EXAM_MODULES = [
  {
    id: "cs",
    name: "计算机算法、Java 与设计模式",
    shortName: "算法/Java/模式",
    badge: "核心专项",
    description: "涵盖数据结构与算法、OS、计网、数据库索引，以及 Spring AOP/IoC、HashMap、线程池、JVM、Redis、高可用与 23 种设计模式/SOLID 原则",
    recommendedMinutes: 35
  },
  {
    id: "coding",
    name: "ACM 模式编程与 SQL 实战",
    shortName: "编程与SQL",
    badge: "在线评测",
    description: "6 道国考云 ACM 模式高频算法编程题（含栈/哈希/贪心/DP/BFS/滑窗）+ 2 道 SQLite 实时判题 SQL 题",
    recommendedMinutes: 35
  },
  {
    id: "digital",
    name: "数字化转型与 IT 项目管理",
    shortName: "数字化与项目",
    badge: "岗位专业",
    description: "数据治理、ERP/MES/数据中台、BPMN、高可用 SLA 四个 9、容灾等级、需求变更 CCB、赶工/快速跟进与蓝绿灰度发布",
    recommendedMinutes: 15
  },
  {
    id: "culture",
    name: "国投集团与国投高新常识",
    shortName: "国投与时政",
    badge: "企业必考",
    description: "国投集团战略定位、国投高新控股企业矩阵（亚普/国投智能/神州高铁/赢双科技等）、央企“三个作用”与信创自主可控",
    recommendedMinutes: 10
  },
  {
    id: "aptitude",
    name: "央企高频行测（EPI）",
    shortName: "综合行测",
    badge: "限时提速",
    description: "言语理解、数量关系（工程/毛利率/概率）、数字推理、逻辑判断及战略性新兴产业资料分析（1 篇 4 问）",
    recommendedMinutes: 10
  },
  {
    id: "essay",
    name: "技术简答、系统架构与项目管理大题",
    shortName: "技术简答与案例",
    badge: "真题风向",
    description: "Spring AOP/IoC、Redis 缓存与微服务原理简答 + 高可用架构与 IT 项目实施管理双问大题 + 数字化案例与申论",
    recommendedMinutes: 20
  }
];

window.OBJECTIVE_QUESTIONS = [
  // ==================== 模块一：计算机数据结构与算法 (20题) ====================
  {
    id: "cs-01",
    module: "cs",
    type: "single",
    difficulty: "中等",
    score: 2,
    tags: ["时间复杂度", "循环分析"],
    stem: "分析下面这段类 C 代码的时间复杂度为（  ）：",
    code: "int count = 0;\nfor (int i = 1; i <= n; i *= 2) {\n    for (int j = 0; j < i; j++) {\n        count++;\n    }\n}",
    options: [
      { key: "A", text: "O(log n)" },
      { key: "B", text: "O(n)" },
      { key: "C", text: "O(n log n)" },
      { key: "D", text: "O(n²)" }
    ],
    answer: ["B"],
    explanation: "外层变量 i 按 1, 2, 4, 8, ..., 2^k（2^k ≤ n）增长，内层循环每次执行 i 次，因此总执行次数为等比数列求和：1 + 2 + 4 + ... + 2^k = 2^(k+1) - 1 < 2n。高频陷阱是看到外层 log n 就误选 O(n log n)，实际时间复杂度为 O(n)。"
  },
  {
    id: "cs-02",
    module: "cs",
    type: "single",
    difficulty: "简单",
    score: 2,
    tags: ["栈", "出栈序列"],
    stem: "若已知一个顺序栈的入栈序列为 1, 2, 3, 4, 5，其出栈序列为 3, 4, 2, 1, 5，则该栈的容量至少应该为（  ）：",
    options: [
      { key: "A", text: "2" },
      { key: "B", text: "3" },
      { key: "C", text: "4" },
      { key: "D", text: "5" }
    ],
    answer: ["B"],
    explanation: "模拟操作过程：入1(1) → 入2(2) → 入3(3) → 出3(2) → 入4(3) → 出4(2) → 出2(1) → 出1(0) → 入5(1) → 出5(0)。全过程中栈内元素个数的最大值为 3，故容量至少为 3。"
  },
  {
    id: "cs-03",
    module: "cs",
    type: "single",
    difficulty: "简单",
    score: 2,
    tags: ["循环队列", "线性结构"],
    stem: "使用长度为 M 的一维数组实现循环队列，队头指针 front 指向当前队头元素，队尾指针 rear 指向当前队尾元素的下一个空位置（牺牲一个存储单元区分队空和队满），则当前队列中元素的个数为（  ）：",
    options: [
      { key: "A", text: "(rear - front + M) % M" },
      { key: "B", text: "(rear - front) % M" },
      { key: "C", text: "(front - rear + M) % M" },
      { key: "D", text: "(rear - front + 1) % M" }
    ],
    answer: ["A"],
    explanation: "在循环队列中可能出现 rear < front 的环绕情况，因此必须先加 M 再对 M 取模，即 (rear - front + M) % M。此时队空条件为 front == rear，队满条件为 (rear + 1) % M == front。"
  },
  {
    id: "cs-04",
    module: "cs",
    type: "single",
    difficulty: "中等",
    score: 2,
    tags: ["二叉树", "遍历推演"],
    stem: "已知某二叉树的前序遍历序列为 ABDECFG，中序遍历序列为 DBEAFCG，则该二叉树的后序遍历序列为（  ）：",
    options: [
      { key: "A", text: "DEBFGCA" },
      { key: "B", text: "DBEFGCA" },
      { key: "C", text: "DEBGFCA" },
      { key: "D", text: "EDBFGCA" }
    ],
    answer: ["A"],
    explanation: "前序首位 A 为根节点；在中序 DBE|A|FCG 中，左子树为 DBE、右子树为 FCG。左子树前序为 BDE，故 B 为根、D 为左孩子、E 为右孩子，后序为 DEB；右子树前序为 CFG，故 C 为根、F 为左孩子、G 为右孩子，后序为 FGC。合并得后序遍历：DEBFGCA。"
  },
  {
    id: "cs-05",
    module: "cs",
    type: "single",
    difficulty: "中等",
    score: 2,
    tags: ["完全二叉树", "性质计算"],
    stem: "一棵具有 2027 个节点的完全二叉树，其叶子节点（度为 0 的节点）的个数为（  ）：",
    options: [
      { key: "A", text: "1013" },
      { key: "B", text: "1014" },
      { key: "C", text: "1015" },
      { key: "D", text: "1012" }
    ],
    answer: ["B"],
    explanation: "任意二叉树满足 n = n0 + n1 + n2 且 n0 = n2 + 1，故 n = 2n0 + n1 - 1。完全二叉树中度为 1 的节点数 n1 只能为 0 或 1。因总结点数 2027 为奇数，所以 n1 = 0，解得 n0 = (2027 + 1) / 2 = 1014。"
  },
  {
    id: "cs-06",
    module: "cs",
    type: "single",
    difficulty: "中等",
    score: 2,
    tags: ["哈夫曼树", "WPL"],
    stem: "给定权值集合 {2, 3, 5, 7, 11}，用其构造一棵哈夫曼树（最优二叉树），则该哈夫曼树的带权路径长度（WPL）为（  ）：",
    options: [
      { key: "A", text: "55" },
      { key: "B", text: "58" },
      { key: "C", text: "60" },
      { key: "D", text: "64" }
    ],
    answer: ["C"],
    explanation: "每次选取最小两个权值合并：2+3=5（剩{5,5,7,11}）；5+5=10（剩{7,10,11}）；7+10=17（剩{11,17}）；11+17=28。哈夫曼树的 WPL 等于所有非叶子节点的权值之和：5 + 10 + 17 + 28 = 60。"
  },
  {
    id: "cs-07",
    module: "cs",
    type: "single",
    difficulty: "简单",
    score: 2,
    tags: ["B+树", "数据库索引"],
    stem: "在企业数字化数据底座建设中，MySQL InnoDB 等关系型数据库普遍采用 B+ 树而非 B 树作为索引底层结构。下列哪项不是 B+ 树相比 B 树的核心优势？（  ）",
    options: [
      { key: "A", text: "非叶子节点不存储完整数据行，单页可容纳更多索引键，树高更矮，磁盘 I/O 次数更少" },
      { key: "B", text: "叶子节点通过有序指针相连，非常利于区间范围查询和全表有序扫描" },
      { key: "C", text: "任何一次查询都必须到达叶子节点，查询性能更加稳定" },
      { key: "D", text: "在精确等值查询命中根节点附近的热点数据时，B+ 树可提前终止查询，耗时一定短于 B 树" }
    ],
    answer: ["D"],
    explanation: "B 树在非叶子节点也存放数据，精确查询命中高层节点时可提前结束；而 B+ 树的所有数据均存放在叶子节点，每次查询都必须走到叶子层，因此 D 描述正好说反了。"
  },
  {
    id: "cs-08",
    module: "cs",
    type: "single",
    difficulty: "简单",
    score: 2,
    tags: ["排序算法", "稳定性"],
    stem: "下列内部排序算法中，平均时间复杂度和最坏时间复杂度均为 O(n log n)，且属于稳定排序的是（  ）：",
    options: [
      { key: "A", text: "快速排序" },
      { key: "B", text: "堆排序" },
      { key: "C", text: "归并排序" },
      { key: "D", text: "希尔排序" }
    ],
    answer: ["C"],
    explanation: "快速排序最坏为 O(n²) 且不稳定；堆排序最坏 O(n log n) 但不稳定；希尔排序不稳定；只有归并排序同时满足最坏/平均均为 O(n log n) 且稳定（代价是需要 O(n) 辅助空间）。口诀“快些选堆不稳定”。"
  },
  {
    id: "cs-09",
    module: "cs",
    type: "single",
    difficulty: "简单",
    score: 2,
    tags: ["快速排序", "最坏复杂度"],
    stem: "对一个已经按升序排列的数组执行快速排序，若每次划分都固定选取当前子数组的第一个元素作为基准（pivot），则该算法的时间复杂度与辅助递归栈空间复杂度分别为（  ）：",
    options: [
      { key: "A", text: "O(n log n) 与 O(log n)" },
      { key: "B", text: "O(n²) 与 O(n)" },
      { key: "C", text: "O(n²) 与 O(log n)" },
      { key: "D", text: "O(n) 与 O(1)" }
    ],
    answer: ["B"],
    explanation: "数组已有序且固定选首元素作 pivot 时，每次划分极度不均衡（一边 0 个元素、一边 k-1 个元素），递归树退化为深度为 n 的斜树，比较次数为 n(n-1)/2 = O(n²)，递归调用栈深度为 O(n)。工程中常用随机选 pivot 或三数取中避免退化。"
  },
  {
    id: "cs-10",
    module: "cs",
    type: "single",
    difficulty: "中等",
    score: 2,
    tags: ["图论", "最短路径"],
    stem: "关于图论中的最短路径算法，下列说法错误的是（  ）：",
    options: [
      { key: "A", text: "Dijkstra 算法基于贪心策略，求单源最短路径，要求图中边权非负" },
      { key: "B", text: "使用最小堆（优先队列）优化的 Dijkstra 算法时间复杂度为 O((V + E) log V)" },
      { key: "C", text: "Floyd-Warshall 算法基于动态规划，可求所有顶点对之间的最短路径，时间复杂度为 O(V³)" },
      { key: "D", text: "Dijkstra 算法不仅能处理负权边，还能直接检测有向图中是否存在负权环" }
    ],
    answer: ["D"],
    explanation: "Dijkstra 一旦将某顶点加入已确定集合便不再松弛，若存在负权边可能导致贪心假设失效；处理负权边并检测负权环应使用 Bellman-Ford 或 SPFA 算法。"
  },
  {
    id: "cs-11",
    module: "cs",
    type: "single",
    difficulty: "中等",
    score: 2,
    tags: ["拓扑排序", "关键路径", "项目管理"],
    stem: "在大型数字化项目排期（AOE 网，用边表示活动、顶点表示事件）中，关于拓扑排序和关键路径的说法正确的是（  ）：",
    options: [
      { key: "A", text: "关键路径是从源点到汇点路径长度最短的路径" },
      { key: "B", text: "若某条关键活动提前完成，则整个项目的总工期必定相应缩短" },
      { key: "C", text: "一个有向图能够得到包含全部顶点的拓扑排序序列，当且仅当该图是有向无环图（DAG）" },
      { key: "D", text: "任何有向无环图（DAG）的拓扑排序序列都是唯一的" }
    ],
    answer: ["C"],
    explanation: "关键路径是源点到汇点的最长路径（A错）；若存在多条并行关键路径，只缩短其中一条上的某活动并不能缩短总工期（B错）；DAG 中若存在入度同时为 0 的多个节点，拓扑序列不唯一（D错）；存在全顶点拓扑序列等价于无环（C对）。"
  },
  {
    id: "cs-12",
    module: "cs",
    type: "single",
    difficulty: "简单",
    score: 2,
    tags: ["二分查找", "判定树"],
    stem: "对长度为 1000 的有序顺序表进行折半（二分）查找，无论查找成功还是失败，最多需要比较关键字多少次？（  ）",
    options: [
      { key: "A", text: "9" },
      { key: "B", text: "10" },
      { key: "C", text: "11" },
      { key: "D", text: "12" }
    ],
    answer: ["B"],
    explanation: "折半查找判定树的高度为 ⌊log2(n)⌋ + 1。因为 2^9 = 512 ≤ 1000 < 1024 = 2^10，所以 ⌊log2(1000)⌋ = 9，最大比较次数为 9 + 1 = 10 次。"
  },
  {
    id: "cs-13",
    module: "cs",
    type: "single",
    difficulty: "中等",
    score: 2,
    tags: ["动态规划", "0-1背包"],
    stem: "在求解经典 0-1 背包问题时，为了将空间复杂度从 O(NV) 优化至一维滚动数组 O(V)，内层遍历背包容量 j 的循环方向必须是（  ）：",
    options: [
      { key: "A", text: "从大到小（逆序），确保每个物品至多被放入背包一次" },
      { key: "B", text: "从小到大（正序），确保状态转移方程满足最优子结构" },
      { key: "C", text: "任意顺序均可，不影响最终状态转移结果" },
      { key: "D", text: "先正序再逆序双向扫描" }
    ],
    answer: ["A"],
    explanation: "状态转移方程 dp[j] = max(dp[j], dp[j - w[i]] + v[i]) 需要引用上一轮（前 i-1 个物品）的 dp[j - w[i]]。逆序遍历能保证在更新 dp[j] 时，较小下标 dp[j - w[i]] 尚未在本轮被覆盖；若正序遍历则会变成允许物品无限次选取的完全背包。"
  },
  {
    id: "cs-14",
    module: "cs",
    type: "single",
    difficulty: "中等",
    score: 2,
    tags: ["哈希表", "线性探测"],
    stem: "设哈希表表长为 7（下标 0~6），哈希函数为 H(k) = k mod 7，采用线性探测法解决冲突。依次插入关键字序列 15, 22, 8, 9 后，关键字 9 存储的数组下标为（  ）：",
    options: [
      { key: "A", text: "2" },
      { key: "B", text: "3" },
      { key: "C", text: "4" },
      { key: "D", text: "5" }
    ],
    answer: ["C"],
    explanation: "逐步追踪：15%7=1 → 存入下标1；22%7=1（冲突）→ 顺延存入下标2；8%7=1（1、2均冲突）→ 存入下标3；9%7=2（2、3均已被22和8占用）→ 顺延存入下标4。"
  },
  {
    id: "cs-15",
    module: "cs",
    type: "single",
    difficulty: "较难",
    score: 2,
    tags: ["KMP算法", "字符串匹配"],
    stem: "在 KMP 字符串匹配算法中，定义前缀函数 pi[i]（部分教材称 0-based next 数组）为子串 P[0..i] 的最长相等真前后缀长度。则模式串 P = \"ababaa\" 对应的前缀函数数组为（  ）：",
    options: [
      { key: "A", text: "[0, 0, 1, 2, 3, 1]" },
      { key: "B", text: "[0, 0, 1, 2, 3, 2]" },
      { key: "C", text: "[0, 1, 1, 2, 3, 1]" },
      { key: "D", text: "[0, 0, 1, 2, 2, 1]" }
    ],
    answer: ["A"],
    explanation: "逐位计算：P[0]='a'→0；'ab'→0；'aba'最长真前后缀'a'→1；'abab'→'ab'→2；'ababa'→'aba'→3；'ababaa'中，原前缀后一位 P[3]='b'≠'a'，回退到 pi[2]=1，P[1]='b'≠'a'，再回退到 0，P[0]='a'=='a'，故为 1。结果为 [0, 0, 1, 2, 3, 1]。"
  },
  {
    id: "cs-16",
    module: "cs",
    type: "single",
    difficulty: "中等",
    score: 2,
    tags: ["操作系统", "LRU页面置换"],
    stem: "操作系统为某进程分配了 3 个物理页框（初始全空），页面访问序列为：1, 2, 3, 4, 1, 2, 5, 1, 2, 3。若采用 LRU（最近最久未使用）页面置换算法，整个过程共发生多少次缺页中断？（  ）",
    options: [
      { key: "A", text: "7" },
      { key: "B", text: "8" },
      { key: "C", text: "9" },
      { key: "D", text: "10" }
    ],
    answer: ["B"],
    explanation: "按从最久到最近排序追踪：1(缺,[1]) → 2(缺,[1,2]) → 3(缺,[1,2,3]) → 4(缺,换1,[2,3,4]) → 1(缺,换2,[3,4,1]) → 2(缺,换3,[4,1,2]) → 5(缺,换4,[1,2,5]) → 1(命中,[2,5,1]) → 2(命中,[5,1,2]) → 3(缺,换5,[1,2,3])。共发生 8 次缺页中断。"
  },
  {
    id: "cs-17",
    module: "cs",
    type: "single",
    difficulty: "简单",
    score: 2,
    tags: ["操作系统", "死锁"],
    stem: "关于操作系统中死锁的产生与处理，下列叙述错误的是（  ）：",
    options: [
      { key: "A", text: "产生死锁的四个必要条件是互斥、请求与保持、不可剥夺、循环等待" },
      { key: "B", text: "银行家算法用于在资源分配前判断系统是否处于安全状态，属于“死锁避免”策略" },
      { key: "C", text: "系统处于不安全状态时，说明此时一定已经发生了死锁" },
      { key: "D", text: "对资源统一编号并要求进程按序申请，可破坏“循环等待”条件从而预防死锁" }
    ],
    answer: ["C"],
    explanation: "安全状态一定不会发生死锁；但不安全状态只是“可能”进入死锁，并不代表当下必然已经发生死锁（如果进程不继续申请最大需求资源，仍可能正常结束）。"
  },
  {
    id: "cs-18",
    module: "cs",
    type: "single",
    difficulty: "简单",
    score: 2,
    tags: ["计算机网络", "TCP协议"],
    stem: "在 TCP 连接释放（四次挥手）过程中，主动关闭连接的一方发送完最后一个 ACK 报文后，会进入 TIME_WAIT 状态并等待 2MSL，以下哪项是该设计的主要目的？（  ）",
    options: [
      { key: "A", text: "加快端口回收速度以支持更高的并发短连接" },
      { key: "B", text: "确保最后一个 ACK 可靠送达对端（应对丢包重传），并使本次连接的滞留旧报文从网络中消逝" },
      { key: "C", text: "防止服务端出现半连接队列（SYN Flood）攻击" },
      { key: "D", text: "等待应用层完成 HTTPS 的 TLS 密钥重新协商" }
    ],
    answer: ["B"],
    explanation: "等待 2MSL（两倍最大报文段生存时间）有两个经典作用：一是若最后发出的 ACK 丢失，被动关闭方重发 FIN 时，主动方仍在 TIME_WAIT 可重发 ACK；二是让旧连接的所有迟到报文在网络中全部失效，避免串扰复用相同四元组的新连接。"
  },
  {
    id: "cs-19",
    module: "cs",
    type: "single",
    difficulty: "中等",
    score: 2,
    tags: ["数据库", "联合索引", "最左前缀"],
    stem: "某 MySQL InnoDB 业务表建有联合索引 INDEX idx_abc (a, b, c)。依据最左前缀原则，下列哪条查询语句无法利用该索引中的列 c 进行索引精确过滤？（  ）",
    options: [
      { key: "A", text: "SELECT * FROM t WHERE a = 1 AND b = 2 AND c = 3;" },
      { key: "B", text: "SELECT * FROM t WHERE c = 3 AND b = 2 AND a = 1;" },
      { key: "C", text: "SELECT * FROM t WHERE a = 1 AND b > 2 AND c = 3;" },
      { key: "D", text: "SELECT a, b, c FROM t WHERE a = 1 AND b = 2 ORDER BY c;" }
    ],
    answer: ["C"],
    explanation: "选项 B 会被 MySQL 查询优化器自动调整条件顺序，仍能完整命中 (a, b, c)；选项 C 中列 b 使用了范围查询（b > 2），范围条件右侧的列 c 在 B+ 树中不再全局有序，因此列 c 无法走索引定位（仅可用作索引下推 ICP 过滤）。"
  },
  {
    id: "cs-20",
    module: "cs",
    type: "multiple",
    difficulty: "中等",
    score: 3,
    tags: ["数据库", "事务隔离级别"],
    stem: "【多选题】关于标准 SQL 定义的四种数据库事务隔离级别与并发异常，以下说法正确的有（  ）：",
    options: [
      { key: "A", text: "读未提交（Read Uncommitted）级别可能同时出现脏读、不可重复读和幻读" },
      { key: "B", text: "读已提交（Read Committed）级别可避免脏读，但仍可能出现不可重复读和幻读" },
      { key: "C", text: "可重复读（Repeatable Read）级别可避免脏读和不可重复读" },
      { key: "D", text: "串行化（Serializable）并发吞吐量最高，最适合高并发互联网交易场景" }
    ],
    answer: ["A", "B", "C"],
    explanation: "隔离级别从低到高依次为：Read Uncommitted → Read Committed → Repeatable Read → Serializable。隔离性越强，并发吞吐量越低，Serializable 会对读写强加锁或串行执行，并发性能最低，故 D 错误。"
  },
  {
    id: "cs-21",
    module: "cs",
    type: "single",
    difficulty: "中等",
    score: 2,
    tags: ["Spring AOP", "动态代理"],
    stem: "关于 Spring AOP 的底层实现与使用注意事项，下列说法错误的是（  ）：",
    options: [
      { key: "A", text: "Spring AOP 默认基于运行时动态代理实现，常用 JDK 动态代理和 CGLIB 动态代理两种方式" },
      { key: "B", text: "JDK 动态代理要求目标类实现至少一个接口，CGLIB 则通过生成目标类的子类实现方法拦截" },
      { key: "C", text: "在同一个 Service 类中，方法 A 直接通过 this.methodB() 调用同类里加了 @Transactional 的方法 B 时，事务切面一定能正常生效" },
      { key: "D", text: "被 final 或 private 修饰的方法无法被 CGLIB 子类重写，因此无法通过 CGLIB 代理生效" }
    ],
    answer: ["C"],
    explanation: "Spring AOP 基于代理对象拦截外部调用；在同类内部使用 this.methodB() 自调用时，绕过了 Spring 生成的代理对象，直接执行目标原对象的方法，因此 @Transactional 等切面会失效（经典笔面试高频坑）。"
  },
  {
    id: "cs-22",
    module: "cs",
    type: "single",
    difficulty: "简单",
    score: 2,
    tags: ["Spring IoC", "Bean作用域"],
    stem: "在 Spring 框架中，Bean 的默认作用域（Scope）以及由此引发的并发注意事项是（  ）：",
    options: [
      { key: "A", text: "默认是 prototype（多例），每次注入都会创建新对象，天然绝对线程安全" },
      { key: "B", text: "默认是 singleton（单例），整个容器共享同一实例，因此在 Controller/Service 中应避免定义可变的实例成员变量，防止多线程并发篡改" },
      { key: "C", text: "默认是 request，每个 HTTP 请求结束后立即销毁" },
      { key: "D", text: "默认是 session，每个登录用户独享一个 Service 实例" }
    ],
    answer: ["B"],
    explanation: "Spring 容器中 Bean 默认是 singleton（单例模式），多线程请求并发访问同一个 Bean 实例。若在 Bean 中定义非线程安全的可变成员变量（如普通 int 计数器或 ArrayList），会出现并发覆盖问题，应设计为无状态 Bean 或使用 ThreadLocal / 并发容器。"
  },
  {
    id: "cs-23",
    module: "cs",
    type: "single",
    difficulty: "中等",
    score: 2,
    tags: ["Java集合", "HashMap底层"],
    stem: "在 JDK 8 及以上的 Java 标准库中，关于 HashMap 底层数据结构与扩容机制的说法正确的是（  ）：",
    options: [
      { key: "A", text: "底层仅由数组 + 单向链表构成，不会转换为红黑树" },
      { key: "B", text: "只要某条链表长度达到 8，无论当前数组容量多小，都会立即转换为红黑树" },
      { key: "C", text: "底层采用数组 + 链表 + 红黑树；当链表长度达到 8 且数组容量 ≥ 64 时才树化，数组容量始终保持为 2 的幂次以便用位运算替代取模" },
      { key: "D", text: "HashMap 是线程安全的，可在高并发多线程写场景下直接替代 ConcurrentHashMap" }
    ],
    answer: ["C"],
    explanation: "JDK 8 HashMap 树化需要同时满足两个条件：桶内链表长度 ≥ 8 且哈希表总容量 ≥ 64（若容量 < 64 则优先触发 2 倍扩容）；数组容量为 2^n 使 (n - 1) & hash 等价于取模且更快；多线程并发写需用 ConcurrentHashMap。"
  },
  {
    id: "cs-24",
    module: "cs",
    type: "single",
    difficulty: "中等",
    score: 2,
    tags: ["Java并发", "线程池"],
    stem: "Java 线程池 ThreadPoolExecutor 配置为：核心线程数 corePoolSize = 4，最大线程数 maximumPoolSize = 8，有界阻塞队列 workQueue 容量 = 10。当瞬间并发提交 12 个耗时较长的任务时，此时线程池实际创建运行的线程数和队列中等待的任务数分别为（  ）：",
    options: [
      { key: "A", text: "运行 8 个线程，队列等待 4 个任务" },
      { key: "B", text: "运行 4 个线程，队列等待 8 个任务" },
      { key: "C", text: "运行 8 个线程，直接触发拒绝策略丢弃 4 个任务" },
      { key: "D", text: "运行 12 个线程，队列等待 0 个任务" }
    ],
    answer: ["B"],
    explanation: "线程池经典执行顺序：① 优先启动核心线程（前 4 个任务由 4 个核心线程执行）；② 核心线程满后，新任务优先进入阻塞队列（后续 8 个任务进入容量为 10 的队列，未满）；③ 只有当阻塞队列也塞满之后，才会扩容创建非核心线程直至 maximumPoolSize。因此运行 4 线程、队列等 8 任务。"
  },
  {
    id: "cs-25",
    module: "cs",
    type: "single",
    difficulty: "中等",
    score: 2,
    tags: ["JVM", "内存模型"],
    stem: "在 Java 虚拟机（JVM）运行时数据区中，属于“线程私有”（随线程创建而分配、随线程结束而销毁，无需垃圾回收器 GC 回收）的内存区域是（  ）：",
    options: [
      { key: "A", text: "Java 堆（Heap）" },
      { key: "B", text: "元空间（Metaspace / 方法区）" },
      { key: "C", text: "Java 虚拟机栈（VM Stack）与程序计数器（PC Register）" },
      { key: "D", text: "字符串常量池（String Pool）" }
    ],
    answer: ["C"],
    explanation: "JVM 内存分区中，线程私有区域为：程序计数器、Java 虚拟机栈、本地方法栈；线程共享区域为：Java 堆（含字符串常量池）与方法区/元空间（类元信息）。"
  },
  {
    id: "cs-26",
    module: "cs",
    type: "single",
    difficulty: "简单",
    score: 2,
    tags: ["Redis", "高并发缓存"],
    stem: "某高并发查询接口遭遇恶意攻击，攻击者持续发送大量“数据库中根本不存在的随机商品 ID”请求，导致 Redis 每次都未命中，全部请求直接打穿到后端 MySQL 造成数据库宕机。这种现象以及最有效的治理手段分别是（  ）：",
    options: [
      { key: "A", text: "缓存穿透；使用布隆过滤器（Bloom Filter）拦截非法键 + 缓存空值（短 TTL）" },
      { key: "B", text: "缓存雪崩；为所有热点 Key 设置完全相同的过期时间" },
      { key: "C", text: "缓存击穿；关闭 Redis 持久化（RDB/AOF）" },
      { key: "D", text: "缓存倾斜；直接删掉数据库所有索引" }
    ],
    answer: ["A"],
    explanation: "三类缓存异常经典辨析：穿透 = 查询不存在的数据（布隆过滤器 + 缓存空值）；击穿 = 单个超高热点 Key 突然过期瞬间海量请求打 DB（互斥锁重建或逻辑过期）；雪崩 = 大量 Key 同时过期或 Redis 宕机（随机过期时间 + 集群高可用 + 限流熔断）。"
  },
  {
    id: "cs-27",
    module: "cs",
    type: "single",
    difficulty: "简单",
    score: 2,
    tags: ["高可用", "容灾备份", "RPO/RTO"],
    stem: "在企业核心系统高可用与灾难恢复（DR）方案设计中，指标 RPO（恢复点目标）与 RTO（恢复时间目标）分别衡量的核心含义是（  ）：",
    options: [
      { key: "A", text: "RPO 衡量最大可容忍的业务中断时长；RTO 衡量最大可容忍的数据丢失量" },
      { key: "B", text: "RPO 衡量最大可容忍的数据丢失时间窗口（数据损失量）；RTO 衡量灾难发生后业务恢复正常运行的最大可容忍时长" },
      { key: "C", text: "两者都只衡量服务器的 CPU 峰值利用率" },
      { key: "D", text: "RPO 和 RTO 数值越大，代表系统的容灾能力越强" }
    ],
    answer: ["B"],
    explanation: "RPO（Recovery Point Objective，恢复点目标）决定“最多能丢多少分钟的数据”（依赖同步复制/实时 Binlog 备份，RPO=0 表示零丢失）；RTO（Recovery Time Objective，恢复时间目标）决定“业务最多能停多久”（依赖自动故障切换/双活架构）。两者数值越小，容灾级别越高。"
  },
  {
    id: "cs-28",
    module: "cs",
    type: "single",
    difficulty: "中等",
    score: 2,
    tags: ["高可用架构", "负载均衡", "单点故障"],
    stem: "某业务系统前端部署了一台 Nginx 作为反向代理负载均衡器，后端挂载 4 台应用服务器。为彻底消除这台 Nginx 自身成为“单点故障（SPOF）”的风险，工程中最经典的高可用部署架构是（  ）：",
    options: [
      { key: "A", text: "把单台 Nginx 的 worker_processes 调大到 64 即可彻底消除单点故障" },
      { key: "B", text: "部署双台 Nginx 配合 Keepalived（基于 VRRP 协议）实现主备热备与虚拟 IP（VIP）自动漂移，或接入云高可用负载均衡 SLB/双活网关" },
      { key: "C", text: "去掉负载均衡器，让所有用户直接记住 4 台后端服务器的内网 IP 轮流访问" },
      { key: "D", text: "每天凌晨定时重启一次单台 Nginx" }
    ],
    answer: ["B"],
    explanation: "单机硬件宕机或断网无法通过调软件参数避免（A 错）。消除接入层负载均衡单点的经典方案是双机 Nginx/LVS + Keepalived（通过 VRRP 心跳检测，主节点故障时毫秒/秒级将 VIP 漂移至备节点）或采用硬件 F5/云多可用区 SLB。"
  },
  {
    id: "cs-29",
    module: "cs",
    type: "single",
    difficulty: "简单",
    score: 2,
    tags: ["网络安全", "HTTPS", "Web安全"],
    stem: "关于 HTTPS 加密传输与常见 Web 安全防护措施，下列说法错误的是（  ）：",
    options: [
      { key: "A", text: "HTTPS 握手阶段采用非对称加密安全协商会话密钥，后续业务数据传输采用效率更高的对称加密" },
      { key: "B", text: "CA 数字证书用于验证服务端身份合法性，防止中间人攻击（MITM）" },
      { key: "C", text: "防范 SQL 注入最根本的编码手段是使用预编译语句（PreparedStatement / 参数化查询），而非字符串直接拼接 SQL" },
      { key: "D", text: "只要网站启用了 HTTPS（TLS 加密），就能够自动免疫 SQL 注入与跨站脚本（XSS）攻击" }
    ],
    answer: ["D"],
    explanation: "HTTPS 只保证传输链路上的机密性、完整性与身份认证，无法识别应用层恶意载荷；SQL 注入需靠参数化查询，XSS 需靠输出转义与 CSP，CSRF 需靠 Token/SameSite Cookie 防护。"
  },
  {
    id: "cs-30",
    module: "cs",
    type: "multiple",
    difficulty: "中等",
    score: 3,
    tags: ["MySQL", "慢查询优化", "索引失效"],
    stem: "【多选题】在 MySQL InnoDB 慢查询调优中，下列哪些 SQL 写法容易导致普通 B+ 树索引失效（触发全表扫描）？（  ）",
    options: [
      { key: "A", text: "在 WHERE 条件中对索引列做函数计算或算术运算，如 WHERE YEAR(create_time) = 2026" },
      { key: "B", text: "字符串模糊查询使用了左通配符前导匹配，如 WHERE name LIKE '%高新%'" },
      { key: "C", text: "字符串类型的索引列与数字直接比较触发隐式类型转换，如 WHERE phone = 13800138000" },
      { key: "D", text: "查询所需字段全部包含在联合索引中（覆盖索引 Covering Index），避免了回表操作" }
    ],
    answer: ["A", "B", "C"],
    explanation: "A、B、C 是 MySQL 索引失效最经典的三大场景（应改为范围查询 create_time >= '2026-01-01'、后缀匹配 '高新%'、加引号 '13800138000'）；D 项“覆盖索引”是极佳的索引性能优化手段，能显著减少回表 I/O。"
  },
  {
    id: "cs-31",
    module: "cs",
    type: "single",
    difficulty: "中等",
    score: 2,
    tags: ["设计模式", "单例模式", "volatile"],
    stem: "在 Java 多线程环境下使用“双重检查锁（DCL，Double-Checked Locking）”实现懒汉式单例模式时，静态实例变量 private static volatile Singleton instance; 必须加上 volatile 关键字的核心原因是（  ）：",
    code: "public class Singleton {\n    private static volatile Singleton instance;\n    private Singleton() {}\n    public static Singleton getInstance() {\n        if (instance == null) {\n            synchronized (Singleton.class) {\n                if (instance == null) {\n                    instance = new Singleton();\n                }\n            }\n        }\n        return instance;\n    }\n}",
    options: [
      { key: "A", text: "volatile 可以替代 synchronized 实现互斥锁，让多个线程串行执行 getInstance()" },
      { key: "B", text: "禁止 instance = new Singleton() 发生指令重排序，防止其他线程读到“已分配内存引用但尚未完成构造初始化”的半成品对象" },
      { key: "C", text: "防止垃圾回收器（GC）在程序运行期间错误回收该单例对象" },
      { key: "D", text: "让 Singleton 对象在调用反射或反序列化时自动保持绝对单例" }
    ],
    answer: ["B"],
    explanation: "instance = new Singleton() 在 JVM 底层分为 3 步：① 分配内存空间；② 调用构造函数初始化对象；③ 将 instance 引用指向该内存地址。若无 volatile，编译器/CPU 可能将 ② 和 ③ 重排序，导致线程 B 在外层判空时拿到非 null 但字段尚未初始化的半成品对象！"
  },
  {
    id: "cs-32",
    module: "cs",
    type: "single",
    difficulty: "简单",
    score: 2,
    tags: ["设计模式", "GoF分类"],
    stem: "按照 GoF（四人帮）23 种经典设计模式的三大分类（创建型、结构型、行为型），下列哪一组设计模式全部属于“行为型模式”？（  ）",
    options: [
      { key: "A", text: "单例模式、工厂方法模式、建造者模式" },
      { key: "B", text: "代理模式、装饰器模式、适配器模式" },
      { key: "C", text: "策略模式、观察者模式、模板方法模式、责任链模式" },
      { key: "D", text: "抽象工厂模式、外观模式、状态模式" }
    ],
    answer: ["C"],
    explanation: "GoF 三大类速记：创建型（对象怎么造：单例/工厂/抽象工厂/建造者/原型，A全为创建型）；结构型（类与对象怎么组合：代理/装饰器/适配器/外观/桥接/组合/享元，B全为结构型）；行为型（对象间如何协作与职责分配：策略/模板方法/观察者/责任链/命令/状态/迭代器，C全为行为型）。"
  },
  {
    id: "cs-33",
    module: "cs",
    type: "single",
    difficulty: "中等",
    score: 2,
    tags: ["设计模式", "代理/装饰器/适配器"],
    stem: "关于结构型设计模式中的代理模式（Proxy）、装饰器模式（Decorator）和适配器模式（Adapter），下列区别描述最准确的是（  ）：",
    options: [
      { key: "A", text: "适配器模式用于在不改变原接口的情况下动态叠加功能；装饰器模式专门用于转换两个不兼容的接口" },
      { key: "B", text: "Java I/O 流中的 new BufferedInputStream(new FileInputStream(file)) 属于装饰器模式，用于在不改变接口前提下层层动态增强功能；而适配器模式用于把不兼容的旧接口转换为目标新接口" },
      { key: "C", text: "代理模式必须由调用方手动层层嵌套多个被代理对象，与装饰器模式完全没有区别" },
      { key: "D", text: "三种模式都属于创建型设计模式" }
    ],
    answer: ["B"],
    explanation: "三者意图精准区分：① 适配器（Adapter）：改变接口形态，让原本不兼容的接口能协同工作（如转换插头、Spring MVC HandlerAdapter）；② 装饰器（Decorator）：保持接口不变，侧重由调用方按需层层叠加扩展职责（如 Java IO 流）；③ 代理（Proxy）：保持接口不变，侧重控制对目标对象的访问或统一附加横切逻辑（如 Spring AOP、远程 RPC 代理）。"
  },
  {
    id: "cs-34",
    module: "cs",
    type: "single",
    difficulty: "简单",
    score: 2,
    tags: ["设计模式", "策略模式", "开闭原则"],
    stem: "某集团统一支付与审批中台原先用长达 20 层的 if-else 判断不同子公司/不同渠道的结算算法，每次新增渠道都要修改核心主方法极易引入回归 Bug。将其重构为“定义统一算法接口 + 各渠道独立实现类 + 工厂/Map 按编码路由”的方案，主要运用了哪种设计模式并体现了哪项原则？（  ）",
    options: [
      { key: "A", text: "策略模式（Strategy）+ 工厂/注册表；体现了开闭原则（OCP，对扩展开放、对修改关闭）" },
      { key: "B", text: "原型模式（Prototype）；体现了通过深拷贝消除对象创建开销" },
      { key: "C", text: "享元模式（Flyweight）；体现了共享不可变细粒度对象以节省内存" },
      { key: "D", text: "备忘录模式（Memento）；体现了对象历史状态快照回滚" }
    ],
    answer: ["A"],
    explanation: "策略模式把每一种可变算法封装成独立策略类并实现共同接口，配合 Spring 自动注入 Map<String, PayStrategy> 路由分发，可彻底消除冗长的 if-else；未来新增渠道只需新增一个策略类，无需修改既有核心调度代码，完美践行开闭原则（OCP）。"
  },
  {
    id: "cs-35",
    module: "cs",
    type: "single",
    difficulty: "简单",
    score: 2,
    tags: ["设计模式", "SOLID原则"],
    stem: "在面向对象软件设计的 SOLID 原则中，关于“依赖倒置原则（DIP，Dependency Inversion Principle）”的核心含义描述正确的是（  ）：",
    options: [
      { key: "A", text: "一个类应该只有一个引起它变化的原因" },
      { key: "B", text: "高层业务模块不应该直接依赖底层具体实现类，两者都应该依赖抽象（接口或抽象类），面向接口编程" },
      { key: "C", text: "子类必须能透明替换父类出现在程序任何地方而不破坏原有行为" },
      { key: "D", text: "客户端被迫依赖一个大而全的臃肿接口，应该把所有方法塞进一个总接口" }
    ],
    answer: ["B"],
    explanation: "SOLID 五大原则一一对应：S-单一职责（A描述的是SRP）；O-开闭原则；L-里氏替换（C描述的是LSP）；I-接口隔离（拆分臃肿大接口，D说反了）；D-依赖倒置（高层与底层均依赖抽象接口，这正是 Spring DI 依赖注入的核心思想）。"
  },
  {
    id: "cs-36",
    module: "cs",
    type: "multiple",
    difficulty: "中等",
    score: 3,
    tags: ["设计模式", "Spring源码"],
    stem: "【多选题】Spring / Spring MVC 框架源码广泛应用了经典设计模式。下列组件与设计模式的对应关系正确的有（  ）：",
    options: [
      { key: "A", text: "BeanFactory / ApplicationContext 创建与管理 Bean —— 工厂模式 & 单例模式" },
      { key: "B", text: "Spring AOP 拦截器增强与执行链 —— 代理模式 & 责任链模式" },
      { key: "C", text: "JdbcTemplate / RedisTemplate 固化连接获取与资源释放骨架、暴露回调 —— 模板方法模式" },
      { key: "D", text: "ApplicationEvent 与 ApplicationListener 事件发布订阅机制 —— 观察者模式" }
    ],
    answer: ["A", "B", "C", "D"],
    explanation: "以上四项全是 Spring 源码最经典的设计模式落地案例！此外 Spring MVC 的 DispatcherServlet 根据不同 Controller 类型调用对应 HandlerAdapter 运用了适配器模式（Adapter），也是高频考点。"
  },

  // ==================== 模块三：数字化转型与 IT 项目管理专业题 (18题) ====================
  {
    id: "dig-01",
    module: "digital",
    type: "single",
    difficulty: "简单",
    score: 2,
    tags: ["企业系统", "智能制造"],
    stem: "在国投高新控股先进制造企业（如汽车零部件工厂）的数字化架构中，负责“车间层生产排程、工序追踪、设备实时状态采集与质量防错执行”的核心信息系统是（  ）：",
    options: [
      { key: "A", text: "ERP（企业资源计划）" },
      { key: "B", text: "MES（制造执行系统）" },
      { key: "C", text: "CRM（客户关系管理）" },
      { key: "D", text: "OA（协同办公系统）" }
    ],
    answer: ["B"],
    explanation: "在 ISA-95 智能制造分层架构中，ERP 负责企业计划层（财务、采购、销售、主生产计划），MES 位于计划层与底层设备控制层（PLC/SCADA）之间，专责车间生产执行、在制品追踪、质量管控与设备 OEE 采集。"
  },
  {
    id: "dig-02",
    module: "digital",
    type: "single",
    difficulty: "简单",
    score: 2,
    tags: ["数据治理", "主数据"],
    stem: "大型产业投资集团下属多家控股子公司长期独立建账，导致同一供应商在不同系统中有多个编码、名称不统一，无法实现集团级集采分析。解决该痛点最直接的数据治理核心模块是（  ）：",
    options: [
      { key: "A", text: "主数据管理（MDM）" },
      { key: "B", text: "内容分发网络（CDN）" },
      { key: "C", text: "入侵检测系统（IDS）" },
      { key: "D", text: "搜索引擎优化（SEO）" }
    ],
    answer: ["A"],
    explanation: "主数据管理（Master Data Management, MDM）专门用于为客户、供应商、物料、组织架构、项目等跨系统共享的核心实体建立“唯一黄金数据源（Single Source of Truth）”，消除一物多码与数据孤岛。"
  },
  {
    id: "dig-03",
    module: "digital",
    type: "single",
    difficulty: "中等",
    score: 2,
    tags: ["数据架构", "湖仓一体"],
    stem: "关于数据仓库（Data Warehouse）、数据湖（Data Lake）与湖仓一体（Lakehouse）的对比，下列说法最准确的是（  ）：",
    options: [
      { key: "A", text: "数据仓库采用“读时模式（Schema-on-Read）”，主要存储海量原始音视频和非结构化日志" },
      { key: "B", text: "数据湖天然具备极强的 ACID 事务一致性和低延迟 BI 报表查询能力，无需额外治理" },
      { key: "C", text: "湖仓一体融合了数据湖低成本存算多模态数据的灵活性与数据仓库的元数据管理、ACID 事务和高性能分析能力" },
      { key: "D", text: "数据中台就是把所有业务系统的 MySQL 数据库简单物理合并到一个大库中" }
    ],
    answer: ["C"],
    explanation: "数据仓库是“写时模式（Schema-on-Write）”，强结构化分析；传统数据湖是“读时模式”，易沦为缺乏治理的“数据沼泽”；湖仓一体（如 Iceberg/Delta Lake/Hudi 架构）在对象存储之上引入事务日志与元数据层，兼顾 AI 多模态训练与 BI 经营分析。"
  },
  {
    id: "dig-04",
    module: "digital",
    type: "single",
    difficulty: "中等",
    score: 2,
    tags: ["流程管理", "运营优化"],
    stem: "在企业数字化转型推进业务流程标准化时，国际通用的业务流程建模符号标准（能够被业务人员与 IT 开发引擎共同理解执行）简称是（  ）：",
    options: [
      { key: "A", text: "BPMN 2.0" },
      { key: "B", text: "SMTP" },
      { key: "C", text: "HDMI" },
      { key: "D", text: "SNMP" }
    ],
    answer: ["A"],
    explanation: "BPMN 2.0（Business Process Model and Notation）是国际标准化的业务流程建模标记法，通过泳道、网关、事件和任务节点清晰刻画跨部门审批与业务流转，也是主流工作流引擎（如 Activiti、Flowable、Camunda）的标准执行规范。"
  },
  {
    id: "dig-05",
    module: "digital",
    type: "single",
    difficulty: "中等",
    score: 2,
    tags: ["精益运营", "设备效率"],
    stem: "在控股制造企业的运营管理数字化看板中，衡量关键生产设备综合效率的核心指标 OEE（Overall Equipment Effectiveness）的计算公式为（  ）：",
    options: [
      { key: "A", text: "OEE = 时间开动率 × 性能开动率 × 合格品率" },
      { key: "B", text: "OEE = 净利润 / 总资产 × 100%" },
      { key: "C", text: "OEE = 实际产量 / 员工总数" },
      { key: "D", text: "OEE = (收入 - 变动成本) / 收入" }
    ],
    answer: ["A"],
    explanation: "OEE（设备综合效率）= 可用率（时间开动率）× 表现性（性能开动率）× 质量指数（合格品率），用于精准定位设备停机损失、速度损失和不良品损失，是制造数字化转型最经典的运营 KPI。"
  },
  {
    id: "dig-06",
    module: "digital",
    type: "single",
    difficulty: "简单",
    score: 2,
    tags: ["云计算", "服务模式"],
    stem: "某央企采购了云厂商提供的“托管关系型数据库服务（RDS）和大数据开发平台”，企业只需聚焦数据建模和业务应用开发，无需关心底层虚拟机操作系统补丁与服务器硬件运维。这种云计算服务模式属于（  ）：",
    options: [
      { key: "A", text: "IaaS（基础设施即服务）" },
      { key: "B", text: "PaaS（平台即服务）" },
      { key: "C", text: "SaaS（软件即服务）" },
      { key: "D", text: "DaaS（桌面即服务）" }
    ],
    answer: ["B"],
    explanation: "IaaS 提供计算/存储/网络虚拟化资源（如 ECS）；PaaS 提供运行环境、数据库引擎、中间件及开发平台（如 RDS、容器平台）；SaaS 直接提供开箱即用的终端应用软件（如钉钉、在线 CRM）。"
  },
  {
    id: "dig-07",
    module: "digital",
    type: "single",
    difficulty: "中等",
    score: 2,
    tags: ["数据安全", "央企合规"],
    stem: "根据《中华人民共和国数据安全法》及央企数据合规管理要求，国家建立数据分类分级保护制度。其中，对关系国家安全、国民经济命脉、重要民生、重大公共利益等数据实行更加严格管理制度的是（  ）：",
    options: [
      { key: "A", text: "一般数据" },
      { key: "B", text: "公开共享数据" },
      { key: "C", text: "国家核心数据" },
      { key: "D", text: "个人匿名化数据" }
    ],
    answer: ["C"],
    explanation: "《数据安全法》第二十一条明确规定：国家建立数据分类分级保护制度；关系国家安全、国民经济命脉、重要民生、重大公共利益等数据属于“国家核心数据”，实行更加严格的管理制度。"
  },
  {
    id: "dig-08",
    module: "digital",
    type: "single",
    difficulty: "中等",
    score: 2,
    tags: ["项目管理", "敏捷与瀑布"],
    stem: "针对国投高新内部探索性较强的“AI 投研分析智能体（Agent）”试点开发项目，业务需求尚未完全固化、需根据投资经理反馈快速试错迭代。最适合采用的项目管理方法是（  ）：",
    options: [
      { key: "A", text: "严格瀑布模型（Waterfall）" },
      { key: "B", text: "敏捷迭代开发（如 Scrum）" },
      { key: "C", text: "固定总价交钥匙一次性验收模式" },
      { key: "D", text: "无需求评审的自由探索模式" }
    ],
    answer: ["B"],
    explanation: "瀑布模型适合需求高度明确、变更代价极大的工程（如合规财报系统或土建）；AI 应用与数字化创新试点需求演进快，采用 Scrum 敏捷短周期迭代（MVP → 反馈 → 调优）能显著降低试错成本、加速价值验证。"
  },
  {
    id: "dig-09",
    module: "digital",
    type: "single",
    difficulty: "中等",
    score: 2,
    tags: ["数字孪生", "工业互联网"],
    stem: "在先进制造与轨交智能运维场景中，通过传感器实时采集物理设备运行数据，在虚拟空间构建与物理实体动态映射、可进行故障模拟和预测性维护的数字模型，这项技术被称为（  ）：",
    options: [
      { key: "A", text: "RPA（机器人流程自动化）" },
      { key: "B", text: "数字孪生（Digital Twin）" },
      { key: "C", text: "联邦学习（Federated Learning）" },
      { key: "D", text: "区块链共识机制" }
    ],
    answer: ["B"],
    explanation: "数字孪生（Digital Twin）强调物理实体与虚拟模型的双向实时映射与仿真推演，可将传统设备运维从“事后维修/定期检修”升级为“状态监测与预测性维护（PdM）”。"
  },
  {
    id: "dig-10",
    module: "digital",
    type: "single",
    difficulty: "中等",
    score: 2,
    tags: ["投资运营", "项目评估"],
    stem: "在评估某子公司数字化转型软件采购及系统建设项目的全生命周期成本时，不仅要考虑首年软件许可与开发费用，还须计入硬件扩容、云资源订阅、人员培训、运维升级及潜在停机损失，该指标称为（  ）：",
    options: [
      { key: "A", text: "TCO（总体拥有成本）" },
      { key: "B", text: "GMV（商品交易总额）" },
      { key: "C", text: "LTV（客户生命周期价值）" },
      { key: "D", text: "EBITDA（息税折旧摊销前利润）" }
    ],
    answer: ["A"],
    explanation: "TCO（Total Cost of Ownership，总体拥有成本）全面衡量 IT/数字化资产从采购、部署、培训、运维到退役的全生命周期直接与间接成本，是央企数字化立项可行性研究与 ROI 测算的必备指标。"
  },
  {
    id: "dig-11",
    module: "digital",
    type: "multiple",
    difficulty: "中等",
    score: 3,
    tags: ["国资委政策", "数字化转型"],
    stem: "【多选题】国务院国资委高度重视中央企业数字化转型与“人工智能+”行动。在央企推进数字化转型的系统工程中，通常强调以下哪些关键抓手？（  ）",
    options: [
      { key: "A", text: "夯实数字基础设施与数据治理底座，打通数据孤岛、释放数据要素价值" },
      { key: "B", text: "推动业财融合、产供销协同与精益管理，实现技术与核心业务深度融合" },
      { key: "C", text: "统筹发展与安全，强化网络安全、数据分类分级保护与信创自主可控" },
      { key: "D", text: "为追求短期形式指标，各二级/三级子公司分别重复采购互不兼容的烟囱式系统" }
    ],
    answer: ["A", "B", "C"],
    explanation: "央企数字化转型坚持“统建共用、集约高效、业务驱动、安全可控”原则，坚决反对重复建设和新增数据烟囱（D 错误）。"
  },
  {
    id: "dig-12",
    module: "digital",
    type: "multiple",
    difficulty: "中等",
    score: 3,
    tags: ["大模型落地", "企业AI"],
    stem: "【多选题】国有企业在业务运营场景中落地大语言模型（LLM）应用（如合规问答、投研助手、财务审核）时，为缓解模型“幻觉”并保障敏感商业数据不外泄，常用的工程化技术路径包括（  ）：",
    options: [
      { key: "A", text: "RAG（检索增强生成），外挂企业私有知识库并要求回答溯源至原文依据" },
      { key: "B", text: "私有化部署或专属算力集群部署，结合权限隔离与敏感词脱敏审计" },
      { key: "C", text: "将未经脱敏的企业涉密财务报表直接上传至境外免费公共聊天网页训练" },
      { key: "D", text: "引入工作流编排与人机协同（Human-in-the-loop）复核机制处理高风险审批" }
    ],
    answer: ["A", "B", "D"],
    explanation: "央国企 AI 落地必须严守数据安全红线（C 严重违规）。工程上普遍通过“私有化/信创算力 + RAG 知识检索溯源 + 权限与脱敏治理 + 关键环节人工复核”构建安全可信的智能体应用。"
  },
  {
    id: "dig-13",
    module: "digital",
    type: "single",
    difficulty: "简单",
    score: 2,
    tags: ["IT项目管理", "需求变更", "CCB"],
    stem: "某重点数字化项目在开发冲刺阶段、距离上线仅剩 2 周时，业务部门口头要求临时新增 3 个复杂的跨系统统计报表功能。作为项目经理，最规范的应对流程是（  ）：",
    options: [
      { key: "A", text: "为体现服务意识，立刻安排开发通宵加班无条件把 3 个新需求全部塞进本次上线" },
      { key: "B", text: "以“需求已冻结”为由直接强硬拒绝业务方的一切沟通" },
      { key: "C", text: "启动规范的变更控制流程：记录书面变更申请，全面评估其对进度、成本、质量与上线风险的影响，提交变更控制委员会（CCB）评审审批，优先建议纳入二期迭代，保障核心范围按期稳妥上线" },
      { key: "D", text: "先砍掉全部系统测试与安全验收环节，把省下来的时间用来赶制这 3 个报表" }
    ],
    answer: ["C"],
    explanation: "项目管理（PMP/软考）范围管理黄金原则：严防“镀金”与“范围蔓延”，任何基线变更必须走“书面提交 → 影响评估 → CCB 审批 → 更新基线并通知干系人”流程；上线时间紧时应按优先级保核心 MVP，新增需求排入二期。"
  },
  {
    id: "dig-14",
    module: "digital",
    type: "single",
    difficulty: "中等",
    score: 2,
    tags: ["IT项目管理", "进度压缩"],
    stem: "当信息化建设项目面临“上级要求上线时间极紧、关键路径进度滞后”时，项目管理中常用的两种进度压缩技术是“赶工（Crashing）”与“快速跟进（Fast Tracking）”。关于两者的对比，下列说法正确的是（  ）：",
    options: [
      { key: "A", text: "赶工是通过增加资源投入（如增派资深研发、合理加班）缩短关键路径工期，通常会增加项目成本" },
      { key: "B", text: "快速跟进是将原本按顺序串行执行的阶段（如设计与部分编码/测试）改为并行推进，不会带来任何返工风险" },
      { key: "C", text: "赶工与快速跟进只需要作用在非关键路径的活动上，就能有效缩短项目总工期" },
      { key: "D", text: "进度压缩的最好方式是直接省略性能测试、数据备份演练与用户验收环节" }
    ],
    answer: ["A"],
    explanation: "赶工（增资/加人）通常增加成本；快速跟进（串行改并行）通常不直接大幅增本，但显著增加沟通复杂度与返工风险（B 错）；进度压缩必须作用在“关键路径”活动上才有效（C 错）；绝不能牺牲质量与安全底线（D 错）。"
  },
  {
    id: "dig-15",
    module: "digital",
    type: "single",
    difficulty: "中等",
    score: 2,
    tags: ["系统上线", "蓝绿与灰度发布"],
    stem: "核心业务系统上线保障中，为了在上线出现严重缺陷时实现“秒级一键回退”并将故障影响面控制在最小范围，下列发布策略描述最准确的是（  ）：",
    options: [
      { key: "A", text: "蓝绿部署（Blue-Green）：同时维护两套完全一致的生产环境，新版本在绿环境验证通过后由负载均衡一次性切流；若异常可秒级切回蓝环境，代价是需要双倍计算资源" },
      { key: "B", text: "灰度/金丝雀发布（Canary）：直接让 100% 全部用户瞬间切换至新版本，发现问题再全体停机重装" },
      { key: "C", text: "停机覆盖部署：不留任何历史安装包与数据库备份，直接覆盖生产目录，回滚速度最快" },
      { key: "D", text: "蓝绿部署和灰度发布只适用于静态纯 HTML 官网，不能用于后端业务系统" }
    ],
    answer: ["A"],
    explanation: "蓝绿部署通过双环境切流实现秒级回滚（资源开销大）；灰度/金丝雀发布先将 1%–5% 流量或试点部门切到新版本观察指标，稳定后再逐步放量至 100%，大幅降低全量翻车风险。"
  },
  {
    id: "dig-16",
    module: "digital",
    type: "single",
    difficulty: "中等",
    score: 2,
    tags: ["高可用SLA", "可用性计算"],
    stem: "某集团核心系统要求达到高可用性等级 SLA“四个 9”（即全年可用性 ≥ 99.99%）。按一年 365 天估算，该系统全年累计允许的计划外停机时间最多约为（  ）：",
    options: [
      { key: "A", text: "约 8.76 小时" },
      { key: "B", text: "约 52.56 分钟" },
      { key: "C", text: "约 5.26 分钟" },
      { key: "D", text: "约 3.65 天" }
    ],
    answer: ["B"],
    explanation: "一年总分钟数 = 365 × 24 × 60 = 525,600 分钟。99.99% 可用性意味着不可用率 ≤ 0.01% = 0.0001，全年最大停机时间 = 525,600 × 0.0001 = 52.56 分钟！（速记：三个 9 ≈ 8.76 小时，四个 9 ≈ 52.6 分钟，五个 9 ≈ 5.26 分钟）。"
  },
  {
    id: "dig-17",
    module: "digital",
    type: "single",
    difficulty: "中等",
    score: 2,
    tags: ["数据备份", "灾备架构"],
    stem: "在企业核心数据备份与灾难恢复体系设计中，业界广泛推行的备份“3-2-1 黄金原则”具体指的是（  ）：",
    options: [
      { key: "A", text: "保留 3 天日志、由 2 位运维轮值、每 1 年只演练一次" },
      { key: "B", text: "至少保留 3 份数据副本、存储在 2 种不同介质/独立设备上、其中至少 1 份存放在异地（防本地机房火灾/断电/勒索加密）" },
      { key: "C", text: "3 个应用共用 2 台服务器和 1 块硬盘" },
      { key: "D", text: "只保留 1 份全量备份，存放在同一台生产数据库主机的本地磁盘里" }
    ],
    answer: ["B"],
    explanation: "“3-2-1 备份原则”是高可用与容灾大题必写得分点：3 份副本（1 生产 + 2 备份）、2 种不同存储介质/系统、1 份异地离线/不可变备份，配合定期恢复演练（验证备份可用性）才能真正兜底。"
  },
  {
    id: "dig-18",
    module: "digital",
    type: "multiple",
    difficulty: "中等",
    score: 3,
    tags: ["测试验收", "上线保障"],
    stem: "【多选题】在核心高可用业务系统正式上线前，为规避性能瓶颈、单点故障与安全漏洞，完整的测试验收与上线保障机制应当包含（  ）：",
    options: [
      { key: "A", text: "功能测试、集成测试与用户验收测试（UAT），形成签字确认的验收报告" },
      { key: "B", text: "高并发性能压力测试、稳定性耐久测试与等保安全渗透扫描" },
      { key: "C", text: "高可用故障切换演练（拔网线/停主节点验证自动倒换）与数据备份恢复实战演练" },
      { key: "D", text: "制定精确到分钟的上线割接方案（Checklist）、明确回退触发条件与回滚预案，并安排上线护航值班与全链路监控告警" }
    ],
    answer: ["A", "B", "C", "D"],
    explanation: "以上四项完整覆盖了央企大型系统从质量验收、非功能验证（性能/安全/高可用演练）到平稳割接与应急回退的全链条上线保障要求。"
  },

  // ==================== 模块四：国投集团与国投高新企业文化与时政 (12题) ====================
  {
    id: "cul-01",
    module: "culture",
    type: "single",
    difficulty: "简单",
    score: 2,
    tags: ["国投集团", "发展历程"],
    stem: "国家开发投资集团有限公司（SDIC，简称“国投”）成立于 1995 年，是中央直接管理的国有重要骨干企业。国投被国务院国资委确定为首批国有资本投资公司改革试点的时间是（  ）：",
    options: [
      { key: "A", text: "2010 年" },
      { key: "B", text: "2014 年" },
      { key: "C", text: "2018 年" },
      { key: "D", text: "2022 年" }
    ],
    answer: ["B"],
    explanation: "国投集团成立于 1995 年 5 月，于 2014 年成为国务院国资委确定的首批国有资本投资公司改革试点企业，2022 年正式转为国有资本投资公司。"
  },
  {
    id: "cul-02",
    module: "culture",
    type: "single",
    difficulty: "简单",
    score: 2,
    tags: ["国投集团", "业务板块"],
    stem: "目前国投集团围绕服务国家战略，重点打造的四大核心业务板块是（  ）：",
    options: [
      { key: "A", text: "能源产业、数字/科技、民生健康、产业金融" },
      { key: "B", text: "房地产开发、传统煤炭、酒店文旅、商业零售" },
      { key: "C", text: "航空运输、远洋航运、农业种植、餐饮连锁" },
      { key: "D", text: "基础电信、邮政物流、有色金属、影视传媒" }
    ],
    answer: ["A"],
    explanation: "国投集团聚焦“能源产业、数字/科技、民生健康、产业金融”四大业务板块，其中数字/科技板块与战略性新兴产业投资是国投高新的核心发力方向。"
  },
  {
    id: "cul-03",
    module: "culture",
    type: "single",
    difficulty: "简单",
    score: 2,
    tags: ["国投高新", "战略定位"],
    stem: "中国国投高新产业投资有限公司（简称“国投高新”）在国投集团体系中的核心定位是（  ）：",
    options: [
      { key: "A", text: "传统火电与港口运营管理平台" },
      { key: "B", text: "前瞻性战略性新兴产业投资平台与先进制造产业发展平台" },
      { key: "C", text: "消费信贷与个人零售银行运营平台" },
      { key: "D", text: "集团后勤物业与行政保障中心" }
    ],
    answer: ["B"],
    explanation: "国投高新成立于 1988 年，2010 年并入国投集团，是国投集团前瞻性战略性新兴产业投资平台与先进制造产业发展平台，采用“控股直投 + 基金投资”双轮驱动模式。"
  },
  {
    id: "cul-04",
    module: "culture",
    type: "single",
    difficulty: "简单",
    score: 2,
    tags: ["国投高新", "核心价值观"],
    stem: "国投高新在长期投资实践与产业运营中倡导的核心价值观强调（  ）：",
    options: [
      { key: "A", text: "创新、专业、稳健、人本" },
      { key: "B", text: "激进、垄断、套利、速成" },
      { key: "C", text: "保守、单一、封闭、逐利" },
      { key: "D", text: "模仿、扩张、杠杆、短炒" }
    ],
    answer: ["A"],
    explanation: "国投高新践行“创新、专业、稳健、人本”的核心价值观，坚持当好长期资本和“耐心资本”，服务国家硬科技自主可控与战略性新兴产业培育。"
  },
  {
    id: "cul-05",
    module: "culture",
    type: "single",
    difficulty: "中等",
    score: 2,
    tags: ["国投高新", "控股企业"],
    stem: "下列关于国投体系及国投高新重点控股/核心关联企业与其主营业务的对应关系中，完全正确的是（  ）：",
    options: [
      { key: "A", text: "亚普股份 —— 全球领先的汽车燃料系统与新能源“储能+热管理”核心零部件" },
      { key: "B", text: "国投智能（原美亚柏科） —— 传统煤炭开采与洗选装备" },
      { key: "C", text: "神州高铁 —— 生物医药疫苗研发与医疗器械" },
      { key: "D", text: "赢双科技 —— 大型民用客机整机总装制造" }
    ],
    answer: ["A"],
    explanation: "亚普股份（603013.SH）是国投高新核心控股上市公司，主营汽车燃料系统并向车载氢系统、热管理、电池包系统拓展；国投智能（300188.SZ，原美亚柏科）是电子数据取证与网络空间安全/大模型国家队；神州高铁专注轨道交通智能运维装备；赢双科技深耕旋转变压器及具身智能一体化关节模组。"
  },
  {
    id: "cul-06",
    module: "culture",
    type: "single",
    difficulty: "中等",
    score: 2,
    tags: ["国投高新", "前沿布局"],
    stem: "2026 年 8 月，国投集团携手国投高新及国投智能亮相世界机器人大会央企展区。国投高新旗下集中展示自主研发的一体化关节模组、旋转变压器及机械臂等具身智能核心零部件的控股投资企业是（  ）：",
    options: [
      { key: "A", text: "上海赢双电机科技股份有限公司（赢双科技）" },
      { key: "B", text: "国投电力控股股份有限公司" },
      { key: "C", text: "中投保（中国投融资担保股份有限公司）" },
      { key: "D", text: "国投泰康信托有限公司" }
    ],
    answer: ["A"],
    explanation: "赢双科技作为国投高新控股投资企业，在旋转变压器领域打破国外垄断并延伸至具身智能一体化关节模组等核心运动控制部件，是国投高新布局未来产业（具身智能）的代表性成果。"
  },
  {
    id: "cul-07",
    module: "culture",
    type: "single",
    difficulty: "简单",
    score: 2,
    tags: ["国投系基金", "股权投资"],
    stem: "国投高新在央企中较早构建了覆盖企业全生命周期的产业基金集群。下列哪项不属于国投系知名股权投资基金管理机构？（  ）",
    options: [
      { key: "A", text: "国投创业" },
      { key: "B", text: "国投创新" },
      { key: "C", text: "国投创合" },
      { key: "D", text: "国投置业地产基金" }
    ],
    answer: ["D"],
    explanation: "国投体系围绕科技成果转化、先进制造、新兴产业和乡村振兴培育了国投创业、国投创新、国投创合、国投创益、海峡汇富等知名基金平台，并不以商业地产基金为主业。"
  },
  {
    id: "cul-08",
    module: "culture",
    type: "single",
    difficulty: "简单",
    score: 2,
    tags: ["时政热点", "新质生产力"],
    stem: "关于发展“新质生产力”的科学内涵，下列理解最准确的是（  ）：",
    options: [
      { key: "A", text: "以传统要素投入和大规模低水平重复建设为主导的增长方式" },
      { key: "B", text: "以科技创新为主导，摆脱传统经济增长方式、生产力发展路径，具有高科技、高效能、高质量特征的先进生产力质态" },
      { key: "C", text: "彻底放弃传统制造业，仅保留纯互联网消费平台经济" },
      { key: "D", text: "单纯通过提高工时和压低劳动力成本实现的产能扩张" }
    ],
    answer: ["B"],
    explanation: "新质生产力由技术革命性突破、生产要素创新性配置、产业深度转型升级而催生，具有高科技、高效能、高质量特征；同时强调以数字技术和绿色技术改造提升传统产业，并非放弃传统产业。"
  },
  {
    id: "cul-09",
    module: "culture",
    type: "single",
    difficulty: "简单",
    score: 2,
    tags: ["时政热点", "耐心资本"],
    stem: "中央政治局会议多次强调“要积极发展风险投资，壮大耐心资本”。对于国投高新等国有资本投资平台而言，发挥“耐心资本”作用的核心体现是（  ）：",
    options: [
      { key: "A", text: "只投资已经成熟上市、短期套现快的二级市场热点概念股" },
      { key: "B", text: "不计任何风险与商业规律，盲目向所有初创企业发放无偿补贴" },
      { key: "C", text: "坚持长期主义，投早、投小、投长期、投硬科技，陪伴战略性新兴产业穿越研发与周期波动" },
      { key: "D", text: "严格回避所有研发周期超过 1 年的前沿科技项目" }
    ],
    answer: ["C"],
    explanation: "“耐心资本”核心在于长期陪伴、容忍合理研发周期与短期波动，精准滴灌具备核心技术壁垒的硬科技、战略性新兴产业与未来产业，推动“科技—产业—金融”高水平循环。"
  },
  {
    id: "cul-10",
    module: "culture",
    type: "multiple",
    difficulty: "中等",
    score: 3,
    tags: ["国投高新", "控股产业布局"],
    stem: "【多选题】国投高新通过“控股直投+基金赋能”重点攻克“卡脖子”技术、实现产业链自主可控。其重点布局的领域包括（  ）：",
    options: [
      { key: "A", text: "关键汽车零部件与新能源储能热管理" },
      { key: "B", text: "航空航天零部件与先进陶瓷基复合材料（如东方蓝天钛金、西安鑫垚）" },
      { key: "C", text: "轨道交通智能检测与运维装备（如神州高铁、新联铁）" },
      { key: "D", text: "生物制造、新材料与人工智能/具身智能核心部件" }
    ],
    answer: ["A", "B", "C", "D"],
    explanation: "以上四项均高度契合国投高新“先进制造 + 前瞻性战略性新兴产业”的官方核心布局与直投控股企业矩阵。"
  },
  {
    id: "cul-11",
    module: "culture",
    type: "single",
    difficulty: "简单",
    score: 2,
    tags: ["国资国企", "三个作用"],
    stem: "新时代新征程，国务院国资委明确要求中央企业充分发挥“三个作用”，切实增强核心功能、提升核心竞争力。这“三个作用”是指（  ）：",
    options: [
      { key: "A", text: "科技创新、产业控制、安全支撑" },
      { key: "B", text: "规模扩张、金融套利、地产拉动" },
      { key: "C", text: "低价竞争、产能复制、劳动密集" },
      { key: "D", text: "消费刺激、广告营销、流量变现" }
    ],
    answer: ["A"],
    explanation: "央企“三个作用”即“科技创新、产业控制、安全支撑”作用，这也是央企申论写作与企业文化选择题最高频的官方核心表述之一。"
  },
  {
    id: "cul-12",
    module: "culture",
    type: "single",
    difficulty: "中等",
    score: 2,
    tags: ["信创自主可控", "数字化底座"],
    stem: "在央企推进信息技术应用创新（信创）与自主可控数字化底座建设过程中，关于核心基础设施国产化替代的合理推进策略是（  ）：",
    options: [
      { key: "A", text: "不经适配测试与兼容性验证，一夜之间强行替换全部核心生产数据库" },
      { key: "B", text: "坚持“真替真用、先外围后核心、先试点后推广”，统筹芯片/操作系统/数据库/中间件全栈适配与性能压测，保障业务连续性与安全可控" },
      { key: "C", text: "只在办公电脑换个国产浏览器，底层服务器与数据库永久不做规划" },
      { key: "D", text: "信创改造后可以不再做数据备份与等保测评" }
    ],
    answer: ["B"],
    explanation: "央企信创替代强调“真替真用、平滑演进、安全兜底”，通常按办公 OA/一般管理类 → 边缘业务 → 核心生产系统的节奏分批推进全栈兼容测试、双轨验证与应急回退保障。"
  },

  // ==================== 模块五：央企高频行测精炼 (12题) ====================
  {
    id: "apt-01",
    module: "aptitude",
    type: "single",
    difficulty: "简单",
    score: 2,
    tags: ["言语理解", "逻辑填空"],
    stem: "制造企业的数字化转型绝非简单购买几套软件系统的“________”，而是一场触及底层数据标准、跨部门业务流程与组织协同机制的深度重塑，必须久久为功、________，方能真正释放降本增效的乘数效应。\n依次填入画横线部分最恰当的一项是（  ）：",
    options: [
      { key: "A", text: "权宜之计  按部就班" },
      { key: "B", text: "一蹴而就  循序渐进" },
      { key: "C", text: "表面文章  急功近利" },
      { key: "D", text: "纸上谈兵  大刀阔斧" }
    ],
    answer: ["B"],
    explanation: "第一空与后文“久久为功”形成鲜明反义对照，“一蹴而就”（踏一步就成功，比喻事情轻而易举，一下子就能完成）最贴切；第二空与“久久为功”形成近义并列，“循序渐进”符合长期稳步推进数字化转型的语境。"
  },
  {
    id: "apt-02",
    module: "aptitude",
    type: "single",
    difficulty: "中等",
    score: 2,
    tags: ["言语理解", "主旨概括"],
    stem: "当前部分传统企业在推进“人工智能+”转型时，盲目追逐参数规模最大的通用大模型，却忽视了自身生产台账混乱、设备接口协议不统一、核心业务数据缺失的现实短板，最终导致模型部署后“水土不服”、难以产生业务价值。事实上，高质量行业数据与清晰的业务场景定义，才是决定 AI 落地成败的先决条件。\n这段文字意在强调（  ）：",
    options: [
      { key: "A", text: "通用大模型的参数规模越大，在制造业的落地效果越差" },
      { key: "B", text: "传统企业目前完全不具备应用人工智能技术的基础条件" },
      { key: "C", text: "企业推进 AI 落地应立足高质量数据底座与明确业务场景，切忌盲目求大" },
      { key: "D", text: "统一工业设备接口协议是解决企业经营困难的唯一途径" }
    ],
    answer: ["C"],
    explanation: "文段先指出盲目追逐大模型、忽视数据与场景短板的现象，随后通过转折词“事实上”引出核心观点：高质量行业数据与清晰业务场景才是 AI 落地成败的先决条件。A、B、D 均过于绝对。"
  },
  {
    id: "apt-03",
    module: "aptitude",
    type: "single",
    difficulty: "简单",
    score: 2,
    tags: ["数量关系", "工程问题"],
    stem: "一项集团数据中台迁移工程，甲团队单独完成需要 12 天，乙团队单独完成需要 18 天。现先由甲团队单独施工 2 天，之后甲、乙两团队合作完成剩余全部工作，则完成该工程总共用了多少天？（  ）",
    options: [
      { key: "A", text: "6 天" },
      { key: "B", text: "7 天" },
      { key: "C", text: "8 天" },
      { key: "D", text: "9 天" }
    ],
    answer: ["C"],
    explanation: "设工程总量为 12 和 18 的最小公倍数 36，则甲效率为 3，乙效率为 2。甲先干 2 天完成 3×2=6，剩余 30。甲乙合作效率为 3+2=5，还需 30÷5=6 天。故总耗时为 2 + 6 = 8 天。"
  },
  {
    id: "apt-04",
    module: "aptitude",
    type: "single",
    difficulty: "中等",
    score: 2,
    tags: ["数字推理", "递推数列"],
    stem: "观察数列规律，填入括号中最恰当的数字是：3，5，11，29，83，（  ）",
    options: [
      { key: "A", text: "215" },
      { key: "B", text: "245" },
      { key: "C", text: "249" },
      { key: "D", text: "253" }
    ],
    answer: ["B"],
    explanation: "作差法：相邻两项之差依次为 2, 6, 18, 54，构成公比为 3 的等比数列，下一项差为 54×3 = 162，故括号内为 83 + 162 = 245。（亦可看作递推规律 a_n = 3a_(n-1) - 4，83×3 - 4 = 245）。"
  },
  {
    id: "apt-05",
    module: "aptitude",
    type: "single",
    difficulty: "中等",
    score: 2,
    tags: ["逻辑判断", "假言命题"],
    stem: "某央企信息化验收规定：“只有通过等保三级测评且完成核心代码自主可控审计的系统，才能获准上线生产环境。”\n如果该规定为真，则下列推断必然为真的是（  ）：",
    options: [
      { key: "A", text: "只要某系统通过了等保三级测评并完成了代码自主可控审计，就一定已经上线生产环境" },
      { key: "B", text: "某系统未能上线生产环境，说明它肯定没有通过等保三级测评" },
      { key: "C", text: "如果某系统已经获准上线生产环境，那么它一定通过了等保三级测评" },
      { key: "D", text: "如果某系统没有通过等保三级测评，只要代码审计优秀，仍可破例上线生产环境" }
    ],
    answer: ["C"],
    explanation: "题干为必要条件假言命题：“上线生产环境 → (通过等保三级 ∧ 完成代码审计)”。根据肯定前件必肯定后件，若已获准上线，则两项必要条件必同时满足，故 C 必然为真。A 犯了“肯后推肯前”错误；B 犯了“否前推否后”错误；D 与逆否命题矛盾。"
  },
  {
    id: "apt-06",
    module: "aptitude",
    type: "single",
    difficulty: "中等",
    score: 2,
    tags: ["逻辑判断", "削弱论证"],
    stem: "某制造子公司引入一套 AI 视觉质检系统后，当季度产品出厂客诉率同比下降了 40%。项目负责人据此得出结论：“AI 视觉质检系统的上线是本季度客诉率大幅下降的决定性原因。”\n以下哪项如果为真，最能削弱该负责人的结论？（  ）",
    options: [
      { key: "A", text: "该 AI 视觉质检系统的硬件采购成本比去年同类设备便宜了 15%" },
      { key: "B", text: "本季度同期公司更换了核心原材料供应商，从源头消除了长期导致产品开裂的材料缺陷" },
      { key: "C", text: "部分质检车间工人对 AI 系统操作界面的上手速度比预期慢了一周" },
      { key: "D", text: "同行业另一家企业去年引入不同品牌的质检软件后也提升了检验效率" }
    ],
    answer: ["B"],
    explanation: "B 项引入了关键的“另有他因”——同期更换原材料供应商从源头消除了主要质量缺陷，直接有力削弱“AI 视觉质检是决定性原因”的因果结论。"
  },
  {
    id: "apt-07",
    module: "aptitude",
    type: "single",
    difficulty: "简单",
    score: 2,
    tags: ["资料分析", "基期量"],
    passageId: "data-2025",
    passageTitle: "资料分析材料（适用第 apt-07 至 apt-10 题）",
    passageHtml: "<p>2025年，某大型国有资本投资平台旗下战略性新兴产业集群实现总营业收入 <strong>1200 亿元</strong>，同比增长 <strong>20.0%</strong>；全年累计研发投入总额达 <strong>72 亿元</strong>，同比增长 <strong>25.0%</strong>。</p><table class='data-table'><thead><tr><th>战略性新兴业务板块</th><th>2025年营业收入（亿元）</th><th>同比增速</th></tr></thead><tbody><tr><td>汽车新能源零部件</td><td>420</td><td>+20.0%</td></tr><tr><td>网络安全与数智治理</td><td>250</td><td>+25.0%</td></tr><tr><td>轨道交通智能运维</td><td>210</td><td>+5.0%</td></tr><tr><td>先进新材料与航空部件</td><td>180</td><td>+20.0%</td></tr><tr><td>具身智能与高端装备</td><td>140</td><td>+40.0%</td></tr></tbody></table>",
    stem: "根据上述材料，2024 年该平台战略性新兴产业集群的总营业收入为多少亿元？（  ）",
    options: [
      { key: "A", text: "960" },
      { key: "B", text: "980" },
      { key: "C", text: "1000" },
      { key: "D", text: "1020" }
    ],
    answer: ["C"],
    explanation: "基期量 = 现期量 / (1 + 增长率) = 1200 / (1 + 20%) = 1200 / 1.2 = 1000（亿元）。"
  },
  {
    id: "apt-08",
    module: "aptitude",
    type: "single",
    difficulty: "中等",
    score: 2,
    tags: ["资料分析", "两期比重差"],
    passageId: "data-2025",
    stem: "2025 年该平台研发投入强度（研发投入占总营业收入的比重）相比 2024 年变化了多少？（  ）",
    options: [
      { key: "A", text: "上升了 0.24 个百分点" },
      { key: "B", text: "下降了 0.24 个百分点" },
      { key: "C", text: "上升了 0.30 个百分点" },
      { key: "D", text: "上升了 5.00 个百分点" }
    ],
    answer: ["A"],
    explanation: "法一（精确算）：2025年比重 = 72/1200 = 6.00%；2024年研发投入 = 72/1.25 = 57.6 亿元，2024年营收 = 1000 亿元，2024年比重 = 5.76%；差值 = 6.00% - 5.76% = +0.24 个百分点。法二（两期比重差公式）：(A/B) × (a-b)/(1+a) = 6% × (25%-20%)/1.25 = +0.24%。"
  },
  {
    id: "apt-09",
    module: "aptitude",
    type: "single",
    difficulty: "中等",
    score: 2,
    tags: ["资料分析", "增长量比较"],
    passageId: "data-2025",
    stem: "2025 年上述五个业务板块中，营业收入同比增量排名前两位的板块分别是（  ）：",
    options: [
      { key: "A", text: "汽车新能源零部件、具身智能与高端装备" },
      { key: "B", text: "汽车新能源零部件、网络安全与数智治理" },
      { key: "C", text: "网络安全与数智治理、具身智能与高端装备" },
      { key: "D", text: "汽车新能源零部件、先进新材料与航空部件" }
    ],
    answer: ["B"],
    explanation: "分别计算各板块同比增量（现期 - 基期）：①汽车新能源零部件：420 - 420/1.2 = +70 亿元；②网络安全与数智治理：250 - 250/1.25 = +50 亿元；③具身智能与高端装备：140 - 140/1.4 = +40 亿元；④先进新材料：180 - 180/1.2 = +30 亿元；⑤轨道交通智能运维：210 - 210/1.05 = +10 亿元。前两位为汽车新能源零部件（70亿）和网络安全与数智治理（50亿）。"
  },
  {
    id: "apt-10",
    module: "aptitude",
    type: "single",
    difficulty: "中等",
    score: 2,
    tags: ["资料分析", "综合判断"],
    passageId: "data-2025",
    stem: "根据上述材料，下列说法不正确的一项是（  ）：",
    options: [
      { key: "A", text: "2025 年营业收入同比增速最快的板块是“具身智能与高端装备”" },
      { key: "B", text: "2024 年“网络安全与数智治理”与“轨道交通智能运维”两个板块的营业收入相等" },
      { key: "C", text: "2025 年“汽车新能源零部件”板块占总营业收入的比重较 2024 年有所上升" },
      { key: "D", text: "2025 年五个板块中，共有 3 个板块的营业收入超过 200 亿元" }
    ],
    answer: ["C"],
    explanation: "“汽车新能源零部件”板块 2025 年同比增速为 +20.0%，与集团总营收增速 +20.0% 完全一致（a = b），因此该板块占比维持在 35.0% 不变，并未上升。验证 B：250/1.25 = 200 亿元，210/1.05 = 200 亿元，确实相等。"
  },
  {
    id: "apt-11",
    module: "aptitude",
    type: "single",
    difficulty: "中等",
    score: 2,
    tags: ["数量关系", "利润率"],
    stem: "某智能传感部件原单位生产成本为 400 元，企业按 25% 的成本利润率定价对外销售；通过数字化产线降本增效后，该部件单位成本降低了 20%。若保持原售价不变，则改造后的销售毛利率（(售价 - 成本) / 售价）为（  ）：",
    options: [
      { key: "A", text: "32%" },
      { key: "B", text: "36%" },
      { key: "C", text: "40%" },
      { key: "D", text: "45%" }
    ],
    answer: ["B"],
    explanation: "原售价 = 400 × (1 + 25%) = 500 元；改造后成本 = 400 × (1 - 20%) = 320 元；改造后销售毛利率 = (500 - 320) / 500 = 180 / 500 = 36%。注意区分“成本利润率（分母是成本）”与“销售毛利率（分母是售价）”。"
  },
  {
    id: "apt-12",
    module: "aptitude",
    type: "single",
    difficulty: "中等",
    score: 2,
    tags: ["数量关系", "概率问题"],
    stem: "某数据中心核心集群包含 4 台主节点服务器和 2 台热备节点服务器。现运维人员从中随机抽取 2 台进行高可用故障切换巡检，则至少抽中 1 台热备节点服务器的概率为（  ）：",
    options: [
      { key: "A", text: "40%" },
      { key: "B", text: "50%" },
      { key: "C", text: "60%" },
      { key: "D", text: "80%" }
    ],
    answer: ["C"],
    explanation: "正难则反：从 6 台任取 2 台共 C(6, 2) = 15 种；1 台热备都没抽中（全抽中主节点）共 C(4, 2) = 6 种。故至少抽中 1 台热备的概率 = 1 - 6/15 = 9/15 = 60%。"
  }
];

window.ESSAY_QUESTIONS = [
  {
    id: "essay-03",
    module: "essay",
    subType: "技术简答题 · 真实风向",
    title: "技术简答题：解释何为切面编程（AOP）、典型应用场景及 Spring AOP 的基本实现原理",
    score: 10,
    recommendedWords: 400,
    scenario: "【题目要求】\n1. 准确解释什么是面向切面编程（AOP），以及它与面向对象编程（OOP）的关系；\n2. 列举至少 4 个企业级后端开发中的典型 AOP 应用场景；\n3. 详细阐述 Spring AOP 的基本实现原理（包括代理创建时机、JDK 动态代理与 CGLIB 动态代理的区别及选型机制，以及常见的 AOP 失效注意事项）。",
    rubric: [
      "1. AOP 定义与核心概念（3分）：准确指出 AOP 是对 OOP 的补充，用于将横切关注点与核心业务逻辑解耦，并能点出切面（Aspect）、切入点（Pointcut）、通知（Advice）、连接点（JoinPoint）等核心概念。",
      "2. 典型应用场景（2分）：准确列举声明式事务管理（@Transactional）、统一日志与操作审计、权限校验、性能耗时监控、统一异常处理、接口防重/限流等（至少 4 项）。",
      "3. Spring AOP 基本实现原理（4分）：讲清基于“运行时动态代理”与 BeanPostProcessor 自动代理创建器，准确对比 JDK 动态代理（基于接口 + Proxy/InvocationHandler）与 CGLIB 动态代理（基于 ASM 字节码生成目标类子类、拦截非 final/private 方法）。",
      "4. 进阶细节与避坑（1分）：提及责任链式拦截器执行，以及同类内部 this 自调用导致 AOP/事务失效、Spring AOP（运行期方法级代理）与 AspectJ（编译/加载期字节码织入）的区别。"
    ],
    sampleAnswer: "一、什么是面向切面编程（AOP）\nAOP（Aspect-Oriented Programming，面向切面编程）是对 OOP（面向对象编程）的重要补充。在传统 OOP 中，日志记录、事务控制、权限校验、性能监控等系统级非功能逻辑往往散落在大量业务类方法中，导致代码高度重复、耦合严重。AOP 将这些贯穿多个模块的“横切关注点（Cross-cutting Concerns）”抽离出来封装为独立的“切面（Aspect）”，通过切入点（Pointcut）精确匹配目标方法（JoinPoint），在不修改原有业务代码的前提下，借助前置、后置、环绕、异常等通知（Advice）将增强逻辑统一织入执行，从而实现业务与通用能力的解耦。\n\n二、AOP 的典型应用场景\n1. 声明式事务管理：通过 @Transactional 统一处理数据库事务的开启、提交与异常回滚；\n2. 统一日志记录与操作审计：自动记录接口入参、出参、操作人及敏感数据变更轨迹，满足央企合规审计要求；\n3. 权限认证与安全控制：基于注解拦截接口调用，统一校验 RBAC 角色权限或 JWT 令牌；\n4. 性能监控与告警：利用环绕通知（@Around）统计核心接口执行耗时并上报慢请求指标；\n5. 接口限流、幂等防重提交与统一异常捕获封装。\n\n三、Spring AOP 的基本实现原理\nSpring AOP 的本质是【运行时动态代理（Runtime Dynamic Proxy）】，属于方法级别的织入：\n1. 代理对象生成机制：在 Spring Bean 生命周期初始化完成后，容器通过后置处理器 BeanPostProcessor（核心类为 AnnotationAwareAspectJAutoProxyCreator）扫描匹配切入点表达式的 Bean，为其生成代理对象放入 IoC 容器，并构建由多个 MethodInterceptor 组成的责任链。\n2. 两种底层动态代理方式：\n   （1）JDK 动态代理：面向实现了接口的目标类。底层基于 Java 反射包中的 java.lang.reflect.Proxy 和 InvocationHandler，在运行期动态生成实现相同接口的代理类，将方法调用转发至 invoke() 执行切面增强逻辑。\n   （2）CGLIB 动态代理：面向未实现接口的目标类（Spring Boot 2.x 起默认配置 proxyTargetClass=true 亦优先采用 CGLIB）。底层依托 ASM 字节码框架在运行期动态生成目标类的子类，通过重写父类方法并结合 MethodInterceptor 实现拦截；因此被 final 修饰的类或 final/private 方法无法被 CGLIB 代理。\n3. 工程实践注意事项：由于 Spring AOP 依赖代理对象拦截外部调用，在同一个 Bean 内部通过 this.method() 自调用另一方法时，会绕过代理对象导致 @Transactional 或自定义切面失效（可通过注入代理对象或 AopContext.currentProxy() 解决）。相比 AspectJ 的编译期/类加载期静态织入，Spring AOP 零侵入、与 IoC 无缝集成，足以满足绝大多数企业应用需求。"
  },
  {
    id: "essay-04",
    module: "essay",
    subType: "高可用架构与项目管理大题 · 真实风向",
    title: "综合案例题：核心系统高可用性（HA）建设方案与项目实施管理措施",
    score: 20,
    recommendedWords: 750,
    scenario: "【背景材料】\n某央企下属重点业务信息系统在运行评估与升级改造立项中暴露出以下突出问题：\n1. 系统存在明显的单点故障（SPOF），单台防火墙、负载均衡或数据库主机异常即导致核心业务全面中断；\n2. 数据备份与灾难恢复机制缺失，未明确 RPO/RTO 指标，也未开展过数据恢复演练；\n3. 需求变更、测试验收与发布运维流程不完善，口头加需求现象频发；\n4. 上级单位明确要求了刚性上线时间节点，整体实施工期非常紧张。\n\n【作答要求】\n（1）请从【网络架构、设备选型、容错与故障切换、数据备份与恢复】四个方面，提出系统的高可用性（HA）建设方案，并明确说明各项措施的具体作用；（10分）\n（2）针对流程不完善和上线时间紧的问题，请从【需求确认、项目进度与风险控制、测试验收、上线保障】四个方面，提出可落地的项目实施管理措施。（10分）",
    rubric: [
      "（1）网络架构与设备选型（5分）：网络层提出双运营商/BGP双链路、防火墙/核心交换机/负载均衡双机热备与冗余路由、安全域隔离；设备层提出双电源/双网卡/RAID10或分布式存储、同构冗余与信创合规、双路UPS供电，并说明各自消除单点的作用。",
      "（1）容错故障切换与数据备份恢复（5分）：容错层提出应用无状态集群+健康检查自动摘除+VIP漂移/K8s自愈+数据库主从高可用/哨兵+熔断降级；备份层明确 RPO/RTO、“3-2-1”原则、全量+增量+Binlog实时归档、同城/异地灾备及定期恢复演练，并说明作用。",
      "（2）需求确认与进度/风险控制（5分）：需求层提出 MoSCoW 优先级划分保核心 MVP、签字冻结 SRS 需求基线、严格执行 CCB 变更控制防范围蔓延；进度风险层提出 WBS+关键路径排期、合理运用赶工（Crashing）与快速跟进（Fast Tracking）、建立风险登记册与日站会纠偏。",
      "（2）测试验收与上线保障（5分）：测试层提出功能/集成测试 + 性能压测 + 安全等保 + 高可用主备切换与备份恢复实战演练 + UAT 签字验收；上线层提出精确到分钟的割接 Checklist、蓝绿/灰度发布、明确回退触发红线与一键回滚预案、7×24 上线护航监控告警。"
    ],
    sampleAnswer: "（1）高可用性（HA）系统建设方案及各项措施作用\n\n一、网络架构高可用设计\n- 建设措施：接入层采用双运营商多线 BGP 冗余链路；核心防火墙、核心交换机及负载均衡器全部采用双机热备/堆叠（M-LAG）与全网状冗余交叉互联；按业务敏感度划分 DMZ 区、应用区与核心数据区（VLAN/安全组隔离），部署抗 DDoS 与 WAF 防护。\n- 核心作用：消除单条外网链路中断、单台网络设备宕机导致的整网瘫痪，保障网络链路毫秒级收敛与纵深安全隔离。\n\n二、设备选型与基础设施冗余\n- 建设措施：关键服务器与网络硬件选用企业级信创合规机型，统一配置双冗余电源、双千兆/万兆网卡绑定（NIC Bonding）、热插拔硬盘与 RAID10/分布式多副本存储；机房配置双路独立市电 + 冗余 UPS 与柴油发电机。\n- 核心作用：在电源模块、网卡、单块磁盘或单路供电故障时实现硬件级不停机容错，大幅提升硬件平均无故障时间（MTBF）。\n\n三、应用与数据层容错及自动故障切换\n- 建设措施：前端接入层采用双机 Nginx/LVS + Keepalived（VRRP 虚拟 IP 自动漂移）或云高可用负载均衡 SLB；应用层改造为无状态多节点集群（或 K8s 多副本跨宿主机反亲和部署），配置探活健康检查与服务熔断、降级、限流（如 Sentinel）；中间件与数据库采用高可用集群（Redis 哨兵/Cluster、MySQL 半同步主从复制 + MHA/Orchestrator 或金融级分布式集群，配合读写分离）。\n- 核心作用：彻底消除应用、缓存与数据库单点故障；单节点宕机时自动摘除异常实例并在秒级完成主备倒换（极大缩短 RTO），防止局部故障雪崩拖垮整套系统。\n\n四、数据备份与灾难恢复体系\n- 建设措施：明确业务容灾目标（如核心账务 RPO≈0、RTO≤15分钟）；严格遵循“3-2-1”备份原则（3 份副本、2 种介质、1 份异地/离线不可变备份防勒索）；实施“每日全量 + 定时增量 + 数据库 Binlog 实时归档”组合策略，建设同城双活/热备与异地灾备中心；制定季度级自动化恢复演练与灾备切演制度。\n- 核心作用：确保在硬件损毁、人为误删、勒索攻击或区域性机房灾难发生时，数据可按任意时间点（PITR）精准找回，杜绝“有备份但恢复不了”的假备份隐患。\n\n————————————————————\n\n（2）项目实施管理落地措施\n\n一、需求确认与范围基线控制\n- 实施措施：召开业务、研发、运维三方需求评审会，采用 MoSCoW 法则划分需求优先级，紧扣刚性上线窗口锁定首期核心 MVP 范围，非核心增强需求明确纳入二期迭代；输出书面《需求规格说明书（SRS）》并由三方签字冻结形成需求基线；建立变更控制委员会（CCB）机制，任何新增或变更必须书面提交影响评估（工期/成本/风险）审批通过后方可实施。\n- 预期效果：根治口头加需求与范围蔓延，避免工期失控。\n\n二、项目进度与风险动态控制\n- 实施措施：基于 WBS 分解任务至人天粒度，识别关键路径（CPM）并设置清晰里程碑；面对时间紧，对关键路径任务合理实施“赶工”（增派骨干、协调专项支持）与“快速跟进”（接口约定先行、前后端与测试脚本并行推进），同时严控返工质量；建立《项目风险登记册》（重点跟踪硬件到货、第三方联调、高可用切换风险），每日开展 15 分钟站会同步阻塞点、每周向管理层汇报红黄绿灯预警。\n- 预期效果：确保紧张工期内资源聚焦关键路径，风险早暴露、早兜底。\n\n三、全维度测试与规范验收管理\n- 实施措施：建立“开发自测 → 集成/回归测试 → 非功能专项测试 → UAT 用户验收”四道质量门禁；重点执行高并发性能压测（验证峰值 2 倍冗余）、等保安全扫描，以及**高可用故障注入演练**（模拟断网、杀主库进程验证自动切换）和**真实数据备份恢复演练**；严把缺陷清零标准（P0/P1 阻断性缺陷必须为 0），由业务与运维共同签字确认《验收报告》后方准进入上线流程。\n- 预期效果：确保交付质量与高可用架构设计真正落到实处，绝不带病上线。\n\n四、精细化上线保障与应急回退\n- 实施措施：上线前制定精确到分钟的《上线割接方案与 Checklist》，明确每步责任人、验证标准与最长耗时；优先采用**蓝绿部署或灰度/金丝雀发布**（先切试点部门或 5% 流量观察核心指标无异常再全量放量）；预先准备并演练**一键回退预案**，明确回退触发红线（如核心接口报错超阈值或窗口剩余 30 分钟仍未验证通过立即回滚）；上线窗口及上线后 1–2 周安排研发、DBA、网络与业务联合 7×24 护航值班，接入全链路日志与监控大屏告警，结束后沉淀标准运维 SOP 与复盘文档。"
  },
  {
    id: "essay-05",
    module: "essay",
    subType: "技术简答题 · 同类拓展",
    title: "技术简答题：解释 Spring IoC 与 DI、Bean 生命周期及三级缓存解决循环依赖原理",
    score: 10,
    recommendedWords: 400,
    scenario: "【题目要求】\n1. 解释什么是控制反转（IoC）与依赖注入（DI），它们解决的核心工程问题是什么？\n2. 简述 Spring 单例 Bean 从创建到销毁的核心生命周期阶段；\n3. 说明 Spring 如何通过“三级缓存”解决单例 Bean 的循环依赖问题，并指出哪类循环依赖无法自动解决。",
    rubric: [
      "1. IoC 与 DI 概念（2分）：讲清对象创建与依赖装配权从业务代码转移给 Spring 容器，降低类间硬编码耦合、便于测试与扩展。",
      "2. Bean 核心生命周期（3分）：依次涵盖实例化（Instantiation）→ 属性填充/依赖注入（Populate）→ Aware 回调 → BeanPostProcessor 前置处理 → 初始化（@PostConstruct/InitializingBean/init-method）→ BeanPostProcessor 后置处理（AOP 代理生成点）→ 使用 → 容器关闭销毁（@PreDestroy/DisposableBean）。",
      "3. 三级缓存机制（4分）：准确说出三级缓存（一级 singletonObjects 完整成品、二级 earlySingletonObjects 早期半成品、三级 singletonFactories ObjectFactory 工厂）及协同流程，并说明为何需要三级缓存而非二级（支持在发生循环依赖时提前触发 AOP 生成代理对象，保证注入一致）。",
      "4. 局限性（1分）：明确指出构造器注入的循环依赖及 prototype 多例 Bean 循环依赖无法通过三级缓存自动解决（可加 @Lazy 或改为 Setter/字段注入）。"
    ],
    sampleAnswer: "一、IoC 与 DI 的核心内涵\nIoC（Inversion of Control，控制反转）是一种设计思想，指将对象的创建、组装与生命周期管理权限从应用程序代码反转交给外部容器（Spring Container）统一接管；DI（Dependency Injection，依赖注入）是 IoC 最主要的实现方式，由容器在运行期通过构造器、Setter 或字段注解自动将所依赖的 Bean 注入目标对象。其核心价值在于消除大量 new 硬编码耦合，提升模块可维护性、可替换性与单元测试友好度。\n\n二、Spring 单例 Bean 核心生命周期\n1. 实例化（Instantiation）：通过反射调用构造方法在堆中开辟内存生成原始对象；\n2. 属性填充（Populate Properties）：完成 @Autowired/@Resource 等依赖注入；\n3. Aware 接口回调：若实现 BeanNameAware、ApplicationContextAware 等则注入容器基础设施；\n4. BeanPostProcessor 前置处理（postProcessBeforeInitialization）；\n5. 初始化（Initialization）：依次执行 @PostConstruct、InitializingBean.afterPropertiesSet() 及自定义 init-method；\n6. BeanPostProcessor 后置处理（postProcessAfterInitialization）：**Spring AOP 动态代理通常在此步生成**；\n7. 投入使用并存入一级缓存；容器关闭时触发 @PreDestroy / DisposableBean.destroy() 完成销毁释放。\n\n三、三级缓存如何解决循环依赖\n假设单例 Bean A 依赖 B，B 又依赖 A，Spring 依靠 DefaultSingletonBeanRegistry 中的三级缓存破局：\n- 一级缓存（singletonObjects）：存放已完成全部初始化（及代理）的成熟单例 Bean；\n- 二级缓存（earlySingletonObjects）：存放已实例化但尚未完成属性填充的早期曝光对象（或提前生成的代理对象）；\n- 三级缓存（singletonFactories）：存放生成早期对象的 ObjectFactory Lambda 工厂。\n\n【执行流程】A 刚完成实例化后，尚未填充属性就先将自身工厂放入三级缓存；接着注入 B 时触发 B 创建；B 实例化后注入 A，依次查一、二级缓存未命中，命中三级缓存，调用工厂（若 A 需要 AOP 则提前生成 A 的代理对象）将其升级存入二级缓存并注入 B；随后 B 顺利初始化完毕进入一级缓存；A 拿到完整 B 后完成初始化并升级进入一级缓存，循环依赖化解。\n\n【为何需要三级而非仅二级】若无 AOP，二级缓存确实够用；但为遵循“尽量延迟到初始化后才创建 AOP 代理”的原则，引入三级缓存工厂，仅在真正遭遇循环依赖时才提前创建代理，同时借助二级缓存防止同一代理被重复创建。\n\n【无法自动解决的场景】构造器循环依赖（实例化阶段就卡死，来不及放进三级缓存）以及 prototype 多例 Bean（容器不缓存多例）无法自动解决，工程中可通过 @Lazy 延迟代理或改用 Setter 注入化解。"
  },
  {
    id: "essay-06",
    module: "essay",
    subType: "技术简答题 · 同类拓展",
    title: "技术简答题：Redis 缓存穿透、击穿、雪崩的成因与治理，以及缓存与数据库双写一致性方案",
    score: 10,
    recommendedWords: 450,
    scenario: "【题目要求】\n1. 清晰区分高并发架构下 Redis 的“缓存穿透、缓存击穿、缓存雪崩”三种故障现象的成因与危害；\n2. 分别给出三类问题的工程化治理方案；\n3. 阐述高并发读写场景下，如何设计“Redis 缓存 + MySQL 数据库”的双写一致性策略（如先更新库还是先删缓存、延迟双删或 Binlog 异步更新）。",
    rubric: [
      "1. 缓存穿透（2.5分）：定义（查库和缓存均不存在的数据）+ 治理（布隆过滤器拦截非法 Key + 缓存空对象短 TTL + 接口参数合法性校验与限流）。",
      "2. 缓存击穿（2.5分）：定义（单个超高并发热点 Key 突然失效瞬间压垮 DB）+ 治理（分布式互斥锁 SETNX 单线程回源重建 / 逻辑过期异步刷新 / 热点数据永不过期）。",
      "3. 缓存雪崩（2.5分）：定义（大量 Key 同时集中过期或 Redis 集群宕机）+ 治理（过期时间加随机抖动值 + Redis 哨兵/Cluster 高可用 + 多级本地缓存 Caffeine + 熔断限流降级）。",
      "4. 双写一致性策略（2.5分）：推荐 Cache-Aside“先更新数据库，再删除缓存”（而非更新缓存），并解释并发小概率脏数据如何通过“合理 TTL 兜底 + 延迟双删”或“Canal 订阅 MySQL Binlog 异步删缓存 + 重试队列”保障最终一致性。"
    ],
    sampleAnswer: "一、缓存穿透、击穿、雪崩的精准区分与治理\n\n1. 缓存穿透（查不存在的数据）\n- 成因：大量恶意或异常请求查询缓存和数据库中均不存在的 Key（如负数 ID、随机不存在单号），缓存永远不命中，请求直击后端数据库导致连接池打满。\n- 治理方案：① 在网关/缓存前置部署**布隆过滤器（Bloom Filter）**，将合法数据指纹预加载，不在过滤器中的请求直接拒绝；② 对查库为空的结果也写入 Redis **空值占位（如 null）并设置较短过期时间（如 1–3 分钟）**；③ 加强接口参数校验与 IP 限流。\n\n2. 缓存击穿（单个热点 Key 过期）\n- 成因：某个承受极高并发的热点 Key（如秒杀商品、首页公告）在过期瞬间，成千上万并发请求同时未命中并涌向数据库重建缓存。\n- 治理方案：① **互斥锁重建**：未命中时通过 Redis 分布式锁（SETNX/Redisson）仅放行一个线程回源查库并回填缓存，其余线程短暂自旋重试；② **逻辑过期 + 异步重建**：Key 在 Redis 中永不过期，将逻辑过期时间戳写入 Value，发现逻辑过期后先返回旧数据兜底，同时异步起单线程更新缓存。\n\n3. 缓存雪崩（大批 Key 同刻失效或 Redis 宕机）\n- 成因：大批缓存设置了相同 TTL 在同一时刻集体失效，或者 Redis 节点宕机，瞬间全量流量压垮数据库。\n- 治理方案：① 为缓存 TTL 叠加**随机偏移值**（如基础 30 分钟 + 随机 1~5 分钟）打散失效时间；② 架构层部署 **Redis Sentinel（哨兵）或 Redis Cluster 集群**消除单点，并开启 AOF/RDB 持久化加速重启恢复；③ 引入 **本地多级缓存（Caffeine）+ 服务限流熔断降级（Sentinel）** 保护数据库底线。\n\n二、Redis 与 MySQL 双写一致性策略\n工程中最常用的是 **Cache-Aside（旁路缓存）模式：更新数据时“先更新数据库，再删除缓存”**（删除而非更新缓存，可避免并发写乱序覆盖及冷数据无效计算）。\n- 为何不“先删缓存再更新库”：因为删完缓存后若新读请求立即到来，会把旧库数据重新加载进缓存，导致长期脏数据。\n- “先更新库再删缓存”的极端问题与兜底：若删除缓存因网络抖动失败，会导致缓存滞留旧值。标准进阶方案为：\n  ① **基于 Binlog 异步删缓存（推荐）**：通过 Canal/Debezium 订阅 MySQL Binlog 变更日志，投递至消息队列异步执行 Redis 删除，失败自动重试，实现与业务代码彻底解耦的强可靠最终一致性；\n  ② 若需更简单实现，可结合“延迟双删”与全量 Key 合理过期时间（TTL）作为最终一致性兜底。"
  },
  {
    id: "essay-07",
    module: "essay",
    subType: "技术简答题 · 同类拓展",
    title: "技术简答题：微服务核心治理组件体系及常见分布式事务方案对比选型",
    score: 10,
    recommendedWords: 450,
    scenario: "【题目要求】\n1. 在企业级微服务架构（如 Spring Cloud Alibaba 体系）中，说明服务注册与发现、API 网关、配置中心、熔断限流、链路追踪五大核心治理组件的作用；\n2. 结合 CAP / BASE 理论，对比 2PC（Seata AT）、TCC、本地消息表/MQ 事务消息等分布式事务方案的优缺点与典型适用场景。",
    rubric: [
      "1. 五大微服务治理组件（4分）：准确说明注册中心（Nacos/Eureka，动态寻址与健康检查）、API 网关（统一路由/鉴权/限流）、配置中心（动态热刷新与环境隔离）、熔断降级限流（Sentinel，防雪崩）、全链路追踪（SkyWalking/OpenTelemetry，TraceId 跨服务排障）。",
      "2. CAP 与 BASE 理论基础（2分）：准确指出分布式系统网络分区（P）必然存在，只能在强一致性（C）与高可用性（A）间权衡；互联网与企业中台多遵循 BASE（基本可用、软状态、最终一致性）。",
      "3. 分布式事务方案对比（4分）：清晰对比 2PC/XA（强一致但长锁阻塞吞吐低）、Seata AT（无侵入二阶段自动生成反向 SQL 回滚）、TCC（Try-Confirm-Cancel 高性能无长锁但业务侵入重，须防空回滚/幂等/悬挂）、MQ 事务消息/本地消息表（异步最终一致性、高吞吐、适合订单-积分/通知等跨系统场景）。"
    ],
    sampleAnswer: "一、微服务五大核心治理组件及其作用\n1. 服务注册与发现中心（如 Nacos）：维护各微服务实例 IP/端口实时列表与心跳健康检查，解耦服务间硬编码地址，支撑弹性扩缩容与故障自动摘除。\n2. API 统一网关（如 Spring Cloud Gateway）：系统唯一流量入口，统一承担动态路由转发、统一鉴权（JWT/OAuth2）、灰度切流、全局限流、跨域处理与日志审计。\n3. 分布式配置中心（如 Nacos Config / Apollo）：集中管理多环境（开发/测试/生产）配置文件，支持配置动态热推送生效、版本回滚与权限审批，避免改配置频繁重启服务。\n4. 熔断、降级与限流组件（如 Sentinel）：实时监控接口 QPS 与异常比例，在下游服务超时或故障时快速熔断并返回兜底响应，防止线程耗尽引发级联雪崩。\n5. 分布式全链路追踪与监控（如 SkyWalking + Prometheus）：通过全局唯一 TraceId 串联跨服务的 RPC/MQ/DB 调用链，精准定位慢接口与异常节点。\n\n二、CAP/BASE 理论与分布式事务选型对比\n根据 CAP 定理，分布式系统无法同时满足强一致性（C）、高可用性（A）与分区容错性（P）。因网络抖动不可避免（P 必选），核心业务需按场景在 CP（强一致）与 AP/BASE（基本可用、软状态、最终一致性）间权衡：\n\n1. 2PC / XA 强一致事务：\n   - 原理：引入协调者分“准备（锁定资源）”与“提交/回滚”两阶段。\n   - 特点：强一致、对业务零侵入，但同步阻塞时间长、协调者易成瓶颈；仅适合低并发且极强一致性的传统金融/账务内网操作。\n2. Seata AT 模式：\n   - 原理：一阶段直接本地提交并自动记录前置/后置镜像（undo_log），异常时二阶段自动生成反向 SQL 补偿回滚。\n   - 特点：侵入极低、开发快、性能优于 XA，适合大多数央企中台常规增删改跨库场景。\n3. TCC 模式（Try-Confirm-Cancel）：\n   - 原理：业务层拆分“资源预留（冻结）—确认扣减—异常释放”三接口。\n   - 特点：无数据库长锁、性能极高，适合资金交易、库存扣减等高并发核心链路；但开发改造成本高，且必须处理幂等、空回滚与防悬挂问题。\n4. 本地消息表 / RocketMQ 事务消息（异步最终一致性）：\n   - 原理：本地业务表与消息记录在同一本地事务提交，通过 MQ 可靠投递驱动下游消费（配合下游幂等消费与死信重试）。\n   - 特点：吞吐最高、系统解耦最好，最适合下单后发通知、加积分、同步财务凭证/数据中台等允许短暂延迟的跨系统协同场景。"
  },
  {
    id: "essay-09",
    module: "essay",
    subType: "技术简答题 · 设计模式专项",
    title: "技术简答题：阐述 SOLID 设计原则，并结合 Spring/企业业务说明常用设计模式的落地场景",
    score: 10,
    recommendedWords: 450,
    scenario: "【题目要求】\n1. 简述面向对象设计的五大核心原则（SOLID），并重点解释“开闭原则（OCP）”与“依赖倒置原则（DIP）”；\n2. 结合 Spring 框架或企业级业务开发场景，分别说明【单例模式（含 DCL 线程安全要点）、代理模式、策略模式、模板方法模式、观察者模式】的核心思想与典型应用场景。",
    rubric: [
      "1. SOLID 五大原则（3分）：准确列出单一职责（SRP）、开闭原则（OCP，对扩展开放对修改关闭）、里氏替换（LSP）、接口隔离（ISP）、依赖倒置（DIP，高层与底层均依赖抽象接口）。",
      "2. 单例模式与线程安全（2分）：讲清全局唯一实例价值，点出双重检查锁（DCL）中 volatile 禁止指令重排序（或静态内部类/枚举实现）的核心原理。",
      "3. 代理模式与策略模式（2.5分）：代理模式结合 Spring AOP（动态代理横切解耦）；策略模式结合“策略接口 + 工厂/Map 路由”消除支付/审批等大段 if-else 分支。",
      "4. 模板方法与观察者模式（2.5分）：模板方法模式结合 JdbcTemplate/通用审批骨架（父类定流程骨架、子类重写差异步骤）；观察者模式结合 Spring Event/消息通知（事件发布与多订阅者解耦）。"
    ],
    sampleAnswer: "一、面向对象五大核心设计原则（SOLID）\n1. S - 单一职责原则（SRP）：一个类或模块只负责一项职责、只有一个引起它变化的原因，避免“上帝类”；\n2. O - 开闭原则（OCP，最核心总纲）：软件实体应对扩展开放、对修改关闭——新增业务需求时尽量通过新增类扩展，而不是反复改动稳定旧代码；\n3. L - 里氏替换原则（LSP）：子类对象必须能安全替换父类对象而不破坏原有契约与逻辑；\n4. I - 接口隔离原则（ISP）：将臃肿的大接口拆分为多个细粒度专用接口，避免客户端被迫实现无用方法；\n5. D - 依赖倒置原则（DIP）：高层业务模块与底层实现模块都应依赖抽象（接口/抽象类），而非具体实现类（这也是 Spring IoC/DI 的理论基石）。\n\n二、五大高频设计模式的企业级落地场景\n1. 单例模式（创建型）：保证类在 JVM 中仅存在唯一全局实例，节省频繁创建开销（如配置中心客户端、数据库连接池、Spring 默认 Singleton Bean）。多线程懒汉式推荐使用“双重检查锁（DCL）+ volatile”或“静态内部类/枚举”实现；其中 volatile 必不可少，用于禁止 new 对象时的指令重排序，防止其他线程读到未完成初始化的半成品引用。\n2. 代理模式（结构型）：为目标对象提供代理以控制访问或无侵入附加通用能力。最典型落地是 Spring AOP（通过 JDK 动态代理或 CGLIB 在运行期生成代理对象，统一织入声明式事务、日志审计与权限校验）以及 RPC 远程服务调用代理。\n3. 策略模式（行为型）：将一组可互换的业务算法分别封装为独立实现类并统一抽象接口。在企业级多渠道支付、多子公司差异化审批/计费规则场景中，常配合“工厂/Spring 注入 Map<String, Strategy>”替代几十层 if-else，新增渠道只需加一个新策略类，完美落地开闭原则。\n4. 模板方法模式（行为型）：在抽象父类中定义算法的固定执行骨架，将易变的局部步骤延迟到子类实现。如 Spring 的 JdbcTemplate/RestTemplate 统一封装连接获取、异常处理与资源关闭骨架，业务只需传入回调 SQL 映射逻辑；或集团审批流固化“校验→提交→通知”框架，各子公司按需重写校验环节。\n5. 观察者模式（行为型）：定义对象间一对多依赖，当主体状态变更时自动通知所有订阅者，实现发布与消费解耦。例如 Spring 的 ApplicationEvent/ApplicationListener 事件机制，用户下单或工单审批通过后发布事件，短信通知、审计入库、BI 指标刷新等监听器各自异步响应，互不耦合。"
  },
  {
    id: "essay-08",
    module: "essay",
    subType: "高可用架构与项目管理大题 · 同类拓展",
    title: "综合案例题：大型央企老旧单体核心系统向云原生微服务平滑迁移与安全割接方案",
    score: 20,
    recommendedWords: 750,
    scenario: "【背景材料】\n某大型国有集团一套运行超过 10 年的单体核心经营管理系统，面临代码臃肿、高并发卡顿、扩展困难以及信创国产化替代压力。集团决定将其重构为云原生微服务 + 国产信创数据库架构，但提出两项硬性约束：\n1. 核心业务工作日白天绝不允许中断，正式割接停机窗口仅允许安排在周末凌晨 2 小时内；\n2. 涉及大量历史财务与合同台账数据，迁移过程中严禁发生数据丢失、串账或敏感信息泄露。\n\n【作答要求】\n（1）请从【架构演进拆分、全量与增量数据平滑迁移、数据一致性核对、信创与数据安全合规】四个方面，设计可落地的技术迁移方案；（10分）\n（2）针对仅 2 小时停机窗口与零错账要求，请从【割接组织与预演、2小时窗口标准作业流程（SOP）、回退红线与双跑机制、上线后运维保障】四个方面，制定项目割接管理方案。（10分）",
    rubric: [
      "（1）架构演进与数据平滑迁移（5分）：提出“绞杀者模式（Strangler Fig）”渐进拆分而非推倒重来、API 网关按模块灰度切流；数据迁移采用“历史全量快照 + CDC（Canal/Debezium）增量实时同步”缩短停机追平时间。",
      "（1）一致性核对与信创安全合规（5分）：设计自动化双向比对工具（记录行数、关键金额汇总与行级 Hash 抽检校验）；明确国产芯片/OS/数据库全栈压测适配、传输加密、敏感字段脱敏与等保三级测评。",
      "（2）割接组织、预演与 2 小时 SOP（5分）：成立总指挥部与业务/研发/DBA/网络专项组；上线前完成至少 2 次 T-7/T-1 全仿真生产级停机演练精确测算耗时；2 小时窗口明确“停写冻结 → 增量追平 → 账务自动化核对 → 切流冒烟验证 → 开放访问”分分钟 SOP。",
      "（2）回退红线与双跑护航（5分）：设定硬性回退触发条件（如关键账务核对不一致或距窗口结束 30 分钟仍未通过冒烟验证，果断回切旧库旧系统）；必要时开启反向同步支持无损回退；上线后安排双跑期核账、监控告警与 7×24 护航值守。"
    ],
    sampleAnswer: "（1）平滑迁移与安全合规技术方案\n\n一、渐进式架构演进（绞杀者模式）\n- 严禁“大爆炸式”一次性全部重写切换。前置引入统一 API 网关，按照“先边缘低风险模块（报表/门户）、后核心交易与账务模块”的顺序，通过网关路由逐步将流量由老单体“绞杀”迁移至新云原生微服务，降低单次变更爆炸半径。\n\n二、全量 + 增量 CDC 平滑数据迁移\n- 面对海量历史数据，绝不能在 2 小时停机窗口内现导全量数据。提前数天在业务低峰期从旧库备库拉取历史全量快照导入新信创数据库；同时部署 CDC（变更数据捕获）工具实时监听旧库日志并持续将增量变更准实时同步至新库。正式停机窗口内仅需等待极少量尾部增量追平（通常数分钟内完成），完美满足 2 小时窗口约束。\n\n三、自动化数据一致性核对机制\n- 开发独立的数据稽核校验程序，在演练及正式割接追平完成后自动执行三层校验：① 表级总记录数比对；② 核心财务/合同金额字段 SUM 聚合精准核对（精确到分）；③ 重点表主键与行级摘要（MD5/CRC32）抽样或全量比对。发现任何差异自动输出清单定位，确保零丢数、零错账。\n\n四、信创适配与全链路安全合规\n- 提前完成国产服务器、操作系统、信创数据库及中间件的 SQL 语法兼容改造与全链路压力测试；测试环境严禁直接使用生产明文敏感数据（须经脱敏工具处理）；迁移通道全程启用 TLS 加密与最小权限账号，同步完成等保三级测评与日志审计接入。\n\n————————————————————\n\n（2）2 小时停机窗口割接与项目管理保障方案\n\n一、割接指挥体系与全仿真预演\n- 成立由分管领导任总指挥的联合割接小组（下设业务验收组、应用发布组、数据迁移组、基础设施监控组、应急回退组），签发明确职责矩阵（RACI）。\n- 正式割接前开展至少 2 轮生产级全仿真演练（T-7、T-1）：使用同等数据量级演练全流程，精准标定每道工序耗时并固化为精确到分钟的《割接 Runbook》。\n\n二、2 小时停机窗口标准作业流程（SOP）\n- 00:00–00:10：网关挂出维护公告、切断外部写流量、检查旧库长事务清空并冻结写入；\n- 00:10–00:30：确认 CDC 增量延迟归零，执行新旧库三层自动化账务与数据一致性核对；\n- 00:30–00:50：新库建全量快照，开启新库→旧库反向同步通道（为应急无损回退留后路），网关切流至新云原生集群；\n- 00:50–01:25：业务骨干在生产环境执行核心主流程冒烟测试与真实账务试算，确认功能与性能达标；\n- 01:25–01:40：业务与技术双签字确认放行，撤除公告正式对外开放（预留 20 分钟缓冲）。\n\n三、回退触发红线与无损回退机制\n- 严格设定不可逾越的“Go/No-Go 回退红线”：只要出现① 财务核心汇总金额核对存在无法立即解释的差异；② 冒烟验证出现 P0 阻断故障；③ 距离窗口结束仅剩 30 分钟（01:30）仍未通过验收，总指挥须果断下达回退指令，通过网关秒级切回原单体系统（因老系统未破坏或已配反向同步，确保零数据丢失）。\n\n四、上线后双跑对账与护航值守\n- 上线后首个工作日及首月结周期实行 7×24 小时联合护航值班，实时盯防 APM 链路耗时、慢 SQL、CPU/内存与核心业务成功率大屏；在关键账务日执行每日自动对账稽核，平稳运行 1 个完整业务周期后再有序下线旧单体资源。"
  },
  {
    id: "essay-01",
    module: "essay",
    subType: "数字化运营案例分析",
    title: "案例分析题：先进制造控股企业数字化转型与运营提升方案设计",
    score: 15,
    recommendedWords: 450,
    scenario: "【背景材料】\n国投高新某控股汽车零部件制造企业（下称 A 公司）在全国拥有 5 个生产基地，年产值超 30 亿元。随着新能源汽车业务爆发，A 公司运营管理面临三大突出痛点：\n1. 信息孤岛严重：各基地沿用不同时期的 ERP 和手工 Excel 排产，物料编码、供应商台账不统一，总部无法实时掌握各厂库存与产能利用率；\n2. 设备非计划停机频发：关键冲压与注塑产线仍采用“事后维修+定期巡检”，单次故障停机造成交付违约与高额损耗；\n3. 数据决策滞后：财务月结耗时长达 12 天，经营分析依赖人工逐级汇总，管理层难以及时识别毛利率下滑的细分产线。\n\n【作答要求】\n假如你作为国投高新运营管理岗（数字化转型方向）项目骨干派驻协同，请针对上述痛点，设计一套可落地的数字化转型与运营管理提升方案（建议 400–600 字，条理清晰、兼具业务与技术视角）。",
    rubric: [
      "1. 顶层规划与分步路径（3分）：提出“业务痛点诊断 → 夯实数据标准 → 核心系统贯通 → 智能化赋能”的分阶段推进策略，避免一步到位式冒进。",
      "2. 破除信息孤岛与业财一体（4分）：明确引入集团级主数据管理（MDM）统一物料/供应商编码；推进 ERP 统建与车间 MES 集成，打通产供销与业财一体化闭环，压缩财务月结周期。",
      "3. 设备预测性维护与精益运营（4分）：部署工业物联网（IIoT）数据采集、SCADA/MES 实时监控设备 OEE；基于时序传感器数据构建 AI 预测性维护（PdM）模型，推动由“事后/定期修”向“状态修”转变。",
      "4. 数据治理、安全合规与组织变革（4分）：搭建数据中台与 BI 经营驾驶舱（实时监控毛利、产能、库存周转）；落实等保与数据分类分级安全；建立“一把手牵头 + 业务/IT联合项目组 + KPI考核挂钩”的长效保障机制。"
    ],
    sampleAnswer: "针对 A 公司面临的信息孤岛、设备停机与决策滞后三大痛点，建议坚持“业务驱动、统建共用、数据赋能、稳步迭代”原则，分三阶段推进数字化转型与精益运营升级：\n\n一、筑牢标准底座，打通产供销与业财闭环（0–6个月）\n1. 主数据治理先行：建立集团级 MDM（主数据管理）体系，强制统一 5 大基地的物料编码、BOM 结构、客户与供应商台账，实现“一物一码”。\n2. 核心系统集成：升级统一 ERP 并向车间延伸部署轻量化 MES 系统，打通销售订单—APS 排产—采购库存—车间报工—财务核算全链路，推动业财一体化自动对账，将月结周期从 12 天压缩至 3–5 天。\n\n二、聚焦智能制造，以算法驱动设备预测性维护（6–12个月）\n1. 产线物联感知：在关键冲压、注塑设备加装温度、振动、电流传感器并接入工业互联网平台，实时采集并可视化呈现各产线 OEE（设备综合效率）。\n2. AI 状态监测：引入时序异常检测与预测性维护（PdM）算法模型，在设备性能劣化初期自动触发工单预警，推动运维模式由“事后抢修”向“状态预测修”转变，显著降低非计划停机率。\n\n三、建设经营驾驶舱与长效保障机制（持续运营）\n1. 数据中台与 BI 看板：构建湖仓一体数据底座，面向高管与厂长分层推送产能利用率、库存周转率、单产线毛利预警等实时经营看板，实现“用数据决策”。\n2. 组织与安全护航：成立“业务+IT+国投高新投后赋能”联合攻坚专班，采用敏捷试点（单基地标杆先行、成熟后全网推广）控制实施风险；同步落实网络安全等级保护与核心工艺数据分类分级权限管控，并将系统使用率与 OEE 改善纳入基地绩效考核，确保转型真正落地见效。"
  },
  {
    id: "essay-02",
    module: "essay",
    subType: "央企申论写作",
    title: "央企申论小作文：以数字化转型与“耐心资本”培育战略性新兴产业新质生产力",
    score: 15,
    recommendedWords: 800,
    scenario: "【写作背景】\n当前，新一轮科技革命和产业变革加速演进，人工智能、具身智能、新能源新材料等战略性新兴产业正成为重塑全球竞争格局的关键力量。国务院国资委明确提出，中央企业要加快数字化智能化转型，充分发挥国有资本投资公司功能，当好“长期资本”“耐心资本”“战略资本”，加速培育发展新质生产力。\n\n【作答要求】\n结合国投高新“前瞻性战略性新兴产业投资平台与先进制造产业发展平台”的职责使命，围绕“数字化转型赋能新质生产力与耐心资本担当”主题，自拟题目，撰写一篇 750–900 字的议论文。\n要求：立意准确、政治站位高、结合国投高新产业实践、论证有力、语言精炼规范。",
    rubric: [
      "1. 立意与政治站位（4分）：紧扣新质生产力、科技自立自强、央企“三个作用”（科技创新、产业控制、安全支撑），观点鲜明稳健。",
      "2. 结合国投高新特色（4分）：能自然融入国投高新“控股直投+基金投资”双轮驱动、“耐心资本”、战略性新兴产业及控股制造企业数智升级等语境。",
      "3. 论证结构与逻辑（4分）：符合“引论（时代背景与中心论点）—分论点（战略引领/数智赋能/安全合规与生态协同）—结论（青年担当与升华）”标准公文议论文框架。",
      "4. 文字表达与字数（3分）：篇幅达标（750–900字），善用规范政策与数字化专业术语，无病句错别字。"
    ],
    sampleAnswer: "以数智赋能强根基，以耐心资本育新质\n\n新一轮科技革命与产业变革风起云涌，人工智能与实体经济的深度融合正重塑全球产业链价值分配。在高质量发展的新征程上，如何加速突破关键核心技术“卡脖子”难题、培育壮大战略性新兴产业与未来产业，是时代赋予中央企业的重大使命。作为国家开发投资集团前瞻性战略性新兴产业投资与先进制造产业发展平台，国投高新唯有左手紧握“耐心资本”的战略定力，右手高擎“数字化转型”的创新利器，方能在发展新质生产力的浪潮中勇立潮头。\n\n培育新质生产力，首在发挥“耐心资本”的战略引领力，筑牢硬科技产业底座。前沿科技创新往往周期长、投入大、不确定性高，容不得短视逐利的浮躁心态。依托“控股直投+基金集群”双轮驱动优势，国有资本投资平台必须坚持投早、投小、投长期、投硬科技，在汽车新能源核心部件、航空航天新材料、轨道交通智能运维、具身智能关键模组等赛道久久为功，以跨越经济周期的战略耐心，陪伴硬科技企业跨越从实验室到规模化量产的“死亡之谷”，真正发挥央企科技创新、产业控制、安全支撑作用。\n\n激活新质生产力，重在深化“数字化转型”的运营穿透力，重塑先进制造新优势。投资只是起点，高质量投后运营与数智赋能才是国有资本保值增值的关键。面对下属控股企业分布广、产业链条长的现实特征，必须以数据要素为核心引擎，加快破除信息烟囱：一方面，通过主数据治理、业财一体化和云原生中台建设，实现集团化精细管控与资源高效协同；另一方面，扎实推进“人工智能+”制造行动，将工业互联网、数字孪生与 AI 预测算法嵌入研发、排产、质检与运维全链路，推动传统工厂向灯塔工厂、定期检修向状态智能修跃迁，切实以技术红利转化为运营效率红利。\n\n护航新质生产力，贵在坚守“安全合规与人本协同”的治理底线。数字化转型不是孤立的技术堆砌，而是管理理念与组织能力的系统变革。在释放数据价值的同时，须严守网络安全与数据分类分级保护红线，坚持信创自主可控，确保核心产业链数据安全无虞；同时打造懂产业、通技术、善运营的复合型数字化人才梯队，让数字工具真正服务一线员工、赋能业务增长。\n\n潮平两岸阔，风正一帆悬。站在“十五五”迈向科技强国的关键节点，将“耐心资本”的厚度转化为“数智运营”的锐度，必将推动战略性新兴产业拔节生长，为谱写中国式现代化央企新篇章注入澎湃动能。"
  }
];
