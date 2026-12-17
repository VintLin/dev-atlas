import type { PrincipleItem } from "../../types/atlas";

export const CAT07_PRINCIPLES: readonly PrincipleItem[] = [
  {
    id: "circuit-breaker",
    code: "07.01",
    categoryId: "reliability",
    name: "熔断机制",
    englishName: "Circuit Breaker Pattern",
    tagline: "下游连续报错立刻断闸止损，避免拖死全站",
    mechanism:
      "在远程调用外层包裹一个包含闭合（Closed）、断开（Open）和半开（Half-Open）三态的状态机。当滑动时间窗口内下游失败率或慢调用比例超过阈值时立即跳闸，在冷静期内直接快速失败或返回降级兜底，不再耗尽上游线程与连接；冷静期满后放行少量探针请求，确认下游恢复后再自动闭合。",
    example: {
      good: "调用外部运费服务配置滑动窗口熔断（10 秒内样本 ≥ 20 且失败率 > 50% 跳闸 30 秒），断开期间直接返回城市预估运费并在后台半开探测恢复。",
      bad: "下游已经持续超时，上游每个请求仍傻等 5 秒直至 Tomcat/Node 并发槽位全部占满，引发整条下单链路雪崩。",
      scenario: "电商结算页依赖第三方物流估价、短信通道或风控接口，需要把局部慢故障隔离在亚毫秒级快速失败内。"
    },
    pitfalls: [
      "未配置最小请求样本数（minimumNumberOfCalls），低峰期偶发 1~2 次报错就误熔断整条接口。",
      "把 400/404 等业务参数校验错误计入熔断失败统计，导致恶意或非法请求把正常下游打到跳闸。",
      "熔断触发后没有提供合理的兜底返回值，或者让外层重试机制继续对着已跳闸的下游疯狂重试。"
    ],
    keywords: ["熔断器", "Circuit Breaker", "半开探测", "快速失败", "防雪崩", "Resilience4j"],
    researchRef: "docs/research/07-reliability.md#circuit-breaker",
    references: [
      {
        title: "Circuit Breaker",
        url: "https://martinfowler.com/bliki/CircuitBreaker.html",
        source: "martinfowler.com",
        note: "Martin Fowler 对熔断器状态机、快速失败及监控告警协作机制的经典阐述。"
      },
      {
        title: "Circuit Breaker Pattern - Azure Architecture Center | Microsoft Learn",
        url: "https://learn.microsoft.com/en-us/azure/architecture/patterns/circuit-breaker",
        source: "learn.microsoft.com",
        note: "微软云架构中心关于三态转换、与重试模式配合及参数调优的系统指南。"
      }
    ]
  },
  {
    id: "graceful-degradation",
    code: "07.02",
    categoryId: "reliability",
    name: "服务降级",
    englishName: "Graceful Degradation & Load Shedding",
    tagline: "流量扛不住时关掉非核心功能，死保主干交易链路",
    mechanism:
      "预先按业务重要程度将功能与请求划分为核心、重要与可丢弃层级；当系统负载接近容量红线或非关键依赖故障时，通过自动过载卸荷（Load Shedding）或动态开关主动关闭推荐、评论、统计等边缘能力，将宝贵的 CPU、数据库连接与带宽集中保障登录、加购和支付等主干链路。",
    example: {
      good: "大促峰值期间检测到核心交易 P99 延迟飙升，自动切掉商品页实时“猜你喜欢”与评价聚合查询，改用占位卡片，释放 40% 数据库连接保住下单支付。",
      bad: "所有模块平权竞争同一套服务与数据库资源，结果评论区查询把数据库 CPU 打满，导致用户连正常付款都报错超时。",
      scenario: "双十一零点抢购、热点事件爆发或下游非核心推荐服务故障时的全站保底策略。"
    },
    pitfalls: [
      "降级分支平时从未在测试或灰度环境演练，真正开启时却因前端未兼容空数据结构直接白屏。",
      "过载卸荷放得太晚，请求已在队列里排队消耗大量算力才被拒绝，导致有效吞吐（Goodput）骤降。",
      "忽略客户端侧节流（Client-Side Throttling），服务返回降级或过载错误后前端仍高频轮询刷新。"
    ],
    keywords: ["服务降级", "过载保护", "Load Shedding", "业务分级", "保核心", "特性开关"],
    researchRef: "docs/research/07-reliability.md#graceful-degradation",
    references: [
      {
        title: "Using load shedding to avoid overload | AWS Builder Center",
        url: "https://aws.amazon.com/builders-library/using-load-shedding-to-avoid-overload/",
        source: "aws.amazon.com",
        note: "AWS 深度解析如何及早丢弃超额流量与低优先级请求，在过载下维持高有效吞吐。"
      },
      {
        title: "Google SRE: Load Balancing with Client Side Throttling",
        url: "https://sre.google/sre-book/handling-overload/",
        source: "sre.google",
        note: "Google SRE 经典章节，系统介绍请求关键度分层、服务降级与客户端自适应限流。"
      }
    ]
  },
  {
    id: "exponential-backoff-jitter",
    code: "07.03",
    categoryId: "reliability",
    name: "指数退避重试",
    englishName: "Exponential Backoff with Jitter",
    tagline: "失败后拉长间隔加抖动重试，防止重试风暴",
    mechanism:
      "面对瞬时网络抖动或 503 限流响应时，每次失败按指数级拉长等待窗口（如 1s → 2s → 4s 并设置上限），同时叠加随机抖动（Full Jitter / Decorrelated Jitter）把大量并发客户端的下次重试时间打散，避免同步撞车形成惊群效应（Thundering Herd），并严控最大重试次数与全局重试预算。",
    example: {
      good: "SDK 对幂等请求采用 Full Jitter（sleep = random(0, min(cap, base * 2^attempt))），最多重试 3 次，并配合 10% 重试预算限制放大倍数。",
      bad: "接口报错后用固定 500ms 间隔无限 while 循环重试，数万客户端瞬间齐射把刚恢复的下游再次打穿。",
      scenario: "云 API 调用、支付结果轮询、消息投递与微服务间瞬时超时恢复。"
    },
    pitfalls: [
      "在多层微服务调用链的每一跳都配置 3 次重试，4 层叠加后单次故障会瞬间放大为 3^4 = 81 倍重试风暴。",
      "只做指数退避却不加随机抖动（Jitter），同时失败的客户端仍会在第 2 秒、第 4 秒齐刷刷再次撞击服务端。",
      "对非幂等写接口（如无幂等键的扣款创建）或 400/401/403 等确定性错误盲目重试，引发重复扣款或配额耗尽。"
    ],
    keywords: ["指数退避", "随机抖动", "Full Jitter", "重试风暴", "惊群效应", "Retry Budget"],
    researchRef: "docs/research/07-reliability.md#exponential-backoff-jitter",
    references: [
      {
        title: "Exponential Backoff and Jitter | AWS Architecture Blog",
        url: "https://aws.amazon.com/blogs/architecture/exponential-backoff-and-jitter/",
        source: "aws.amazon.com",
        note: "AWS 经典模拟实验，量化对比无抖动、Full Jitter、Equal Jitter 与 Decorrelated Jitter 的冲突率。"
      },
      {
        title: "Timeouts, retries, and backoff with jitter | AWS Builder Center",
        url: "https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/",
        source: "aws.amazon.com",
        note: "系统阐述超时、退避抖动、重试放大效应与重试预算（Retry Budget）的最佳工程组合。"
      }
    ]
  },
  {
    id: "end-to-end-timeouts",
    code: "07.04",
    categoryId: "reliability",
    name: "全链路超时",
    englishName: "Timeouts & Deadline Propagation",
    tagline: "每个外部调用必须设死超时上限，绝不无限挂起",
    mechanism:
      "所有跨网络 I/O（HTTP、RPC、数据库、缓存）必须显式设定连接与读写超时上限；在多层微服务链路中，进一步由入口生成绝对截止时间（Deadline）并随请求上下文向下透传，每跳按剩余时间预算执行，一旦总预算耗尽立刻向上下游广播取消信号，消灭白耗算力的僵尸请求。",
    example: {
      good: "网关分配 500ms 总 Deadline，BFF 耗时 80ms 后透传剩余 420ms 给订单服务，订单服务仅留 320ms 给库存与 SQL 查询，超时即触发 Context 取消中止执行。",
      bad: "使用 HTTP 客户端或数据库驱动默认的无限超时配置，下游发生 TCP 黑洞丢包时连接永远挂起直至整个进程线程池耗尽。",
      scenario: "多跳微服务聚合查询、网关代理外部接口及复杂数据库事务执行。"
    },
    pitfalls: [
      "上游超时（如 1s）短于下游超时（如 5s）且不透传取消信号，客户端早已收到失败而后端仍在执行重查询并被重试继续加压。",
      "把超时设得过于激进（低于正常 P99 耗时），反而造成大量合法慢请求被提前掐断并引发连环重试。",
      "仅设置了连接超时（connect timeout）却遗漏了读取超时（read/socket timeout）或整个请求生命周期总超时。"
    ],
    keywords: ["超时控制", "截止时间透传", "Deadline Propagation", "Context取消", "僵尸请求", "级联故障"],
    researchRef: "docs/research/07-reliability.md#end-to-end-timeouts",
    references: [
      {
        title: "Google SRE - Cascading Failures: Reducing System Outage",
        url: "https://sre.google/sre-book/addressing-cascading-failures/",
        source: "sre.google",
        note: "Google SRE 剖析级联故障根因，重点讲解截止时间透传与请求取消如何遏制雪崩蔓延。"
      },
      {
        title: "Timeouts, retries, and backoff with jitter | AWS Builder Center",
        url: "https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/",
        source: "aws.amazon.com",
        note: "讲解如何基于延迟分位合理设定超时阈值并与下游取消机制协同工作。"
      }
    ]
  },
  {
    id: "bulkhead-isolation",
    code: "07.05",
    categoryId: "reliability",
    name: "舱壁隔离",
    englishName: "Bulkhead Pattern",
    tagline: "按业务拆开线程池，边缘卡死不波及核心服务",
    mechanism:
      "借鉴船舶水密隔舱设计，按依赖方、业务关键等级或租户将线程池、并发信号量、数据库连接池乃至部署单元（Cell）物理或逻辑切分。当某个非核心依赖出现慢响应或资源泄漏时，故障被牢牢锁死在对应隔舱内部，相邻核心业务的独立资源池毫发无损。",
    example: {
      good: "将“订单支付”、“商品浏览”与“大客户报表导出”分别分配独立线程池与连接池，即便报表导出池 100% 满载阻塞，订单支付仍保持毫秒级响应。",
      bad: "全站所有接口共享同一个默认工作线程池与单一数据库连接池，一个慢报表接口就能把整个应用服务器彻底拖死。",
      scenario: "多租户 SaaS 平台、同时调用多个第三方慢接口的聚合网关及混合实时/离线任务的服务。"
    },
    pitfalls: [
      "只在应用层拆分了线程池，但底层仍共享同一个数据库连接池、Redis 客户端或 DNS 解析队列，导致隔离在下一层被击穿。",
      "舱壁划分过度细碎，造成大量小池子资源碎片化严重，平时利用率极低、轻微波动就误拒正常流量。",
      "未对不同舱壁的队列长度与拒绝率单独监控告警，某个边缘舱壁长期满载却无人察觉。"
    ],
    keywords: ["舱壁隔离", "Bulkhead", "线程池隔离", "连接池隔离", "爆炸半径", "Cell架构"],
    researchRef: "docs/research/07-reliability.md#bulkhead-isolation",
    references: [
      {
        title: "Bulkhead Pattern - Azure Architecture Center | Microsoft Learn",
        url: "https://learn.microsoft.com/en-us/azure/architecture/patterns/bulkhead",
        source: "learn.microsoft.com",
        note: "详述按消费者与工作负载切分资源池的架构方法、适用场景与容量权衡。"
      },
      {
        title: "Reliability, constant work, and a good cup of coffee | AWS Builder Center",
        url: "https://aws.amazon.com/builders-library/reliability-and-constant-work/",
        source: "aws.amazon.com",
        note: "AWS 阐释如何结合资源隔离与恒定工作量模式缩小故障爆炸半径。"
      }
    ]
  },
  {
    id: "dead-letter-queue",
    code: "07.06",
    categoryId: "reliability",
    name: "死信队列",
    englishName: "Dead-Letter Queue (DLQ)",
    tagline: "反复消费失败的消息单独收容，不堵死正常队列",
    mechanism:
      "在异步消息处理中为每条消息设定最大消费重试次数（如 3 次）；遇到格式损坏、反序列化异常或脏数据等始终无法成功的“毒丸消息（Poison Pill）”时，将其自动分流至专用的死信队列保存原始载荷与异常上下文，让主队列继续高速消费后续正常消息，并支持告警排查后一键重放修复。",
    example: {
      good: "Kafka/SQS 消费履约消息失败 3 次后附带堆栈与 TraceId 转入 `order-fulfillment-dlq` 并触发值班告警，修复解析 Bug 后批量 Redrive 补齐订单。",
      bad: "消费抛错后直接 Nack 重新放回原队列头部无限循环重试，一条脏消息就能让整个分区的正常订单积压数小时。",
      scenario: "异步订单履约、Webhook 推送、日志入库及跨系统事件驱动同步。"
    },
    pitfalls: [
      "把死信队列当成无人问津的垃圾桶，既未配置堆积告警也无定期巡检，导致核心业务消息静默丢失。",
      "忽视 DLQ 消息过期保留时间（Retention Period），等到几天后人工介入排查时现场消息已被自动清理。",
      "从 DLQ 批量重放（Redrive）前未确认消费逻辑具备幂等性，结果引发重复发券或重复记账。"
    ],
    keywords: ["死信队列", "DLQ", "毒丸消息", "Poison Pill", "消息重放", "Redrive"],
    researchRef: "docs/research/07-reliability.md#dead-letter-queue",
    references: [
      {
        title: "Dead letter queue",
        url: "https://en.wikipedia.org/wiki/Dead_letter_queue",
        source: "en.wikipedia.org",
        note: "概括死信队列的定义、典型路由触发条件与异步系统故障隔离价值。"
      },
      {
        title: "Using dead-letter queues in Amazon SQS - Amazon Simple Queue Service",
        url: "https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-dead-letter-queues.html",
        source: "docs.aws.amazon.com",
        note: "AWS SQS 官方指南，详述 maxReceiveCount 配置、保留期管理与 DLQ Redrive 恢复流程。"
      }
    ]
  },
  {
    id: "graceful-shutdown",
    code: "07.07",
    categoryId: "reliability",
    name: "优雅停机",
    englishName: "Graceful Shutdown & Draining",
    tagline: "重启前先拒新流量、把在跑请求处理完再关机",
    mechanism:
      "进程收到 `SIGTERM` 终止信号后不立即退出，而是先通知负载均衡摘流（就绪探针失败并配合 `preStop` 等待路由同步），停止接收新连接与新队列消息，等待所有在途请求（In-Flight Requests）安全完成并释放数据库连接、刷出日志缓冲，在宽限期结束前体面退出。",
    example: {
      good: "Kubernetes Pod 配置 `preStop: sleep 8` 与 45s 宽限期，应用监听 `SIGTERM` 调用 `server.Shutdown` 排空在途请求，滚动发布实现零 502 报错。",
      bad: "发版时直接 `kill -9` 或收到信号立刻关闭端口，导致正在写库和支付回调中的数十个请求被腰斩，客户端频频收到 Connection Reset。",
      scenario: "Kubernetes 滚动升级、自动缩容（HPA Scale-In）与蓝绿切换期间的无损下线。"
    },
    pitfalls: [
      "Dockerfile 使用 shell 形式启动（如 `CMD npm start`），导致业务进程收不到 `SIGTERM`，每次发版硬等宽限期满被 `SIGKILL` 强杀。",
      "收到 `SIGTERM` 瞬间就关闭 HTTP 监听，而 kube-proxy/Ingress 尚未完成 Endpoint 摘除，产生数百毫秒的 502 窗口。",
      "只优雅关闭了 Web Server，却忘记停止后台定时任务和 MQ 消费者，导致半截事务被强行截断。"
    ],
    keywords: ["优雅停机", "SIGTERM", "连接排空", "Draining", "preStop", "零中断发布"],
    researchRef: "docs/research/07-reliability.md#graceful-shutdown",
    references: [
      {
        title: "Pod Lifecycle | Kubernetes",
        url: "https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle/#pod-termination",
        source: "kubernetes.io",
        note: "Kubernetes 官方详述 Pod 终止时 preStop、Endpoints 摘除、SIGTERM 与 SIGKILL 的精确时序。"
      },
      {
        title: "Kubernetes best practices: terminating with grace | Google Cloud Blog",
        url: "https://cloud.google.com/blog/products/containers-kubernetes/kubernetes-best-practices-terminating-with-grace",
        source: "cloud.google.com",
        note: "Google Cloud 工程实践详解如何规避停机竞态，实现容器滚动更新期间零错误。"
      }
    ]
  },
  {
    id: "health-check-probes",
    code: "07.08",
    categoryId: "reliability",
    name: "健康检查探针",
    englishName: "Health Checks (Liveness & Readiness)",
    tagline: "定时探测存活与就绪状态，异常节点自动摘流",
    mechanism:
      "向负载均衡与容器编排平台暴露职责分离的健康检查端点：启动探针（Startup）护航慢初始化；就绪探针（`/readyz`）决定实例是否承接流量，一旦异常或进入排空即自动摘流；存活探针（`/livez`）仅做轻量化本地自检，用于判定进程死锁并触发自动重启。",
    example: {
      good: "`/livez` 仅校验进程事件循环与基本内存状态（< 2ms），`/readyz` 校验本地路由表加载完成且未处于停机态，节点异常时网关自动摘除并将流量导向其余健康实例。",
      bad: "在 `/livez` 中写 `SELECT 1` 查主库或调用第三方接口，数据库一闪断导致全集群健康应用被集体误杀重启，演变为全站雪崩。",
      scenario: "容器集群自愈、负载均衡自动摘除故障节点与灰度实例预热上线。"
    },
    pitfalls: [
      "把外部数据库或下游服务连通性塞进 Liveness 探针，下游短暂抖动直接诱发全站应用容器 CrashLoopBackOff。",
      "探针接口未跳过鉴权、日志采样或限流中间件，流量高峰期探针返回 429 被负载均衡误判宕机而大规模摘流。",
      "把失败阈值（failureThreshold）设为 1 且超时过短，网络一次轻微抖动就把健康节点反复踢出与拉回引发震荡。"
    ],
    keywords: ["健康检查", "Readiness", "Liveness", "自动摘流", "探针", "自愈"],
    researchRef: "docs/research/07-reliability.md#health-check-probes",
    references: [
      {
        title: "Configure Liveness, Readiness and Startup Probes | Kubernetes",
        url: "https://kubernetes.io/docs/tasks/configure-pod-container/configure-liveness-readiness-startup-probes/",
        source: "kubernetes.io",
        note: "Kubernetes 官方文档，详解三类探针的语义边界、触发阈值与配置范式。"
      },
      {
        title: "Implementing health checks | AWS Builder Center",
        url: "https://aws.amazon.com/builders-library/implementing-health-checks/",
        source: "aws.amazon.com",
        note: "AWS 深度剖析浅检查与深检查的取舍，以及如何避免健康检查本身引发级联宕机。"
      }
    ]
  },
  {
    id: "automatic-failover",
    code: "07.09",
    categoryId: "reliability",
    name: "故障自动转移",
    englishName: "Automatic Failover",
    tagline: "主节点一挂秒切备用节点，用户几乎无感知",
    mechanism:
      "通过跨故障域（多可用区）预先部署热备或主从冗余节点，结合分布式共识仲裁（Quorum）与心跳探测，在主节点失联或崩溃时自动完成选主、旧主隔离（Fencing）与流量重路由，在满足既定 RTO/RPO 目标的前提下把单点宕机转化为秒级平滑切换。",
    example: {
      good: "核心数据库采用跨三可用区一主两从 + Raft 共识选主，主库机房断电时 8 秒内完成新主选举、吊销旧主写权并自动切换读写代理连接。",
      bad: "只有单点主库或双节点互判心跳却无第三方仲裁，机房网络分区后出现“双主脑裂”同时写入，事后不得不手工比对修复脏数据。",
      scenario: "关系型数据库高可用主从切换、跨可用区多活网关及分布式协调集群容灾。"
    },
    pitfalls: [
      "备用节点长期不承接演练流量也未定期执行切换演习，真正故障时才发现配置漂移、硬件规格不足或缓存全冷瞬间被打挂。",
      "缺少隔离栅栏（Fencing Token / STONITH）与奇数仲裁节点，网络抖动易导致假死旧主与新主同时写入产生脑裂。",
      "切换依赖故障期间才临时调用控制面扩容新机，而非预先具备冗余容量的静态稳定架构，故障时控制面自身也可能不可用。"
    ],
    keywords: ["故障转移", "Automatic Failover", "高可用", "防脑裂", "多可用区", "静态稳定"],
    researchRef: "docs/research/07-reliability.md#automatic-failover",
    references: [
      {
        title: "Failover",
        url: "https://en.wikipedia.org/wiki/Failover",
        source: "en.wikipedia.org",
        note: "系统介绍主动-被动与主动-主动故障转移机制及与人工切换（Switchover）的区别。"
      },
      {
        title: "Static stability using Availability Zones | AWS Builder Center",
        url: "https://aws.amazon.com/builders-library/static-stability-using-availability-zones/",
        source: "aws.amazon.com",
        note: "AWS 讲解如何借助多可用区静态稳定架构在故障发生时不依赖控制面即可平滑切流。"
      }
    ]
  },
  {
    id: "static-snapshot-fallback",
    code: "07.10",
    categoryId: "reliability",
    name: "兜底静态快照",
    englishName: "Stale-While-Revalidate / Static Fallback",
    tagline: "后端全挂时返回最近缓存页，体面撑过故障",
    mechanism:
      "在 CDN 边缘节点或对象存储侧保留最近一次渲染成功的页面与关键只读数据快照，并通过 HTTP `Cache-Control` 的 `stale-while-revalidate` 与 `stale-if-error` 指令，在缓存过期时先秒出旧快照再异步回源刷新，更在源站返回 5xx 宕机时无缝续命输出，避免用户看到白屏或冰冷报错页。",
    example: {
      good: "首页与商品详情页在 CDN 配置 `s-maxage=30, stale-while-revalidate=120, stale-if-error=3600`，源站故障返回 503 期间用户仍可流畅浏览最近快照。",
      bad: "所有只读展示页完全无边缘缓存与静态兜底，后端应用发布失误一分钟即导致全站百万访客集体看到 502 Bad Gateway。",
      scenario: "门户首页、电商活动落地页、文档站点与高频只读公共配置接口的最终防线。"
    },
    pitfalls: [
      "误把包含用户隐私、登录态或个性化购物车数据的页面标记为共享静态快照，引发严重跨用户数据串号泄露。",
      "源站内部报错时仍返回 HTTP `200 OK` 但正文为空白或异常文案，导致 CDN 把错误页当成新鲜内容覆盖了原本健康的旧快照。",
      "只配置了边缘缓存却未对核心动态写操作提供友好提示，用户看到快照页面后点击下单缺少清晰降级引导。"
    ],
    keywords: ["静态快照", "stale-while-revalidate", "stale-if-error", "CDN兜底", "边缘缓存", "防白屏"],
    researchRef: "docs/research/07-reliability.md#static-snapshot-fallback",
    references: [
      {
        title: "Cache-Control header - HTTP",
        url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Cache-Control",
        source: "developer.mozilla.org",
        note: "MDN 对 Cache-Control 响应指令（含 stale-while-revalidate 与 stale-if-error）的权威规范参考。"
      },
      {
        title: "Keeping things fresh with stale-while-revalidate | Articles | web.dev",
        url: "https://web.dev/articles/stale-while-revalidate",
        source: "web.dev",
        note: "Chrome web.dev 详解如何借助 stale-while-revalidate 兼顾瞬间响应、新鲜度与容错兜底。"
      }
    ]
  }
] as const;
