import type { PrincipleItem } from "../../types/atlas";

export const CAT03_PRINCIPLES: readonly PrincipleItem[] = [
  {
    id: "api-idempotency",
    code: "03.01",
    categoryId: "api-contracts",
    name: "接口幂等性",
    englishName: "API Idempotency",
    tagline: "同一个请求重复点十次，结果只生效一次",
    mechanism:
      "在弱网超时、网关重发或用户连点场景下，客户端无法判断上次写请求是否已在服务端落盘，只能发起重试。接口幂等性要求客户端为每次业务意图生成唯一 Idempotency-Key，服务端在同一事务边界内以唯一索引记录该键与执行状态，并将首次响应快照持久化；后续携同键到达的重试直接短路返回缓存结果，若参数指纹变化则拒绝执行，从根源消除重复扣款与重复建单。",
    example: {
      good: "前端在进入支付页时生成 UUID 作为 Idempotency-Key 请求头；后端在扣款事务内写入幂等表唯一键并缓存结果，重复提交直接返回同一笔支付单号。",
      bad: "仅靠前端按钮置灰防连点，服务端未做幂等去重；网络抖动触发客户端 SDK 自动重试后，用户银行卡被连续扣款三次。",
      scenario: "支付扣款、订单创建、优惠券发放、账户转账、第三方代付接口等所有非天然幂等的 POST 写入链路。"
    },
    pitfalls: [
      "把幂等键仅放在易失内存或与业务库分离的缓存中，进程崩溃会导致“业务已成功但幂等键丢失”的双花风险。",
      "未校验相同幂等键对应的请求参数指纹，导致客户端误用旧键提交新金额时悄无声息返回了错误的历史响应。",
      "幂等记录未设计合理保留期（如 24–72 小时）与并发处理中状态（409 Conflict / 等待），造成存储无限膨胀或并发穿透。"
    ],
    keywords: [
      "Idempotency-Key",
      "防重放",
      "安全重试",
      "唯一索引去重",
      "支付幂等"
    ],
    researchRef: "docs/research/03-api-contracts.md#api-idempotency",
    references: [
      {
        title: "Idempotent requests | Stripe API Reference",
        url: "https://stripe.com/docs/api/idempotent_requests",
        source: "stripe.com",
        note: "工业界标杆级的 Idempotency-Key 协议设计，涵盖原子状态锁、参数指纹比对与响应快照复放。"
      },
      {
        title: "Making retries safe with idempotent APIs — Amazon Builders' Library",
        url: "https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/",
        source: "aws.amazon.com",
        note: "从分布式故障与重试风暴视角，系统剖析客户端令牌、服务端状态机持久化与清理策略。"
      }
    ]
  },
  {
    id: "contract-first",
    code: "03.02",
    categoryId: "api-contracts",
    name: "契约优先",
    englishName: "Contract-First API Design",
    tagline: "先定死 OpenAPI 文档，前后端再并行开发",
    mechanism:
      "契约优先把机器可读的接口规范（如 OpenAPI / JSON Schema / Protobuf）提升为前后端协同的单一事实来源（Single Source of Truth）。在写任何业务实现之前，各方通过 PR 评审锁定路径、字段类型、可空性与错误码；契约一经冻结，工具链即刻生成前端 TypeScript 类型与 Mock Server、后端路由桩与参数校验器，将串行等待变为高效并行，并借 CI 契约 diff 守住集成底线。",
    example: {
      good: "需求启动首日评审合并 openapi.yaml，自动生成前端 SDK 类型与 Prism Mock 服务，后端实现校验中间件；联调日零字段改名扯皮。",
      bad: "后端写完代码再口头告知字段，前端按截图硬猜可空性，联调阶段才发现金额一会儿是字符串一会儿是数字，反复返工。",
      scenario: "多端（Web/iOS/Android/小程序）并行迭代、微服务跨团队协作、对外开放平台 API 研发。"
    },
    pitfalls: [
      "只编写“200 成功示例”而遗漏 4xx/5xx 错误体、枚举取值与 nullable 约束，导致联调时依然频发空指针异常。",
      "把契约文档当成一次性文档而未接入 CI 校验与代码生成，上线两周后代码实现与 OpenAPI 迅速脱节。"
    ],
    keywords: [
      "OpenAPI",
      "Schema-First",
      "前后端并行",
      "类型生成",
      "契约测试"
    ],
    researchRef: "docs/research/03-api-contracts.md#contract-first",
    references: [
      {
        title: "OpenAPI Specification - Version 3.2 | Swagger",
        url: "https://swagger.io/specification/",
        source: "swagger.io",
        note: "阐述语言无关的 RESTful 接口描述标准如何统一设计评审、文档、Mock 与代码生成工具链。"
      },
      {
        title: "OpenAPI Specification v3.2.1",
        url: "https://spec.openapis.org/oas/latest.html",
        source: "spec.openapis.org",
        note: "OpenAPI 官方正式规范，定义完整的 Paths、Components、Schemas 与严格约束语法。"
      }
    ]
  },
  {
    id: "cursor-pagination",
    code: "03.03",
    categoryId: "api-contracts",
    name: "游标分页",
    englishName: "Cursor / Keyset Pagination",
    tagline: "靠定位符翻页，杜绝深分页卡死和漏数据",
    mechanism:
      "传统的 LIMIT N OFFSET M 分页迫使数据库先扫描并排序前 M+N 行再丢弃前 M 行，翻到深页时耗时呈线性恶化；且当列表头部实时插入新数据时，偏移窗口会发生漂移导致条目重复或遗漏。游标分页将上一页末条记录的有序唯一键（如 (created_at, id)）编码为不透明 cursor，下一页直接用 WHERE 索引范围寻址，恒定保持 O(log N) 查询耗时并保证滚动一致性。",
    example: {
      good: "接口返回 { items, next_cursor, has_more }，服务端解码游标后执行 WHERE (created_at, id) < (?, ?) ORDER BY created_at DESC, id DESC LIMIT 20，翻到万页仍 5ms 内响应。",
      bad: "暴露 ?page=5000&size=20 直接拼 SQL OFFSET 100000，被爬虫遍历直接打满主库 CPU，且用户下拉刷出大面积重复内容。",
      scenario: "信息流瀑布滚动、聊天记录加载、审计日志检索、大数据量同步导出 API。"
    },
    pitfalls: [
      "仅用可能重复的 created_at 时间戳作为游标键，同一毫秒内多条记录会被跳过；必须拼接唯一主键 id 作为决胜列。",
      "把原始 SQL 字段名或明文主键值暴露为游标参数导致客户端私自拼接依赖；应统一 Base64 编码为不透明令牌。",
      "在强依赖任意跳页的传统小型后台报表中生搬游标分页，反而降低操作效率，应按交互形态理性选型。"
    ],
    keywords: [
      "Keyset Pagination",
      "深分页优化",
      "Seek Method",
      "不透明游标",
      "防数据漂移"
    ],
    researchRef: "docs/research/03-api-contracts.md#cursor-pagination",
    references: [
      {
        title: "We need tool support for keyset pagination",
        url: "https://use-the-index-luke.com/no-offset",
        source: "use-the-index-luke.com",
        note: "经典 SQL 索引专栏，从执行计划与磁盘 I/O 层面揭示 OFFSET 的致命缺陷与 Keyset 分页优势。"
      },
      {
        title: "Evolving API Pagination at Slack | Engineering at Slack",
        url: "https://slack.engineering/evolving-api-pagination-at-slack/",
        source: "slack.engineering",
        note: "Slack 工程团队复盘其大规模开放 API 从页码分页平滑演进到游标分页的真实架构经验。"
      }
    ]
  },
  {
    id: "unified-error-codes",
    code: "03.04",
    categoryId: "api-contracts",
    name: "统一错误码",
    englishName: "Standardized Error Responses (RFC 9457)",
    tagline: "报错结构标准化，前端不再猜字符串文案",
    mechanism:
      "良好的错误协议区分面向协议层的 HTTP 状态码与面向业务逻辑的稳定机器错误码。遵循 RFC 9457（Problem Details）或 Google AIP-193 范式，所有失败响应统一返回固定结构（如 code、title/message、trace_id 及字段级 errors 数组）：前端拦截器依据稳定 code 精确做多语言提示、表单高亮或登录跳转，运维与研发则凭 trace_id 秒级串联后端日志。",
    example: {
      good: "余额不足时返回 HTTP 422 与标准 JSON { type, code: \"INSUFFICIENT_BALANCE\", detail, trace_id }，前端按 code 映射弹窗并引导充值。",
      bad: "所有错误一律返回 HTTP 200，报错体随开发者心情写成 { err: \"余额不够\" } 或纯文本，前端被迫用 includes(\"余额\") 写脆弱分支。",
      scenario: "全站 REST/RPC API 网关统一异常拦截、多语言国际化客户端、对外开放平台 SDK 封装。"
    },
    pitfalls: [
      "所有失败均返回 HTTP 200 OK，导致网关错误率监控、APM 告警与客户端标准重试机制全面失明。",
      "将数据库原始报错、SQL 片段或内部堆栈直接暴露在响应体中，既泄露系统安全信息又给用户展示无法理解的错误。",
      "错误码随意修改或在不同接口中含义漂移，破坏既有客户端的分支处理逻辑。"
    ],
    keywords: [
      "RFC 9457",
      "Problem Details",
      "AIP-193",
      "trace_id",
      "错误信封"
    ],
    researchRef: "docs/research/03-api-contracts.md#unified-error-codes",
    references: [
      {
        title: "RFC 9457: Problem Details for HTTP APIs",
        url: "https://www.rfc-editor.org/rfc/rfc9457.html",
        source: "rfc-editor.org",
        note: "IETF 正式标准（取代 RFC 7807），定义 application/problem+json 标准错误结构与扩展机制。"
      },
      {
        title: "AIP-193: Errors",
        url: "https://google.aip.dev/193",
        source: "google.aip.dev",
        note: "Google API 错误规范，阐明机器可读 reason、本地化文案与字段级校验错误的标准载体。"
      }
    ]
  },
  {
    id: "conditional-etag",
    code: "03.05",
    categoryId: "api-contracts",
    name: "条件请求 ETag",
    englishName: "Conditional Requests & ETag",
    tagline: "内容没变直接返回 304，省带宽提速度",
    mechanism:
      "HTTP ETag 是资源特定版本的内容指纹。在读路径中，客户端再次请求时附带 If-None-Match 请求头，若服务端比对版本未变则直接返回空响应体的 304 Not Modified，显著节约下行带宽与解析耗时；在写路径中，客户端更新资源时携带 If-Match，若版本已被他人改写则服务端返回 412 Precondition Failed，借助协议层原生能力实现无锁乐观并发控制。",
    example: {
      good: "配置字典接口响应 ETag: \"cfg-v7\"，App 每次启动携带 If-None-Match 验证，未变更时 304 毫秒级返回，出口流量锐减 70%。",
      bad: "高频轮询接口每次都全量序列化并返回几百 KB 相同的 JSON 列表，既浪费用户移动流量又推高网关带宽与客户端重渲染开销。",
      scenario: "客户端配置下发、静态字典与菜单接口、高读低写详情页缓存协商、协作编辑防覆盖（If-Match）。"
    },
    pitfalls: [
      "在多机集群中使用本地文件 inode 生成 ETag，导致负载均衡切换节点后同一内容指纹失效、命中率归零。",
      "服务端先跑完重型查询并序列化全量 JSON 后才算 ETag 哈希，虽省了网络传输却未减轻数据库计算负担；应优先基于轻量 version 或 updated_at 提前短路。"
    ],
    keywords: [
      "ETag",
      "If-None-Match",
      "304 Not Modified",
      "If-Match",
      "协商缓存"
    ],
    researchRef: "docs/research/03-api-contracts.md#conditional-etag",
    references: [
      {
        title: "ETag header - HTTP | MDN",
        url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/ETag",
        source: "developer.mozilla.org",
        note: "详述强/弱 ETag 指纹语法、缓存命中验证及防止并发更新覆盖（Mid-air Collision）的用法。"
      },
      {
        title: "HTTP conditional requests - HTTP | MDN",
        url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Conditional_requests",
        source: "developer.mozilla.org",
        note: "完整梳理 If-None-Match、If-Match 与 304/412 状态码在 HTTP 协议层的完整交互流程。"
      }
    ]
  },
  {
    id: "api-versioning",
    code: "03.06",
    categoryId: "api-contracts",
    name: "接口版本控制",
    englishName: "API Versioning",
    tagline: "靠路径或请求头隔离版本，升级不炸老用户",
    mechanism:
      "面对无法强制即时升级的原生 App 与外部生态集成方，任何字段删改、类型变化或语义调整都属于破坏性变更。通过 URI 主版本前缀（如 /v1、/v2）或显式版本请求头（如按发布日期标识的 API-Version）划定清晰隔离边界，配合统一内核上的版本适配转换层，以及 Deprecation/Sunset 响应头与流量观测，让新旧版本在迁移期内和平共处、平滑退场。",
    example: {
      good: "计费金额从浮点元重构为整数分时，保留 /v1 接口兼容旧客户，同步开放 /v2 并复用同一核心业务服务，下发 Sunset 头提示 6 个月后下线 v1。",
      bad: "直接在原接口把 price 字段改为 price_cents 上线，瞬间导致尚未升级商店版本的百万存量 iOS/Android 客户端集体崩溃。",
      scenario: "对外开放平台、长期存续的原生移动端后端、金融及 B2B 合作伙伴集成接口。"
    },
    pitfalls: [
      "把可以向后兼容新增字段的小改也动辄升主版本，迅速堆出 v1–v8 维护地狱。",
      "每新增一个版本就把整套 Controller 与 Service 复制粘贴一份，导致线上修 Bug 必须改多份代码、行为逐渐分叉。"
    ],
    keywords: [
      "API Versioning",
      "路径版本",
      "请求头版本",
      "Deprecation",
      "破坏性变更隔离"
    ],
    researchRef: "docs/research/03-api-contracts.md#api-versioning",
    references: [
      {
        title: "AIP-185: API Versioning",
        url: "https://google.aip.dev/185",
        source: "google.aip.dev",
        note: "Google 官方版本控制规范，明确主版本号编码、稳定性通道与破坏性升级边界。"
      },
      {
        title: "APIs as infrastructure: future-proofing Stripe with versioning",
        url: "https://stripe.com/blog/api-versioning",
        source: "stripe.com",
        note: "揭秘 Stripe 如何用日期版本与声明式兼容转换层，在单一主干代码上同时稳定支撑数年历史版本。"
      }
    ]
  },
  {
    id: "request-batching",
    code: "03.07",
    categoryId: "api-contracts",
    name: "请求批处理",
    englishName: "Request Batching",
    tagline: "把几十次碎查询拼成一次请求减少网络往返",
    mechanism:
      "在高延迟无线网络或跨机房微服务调用链中，零散发送几十次小请求的开销主要消耗在 TCP/TLS 往返、网关鉴权与线程调度上，而非有效载荷本身。通过提供显式批量端点（如 POST /v1/users:batchGet）或在 BFF/聚合层引入 DataLoader 微批处理机制，把同一渲染周期内的离散主键查询自动合并去重为单次网络往返，大幅降低尾延迟与网关 QPS 压力。",
    example: {
      good: "列表页收集 40 条动态的作者 ID，通过单次 POST /v1/users:batchGet 批量取回并按 ID 映射渲染，接口耗时从 900ms 降至 180ms。",
      bad: "列表中每张卡片组件各自在挂载时发一次 GET /v1/users/:id，打开页面瞬间并发轰炸出 40 个重复的碎请求触发浏览器排队阻塞。",
      scenario: "列表页关联实体补全、微服务内部主键批量读取、批量已读状态上报与埋点聚合上传。"
    },
    pitfalls: [
      "未限制单批最大条数（如上限 100–500 条），客户端一次传入上万个 ID 直接打爆网关超时、内存或 SQL 参数上限。",
      "忽略批量接口的部分失败语义与结果顺序对齐，导致单条记录不存在时整批报错或前端映射错位。"
    ],
    keywords: [
      "BatchGet",
      "DataLoader",
      "微批处理",
      "减少 RTT",
      "请求合并"
    ],
    researchRef: "docs/research/03-api-contracts.md#request-batching",
    references: [
      {
        title: "AIP-231: Batch methods: Get",
        url: "https://google.aip.dev/231",
        source: "google.aip.dev",
        note: "Google 批量读取接口设计指南，详述请求体结构、数量上限、顺序一致性与原子性约束。"
      },
      {
        title: "graphql/dataloader",
        url: "https://github.com/graphql/dataloader",
        source: "github.com",
        note: "经典的微批处理与单请求内去重工具，示范如何在单次事件循环内透明合并离散数据拉取。"
      }
    ]
  },
  {
    id: "server-sent-events",
    code: "03.08",
    categoryId: "api-contracts",
    name: "服务端推送 SSE",
    englishName: "Server-Sent Events (SSE)",
    tagline: "单向实时流优先用 SSE，别盲目上全双工",
    mechanism:
      "当业务仅需服务端持续向客户端推送事件流（而客户端控制指令靠常规 HTTP 请求发送）时，Server-Sent Events 直接基于标准 HTTP 长连接以 text/event-stream 格式逐帧推送 data: 消息。相比 WebSocket，SSE 无需协议升级与自定义心跳状态机，天然复用现有 HTTP 鉴权、负载均衡与代理基础设施，并原生内置断线自动重连与 Last-Event-ID 断点续传能力。",
    example: {
      good: "AI 对话流式输出与构建日志面板使用 SSE 逐块推送文本增量，配合 HTTP/2 多路复用和 Last-Event-ID 实现无感重连。",
      bad: "只需单向展示任务进度条却硬上全套 WebSocket 网关集群与自定义重连心跳，运维成本翻倍且常被企业防火墙拦截。",
      scenario: "LLM 流式打字机响应、CI/CD 实时构建日志、行情/通知单向播报、后台导出进度推送。"
    },
    pitfalls: [
      "在 HTTP/1.1 环境下受浏览器同域最多 6 个并发连接限制，多开标签页会卡死普通接口；生产务必启用 HTTP/2。",
      "未关闭 Nginx/网关响应缓冲（X-Accel-Buffering: no），导致分片消息被代理攒到连接断开才一次性吐出，失去实时性。"
    ],
    keywords: [
      "SSE",
      "EventSource",
      "text/event-stream",
      "Last-Event-ID",
      "流式响应"
    ],
    researchRef: "docs/research/03-api-contracts.md#server-sent-events",
    references: [
      {
        title: "Using server-sent events - Web APIs | MDN",
        url: "https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events/Using_server-sent_events",
        source: "developer.mozilla.org",
        note: "全面讲解 EventSource 客户端 API、事件流报文格式、自定义事件类型与重连行为。"
      },
      {
        title: "HTML Standard — Server-sent events",
        url: "https://html.spec.whatwg.org/multipage/server-sent-events.html",
        source: "html.spec.whatwg.org",
        note: "WHATWG 官方标准规范，精确定义流解析状态机与 Last-Event-ID 断点续传协议。"
      }
    ]
  },
  {
    id: "webhook-callbacks",
    code: "03.09",
    categoryId: "api-contracts",
    name: "Webhook 回调",
    englishName: "Webhooks & Async Callbacks",
    tagline: "耗时任务先应答受理，算完再主动通知对方",
    mechanism:
      "针对视频转码、跨行支付清算、批量报表生成等耗时数秒乃至数分钟的异步作业，同步阻塞 HTTP 连接会迅速耗尽线程池并触碰网关超时。Webhook 模式让服务端先持久化任务并立即返回 202 Accepted（附 job_id），后台 Worker 完成后再向订阅方预注册的 HTTPS 端点发起带 HMAC 签名的回调 POST；配合指数退避重试与 event_id 幂等消费，实现可靠且松耦合的跨系统事件协作。",
    example: {
      good: "视频转码提交接口 20ms 返回 202 与 job_id；后台转码完成后携带 X-Signature 与 event_id 回调业务系统，接收端验签入队即回 200 OK。",
      bad: "让客户端保持 HTTP 长连接干等 90 秒或每秒盲目轮询查询状态，触发网关 504 超时并给服务端制造大量无效查询压力。",
      scenario: "支付通道异步清算通知、Git 代码仓库事件触发 CI、媒体转码/AI 批处理完成回调、第三方 SaaS 事件订阅。"
    },
    pitfalls: [
      "接收端未验证 HMAC 签名与时间戳窗口，攻击者可伪造“支付成功”回调报文直接绕过付款流程。",
      "接收端在 Webhook 入口同步执行耗时业务导致响应超时，触发发送端不断重发并引发重复处理风暴；应先速回 2xx 再异步消化。",
      "未按 event_id 做幂等去重，发送端采用“至少一次投递”重试时造成同一业务事件被重复执行。"
    ],
    keywords: [
      "Webhook",
      "202 Accepted",
      "HMAC 验签",
      "指数退避重试",
      "异步回调"
    ],
    researchRef: "docs/research/03-api-contracts.md#webhook-callbacks",
    references: [
      {
        title: "Receive Stripe events in your webhook endpoint | Stripe Documentation",
        url: "https://docs.stripe.com/webhooks",
        source: "docs.stripe.com",
        note: "Webhook 工程黄金实践：详述异步事件投递、签名校验、速回 2xx、重试策略与幂等处理。"
      },
      {
        title: "Webhook - Wikipedia",
        url: "https://en.wikipedia.org/wiki/Webhook",
        source: "en.wikipedia.org",
        note: "介绍 Webhook 作为反向 HTTP 回调机制的起源、事件驱动语义与典型应用场景。"
      }
    ]
  },
  {
    id: "graceful-schema-evolution",
    code: "03.10",
    categoryId: "api-contracts",
    name: "优雅字段演进",
    englishName: "Backward-Compatible Schema Evolution",
    tagline: "接口只增不删旧字段，确保天然向后兼容",
    mechanism:
      "比频繁拆分大版本更低成本的演进哲学是“只增不删、扩展—迁移—收缩（Expand & Contract）”。服务端新增可选输出字段、绝不随意变更已有字段类型或将旧可选参数改为必填；消费端则贯彻宽容读取者（Tolerant Reader）原则，只读取自己关心的字段并自动忽略未知新字段。只有当埋点证实所有历史客户端已迁移完毕后，才在独立周期内安全下线废弃字段。",
    example: {
      good: "地址字段从纯文本升级为结构化对象时，先新增 structured_address 并继续兼容输出原 address，待旧端全部升级后再择期废弃旧字段。",
      bad: "直接把旧字段 userName 改名为 displayName 或把整型 status 改为字符串枚举，发版即刻导致存量客户端和下游合作方全线解析报错。",
      scenario: "持续迭代的 REST/GraphQL/gRPC 契约、事件消息 Schema（Kafka/Protobuf）演进、多版本移动端并存期。"
    },
    pitfalls: [
      "客户端反序列化开启“遇到未知 JSON 字段即抛异常”的严格校验，导致服务端哪怕做最安全的字段新增也会击穿老版本 App。",
      "图省事复用已被废弃的旧字段名承载全新业务语义，造成新老客户端在同一字段上读出完全矛盾的数据。"
    ],
    keywords: [
      "向后兼容",
      "Tolerant Reader",
      "Expand-Contract",
      "只增不删",
      "Schema Evolution"
    ],
    researchRef: "docs/research/03-api-contracts.md#graceful-schema-evolution",
    references: [
      {
        title: "AIP-180: Backwards compatibility",
        url: "https://google.aip.dev/180",
        source: "google.aip.dev",
        note: "Google API 向后兼容性红线清单，精准区分安全增量演进与破坏性变更。"
      },
      {
        title: "Tolerant Reader",
        url: "https://martinfowler.com/bliki/TolerantReader.html",
        source: "martinfowler.com",
        note: "Martin Fowler 阐述消费方如何通过忽略未知字段与最小依赖解析，与服务端协同实现无痛演进。"
      }
    ]
  }
] as const;
