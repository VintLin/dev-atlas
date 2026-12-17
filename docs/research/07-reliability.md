# 07 系统可靠性与容错设计（Reliability & Resilience）权威参考档案

> 本档案面向 DevAtlas `07.01`–`07.10` 词条，系统沉淀分布式系统容错、过载保护、隔离与自愈领域的权威文献要点、落地案例与工程边界条件。

---

<a id="circuit-breaker"></a>
## 07.01 熔断机制 · Circuit Breaker Pattern

- **一句话核心**：下游连续报错立刻断闸止损，避免拖死全站。
- **权威参考文章**：
  - [Circuit Breaker](https://martinfowler.com/bliki/CircuitBreaker.html) — `martinfowler.com`
  - [Circuit Breaker Pattern - Azure Architecture Center | Microsoft Learn](https://learn.microsoft.com/en-us/azure/architecture/patterns/circuit-breaker) — `learn.microsoft.com`

### 核心提炼
1. **三态有限状态机**：`Closed`（闭合正常转发并统计滑动窗口内的错误率/慢调用率）→ 达到阈值跳闸进入 `Open`（断开快速失败，直接返回降级结果而不占用线程与连接）→ 冷静期满进入 `Half-Open`（放行少量探测请求，成功则复位闭合，失败则重新断开）。
2. **与重试的本质分工**：重试适用于毫秒级瞬时网络抖动，熔断适用于持续数秒至数分钟的下游故障；二者叠加时熔断器必须位于重试外层或由重试感知熔断状态，防止对已瘫痪服务继续放大流量。
3. **快速失败的价值**：远程调用与内存调用最大的差异在于“挂起而非立即报错”。熔断把耗尽线程池的慢超时转化为亚毫秒级快速失败，防止单点故障沿调用链向上游级联雪崩。

### 工程实践案例
- 订单结算页调用外部物流运费计算 API，当 10 秒滑动窗口内请求数 ≥ 20 且失败率 > 50%（或耗时 > 800ms 占比 > 60%）时自动熔断 30 秒，期间返回按城市预设的兜底运费并提示“最终运费以出库核验为准”，30 秒后放行 3 个探针请求验证恢复。

### 常见陷阱
- 在低 QPS 接口上未设置最小样本数（`minimumNumberOfCalls`），偶发 1~2 次报错即误触发熔断。
- 把业务 4xx 参数校验错误也计入熔断失败指标，导致非法请求直接打熔断正常下游。

---

<a id="graceful-degradation"></a>
## 07.02 服务降级 · Graceful Degradation & Load Shedding

- **一句话核心**：流量扛不住时关掉非核心功能，死保主干交易链路。
- **权威参考文章**：
  - [Using load shedding to avoid overload | AWS Builder Center](https://aws.amazon.com/builders-library/using-load-shedding-to-avoid-overload/) — `aws.amazon.com`
  - [Google SRE: Load Balancing with Client Side Throttling](https://sre.google/sre-book/handling-overload/) — `sre.google`

### 核心提炼
1. **按业务关键等级分层（Criticality Tiers）**：Google SRE 将请求划分为 `CRITICAL_PLUS`、`CRITICAL`、`SHEDDABLE_PLUS`、`SHEDDABLE` 四级；过载时优先丢弃低优先级请求（如推荐、评论、运营挂件），把有限 CPU/DB 容量留给下单、支付与登录。
2. **越早拒绝成本越低（Early Load Shedding）**：AWS 架构实践强调在网关或入口队列尽早丢弃超出处理能力的请求，避免服务端花费大量算力处理已注定超时或被客户端放弃的“无用功（Goodput 骤降）”。
3. **降级开关必须常态演练**：降级策略既包含基于延迟/队列深度的自动卸荷，也包含可秒级下发的特性开关（Feature Flag），但前提是平时在灰度环境定期演练，确保开启降级不会触发空指针或未知异常分支。

### 工程实践案例
- 电商大促零点流量飙升至日常 8 倍，网关检测到核心交易池 P99 延迟突破阈值后，自动触发一级降级：关闭商品详情页的“猜你喜欢”实时推荐与评价分页查询，改由静态占位或隐藏模块，释放 45% 数据库连接保住加购与支付主链路。

### 常见陷阱
- 降级后虽不再调用下游，但入口仍在同步打印海量堆栈日志或返回超大错误体，反而把 CPU/网络带宽打满。
- 平时从未测试降级分支，真正事故时打开开关却因前端未兼容空数据字段导致页面白屏。

---

<a id="exponential-backoff-jitter"></a>
## 07.03 指数退避重试 · Exponential Backoff with Jitter

- **一句话核心**：失败后拉长间隔加抖动重试，防止重试风暴。
- **权威参考文章**：
  - [Exponential Backoff and Jitter | AWS Architecture Blog](https://aws.amazon.com/blogs/architecture/exponential-backoff-and-jitter/) — `aws.amazon.com`
  - [Timeouts, retries, and backoff with jitter | AWS Builder Center](https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/) — `aws.amazon.com`

### 核心提炼
1. **纯指数退避仍会引发惊群（Thundering Herd）**：如果上万个客户端同时失败并严格按 `1s → 2s → 4s` 退避，它们会在同一时刻齐刷刷发起下一轮重试，反复把刚恢复的下游再次打挂。
2. **Jitter 打散重试波峰**：AWS 对比实验证明 `Full Jitter`（`sleep = random(0, min(cap, base * 2^attempt))`）与 `Decorrelated Jitter` 在总完成时间与服务端负载上显著优于无抖动退避。
3. **重试预算与幂等前提**：必须限定最大重试次数（如 ≤ 3 次）和全链路重试预算（如重试流量不超过总流量的 10%），且只对幂等请求或携带幂等键的写操作重试，避免重复扣款或放大雪崩。

### 工程实践案例
- 第三方支付回调与对象存储上传 SDK 默认采用 `base=200ms, cap=8s, maxAttempts=4` 的 Full Jitter 策略，并配合令牌桶式 Retry Budget，在下游偶发 503 抖动时将成功率从 96.2% 提升至 99.95% 且峰值 QPS 增幅控制在 12% 以内。

### 常见陷阱
- 在多层微服务调用链的每一层都配置 3 次重试，4 层链路叠加后单次故障会瞬间放大为 `3^4 = 81` 倍重试风暴。
- 对 `400 Bad Request`、`401 Unauthorized` 等确定性客户端错误盲目重试，白白浪费连接与配额。

---

<a id="end-to-end-timeouts"></a>
## 07.04 全链路超时 · Timeouts & Deadline Propagation

- **一句话核心**：每个外部调用必须设死超时上限，绝不无限挂起。
- **权威参考文章**：
  - [Google SRE - Cascading Failures: Reducing System Outage](https://sre.google/sre-book/addressing-cascading-failures/) — `sre.google`
  - [Timeouts, retries, and backoff with jitter | AWS Builder Center](https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/) — `aws.amazon.com`

### 核心提炼
1. **区分连接超时、读写超时与总截止时间**：任何网络 I/O（HTTP、RPC、DB、Redis）如果使用无限超时默认值，一旦下游出现 TCP 半开或黑洞丢包，上游工作线程与连接池会被迅速锁死。
2. **截止时间透传（Deadline Propagation）**：相比每一跳各写死静态超时，更优做法是入口分配绝对截止时间戳（如 `now + 500ms`），通过 gRPC `grpc-timeout` 或 HTTP Header 向下游传递剩余预算；每跳扣除已耗时，若剩余预算 ≤ 0 则直接取消工作。
3. **杜绝“僵尸请求”消耗算力**：当上游网关已经超时并返回给用户后，若未向下游传播取消信号（如 Go `context.Context` / `AbortSignal`），下游数据库仍在执行重查询，极易在故障期间持续雪上加霜。

### 工程实践案例
- API 网关为订单查询接口设置 500ms 总体 Deadline；进入 BFF 耗时 80ms 后透传剩余 420ms 给订单服务，订单服务再扣除 100ms 后仅给库存服务 320ms 预算；一旦库存服务超时，上下文立即取消并中止 SQL 执行。

### 常见陷阱
- 上游超时设得比下游短（上游 1s、下游 5s）且不传取消信号，导致上游不断超时重试而下游堆积大量无效长任务。
- 超时时间设得过于激进（低于正常 P99 延迟），引起大量误杀超时与无效重试，反而降低系统吞吐。

---

<a id="bulkhead-isolation"></a>
## 07.05 舱壁隔离 · Bulkhead Pattern

- **一句话核心**：按业务拆开线程池，边缘卡死不波及核心服务。
- **权威参考文章**：
  - [Bulkhead Pattern - Azure Architecture Center | Microsoft Learn](https://learn.microsoft.com/en-us/azure/architecture/patterns/bulkhead) — `learn.microsoft.com`
  - [Reliability, constant work, and a good cup of coffee | AWS Builder Center](https://aws.amazon.com/builders-library/reliability-and-constant-work/) — `aws.amazon.com`

### 核心提炼
1. **借鉴造船水密隔舱思想**：船体被分隔为多个独立水密舱，单舱破损进水不会令整船沉没。软件中按依赖服务、业务优先级或租户拆分线程池、信号量、连接池乃至独立部署单元（Cell）。
2. **控制爆炸半径（Blast Radius）**：当报表导出、外部短信通道或第三方风控接口变慢时，其消耗被死死限制在专属的 10 个并发槽位内，核心下单与支付链路拥有的独立资源池依然满血运转。
3. **进程级与数据面隔离**：除了应用内线程池/信号量舱壁，高可靠系统还会在数据库实例、消息队列集群及多可用区 Cell 层面做物理隔离，并结合 AWS 提倡的 Constant Work 模式降低负载突变冲击。

### 工程实践案例
- 某 SaaS 平台将大客户异步导出与报表查询拆分至独立 Worker 池与只读从库连接池；即便某个租户发起全表聚合导致导出池 100% 满载，主站实时交易 API 的响应延迟仍稳定在 35ms 以内。

### 常见陷阱
- 舱壁切得过细导致资源碎片化严重，大量小线程池长期空转却在单点峰值时频繁触发拒绝。
- 只隔离了应用线程池，却让所有舱壁共用同一个底层数据库连接池或 DNS 解析器，隔离在更底层失效。

---

<a id="dead-letter-queue"></a>
## 07.06 死信队列 · Dead-Letter Queue (DLQ)

- **一句话核心**：反复消费失败的消息单独收容，不堵死正常队列。
- **权威参考文章**：
  - [Dead letter queue](https://en.wikipedia.org/wiki/Dead_letter_queue) — `en.wikipedia.org`
  - [Using dead-letter queues in Amazon SQS - Amazon Simple Queue Service](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-dead-letter-queues.html) — `docs.aws.amazon.com`

### 核心提炼
1. **隔离“毒丸消息（Poison Pill）”**：当某条消息因格式损坏、反序列化异常或脏数据而永远无法被消费成功时，若不断重新入队，会持续占满消费者并发槽位甚至拖垮正常消息消费。
2. **最大接收次数阈值（`maxReceiveCount`）**：消息队列为每条消息记录消费失败次数，超过设定上限（如 3~5 次）后自动路由至绑定的 DLQ（或 Dead-Letter Topic），主队列立刻恢复畅通。
3. **可观测 + 可回放闭环（Redrive）**：DLQ 不是“消息垃圾桶”；必须对 DLQ 深度配置告警，保留原始载荷与错误堆栈便于排查，并在修复代码或数据后支持批量安全重放（SQS DLQ Redrive）。

### 工程实践案例
- 订单履约系统在 Kafka/SQS 消费端配置 3 次指数退避重试，仍失败则附带异常类名、消费者版本与 TraceId 投入 `order-fulfillment-dlq`；运维收到 PagerDuty 告警后修复字段解析 Bug，一键触发 Redrive 补齐受影响订单。

### 常见陷阱
- 把 DLQ 当成“眼不见为净”的黑洞，既不配告警也不看积压，数周后才发现上万笔账单消息悄无声息丢失。
- 忽视 DLQ 消息保留时长（Retention Period），等到周末后排查时关键现场消息已被自动清理过期。

---

<a id="graceful-shutdown"></a>
## 07.07 优雅停机 · Graceful Shutdown & Draining

- **一句话核心**：重启前先拒新流量、把在跑请求处理完再关机。
- **权威参考文章**：
  - [Pod Lifecycle | Kubernetes](https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle/#pod-termination) — `kubernetes.io`
  - [Kubernetes best practices: terminating with grace | Google Cloud Blog](https://cloud.google.com/blog/products/containers-kubernetes/kubernetes-best-practices-terminating-with-grace) — `cloud.google.com`

### 核心提炼
1. **理解 K8s 终止竞态（Endpoint 摘除与 SIGTERM 并行）**：Pod 删除时，kubelet 发送 `SIGTERM` 与 kube-proxy/Ingress 从 Endpoints 移除该 Pod IP 是异步并行的；应用若立即关闭监听端口，极易造成数百毫秒的 `502/Connection Refused`。
2. **标准四步停机序列**：① 收到终止信号（或 `preStop` sleep 5~10s 等待网关同步摘流）→ ② 就绪探针置为非就绪并停止接收新连接/新 MQ 拉取 → ③ 等待在途请求（In-Flight Requests）执行完成并提交事务 → ④ 关闭数据库连接池、刷出监控/日志缓冲后以退出码 `0` 退出。
3. **严格对齐宽限期（`terminationGracePeriodSeconds`）**：应用内部排空超时必须略小于容器编排层的 `terminationGracePeriodSeconds`（默认 30s），避免未及清理就被 `SIGKILL` 强制斩杀。

### 工程实践案例
- 支付网关容器配置 `preStop: sleep 8` 与 `terminationGracePeriodSeconds: 45`；Node/Go 服务捕获 `SIGTERM` 后调用 `server.Shutdown(ctx)` 排空在途请求（上限 30s），滚动发布期间实现 0 条 `502` 与 0 笔中断交易。

### 常见陷阱
- Dockerfile 使用 shell 形式启动（`CMD npm start`），导致进程不是 PID 1 或 `SIGTERM` 被 shell 吞掉，每次发布都硬等 30 秒后被 `SIGKILL` 强杀。
- 只关停 HTTP 监听，忘了停止后台定时器与消息队列消费者，导致半截事务被强制掐断。

---

<a id="health-check-probes"></a>
## 07.08 健康检查探针 · Health Checks (Liveness & Readiness)

- **一句话核心**：定时探测存活与就绪状态，异常节点自动摘流。
- **权威参考文章**：
  - [Configure Liveness, Readiness and Startup Probes | Kubernetes](https://kubernetes.io/docs/tasks/configure-pod-container/configure-liveness-readiness-startup-probes/) — `kubernetes.io`
  - [Implementing health checks | AWS Builder Center](https://aws.amazon.com/builders-library/implementing-health-checks/) — `aws.amazon.com`

### 核心提炼
1. **三类探针职责严格分离**：
   - `Startup Probe`：保护慢启动应用在初始化完成前不被误杀；
   - `Readiness Probe`（`/readyz`）：决定是否将该实例纳入负载均衡转发列表；
   - `Liveness Probe`（`/livez`）：判断进程是否死锁或不可恢复，连续失败将触发容器重启。
2. **浅探测 vs 深探测的致命区别**：AWS Builder's Library 指出，`/livez` 必须是轻量级的本地自检（shallow check），**绝不能**把外部数据库或下游服务状态耦合进 Liveness；否则下游一旦抖动，所有健康应用节点会被同时重启引发全站雪崩。
3. **防止误判放大故障**：探针应设置合理的 `periodSeconds`、`timeoutSeconds` 与 `failureThreshold`（通常连续失败 3 次再摘流/重启），并在负载均衡侧具备“最低健康比例熔断（Fail-Open）”保护。

### 工程实践案例
- 订单服务区分 `/livez`（仅校验进程事件循环未卡死，耗时 < 2ms）与 `/readyz`（校验本地路由表加载完成、未进入停机排空状态），启动阶段挂载 `startupProbe`；数据库短暂切换主从期间应用零重启，平滑度过 5 秒切换窗口。

### 常见陷阱
- 在 `/livez` 中执行 `SELECT 1` 查主库或调第三方接口，结果一次 DB 抖动导致整个 K8s 集群所有 Pod 同时 CrashLoopBackOff。
- 探针路径未豁免鉴权或限流中间件，高并发下探针被限流返回 429，触发负载均衡大面积误摘健康实例。

---

<a id="automatic-failover"></a>
## 07.09 故障自动转移 · Automatic Failover

- **一句话核心**：主节点一挂秒切备用节点，用户几乎无感知。
- **权威参考文章**：
  - [Failover](https://en.wikipedia.org/wiki/Failover) — `en.wikipedia.org`
  - [Static stability using Availability Zones | AWS Builder Center](https://aws.amazon.com/builders-library/static-stability-using-availability-zones/) — `aws.amazon.com`

### 核心提炼
1. **多冗余架构与静态稳定性（Static Stability）**：AWS 提出真正可靠的故障转移依赖“静态稳定”设计——预先在多可用区（Multi-AZ）配置好冗余容量，单区故障时无需临时依赖控制面扩容或拉起新实例，直接通过数据面路由把流量切向已热备的节点。
2. **防脑裂与仲裁机制（Quorum & Fencing）**：数据库与有状态集群自动切主必须依赖奇数节点共识仲裁（如 Raft / Paxos）及隔离栅栏（STONITH / Fencing Token），防止网络分区出现“双主同时写入”导致不可逆数据分叉。
3. **关注 RTO 与 RPO 平衡**：异步复制切换快但存在秒级数据丢失风险（RPO > 0），半同步/同步复制保数据零丢失但会增加写入延迟；业务需按一致性等级明确取舍。

### 工程实践案例
- 核心账户数据库采用跨三可用区一主两从架构与 Raft 选主，搭配读写分离代理；当主库所在可用区机房断电时，集群在 8 秒内完成新主选举、旧主吊销与 VIP/连接池重连，客户端配合短暂指数退避实现业务无感知恢复。

### 常见陷阱
- 备节点长期未承接真实流量也未做定期切换演练（Failover Drill），真正故障切换时才发现配置漂移、备库规格不足或缓存全冷瞬间被打穿。
- 仅靠双节点心跳互判而缺少第三方仲裁，网络闪断即触发脑裂双写。

---

<a id="static-snapshot-fallback"></a>
## 07.10 兜底静态快照 · Stale-While-Revalidate / Static Fallback

- **一句话核心**：后端全挂时返回最近缓存页，体面撑过故障。
- **权威参考文章**：
  - [Cache-Control header - HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Cache-Control) — `developer.mozilla.org`
  - [Keeping things fresh with stale-while-revalidate | Articles | web.dev](https://web.dev/articles/stale-while-revalidate) — `web.dev`

### 核心提炼
1. **HTTP 标准容错指令**：借助 `Cache-Control: max-age=60, stale-while-revalidate=300, stale-if-error=86400`，CDN 与共享缓存可在缓存过期后立即返回旧副本并异步回源刷新，更能在源站返回 `5xx` 或完全宕机时继续输出最近一次有效快照。
2. **读写分离下的极高可用**：首页、商品详情、文档站、活动落地页等读多写少场景，即使后端数据库或应用集群短时不可用，边缘节点仍可向百万用户秒开完整页面，把灾难性白屏降级为“数据略有延迟”。
3. **全链路静态化兜底**：除 CDN 边缘快照外，关键接口还可在对象存储（OSS/S3）定时生成 JSON/HTML 静态快照，作为客户端或网关最后一道零依赖防线。

### 工程实践案例
- 新闻与电商活动页在 CDN 边缘层配置 `s-maxage=30, stale-while-revalidate=120, stale-if-error=3600`，同时定时将首页榜单渲染结果同步至只读对象存储；一次核心集群发布故障导致源站返回 `503` 持续 12 分钟，期间全站访问可用率仍维持 99.8%。

### 常见陷阱
- 将包含用户个人隐私、购物车或认证态的个性化页面错误标记为 `public` 缓存或静态快照，造成跨用户数据串号泄露。
- 源站异常返回 `200 OK` 但正文为空或报错文案，被 CDN 当成正常内容覆盖了原本健康的旧快照。
