# 02 高频经典设计模式 — 权威参考资料档案

> 对应分类：`design-patterns`（高频经典设计模式 / Design Patterns）
> 收录词条：`02.01` ~ `02.10`（共 10 项）
> 说明：所有外部链接均经实地核验，用于支撑 DevAtlas 词条机理提炼与工程正反例设计。

---

<a id="strategy-pattern"></a>
## 02.01 策略模式（Strategy Pattern）

- **一句话本质**：把多套算法拆成独立类，消灭超长 if-else
- **权威参考**：
  - [Strategy](https://refactoring.guru/design-patterns/strategy) — `refactoring.guru`
  - [Strategy pattern](https://en.wikipedia.org/wiki/Strategy_pattern) — `en.wikipedia.org`
- **核心要点摘录**：
  1. 策略模式将一组可互换的算法族各自封装为独立实现，使算法的变化与使用它的上下文（Context）彻底解耦，并支持运行期动态切换。
  2. Refactoring.Guru 以导航软件的驾车/步行/骑行路线规划为例：所有路线算法实现统一接口，新增“公共交通”策略时无需修改地图核心类，天然符合开闭原则（OCP）。
  3. 在支持一等函数（First-class Functions）的语言（TS/JS/Go/Python）中，策略常可直接表达为统一的纯函数映射表 `Record<Key, StrategyFn>`，轻量无冗余类。
- **工程实战案例**：
  - 电商运费计算模块将普通快递、冷链配送、同城闪送、会员包邮拆分为实现 `ShippingStrategy` 的独立策略对象并注册到策略表；大促新增“限时次日达”只需新增一个文件，老逻辑零改动。
- **常见误区**：
  - 只有两个简单分支且极少变化（如布尔开关）却强行套用接口+工厂+策略类，制造不必要的类爆炸。
  - 上下文与策略之间透传大量隐式状态或把整个大对象扔进策略，导致策略无法复用和独立测试。

---

<a id="factory-pattern"></a>
## 02.02 工厂模式（Factory Method Pattern）

- **一句话本质**：统一收口对象创建逻辑，调用方不关心细节
- **权威参考**：
  - [Factory Method](https://refactoring.guru/design-patterns/factory-method) — `refactoring.guru`
  - [Factory method pattern](https://en.wikipedia.org/wiki/Factory_method_pattern) — `en.wikipedia.org`
- **核心要点摘录**：
  1. 工厂方法模式定义创建对象的抽象接口，把“具体实例化哪个子类”的决策收敛到工厂或子类中，使业务调用方只面对抽象产品契约。
  2. Refactoring.Guru 的物流系统案例展示了其核心价值：当系统从仅支持卡车（`Truck`）扩展到海运（`Ship`）和空运（`Plane`）时，如果全代码库散落着 `new Truck()`，改动代价极高；通过工厂收口后，新增运力只需扩展对应创建器。
  3. 工厂还常承担初始化参数装配、连接池复用与合法性校验职责，确保产出的对象天生处于有效状态。
- **工程实战案例**：
  - 消息推送 SDK 提供 `createNotifier(channel, config)` 工厂函数，统一根据渠道类型装配企微、飞书、邮件或 Slack 客户端并注入重试配置；业务方只需调用 `notifier.send(msg)`。
- **常见误区**：
  - 在简单值对象或无多态变化的场景下，把一行 `new Date()` 或字面量对象强行包进 `XxxFactory`，徒增阅读跳数。
  - 把所有毫无关联的对象创建全塞进一个几百行 `switch-case` 的上帝工厂里，导致每次新增类型都要修改同一个热点文件。

---

<a id="state-machine-pattern"></a>
## 02.03 状态机模式（State Pattern / Finite State Machine）

- **一句话本质**：严格限定订单或流程的合法状态流转
- **权威参考**：
  - [State](https://refactoring.guru/design-patterns/state) — `refactoring.guru`
  - [Finite-state machine](https://en.wikipedia.org/wiki/Finite-state_machine) — `en.wikipedia.org`
- **核心要点摘录**：
  1. 有限状态机（FSM）的核心约束是：系统在任意时刻只能处于有限个明确状态之一，只能因合法事件触发预定义的边迁移到下一个状态。
  2. GoF 状态模式把与特定状态相关的行为和转移规则封装进各自的状态对象（或显式状态迁移表），避免在业务方法里用大量 `if (status === ... && !isCanceled)` 拼凑隐式状态组合。
  3. 显式状态机天然拒绝非法跳转（例如“已取消订单直接变为已发货”），并让并发回调、重试和审计日志有迹可循。
- **工程实战案例**：
  - 支付订单定义显式转移表：`INIT → PAYING → PAID → SHIPPED → COMPLETED`，并在取消/退款路径上标注允许的前置态；支付网关重复回调到达已终态订单时，状态机直接幂等拒绝非法跃迁。
- **常见误区**：
  - 用 4～5 个独立布尔字段（`isPaid`、`isRefunded`、`isLocked`、`isShipped`）拼状态，产生 $2^5 = 32$ 种组合，其中一大半都是非法脏状态。
  - 把异步副作用（发短信、调第三方退款）直接塞在状态切换计算里，没有与持久化事务和幂等锁解耦。

---

<a id="observer-pattern"></a>
## 02.04 观察者模式（Observer Pattern）

- **一句话本质**：状态一变自动通知订阅者，解耦联动逻辑
- **权威参考**：
  - [Observer](https://refactoring.guru/design-patterns/observer) — `refactoring.guru`
  - [Observer pattern](https://en.wikipedia.org/wiki/Observer_pattern) — `en.wikipedia.org`
- **核心要点摘录**：
  1. 观察者模式定义了对象间的一对多依赖：主题（Subject / Event Source）维护订阅者列表，自身状态变化时自动通知所有观察者（Observers）。
  2. 主题无需硬编码下游具体有哪些消费者，运行时可动态注册（`subscribe`）和退订（`unsubscribe`），彻底消除主流程里不断叠加的联动调用。
  3. 现代前端响应式框架（Signals、RxJS、DOM EventTarget）与状态管理库底层均深度建立在观察者模式之上。
- **工程实战案例**：
  - 编辑器文档模型作为 Subject，工具栏字数统计、大纲目录树、自动保存草稿模块各自订阅 `onChange`；新增协同光标模块时，文档核心类一行代码不用改。
- **常见误区**：
  - 组件销毁或任务结束时忘记取消订阅（`unsubscribe`），造成经典的“失效监听器（Lapsed Listener）”内存泄漏。
  - 观察者回调里再次修改 Subject 状态形成隐式链式触发甚至死循环，排查调用栈极其困难。

---

<a id="adapter-pattern"></a>
## 02.05 适配器模式（Adapter Pattern）

- **一句话本质**：给第三方奇葩接口套层壳，统一成内部标准
- **权威参考**：
  - [Adapter](https://refactoring.guru/design-patterns/adapter) — `refactoring.guru`
  - [Adapter pattern](https://en.wikipedia.org/wiki/Adapter_pattern) — `en.wikipedia.org`
- **核心要点摘录**：
  1. 适配器模式属于结构型模式，用于让接口不兼容的对象能够协同工作，且无需修改已有外部库或遗留系统的源码。
  2. Refactoring.Guru 以股票监控应用为例：内部图表引擎只消费 JSON，而第三方行情源返回 XML；通过在中间加入 `XmlToJsonAdapter`，内部代码完全隔离外部格式差异。
  3. 在架构层面，适配器对应 DDD 的防腐层（Anti-Corruption Layer），防止外部供应商的怪异命名、错误码和字段结构污染自家核心域。
- **工程实战案例**：
  - 聚合支付网关将支付宝、微信支付与 Stripe 风格迥异的签名、金额单位（元 vs 分）与回调字段统一适配为内部 `UnifiedPaymentGateway` 契约，业务层只写一套对账与退款逻辑。
- **常见误区**：
  - 在适配器里夹带复杂业务规则或数据库写入逻辑，使其膨胀成难以维护的混杂层而非纯粹的协议翻译器。
  - 明明可以直接重构自家内部代码统一接口，却层层堆叠“适配器的适配器”，把历史技术债越包越厚。

---

<a id="decorator-pattern"></a>
## 02.06 装饰器模式（Decorator Pattern）

- **一句话本质**：不改原代码，动态给函数叠加日志或缓存
- **权威参考**：
  - [Decorator](https://refactoring.guru/design-patterns/decorator) — `refactoring.guru`
  - [Decorator pattern](https://en.wikipedia.org/wiki/Decorator_pattern) — `en.wikipedia.org`
- **核心要点摘录**：
  1. 装饰器模式通过将核心对象包裹在实现相同接口的包装层中，在不改动原有代码、也不影响同类其他实例的前提下，动态叠加新职责。
  2. 由于包装器与被包装对象对外暴露一致接口，可以像套娃一样多层组合（如 `Logging(Cache(Retry(Fetcher)))`），天然契合单一职责与开闭原则。
  3. 相比静态继承，装饰器把横切关注点（耗时埋点、缓存、权限、压缩加密）拆分得清晰可控，避免组合继承带来的子类爆炸。
- **工程实战案例**：
  - 数据查询客户端的核心 `UserRepo` 只负责查库，外围按需包裹 `withRedisCache`、`withMetricsTimer` 与 `withCircuitBreaker` 装饰器；压测或排障时可以一键摘除缓存层直接验证底层查询。
- **常见误区**：
  - 忽视装饰器叠加顺序的语义差异：例如把“缓存层”套在“权限校验层”外侧，会导致未授权用户直接命中前一个人的缓存数据。
  - 过度叠加七八层嵌套装饰器，报错堆栈冗长且难以直观判断请求究竟经过了哪些拦截。

---

<a id="chain-of-responsibility"></a>
## 02.07 责任链模式（Chain of Responsibility）

- **一句话本质**：把鉴权、限流、校验串成流水线依次放行
- **权威参考**：
  - [Chain of Responsibility](https://refactoring.guru/design-patterns/chain-of-responsibility) — `refactoring.guru`
  - [Chain-of-responsibility pattern](https://en.wikipedia.org/wiki/Chain-of-responsibility_pattern) — `en.wikipedia.org`
- **核心要点摘录**：
  1. 责任链模式将请求沿着一条处理器链顺序传递，每个处理器（Handler）独立决定消费/拦截请求，或通过 `next()` 放行给下一环节。
  2. Refactoring.Guru 的在线下单系统示例展示了其典型价值：认证、权限检查、参数净化、防刷限流各自独立成节，既能任意重排顺序，也能在不同路由按需裁剪组合。
  3. Express/Koa 中间件、Netty ChannelPipeline、Spring Security FilterChain 都是责任链在工业界的标准实现。
- **工程实战案例**：
  - API 网关处理管道依次串联 `AuthHandler → RateLimitHandler → SchemaValidateHandler → BizHandler`；任一节点校验失败立即短路返回对应 `401/429/400` 响应，下游节点无需再做重复防卫。
- **常见误区**：
  - 链尾缺少兜底处理或某个节点既没返回响应又忘了调用 `next()`，导致请求永久挂起直至客户端超时。
  - 中间件之间通过往共享 `ctx` 上随意挂隐式字段隐蔽传值，顺序一调就会出现难以定位的 `undefined` 崩溃。

---

<a id="facade-pattern"></a>
## 02.08 门面模式（Facade Pattern）

- **一句话本质**：把一堆复杂子系统包成一个极简统一入口
- **权威参考**：
  - [Facade](https://refactoring.guru/design-patterns/facade) — `refactoring.guru`
  - [Facade pattern](https://en.wikipedia.org/wiki/Facade_pattern) — `en.wikipedia.org`
- **核心要点摘录**：
  1. 门面模式为一组错综复杂的子系统、框架或底层类库提供一个高层、精简的统一入口，屏蔽初始化顺序、依赖编排与协议转换细节。
  2. Refactoring.Guru 指出，门面并不禁止高级用户直接调用底层子系统，而是为 80% 的高频场景提供最顺手、耦合度最低的默认通道。
  3. 当底层第三方库需要整体替换（例如视频转码引擎或搜索引擎 SDK 迁移）时，门面层能把改动半径牢牢锁在门面内部。
- **工程实战案例**：
  - 视频上传业务封装 `MediaPublishFacade.publish(file)`，内部协调对象存储分片上传、FFmpeg 转码、封面截帧与内容安全审核四个子系统；前端与业务服务只需调用一个极简方法。
- **常见误区**：
  - 把所有业务需求不断往同一个门面类里塞，最终演变成耦合全系统、动辄上千行的“上帝对象（God Object）”。
  - 门面把底层关键错误和可配置参数全部吞掉或写死，导致调用方在特殊场景下完全无法排障或调优。

---

<a id="publish-subscribe"></a>
## 02.09 发布订阅（Publish-Subscribe Pattern）

- **一句话本质**：借事件总线隔开收发双方，实现彻底异步解耦
- **权威参考**：
  - [Publish–subscribe pattern](https://en.wikipedia.org/wiki/Publish%E2%80%93subscribe_pattern) — `en.wikipedia.org`
  - [Publisher-Subscriber Pattern - Azure Architecture Center](https://learn.microsoft.com/en-us/azure/architecture/patterns/publisher-subscriber) — `learn.microsoft.com`
- **核心要点摘录**：
  1. 与直接持有订阅者引用的观察者模式不同，发布订阅在收发双方之间引入独立的**消息代理 / 事件总线（Broker / Event Bus）**，双方通过主题（Topic）或过滤规则路由，彼此完全不知道对方存在。
  2. Microsoft Azure 架构指南强调其核心收益：发送端发完即返实现异步削峰，消费端可独立水平扩缩容、离线缓冲重试，局部消费者宕机不会拖垮核心发布链路。
  3. 适用于跨模块、跨微服务的最终一致性协作，如订单完成后的积分发放、物流通知、BI 埋点与邮件触达。
- **工程实战案例**：
  - 订单服务落库后向 Kafka 主题 `order.paid` 发布事件；风控、仓储拣货、会员积分与发票服务作为独立消费者组各自订阅，任一非核心服务发版重启都不阻塞用户付款。
- **常见误区**：
  - 忽视消息的“至少一次投递（At-least-once）”与乱序特性，消费端未做幂等去重导致重复发券或重复扣库存。
  - 把强同步依赖（例如付款前必须立刻校验余额）硬改成事件总线，反而制造出难以追踪的分布式流程与调试黑盒。

---

<a id="template-method"></a>
## 02.10 模板方法（Template Method Pattern）

- **一句话本质**：父类锁死主流程骨架，细节交给子类填空
- **权威参考**：
  - [Template Method](https://refactoring.guru/design-patterns/template-method) — `refactoring.guru`
  - [Template method pattern](https://en.wikipedia.org/wiki/Template_method_pattern) — `en.wikipedia.org`
- **核心要点摘录**：
  1. 模板方法在抽象基类中固化算法的主干执行步骤（通常标记为 `final` 防止篡改顺序），将其中随场景变化的局部步骤暴露为抽象方法或可选钩子（Hooks）交由子类实现。
  2. Refactoring.Guru 以文档数据挖掘为例：PDF、DOC、CSV 解析器虽然文件解码方式各异，但“打开文件 → 提取文本 → 解析数据 → 生成报告 → 关闭资源”的骨架完全一致，抽成模板后可彻底消除重复流程代码。
  3. 体现了好莱坞原则（“别调用我们，我们会调用你”），由框架/基类掌握控制反转的节奏，子类只专注差异化填空。
- **工程实战案例**：
  - 对账批处理引擎定义抽象模板 `ReconcileJob.run()`：锁定 `loadLedger → diffRecords → emitAlerts → archiveReport` 主流程及统一事务/监控埋点，支付宝、微信和银行渠道仅需覆写各自账单拉取与字段解析步骤。
- **常见误区**：
  - 把可选扩展点设计过多、流程分支堆满 `if (shouldDoX())`，导致父类骨架变得晦涩脆弱，子类难以理解完整执行时序。
  - 违背里氏替换原则（LSP），子类在覆写某一步时偷偷跳过前置校验或抛出主流程未预期的异常，破坏模板不变量。
