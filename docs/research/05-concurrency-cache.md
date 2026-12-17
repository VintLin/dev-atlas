# 05 高并发与缓存策略 · 权威资料研究档案

> 本档案归档 DevAtlas **05 高并发与缓存策略（Concurrency & Caching）** 全部 10 项核心原则（`05.01`–`05.10`）的权威文献链接、核心原理解析、工程落地案例与边界误区。

---

<a id="cache-penetration"></a>
## 05.01 缓存穿透 · Cache Penetration

**核心定义**：查不存在的空键直接打爆库，用空值或过滤器挡。

### 权威参考资料
- [Bloom filter](https://redis.io/docs/latest/develop/data-types/probabilistic/bloom-filter/)（`redis.io`）— Redis 官方概率数据结构文档，详述如何利用布隆过滤器以极低内存拦截不存在的键查询。
- [Cache (computing)](https://en.wikipedia.org/wiki/Cache_(computing))（`en.wikipedia.org`）— 计算机缓存基础模型、命中与未命中（Cache Miss）代价及负缓存（Negative Caching）原理。

### 核心提炼
1. **成因**：查询的数据在缓存与数据库中均不存在，导致每次请求都会 Cache Miss 并穿透至底层数据库，成为恶意扫描或爬虫放大攻击的常见入口。
2. **双层防线**：入口前置参数校验 + 布隆过滤器拦截明显非法或不存在的 ID；对确实查无结果的合法键写入带短 TTL（如 30–120 秒）的空值占位符（Null Caching）。
3. **协同治理**：空值缓存配合随机过期时间与独立命名前缀，防止海量随机键反向撑爆缓存内存。

### 工程落地案例
电商商品详情页接口 `/api/items/:id` 遭遇恶意扫描器持续遍历负数 ID 与不存在的 9 位随机商品 ID。在网关侧先校验 ID 格式，在应用层接入 RedisBloom 过滤器记录全量在售 SKU，并在 Redis 中对未命中商品缓存短 TTL 空占位对象，数据库 QPS 峰值下降 98% 以上。

### 常见误区与边界条件
- 空值占位符 TTL 设得过长，会导致业务新写入该 ID 后长期读到空数据，需在写入时主动删除或覆盖空值键。
- 仅依赖缓存空值而不限制非法键空间，攻击者构造海量不重复随机键仍会引发 Redis 内存膨胀与热键淘汰。

---

<a id="cache-breakdown"></a>
## 05.02 缓存击穿 · Cache Breakdown / Stampede (Hot Key)

**核心定义**：单个热门键过期瞬间，靠互斥锁防并发压垮库。

### 权威参考资料
- [Cache stampede](https://en.wikipedia.org/wiki/Cache_stampede)（`en.wikipedia.org`）— 经典缓存惊群（Dog-piling）现象与互斥锁、提前异步刷新、概率提前过期（PER / XFetch）等解法综述。
- [Client-side caching reference](https://redis.io/docs/latest/develop/use/client-side-caching/)（`redis.io`）— Redis 服务端辅助客户端缓存参考，展示如何通过本地缓冲分担热点键读取压力。

### 核心提炼
1. **成因**：某个超高并发访问的热点键在过期失效的瞬间，成百上千个并发请求同时未命中缓存，齐刷刷回源数据库执行重复的昂贵查询或计算。
2. **互斥回源（Singleflight / Mutex）**：在进程内使用 Singleflight 合并同键请求，在集群维度通过 Redis 分布式互斥锁确保同一时刻仅放行一个请求回源重建缓存，其余请求短暂等待后直接读取新缓存。
3. **逻辑过期与永不过期**：对核心热点配置或大促商品，采用物理永不过期 + 字段内嵌逻辑过期时间，检测到逻辑过期后先返回旧值并异步触发单线程刷新，实现零阻塞读取。

### 工程落地案例
秒杀活动页首页配置与爆款 SKU 库存概要每秒承受 5 万次读取。系统为热键开启逻辑过期与进程内 Singleflight 合并，并配合短超时互斥锁，即使缓存重建耗时 80ms，数据库仅收到 1 次回源 SQL，接口 P99 延迟稳定在 3ms 以内。

### 常见误区与边界条件
- 互斥锁未设置合理过期时间或未做好异常释放，会导致锁持有人崩溃后大面积请求死等超时。
- 高并发下盲目用自旋重试等待锁释放会耗尽应用线程池，必须限制重试次数与退避间隔或允许降级返回旧副本。

---

<a id="cache-avalanche"></a>
## 05.03 缓存雪崩 · Cache Avalanche

**核心定义**：过期时间加随机抖动，防止大片缓存同时失效。

### 权威参考资料
- [Caching challenges and strategies | AWS Builder Center](https://aws.amazon.com/builders-library/caching-challenges-and-strategies/)（`aws.amazon.com`）— AWS Builders' Library 深度文章，系统阐述缓存冷启动、批量同步失效与抖动（Jitter）及高可用防线。
- [Cache stampede](https://en.wikipedia.org/wiki/Cache_stampede)（`en.wikipedia.org`）— 级联缓存失效导致后端过载崩塌的机理与防护策略。

### 核心提炼
1. **两类诱因**：一是大批量缓存键在同一时刻（如整点预热、固定 TTL）集中过期；二是缓存集群整体宕机或网络分区，所有流量瞬时倾泻至数据库。
2. **TTL 随机抖动（Jitter）**：在基准过期时间上叠加随机偏移（如 `baseTTL + random(0, 0.2 * baseTTL)`），把悬崖式失效平滑分散到时间轴上。
3. **架构兜底**：采用 Redis 主从哨兵/Cluster 高可用集群防止整体不可用，叠加本地多级缓存、请求限流与熔断降级保护数据库底线。

### 工程落地案例
定时离线任务每晚 00:00 批量刷入 50 万条推荐榜单数据并统一设置 `EXPIRE 3600`，导致每日 01:00 整点数据库 CPU 瞬间飙升至 100%。改造后将每条键的过期时间改为 `3600 + rand(0, 900)` 秒，并引入本地兜底缓存与回源并发上限，整点毛刺彻底消失。

### 常见误区与边界条件
- 只加 TTL 抖动只能防集中过期，无法抵御 Redis 节点整体故障，仍需高可用部署与数据库侧限流熔断。
- 业务重启后的冷启动阶段同样容易诱发类雪崩效应，需要结合离线预热或渐进放量策略。

---

<a id="bloom-filter"></a>
## 05.04 布隆过滤器 · Bloom Filter

**核心定义**：用极小内存秒筛海量不存在的数据请求。

### 权威参考资料
- [Bloom filter](https://en.wikipedia.org/wiki/Bloom_filter)（`en.wikipedia.org`）— Burton Howard Bloom 于 1970 年提出的概率集合数据结构原理，包含位数组长度、哈希函数个数与误判率数学公式。
- [Bloom filter](https://redis.io/docs/latest/develop/data-types/probabilistic/bloom-filter/)（`redis.io`）— RedisBloom 模块的 `BF.RESERVE`、`BF.ADD`、`BF.EXISTS` 使用指南与工程容量估算。

### 核心提炼
1. **数据结构**：由长度 $m$ 的位数组与 $k$ 个独立哈希函数构成；写入元素时将其哈希映射到的 $k$ 个位全部置为 1；查询时只要任意一位为 0，即可 100% 断定元素不存在。
2. **不对称误差特性**：存在可控的假阳性（False Positive，误判存在），但绝无假阴性（False Negative，判定不存在则必然不存在）。
3. **极致空间效率**：在 1% 误判率下，每个元素平均仅需约 9.6 bit 内存，1 亿个 ID 仅占约 114 MB，比哈希表节省一个数量级以上内存。

### 工程落地案例
资讯流推荐系统需要过滤用户已读的千万级文章 ID，同时防御缓存穿透。后端在 Redis 中部署 Bloom Filter 存储有效文章集合与用户已读集合，查询耗时稳定在亚毫秒级，误判率控制在 0.5% 以内，极大节省了内存与数据库扫描开销。

### 常见误区与边界条件
- 标准布隆过滤器不支持安全删除元素（清零某一位会误伤其他哈希碰撞元素）；若有删除需求应选计数布隆过滤器（Counting Bloom Filter）、布谷鸟过滤器（Cuckoo Filter）或定期全量重建。
- 实际写入元素远超预估容量后，位数组趋近全 1，误判率会急剧飙升，必须提前预留扩容余量或使用可扩展布隆过滤器（Scalable Bloom Filter）。

---

<a id="token-bucket"></a>
## 05.05 令牌桶限流 · Token Bucket Rate Limiting

**核心定义**：按固定速率发通行证，允许克制的突发流量。

### 权威参考资料
- [Token bucket](https://en.wikipedia.org/wiki/Token_bucket)（`en.wikipedia.org`）— 令牌桶算法在网络流量整形与突发容忍控制中的正式定义与参数模型。
- [Scaling your API with rate limiters](https://stripe.com/blog/rate-limiters)（`stripe.com`）— Stripe 工程团队分享基于 Redis 的生产级多维度限流器（请求速率、并发数、队列保护）实战架构。

### 核心提炼
1. **核心机制**：系统以恒定速率 $r$ 向容量为 $B$ 的桶中放入令牌，满桶则丢弃多余令牌；每次请求需消耗 1 个（或按权重消耗 $w$ 个）令牌才能通过，无令牌则立即拒绝（HTTP `429 Too Many Requests`）。
2. **惰性补充（Lazy Refill）**：工程实现中无需后台定时线程每秒写令牌，只需在请求到达时根据 `(now - lastRefillTime) * rate` 实时计算应补令牌数并封顶至容量 $B$。
3. **突发弹性**：桶容量 $B$ 决定了系统允许吸收的短时合法突发量，比严格匀速放行的漏桶算法更贴合真实 API 流量特征。

### 工程落地案例
开放平台 API 网关为每个商户配置 `rate = 100 req/s`、`burst = 300` 的令牌桶限流规则，通过 Redis Lua 脚本原子化执行“计算补给 + 扣减令牌 + 返回剩余额度与 `Retry-After`”，既容忍移动端偶发并发拉取，又将后端核心服务稳稳挡在安全水位内。

### 常见误区与边界条件
- 在分布式多节点场景中若直接读取-计算-写回 Redis 而不用 Lua 脚本，会因竞态条件导致严重超发。
- 桶容量 `burst` 设得过大，会在空闲蓄满后瞬间放行超大尖峰，失去保护下游的意义。

---

<a id="sliding-window-rate-limit"></a>
## 05.06 滑动窗口限流 · Sliding Window Rate Limiting

**核心定义**：精确统计最近一分钟请求数，防边界突刺。

### 权威参考资料
- [How we built rate limiting capable of scaling to millions of domains | Cloudflare Blog](https://blog.cloudflare.com/counting-things-a-lot-of-different-things/)（`blog.cloudflare.com`）— Cloudflare 详解边缘限流如何以滑动窗口计数近似法（Sliding Window Counter）在低内存下消除固定窗口双倍突刺。
- [Rate Limiting](https://redis.io/glossary/rate-limiting/)（`redis.io`）— Redis 官方限流算法对比，涵盖固定窗口、滑动日志（ZSET）与滑动计数器实现权衡。

### 核心提炼
1. **解决边界突刺**：固定窗口限流（如每分钟 100 次）在 `00:59` 与 `01:01` 各涌入 100 次请求时，实际 2 秒内放行了 200 次（2 倍上限）；滑动窗口将统计区间随当前时间戳平滑推进，彻底消除边界翻倍漏洞。
2. **滑动日志（Sliding Window Log）**：使用 Redis `ZSET` 记录每次请求时间戳，清理窗口外旧记录并统计 `ZCARD`，精度 100%，但高 QPS 下内存占用较高。
3. **滑动窗口计数器（Sliding Window Counter）**：仅维护当前窗口与上一窗口两个整数计数，按当前时间在窗口内的占比加权估算 `prevCount * (1 - elapsedRatio) + currCount`，以极小常数内存逼近精确滑动统计。

### 工程落地案例
短信验证码发送接口与登录防爆破接口要求“任意连续 60 秒内单 IP 不超过 20 次请求”。网关采用 Redis Lua + 滑动窗口计数器，在仅占用两个整型键的内存开销下，精准拦截跨分钟边界的脚本突击，同时对高敏支付回调接口采用 `ZSET` 滑动日志实现绝对精确控制。

### 常见误区与边界条件
- 在每秒数万请求的全局维度直接使用 `ZSET` 滑动日志会导致大 Key 与显著内存压力，此时应优先选滑动窗口计数器。
- 多机时钟漂移会影响基于客户端时间戳的窗口边界，应统一在 Redis 服务端或受 NTP 校准的网关层生成时间戳。

---

<a id="async-peak-shaving"></a>
## 05.07 异步削峰填谷 · Queue-Based Load Leveling

**核心定义**：突发下单先丢进消息队列，后端匀速慢慢吃。

### 权威参考资料
- [Queue-Based Load Leveling Pattern - Azure Architecture Center | Microsoft Learn](https://learn.microsoft.com/en-us/azure/architecture/patterns/queue-based-load-leveling)（`learn.microsoft.com`）— 微软云架构模式文档，说明如何通过消息队列在生产端与消费端之间建立缓冲并平滑突发负载。
- [Avoiding insurmountable queue backlogs | AWS Builder Center](https://aws.amazon.com/builders-library/avoiding-insurmountable-queue-backlogs/)（`aws.amazon.com`）— AWS Builders' Library 实战指南，阐述队列积压治理、优先级隔离、恒定工作量与背压保护。

### 核心提炼
1. **核心价值**：将瞬时脉冲流量（如大促秒杀、定时推送、日志上报）先写入高吞吐消息队列（Kafka / RocketMQ / SQS），立即向调用方返回“已受理”凭证；后端消费者按数据库可承受的恒定速率平稳消费，把尖峰拉平为可控的平缓曲线。
2. **成本与稳定性双赢**：无需为了每年仅出现几次的 10 倍峰值常年按峰值扩容数据库与下游服务。
3. **可靠性闭环**：结合消费端幂等、死信队列（DLQ）、积压告警与最大队列深度保护，避免积压雪球演变成“永远追不上的过期请求队列”。

### 工程落地案例
票务大促开售瞬间涌入 8 万笔下单请求，数据库写入能力上限为 5000 TPS。前端下单服务校验预扣库存后将订单事件写入 Kafka，即时返回“排队出票中”状态；下游订单履约集群以恒定 4000 TPS 消费落库并推送结果，零宕机平滑消化流量洪峰。

### 常见误区与边界条件
- 强同步强实时交互场景（如登录校验、即时余额查询）不适合强行异步化，否则徒增状态轮询与交互复杂度。
- 忽视队列积压上限与过期消息淘汰，会导致故障恢复后系统被大量早已超时的无效请求反复拖垮。

---

<a id="backpressure"></a>
## 05.08 背压控制 · Backpressure

**核心定义**：下游处理不过来时主动通知上游减速，防爆内存。

### 权威参考资料
- [Backpressuring in Streams | Node.js Learn](https://nodejs.org/en/learn/modules/backpressuring-in-streams)（`nodejs.org`）— Node.js 官方流处理文档，深入解析高低水位线（`highWaterMark`）、`write()` 返回 `false` 与 `drain` 事件协同机制。
- [Mechanical Sympathy: Applying Back Pressure When Overloaded](https://mechanical-sympathy.blogspot.com/2012/05/apply-back-pressure-when-overloaded.html)（`mechanical-sympathy.blogspot.com`）— Martin Thompson 经典论述：为何过载系统必须通过有界队列与反压向上游传导压力，避免响应时间呈曲棍球棒曲线恶化。

### 核心提炼
1. **本质问题**：当生产者发送速率长期超过消费者处理能力，若缺乏反压机制，数据会在中间缓冲区无限堆积，触发延迟飙升、GC 停顿直至 OOM 崩溃。
2. **闭环反馈机制**：采用有界队列（Bounded Queue）或水位阈值，当下游缓冲区接近饱和时向上游显式发送减速信号（如 TCP 滑动窗口缩为 0、Reactive Streams `request(n)` 拉取、Node.js `stream.pause()` / `drain`、gRPC 流控窗口）。
3. **系统级演进**：反压一路向上游传导直至边缘网关，在入口以快速拒绝（Load Shedding / `429` 或 `503`）替代无休止排队，保全系统吞吐与核心可用性。

### 工程落地案例
日志采集服务需将高速磁盘文件压缩后流式上传至对象存储。旧版代码在 `readable.on('data')` 中直接无节制调用 `gzip.write()`，遇到网络抖动时内存迅速涨至 4GB 崩溃。改为 `pipeline()` 标准背压链路后，写入缓冲达 `highWaterMark` 自动暂停读取磁盘，内存恒定控制在 40MB 以内。

### 常见误区与边界条件
- 使用无界队列（如 Java 无参 `LinkedBlockingQueue`）会把过载隐患隐藏成内存泄漏，永远无法触发反压。
- 当下游长时间完全假死时，单纯背压会导致上游全链路阻塞，必须叠加超时控制与主动丢载（Load Shedding）。

---

<a id="distributed-lock"></a>
## 05.09 分布式锁 · Distributed Lock

**核心定义**：多台机器抢同一资源时，靠互斥锁保证串行。

### 权威参考资料
- [Distributed Locks with Redis](https://redis.io/docs/latest/develop/use/patterns/distributed-locks/)（`redis.io`）— Redis 官方分布式锁模式文档，涵盖 `SET NX PX` 原子加锁、随机 Token 校验 Lua 解锁以及 Redlock 算法设计。
- [How to do distributed locking — Martin Kleppmann’s blog](https://martin.kleppmann.com/2016/02/08/how-to-do-distributed-locking.html)（`martin.kleppmann.com`）— 分布式系统权威 Martin Kleppmann 剖析进程 GC 暂停、时钟跳跃对租约锁的威胁，以及 Fencing Token（单调递增令牌）对正确性的决定性作用。

### 核心提炼
1. **基本安全四要素**：互斥性（`SET key token NX PX ttl` 原子写入）、防死锁（必带租约 TTL）、防误删（解锁时用 Lua 脚本比对 `token` 仅释放自己持有的锁）、可续期（长任务配合 Watchdog 续租）。
2. **效率锁 vs 正确性锁**：用于避免重复计算的“效率锁”允许极低概率的短暂双持有；涉及资金扣减或状态变更的“正确性锁”，不能仅凭 Redis 锁兜底。
3. **Fencing Token 终极防线**：当锁持有者因长 GC 停顿导致租约过期、另一节点拿到新锁后旧节点苏醒写入，唯有在存储层校验单调递增的 Fencing Token（或数据库乐观锁版本号/唯一索引）才能保证绝对互斥。

### 工程落地案例
多实例定时调度任务与库存扣减服务采用 Redis 分布式锁确保同一单据同一时间仅被一个节点执行，加锁携带 UUID 令牌并通过 Lua 脚本原子释放；同时在数据库账务表增加唯一流水号约束与版本号 `WHERE version = ?`，双重保障零重复入账。

### 常见误区与边界条件
- 用 `SETNX` 和 `EXPIRE` 分两步执行存在非原子窗口，一旦中间进程崩溃即造成永久死锁。
- 仅在释放时直接 `DEL key` 而不校验持有者随机值，会误删其他节点刚获取的新锁，引发连锁并发错乱。
- 迷信纯 Redis 锁而不配合存储层幂等或 Fencing Token，在主从异步复制切换或长 GC 暂停下仍可能发生脑裂双写。

---

<a id="multi-level-cache"></a>
## 05.10 多级缓存 · Multi-Level Caching (L1/L2)

**核心定义**：进程内存兜一层、Redis 兜一层，延迟压到毫秒。

### 权威参考资料
- [Caching challenges and strategies | AWS Builder Center](https://aws.amazon.com/builders-library/caching-challenges-and-strategies/)（`aws.amazon.com`）— AWS Builders' Library 详述进程内本地缓存与远程共享缓存的分层协同、命中率与一致性权衡。
- [Home · ben-manes/caffeine Wiki](https://github.com/ben-manes/caffeine/wiki)（`github.com`）— 高性能 Java 本地缓存库 Caffeine 文档，阐释 W-TinyLFU 淘汰策略、容量边界与异步刷新机制。

### 核心提炼
1. **分层结构**：L1 进程内本地缓存（如 Caffeine / Go Ristretto，延迟 ~0.1ms，无网络 IO 与序列化开销）+ L2 分布式共享缓存（Redis 集群，延迟 ~1–3ms，大容量全局共享）+ 底层数据库（10–50ms）。
2. **热点抗打能力**：在超高并发热键场景下，L1 本地缓存直接把流量消化在应用内存里，避免单热点 Key 打满 Redis 单分片网卡或 CPU。
3. **一致性策略**：L1 设置较短 TTL（如 5–30 秒）控制最终一致窗口；对一致性敏感的数据，变更时更新 L2 并通过 Redis Pub/Sub 或消息队列广播失效事件通知各应用节点清理 L1。

### 工程落地案例
全站基础类目树、灰度开关与高频商品详情采用 `Caffeine (L1, max 10,000 entries, TTL 30s) → Redis Cluster (L2, TTL 10m) → MySQL` 三级读取链路，热点接口平均延迟由 4.2ms 降至 0.4ms，Redis 集群网络出口带宽下降 75%。

### 常见误区与边界条件
- L1 本地缓存不设最大条目数与淘汰策略（如 LRU / W-TinyLFU），极易在内存泄漏下引发应用 OOM 或频繁 Full GC。
- 强一致写后即读场景（如支付余额、实时库存）不可直接上多节点 L1 缓存，否则用户连续刷新会看到节点间数据反复横跳。
