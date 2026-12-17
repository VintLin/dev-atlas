import type { PrincipleItem } from "../../types/atlas";

export const CAT02_PRINCIPLES: readonly PrincipleItem[] = [
  {
    id: "strategy-pattern",
    code: "02.01",
    categoryId: "design-patterns",
    name: "策略模式",
    englishName: "Strategy Pattern",
    tagline: "把多套算法拆成独立类，消灭超长 if-else",
    mechanism:
      "将同一目标下的多套可互换算法封装进统一契约的独立策略对象或纯函数中，通过映射表或参数在运行期按需路由执行。业务上下文只依赖抽象策略签名，新增计费、排序或导航算法时无需改动核心调度逻辑，彻底消灭不断膨胀的分支地狱。",
    example: {
      scenario: "支持多配送方式的电商运费计价器",
      good: "定义 ShippingStrategy 映射表（standard / coldChain / express / vipFree），新增“定时达”只需注册一个独立策略函数。",
      bad: "在 calculateFee() 里维护 200 行嵌套 if-else 判别配送类型与会员等级，每次大促改规则都怕误伤老渠道。"
    },
    pitfalls: [
      "只有两三种极简单且长期稳定的分支却硬拆一堆接口与策略类，造成不必要的结构膨胀。",
      "策略函数直接读写外部隐式全局状态，丧失了算法独立测试和复用的优势。"
    ],
    keywords: ["策略模式", "Strategy", "算法替换", "消灭if-else", "开闭原则"],
    researchRef: "docs/research/02-design-patterns.md#strategy-pattern",
    references: [
      {
        title: "Strategy",
        url: "https://refactoring.guru/design-patterns/strategy",
        source: "refactoring.guru",
        note: "以地图导航多路线规划为例，直观拆解策略模式结构与适用边界。"
      },
      {
        title: "Strategy pattern",
        url: "https://en.wikipedia.org/wiki/Strategy_pattern",
        source: "en.wikipedia.org",
        note: "阐述运行期动态选择算法族的设计意图与函数式语言轻量化写法。"
      }
    ]
  },
  {
    id: "factory-pattern",
    code: "02.02",
    categoryId: "design-patterns",
    name: "工厂模式",
    englishName: "Factory Method Pattern",
    tagline: "统一收口对象创建逻辑，调用方不关心细节",
    mechanism:
      "把复杂对象的实例化、依赖装配与类型选择收口到专用工厂方法或创建器中，业务调用方只需向工厂索取符合抽象接口的产品，不再到处散落 new ConcreteClass(...)。当底层实现类变更或新增产品变体时，改动集中在一处，极大降低全仓耦合度。",
    example: {
      scenario: "多渠道告警通知发送器装配",
      good: "通过 createNotifier(channel, cfg) 工厂统一构造飞书、企微、邮件或 Slack 客户端并挂载默认重试参数，业务方只调 send()。",
      bad: "数十个业务文件各自 new FeishuClient(token, timeout, proxy)，更换鉴权方式时不得不全局搜索逐处修改。"
    },
    pitfalls: [
      "对简单数据结构或毫无多态变化的对象强行包裹 Factory，平白增加一层阅读跳数。",
      "把无关业务的所有对象全塞进一个巨型 switch-case 上帝工厂，形成高频合并冲突点。"
    ],
    keywords: ["工厂模式", "Factory Method", "创建型模式", "对象装配", "解耦构造"],
    researchRef: "docs/research/02-design-patterns.md#factory-pattern",
    references: [
      {
        title: "Factory Method",
        url: "https://refactoring.guru/design-patterns/factory-method",
        source: "refactoring.guru",
        note: "以物流卡车扩展到海运为例，详解工厂方法如何隔离具体类创建。"
      },
      {
        title: "Factory method pattern",
        url: "https://en.wikipedia.org/wiki/Factory_method_pattern",
        source: "en.wikipedia.org",
        note: "系统说明工厂方法的定义、与普通构造函数的区别及典型工程场景。"
      }
    ]
  },
  {
    id: "state-machine-pattern",
    code: "02.03",
    categoryId: "design-patterns",
    name: "状态机模式",
    englishName: "State Pattern / Finite State Machine",
    tagline: "严格限定订单或流程的合法状态流转",
    mechanism:
      "将业务对象约束在有限个互斥状态内，通过显式迁移表或独立状态处理器定义“当前状态 + 触发事件 → 下一状态”的唯一合法路径。任何违背拓扑图的非法跃迁都会在入口被直接拦截，从根源消除多布尔字段组合失控与并发乱序回调引发的脏状态。",
    example: {
      scenario: "高并发电商订单履约生命周期",
      good: "声明显式状态图 INIT → PAID → SHIPPED → DONE 及可取消前置态，重复支付回调到达终态时被状态机幂等拦截。",
      bad: "用 isPaid、isCanceled、isShipped、isRefunded 四个布尔值拼凑逻辑，线上出现“既已取消又已发货”的幽灵订单。"
    },
    pitfalls: [
      "用多个独立布尔标志位代替显式枚举状态，导致非法状态组合随字段数呈指数级暴增。",
      "把外部 HTTP 调用等异步副作用直接揉进状态转移判断，缺乏持久化事务与乐观锁保护。"
    ],
    keywords: ["状态机", "State Pattern", "FSM", "有限状态机", "状态流转", "订单状态"],
    researchRef: "docs/research/02-design-patterns.md#state-machine-pattern",
    references: [
      {
        title: "State",
        url: "https://refactoring.guru/design-patterns/state",
        source: "refactoring.guru",
        note: "剖析状态模式与有限状态机的关系，以及如何消除庞大的状态条件分支。"
      },
      {
        title: "Finite-state machine",
        url: "https://en.wikipedia.org/wiki/Finite-state_machine",
        source: "en.wikipedia.org",
        note: "介绍有限状态机的数学模型、确定性转移规则与工程建模基础。"
      }
    ]
  },
  {
    id: "observer-pattern",
    code: "02.04",
    categoryId: "design-patterns",
    name: "观察者模式",
    englishName: "Observer Pattern",
    tagline: "状态一变自动通知订阅者，解耦联动逻辑",
    mechanism:
      "在被观察主题（Subject）与多个观察者（Observers）之间建立一对多订阅机制：主题只维护订阅清单，状态变化时统一广播通知，无需知晓下游具体有哪些联动方。新联动能力可随时动态挂载或卸载，避免主流程不断硬编码叠加下游调用。",
    example: {
      scenario: "在线协作文档编辑器的多面板联动",
      good: "文档模型作为 Subject 触发 onChange，字数统计、大纲目录树与自动草稿保存各自订阅，新增协同模块无需改动文档核心。",
      bad: "每次编辑字符都在核心函数末尾依次硬调用 updateWordCount()、syncOutline()、saveDraft()，模块高度纠缠。"
    },
    pitfalls: [
      "组件卸载或任务销毁时忘记取消订阅（unsubscribe），引发经典的失效监听器内存泄漏。",
      "观察者回调内再次触发主题状态更新，形成隐蔽的级联重入甚至无限通知死循环。"
    ],
    keywords: ["观察者模式", "Observer", "事件监听", "响应式", "Subject", "联动解耦"],
    researchRef: "docs/research/02-design-patterns.md#observer-pattern",
    references: [
      {
        title: "Observer",
        url: "https://refactoring.guru/design-patterns/observer",
        source: "refactoring.guru",
        note: "以商店到货通知为例，演示一对多订阅与动态退订机制。"
      },
      {
        title: "Observer pattern",
        url: "https://en.wikipedia.org/wiki/Observer_pattern",
        source: "en.wikipedia.org",
        note: "详述主题-观察者协作机制及失效监听器（Lapsed Listener）泄漏风险。"
      }
    ]
  },
  {
    id: "adapter-pattern",
    code: "02.05",
    categoryId: "design-patterns",
    name: "适配器模式",
    englishName: "Adapter Pattern",
    tagline: "给第三方奇葩接口套层壳，统一成内部标准",
    mechanism:
      "在内部标准接口与外部异构接口之间架设一层纯粹的协议翻译壳，把外部 SDK 的字段命名、数据格式、单位精度与异常错误码统一映射为自家领域契约。无需改动第三方源码，即可让多套异构服务无缝协作，并充当隔绝外部腐化的防腐层。",
    example: {
      scenario: "聚合支付宝、微信与 Stripe 的统一收银台",
      good: "为三家渠道各自编写 PaymentAdapter，统一将金额换算为整数分并归一回调状态，业务对账层只面向一套标准接口。",
      bad: "把各家支付商的 XML/JSON 字段和千奇百怪的错误码直接透传到订单业务里，处处写渠道特判。"
    },
    pitfalls: [
      "在适配器内部夹带计价、落库等复杂业务逻辑，让薄薄的翻译层退化成难以追踪的黑盒。",
      "内部可控模块明明可以直接统一接口，却层层套壳“适配器的适配器”堆积历史债务。"
    ],
    keywords: ["适配器模式", "Adapter", "Wrapper", "防腐层", "接口统一"],
    researchRef: "docs/research/02-design-patterns.md#adapter-pattern",
    references: [
      {
        title: "Adapter",
        url: "https://refactoring.guru/design-patterns/adapter",
        source: "refactoring.guru",
        note: "通过 XML 行情源接入 JSON 图表引擎的案例说明接口转接原理。"
      },
      {
        title: "Adapter pattern",
        url: "https://en.wikipedia.org/wiki/Adapter_pattern",
        source: "en.wikipedia.org",
        note: "介绍对象适配器与类适配器的实现方式及不修改源码的复用价值。"
      }
    ]
  },
  {
    id: "decorator-pattern",
    code: "02.06",
    categoryId: "design-patterns",
    name: "装饰器模式",
    englishName: "Decorator Pattern",
    tagline: "不改原代码，动态给函数叠加日志或缓存",
    mechanism:
      "将核心对象或函数包裹在实现相同接口的包装层内部，在转发调用前后透明注入日志埋点、缓存读写、重试或压缩等横切能力。由于内外接口完全同构，可以像同心套娃般任意层叠组合，既不侵入核心源码，也避免为每种功能组合派生新子类。",
    example: {
      scenario: "数据库查询仓储的观测与缓存增强",
      good: "核心 UserRepo 只做纯 SQL 查询，外围按需套上 withMetrics(withRedisCache(userRepo))，排障时可单手摘除缓存层。",
      bad: "把计时打点、Redis 读写、降级兜底全糊在查询 SQL 前后，核心查询被横切噪音淹没。"
    },
    pitfalls: [
      "忽略包装顺序的语义影响，例如把缓存层套在鉴权层外侧导致越权命中他人缓存。",
      "无节制嵌套七八层装饰器，让报错堆栈冗长且难以直观判断请求经过了哪些切面。"
    ],
    keywords: ["装饰器模式", "Decorator", "横切关注点", "高阶函数", "动态增强"],
    researchRef: "docs/research/02-design-patterns.md#decorator-pattern",
    references: [
      {
        title: "Decorator",
        url: "https://refactoring.guru/design-patterns/decorator",
        source: "refactoring.guru",
        note: "详解如何通过同构包装层动态叠加行为并替代静态继承。"
      },
      {
        title: "Decorator pattern",
        url: "https://en.wikipedia.org/wiki/Decorator_pattern",
        source: "en.wikipedia.org",
        note: "说明装饰器在不影响同类其他实例前提下遵循单一职责的设计机制。"
      }
    ]
  },
  {
    id: "chain-of-responsibility",
    code: "02.07",
    categoryId: "design-patterns",
    name: "责任链模式",
    englishName: "Chain of Responsibility",
    tagline: "把鉴权、限流、校验串成流水线依次放行",
    mechanism:
      "将请求处理拆解为一条按序相连的独立处理器流水线，每个节点只负责单项核查：命中异常则立即短路响应，校验通过则调用 next() 放行给下一节。节点之间彼此解耦，既能灵活调整顺序，也能针对不同路由自由插拔中间件管道。",
    example: {
      scenario: "高流量开放平台 API 网关处理管线",
      good: "依次串联 Auth → RateLimit → SchemaCheck → BizHandler，任一环节拦截即直接返回 401/429/400，下游零重复校验。",
      bad: "在每个业务接口开头复制粘贴鉴权、限流和签名校验代码，改一次限流策略漏改三个边缘接口。"
    },
    pitfalls: [
      "某个节点既未返回响应又漏调 next()，导致请求永久挂起直到连接超时。",
      "节点间通过往共享上下文对象随意挂隐式字段传值，一调中间件顺序就触发运行期崩溃。"
    ],
    keywords: ["责任链", "Chain of Responsibility", "中间件", "Middleware", "Pipeline"],
    researchRef: "docs/research/02-design-patterns.md#chain-of-responsibility",
    references: [
      {
        title: "Chain of Responsibility",
        url: "https://refactoring.guru/design-patterns/chain-of-responsibility",
        source: "refactoring.guru",
        note: "以在线下单鉴权与过滤链为例，说明请求沿处理器链放行或短路的机制。"
      },
      {
        title: "Chain-of-responsibility pattern",
        url: "https://en.wikipedia.org/wiki/Chain-of-responsibility_pattern",
        source: "en.wikipedia.org",
        note: "介绍命令源与处理对象链解耦发送方与处理方的经典行为模式。"
      }
    ]
  },
  {
    id: "facade-pattern",
    code: "02.08",
    categoryId: "design-patterns",
    name: "门面模式",
    englishName: "Facade Pattern",
    tagline: "把一堆复杂子系统包成一个极简统一入口",
    mechanism:
      "在一组接口繁杂、初始化顺序严苛的底层子系统前方设立统一的高层门面，将编排步骤、默认参数与依赖协作封装为极简的语义化方法。调用方不必深陷底层细节即可完成高频操作，同时把未来替换底层引擎的影响范围牢牢收口在门面内部。",
    example: {
      scenario: "短视频投稿发布工作流",
      good: "暴露 MediaPublishFacade.publish(file)，内部编排分片上传、FFmpeg 转码、截帧与内容审核四个子系统，业务方一行调用。",
      bad: "每个投稿入口都要手动依次初始化存储客户端、转码队列、审核 SDK 并自行处理中间失败清理。"
    },
    pitfalls: [
      "把所有业务能力不断堆进同一个门面，演变成耦合全系统、动辄上千行的上帝对象。",
      "门面过度隐藏底层关键错误与调优参数，导致高级场景完全无法排障或绕过默认配置。"
    ],
    keywords: ["门面模式", "Facade", "外观模式", "统一入口", "子系统封装"],
    researchRef: "docs/research/02-design-patterns.md#facade-pattern",
    references: [
      {
        title: "Facade",
        url: "https://refactoring.guru/design-patterns/facade",
        source: "refactoring.guru",
        note: "演示门面模式如何为视频转码等复杂子系统提供简洁统一的高层入口。"
      },
      {
        title: "Facade pattern",
        url: "https://en.wikipedia.org/wiki/Facade_pattern",
        source: "en.wikipedia.org",
        note: "阐述建筑“立面”类比及门面模式降低子系统耦合度的核心作用。"
      }
    ]
  },
  {
    id: "publish-subscribe",
    code: "02.09",
    categoryId: "design-patterns",
    name: "发布订阅",
    englishName: "Publish-Subscribe Pattern",
    tagline: "借事件总线隔开收发双方，实现彻底异步解耦",
    mechanism:
      "在消息发布者与订阅者之间引入独立的事件总线或消息代理（Broker），双方仅面向主题（Topic）通信而完全不知晓彼此存在。发布端投递后即刻返回实现异步削峰，消费端可独立扩缩容与失败重试，局部非核心下游故障不会拖垮主业务链路。",
    example: {
      scenario: "订单支付成功后的跨服务异步协作",
      good: "订单服务落库后向 Kafka 主题 order.paid 发布事件，积分、仓储、发票与短信服务各自独立订阅消费，互不阻塞。",
      bad: "支付回调接口里同步串行 RPC 调用四个下游服务，短信商接口抖动直接导致全站付款超时失败。"
    },
    pitfalls: [
      "忽视至少一次投递（At-least-once）与消息乱序，消费端未做幂等去重造成重复发券或重复扣款。",
      "把强同步一致性流程硬搬上事件总线，人为制造追踪困难的分布式调试黑盒。"
    ],
    keywords: ["发布订阅", "Pub/Sub", "事件总线", "Message Broker", "异步解耦", "Kafka"],
    researchRef: "docs/research/02-design-patterns.md#publish-subscribe",
    references: [
      {
        title: "Publish–subscribe pattern",
        url: "https://en.wikipedia.org/wiki/Publish%E2%80%93subscribe_pattern",
        source: "en.wikipedia.org",
        note: "阐述基于主题与内容过滤的消息路由模型及收发双方彻底解耦机制。"
      },
      {
        title: "Publisher-Subscriber Pattern",
        url: "https://learn.microsoft.com/en-us/azure/architecture/patterns/publisher-subscriber",
        source: "learn.microsoft.com",
        note: "Microsoft Azure 架构指南，详解分布式事件代理的异步削峰、扩展与容错要点。"
      }
    ]
  },
  {
    id: "template-method",
    code: "02.10",
    categoryId: "design-patterns",
    name: "模板方法",
    englishName: "Template Method Pattern",
    tagline: "父类锁死主流程骨架，细节交给子类填空",
    mechanism:
      "在抽象基类中固化业务算法的稳定主干顺序与公共保障（如事务开启、日志埋点、异常清理），同时把随具体场景变化的局部步骤声明为抽象槽位或可选钩子交由子类覆写。既杜绝多套相似流程的重复代码，又防止子类破坏核心执行时序。",
    example: {
      scenario: "多渠道财务日终自动对账批处理引擎",
      good: "基类 ReconcileJob 锁定 load → diff → alert → archive 骨架与告警监控，支付宝、微信和银行渠道只需填空各自的账单解析步骤。",
      bad: "每个渠道复制一整份对账脚本，后来补加统一对账锁与审计日志时不得不同步修改六份流程代码。"
    },
    pitfalls: [
      "在基类塞入过多布尔钩子和条件分支，让骨架变得脆弱晦涩，子类难以摸清完整执行路径。",
      "子类覆写步骤时违背里氏替换原则（如吞掉异常或篡改共享状态），破坏模板核心不变量。"
    ],
    keywords: ["模板方法", "Template Method", "流程骨架", "钩子函数", "好莱坞原则"],
    researchRef: "docs/research/02-design-patterns.md#template-method",
    references: [
      {
        title: "Template Method",
        url: "https://refactoring.guru/design-patterns/template-method",
        source: "refactoring.guru",
        note: "以 PDF/DOC/CSV 文档挖掘为例，清晰演示锁死主流程骨架并开放局部步骤扩展。"
      },
      {
        title: "Template method pattern",
        url: "https://en.wikipedia.org/wiki/Template_method_pattern",
        source: "en.wikipedia.org",
        note: "详解抽象模板方法、钩子操作（Hook）与好莱坞控制反转原则。"
      }
    ]
  }
] as const;
