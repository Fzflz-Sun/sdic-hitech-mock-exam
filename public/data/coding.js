// ACM 模式算法编程题库 (6题) + SQL 实战题库 (2题)
// 面向国考云在线编程 IDE 实战：完整标准输入输出（stdin/stdout）与真实 SQLite 判题

window.CODING_PROBLEMS = [
  {
    id: "code-01",
    module: "coding",
    kind: "acm",
    title: "1. 产线设备日志告警 Top-K 频次统计",
    difficulty: "简单",
    score: 10,
    tags: ["ACM输入输出", "哈希表", "自定义排序", "字符串模拟"],
    timeLimit: "2500ms",
    description:
      "国投高新下属某先进制造工厂的 MES 系统实时收集产线设备运行日志。每条日志包含设备编号（不含空格的字符串）与日志级别（INFO、WARN 或 ERROR）。\n\n请你编写程序，仅统计日志级别为 ERROR 的设备故障次数，并按以下规则输出排名靠前的前 K 台高频故障设备：\n1. 按 ERROR 出现次数降序排列；\n2. 若 ERROR 次数相同，按设备编号的字典序（ASCII）升序排列。\n\n若出现过 ERROR 的设备总数不足 K 台，则输出全部出现过 ERROR 的设备；若所有日志中均无 ERROR 记录，则输出 NONE。",
    inputSpec:
      "第一行包含两个正整数 N 和 K（1 ≤ N ≤ 100000，1 ≤ K ≤ N），分别表示日志总条数和需要输出的设备数量。\n接下来 N 行，每行包含两个由空格分隔的字符串 DEVICE_ID 和 LEVEL。",
    outputSpec:
      "若不存在任何 ERROR 日志，输出一行 NONE。\n否则输出若干行（最多 K 行），每行格式为：DEVICE_ID COUNT。",
    sampleInput:
      "7 2\nDEV02 ERROR\nDEV01 INFO\nDEV01 ERROR\nDEV03 ERROR\nDEV02 ERROR\nDEV01 ERROR\nDEV03 WARN",
    sampleOutput: "DEV01 2\nDEV02 2",
    hint: "注意：1. 必须过滤掉 INFO 和 WARN 日志；2. 排序为双关键字（次数降序 + 编号升序）；3. 边界条件：无 ERROR 时输出 NONE。",
    testCases: [
      {
        input:
          "7 2\nDEV02 ERROR\nDEV01 INFO\nDEV01 ERROR\nDEV03 ERROR\nDEV02 ERROR\nDEV01 ERROR\nDEV03 WARN\n",
        expected: "DEV01 2\nDEV02 2",
        hidden: false
      },
      {
        input: "3 2\nA INFO\nB WARN\nC INFO\n",
        expected: "NONE",
        hidden: false
      },
      {
        input: "4 5\nM9 ERROR\nM2 ERROR\nM9 ERROR\nM1 INFO\n",
        expected: "M9 2\nM2 1",
        hidden: true
      },
      {
        input:
          "6 3\nZ1 ERROR\nA2 ERROR\nA10 ERROR\nB1 ERROR\nA2 ERROR\nZ1 ERROR\n",
        expected: "A2 2\nZ1 2\nA10 1",
        hidden: true
      }
    ],
    starterCode: {
      python:
        "import sys\nfrom collections import Counter\n\ndef solve():\n    data = sys.stdin.read().split()\n    if not data:\n        return\n    n = int(data[0])\n    k = int(data[1])\n    # 请在下方完成统计与排序逻辑\n    \n\nif __name__ == '__main__':\n    solve()\n",
      cpp:
        "#include <iostream>\n#include <string>\n#include <unordered_map>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n, k;\n    if (!(cin >> n >> k)) return 0;\n    // 请在下方完成统计与排序逻辑\n    \n    return 0;\n}\n",
      java:
        "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));\n        String first = br.readLine();\n        if (first == null) return;\n        StringTokenizer st = new StringTokenizer(first);\n        int n = Integer.parseInt(st.nextToken());\n        int k = Integer.parseInt(st.nextToken());\n        // 请在下方完成统计与排序逻辑\n        \n    }\n}\n",
      javascript:
        "const fs = require('fs');\n\nfunction solve(rawInput) {\n  const tokens = rawInput.trim().split(/\\s+/);\n  if (tokens.length < 2) return;\n  const n = Number(tokens[0]);\n  const k = Number(tokens[1]);\n  // 请在下方完成统计与排序逻辑，并用 console.log 输出结果\n  \n}\n\nsolve(fs.readFileSync(0, 'utf8'));\n"
    },
    solutions: {
      python:
        "import sys\nfrom collections import Counter\n\ndef solve():\n    data = sys.stdin.read().split()\n    if not data:\n        return\n    n = int(data[0])\n    k = int(data[1])\n    cnt = Counter()\n    idx = 2\n    for _ in range(n):\n        dev = data[idx]\n        level = data[idx + 1]\n        idx += 2\n        if level == 'ERROR':\n            cnt[dev] += 1\n    if not cnt:\n        print('NONE')\n        return\n    items = sorted(cnt.items(), key=lambda x: (-x[1], x[0]))\n    for dev, c in items[:k]:\n        print(f'{dev} {c}')\n\nif __name__ == '__main__':\n    solve()\n",
      cpp:
        "#include <iostream>\n#include <string>\n#include <unordered_map>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n, k;\n    if (!(cin >> n >> k)) return 0;\n    unordered_map<string, int> cnt;\n    for (int i = 0; i < n; ++i) {\n        string dev, lvl;\n        cin >> dev >> lvl;\n        if (lvl == \"ERROR\") cnt[dev]++;\n    }\n    if (cnt.empty()) {\n        cout << \"NONE\\n\";\n        return 0;\n    }\n    vector<pair<string, int>> items(cnt.begin(), cnt.end());\n    sort(items.begin(), items.end(), [](const auto& a, const auto& b) {\n        if (a.second != b.second) return a.second > b.second;\n        return a.first < b.first;\n    });\n    int limit = min(k, (int)items.size());\n    for (int i = 0; i < limit; ++i) {\n        cout << items[i].first << ' ' << items[i].second << '\\n';\n    }\n    return 0;\n}\n",
      java:
        "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));\n        String first = br.readLine();\n        if (first == null) return;\n        StringTokenizer st = new StringTokenizer(first);\n        int n = Integer.parseInt(st.nextToken());\n        int k = Integer.parseInt(st.nextToken());\n        Map<String, Integer> map = new HashMap<>();\n        for (int i = 0; i < n; i++) {\n            st = new StringTokenizer(br.readLine());\n            String dev = st.nextToken();\n            String lvl = st.nextToken();\n            if (\"ERROR\".equals(lvl)) {\n                map.put(dev, map.getOrDefault(dev, 0) + 1);\n            }\n        }\n        if (map.isEmpty()) {\n            System.out.println(\"NONE\");\n            return;\n        }\n        List<Map.Entry<String, Integer>> list = new ArrayList<>(map.entrySet());\n        list.sort((a, b) -> {\n            if (!a.getValue().equals(b.getValue())) return b.getValue() - a.getValue();\n            return a.getKey().compareTo(b.getKey());\n        });\n        StringBuilder sb = new StringBuilder();\n        int limit = Math.min(k, list.size());\n        for (int i = 0; i < limit; i++) {\n            sb.append(list.get(i).getKey()).append(' ').append(list.get(i).getValue()).append('\\n');\n        }\n        System.out.print(sb.toString());\n    }\n}\n",
      javascript:
        "const fs = require('fs');\n\nfunction solve(rawInput) {\n  const tokens = rawInput.trim().split(/\\s+/);\n  if (tokens.length < 2) return;\n  const n = Number(tokens[0]);\n  const k = Number(tokens[1]);\n  const map = new Map();\n  let idx = 2;\n  for (let i = 0; i < n; i++) {\n    const dev = tokens[idx++];\n    const lvl = tokens[idx++];\n    if (lvl === 'ERROR') {\n      map.set(dev, (map.get(dev) || 0) + 1);\n    }\n  }\n  if (map.size === 0) {\n    console.log('NONE');\n    return;\n  }\n  const items = Array.from(map.entries()).sort((a, b) => {\n    if (a[1] !== b[1]) return b[1] - a[1];\n    return a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0;\n  });\n  const out = [];\n  for (let i = 0; i < Math.min(k, items.length); i++) {\n    out.push(`${items[i][0]} ${items[i][1]}`);\n  }\n  console.log(out.join('\\n'));\n}\n\nsolve(fs.readFileSync(0, 'utf8'));\n"
    },
    analysis:
      "核心思路：用哈希表统计 LEVEL == 'ERROR' 的设备频次，将键值对转成列表后按 (-count, device_id) 排序取前 K 项。\n时间复杂度：O(N + M log M)，其中 M 为出现故障的不同设备数；空间复杂度：O(M)。"
  },
  {
    id: "code-02",
    module: "coding",
    kind: "acm",
    title: "2. 数字化算力集群运维窗口合并",
    difficulty: "简单-中等",
    score: 10,
    tags: ["贪心算法", "区间合并", "排序", "64位整数"],
    timeLimit: "2500ms",
    description:
      "集团云算力运维中心收到 N 条系统升级维护申请，每条申请占用一个左闭右开的时间区间 [L, R)（单位：分钟）。若两个时间区间存在重叠或首尾紧邻（即后一区间的起点 ≤ 前一区间的终点），运维平台可将其合并为同一个连续维护窗口。\n\n请计算合并后剩余的不重叠维护窗口段数，以及所有窗口覆盖的累计总时长（分钟）。",
    inputSpec:
      "第一行一个正整数 N（1 ≤ N ≤ 100000）。\n接下来 N 行，每行两个整数 L 和 R（0 ≤ L < R ≤ 10^9），表示一条维护区间。",
    outputSpec:
      "输出一行两个整数，以空格分隔：合并后的窗口段数 与 累计总占用分钟数（注意使用 64 位整数防止溢出）。",
    sampleInput: "4\n1 4\n2 6\n8 10\n10 15",
    sampleOutput: "2 12",
    hint: "将所有区间按左端点 L 升序排序后线性扫描合并；C++/Java 请使用 long long / long 存储总时长。",
    testCases: [
      {
        input: "4\n1 4\n2 6\n8 10\n10 15\n",
        expected: "2 12",
        hidden: false
      },
      {
        input: "3\n10 20\n1 100\n50 60\n",
        expected: "1 99",
        hidden: false
      },
      {
        input: "3\n0 5\n6 10\n15 20\n",
        expected: "3 14",
        hidden: true
      },
      {
        input:
          "3\n100000000 500000000\n400000000 900000000\n900000001 1000000000\n",
        expected: "2 899999999",
        hidden: true
      }
    ],
    starterCode: {
      python:
        "import sys\n\ndef solve():\n    data = sys.stdin.read().split()\n    if not data:\n        return\n    n = int(data[0])\n    intervals = []\n    idx = 1\n    for _ in range(n):\n        intervals.append((int(data[idx]), int(data[idx + 1])))\n        idx += 2\n    # 请在下方实现区间合并\n    \n\nif __name__ == '__main__':\n    solve()\n",
      cpp:
        "#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n;\n    if (!(cin >> n)) return 0;\n    vector<pair<long long, long long>> iv(n);\n    for (int i = 0; i < n; ++i) cin >> iv[i].first >> iv[i].second;\n    // 请在下方实现区间合并\n    \n    return 0;\n}\n",
      java:
        "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));\n        String line = br.readLine();\n        if (line == null) return;\n        int n = Integer.parseInt(line.trim());\n        long[][] iv = new long[n][2];\n        for (int i = 0; i < n; i++) {\n            StringTokenizer st = new StringTokenizer(br.readLine());\n            iv[i][0] = Long.parseLong(st.nextToken());\n            iv[i][1] = Long.parseLong(st.nextToken());\n        }\n        // 请在下方实现区间合并\n        \n    }\n}\n",
      javascript:
        "const fs = require('fs');\n\nfunction solve(rawInput) {\n  const tokens = rawInput.trim().split(/\\s+/);\n  if (!tokens[0]) return;\n  const n = Number(tokens[0]);\n  const iv = [];\n  let idx = 1;\n  for (let i = 0; i < n; i++) {\n    iv.push([Number(tokens[idx++]), Number(tokens[idx++])]);\n  }\n  // 请在下方实现区间合并并 console.log 输出\n  \n}\n\nsolve(fs.readFileSync(0, 'utf8'));\n"
    },
    solutions: {
      python:
        "import sys\n\ndef solve():\n    data = sys.stdin.read().split()\n    if not data:\n        return\n    n = int(data[0])\n    intervals = []\n    idx = 1\n    for _ in range(n):\n        intervals.append((int(data[idx]), int(data[idx + 1])))\n        idx += 2\n    intervals.sort()\n    cur_l, cur_r = intervals[0]\n    cnt = 0\n    total = 0\n    for l, r in intervals[1:]:\n        if l <= cur_r:\n            if r > cur_r:\n                cur_r = r\n        else:\n            cnt += 1\n            total += cur_r - cur_l\n            cur_l, cur_r = l, r\n    cnt += 1\n    total += cur_r - cur_l\n    print(f'{cnt} {total}')\n\nif __name__ == '__main__':\n    solve()\n",
      cpp:
        "#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n;\n    if (!(cin >> n)) return 0;\n    vector<pair<long long, long long>> iv(n);\n    for (int i = 0; i < n; ++i) cin >> iv[i].first >> iv[i].second;\n    sort(iv.begin(), iv.end());\n    long long curL = iv[0].first, curR = iv[0].second;\n    long long cnt = 0, total = 0;\n    for (int i = 1; i < n; ++i) {\n        if (iv[i].first <= curR) {\n            curR = max(curR, iv[i].second);\n        } else {\n            cnt++;\n            total += curR - curL;\n            curL = iv[i].first;\n            curR = iv[i].second;\n        }\n    }\n    cnt++;\n    total += curR - curL;\n    cout << cnt << ' ' << total << '\\n';\n    return 0;\n}\n",
      java:
        "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));\n        String line = br.readLine();\n        if (line == null) return;\n        int n = Integer.parseInt(line.trim());\n        long[][] iv = new long[n][2];\n        for (int i = 0; i < n; i++) {\n            StringTokenizer st = new StringTokenizer(br.readLine());\n            iv[i][0] = Long.parseLong(st.nextToken());\n            iv[i][1] = Long.parseLong(st.nextToken());\n        }\n        Arrays.sort(iv, (a, b) -> Long.compare(a[0], b[0]));\n        long curL = iv[0][0], curR = iv[0][1];\n        long cnt = 0, total = 0;\n        for (int i = 1; i < n; i++) {\n            if (iv[i][0] <= curR) {\n                if (iv[i][1] > curR) curR = iv[i][1];\n            } else {\n                cnt++;\n                total += curR - curL;\n                curL = iv[i][0];\n                curR = iv[i][1];\n            }\n        }\n        cnt++;\n        total += curR - curL;\n        System.out.println(cnt + \" \" + total);\n    }\n}\n",
      javascript:
        "const fs = require('fs');\n\nfunction solve(rawInput) {\n  const tokens = rawInput.trim().split(/\\s+/);\n  if (!tokens[0]) return;\n  const n = Number(tokens[0]);\n  const iv = [];\n  let idx = 1;\n  for (let i = 0; i < n; i++) {\n    iv.push([Number(tokens[idx++]), Number(tokens[idx++])]);\n  }\n  iv.sort((a, b) => a[0] - b[0]);\n  let curL = iv[0][0], curR = iv[0][1];\n  let cnt = 0, total = 0;\n  for (let i = 1; i < n; i++) {\n    if (iv[i][0] <= curR) {\n      if (iv[i][1] > curR) curR = iv[i][1];\n    } else {\n      cnt++;\n      total += curR - curL;\n      curL = iv[i][0];\n      curR = iv[i][1];\n    }\n  }\n  cnt++;\n  total += curR - curL;\n  console.log(`${cnt} ${total}`);\n}\n\nsolve(fs.readFileSync(0, 'utf8'));\n"
    },
    analysis:
      "核心思路：按左端点升序排序，维护当前合并区间 [curL, curR)。遇到下一个区间若 l ≤ curR 则延伸 curR = max(curR, r)；否则结算上一段并开启新段。\n时间复杂度：O(N log N)（排序瓶颈）；空间复杂度：O(N)。"
  },
  {
    id: "code-03",
    module: "coding",
    kind: "acm",
    title: "3. 数字化转型预算最优项目组合（0-1背包）",
    difficulty: "中等",
    score: 15,
    tags: ["动态规划", "0-1背包", "预算优化"],
    timeLimit: "2500ms",
    description:
      "国投高新年度数字化转型专项预算总额为 V（万元），现有 N 个候选子公司数字化改造立项申请。第 i 个项目需要投入资金 cost_i（万元），预计带来年度综合降本增效分值 value_i。\n\n每个项目要么全额立项（选 1 次），要么暂缓（选 0 次），且所有入选项目的资金总和不能超过总预算 V。请计算在预算约束下能够获得的最大综合收益总分。",
    inputSpec:
      "第一行两个整数 N 和 V（1 ≤ N ≤ 200，0 ≤ V ≤ 10000）。\n接下来 N 行，每行两个正整数 cost_i 和 value_i（1 ≤ cost_i ≤ 10000，1 ≤ value_i ≤ 10^6）。",
    outputSpec: "输出一行一个整数，表示最大综合收益总分。",
    sampleInput: "4 10\n2 6\n5 10\n4 8\n3 7",
    sampleOutput: "23",
    hint: "切勿按“性价比（value/cost）”贪心！这是经典 0-1 背包问题，使用一维 DP 数组且内层容量逆序遍历即可达到 O(NV) 时间、O(V) 空间。",
    testCases: [
      {
        input: "4 10\n2 6\n5 10\n4 8\n3 7\n",
        expected: "23",
        hidden: false
      },
      {
        input: "2 5\n6 100\n8 200\n",
        expected: "0",
        hidden: false
      },
      {
        input: "3 6\n4 9\n3 6\n3 6\n",
        expected: "12",
        hidden: true
      },
      {
        input: "5 100\n10 50\n20 60\n30 120\n15 45\n25 80\n",
        expected: "355",
        hidden: true
      }
    ],
    starterCode: {
      python:
        "import sys\n\ndef solve():\n    data = sys.stdin.read().split()\n    if not data:\n        return\n    n = int(data[0])\n    v = int(data[1])\n    # 请在下方实现 0-1 背包动态规划\n    \n\nif __name__ == '__main__':\n    solve()\n",
      cpp:
        "#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n, v;\n    if (!(cin >> n >> v)) return 0;\n    // 请在下方实现 0-1 背包动态规划\n    \n    return 0;\n}\n",
      java:
        "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));\n        String first = br.readLine();\n        if (first == null) return;\n        StringTokenizer st = new StringTokenizer(first);\n        int n = Integer.parseInt(st.nextToken());\n        int v = Integer.parseInt(st.nextToken());\n        // 请在下方实现 0-1 背包动态规划\n        \n    }\n}\n",
      javascript:
        "const fs = require('fs');\n\nfunction solve(rawInput) {\n  const tokens = rawInput.trim().split(/\\s+/);\n  if (tokens.length < 2) return;\n  const n = Number(tokens[0]);\n  const v = Number(tokens[1]);\n  // 请在下方实现 0-1 背包动态规划\n  \n}\n\nsolve(fs.readFileSync(0, 'utf8'));\n"
    },
    solutions: {
      python:
        "import sys\n\ndef solve():\n    data = sys.stdin.read().split()\n    if not data:\n        return\n    n = int(data[0])\n    v = int(data[1])\n    dp = [0] * (v + 1)\n    idx = 2\n    for _ in range(n):\n        cost = int(data[idx])\n        val = int(data[idx + 1])\n        idx += 2\n        if cost > v:\n            continue\n        for j in range(v, cost - 1, -1):\n            cand = dp[j - cost] + val\n            if cand > dp[j]:\n                dp[j] = cand\n    print(dp[v])\n\nif __name__ == '__main__':\n    solve()\n",
      cpp:
        "#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n, v;\n    if (!(cin >> n >> v)) return 0;\n    vector<long long> dp(v + 1, 0);\n    for (int i = 0; i < n; ++i) {\n        int cost;\n        long long val;\n        cin >> cost >> val;\n        for (int j = v; j >= cost; --j) {\n            dp[j] = max(dp[j], dp[j - cost] + val);\n        }\n    }\n    cout << dp[v] << '\\n';\n    return 0;\n}\n",
      java:
        "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));\n        String first = br.readLine();\n        if (first == null) return;\n        StringTokenizer st = new StringTokenizer(first);\n        int n = Integer.parseInt(st.nextToken());\n        int v = Integer.parseInt(st.nextToken());\n        long[] dp = new long[v + 1];\n        for (int i = 0; i < n; i++) {\n            st = new StringTokenizer(br.readLine());\n            int cost = Integer.parseInt(st.nextToken());\n            long val = Long.parseLong(st.nextToken());\n            for (int j = v; j >= cost; j--) {\n                long cand = dp[j - cost] + val;\n                if (cand > dp[j]) dp[j] = cand;\n            }\n        }\n        System.out.println(dp[v]);\n    }\n}\n",
      javascript:
        "const fs = require('fs');\n\nfunction solve(rawInput) {\n  const tokens = rawInput.trim().split(/\\s+/);\n  if (tokens.length < 2) return;\n  const n = Number(tokens[0]);\n  const v = Number(tokens[1]);\n  const dp = new Array(v + 1).fill(0);\n  let idx = 2;\n  for (let i = 0; i < n; i++) {\n    const cost = Number(tokens[idx++]);\n    const val = Number(tokens[idx++]);\n    for (let j = v; j >= cost; j--) {\n      const cand = dp[j - cost] + val;\n      if (cand > dp[j]) dp[j] = cand;\n    }\n  }\n  console.log(dp[v]);\n}\n\nsolve(fs.readFileSync(0, 'utf8'));\n"
    },
    analysis:
      "状态定义：dp[j] 表示总预算不超过 j 时的最大收益。\n状态转移：对每个项目 (cost, val)，逆序遍历 j ∈ [V, cost]，更新 dp[j] = max(dp[j], dp[j - cost] + val)。\n时间复杂度：O(NV)；空间复杂度：O(V)。"
  },
  {
    id: "code-04",
    module: "coding",
    kind: "acm",
    title: "4. 智慧园区巡检机器人最短路径（BFS）",
    difficulty: "中等",
    score: 15,
    tags: ["广度优先搜索", "BFS", "队列", "最短路径"],
    timeLimit: "2500ms",
    description:
      "某智慧产业园部署了具身智能安保巡检机器人，园区平面被抽象为 R 行 C 列的二维网格：\n- 'S' 表示机器人起点（唯一）；\n- 'E' 表示目标巡检告警点（唯一）；\n- '.' 表示可通行通道；\n- '#' 表示障碍物或设备围栏，不可通行。\n\n机器人每次可向上、下、左、右四个相邻方向移动 1 格。请你计算机器人从起点 S 抵达终点 E 所需的最少移动步数；如果无法到达，则输出 -1。",
    inputSpec:
      "第一行两个整数 R 和 C（1 ≤ R, C ≤ 200）。\n接下来 R 行，每行一个长度为 C 的字符串，仅由 'S'、'E'、'.'、'#' 组成。",
    outputSpec: "输出一行一个整数，表示最短路径步数（不可达输出 -1）。",
    sampleInput: "4 5\nS..#.\n.#...\n.#.#.\n...#E",
    sampleOutput: "7",
    hint: "无权图最短路径标准解法是广度优先搜索（BFS），务必在“节点入队时”立即标记已访问，防止重复入队导致内存与时间爆炸。",
    testCases: [
      {
        input: "4 5\nS..#.\n.#...\n.#.#.\n...#E\n",
        expected: "7",
        hidden: false
      },
      {
        input: "3 3\nS#.\n##.\n..E\n",
        expected: "-1",
        hidden: false
      },
      {
        input: "5 5\nS...#\n###.#\nE...#\n.####\n.....\n",
        expected: "8",
        hidden: true
      },
      {
        input: "1 2\nSE\n",
        expected: "1",
        hidden: true
      }
    ],
    starterCode: {
      python:
        "import sys\nfrom collections import deque\n\ndef solve():\n    lines = [ln.strip() for ln in sys.stdin.read().splitlines() if ln.strip()]\n    if not lines:\n        return\n    r, c = map(int, lines[0].split())\n    grid = lines[1:1 + r]\n    # 请在下方实现网格 BFS 最短路径\n    \n\nif __name__ == '__main__':\n    solve()\n",
      cpp:
        "#include <iostream>\n#include <vector>\n#include <string>\n#include <queue>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int r, c;\n    if (!(cin >> r >> c)) return 0;\n    vector<string> grid(r);\n    for (int i = 0; i < r; ++i) cin >> grid[i];\n    // 请在下方实现网格 BFS 最短路径\n    \n    return 0;\n}\n",
      java:
        "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));\n        String first = br.readLine();\n        if (first == null) return;\n        StringTokenizer st = new StringTokenizer(first);\n        int r = Integer.parseInt(st.nextToken());\n        int c = Integer.parseInt(st.nextToken());\n        char[][] grid = new char[r][];\n        for (int i = 0; i < r; i++) grid[i] = br.readLine().trim().toCharArray();\n        // 请在下方实现网格 BFS 最短路径\n        \n    }\n}\n",
      javascript:
        "const fs = require('fs');\n\nfunction solve(rawInput) {\n  const lines = rawInput.trim().split(/\\r?\\n/).filter(Boolean);\n  if (!lines.length) return;\n  const [r, c] = lines[0].trim().split(/\\s+/).map(Number);\n  const grid = lines.slice(1, 1 + r).map(s => s.trim());\n  // 请在下方实现网格 BFS 最短路径\n  \n}\n\nsolve(fs.readFileSync(0, 'utf8'));\n"
    },
    solutions: {
      python:
        "import sys\nfrom collections import deque\n\ndef solve():\n    lines = [ln.strip() for ln in sys.stdin.read().splitlines() if ln.strip()]\n    if not lines:\n        return\n    r, c = map(int, lines[0].split())\n    grid = lines[1:1 + r]\n    sr = sc = -1\n    for i in range(r):\n        for j in range(c):\n            if grid[i][j] == 'S':\n                sr, sc = i, j\n                break\n    q = deque([(sr, sc, 0)])\n    vis = [[False] * c for _ in range(r)]\n    vis[sr][sc] = True\n    dirs = [(-1, 0), (1, 0), (0, -1), (0, 1)]\n    while q:\n        x, y, d = q.popleft()\n        if grid[x][y] == 'E':\n            print(d)\n            return\n        for dx, dy in dirs:\n            nx, ny = x + dx, y + dy\n            if 0 <= nx < r and 0 <= ny < c and not vis[nx][ny] and grid[nx][ny] != '#':\n                vis[nx][ny] = True\n                q.append((nx, ny, d + 1))\n    print(-1)\n\nif __name__ == '__main__':\n    solve()\n",
      cpp:
        "#include <iostream>\n#include <vector>\n#include <string>\n#include <queue>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int r, c;\n    if (!(cin >> r >> c)) return 0;\n    vector<string> grid(r);\n    int sr = 0, sc = 0;\n    for (int i = 0; i < r; ++i) {\n        cin >> grid[i];\n        for (int j = 0; j < c; ++j) {\n            if (grid[i][j] == 'S') { sr = i; sc = j; }\n        }\n    }\n    vector<vector<int>> dist(r, vector<int>(c, -1));\n    queue<pair<int, int>> q;\n    dist[sr][sc] = 0;\n    q.push({sr, sc});\n    int dx[4] = {-1, 1, 0, 0}, dy[4] = {0, 0, -1, 1};\n    while (!q.empty()) {\n        auto [x, y] = q.front();\n        q.pop();\n        if (grid[x][y] == 'E') {\n            cout << dist[x][y] << '\\n';\n            return 0;\n        }\n        for (int k = 0; k < 4; ++k) {\n            int nx = x + dx[k], ny = y + dy[k];\n            if (nx >= 0 && nx < r && ny >= 0 && ny < c && dist[nx][ny] == -1 && grid[nx][ny] != '#') {\n                dist[nx][ny] = dist[x][y] + 1;\n                q.push({nx, ny});\n            }\n        }\n    }\n    cout << -1 << '\\n';\n    return 0;\n}\n",
      java:
        "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));\n        String first = br.readLine();\n        if (first == null) return;\n        StringTokenizer st = new StringTokenizer(first);\n        int r = Integer.parseInt(st.nextToken());\n        int c = Integer.parseInt(st.nextToken());\n        char[][] grid = new char[r][];\n        int sr = 0, sc = 0;\n        for (int i = 0; i < r; i++) {\n            grid[i] = br.readLine().trim().toCharArray();\n            for (int j = 0; j < c; j++) {\n                if (grid[i][j] == 'S') { sr = i; sc = j; }\n            }\n        }\n        int[][] dist = new int[r][c];\n        for (int[] row : dist) Arrays.fill(row, -1);\n        ArrayDeque<int[]> q = new ArrayDeque<>();\n        dist[sr][sc] = 0;\n        q.offer(new int[]{sr, sc});\n        int[] dx = {-1, 1, 0, 0}, dy = {0, 0, -1, 1};\n        while (!q.isEmpty()) {\n            int[] cur = q.poll();\n            int x = cur[0], y = cur[1];\n            if (grid[x][y] == 'E') {\n                System.out.println(dist[x][y]);\n                return;\n            }\n            for (int k = 0; k < 4; k++) {\n                int nx = x + dx[k], ny = y + dy[k];\n                if (nx >= 0 && nx < r && ny >= 0 && ny < c && dist[nx][ny] == -1 && grid[nx][ny] != '#') {\n                    dist[nx][ny] = dist[x][y] + 1;\n                    q.offer(new int[]{nx, ny});\n                }\n            }\n        }\n        System.out.println(-1);\n    }\n}\n",
      javascript:
        "const fs = require('fs');\n\nfunction solve(rawInput) {\n  const lines = rawInput.trim().split(/\\r?\\n/).filter(Boolean);\n  if (!lines.length) return;\n  const [r, c] = lines[0].trim().split(/\\s+/).map(Number);\n  const grid = lines.slice(1, 1 + r).map(s => s.trim());\n  let sr = 0, sc = 0;\n  for (let i = 0; i < r; i++) {\n    for (let j = 0; j < c; j++) {\n      if (grid[i][j] === 'S') { sr = i; sc = j; }\n    }\n  }\n  const dist = Array.from({ length: r }, () => new Int32Array(c).fill(-1));\n  const qx = [sr], qy = [sc];\n  let head = 0;\n  dist[sr][sc] = 0;\n  const dx = [-1, 1, 0, 0], dy = [0, 0, -1, 1];\n  while (head < qx.length) {\n    const x = qx[head], y = qy[head++];\n    if (grid[x][y] === 'E') {\n      console.log(dist[x][y]);\n      return;\n    }\n    for (let k = 0; k < 4; k++) {\n      const nx = x + dx[k], ny = y + dy[k];\n      if (nx >= 0 && nx < r && ny >= 0 && ny < c && dist[nx][ny] === -1 && grid[nx][ny] !== '#') {\n        dist[nx][ny] = dist[x][y] + 1;\n        qx.push(nx);\n        qy.push(ny);\n      }\n    }\n  }\n  console.log(-1);\n}\n\nsolve(fs.readFileSync(0, 'utf8'));\n"
    },
    analysis:
      "核心思路：从 S 出发做标准队列 BFS，按步数层序扩张，首次出队遇到 E 时的步数即为全局最短步数。\n时间复杂度：O(R × C)；空间复杂度：O(R × C)。"
  },
  {
    id: "code-05",
    module: "coding",
    kind: "acm",
    title: "5. 数据中台低延迟最长稳定运行窗口（滑动窗口）",
    difficulty: "中等",
    score: 15,
    tags: ["双指针", "滑动窗口", "O(n)优化"],
    timeLimit: "2500ms",
    description:
      "企业数据中台监控系统每秒采集一次核心 API 接口的响应耗时（正整数，单位：毫秒），形成长度为 N 的时间序列 a_1, a_2, ..., a_N。\n\n若某一段连续时间窗口内所有请求的累计总耗时不超过告警阈值 K，则称该时间窗口为“稳定窗口”。请你找出最长的稳定窗口包含多少秒（即元素个数）；若不存在任何满足条件的窗口，则输出 0。",
    inputSpec:
      "第一行两个整数 N 和 K（1 ≤ N ≤ 200000，0 ≤ K ≤ 10^14）。\n第二行 N 个正整数 a_1, a_2, ..., a_N（1 ≤ a_i ≤ 10^9）。",
    outputSpec: "输出一行一个整数，表示最长连续稳定窗口的长度。",
    sampleInput: "6 10\n3 1 2 7 4 2",
    sampleOutput: "3",
    hint: "由于所有 a_i 均为正整数，窗口和随右端点右移单调递增、随左端点右移单调递减，可用同向双指针（滑动窗口）在 O(N) 时间内求解，切忌 O(N²) 暴力枚举。",
    testCases: [
      {
        input: "6 10\n3 1 2 7 4 2\n",
        expected: "3",
        hidden: false
      },
      {
        input: "4 3\n5 4 6 8\n",
        expected: "0",
        hidden: false
      },
      {
        input: "4 10000000000\n1000000000 1000000000 1000000000 1000000000\n",
        expected: "4",
        hidden: true
      },
      {
        input: "8 8\n2 2 2 2 1 1 1 1\n",
        expected: "6",
        hidden: true
      }
    ],
    starterCode: {
      python:
        "import sys\n\ndef solve():\n    data = sys.stdin.read().split()\n    if not data:\n        return\n    n = int(data[0])\n    k = int(data[1])\n    arr = [int(x) for x in data[2:2 + n]]\n    # 请在下方实现 O(N) 滑动窗口\n    \n\nif __name__ == '__main__':\n    solve()\n",
      cpp:
        "#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n;\n    long long k;\n    if (!(cin >> n >> k)) return 0;\n    vector<long long> a(n);\n    for (int i = 0; i < n; ++i) cin >> a[i];\n    // 请在下方实现 O(N) 滑动窗口\n    \n    return 0;\n}\n",
      java:
        "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));\n        String first = br.readLine();\n        if (first == null) return;\n        StringTokenizer st = new StringTokenizer(first);\n        int n = Integer.parseInt(st.nextToken());\n        long k = Long.parseLong(st.nextToken());\n        long[] a = new long[n];\n        st = new StringTokenizer(br.readLine());\n        for (int i = 0; i < n; i++) a[i] = Long.parseLong(st.nextToken());\n        // 请在下方实现 O(N) 滑动窗口\n        \n    }\n}\n",
      javascript:
        "const fs = require('fs');\n\nfunction solve(rawInput) {\n  const tokens = rawInput.trim().split(/\\s+/);\n  if (tokens.length < 2) return;\n  const n = Number(tokens[0]);\n  const k = Number(tokens[1]);\n  const a = [];\n  for (let i = 0; i < n; i++) a.push(Number(tokens[2 + i]));\n  // 请在下方实现 O(N) 滑动窗口\n  \n}\n\nsolve(fs.readFileSync(0, 'utf8'));\n"
    },
    solutions: {
      python:
        "import sys\n\ndef solve():\n    data = sys.stdin.read().split()\n    if not data:\n        return\n    n = int(data[0])\n    k = int(data[1])\n    arr = [int(x) for x in data[2:2 + n]]\n    left = 0\n    cur_sum = 0\n    ans = 0\n    for right in range(n):\n        cur_sum += arr[right]\n        while cur_sum > k and left <= right:\n            cur_sum -= arr[left]\n            left += 1\n        if right - left + 1 > ans:\n            ans = right - left + 1\n    print(ans)\n\nif __name__ == '__main__':\n    solve()\n",
      cpp:
        "#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n;\n    long long k;\n    if (!(cin >> n >> k)) return 0;\n    vector<long long> a(n);\n    for (int i = 0; i < n; ++i) cin >> a[i];\n    int left = 0, ans = 0;\n    long long cur = 0;\n    for (int right = 0; right < n; ++right) {\n        cur += a[right];\n        while (cur > k && left <= right) {\n            cur -= a[left++];\n        }\n        ans = max(ans, right - left + 1);\n    }\n    cout << ans << '\\n';\n    return 0;\n}\n",
      java:
        "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));\n        String first = br.readLine();\n        if (first == null) return;\n        StringTokenizer st = new StringTokenizer(first);\n        int n = Integer.parseInt(st.nextToken());\n        long k = Long.parseLong(st.nextToken());\n        long[] a = new long[n];\n        st = new StringTokenizer(br.readLine());\n        for (int i = 0; i < n; i++) a[i] = Long.parseLong(st.nextToken());\n        int left = 0, ans = 0;\n        long cur = 0;\n        for (int right = 0; right < n; right++) {\n            cur += a[right];\n            while (cur > k && left <= right) {\n                cur -= a[left++];\n            }\n            if (right - left + 1 > ans) ans = right - left + 1;\n        }\n        System.out.println(ans);\n    }\n}\n",
      javascript:
        "const fs = require('fs');\n\nfunction solve(rawInput) {\n  const tokens = rawInput.trim().split(/\\s+/);\n  if (tokens.length < 2) return;\n  const n = Number(tokens[0]);\n  const k = Number(tokens[1]);\n  const a = [];\n  for (let i = 0; i < n; i++) a.push(Number(tokens[2 + i]));\n  let left = 0, cur = 0, ans = 0;\n  for (let right = 0; right < n; right++) {\n    cur += a[right];\n    while (cur > k && left <= right) {\n      cur -= a[left++];\n    }\n    if (right - left + 1 > ans) ans = right - left + 1;\n  }\n  console.log(ans);\n}\n\nsolve(fs.readFileSync(0, 'utf8'));\n"
    },
    analysis:
      "核心思路：维护区间 [left, right] 的窗口和 cur。每次右移 right 加入 a[right]，若 cur > K 则不断右移 left 直到 cur ≤ K，并用 right - left + 1 更新答案。\n时间复杂度：O(N)（左右指针各最多移动 N 次）；空间复杂度：O(1)（不含输入数组）。"
  },
  {
    id: "code-06",
    module: "coding",
    kind: "acm",
    title: "6. 系统配置文件括号匹配与最大嵌套深度校验（栈）",
    difficulty: "简单-中等",
    score: 10,
    tags: ["栈", "字符串模拟", "括号匹配", "上线前校验"],
    timeLimit: "2500ms",
    description:
      "某核心业务系统上线发布前，CI/CD 流水线需要对配置表达式字符串进行语法预检。表达式中可能包含圆括号 ()、方括号 []、花括号 {} 以及其他普通字符（字母、数字、运算符等，忽略非括号字符）。\n\n请你使用栈（Stack）校验该字符串中的所有括号是否完全正确配对闭合：\n- 如果所有括号合法闭合，输出括号嵌套的最大深度（若字符串中不含任何括号，深度为 0）；\n- 如果存在左/右括号类型不匹配、多余右括号或结束时仍有未闭合左括号，输出 -1。",
    inputSpec:
      "输入一行非空字符串 S（1 ≤ |S| ≤ 100000），可能包含括号与普通可见字符（不含换行）。",
    outputSpec:
      "输出一行一个整数：合法时输出最大嵌套深度，非法时输出 -1。",
    sampleInput: "a+(b*[c-{d/e}])+f()",
    sampleOutput: "3",
    hint: "遇到左括号 ( [ { 入栈并更新 maxDepth = max(maxDepth, stack.size())；遇到右括号 ) ] } 时检查栈是否非空且栈顶匹配；扫描完毕后务必检查栈是否为空（防遗漏未闭合左括号）。",
    testCases: [
      {
        input: "a+(b*[c-{d/e}])+f()\n",
        expected: "3",
        hidden: false
      },
      {
        input: "({[)]}\n",
        expected: "-1",
        hidden: false
      },
      {
        input: "hello_world_2027\n",
        expected: "0",
        hidden: true
      },
      {
        input: "((([\n",
        expected: "-1",
        hidden: true
      },
      {
        input: "]()\n",
        expected: "-1",
        hidden: true
      }
    ],
    starterCode: {
      python:
        "import sys\n\ndef solve():\n    s = sys.stdin.readline().rstrip('\\r\\n')\n    # 请使用栈校验括号合法性并统计最大嵌套深度\n    \n\nif __name__ == '__main__':\n    solve()\n",
      cpp:
        "#include <iostream>\n#include <string>\n#include <stack>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    string s;\n    if (!getline(cin, s)) return 0;\n    // 请使用栈校验括号合法性并统计最大嵌套深度\n    \n    return 0;\n}\n",
      java:
        "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));\n        String s = br.readLine();\n        if (s == null) return;\n        // 请使用栈（ArrayDeque）校验括号合法性并统计最大嵌套深度\n        \n    }\n}\n",
      javascript:
        "const fs = require('fs');\n\nfunction solve(rawInput) {\n  const s = rawInput.replace(/\\r?\\n$/, '');\n  // 请使用栈校验括号合法性并统计最大嵌套深度\n  \n}\n\nsolve(fs.readFileSync(0, 'utf8'));\n"
    },
    solutions: {
      python:
        "import sys\n\ndef solve():\n    s = sys.stdin.readline().rstrip('\\r\\n')\n    pairs = {')': '(', ']': '[', '}': '{'}\n    stack = []\n    max_depth = 0\n    for ch in s:\n        if ch in '([{':\n            stack.append(ch)\n            if len(stack) > max_depth:\n                max_depth = len(stack)\n        elif ch in pairs:\n            if not stack or stack[-1] != pairs[ch]:\n                print(-1)\n                return\n            stack.pop()\n    print(max_depth if not stack else -1)\n\nif __name__ == '__main__':\n    solve()\n",
      cpp:
        "#include <iostream>\n#include <string>\n#include <stack>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    string s;\n    if (!getline(cin, s)) return 0;\n    stack<char> st;\n    int maxDepth = 0;\n    for (char c : s) {\n        if (c == '(' || c == '[' || c == '{') {\n            st.push(c);\n            maxDepth = max(maxDepth, (int)st.size());\n        } else if (c == ')' || c == ']' || c == '}') {\n            if (st.empty()) { cout << -1 << '\\n'; return 0; }\n            char t = st.top();\n            if ((c == ')' && t != '(') || (c == ']' && t != '[') || (c == '}' && t != '{')) {\n                cout << -1 << '\\n';\n                return 0;\n            }\n            st.pop();\n        }\n    }\n    cout << (st.empty() ? maxDepth : -1) << '\\n';\n    return 0;\n}\n",
      java:
        "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));\n        String s = br.readLine();\n        if (s == null) return;\n        Deque<Character> stack = new ArrayDeque<>();\n        int maxDepth = 0;\n        for (int i = 0; i < s.length(); i++) {\n            char c = s.charAt(i);\n            if (c == '(' || c == '[' || c == '{') {\n                stack.push(c);\n                if (stack.size() > maxDepth) maxDepth = stack.size();\n            } else if (c == ')' || c == ']' || c == '}') {\n                if (stack.isEmpty()) {\n                    System.out.println(-1);\n                    return;\n                }\n                char top = stack.peek();\n                if ((c == ')' && top != '(') || (c == ']' && top != '[') || (c == '}' && top != '{')) {\n                    System.out.println(-1);\n                    return;\n                }\n                stack.pop();\n            }\n        }\n        System.out.println(stack.isEmpty() ? maxDepth : -1);\n    }\n}\n",
      javascript:
        "const fs = require('fs');\n\nfunction solve(rawInput) {\n  const s = rawInput.replace(/\\r?\\n$/, '');\n  const pairs = { ')': '(', ']': '[', '}': '{' };\n  const stack = [];\n  let maxDepth = 0;\n  for (const ch of s) {\n    if (ch === '(' || ch === '[' || ch === '{') {\n      stack.push(ch);\n      if (stack.length > maxDepth) maxDepth = stack.length;\n    } else if (pairs[ch]) {\n      if (stack.length === 0 || stack[stack.length - 1] !== pairs[ch]) {\n        console.log(-1);\n        return;\n      }\n      stack.pop();\n    }\n  }\n  console.log(stack.length === 0 ? maxDepth : -1);\n}\n\nsolve(fs.readFileSync(0, 'utf8'));\n"
    },
    analysis:
      "核心思路：利用栈“先入后出（LIFO）”特性，左括号入栈并记录历史最大栈深度，右括号与栈顶比对弹栈；最后判空确保无残留左括号。\n时间复杂度：O(|S|)；空间复杂度：O(|S|)。Java 推荐使用 ArrayDeque 替代遗留的 Stack 类。"
  },

  // ==================== SQL 实时执行判题 (2题) ====================
  {
    id: "sql-01",
    module: "coding",
    kind: "sql",
    title: "SQL-1. 控股子公司 2026 年数字化项目预算与交付率统计",
    difficulty: "中等",
    score: 10,
    tags: ["SQL", "JOIN", "GROUP BY", "HAVING", "条件聚合"],
    description:
      "集团数字化运营看板需要汇总各控股子公司在 2026 年立项的数字化转型项目执行情况。\n\n请你编写一条 SQL 查询语句，统计 **2026 年** 各子公司的：\n- sub_name：子公司名称\n- total_budget：2026 年项目总预算（万元）\n- completed_cnt：状态为 'COMPLETED' 的已完成项目数\n- completion_rate：项目完成率百分比（已完成数 / 2026 年总项目数 × 100，保留 1 位小数，使用 ROUND(100.0 * ..., 1)）\n\n仅返回 2026 年总预算 **严格大于 500** 万元的子公司，结果按 total_budget 降序排列，若相同按 sub_name 升序排列。",
    schemaDoc:
      "表 1: subsidiaries (sub_id INT, sub_name TEXT, sector TEXT)\n表 2: digital_projects (proj_id INT, sub_id INT, proj_name TEXT, budget_wan INT, status TEXT, year INT)\n注：status 取值为 'COMPLETED' | 'IN_PROGRESS' | 'PLANNED'。",
    schemaSql: `
CREATE TABLE subsidiaries (
  sub_id INT PRIMARY KEY,
  sub_name TEXT NOT NULL,
  sector TEXT NOT NULL
);
CREATE TABLE digital_projects (
  proj_id INT PRIMARY KEY,
  sub_id INT NOT NULL,
  proj_name TEXT NOT NULL,
  budget_wan INT NOT NULL,
  status TEXT NOT NULL,
  year INT NOT NULL
);
INSERT INTO subsidiaries VALUES
  (1, '亚普股份', '汽车零部件'),
  (2, '国投智能', '网安与AI'),
  (3, '神州高铁', '轨交运维'),
  (4, '赢双科技', '具身智能'),
  (5, '波林新材', '先进材料');
INSERT INTO digital_projects VALUES
  (101, 1, '全球MES产线升级', 420, 'COMPLETED', 2026),
  (102, 1, '储能热管理PLM协同', 380, 'COMPLETED', 2026),
  (103, 1, '主数据MDM治理', 200, 'IN_PROGRESS', 2026),
  (104, 1, '老厂区旧系统迁移', 500, 'COMPLETED', 2025),
  (201, 2, '天擎安全大模型V3', 650, 'COMPLETED', 2026),
  (202, 2, '异构数据治理平台', 350, 'IN_PROGRESS', 2026),
  (301, 3, '空心轴探伤AI检测', 320, 'COMPLETED', 2026),
  (302, 3, '轨交数字孪生底座', 280, 'PLANNED', 2026),
  (401, 4, '关节模组数字工厂', 450, 'COMPLETED', 2026),
  (501, 5, '车间能耗IoT采集', 180, 'COMPLETED', 2026);
`,
    starterSql:
      "-- 请在下方编写 SQLite 兼容的标准 SELECT 查询\nSELECT\n  s.sub_name,\n  SUM(p.budget_wan) AS total_budget\nFROM subsidiaries s\nJOIN digital_projects p ON s.sub_id = p.sub_id\n-- 补全 WHERE / GROUP BY / HAVING / ORDER BY ...\n;",
    expectedSql: `
SELECT
  s.sub_name,
  SUM(p.budget_wan) AS total_budget,
  SUM(CASE WHEN p.status = 'COMPLETED' THEN 1 ELSE 0 END) AS completed_cnt,
  ROUND(100.0 * SUM(CASE WHEN p.status = 'COMPLETED' THEN 1 ELSE 0 END) / COUNT(p.proj_id), 1) AS completion_rate
FROM subsidiaries s
JOIN digital_projects p ON s.sub_id = p.sub_id
WHERE p.year = 2026
GROUP BY s.sub_id, s.sub_name
HAVING SUM(p.budget_wan) > 500
ORDER BY total_budget DESC, s.sub_name ASC;
`,
    analysis:
      "核心考点：1. 先通过 WHERE p.year = 2026 过滤年度（排除 2025 年历史项目）；2. 使用 SUM(CASE WHEN status = 'COMPLETED' THEN 1 ELSE 0 END) 做条件计数；3. 用 100.0 避免整数除法截断；4. 聚合后过滤必须用 HAVING 而非 WHERE。"
  },
  {
    id: "sql-02",
    module: "coding",
    kind: "sql",
    title: "SQL-2. 各战略性新兴板块产值增速 Top-2 项目（窗口函数）",
    difficulty: "中等",
    score: 10,
    tags: ["SQL", "窗口函数", "RANK()", "CTE"],
    description:
      "投后运营评估需要从各战略性新兴产业板块中，筛选出年度产值同比增速排名前 2 位的标杆项目。\n\n请你编写一条 SQL 查询语句，使用窗口函数 RANK() OVER (PARTITION BY sector ORDER BY growth_rate DESC) 计算每个板块内各项目的增速排名 rk，筛选出 rk ≤ 2 的所有项目。\n返回字段：sector, proj_name, growth_rate, rk，并按 sector 升序、rk 升序、proj_name 升序排列。",
    schemaDoc:
      "表名: sector_projects (proj_id INT, sector TEXT, proj_name TEXT, growth_rate REAL)",
    schemaSql: `
CREATE TABLE sector_projects (
  proj_id INT PRIMARY KEY,
  sector TEXT NOT NULL,
  proj_name TEXT NOT NULL,
  growth_rate REAL NOT NULL
);
INSERT INTO sector_projects VALUES
  (1, '先进制造', '新能源热管理产线', 38.5),
  (2, '先进制造', '车载储氢瓶自动化线', 42.0),
  (3, '先进制造', '传统燃油箱技改', 12.0),
  (4, '先进制造', '精密注塑数字车间', 38.5),
  (5, '数字科技', '政企大模型安全底座', 55.2),
  (6, '数字科技', '电子取证云平台', 29.8),
  (7, '数字科技', 'AI安保巡检机器人', 46.5),
  (8, '新材料', '航空陶瓷基复材', 34.0),
  (9, '新材料', '生物基环保纤维', 27.4);
`,
    starterSql:
      "-- 请使用 CTE 或子查询配合 RANK() 窗口函数完成查询\nWITH ranked AS (\n  SELECT\n    sector,\n    proj_name,\n    growth_rate,\n    RANK() OVER (PARTITION BY sector ORDER BY growth_rate DESC) AS rk\n  FROM sector_projects\n)\nSELECT sector, proj_name, growth_rate, rk\nFROM ranked\n-- 请补全筛选与排序条件\n;",
    expectedSql: `
WITH ranked AS (
  SELECT
    sector,
    proj_name,
    growth_rate,
    RANK() OVER (PARTITION BY sector ORDER BY growth_rate DESC) AS rk
  FROM sector_projects
)
SELECT sector, proj_name, growth_rate, rk
FROM ranked
WHERE rk <= 2
ORDER BY sector ASC, rk ASC, proj_name ASC;
`,
    analysis:
      "核心考点：SQL 窗口函数（RANK / DENSE_RANK / ROW_NUMBER）是央企数字化运营岗与数据分析岗笔试的高频压轴 SQL 题。注意窗口函数不能直接写在 WHERE 子句中，必须包一层 CTE（WITH）或派生表后再做 WHERE rk <= 2 过滤。"
  }
];
