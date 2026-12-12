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
  },
  {
    id: "arch-pm-cheatsheet",
    title: "五、Spring 原理、高可用架构与 IT 项目管理速查",
    html: `
      <div class="cs-grid">
        <div class="cs-card">
          <h4>Spring AOP &amp; IoC 必背要点</h4>
          <ul>
            <li><strong>AOP 本质</strong>：将日志、事务（<code>@Transactional</code>）、鉴权、耗时监控等<strong>横切关注点</strong>与业务解耦。</li>
            <li><strong>Spring AOP 原理</strong>：基于<strong>运行时动态代理</strong>（<code>BeanPostProcessor</code> 自动代理）：有接口用 <strong>JDK 动态代理</strong>（<code>Proxy/InvocationHandler</code>），无接口用 <strong>CGLIB</strong>（ASM 生成子类，不代理 <code>final/private</code>）。</li>
            <li><strong>避坑点</strong>：同类内部 <code>this.method()</code> 自调用会绕过代理导致切面失效；Spring Bean 默认 <code>singleton</code> 须保持无状态；<strong>三级缓存</strong>解决非构造器单例循环依赖。</li>
          </ul>
        </div>
        <div class="cs-card">
          <h4>高可用（HA）与容灾四层答题框架</h4>
          <ul>
            <li><strong>网络层</strong>：双运营商 BGP、核心交换机/防火墙/SLB 双机热备与堆叠、安全域 VLAN 隔离、WAF/抗 DDoS。</li>
            <li><strong>设备层</strong>：双电源/双网卡绑定、RAID10/分布式多副本、信创合规冗余机型、双路市电+UPS。</li>
            <li><strong>容错切换层</strong>：Nginx/LVS+Keepalived（VRRP VIP 漂移）、无状态集群/K8s 自愈、DB 半同步主从/MHA、熔断限流降级。</li>
            <li><strong>备份容灾层</strong>：明确 <strong>RPO（丢数）与 RTO（停机时长）</strong>、<strong>3-2-1 备份原则</strong>、全量+增量+Binlog、同城双活+异地灾备+定期恢复演练；SLA 四个 9 ≈ 全年停机 ≤ <strong>52.56 分钟</strong>。</li>
          </ul>
        </div>
        <div class="cs-card">
          <h4>高并发缓存 &amp; 分布式事务速记</h4>
          <ul>
            <li><strong>缓存穿透</strong>（查不存在）：布隆过滤器 + 缓存空值短 TTL。</li>
            <li><strong>缓存击穿</strong>（单热点过期）：互斥锁（SETNX）重建 / 逻辑过期异步刷新。</li>
            <li><strong>缓存雪崩</strong>（大片过期/宕机）：随机 TTL + Redis Cluster/哨兵 + 多级缓存 + 限流降级。</li>
            <li><strong>双写一致</strong>：先更新 DB 再删缓存 + Canal 监听 Binlog 异步补偿重试。</li>
            <li><strong>分布式事务</strong>：强一致选 2PC/Seata AT；高并发核心资金选 TCC；跨系统异步选 MQ 事务消息/本地消息表。</li>
          </ul>
        </div>
        <div class="cs-card">
          <h4>IT 项目实施管理四步得分模板</h4>
          <ul>
            <li><strong>需求确认</strong>：MoSCoW 划分保核心 MVP、三方签字冻结 SRS 基线、变更走 <strong>CCB 审批</strong>防范围蔓延。</li>
            <li><strong>进度与风险</strong>：WBS + 关键路径法（CPM）；时间紧对关键路径合理用<strong>赶工（加资源增成本）</strong>与<strong>快速跟进（串改并防返工）</strong>；建立风险登记册与日站会预警。</li>
            <li><strong>测试验收</strong>：功能/集成 + <strong>高并发压测 + 等保安全 + 故障切换与恢复实战演练</strong> + UAT 签字。</li>
            <li><strong>上线保障</strong>：精确到分钟割接 Checklist、<strong>蓝绿部署/灰度发布</strong>、设定<strong>回退触发红线与一键回滚</strong>、7×24 护航监控告警。</li>
          </ul>
        </div>
        <div class="cs-card" style="grid-column: 1 / -1;">
          <h4>设计模式（GoF 23 种）+ SOLID 原则 + Spring 源码映射速查</h4>
          <ul>
            <li><strong>三大分类</strong>：<strong>创建型</strong>（单例、工厂方法、抽象工厂、建造者、原型）；<strong>结构型</strong>（代理、装饰器、适配器、外观、桥接、组合、享元）；<strong>行为型</strong>（策略、模板方法、观察者、责任链、状态、命令、迭代器）。</li>
            <li><strong>SOLID 原则</strong>：<strong>S</strong>单一职责 · <strong>O</strong>开闭原则（对扩展开放，对修改关闭）· <strong>L</strong>里氏替换 · <strong>I</strong>接口隔离 · <strong>D</strong>依赖倒置（面向接口编程）。</li>
            <li><strong>高频辨析</strong>：DCL 单例加 <code>volatile</code> 防指令重排序；<strong>装饰器</strong>（Java IO）不改接口动态叠加功能 vs <strong>适配器</strong>转换不兼容接口 vs <strong>代理</strong>（Spring AOP）控制访问与横切增强；<strong>策略+工厂</strong>消除大段 <code>if-else</code>。</li>
            <li><strong>Spring 源码映射</strong>：BeanFactory=工厂+单例 · AOP=代理+责任链 · JdbcTemplate=模板方法 · ApplicationEvent=观察者 · HandlerAdapter=适配器。</li>
          </ul>
        </div>
      </div>
    `
  }
];
