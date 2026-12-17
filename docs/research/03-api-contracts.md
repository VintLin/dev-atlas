# 03 · 接口设计与前后端契约（API & Contracts）研究档案

> 本档案收录 DevAtlas 第 03 大类共 10 项原则（`03.01`–`03.10`）的权威文献链接、核心要点摘录、典型工程实践与常见误区，对应数据文件 [`src/data/categories/cat03.ts`](../../src/data/categories/cat03.ts) 与动态图谱 [`src/components/illustrations/cat03.tsx`](../../src/components/illustrations/cat03.tsx)。

---

<a id="api-idempotency"></a>
## 03.01 接口幂等性（API Idempotency）

- **一句话核心**：同一个请求重复点十次，结果只生效一次。
- **权威参考资料**：
  1. [Idempotent requests | Stripe API Reference](https://stripe.com/docs/api/idempotent_requests)（`stripe.com`）— 详述通过 `Idempotency-Key` 请求头保障 `POST` 支付与扣款请求在网络超时重试时零重复入账的工业级范式。
  2. [Making retries safe with idempotent APIs — Amazon Builders' Library](https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/)（`aws.amazon.com`）— 从分布式系统故障模型出发，剖析客户端 token 生成、服务端原子状态机持久化与过期回收策略。
- **核心要点摘录**：
  - HTTP `GET`/`PUT`/`DELETE` 在语义上天然要求幂等，而创建类 `POST` 接口在超时、弱网或用户连点时极易产生重复提交。
  - 客户端生成唯一 `Idempotency-Key`（如 UUID v4），服务端在同一数据库事务内以唯一约束写入幂等记录并锁定状态（`IN_PROGRESS` / `COMPLETED`）。
  - 首次执行完成后缓存响应快照（状态码 + 响应体）；后续携带相同 Key 的重试直接短路返回同一结果，若参数指纹不一致则返回 `422`/`409` 报错防止误用。
- **工程落地案例**：
  - 电商支付扣款接口 `POST /v1/charges`：前端进入结算页即生成 `Idempotency-Key`，用户连点或网关超时重试时，服务端凭唯一索引拦截重复扣款并原样返回首次生成的支付单号。
- **常见误区**：
  - 仅靠前端按钮置灰或防抖，无法防御网络丢包导致的 SDK 自动重试与恶意重放。
  - 将幂等键仅存于易失的内存/Redis 而未与业务写入构成原子边界，进程崩溃后仍可能出现“钱扣了但幂等键未落盘”的双花漏洞。

---

<a id="contract-first"></a>
## 03.02 契约优先（Contract-First API Design）

- **一句话核心**：先定死 OpenAPI 文档，前后端再并行开发。
- **权威参考资料**：
  1. [OpenAPI Specification - Version 3.2 | Swagger](https://swagger.io/specification/)（`swagger.io`）— 阐述语言无关的 RESTful 接口描述规范如何让团队与工具链在不阅读源码的前提下就接口达成一致。
  2. [OpenAPI Specification v3.2.1](https://spec.openapis.org/oas/latest.html)（`spec.openapis.org`）— OpenAPI 官方正式规范，完整定义 Paths、Schemas、Components、响应码与 RFC 2119 约束级别。
- **核心要点摘录**：
  - 契约优先将 `openapi.yaml` 提升为单一事实来源（Single Source of Truth），在编写业务代码之前通过 PR 评审锁定字段命名、类型、可空性与错误码。
  - 契约冻结后，前端立即基于规范生成 TypeScript 类型、API Client 与 Mock Server，后端同步生成路由桩与参数校验器，实现真正并行开发。
  - CI 阶段引入 OpenAPI Diff 与契约测试，在合并前自动拦截破坏性变更。
- **工程落地案例**：
  - 跨端协作开发新模块时，评审合并 `openapi.yaml` 后，CI 自动发布 `@org/api-types` 与 Prism Mock 地址；前端 3 天完成交互联调，后端专注实现，集成日零字段扯皮。
- **常见误区**：
  - 先写代码再靠注解导出文档（Code-First），导致前端必须苦等后端写完才拿到字段定义，且文档长期滞后于真实实现。
  - 只写“200 成功示例”而忽略 `4xx`/`5xx` 错误体、枚举边界与 `nullable` 语义，联调时依然频发空指针异常。

---

<a id="cursor-pagination"></a>
## 03.03 游标分页（Cursor / Keyset Pagination）

- **一句话核心**：靠定位符翻页，杜绝深分页卡死和漏数据。
- **权威参考资料**：
  1. [We need tool support for keyset pagination](https://use-the-index-luke.com/no-offset)（`use-the-index-luke.com`）— 深入分析 `OFFSET N` 为何迫使数据库扫描并丢弃前 N 行，以及 Keyset 分页如何借索引维持 O(log N) 稳定耗时。
  2. [Evolving API Pagination at Slack | Engineering at Slack](https://slack.engineering/evolving-api-pagination-at-slack/)（`slack.engineering`）— 分享 Slack API 在数据量增长百倍后，从页码分页全面演进为不透明 `next_cursor` 分页的实战复盘。
- **核心要点摘录**：
  - `LIMIT 20 OFFSET 100000` 会让数据库先排序扫描 100,020 条记录再丢弃前 10 万条，深分页时 CPU 与 I/O 呈线性恶化。
  - 在动态写入流中（如消息流、订单流），新记录插入会导致 `OFFSET` 偏移窗口漂移，引发重复条目或漏数据。
  - 游标分页把上一页末条记录的有序唯一键（如 `(created_at, id)`）编码为不透明 `cursor`，下一页直接执行 `WHERE (created_at, id) < (?, ?) ORDER BY created_at DESC, id DESC LIMIT 20`，直达 B+ 树定位点。
- **工程落地案例**：
  - 社交信息流与审计日志 API：统一返回 `{ items, next_cursor, has_more }`，即使翻到第 10,000 页，单次 SQL 查询耗时仍稳定在 5ms 以内，且新消息到达不会造成条目重复。
- **常见误区**：
  - 游标仅用可能重复的 `created_at` 时间戳作为定位点，同一毫秒产生多条记录时会漏掉数据；必须拼接主键 `id` 作为决胜字段（Tie-breaker）。
  - 在需要任意跳页的传统后台报表中强行套用游标分页，反而损害交互；应区分“无限流/大表导出（游标）”与“小规模跳页后台（页码 + 延迟关联）”。

---

<a id="unified-error-codes"></a>
## 03.04 统一错误码（Standardized Error Responses / RFC 9457）

- **一句话核心**：报错结构标准化，前端不再猜字符串文案。
- **权威参考资料**：
  1. [RFC 9457: Problem Details for HTTP APIs](https://www.rfc-editor.org/rfc/rfc9457.html)（`rfc-editor.org`）— IETF 正式标准（取代 RFC 7807），定义 `application/problem+json` 及 `type`、`title`、`status`、`detail`、`instance` 标准错误字段。
  2. [AIP-193: Errors](https://google.aip.dev/193)（`google.aip.dev`）— Google API 改进提案，规范统一错误信封、机器可读 `reason` 标识、多语言本地化消息与字段级校验错误载体。
- **核心要点摘录**：
  - HTTP 状态码表达协议层类别（`400`/`401`/`403`/`404`/`409`/`422`/`429`/`500`），响应体中的稳定业务 `code` 表达具体领域原因（如 `INSUFFICIENT_BALANCE`）。
  - 响应体统一包含机器可解析的错误码、面向研发排障的 `trace_id` / `request_id`，以及可选的字段级明细 `errors[]`。
  - 前端拦截器依据稳定 `code` 映射多语言提示、跳转登录或高亮表单字段，彻底摆脱脆弱的正则/子串匹配。
- **工程落地案例**：
  - 网关与微服务全局异常处理器统一输出 `{ type, code, message, trace_id, field_errors }`；前端只需一套 `errorHandler` 即可覆盖表单校验、登录失效与额度耗尽提示，排障时用户截屏携带 `trace_id` 一键定位日志。
- **常见误区**：
  - 所有异常一律返回 HTTP `200 OK` 并在 JSON 中塞 `code: -1`，导致网关监控、CDN 缓存与客户端 HTTP 重试策略全部失效。
  - 把数据库报错原文或堆栈轨迹直接塞入 `message` 返回给公网前端，既泄露内部表结构，又给终端用户展示无法理解的天书。

---

<a id="conditional-etag"></a>
## 03.05 条件请求 ETag（Conditional Requests & ETag）

- **一句话核心**：内容没变直接返回 304，省带宽提速度。
- **权威参考资料**：
  1. [ETag header - HTTP | MDN](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/ETag)（`developer.mozilla.org`）— 详解强/弱 `ETag` 版本指纹在缓存协商与防止并发写覆盖（Mid-air Collision）中的双重作用。
  2. [HTTP conditional requests - HTTP | MDN](https://developer.mozilla.org/en-US/docs/Web/HTTP/Conditional_requests)（`developer.mozilla.org`）— 系统介绍 `If-None-Match`、`If-Match`、`If-Modified-Since` 等条件头的语义及 `304`/`412` 响应流程。
- **核心要点摘录**：
  - 读协商缓存：服务端返回资源摘要 `ETag: "v7-8a3f"`，客户端下次请求携带 `If-None-Match: "v7-8a3f"`；资源未变时服务端直接返回空 Body 的 `304 Not Modified`，大幅节省下行流量与反序列化开销。
  - 写并发保护：更新接口通过 `If-Match: "v7-8a3f"` 实现 HTTP 层乐观锁；若资源已被他人改写，服务端拒绝覆盖并返回 `412 Precondition Failed`。
  - 强验证器（`"abc"`）要求字节级一致，弱验证器（`W/"abc"`）允许语义等价（如 Gzip 压缩后字节不同但内容相同）。
- **工程落地案例**：
  - 移动端首页配置与用户权限字典接口：服务端以配置版本号/内容哈希生成 `ETag`，App 冷启动轮询携带 `If-None-Match`，95% 以上请求以不足 300 字节的 `304` 响应完成，峰值出口带宽下降 70%。
- **常见误区**：
  - 分布式多实例用本地文件 inode 生成 ETag，导致负载均衡切换节点后同一资源 ETag 漂移、缓存命中率归零。
  - 仅在网络层省了传输，服务端仍把整份重型查询跑完再算哈希，未结合轻量 `version`/`updated_at` 提前短路，导致数据库压力未减。

---

<a id="api-versioning"></a>
## 03.06 接口版本控制（API Versioning）

- **一句话核心**：靠路径或请求头隔离版本，升级不炸老用户。
- **权威参考资料**：
  1. [AIP-185: API Versioning](https://google.aip.dev/185)（`google.aip.dev`）— Google 对主版本路径前缀（`/v1`、`/v2`）、通道稳定性（`alpha`/`beta`）以及破坏性升级策略的完整工程规范。
  2. [APIs as infrastructure: future-proofing Stripe with versioning](https://stripe.com/blog/api-versioning)（`stripe.com`）— 揭示 Stripe 如何利用日期版本号 + 请求/响应转换兼容层，同时平滑维护多年历史版本而不复制业务代码。
- **核心要点摘录**：
  - 一旦对外发布公开 API 或支撑无法强制热更的原生 App，任何字段改名、类型变更或语义重构都属于破坏性变更，必须通过显式版本边界隔离。
  - 常见策略包括 URI 路径主版本（`/v1/orders` -> `/v2/orders`，最直观易调试）与请求头版本（`Stripe-Version: 2024-06-20` 或 `Accept` 媒体类型协商）。
  - 配套生命周期治理：为旧版本下发 `Deprecation` 与 `Sunset` 响应头，通过埋点追踪老版本调用量归零后再正式下线。
- **工程落地案例**：
  - 金融开放平台将结算金额从浮点元改为整数分：保留 `/v1/settlements` 继续输出旧结构，同时上线 `/v2/settlements` 使用 `amount_cents`；通过版本转换中间件复用同一核心服务，给予合作方 6 个月迁移窗口。
- **常见误区**：
  - 每次微调都新开主版本导致同时维护 `v1`–`v8` 泥潭；能通过向后兼容新增字段解决的演进绝不滥升大版本。
  - 为新版本整套复制粘贴后端 Controller 与 Service，造成缺陷修复必须多处同步、逻辑迅速分叉。

---

<a id="request-batching"></a>
## 03.07 请求批处理（Request Batching）

- **一句话核心**：把几十次碎查询拼成一次请求减少网络往返。
- **权威参考资料**：
  1. [AIP-231: Batch methods: Get](https://google.aip.dev/231)（`google.aip.dev`）— Google 批量查询接口设计标准（`batchGet`），规定批量上限、返回顺序一致性与部分缺失处理语义。
  2. [graphql/dataloader](https://github.com/graphql/dataloader)（`github.com`）— 经典的微批处理（Micro-batching）与单次请求内去重缓存工具，将同一事件循环 Tick 内的离散主键读取自动合并为单次批量查询。
- **核心要点摘录**：
  - 在高延迟移动网络或微服务跨机房调用中，50 次独立 HTTP/RPC 往返带来的 TLS/TCP 调度、队头阻塞与网关鉴权开销远超数据本身传输时间。
  - 显式批量接口（如 `POST /v1/users:batchGet` 传入 `ids: [...]`）或聚合层 DataLoader（同一 Tick 收集 ID 后合并查询）可将 `N` 次 RTT 压为 `1` 次。
  - 必须显式设定单批上限（如最多 100–500 条），并明确是“全成全败”还是支持“部分成功 + 单项错误映射”。
- **工程落地案例**：
  - 卡片列表页渲染 40 个作者头像与关注状态：由原先每个卡片触发 1 次 `GET /users/:id`（40 次请求），改为列表层汇聚 ID 调用 `POST /v1/users:batchGet`，页面可交互耗时从 920ms 降至 180ms。
- **常见误区**：
  - 不限制批处理数组长度，客户端一次性传入上万个 ID 触发慢 SQL、OOM 或网关超时。
  - 将写操作批处理与缓存键混用，且忽略顺序对齐或去重，导致响应结果错位映射。

---

<a id="server-sent-events"></a>
## 03.08 服务端推送 SSE（Server-Sent Events）

- **一句话核心**：单向实时流优先用 SSE，别盲目上全双工。
- **权威参考资料**：
  1. [Using server-sent events - Web APIs | MDN](https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events/Using_server-sent_events)（`developer.mozilla.org`）— 完整说明浏览器 `EventSource` API、`text/event-stream` 报文格式、自定义事件名与断线重连机制。
  2. [HTML Standard — Server-sent events](https://html.spec.whatwg.org/multipage/server-sent-events.html)（`html.spec.whatwg.org`）— WHATWG 官方标准，定义 `data:`/`event:`/`id:`/`retry:` 字段解析状态机与 `Last-Event-ID` 断点续传协议。
- **核心要点摘录**：
  - 对于 AI 对话流式输出、实时日志、行情播报、进度条推送等“服务端单向推、客户端偶发指令”的场景，SSE 直接运行在标准 HTTP/1.1 或 HTTP/2 之上。
  - 相比 WebSocket，SSE 无需额外握手协议升级，天然兼容现有 HTTP 鉴权、负载均衡、代理与防火墙，并内置 `Last-Event-ID` 自动重连补发能力。
  - 客户端如只需触发交互，可配合常规 `POST` 请求发指令、由 SSE 通道承接流式返回，整体架构与运维复杂度大幅降低。
- **工程落地案例**：
  - 大模型对话助手流式输出：前端通过 `fetch` / `EventSource` 订阅 `Content-Type: text/event-stream`，服务端逐 Token 推送 `data: {"delta":"..."}`，网关关闭缓冲（`X-Accel-Buffering: no`），首字延迟（TTFT）低于 300ms。
- **常见误区**：
  - 在 HTTP/1.1 环境下同一域名多开标签页触发浏览器 6 并发连接上限，导致普通接口被阻塞；生产环境应启用 HTTP/2 多路复用。
  - 反向代理（如 Nginx）默认开启响应缓冲，导致所有 SSE 分片积压到连接关闭才一次性吐出，失去流式体验。

---

<a id="webhook-callbacks"></a>
## 03.09 Webhook 回调（Webhooks & Async Callbacks）

- **一句话核心**：耗时任务先应答受理，算完再主动通知对方。
- **权威参考资料**：
  1. [Receive Stripe events in your webhook endpoint | Stripe Documentation](https://docs.stripe.com/webhooks)（`docs.stripe.com`）— 工业界标杆级 Webhook 实践，涵盖异步事件投递、HMAC 签名验签、快速返回 2xx、指数退避重试与事件幂等处理。
  2. [Webhook - Wikipedia](https://en.wikipedia.org/wiki/Webhook)（`en.wikipedia.org`）— 阐述 Webhook 作为“反向 API”通过用户自定义 HTTP 回调增强系统事件驱动协作的基本模型。
- **核心要点摘录**：
  - 面对视频转码、跨行清算、批量导出、大模型长作业等耗时操作，同步挂起 HTTP 连接极易触碰网关 30s/60s 超时并耗尽工作线程。
  - 标准异步模式：接收请求后立即入队持久化并返回 `202 Accepted`（附 `job_id`），后台 Worker 完成后向预注册的回调 URL 发起 `POST` 通知。
  - 安全与可靠三要素：HMAC-SHA256 请求体签名 + 时间戳防重放、消费端先落库速回 `2xx` 再异步消化、发送端配备指数退避重试与死信告警，并要求消费端按 `event_id` 幂等去重。
- **工程落地案例**：
  - 支付通道异步通知：下单接口毫秒级返回支付凭据；银行清算完毕后，通道向商户 Webhook 推送带 `X-Signature` 与 `event_id` 的回调事件，商户验签后快速入队并返回 `200 OK`，彻底解耦外部网络抖动。
- **常见误区**：
  - 回调接口未校验 HMAC 签名，攻击者可伪造“支付成功”报文直接白嫖发货。
  - 接收端在 Webhook 处理线程里同步执行重型业务逻辑导致响应超时，触发发送端反复重试形成重复通知风暴。

---

<a id="graceful-schema-evolution"></a>
## 03.10 优雅字段演进（Backward-Compatible Schema Evolution）

- **一句话核心**：接口只增不删旧字段，确保天然向后兼容。
- **权威参考资料**：
  1. [AIP-180: Backwards compatibility](https://google.aip.dev/180)（`google.aip.dev`）— 明确界定 API 演进中哪些变更属于安全向后兼容（新增可选字段、新增枚举需谨慎），哪些属于破坏性变更（删改字段、收紧校验、改类型）。
  2. [Tolerant Reader](https://martinfowler.com/bliki/TolerantReader.html)（`martinfowler.com`）— Martin Fowler 提出的“宽容读取者”原则：消费方应仅提取自己关心的字段、优雅忽略未知新增字段，与服务端协同实现无痛演进。
- **核心要点摘录**：
  - 在多版本客户端共存的现实世界里，向后兼容遵循“Expand & Contract（扩展—迁移—收缩）”节奏：只新增可选字段、保持旧字段语义与类型稳定。
  - 不更改既有字段的类型（如 `int` 改 `string`）、不缩小枚举范围、不把原可选请求参数突然改为必填。
  - 客户端遵循 Tolerant Reader（反序列化忽略未知字段），服务端遵循“对发送严谨、对接收宽容”，将必须升大版本的频率压到最低。
- **工程落地案例**：
  - 用户地址从单字符串 `address` 升级为结构化 `structured_address: { city, street }`：第一阶段双写双吐，新端优先读 `structured_address`，旧端无感继续读 `address`；待监控确认旧版本流量归零后再下线旧字段。
- **常见误区**：
  - 客户端开启“遇到未知 JSON 字段即抛异常”的严格反序列化模式，导致服务端哪怕安全新增一个可选字段都会让老版本 App 崩溃。
  - 复用已废弃字段名承载全新业务含义，造成新旧版本客户端解析出截然不同的错乱数据。
