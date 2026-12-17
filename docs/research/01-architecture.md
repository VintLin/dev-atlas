# 01 软件架构与代码解耦 — 权威参考资料档案

> 对应分类：`architecture`（软件架构与代码解耦 / Architecture & Decoupling）
> 收录词条：`01.01` ~ `01.10`（共 10 项）
> 说明：所有外部链接均经实地核验，用于支撑 DevAtlas 词条机理提炼与工程正反例设计。

---

<a id="single-responsibility"></a>
## 01.01 单一职责（Single Responsibility Principle, SRP）

- **一句话本质**：一个模块只干一件事、只因一个原因改动
- **权威参考**：
  - [Single-responsibility principle](https://en.wikipedia.org/wiki/Single-responsibility_principle) — `en.wikipedia.org`
  - [The Single Responsibility Principle (Clean Coder Blog)](https://blog.cleancoder.com/uncle-bob/2014/05/08/SingleReponsibilityPrinciple.html) — `blog.cleancoder.com`
- **核心要点摘录**：
  1. Robert C. Martin 对 SRP 的精确定义并非“一个函数只做一件事”，而是“一个模块应当且仅应当对一个利益相关方（Actor）负责”。
  2. 溯源至 David L. Parnas 1972 年论文《On the Criteria To Be Used in Decomposing Systems into Modules》：模块拆分的核心依据是“容易变化的决策边界”，将因不同原因变化的代码隔离。
  3. 同一类/文件如果同时服务于财务核算、HR 报工与 DBA 持久化，任一部门提需求都可能误伤其他部门的既有行为并触发合并冲突。
- **工程实战案例**：
  - 电商订单模块将 `OrderPriceCalculator`（结算规则）、`OrderRepository`（持久化）与 `OrderPdfExporter`（发票渲染）拆为独立模块；财务调整税率公式时，完全不触碰表结构与导出模板。
- **常见误区**：
  - 把“单一职责”误解成“每个函数不超过 5 行”，导致逻辑被切得支离破碎、调用链跳来跳去难以通读。
  - 按技术动词而非“变化原因”拆分，结果业务一改仍要同时打开七八个文件同步修改。

---

<a id="separation-of-concerns"></a>
## 01.02 关注点分离（Separation of Concerns, SoC）

- **一句话本质**：界面、业务逻辑与数据存取彻底拆开
- **权威参考**：
  - [Separation of concerns](https://en.wikipedia.org/wiki/Separation_of_concerns) — `en.wikipedia.org`
  - [Presentation Domain Data Layering](https://martinfowler.com/bliki/PresentationDomainDataLayering.html) — `martinfowler.com`
- **核心要点摘录**：
  1. 复杂系统应拆解为彼此正交的“关注点”（Concerns），每个部分可以独立分析、演进、测试与替换。
  2. Martin Fowler 总结了信息系统最经典的纵向三层划分：展示层（Presentation / HTTP / UI）、领域逻辑层（Domain / Business Rules）、数据访问层（Data Access / SQL / ORM）。
  3. 当系统规模进一步膨胀时，高层次应优先按业务边界做垂直切片，再在每个业务单元内部应用展示-领域-数据分层。
- **工程实战案例**：
  - 后台管理系统中，Controller/UI 组件仅做参数解码与视图渲染，库存扣减与满减规则收敛在纯函数 Service/Domain 中，SQL 读写下沉到 Repository；前端从 Web 扩展到小程序时，领域规则零重写直接复用。
- **常见误区**：
  - 在 React 组件的 `onClick` 或后端 Controller 里直接拼装 SQL、校验权限并计算价格，造成 UI 样式改动把结算逻辑改崩。
  - 为简单 CRUD 强行堆砌五六层毫无逻辑的透传包装类（DTO→BO→VO→DO），增加样板代码却未隔离任何真实变化。

---

<a id="dependency-injection"></a>
## 01.03 依赖注入（Dependency Injection, DI）

- **一句话本质**：把外部依赖从参数传进来，方便替换测试
- **权威参考**：
  - [Inversion of Control Containers and the Dependency Injection pattern](https://martinfowler.com/articles/injection.html) — `martinfowler.com`
  - [Dependency injection](https://en.wikipedia.org/wiki/Dependency_injection) — `en.wikipedia.org`
- **核心要点摘录**：
  1. 依赖注入的核心是将“组件的装配配置”与“组件的运行时使用”彻底分离，避免对象在内部硬编码 `new ConcreteService()`。
  2. Martin Fowler 归类了三种经典注入方式：构造器注入（Constructor Injection，最推荐，能保证必需依赖不可变且非空）、Setter 注入与接口注入。
  3. 即使在函数式或轻量脚本里，也可以用极简参数注入实现：`f(g(x))` 永远比在 `f` 内部写死调用全局 `g` 更易测试与复用。
- **工程实战案例**：
  - 支付服务通过构造函数接收 `PaymentGateway`、`Clock` 与 `Logger`；生产环境注入 Stripe 客户端与系统时钟，单元测试直接传入内存 Stub 与固定时间戳，毫秒级跑完超时与重试用例。
- **常见误区**：
  - 以为依赖注入必须引入沉重的反射 IoC 容器，忽视最直接、零魔法的手动构造器装配（Composition Root）。
  - 把 Service Locator（全局容器到处 `container.get()`）当成 DI，导致依赖关系藏在函数体深处，阅读签名根本看不出模块需要什么协作对象。

---

<a id="high-cohesion-low-coupling"></a>
## 01.04 高内聚低耦合（High Cohesion, Low Coupling）

- **一句话本质**：内部紧密协作、模块间尽量少互相牵扯
- **权威参考**：
  - [Cohesion (computer science)](https://en.wikipedia.org/wiki/Cohesion_(computer_science)) — `en.wikipedia.org`
  - [Coupling (computer programming)](https://en.wikipedia.org/wiki/Coupling_(computer_programming)) — `en.wikipedia.org`
- **核心要点摘录**：
  1. 内聚（Cohesion）衡量模块内部各元素围绕同一目标紧密配合的程度，功能内聚最优，偶然拼凑的“工具大杂烩（utils.ts）”内聚最差。
  2. 耦合（Coupling）是多维度的模块互依强度：共享全局可变状态或直接读写对方内部字段属于高耦合，通过窄接口传递不可变数据属于低耦合。
  3. 二者互为因果：把频繁一起变更的数据和行为聚拢在同一边界内（高内聚），跨模块通信自然收缩为极少数稳定契约（低耦合）。
- **工程实战案例**：
  - 通知中心把模板渲染、频控校验与发送渠道封装在 `notification` 模块内部，仅向外暴露 `sendNotification(event)`；上游订单服务完全不感知短信商切换或限频表结构。
- **常见误区**：
  - 只追求“低耦合”而把本应协同的逻辑硬拆到多个微服务或仓库，导致一次小改动引发跨服务分布式事务与联调地狱。
  - 把毫无关联的日期格式化、鉴权解码、金额四舍五入全塞进一个 `common/helpers.ts`，形成全项目都依赖的耦合黑洞。

---

<a id="program-to-interfaces"></a>
## 01.05 面向接口编程（Program to an Interface）

- **一句话本质**：只依赖抽象约定，不写死具体实现类
- **权威参考**：
  - [Dependency inversion principle](https://en.wikipedia.org/wiki/Dependency_inversion_principle) — `en.wikipedia.org`
  - [The Catalog of Design Patterns](https://refactoring.guru/design-patterns/catalog) — `refactoring.guru`
- **核心要点摘录**：
  1. 依赖倒置原则（DIP）指出：高层业务策略模块与低层细节模块都应依赖抽象，而抽象不应依赖具体实现细节。
  2. GoF《设计模式》第一条核心原则即“针对接口编程，而不是针对实现编程”，从而在编译期锁定稳定契约、在运行期自由替换多态实现。
  3. 接口应由调用方按需定义（消费者驱动），而非机械照抄底层实现类的所有公开方法。
- **工程实战案例**：
  - 文件归档模块仅依赖 `ObjectStorage { put(key, bytes); get(key) }` 接口；本地开发接入磁盘实现，线上按客户部署环境无缝切换 AWS S3、阿里云 OSS 或 MinIO。
- **常见误区**：
  - 机械地为每个只有一个实现的普通业务类写一份同名 `IXxxService` + `XxxServiceImpl`，徒增跳转成本却没有真实的替换边界。
  - 把具体底层库的专有类型（如 MySQL `RowDataPacket`、HTTP `Request` 对象）泄漏进接口签名，导致抽象名存实亡。

---

<a id="clean-architecture"></a>
## 01.06 洁净架构（Clean Architecture）

- **一句话本质**：核心业务居中，数据库和框架统统靠边站
- **权威参考**：
  - [The Clean Architecture (Clean Coder Blog)](https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html) — `blog.cleancoder.com`
  - [Hexagonal Architecture (Ports and Adapters)](https://alistair.cockburn.us/hexagonal-architecture/) — `alistair.cockburn.us`
- **核心要点摘录**：
  1. 洁净架构与 Alistair Cockburn 2005 年提出的六边形架构（端口与适配器）目标一致：用同心圆与端口边界保护业务核心，使其独立于 Web 框架、UI、数据库和第三方驱动。
  2. **依赖规则（Dependency Rule）**是架构铁律：源码依赖方向只能从外圈指向内圈，内圈实体（Entities）与用例（Use Cases）绝不知晓外圈框架的存在。
  3. 应用应当能在不启动 UI 和数据库的情况下运行全量自动化回归测试，数据库与框架只是可延后决策的“插件细节”。
- **工程实战案例**：
  - 跨境风控引擎将规则实体与审核用例放在零外部依赖的 `core/` 目录，HTTP 网关、Kafka 消费者与 PostgreSQL 仓储均作为外围 Adapter 实现内圈定义的 Port；从 Express 迁移到 Fastify 时，核心代码一行未改。
- **常见误区**：
  - 把 ORM 实体注解（如 `@Entity`、`@Column`）直接贴在核心领域模型上，导致数据库表结构重构直接绑架业务逻辑。
  - 在生命周期只有几周的内部小工具里生搬硬套全套四层同心圆和数十个映射文件，造成过度工程。

---

<a id="domain-driven-design"></a>
## 01.07 领域驱动设计（Domain-Driven Design, DDD）

- **一句话本质**：用真实业务语言建模，避免写成数据表搬运
- **权威参考**：
  - [Domain Driven Design](https://martinfowler.com/bliki/DomainDrivenDesign.html) — `martinfowler.com`
  - [Bounded Context](https://martinfowler.com/bliki/BoundedContext.html) — `martinfowler.com`
- **核心要点摘录**：
  1. DDD 源自 Eric Evans 2003 年经典著作，核心是让软件代码直接映射真实业务规则与流程，与领域专家共用一套精确的**统一语言（Ubiquitous Language）**。
  2. 战略设计的核心是**限界上下文（Bounded Context）**：不要妄图用一张大一统模型涵盖整个企业，而应划分清晰上下文边界并显式声明上下文间的映射关系（如“商品”在库存上下文关注 SKU 仓位，在营销上下文关注定价与促销）。
  3. 战术设计通过实体（Entity）、值对象（Value Object）与聚合根（Aggregate Root）守住业务不变量，避免只有 getter/setter 的“贫血模型”。
- **工程实战案例**：
  - 供应链系统中将 `Money`（含币种与精度）建模为不可变值对象，将 `Shipment` 聚合根封装“签收前必须完成出库复核”的不变量；代码术语与业务评审文档完全一致，新人读代码即可理解业务规则。
- **常见误区**：
  - 只学了聚合、仓储、工厂等战术名词，却跳过与业务专家对齐统一语言和划分限界上下文，最后做出套壳 CRUD。
  - 在纯报表展示或简单配置后台强推重型 DDD，徒增概念负担却换不来业务复杂度收益。

---

<a id="composition-over-inheritance"></a>
## 01.08 组合优于继承（Composition over Inheritance）

- **一句话本质**：用小模块拼装能力，少用僵硬的父类继承
- **权威参考**：
  - [Composition over inheritance](https://en.wikipedia.org/wiki/Composition_over_inheritance) — `en.wikipedia.org`
  - [Decorator](https://refactoring.guru/design-patterns/decorator) — `refactoring.guru`
- **核心要点摘录**：
  1. 继承在编译期形成强耦合的“白盒复用”：父类的一处微调（如方法调用顺序变化）极易破坏深层子类的隐藏假设（脆弱基类问题）。
  2. 当系统存在多个正交变化维度（例如消息通道 × 加密方式 × 重试策略）时，继承会引发子类数量指数级爆炸；而组合通过持有小组件委托协作，只需线性数量模块即可自由拼装。
  3. 装饰器、策略与 React Hooks / 函数组合都是“组合优于继承”在现代工程中的典型落地形态。
- **工程实战案例**：
  - HTTP 客户端不再派生 `RetryAuthCachedHttpClient` 这类多层继承子类，而是通过 `compose(withTimeout, withRetry, withAuth)(baseFetch)` 按需组装中间件能力，任意顺序与开关都能独立单测。
- **常见误区**：
  - 为了复用父类里的两三个辅助方法就随手 `extends BaseManager`，把毫无 `is-a` 语义关系的类强行绑进继承树。
  - 过度嵌套细碎委托对象导致调用栈极深，未合理抽象出清晰的组合接口。

---

<a id="defensive-programming"></a>
## 01.09 防卫式编程（Defensive Programming）

- **一句话本质**：入口先校验非法参数，尽早拦截异常输入
- **权威参考**：
  - [Defensive programming](https://en.wikipedia.org/wiki/Defensive_programming) — `en.wikipedia.org`
  - [Fail-fast system](https://en.wikipedia.org/wiki/Fail-fast_system) — `en.wikipedia.org`
- **核心要点摘录**：
  1. 防卫式编程假设外部输入、网络响应与运行环境随时可能违背预期，因此在系统边界处主动校验前置条件并执行确定性的防御响应。
  2. 结合**快速失败（Fail-Fast）**理念：一旦在入口检测到非法状态或越界参数，应立即抛出结构化错误并中断执行，而不是带着脏数据继续跑下去导致数小时后数据库账目错乱。
  3. 配合不可变数据结构、Schema 校验（如 Zod / JSON Schema）与显式断言，可把隐蔽的运行时崩溃提前暴露在边界层。
- **工程实战案例**：
  - 转账接口在入口处统一校验金额必须为正整数分值、收付账户不得相同、幂等键格式合法，任何一项不满足立刻返回 `400` 错误码，绝不让负数金额进入账务扣款逻辑。
- **常见误区**：
  - 把“防卫”做成“吞错”：到处写 `try { ... } catch { return null }` 掩盖真实故障，让系统带着损坏状态静默运行。
  - 在内部已经过边界校验、类型系统完全兜底的私有函数里层层重复判空，造成代码冗余并隐藏本该尽早暴露的程序 Bug。

---

<a id="early-return"></a>
## 01.10 提前返回（Early Return / Guard Clauses）

- **一句话本质**：异常分支先 return，消灭多层嵌套地狱
- **权威参考**：
  - [Replace Nested Conditional with Guard Clauses](https://refactoring.com/catalog/replaceNestedConditionalWithGuardClauses.html) — `refactoring.com`
  - [Guard (computer science)](https://en.wikipedia.org/wiki/Guard_(computer_science)) — `en.wikipedia.org`
- **核心要点摘录**：
  1. Martin Fowler 在《重构》中将“以卫语句取代嵌套条件表达式”列为核心可读性手法：当某分支是边界特例或前置失败条件时，用独立 `if (...) return` 直接退出，而非包在巨大的 `if ... else` 里。
  2. 卫语句（Guard Clauses）把异常路径留在函数顶部快速出清，使主干“开心路径（Happy Path）”紧贴左缩进直线向下展开，显著降低人脑需要同时记住的条件栈深度。
  3. 当所有卫语句都通过后，后续主逻辑天然拥有更窄、更安全的类型推断（如 TypeScript 的自动非空收窄）。
- **工程实战案例**：
  - 优惠券核销函数顶部依次用卫语句拦截“未登录”“券已过期”“未达满减门槛”“库存不足”，直接返回明确原因；主干逻辑零嵌套完成核销落库，阅读只需自上而下线性扫描。
- **常见误区**：
  - 盲从老旧的“单出口（Single Return）”教条，硬生生维护一堆 `let result; let isValid = true;` 标志位，导致五六层缩进的箭头代码。
  - 在需要手动释放锁、文件句柄或事务连接的语言里提前 `return` 却忘记使用 `try/finally`、`defer` 或 RAII，引发资源泄漏。
