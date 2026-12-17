import type { PrincipleItem } from "../../types/atlas";

export const CAT10_PRINCIPLES: readonly PrincipleItem[] = [
  {
    id: "structured-logging",
    code: "10.01",
    categoryId: "observability",
    name: "结构化日志",
    englishName: "Structured Logging",
    tagline: "统一打成 JSON 键值格式，方便秒级检索聚合",
    mechanism:
      "结构化日志摒弃难以解析的自由拼接文本，要求每条日志以统一 JSON 键值 Schema 输出标准字段（timestamp、level、event、reqId、traceId、latencyMs、errCode 等），并将日志视为事件流直接输出到标准输出（stdout）交由采集器汇聚入库。统一的强类型字段让日志平台能在亿级记录中秒级精确过滤、分组聚合与关联追踪，彻底告别易错的正则 grep。",
    example: {
      scenario: "支付网关偶发第三方渠道签名失败，需要快速统计受影响商户与错误码分布。",
      good: "所有服务统一输出 JSON 结构化日志，每条记录自带 level、reqId、traceId、merchantId 与 durationMs；排障时一条条件聚合查询 3 秒锁定异常商户与对应渠道版本。",
      bad: "满屏自由拼接的 printf 文本日志（格式随开发者心情各不相同），出事时只能登录十台机器写复杂正则 grep，半小时还统计不出受影响人数。"
    },
    pitfalls: [
      "把动态参数（如订单号、金额）直接拼进 message 字符串，破坏事件模板聚合能力。",
      "未做敏感字段脱敏，把密码、JWT Token、手机号或银行卡号明文落盘引发合规事故。",
      "在高 QPS 热路径滥打 DEBUG/INFO 日志，不仅账单暴涨还可能打满磁盘 I/O 拖死业务。"
    ],
    keywords: ["结构化日志", "JSON Schema", "事件流", "OpenTelemetry", "快速检索"],
    researchRef: "docs/research/10-observability.md#structured-logging",
    references: [
      {
        title: "Logs | OpenTelemetry",
        url: "https://opentelemetry.io/docs/concepts/signals/logs/",
        source: "opentelemetry.io",
        note: "定义 OpenTelemetry 结构化日志数据模型及与 Trace/Span 上下文的关联规范。"
      },
      {
        title: "The Twelve-Factor App",
        url: "https://12factor.net/logs",
        source: "12factor.net",
        note: "确立云原生「日志即事件流」原则，解耦应用输出与采集归档路由。"
      }
    ]
  },
  {
    id: "distributed-tracing",
    code: "10.02",
    categoryId: "observability",
    name: "全链路追踪",
    englishName: "Distributed Tracing",
    tagline: "一个 TraceID 贯穿所有服务，慢在哪一跳一眼看穿",
    mechanism:
      "在微服务与异步协作架构中，单次用户请求往往跨越网关、业务服务、RPC、缓存与数据库十余跳。全链路追踪依据 W3C Trace Context 标准在 HTTP/RPC/MQ 头部透传全局唯一的 trace_id 与父子 span_id，将每一跳的起止时间、状态与关键标签拼接成可视化的请求瀑布图（Waterfall），让串行等待、级联重试与瓶颈节点一目了然。",
    example: {
      scenario: "用户提交订单偶发耗时 3 秒，涉及网关、订单、优惠券、库存与数据库五个服务。",
      good: "接入 OpenTelemetry 与 W3C traceparent 透传后，凭订单对应的 trace_id 打开瀑布图，10 秒内看清是 CouponRPC 发生 3 次超时重试吃掉了 2860ms。",
      bad: "各服务各打各的孤立日志且没有全局请求 ID，每次定位慢接口都要拉五个团队对齐服务器时钟猜瓶颈，一查就是大半天。"
    },
    pitfalls: [
      "跨越异步线程池、定时任务或消息队列（Kafka/RabbitMQ）时遗漏透传上下文导致断链。",
      "高并发场景盲目 100% 全量采样，造成巨大网络与存储成本；应结合头部采样与错误/慢请求尾部采样。",
      "Span 缺少路由模板、重试次数与错误原因等语义属性，看得出慢却依然看不出为什么慢。"
    ],
    keywords: ["全链路追踪", "TraceID", "Span 瀑布图", "W3C Trace Context", "尾部采样"],
    researchRef: "docs/research/10-observability.md#distributed-tracing",
    references: [
      {
        title: "Traces | OpenTelemetry",
        url: "https://opentelemetry.io/docs/concepts/signals/traces/",
        source: "opentelemetry.io",
        note: "详解 Trace、Span 因果树结构、属性标注与跨服务追踪核心模型。"
      },
      {
        title: "Trace Context",
        url: "https://www.w3.org/TR/trace-context/",
        source: "w3.org",
        note: "W3C 标准规范 traceparent/tracestate 请求头格式，实现跨栈无损链路透传。"
      }
    ]
  },
  {
    id: "four-golden-signals",
    code: "10.03",
    categoryId: "observability",
    name: "黄金四指标",
    englishName: "The Four Golden Signals",
    tagline: "盯紧延迟、流量、错误率、饱和度看懂系统健康",
    mechanism:
      "Google SRE 提出的黄金四指标为服务监控确立了最精炼的观测坐标系：延迟（Latency，拆分成功与失败请求并盯紧 P95/P99 分位）、流量（Traffic，每秒请求或吞吐水位）、错误率（Errors，含显式 5xx 与隐式业务失败）以及饱和度（Saturation，CPU、内存、连接池与队列等稀缺资源的满载逼近度）。四者互为印证，能在用户体验受损前提前预警系统瓶颈。",
    example: {
      scenario: "核心 API 网关需要建设精简高效的值班主看板，避免上百张杂乱图表淹没重点。",
      good: "首页首屏严格围绕黄金四指标布局：P50/P99 延迟、RPS 流量曲线、5xx/超时错误率、数据库连接池饱和度；大促爬坡期连接池触达 85% 立即预警，在报错前完成扩容。",
      bad: "监控大盘堆满几十张底层磁盘/网卡指标却没有 P99 延迟与连接池饱和度，线上 CPU 仅 20% 却因线程耗尽全站瘫痪 10 分钟无人察觉。"
    },
    pitfalls: [
      "把高基数字段（如 userId、orderId、原始 URL）塞进 Metric 标签，瞬间打爆时序数据库内存。",
      "将 2ms 快速失败的 500 响应混入平均延迟计算，导致故障时延迟曲线反而显得更低。",
      "只盯基础设施指标而忽略面向用户的端到端错误率与尾延迟。"
    ],
    keywords: ["黄金四指标", "延迟 P99", "饱和度", "SRE 监控", "Metrics"],
    researchRef: "docs/research/10-observability.md#four-golden-signals",
    references: [
      {
        title: "Google SRE: SRE Responsibilities and Management Frameworks",
        url: "https://sre.google/sre-book/monitoring-distributed-systems/",
        source: "sre.google",
        note: "Google SRE 监控分布式系统经典章节，系统提出并剖析黄金四指标方法论。"
      },
      {
        title: "Metrics | OpenTelemetry",
        url: "https://opentelemetry.io/docs/concepts/signals/metrics/",
        source: "opentelemetry.io",
        note: "介绍 Counter、Gauge、Histogram 等运行时指标原语与聚合语义。"
      }
    ]
  },
  {
    id: "slow-query-log",
    code: "10.04",
    categoryId: "observability",
    name: "慢查询日志",
    englishName: "Slow Query Logging & EXPLAIN",
    tagline: "自动揪出拖垮数据库的龟速 SQL，精准开刀优化",
    mechanism:
      "数据库往往是整个系统最难水平扩展的瓶颈。开启慢查询日志（如 MySQL slow_query_log 或 PostgreSQL log_min_duration_statement + pg_stat_statements）可自动捕获超过耗时阈值的 SQL 指纹，并按总耗时、频次与扫描行数排序定位头号元凶；再配合 EXPLAIN / EXPLAIN ANALYZE 解剖执行计划，精确识别全表扫描、索引失效与磁盘排序问题，实现有据可依的精准调优。",
    example: {
      scenario: "订单表涨到 300 万行后，后台查询接口响应突然从 20ms 恶化至 840ms。",
      good: "慢查询摘要自动标出高频慢 SQL 指纹，运行 EXPLAIN ANALYZE 发现走单列索引后触发大量回表与 filesort，新建联合索引 (tenant_id, status, created_at DESC) 后耗时回落至 3.2ms。",
      bad: "数据库 CPU 飙到 100% 却未开慢日志，团队盲目加机器升配或凭感觉给每个单列乱建索引，结果写入变慢且查询依旧全表扫描。"
    },
    pitfalls: [
      "只盯着单次耗时最长的低频报表 SQL，忽视一条 80ms 但每秒跑 500 次的高频中慢 SQL。",
      "在生产库直接对 UPDATE/DELETE 执行 EXPLAIN ANALYZE 而未包在事务里回滚，造成真实数据修改。",
      "不看执行计划与字段区分度就盲目叠加多余索引，拖垮写入并干扰优化器选型。"
    ],
    keywords: ["慢查询日志", "EXPLAIN", "执行计划", "索引失效", "SQL 调优"],
    researchRef: "docs/research/10-observability.md#slow-query-log",
    references: [
      {
        title: "MySQL :: MySQL 8.4 Reference Manual :: 7.4.5 The Slow Query Log",
        url: "https://dev.mysql.com/doc/refman/8.4/en/slow-query-log.html",
        source: "dev.mysql.com",
        note: "MySQL 慢查询阈值、扫描行数过滤与摘要分析工具官方参考手册。"
      },
      {
        title: "PostgreSQL: Documentation: 19: 14.1. Using EXPLAIN",
        url: "https://www.postgresql.org/docs/current/using-explain.html",
        source: "postgresql.org",
        note: "权威解析 EXPLAIN 与 EXPLAIN ANALYZE 查询计划成本、扫描路径及注意要点。"
      }
    ]
  },
  {
    id: "audit-trail-logging",
    code: "10.05",
    categoryId: "observability",
    name: "审计留痕日志",
    englishName: "Audit Trail Logging",
    tagline: "谁在何时改了哪笔钱完整落盘，出事有据可查",
    mechanism:
      "与服务于排障的普通调试日志不同，审计留痕日志面向资金安全、权限合规与事后取证，严格按时间序完整记录每一次高敏变更的「操作主体（Who）、精确时间（When）、来源上下文、目标资源与变更前后快照（Before/After Diff）」。存储上采用只追加（Append-Only）、防篡改校验链（Checksum Chain）与独立权限隔离，确保即使发生越权或争议也能不可抵赖地还原真相。",
    example: {
      scenario: "运营后台支持人工调账、退款审批与角色权限变更，需满足财务内审与安全合规要求。",
      good: "所有高敏写操作统一写入独立 Append-Only 审计账本，完整记录 operatorId、审批单号、变更前后 JSON Diff 及顺序哈希校验值，普通研发与管理员均无权修改删除。",
      bad: "把关键操作混在普通应用日志里 7 天自动滚动清空，且只打印「修改余额成功」不记前后差值，真出账务纠纷时彻底死无对证。"
    },
    pitfalls: [
      "把审计记录和调试日志混存且保留周期过短，合规追查时早已过期丢失。",
      "只记录动作名称不记录变更前后值（Diff），无法核实具体篡改了哪一笔金额或权限。",
      "审计表与业务表同权管理，拥有高权限的运维或脚本可直接 UPDATE/DELETE 抹除痕迹。"
    ],
    keywords: ["审计日志", "防篡改", "Append-Only", "变更 Diff", "合规取证"],
    researchRef: "docs/research/10-observability.md#audit-trail-logging",
    references: [
      {
        title: "Audit trail",
        url: "https://en.wikipedia.org/wiki/Audit_trail",
        source: "en.wikipedia.org",
        note: "阐述审计追踪在金融、医疗与信息安全领域中的证据链价值与设计原则。"
      },
      {
        title: "audit trail - Glossary | CSRC",
        url: "https://csrc.nist.gov/glossary/term/audit_trail",
        source: "csrc.nist.gov",
        note: "NIST 权威定义审计追踪的安全语义与全过程可重建性标准要求。"
      }
    ]
  },
  {
    id: "flame-graph-profiling",
    code: "10.06",
    categoryId: "observability",
    name: "火焰图剖析",
    englishName: "Flame Graph Profiling",
    tagline: "用宽窄色块直观暴露最吃 CPU 的性能热点函数",
    mechanism:
      "火焰图通过对运行进程高频采样调用栈（如 perf、pprof、async-profiler），将相同前缀的调用帧横向合并堆叠成层次色块图：Y 轴表达调用栈深度，X 轴仅按字母排序合并而不代表时间轴，每个帧条的宽度严格代表该函数占用 CPU 采样的比例。一眼扫向顶部的「宽平顶（Wide Plateaus）」即可瞬间锁定真正烧掉算力的热点叶子函数，彻底取代拍脑袋猜瓶颈。",
    example: {
      scenario: "报表导出服务在高峰期 CPU 飙升至 95%，接口吞吐卡在瓶颈。",
      good: "使用 pprof 抓取 30 秒低开销 CPU 火焰图，一眼看到顶部宽达 62% 的平顶落在循环内部重复编译正则与深度反射序列化，改为预编译缓存与流式编码后 CPU 骤降至 28%。",
      bad: "不采火焰图纯靠肉眼看代码猜测，花三天优化了一个只占 1.5% CPU 的辅助循环，上线后 CPU 曲线纹丝不动。"
    },
    pitfalls: [
      "误把火焰图的 X 轴当成时间先后顺序，错把字母排序理解成函数执行时序。",
      "发布产物剥离调试符号或帧指针导致火焰图满屏 [unknown]，关键时刻看不见函数名。",
      "在生产环境误用高开销全量插桩剖析器而非低开销采样剖析，反而把线上服务拖死。"
    ],
    keywords: ["火焰图", "CPU Profiling", "宽平顶", "pprof", "性能热点"],
    researchRef: "docs/research/10-observability.md#flame-graph-profiling",
    references: [
      {
        title: "Flame Graphs",
        url: "https://www.brendangregg.com/flamegraphs.html",
        source: "brendangregg.com",
        note: "火焰图发明者 Brendan Gregg 官方主页，详解阅读法则与 CPU/Off-CPU/差分火焰图。"
      },
      {
        title: "Profiling (computer programming)",
        url: "https://en.wikipedia.org/wiki/Profiling_(computer_programming)",
        source: "en.wikipedia.org",
        note: "对比采样剖析与插桩剖析的开销特征及动态性能分析原理。"
      }
    ]
  },
  {
    id: "heap-snapshot-profiling",
    code: "10.07",
    categoryId: "observability",
    name: "内存快照排查",
    englishName: "Heap Snapshot & Memory Leak Analysis",
    tagline: "对比堆内存增长曲线，精准定位内存泄漏元凶",
    mechanism:
      "健康服务的堆内存曲线在 GC 周期下呈稳定的锯齿状回落；一旦每次 Full GC 后的波谷基线单调爬升，即存在对象无法释放的内存泄漏。通过「三快照对比法（Three-Snapshot Diff）」分别在基线与重复压测后抓取堆快照，过滤出跨周期持续净增的对象，再结合 Retained Size 与 Retainers 引用保持链顺藤摸瓜，即可精准揪出锁死 GC Root 的闭包、无界缓存或未注销监听器。",
    example: {
      scenario: "Node.js 服务端渲染进程每运行 18 小时便触发容器 OOM 被强制重启。",
      good: "在预发环境对可疑路由压测前后执行三快照对比，发现 Closure 与 EventListener 的 Retained Size 持续净增，顺着 Retainers 链条定位到全局事件总线遗漏 removeListener。",
      bad: "只靠加大容器内存上限和配定时每天重启进程续命，既掩盖真实泄漏，又在大促流量翻倍时提前 OOM 雪崩。"
    },
    pitfalls: [
      "只看对象自身的 Shallow Size 而忽略其锁住整个引用子树的 Retained Size。",
      "在承载线上高流量的单线程实例（如 Node.js）直接拉取全量堆快照，引发主线程长停顿与超时。",
      "把没有容量上限和 TTL 的全局 Map 当成缓存使用，制造隐蔽的慢速内存泄漏。"
    ],
    keywords: ["堆快照", "内存泄漏", "Retained Size", "GC 锯齿", "三快照对比"],
    researchRef: "docs/research/10-observability.md#heap-snapshot-profiling",
    references: [
      {
        title: "Record heap snapshots  |  Chrome DevTools  |  Chrome for Developers",
        url: "https://developer.chrome.com/docs/devtools/memory-problems/heap-snapshots",
        source: "developer.chrome.com",
        note: "Chrome DevTools 官方指南，详述三快照对比法、Shallow/Retained Size 与引用链排查。"
      },
      {
        title: "Using Heap Snapshot | Node.js Learn",
        url: "https://nodejs.org/en/learn/diagnostics/memory/using-heap-snapshot",
        source: "nodejs.org",
        note: "讲解 Node.js 生产与预发环境下安全采集与分析堆快照的实践与停顿风险提示。"
      }
    ]
  },
  {
    id: "alert-noise-reduction",
    code: "10.08",
    categoryId: "observability",
    name: "告警收敛降噪",
    englishName: "Alert Aggregation & Fatigue Reduction",
    tagline: "合并风暴告警、只发可行动提醒，告别狼来了",
    mechanism:
      "当基础设施或核心依赖抖动时，缺乏治理的监控系统会在几秒内向值班人员倾泻上百条派生告警，引发严重的「告警疲劳（Alert Fatigue）」并掩盖真正根因。告警收敛坚持「按症状告警、非紧急不呼叫（Page）」，依托 Alertmanager 等引擎的去重（Deduplication）、分组（Grouping）、根因抑制（Inhibition）与维护静默（Silencing）机制，将风暴收束为一条附带 Runbook 的精准可行动事件。",
    example: {
      scenario: "缓存集群主从切换引发下游十余个微服务瞬时超时，曾一次性轰炸值班群 120+ 条电话与消息。",
      good: "配置 Alertmanager 按故障域分组、加 2 分钟持续时长过滤，并设置「底层 Redis 不可用」抑制下游接口超时派生告警，同类故障收敛为 1 条带排障手册链接的高优事件。",
      bad: "给每台机器 CPU > 80% 持续 10 秒都配夜间电话告警，值班工程师每晚被吵醒五次，最终全员静音屏蔽，真正 P0 故障来临时无人响应。"
    },
    pitfalls: [
      "对瞬时毛刺未设置持续时长（for）与恢复迟滞，导致反复触发/恢复刷屏（Flapping）。",
      "把不需要人类立刻介入的信息发成电话 Page 告警，迅速透支团队响应信任。",
      "告警消息干瘪缺乏看板直达链接与 Runbook 处置步骤，值班半夜现场盲翻文档。"
    ],
    keywords: ["告警收敛", "告警疲劳", "Alertmanager", "根因抑制", "Runbook"],
    researchRef: "docs/research/10-observability.md#alert-noise-reduction",
    references: [
      {
        title: "Google SRE: Time Series Database for Monitoring and Alerting",
        url: "https://sre.google/sre-book/practical-alerting/",
        source: "sre.google",
        note: "阐述面向用户症状的实用告警设计哲学，确保每条 Page 告警紧急且可行动。"
      },
      {
        title: "Alertmanager | Prometheus",
        url: "https://prometheus.io/docs/alerting/latest/alertmanager/",
        source: "prometheus.io",
        note: "详解 Prometheus Alertmanager 的去重、分组、路由、抑制与静默核心机制。"
      }
    ]
  },
  {
    id: "funnel-telemetry",
    code: "10.09",
    categoryId: "observability",
    name: "核心漏斗埋点",
    englishName: "Conversion Funnel Telemetry",
    tagline: "追踪关键转化与异常中断，用数据替代拍脑袋",
    mechanism:
      "纯技术监控只能证明接口返回了 HTTP 200，却发现不了前端按钮被遮挡、验证码难产或引导文案令人困惑造成的业务腰斩。核心漏斗埋点将关键用户旅程拆解为有序事件节点（如 Visit → Cart → Pay → Done），统一跨端事件契约与维度属性（版本、平台、错误码），实时度量每一步转化率与流失拐点，既驱动产品迭代决策，又充当业务级异常哨兵。",
    example: {
      scenario: "电商结账页新版本上线后，后端 5xx 错误率为 0，但当日成交额异常下跌。",
      good: "核心转化漏斗实时报警显示「进入支付页 → 支付完成」一步在 iOS 17 版本从 74% 骤降至 21%，按客户端版本与设备维度下钻 15 分钟即定位低版本 WebView 遮挡提交按钮。",
      bad: "产品上线后全靠「我感觉体验变顺了」拍脑袋复盘，只埋了最终成交成功事件却没埋入口与中途失败原因，转化腰斩三天后看财务报表才惊觉异常。"
    },
    pitfalls: [
      "只埋最终成功节点而缺少入口与失败原因事件，发现下跌却无从定位卡在哪一环。",
      "各端事件名与属性口径分裂（如 Web 叫 pay_click、iOS 叫 clickPay），报表无法对齐。",
      "无节制堆砌数百个无人消费的僵尸埋点，拖累前端包体积却疏于守护核心漏斗校验。"
    ],
    keywords: ["漏斗分析", "转化率", "业务埋点", "维度下钻", "数据驱动"],
    researchRef: "docs/research/10-observability.md#funnel-telemetry",
    references: [
      {
        title: "Funnel analysis",
        url: "https://en.wikipedia.org/wiki/Funnel_analysis",
        source: "en.wikipedia.org",
        note: "定义转化漏斗分析模型，用于量化多步骤流程中的摩擦阻力与流失环节。"
      },
      {
        title: "Funnels - Docs - PostHog",
        url: "https://posthog.com/docs/product-analytics/funnels",
        source: "posthog.com",
        note: "介绍现代产品分析漏斗的事件序列建模、转化窗口与多维度细分排障方法。"
      }
    ]
  },
  {
    id: "slo-error-budget",
    code: "10.10",
    categoryId: "observability",
    name: "SLO 错误预算",
    englishName: "SLO & Error Budgets",
    tagline: "量化允许出错的额度，平衡发新功能与稳线上",
    mechanism:
      "追求 100% 永不宕机既不经济也会彻底锁死功能迭代。SLO 错误预算体系先用面向用户真实体验的 SLI（如 30 天内 <200ms 成功请求占比）确立明确的内部可靠性目标 SLO（如 99.9%），并将剩余的 1 - SLO（0.1%，约 43 分钟）定义为团队可消耗的「错误预算」。配合事前签署的预算政策：预算充裕时放心高频发布与创新，预算燃烧过快或耗尽时自动冻结新需求并转向稳定性治理。",
    example: {
      scenario: "产品团队催着每周发新需求，运维团队却因近期频繁故障要求无限期封版，双方陷入扯皮。",
      good: "共同约定 28 天 99.9% 可用性 SLO 与错误预算政策：当某月因发布失误烧掉 85% 预算并触发 Burn Rate 告警时，按既定规则暂停新特性一周集中补齐灰度与回滚自动化，恢复后立即解冻。",
      bad: "拍脑袋把所有边缘服务都定成 99.999% 却从不落地执行政策，要么一次小抖动就停摆，要么预算烧光仍继续硬推发布，SLO 彻底流于形式。"
    },
    pitfalls: [
      "脱离业务成本盲目把 SLO 设成 99.999%，导致容错额度近乎为零而被团队架空。",
      "只挂 SLO 大盘不签错误预算执行政策，预算耗尽后照发不误失去约束意义。",
      "选用机器存活率等脱离用户感受的指标作为 SLI，仪表盘 100% 绿灯但用户早已打不开页面。"
    ],
    keywords: ["SLO", "SLI", "错误预算", "Burn Rate", "发布治理"],
    researchRef: "docs/research/10-observability.md#slo-error-budget",
    references: [
      {
        title: "Google SRE - Defining slo: service level objective meaning",
        url: "https://sre.google/sre-book/service-level-objectives/",
        source: "sre.google",
        note: "Google SRE 权威阐释 SLI、SLO、SLA 三层指标体系与面向用户的可靠性量化方法。"
      },
      {
        title: "Google SRE - Error Budget Policy for Service Reliability",
        url: "https://sre.google/workbook/error-budget-policy/",
        source: "sre.google",
        note: "提供可落地的错误预算治理政策模板，用客观额度平衡发布速度与线上稳态。"
      }
    ]
  }
] as const;
