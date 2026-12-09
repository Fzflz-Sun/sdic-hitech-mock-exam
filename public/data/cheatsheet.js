// 国投高新 2027届校招（运营管理岗·数字化转型方向）考前速查宝典

window.CHEATSHEET_SECTIONS = [
  {
    id: "sdic-profile",
    title: "一、国投集团与国投高新核心考点速记",
    html: `
      <div class="cs-grid">
        <div class="cs-card">
          <h4>国投集团（SDIC）基本盘</h4>
          <ul>
            <li><strong>成立时间</strong>：1995 年 5 月，中央直接管理的国有重要骨干企业。</li>
            <li><strong>试点改革</strong>：<strong>2014 年</strong>入选国务院国资委首批国有资本投资公司改革试点，2022 年正式转为国有资本投资公司。</li>
            <li><strong>四大业务板块</strong>：<strong>能源产业、数字/科技、民生健康、产业金融</strong>。</li>
            <li><strong>招聘/考试系统</strong>：旗下国投人力自主运营“国聘”与<strong>国考云</strong>在线考试系统。</li>
          </ul>
        </div>
        <div class="cs-card">
          <h4>国投高新战略与企业文化</h4>
          <ul>
            <li><strong>历史沿革</strong>：成立于 1988 年，2010 年并入国投集团，2019 年完成股权多元化改革。</li>
            <li><strong>核心定位</strong>：国投集团<strong>前瞻性战略性新兴产业投资平台</strong>与<strong>先进制造产业发展平台</strong>。</li>
            <li><strong>运作模式</strong>：“<strong>控股直投 + 基金投资</strong>”双轮驱动，当好长期资本与“<strong>耐心资本</strong>”。</li>
            <li><strong>核心价值观</strong>：<strong>创新、专业、稳健、人本</strong>。</li>
          </ul>
        </div>
        <div class="cs-card">
          <h4>核心控股与生态企业矩阵</h4>
          <ul>
            <li><strong>亚普股份（603013.SH）</strong>：全球领先汽车燃料系统，拓展车载氢系统、储能与热管理。</li>
            <li><strong>国投智能（300188.SZ，原美亚柏科）</strong>：电子数据取证龙头、网安/大模型与具身智能安保国家队。</li>
            <li><strong>神州高铁 / 新联铁</strong>：轨道交通智能检测与运维装备（空心车轴超声波探伤机等单项冠军）。</li>
            <li><strong>赢双科技</strong>：旋转变压器及具身智能一体化关节模组（2026 世界机器人大会重点展示）。</li>
            <li><strong>新材料与航空航天</strong>：东方蓝天钛金、西安鑫垚（陶瓷基复材）、合肥波林等。</li>
            <li><strong>基金矩阵</strong>：国投创业、国投创新、国投创合、国投创益、海峡汇富等。</li>
          </ul>
        </div>
        <div class="cs-card">
          <h4>运营管理（数字化转型方向）高频专业词</h4>
          <ul>
            <li><strong>系统架构</strong>：ERP（企业计划）、MES（车间执行）、PLM（产品生命周期）、SCADA（数据采集监控）、MDM（主数据管理）、BI（商业智能）。</li>
            <li><strong>数据底座</strong>：数据治理（DAMA）、湖仓一体（Lakehouse）、业财一体化、数据血缘、数据分类分级（国家核心数据）。</li>
            <li><strong>运营与 AI</strong>：BPMN 2.0 流程建模、精益运营 OEE = 时间开动率 × 性能开动率 × 合格品率、数字孪生、预测性维护（PdM）、私有化部署 + RAG 防幻觉。</li>
          </ul>
        </div>
      </div>
    `
  },
  {
    id: "algo-formulas",
    title: "二、计算机算法与 408 高频公式速查表",
    html: `
      <table class="cs-table">
        <thead>
          <tr><th>排序算法</th><th>平均时间</th><th>最坏时间</th><th>空间复杂度</th><th>稳定性</th><th>关键考点</th></tr>
        </thead>
        <tbody>
          <tr><td>冒泡 / 直接插入</td><td>O(n²)</td><td>O(n²)</td><td>O(1)</td><td>稳定</td><td>基本有序时插入排序可达 O(n)</td></tr>
          <tr><td>简单选择</td><td>O(n²)</td><td>O(n²)</td><td>O(1)</td><td>不稳定</td><td>每趟确定 1 个元素最终位置</td></tr>
          <tr><td>希尔排序</td><td>O(n^1.3)</td><td>O(n²)</td><td>O(1)</td><td>不稳定</td><td>分组插入排序，增量递减至 1</td></tr>
          <tr><td>快速排序</td><td>O(n log n)</td><td>O(n²)</td><td>O(log n)~O(n)</td><td>不稳定</td><td>已有序+固定首 pivot 退化为 O(n²)</td></tr>
          <tr><td>归并排序</td><td>O(n log n)</td><td>O(n log n)</td><td>O(n)</td><td>稳定</td><td>最稳健的 O(n log n) 稳定排序</td></tr>
          <tr><td>堆排序</td><td>O(n log n)</td><td>O(n log n)</td><td>O(1)</td><td>不稳定</td><td>建堆 O(n)，适合 Top-K 问题</td></tr>
        </tbody>
      </table>
      <div class="cs-grid" style="margin-top:14px;">
        <div class="cs-card">
          <h4>高频必背公式</h4>
          <ul>
            <li><strong>循环队列元素数</strong>：<code>(rear - front + M) % M</code></li>
            <li><strong>二叉树节点关系</strong>：<code>n0 = n2 + 1</code>；完全二叉树 <code>n</code> 节点叶子数为 <code>⌊(n+1)/2⌋</code></li>
            <li><strong>折半查找最多比较次数</strong>：<code>⌊log2(n)⌋ + 1</code></li>
            <li><strong>0-1 背包 vs 完全背包</strong>：0-1 背包容量<strong>逆序</strong>，完全背包容量<strong>正序</strong></li>
            <li><strong>图论算法</strong>：无权最短路 BFS；非负权最短路 Dijkstra；负权/检环 Bellman-Ford；全源 Floyd O(V³)；DAG 无环 ⇔ 存在完整拓扑序</li>
          </ul>
        </div>
        <div class="cs-card">
          <h4>OS / 计网 / 数据库秒杀口诀</h4>
          <ul>
            <li><strong>死锁四条件</strong>：互斥、请求与保持、不可剥夺、循环等待（银行家算法=死锁避免；不安全状态≠已死锁）</li>
            <li><strong>TCP 四次挥手</strong>：主动关闭方 <code>TIME_WAIT</code> 等 2MSL（重传末 ACK + 消逝旧报文）</li>
            <li><strong>InnoDB 索引</strong>：B+ 树矮胖+叶子链表利范围查；联合索引遇范围查询（&gt; / &lt;）右侧列失效</li>
            <li><strong>事务隔离</strong>：RU（脏/不可重/幻）→ RC（不可重/幻）→ RR（MySQL MVCC+间隙锁防幻）→ Serializable</li>
          </ul>
        </div>
      </div>
    `
  },
  {
    id: "acm-templates",
    title: "三、国考云 ACM 模式标准输入输出模板",
    html: `
      <div class="cs-code-tabs">
        <div class="cs-code-block">
          <div class="cs-code-head"><span>Python 3（推荐：开发快、防超时用 sys.stdin.read）</span></div>
          <pre><code>import sys

def solve():
    data = sys.stdin.read().split()
    if not data:
        return
    it = iter(data)
    n = int(next(it))
    arr = [int(next(it)) for _ in range(n)]
    # 核心逻辑...
    print(sum(arr))

if __name__ == '__main__':
    solve()</code></pre>
        </div>
        <div class="cs-code-block">
          <div class="cs-code-head"><span>C++ 17（关闭同步流加速 cin/cout）</span></div>
          <pre><code>#include &lt;bits/stdc++.h&gt;
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    while (cin &gt;&gt; n) {
        vector&lt;long long&gt; a(n);
        for (int i = 0; i &lt; n; ++i) cin &gt;&gt; a[i];
        // 核心逻辑...
    }
    return 0;
}</code></pre>
        </div>
        <div class="cs-code-block">
          <div class="cs-code-head"><span>Java（大输入用 BufferedReader，主类必须叫 public class Main）</span></div>
          <pre><code>import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        String line;
        while ((line = br.readLine()) != null) {
            if (line.trim().isEmpty()) continue;
            StringTokenizer st = new StringTokenizer(line);
            int n = Integer.parseInt(st.nextToken());
            // 核心逻辑...
        }
    }
}</code></pre>
        </div>
      </div>
    `
  },
  {
    id: "exam-checklist",
    title: "四、12月11日 14:00-16:00 国考云笔试考前检查清单",
    html: `
      <div class="cs-checklist">
        <label><input type="checkbox" /> <strong>考前 24 小时完成客户端安装与设备测试</strong>：下载安装国考云电脑客户端，完成人脸身份核验、麦克风/摄像头/录屏权限授权（macOS 需提前在“系统设置 → 隐私与安全性 → 屏幕录制”中勾选客户端并重启！）。</label>
        <label><input type="checkbox" /> <strong>三机位监控准备</strong>：主摄像头正面居中 + 手机副机位架设于侧后方 45° 俯拍双手、桌面与电脑屏幕，手机开飞行模式连 Wi-Fi（或关闭来电弹窗）并接通充电线防止关机。</label>
        <label><input type="checkbox" /> <strong>清理多屏与后台软件</strong>：拔掉外接显示器（严禁双屏），彻底退出微信/QQ/钉钉/远程桌面/录屏软件/翻译划词插件，避免弹窗触发系统防切屏失焦警告。</label>
        <label><input type="checkbox" /> <strong>纸笔与证件</strong>：提前备好身份证原件、空白草稿纸（1-2 张）和中性笔；禁止佩戴耳机，桌面保持整洁无书本资料。</label>
        <label><input type="checkbox" /> <strong>120 分钟时间分配策略</strong>：客观题（行测+计算机+数字化+国投常识）控制在 55–65 分钟内速战速决，卡壳超 90 秒立刻“标记”跳过；留足 35–40 分钟攻克编程/SQL 题（先写暴力拿部分分，再优化拿满 AC）；最后 15–20 分钟完成主观论述并复查标记题。</label>
      </div>
    `
  }
];
