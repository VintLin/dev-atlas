import type { PrincipleItem } from "../../types/atlas";

export const CAT01_PRINCIPLES: readonly PrincipleItem[] = [
  {
    id: "single-responsibility",
    code: "01.01",
    categoryId: "architecture",
    name: "单一职责",
    englishName: "Single Responsibility Principle (SRP)",
    tagline: "一个模块只干一件事、只因一个原因改动",
    mechanism:
      "每个模块或类应当且仅应当对一个业务变更来源（Actor）负责。把因不同角色需求而演化的数据结构与算法隔离到各自边界内，可以避免财务改税率时意外破坏报表导出或数据库读写，大幅压缩变更回归面与多人协作时的合并冲突。",
    example: {
      scenario: "电商订单结算与归档服务",
      good: "将订单拆分为 OrderPricer（计价规则）、OrderRepo（持久化）与 InvoiceRenderer（发票生成），各团队改需求互不干扰。",
      bad: "把算价、写 SQL、发邮件和生成 PDF 全塞进 1200 行的 OrderManager，任何小改动都要全量回归。"
    },
    pitfalls: [
      "把“单一职责”误解成“每个函数不超过 5 行”，过度碎片化反而让调用链难以阅读。",
      "按技术动作而非“变更原因”拆分，结果业务一调整仍需同时改七八个文件。"
    ],
    keywords: ["单一职责", "SRP", "SOLID", "模块拆分", "变更隔离"],
    researchRef: "docs/research/01-architecture.md#single-responsibility",
    references: [
      {
        title: "Single-responsibility principle",
        url: "https://en.wikipedia.org/wiki/Single-responsibility_principle",
        source: "en.wikipedia.org",
        note: "阐明 SRP“仅对单一变更角色负责”的定义及演进脉络。"
      },
      {
        title: "The Single Responsibility Principle",
        url: "https://blog.cleancoder.com/uncle-bob/2014/05/08/SingleReponsibilityPrinciple.html",
        source: "blog.cleancoder.com",
        note: "Uncle Bob 溯源 Parnas 论文，详解按变更原因划分模块的本质。"
      }
    ]
  },
  {
    id: "separation-of-concerns",
    code: "01.02",
    categoryId: "architecture",
    name: "关注点分离",
    englishName: "Separation of Concerns (SoC)",
    tagline: "界面、业务逻辑与数据存取彻底拆开",
    mechanism:
      "将复杂系统按正交维度切分为独立演进的层次——最经典的是展示层（UI/HTTP）、领域逻辑层（业务规则）与数据存取层（SQL/缓存）。各层只关心本职工作并通过清晰边界通信，使界面改版、规则升级与换库迁移得以分别测试和替换。",
    example: {
      scenario: "支持 Web 与小程序双端接入的库存扣减系统",
      good: "UI 层只做表单交互与渲染，库存校验与满减规则收敛在纯函数领域层，SQL 读写下沉到仓储层，双端复用同一套规则。",
      bad: "在 React 按钮点击回调或 Controller 里混写鉴权、价格计算与原始 SQL 拼接，改样式顺手改崩账务。"
    },
    pitfalls: [
      "简单 CRUD 强行堆砌五六层空壳对象转换（DO/BO/DTO/VO），徒增样板代码却未隔离真实变化。",
      "大型系统只在顶层做水平分层而不按业务域垂直切片，导致单需求横跨所有目录。"
    ],
    keywords: ["关注点分离", "SoC", "分层架构", "MVC", "Presentation-Domain-Data"],
    researchRef: "docs/research/01-architecture.md#separation-of-concerns",
    references: [
      {
        title: "Separation of concerns",
        url: "https://en.wikipedia.org/wiki/Separation_of_concerns",
        source: "en.wikipedia.org",
        note: "系统梳理关注点分离在模块化、分层与横切关注点中的基础概念。"
      },
      {
        title: "Presentation Domain Data Layering",
        url: "https://martinfowler.com/bliki/PresentationDomainDataLayering.html",
        source: "martinfowler.com",
        note: "Martin Fowler 经典文章，详解展示、领域与数据三层边界及适用尺度。"
      }
    ]
  },
  {
    id: "dependency-injection",
    code: "01.03",
    categoryId: "architecture",
    name: "依赖注入",
    englishName: "Dependency Injection (DI)",
    tagline: "把外部依赖从参数传进来，方便替换测试",
    mechanism:
      "把模块所需的外部协作者（数据库客户端、时钟、支付网关等）从构造函数或函数参数显式传入，而非在内部硬编码 new 实例或读取全局单例。这种“配置与使用分离”的装配方式，让生产实现与测试替身（Stub/Mock）可以零侵入切换。",
    example: {
      scenario: "需要验证超时与重试逻辑的支付服务",
      good: "PaymentService 通过构造器接收 gateway 与 clock，单测直接注入内存假网关和固定时钟，毫秒级跑完所有异常分支。",
      bad: "函数内部直接调用全局 StripeClient 和 Date.now()，跑单元测试必须连外网测试环境并 sleep 等待。"
    },
    pitfalls: [
      "误以为 DI 必须引入复杂的反射容器，其实手动在入口组装（Composition Root）往往最透明。",
      "滥用全局 Service Locator 在函数体里到处 container.get()，隐藏了真实依赖清单。"
    ],
    keywords: ["依赖注入", "DI", "控制反转", "IoC", "可测试性", "Mock"],
    researchRef: "docs/research/01-architecture.md#dependency-injection",
    references: [
      {
        title: "Inversion of Control Containers and the Dependency Injection pattern",
        url: "https://martinfowler.com/articles/injection.html",
        source: "martinfowler.com",
        note: "Martin Fowler 奠基长文，系统对比构造器注入、Setter 注入与 Service Locator。"
      },
      {
        title: "Dependency injection",
        url: "https://en.wikipedia.org/wiki/Dependency_injection",
        source: "en.wikipedia.org",
        note: "涵盖面向对象与函数式（f(g(x))）中的依赖注入定义、利弊与示例。"
      }
    ]
  },
  {
    id: "high-cohesion-low-coupling",
    code: "01.04",
    categoryId: "architecture",
    name: "高内聚低耦合",
    englishName: "High Cohesion, Low Coupling",
    tagline: "内部紧密协作、模块间尽量少互相牵扯",
    mechanism:
      "内聚衡量模块内部数据与方法围绕同一业务目标紧密协作的程度，耦合衡量不同模块间互相依赖的紧密度。把总是一起变化的数据和行为聚拢在同一模块（高内聚），跨模块仅通过窄契约通信（低耦合），即可把每次需求变更锁死在最小半径内。",
    example: {
      scenario: "多渠道用户通知子系统",
      good: "notification 模块内部收口模板渲染、频控与渠道重试，仅对外暴露 send(event)；上游订单服务完全不感知短信商变更。",
      bad: "把日期工具、鉴权解码、订单计价全塞进 common/utils.ts，任何微调都会引发全仓连锁编译与回归。"
    },
    pitfalls: [
      "为追求形式上的“低耦合”把强相关逻辑拆成多个微服务，换来分布式事务与跨服务联调灾难。",
      "放任共享全局可变状态或跨模块直接读写对方数据库表，造成隐蔽的时间与数据耦合。"
    ],
    keywords: ["高内聚", "低耦合", "Cohesion", "Coupling", "模块化边界"],
    researchRef: "docs/research/01-architecture.md#high-cohesion-low-coupling",
    references: [
      {
        title: "Cohesion (computer science)",
        url: "https://en.wikipedia.org/wiki/Cohesion_(computer_science)",
        source: "en.wikipedia.org",
        note: "界定从偶然内聚到功能内聚的分级谱系及模块内部紧密度评估标准。"
      },
      {
        title: "Coupling (computer programming)",
        url: "https://en.wikipedia.org/wiki/Coupling_(computer_programming)",
        source: "en.wikipedia.org",
        note: "拆解内容耦合、公共耦合与数据耦合等不同维度的模块互依强度。"
      }
    ]
  },
  {
    id: "program-to-interfaces",
    code: "01.05",
    categoryId: "architecture",
    name: "面向接口编程",
    englishName: "Program to an Interface",
    tagline: "只依赖抽象约定，不写死具体实现类",
    mechanism:
      "高层业务策略与低层技术实现都应依赖稳定的抽象契约（Interface/Protocol），而抽象不依赖具体细节。调用方只针对接口声明的能力编程，在编译期隔离实现变化、运行期通过多态无缝替换底层驱动，避免具体库类型蔓延到核心业务。",
    example: {
      scenario: "支持多云部署的对象存储归档功能",
      good: "业务模块仅依赖 ObjectStorage { put(key, data); get(key) } 接口，私有化交付时在配置层把 S3 换成 MinIO 或本地磁盘。",
      bad: "业务逻辑直接引用 AWS SDK 的 S3Client 与 PutObjectCommandOutput 类型，切换阿里云 OSS 需重写半数代码。"
    },
    pitfalls: [
      "无脑给每个只有单一实现的内部类配同名 IService + ServiceImpl，徒增跳转负担。",
      "接口签名泄漏底层框架专有对象（如 ORM Model 或 HTTP Request），使抽象失去隔离意义。"
    ],
    keywords: ["面向接口编程", "依赖倒置", "DIP", "抽象契约", "多态替换"],
    researchRef: "docs/research/01-architecture.md#program-to-interfaces",
    references: [
      {
        title: "Dependency inversion principle",
        url: "https://en.wikipedia.org/wiki/Dependency_inversion_principle",
        source: "en.wikipedia.org",
        note: "阐述依赖倒置原则：高层策略与低层细节均依赖抽象接口。"
      },
      {
        title: "The Catalog of Design Patterns",
        url: "https://refactoring.guru/design-patterns/catalog",
        source: "refactoring.guru",
        note: "全景呈现经典设计模式如何借助统一接口解耦创建与协作结构。"
      }
    ]
  },
  {
    id: "clean-architecture",
    code: "01.06",
    categoryId: "architecture",
    name: "洁净架构",
    englishName: "Clean Architecture",
    tagline: "核心业务居中，数据库和框架统统靠边站",
    mechanism:
      "通过同心圆分层与端口/适配器边界保护系统核心：最内圈承载零框架依赖的领域实体与业务用例，外圈承载 Web 框架、数据库驱动与第三方 SDK。严格执行“依赖只能由外向内指”的铁律，让核心业务在不启动 DB 和 UI 时即可完整运行与回归测试。",
    example: {
      scenario: "长生命周期的金融风控审批引擎",
      good: "core/ 目录仅含纯 TypeScript 实体、用例与 Repository 端口接口，Fastify 路由和 PostgreSQL 适配器位于外圈并可独立替换。",
      bad: "把 ORM 注解、HTTP 状态码和消息队列 SDK 直接揉进核心审批逻辑，升级 Web 框架被迫重构全部业务。"
    },
    pitfalls: [
      "在短期工具脚本里强套四层同心圆和几十个映射器，制造严重的过度工程。",
      "把数据库表结构注解贴在核心实体上，看似分层实则依然被底层持久化绑架。"
    ],
    keywords: ["洁净架构", "Clean Architecture", "六边形架构", "Ports and Adapters", "依赖规则"],
    researchRef: "docs/research/01-architecture.md#clean-architecture",
    references: [
      {
        title: "The Clean Architecture",
        url: "https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html",
        source: "blog.cleancoder.com",
        note: "Uncle Bob 原文提出同心圆分层模型与不可逾越的向内依赖规则。"
      },
      {
        title: "Hexagonal Architecture (Ports and Adapters)",
        url: "https://alistair.cockburn.us/hexagonal-architecture/",
        source: "alistair.cockburn.us",
        note: "Alistair Cockburn 原始技术报告，阐明脱离 UI 与数据库运行核心应用的方法。"
      }
    ]
  },
  {
    id: "domain-driven-design",
    code: "01.07",
    categoryId: "architecture",
    name: "领域驱动设计",
    englishName: "Domain-Driven Design (DDD)",
    tagline: "用真实业务语言建模，避免写成数据表搬运",
    mechanism:
      "以业务专家与工程师共享的“统一语言”直接驱动代码建模：战略上用限界上下文（Bounded Context）切分大型业务域并显式管理上下文边界，战术上用聚合根、实体与值对象把业务不变量封装在模型内部，杜绝只有 getter/setter 的贫血数据搬运。",
    example: {
      scenario: "跨仓库履约与结算电商平台",
      good: "拆分为“库存上下文”与“定价上下文”各自独立建模；用不可变值对象 Money 和 Shipment 聚合根在代码层锁定“未复核不可签收”规则。",
      bad: "全公司共用一张 80 个字段的万能 Product 大表和贫血 Service，各团队暗中复用同一字段含义引发线上串账。"
    },
    pitfalls: [
      "只套用聚合根、仓储等战术目录结构，却从未与业务方对齐统一语言和上下文边界。",
      "在纯信息展示或简单配置管理后台强行推行重型 DDD，产出大量无价值概念样板。"
    ],
    keywords: ["领域驱动设计", "DDD", "限界上下文", "Bounded Context", "聚合根", "统一语言"],
    researchRef: "docs/research/01-architecture.md#domain-driven-design",
    references: [
      {
        title: "Domain Driven Design",
        url: "https://martinfowler.com/bliki/DomainDrivenDesign.html",
        source: "martinfowler.com",
        note: "Martin Fowler 精炼解读 Eric Evans 提出的领域建模思想与统一语言。"
      },
      {
        title: "Bounded Context",
        url: "https://martinfowler.com/bliki/BoundedContext.html",
        source: "martinfowler.com",
        note: "详解为何不能用单一巨型模型覆盖大系统，以及限界上下文的划分策略。"
      }
    ]
  },
  {
    id: "composition-over-inheritance",
    code: "01.08",
    categoryId: "architecture",
    name: "组合优于继承",
    englishName: "Composition over Inheritance",
    tagline: "用小模块拼装能力，少用僵硬的父类继承",
    mechanism:
      "继承会在编译期将子类与父类实现强绑定，一旦存在多个正交变化维度就会触发子类数量指数爆炸和“脆弱基类”风险。改用对象组合与委托，把正交能力拆成独立小组件按需拼装，既能运行期动态切换行为，又能保持单模块极简可测。",
    example: {
      scenario: "具备超时、重试、鉴权与缓存能力的 HTTP 客户端",
      good: "通过 compose(withTimeout, withRetry, withAuth)(baseFetch) 自由组合能力，各中间件互不继承且顺序可配置。",
      bad: "派生出 RetryHttpClient → AuthRetryHttpClient → CachedAuthRetryHttpClient 多层继承树，改父类牵一发动全身。"
    },
    pitfalls: [
      "仅为了复用两三个工具方法就随意 extends BaseClass，制造违背 is-a 语义的怪异继承链。",
      "组合层级过深且缺少统一接口抽象，导致请求追踪时要穿过大量琐碎转发代码。"
    ],
    keywords: ["组合优于继承", "Composition", "脆弱基类", "委托", "模块化拼装"],
    researchRef: "docs/research/01-architecture.md#composition-over-inheritance",
    references: [
      {
        title: "Composition over inheritance",
        url: "https://en.wikipedia.org/wiki/Composition_over_inheritance",
        source: "en.wikipedia.org",
        note: "对比黑盒组合复用与白盒继承复用的耦合度、灵活性与维护代价。"
      },
      {
        title: "Decorator",
        url: "https://refactoring.guru/design-patterns/decorator",
        source: "refactoring.guru",
        note: "通过多渠道通知案例直观展示组合包装如何化解继承子类爆炸。"
      }
    ]
  },
  {
    id: "defensive-programming",
    code: "01.09",
    categoryId: "architecture",
    name: "防卫式编程",
    englishName: "Defensive Programming",
    tagline: "入口先校验非法参数，尽早拦截异常输入",
    mechanism:
      "假设所有跨边界输入（用户请求、第三方回调、环境变量）都可能畸形或越界，在系统入口处用显式 Schema 校验、前置断言与范围检查严密设防。结合快速失败（Fail-Fast）策略，一经发现非法数据立即拒绝并报错，防止脏状态向深层传播污染持久化存储。",
    example: {
      scenario: "账户间资金转账接口",
      good: "入口处校验 amount 为正整数分值、收付账户不同且幂等键合法，任一违例立刻返回 400 并中止，绝不触碰账务表。",
      bad: "直接把请求体传进扣款 SQL，负数金额绕过余额判断变成“反向给自己充钱”，数小时后对账才暴雷。"
    },
    pitfalls: [
      "把防卫做成静默吞错（catch 后直接 return null），掩盖真实故障并让系统带病运行。",
      "在已被类型系统和入口 Schema 严密保护的内部私有函数里到处重复判空，稀释主逻辑。"
    ],
    keywords: ["防卫式编程", "Defensive Programming", "Fail-Fast", "参数校验", "边界防护"],
    researchRef: "docs/research/01-architecture.md#defensive-programming",
    references: [
      {
        title: "Defensive programming",
        url: "https://en.wikipedia.org/wiki/Defensive_programming",
        source: "en.wikipedia.org",
        note: "介绍在不可信输入和异常环境下保障程序确定性行为的防卫实践。"
      },
      {
        title: "Fail-fast system",
        url: "https://en.wikipedia.org/wiki/Fail-fast_system",
        source: "en.wikipedia.org",
        note: "阐明在接口边界立即暴露异常并中断错误流程的快速失败设计理念。"
      }
    ]
  },
  {
    id: "early-return",
    code: "01.10",
    categoryId: "architecture",
    name: "提前返回",
    englishName: "Early Return / Guard Clauses",
    tagline: "异常分支先 return，消灭多层嵌套地狱",
    mechanism:
      "在函数顶部使用卫语句（Guard Clauses）逐一拦截空值、无权限、状态不合法等边界特例并立刻 return 或抛错，让核心“开心路径（Happy Path）”紧贴左侧主缩进线性展开。既显著降低阅读时的条件心智栈，也能让编译器在后续代码中自动完成非空类型收窄。",
    example: {
      scenario: "营销优惠券核销校验流程",
      good: "顶部依次判断 !user、coupon.expired、amount < minSpend 并提前 return 原因，主逻辑零嵌套直通核销落库。",
      bad: "层层嵌套四重 if-else 形成向右漂移的“箭头代码”，读到最底部的 else 时早已忘了对应哪条条件。"
    },
    pitfalls: [
      "固守老旧的“函数只能有一个 return”教条，被迫维护多余的 result/isValid 状态标志变量。",
      "在需要手动释放锁或文件句柄的场景提前 return 却漏写 finally/defer，导致资源泄漏。"
    ],
    keywords: ["提前返回", "Early Return", "卫语句", "Guard Clauses", "扁平化代码"],
    researchRef: "docs/research/01-architecture.md#early-return",
    references: [
      {
        title: "Replace Nested Conditional with Guard Clauses",
        url: "https://refactoring.com/catalog/replaceNestedConditionalWithGuardClauses.html",
        source: "refactoring.com",
        note: "Martin Fowler《重构》经典手法：用卫语句取代深层嵌套条件表达式。"
      },
      {
        title: "Guard (computer science)",
        url: "https://en.wikipedia.org/wiki/Guard_(computer_science)",
        source: "en.wikipedia.org",
        note: "概述卫语句在各主流编程语言中验证前置条件并简化控制流的语义。"
      }
    ]
  }
] as const;
