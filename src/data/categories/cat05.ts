import type { PrincipleItem } from "../../types/atlas";

export const CAT05_PRINCIPLES: readonly PrincipleItem[] = [
  {
    id: "cache-penetration",
    code: "05.01",
    categoryId: "concurrency-cache",
    name: "缓存穿透",
    englishName: "Cache Penetration",
    tagline: "查不存在的空键直接打爆库，用空值或过滤器挡",
    mechanism:
      "当请求持续查询缓存与数据库中均不存在的数据时，每次查询都会跳过缓存直接穿透至底层数据库，极易被爬虫或恶意扫描放大为数据库雪崩。工程上通过“入口参数校验 + 布隆过滤器预筛不存在键 + 对合法空结果写入短 TTL 空值占位（Negative Caching）”三层拦截，将无效流量挡在数据库之前。",
    example: {
      good: "网关先校验 ID 合法性，RedisBloom 拦截不在全量集合中的 SKU，对确无记录的合法 ID 写入 60 秒短 TTL 空占位对象并在新数据入库时主动失效。",
      bad: "查询 Redis 未命中后直接回源查数据库，查不到也不做任何缓存或前置拦截，任由恶意脚本每秒遍历数万个负数或随机 ID 打满数据库连接池。",
      scenario: "开放商品详情页、用户公开主页、短链跳转与内容查询等对外暴露主键 ID 的高频读接口。"
    },
    pitfalls: [
      "空值占位符的过期时间设得过长，会导致业务新写入该 ID 后用户长期读到空结果；需设短 TTL 并在写入时同步清理。",
      "只缓存空值而不限制非法键空间，攻击者不断构造不重复随机 Key 会迅速撑爆缓存内存并挤出真正的热点数据。"
    ],
    keywords: ["缓存穿透", "Cache Penetration", "空值缓存", "布隆过滤器", "Negative Caching"],
    researchRef: "docs/research/05-concurrency-cache.md#cache-penetration",
    references: [
      {
        title: "Bloom filter",
        url: "https://redis.io/docs/latest/develop/data-types/probabilistic/bloom-filter/",
        source: "redis.io",
        note: "Redis 官方概率数据结构文档，详解用极低内存拦截不存在键查询的方法。"
      },
      {
        title: "Cache (computing)",
        url: "https://en.wikipedia.org/wiki/Cache_(computing)",
        source: "en.wikipedia.org",
        note: "计算机缓存基础模型、Cache Miss 代价与负缓存（Negative Caching）机理。"
      }
    ]
  },
  {
    id: "cache-breakdown",
    code: "05.02",
    categoryId: "concurrency-cache",
    name: "缓存击穿",
    englishName: "Cache Breakdown / Stampede (Hot Key)",
    tagline: "单个热门键过期瞬间，靠互斥锁防并发压垮库",
    mechanism:
      "超高并发访问的单一热点键（Hot Key）在过期瞬间，海量请求同时发现缓存未命中并齐刷刷回源数据库，形成“缓存惊群（Dog-piling）”。标准解法是在进程内用 Singleflight 合并同键请求、跨实例用互斥锁仅放行一个请求回源重建，或采用“物理永不过期 + 逻辑过期异步刷新”实现零阻塞平滑更新。",
    example: {
      good: "热键失效时通过 Singleflight + Redis 短租约互斥锁只放行 1 个线程查库重建，其余并发请求短暂等待新值或直接读取旧副本并异步刷新。",
      bad: "给首页配置和爆款秒杀商品设固定 TTL 且无回源并发控制，每到过期瞬间数千请求同时执行重型 JOIN 查询，数据库 CPU 瞬间飙到 100%。",
      scenario: "大促秒杀爆款商品详情、首页全局运营配置、明星热搜榜单与高并发聚合统计接口。"
    },
    pitfalls: [
      "互斥锁忘记设置超时自动释放或在异常分支漏掉解锁，会导致持有者宕机后大批请求死等雪崩。",
      "高并发下无限自旋等锁会迅速耗尽工作线程池，必须限定等待上限或退回旧缓存副本兜底。"
    ],
    keywords: ["缓存击穿", "Cache Stampede", "热键", "互斥锁", "Singleflight", "逻辑过期"],
    researchRef: "docs/research/05-concurrency-cache.md#cache-breakdown",
    references: [
      {
        title: "Cache stampede",
        url: "https://en.wikipedia.org/wiki/Cache_stampede",
        source: "en.wikipedia.org",
        note: "缓存惊群现象与互斥锁、后台预刷新、概率提前过期等经典防线综述。"
      },
      {
        title: "Client-side caching reference",
        url: "https://redis.io/docs/latest/develop/use/client-side-caching/",
        source: "redis.io",
        note: "Redis 官方客户端辅助缓存指南，说明如何借本地缓存分摊热点键压力。"
      }
    ]
  },
  {
    id: "cache-avalanche",
    code: "05.03",
    categoryId: "concurrency-cache",
    name: "缓存雪崩",
    englishName: "Cache Avalanche",
    tagline: "过期时间加随机抖动，防止大片缓存同时失效",
    mechanism:
      "缓存雪崩由“大批量缓存键在同一时刻集中过期”或“缓存集群整体故障不可用”触发，导致全站流量悬崖式倾泻至数据库引发级联宕机。核心防线包括：在基础 TTL 上叠加随机抖动（Jitter）打散过期峰谷、部署高可用缓存集群，以及叠加本地兜底缓存、回源限流与降级熔断。",
    example: {
      good: "离线预热写入 50 万条数据时，将每条键的过期时间设为 `3600 + rand(0, 900)` 秒，并配合 Redis 高可用集群与数据库侧并发限流。",
      bad: "凌晨定时任务批量把全量商品缓存统一设置 `EXPIRE 3600`，导致每天整点全站缓存同时清零，数据库被瞬时回源流量彻底打挂。",
      scenario: "每日定时批量预热的推荐榜单、全站分类缓存、大促会场页面与周期性报表缓存。"
    },
    pitfalls: [
      "仅添加 TTL 随机抖动无法防备缓存集群整体宕机，仍需主从高可用与服务降级熔断共同兜底。",
      "冷启动刚上线时缓存命中率为零同样可能形成类雪崩效应，需配合离线预热与灰度渐进放量。"
    ],
    keywords: ["缓存雪崩", "Cache Avalanche", "TTL 抖动", "Jitter", "高可用", "预热"],
    researchRef: "docs/research/05-concurrency-cache.md#cache-avalanche",
    references: [
      {
        title: "Caching challenges and strategies | AWS Builder Center",
        url: "https://aws.amazon.com/builders-library/caching-challenges-and-strategies/",
        source: "aws.amazon.com",
        note: "AWS Builders' Library 深度剖析缓存失效风暴、冷启动冲击与抖动防护实践。"
      },
      {
        title: "Cache stampede",
        url: "https://en.wikipedia.org/wiki/Cache_stampede",
        source: "en.wikipedia.org",
        note: "高并发下大规模缓存同时失效诱发级联过载的成因与缓解策略。"
      }
    ]
  },
  {
    id: "bloom-filter",
    code: "05.04",
    categoryId: "concurrency-cache",
    name: "布隆过滤器",
    englishName: "Bloom Filter",
    tagline: "用极小内存秒筛海量不存在的数据请求",
    mechanism:
      "布隆过滤器由长度 m 的位数组与 k 个独立哈希函数构成：写入元素时将 k 个映射位均置为 1；查询时只要任意一位为 0，即可 100% 确认元素一定不存在。它用极小内存（1% 误判率下每元素不足 10 bit）换取常数级检索速度，具备“零假阴性、可控假阳性”的不对称概率特性。",
    example: {
      good: "在 RedisBloom 中按预估规模 1 亿、误判率 0.5% 初始化过滤器，毫秒级拦截不存在的订单号与已读推荐文章，内存占用不足 140MB。",
      bad: "把全量 1 亿条用户已读记录直接用 Redis Set 存储，耗费数十 GB 内存；或误用标准布隆过滤器执行频繁删除导致其他元素被误杀。",
      scenario: "缓存穿透前置防御、千万级爬虫 URL 去重、信息流已读过滤与弱密码黑名单初筛。"
    },
    pitfalls: [
      "标准布隆过滤器不支持安全删除元素；若业务存在高频删除，应选用布谷鸟过滤器、计数布隆过滤器或定期重建。",
      "实际写入元素超出初始预设容量后，位数组趋近饱和会导致假阳性率急剧恶化，必须预留冗余或启用可扩展版本。"
    ],
    keywords: ["布隆过滤器", "Bloom Filter", "位数组", "概率数据结构", "去重", "RedisBloom"],
    researchRef: "docs/research/05-concurrency-cache.md#bloom-filter",
    references: [
      {
        title: "Bloom filter",
        url: "https://en.wikipedia.org/wiki/Bloom_filter",
        source: "en.wikipedia.org",
        note: "详述布隆过滤器的数学模型、最优哈希函数个数、空间占用与误判率公式。"
      },
      {
        title: "Bloom filter",
        url: "https://redis.io/docs/latest/develop/data-types/probabilistic/bloom-filter/",
        source: "redis.io",
        note: "RedisBloom 生产使用指南与位数组容量/误差率配置参考。"
      }
    ]
  },
  {
    id: "token-bucket",
    code: "05.05",
    categoryId: "concurrency-cache",
    name: "令牌桶限流",
    englishName: "Token Bucket Rate Limiting",
    tagline: "按固定速率发通行证，允许克制的突发流量",
    mechanism:
      "系统按恒定速率 r 向容量为 B 的桶内补充令牌，满桶即止；每个请求必须取走对应数量令牌方可放行，桶空则立即返回 429 拒绝。工程实现通常采用惰性计算（按距上次请求的时间差实时补算令牌）与 Redis Lua 原子脚本，既长期约束平均速率，又借助桶容量弹性吸收合理的短时突发。",
    example: {
      good: "API 网关为租户配置 `rate=100/s, burst=300` 的 Redis Lua 令牌桶，超出配额时返回 `429 Too Many Requests` 与精确的 `Retry-After` 响应头。",
      bad: "使用无并发保护的进程内计数器做限流，或在分布式环境下先 GET 再 SET 导致多节点竞态超发，压垮下游支付通道。",
      scenario: "开放平台 API 配额控制、网关多租户限流、第三方 Webhook 调用整形与短信网关防刷。"
    },
    pitfalls: [
      "分布式令牌桶若不通过 Lua 脚本将“补令牌 + 扣减”合并为原子操作，高并发下会出现明显超发。",
      "桶容量 `burst` 过大等同于允许瞬间放行巨大尖峰，需结合下游真实瞬时承压能力谨慎设定。"
    ],
    keywords: ["令牌桶", "Token Bucket", "限流", "Rate Limiting", "突发流量", "429"],
    researchRef: "docs/research/05-concurrency-cache.md#token-bucket",
    references: [
      {
        title: "Token bucket",
        url: "https://en.wikipedia.org/wiki/Token_bucket",
        source: "en.wikipedia.org",
        note: "令牌桶算法的正式定义、突发容忍特性及与漏桶算法的本质对比。"
      },
      {
        title: "Scaling your API with rate limiters",
        url: "https://stripe.com/blog/rate-limiters",
        source: "stripe.com",
        note: "Stripe 分享基于 Redis 的生产级多维限流器架构与防误杀实战经验。"
      }
    ]
  },
  {
    id: "sliding-window-rate-limit",
    code: "05.06",
    categoryId: "concurrency-cache",
    name: "滑动窗口限流",
    englishName: "Sliding Window Rate Limiting",
    tagline: "精确统计最近一分钟请求数，防边界突刺",
    mechanism:
      "固定窗口限流在跨时间边界（如 00:59 与 01:01）易被钻空子放行双倍流量。滑动窗口随当前时刻平滑推进统计区间，实时衡量任意连续窗口内的真实请求总量；生产中低频高敏接口可用 Redis ZSET 滑动日志实现绝对精确，大流量边缘网关则用两窗口加权计数（Sliding Window Counter）以常数内存实现近乎精确的平滑限流。",
    example: {
      good: "登录与短信验证码接口采用 Redis Lua 滑动窗口计数器，按当前时间在窗口内占比加权合并上一窗口计数，彻底封死跨整分钟突击漏洞。",
      bad: "用简单的 `INCR key` + 整分钟 `EXPIRE 60` 实现每分钟 100 次限制，被攻击脚本卡在每分钟第 59 秒和下一分钟第 1 秒各打 100 次造成瞬时双倍冲击。",
      scenario: "短信验证码防刷、登录暴力破解拦截、API 边缘安全防护与严格合规调用配额。"
    },
    pitfalls: [
      "在超高 QPS 维度直接用 ZSET 记录每条请求时间戳会造成大 Key 和高内存消耗，应改用加权滑动窗口计数器。",
      "多节点时钟不同步会导致窗口统计出现偏差，时间戳应统一由 Redis 服务端或受校准的网关层生成。"
    ],
    keywords: ["滑动窗口", "Sliding Window", "边界突刺", "限流", "ZSET", "速率限制"],
    researchRef: "docs/research/05-concurrency-cache.md#sliding-window-rate-limit",
    references: [
      {
        title: "How we built rate limiting capable of scaling to millions of domains | Cloudflare Blog",
        url: "https://blog.cloudflare.com/counting-things-a-lot-of-different-things/",
        source: "blog.cloudflare.com",
        note: "Cloudflare 详解边缘滑动窗口计数近似算法如何在百万域名规模下兼顾精度与极低内存。"
      },
      {
        title: "Rate Limiting",
        url: "https://redis.io/glossary/rate-limiting/",
        source: "redis.io",
        note: "Redis 官方限流词汇与算法对比，覆盖固定窗口、滑动日志与滑动计数器。"
      }
    ]
  },
  {
    id: "async-peak-shaving",
    code: "05.07",
    categoryId: "concurrency-cache",
    name: "异步削峰填谷",
    englishName: "Queue-Based Load Leveling",
    tagline: "突发下单先丢进消息队列，后端匀速慢慢吃",
    mechanism:
      "面对瞬时脉冲式峰值流量，通过消息队列在接收端与处理端之间插入弹性缓冲区：入口快速校验并持久化消息后即刻返回受理结果，后端消费者集群依照数据库与下游服务的健康吞吐上限匀速拉取处理。既避免按罕见峰值过度扩容机器，又守住后端存储稳定性。",
    example: {
      good: "大促秒杀下单通过内存预扣后写入 Kafka，接口 15ms 返回“排队处理中”，下游履约服务以恒定 4000 TPS 平稳落库并推送结果。",
      bad: "数万并发下单同步直连 MySQL 执行复杂事务与第三方积分通知，瞬间打满连接池与锁等待队列导致全站超时雪崩。",
      scenario: "大促秒杀下单、海量埋点日志入库、定时群发推送通知与异步文件转码任务。"
    },
    pitfalls: [
      "队列并非无限黑洞，若消费能力长期低于入队速率又不设最大积压上限与过期丢弃，会演变成永远追不上的陈旧积压队列。",
      "消费端必须具备严格幂等处理与死信队列（DLQ）告警机制，防止单条毒丸消息卡死整个分区。"
    ],
    keywords: ["异步削峰", "削峰填谷", "消息队列", "Load Leveling", "Kafka", "积压治理"],
    researchRef: "docs/research/05-concurrency-cache.md#async-peak-shaving",
    references: [
      {
        title: "Queue-Based Load Leveling Pattern - Azure Architecture Center | Microsoft Learn",
        url: "https://learn.microsoft.com/en-us/azure/architecture/patterns/queue-based-load-leveling",
        source: "learn.microsoft.com",
        note: "微软云架构中心详解基于队列的负载均衡模式、适用边界与弹性伸缩要点。"
      },
      {
        title: "Avoiding insurmountable queue backlogs | AWS Builder Center",
        url: "https://aws.amazon.com/builders-library/avoiding-insurmountable-queue-backlogs/",
        source: "aws.amazon.com",
        note: "AWS Builders' Library 剖析如何防止队列积压失控与保障系统过载自愈。"
      }
    ]
  },
  {
    id: "backpressure",
    code: "05.08",
    categoryId: "concurrency-cache",
    name: "背压控制",
    englishName: "Backpressure",
    tagline: "下游处理不过来时主动通知上游减速，防爆内存",
    mechanism:
      "当上游生产速度持续快于下游消费速度时，中间缓冲区会不断膨胀，最终引发延迟剧增与 OOM 崩溃。背压（Backpressure）通过有界队列、水位阈值（High Water Mark）或按需拉取协议（Pull-based Demand），在下游饱和时向上游反向传递减速信号，迫使上游降速或在边缘快速拒绝，保护系统整体不崩盘。",
    example: {
      good: "大文件压缩上传服务使用 Node.js `stream.pipeline()` 与有界缓冲区，网络发送变慢达到水位上限时自动暂停读取磁盘，内存稳定在 40MB 以内。",
      bad: "监听高速数据源事件直接无上限推入内存数组或无界队列异步消费，一旦下游短暂抖动 30 秒，应用进程即因内存暴涨触发 OOM Kill。",
      scenario: "流式文件传输、实时数据管道（ETL）、响应式微服务的流控与网关过载保护。"
    },
    pitfalls: [
      "在服务内部使用无界队列会掩盖下游拥堵，让系统丧失反向感知压力的能力直至突然内存耗尽。",
      "如果下游彻底假死，无限期向上游传导背压会拖垮整条调用链，必须配合超时与入口主动丢载（Load Shedding）。"
    ],
    keywords: ["背压", "Backpressure", "流控", "有界队列", "High Water Mark", "防 OOM"],
    researchRef: "docs/research/05-concurrency-cache.md#backpressure",
    references: [
      {
        title: "Backpressuring in Streams | Node.js Learn",
        url: "https://nodejs.org/en/learn/modules/backpressuring-in-streams",
        source: "nodejs.org",
        note: "Node.js 官方流背压指南，直观演示高低水位线、暂停读取与 drain 恢复机制。"
      },
      {
        title: "Mechanical Sympathy: Applying Back Pressure When Overloaded",
        url: "https://mechanical-sympathy.blogspot.com/2012/05/apply-back-pressure-when-overloaded.html",
        source: "mechanical-sympathy.blogspot.com",
        note: "Martin Thompson 经典文章，阐明为何必须借有界队列与反压阻断过载延迟崩溃。"
      }
    ]
  },
  {
    id: "distributed-lock",
    code: "05.09",
    categoryId: "concurrency-cache",
    name: "分布式锁",
    englishName: "Distributed Lock",
    tagline: "多台机器抢同一资源时，靠互斥锁保证串行",
    mechanism:
      "多节点并行访问同一共享资源时，需依托外部协调存储（如 Redis / etcd / ZooKeeper）建立跨进程互斥锁。规范实现必须满足原子加锁带租约（`SET key token NX PX ttl`）防死锁、解锁校验自身随机 Token（Lua 原子脚本）防误删；在涉及资金或强一致写入时，还需结合单调递增的 Fencing Token 或数据库乐观锁抵御进程长 GC 暂停带来的租约过期双写。",
    example: {
      good: "节点用 `SET lock:order:99 <uuid> NX PX 5000` 原子拿锁，执行结束通过 Lua 校验 uuid 后释放，并在数据库更新语句中附带版本号或唯一流水号双重兜底。",
      bad: "先执行 `SETNX` 再单独执行 `EXPIRE`，或在 `finally` 中直接 `DEL lock:key` 而不校验锁归属，导致超时后误删其他节点刚拿到的新锁。",
      scenario: "多实例定时任务防重复调度、库存扣减串行控制、单用户并发防重与分布式资源编排。"
    },
    pitfalls: [
      "未设置过期时间或未采用原子加锁命令，节点宕机会令锁永久残留导致业务彻底卡死。",
      "把 Redis 锁当作绝对强一致的唯一防线：遇到长 GC 暂停或主从异步复制切换时仍可能双持锁，核心落库必须配合存储层 Fencing Token 或幂等约束。"
    ],
    keywords: ["分布式锁", "Distributed Lock", "Redis", "租约 TTL", "Fencing Token", "互斥"],
    researchRef: "docs/research/05-concurrency-cache.md#distributed-lock",
    references: [
      {
        title: "Distributed Locks with Redis",
        url: "https://redis.io/docs/latest/develop/use/patterns/distributed-locks/",
        source: "redis.io",
        note: "Redis 官方分布式锁模式文档，涵盖原子加锁、随机值 Lua 解锁与多实例 Redlock。"
      },
      {
        title: "How to do distributed locking — Martin Kleppmann’s blog",
        url: "https://martin.kleppmann.com/2016/02/08/how-to-do-distributed-locking.html",
        source: "martin.kleppmann.com",
        note: "深度剖析 GC 停顿与时钟漂移对租约锁的冲击，以及 Fencing Token 的必要性。"
      }
    ]
  },
  {
    id: "multi-level-cache",
    code: "05.10",
    categoryId: "concurrency-cache",
    name: "多级缓存",
    englishName: "Multi-Level Caching (L1/L2)",
    tagline: "进程内存兜一层、Redis 兜一层，延迟压到毫秒",
    mechanism:
      "多级缓存按访问延迟与容量梯度构建读路径：L1 进程内本地缓存（如 Caffeine，亚毫秒级，零网络与反序列化开销）拦截最热流量，未命中则查询 L2 分布式共享缓存（Redis，1–3ms，大容量集群共享），最后才回源数据库。变更时更新 L2 并通过短 TTL 或 Pub/Sub 失效广播保持 L1 最终一致，兼顾极致低延迟与集群抗打能力。",
    example: {
      good: "类目配置与热销商品采用 `Caffeine (L1, 上限 1 万条, TTL 30s) → Redis (L2, TTL 10m) → MySQL`，热点接口平均延迟压至 0.4ms，Redis 网卡带宽直降 75%。",
      bad: "所有高频配置读请求直打 Redis 集群导致单分片网卡被打爆；或引入本地缓存却不设最大容量上限，最终把应用 JVM/进程内存撑爆。",
      scenario: "全站基础元数据、灰度功能开关、超高并发商品详情页与读多写少的内容分发链路。"
    },
    pitfalls: [
      "L1 本地缓存必须设置严格容量上限与淘汰算法（如 W-TinyLFU / LRU），否则极易诱发内存泄漏与 Full GC。",
      "强实时一致性的写后即读场景（如账户余额）不可盲目加多实例 L1 缓存，否则用户连续刷新会读到新旧交替的脏数据。"
    ],
    keywords: ["多级缓存", "Multi-Level Cache", "L1/L2", "Caffeine", "本地缓存", "Redis"],
    researchRef: "docs/research/05-concurrency-cache.md#multi-level-cache",
    references: [
      {
        title: "Caching challenges and strategies | AWS Builder Center",
        url: "https://aws.amazon.com/builders-library/caching-challenges-and-strategies/",
        source: "aws.amazon.com",
        note: "AWS Builders' Library 阐述进程内本地缓存与远程共享缓存的分层协同与一致性权衡。"
      },
      {
        title: "Home · ben-manes/caffeine Wiki",
        url: "https://github.com/ben-manes/caffeine/wiki",
        source: "github.com",
        note: "高性能本地缓存库 Caffeine 文档，详述 W-TinyLFU 淘汰策略与容量/刷新设计。"
      }
    ]
  }
] as const;
