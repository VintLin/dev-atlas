import type { PrincipleItem } from "../../types/atlas";

export const CAT09_PRINCIPLES: readonly PrincipleItem[] = [
  {
    id: "unit-testing",
    code: "09.01",
    categoryId: "testing",
    name: "单元测试",
    englishName: "Unit Testing",
    tagline: "毫秒级独立验证单个函数逻辑，重构时最大的底气",
    mechanism:
      "单元测试聚焦代码库中最核心、最小粒度的行为单元（纯函数、领域模型或单个模块），不依赖真实数据库与外部网络，在毫秒内完成数百条断言。按照测试金字塔原则，它应占据自动化测试的最大底座，采用 Arrange-Act-Assert 结构验证输入到输出或状态的业务不变量，让开发者每次重构后按一次保存就能立刻获得可信反馈。",
    example: {
      scenario: "电商促销计价引擎支持满减、阶梯折扣与小数舍入，准备重写折扣叠加顺序算法。",
      good: "将计价规则抽离为无副作用纯函数 calculatePrice(cart, coupons)，编写 40+ 条毫秒级单测覆盖普通折扣、叠券上限与舍入不变量，重构时 200ms 内跑完并当场抓出分位进位偏差。",
      bad: "把计价逻辑直接揉在 HTTP Controller 与 ORM 查询里，每次改完都要手动起整套后端、造测试订单点页面，结果漏掉边界折扣导致线上资损。"
    },
    pitfalls: [
      "把断言死死绑定在私有函数或内部调用顺序上，导致等价重构就触发大量误报。",
      "用例之间共享全局可变状态、依赖系统当前时间或执行顺序，造成随机闪烁（Flaky）。",
      "盲目追求 100% 行覆盖率，给无逻辑 getter 凑断言却漏掉关键分支组合。"
    ],
    keywords: ["单元测试", "测试金字塔", "AAA 模式", "纯函数", "重构安全网"],
    researchRef: "docs/research/09-testing.md#unit-testing",
    references: [
      {
        title: "Unit Test",
        url: "https://martinfowler.com/bliki/UnitTest.html",
        source: "martinfowler.com",
        note: "界定单元测试的小粒度、快速特性，并辨析独居型与群居型单测取舍。"
      },
      {
        title: "The Practical Test Pyramid",
        url: "https://martinfowler.com/articles/practical-test-pyramid.html",
        source: "martinfowler.com",
        note: "系统阐述测试金字塔分层比例与各层自动化测试的落地实践。"
      }
    ]
  },
  {
    id: "integration-testing",
    code: "09.02",
    categoryId: "testing",
    name: "集成测试",
    englishName: "Integration Testing",
    tagline: "真实拉起数据库和模块，专查接口对接处的暗雷",
    mechanism:
      "单元测试即使全部通过，模块在真实连接数据库、缓存、消息队列或序列化框架时仍可能因 SQL 方言差异、唯一约束、事务隔离级别或连接池配置而翻车。窄范围集成测试通过容器化临时依赖（如 Testcontainers）拉起与生产同版本的真实基础设施，专注验证当前服务与直接边界组件的完整往返链路，测试结束即刻销毁环境以保证零污染。",
    example: {
      scenario: "订单仓储层使用 PostgreSQL 的 JSONB 字段与 ON CONFLICT 幂等写入逻辑。",
      good: "在集成测试中通过 Testcontainers 自动拉起同版本 PostgreSQL 容器，先执行真实 Schema 迁移，再验证并发冲突插入、事务回滚与索引查询结果，单次运行数秒且完全隔离。",
      bad: "长期用内存 SQLite 或全量 Mock ORM 返回值顶替数据库测试，结果上线后因 PostgreSQL 约束名和 JSONB 操作符差异直接报 500。"
    },
    pitfalls: [
      "用不兼容的内存替身数据库替代生产引擎，导致锁语义、方言和事务行为严重失真。",
      "多条 CI 流水线共用一套持久化测试库，脏数据互相踩踏导致构建无规律失败。",
      "把十几个无关微服务全拉起来跑宽集成测试，启动慢、脆弱且难以定位失败源。"
    ],
    keywords: ["集成测试", "Testcontainers", "窄集成", "真实数据库", "环境隔离"],
    researchRef: "docs/research/09-testing.md#integration-testing",
    references: [
      {
        title: "Integration Test",
        url: "https://martinfowler.com/bliki/IntegrationTest.html",
        source: "martinfowler.com",
        note: "阐明窄范围集成测试相比宽范围联调环境的定位优势与边界划分。"
      },
      {
        title: "What is Testcontainers, and why should you use it?",
        url: "https://testcontainers.com/guides/introducing-testcontainers/",
        source: "testcontainers.com",
        note: "介绍用一次性真实容器替代内存替身与共享测试环境的现代实践。"
      }
    ]
  },
  {
    id: "e2e-testing",
    code: "09.03",
    categoryId: "testing",
    name: "端到端测试 E2E",
    englishName: "End-to-End (E2E) Testing",
    tagline: "模拟真人在浏览器跑完全流程，守住上线底线",
    mechanism:
      "端到端测试在真实浏览器内核中驱动完整的前端页面、后端服务与持久化链路，站在最终用户视角校验「登录 → 下单 → 支付」等核心营收闭环是否畅通。现代 E2E 框架（如 Playwright）提倡使用语义化可访问性定位器（Role/Label）与自动等待断言，并在独立浏览器上下文中保持用例隔离；由于执行开销最高，应将其严控在测试金字塔顶端，专守最关键主路径。",
    example: {
      scenario: "SaaS 订阅系统每周多次发版，需确保套餐升级与结账主流程绝不中断。",
      good: "在 CI 部署门禁配置 6 条高价值 Playwright 用例，使用 getByRole 定位按钮并自动等待响应，完整验证登录、切套餐、提交支付与账单生效，成功拦住一次路由守卫导致的白屏事故。",
      bad: "把上百条表单文案校验都塞进 E2E，并充斥 waitForTimeout(3000) 与复杂 CSS 路径选择器，CI 跑 40 分钟且天天误报最终被团队直接注释。"
    },
    pitfalls: [
      "陷入倒金字塔（冰激凌蛋筒）反模式，用昂贵缓慢的浏览器测试替代单元测试。",
      "使用硬编码 sleep 等待异步渲染，在 CI 负载波动时频繁产生闪烁失败。",
      "绑定易变的 CSS 类名或 DOM 层级结构，改一次样式布局就导致用例大面积失效。"
    ],
    keywords: ["端到端测试", "Playwright", "用户路径", "语义定位器", "发布底线"],
    researchRef: "docs/research/09-testing.md#e2e-testing",
    references: [
      {
        title: "Best Practices | Playwright",
        url: "https://playwright.dev/docs/best-practices",
        source: "playwright.dev",
        note: "详解面向用户行为测试、语义定位器、用例隔离与自动等待最佳实践。"
      },
      {
        title: "The Practical Test Pyramid",
        url: "https://martinfowler.com/articles/practical-test-pyramid.html#UiTests",
        source: "martinfowler.com",
        note: "说明 UI 与端到端测试在测试金字塔顶端克制收敛的投入产出原则。"
      }
    ]
  },
  {
    id: "test-doubles-mocking",
    code: "09.04",
    categoryId: "testing",
    name: "依赖打桩 Mock",
    englishName: "Test Doubles (Mocks & Stubs)",
    tagline: "隔离外部支付和短信接口，让测试稳定可重复",
    mechanism:
      "当被测逻辑需要调用第三方支付网关、短信渠道、系统时钟或随机数等非确定性外部依赖时，通过依赖注入将真实外部端口替换为测试替身（Test Double，包括 Stub 预设响应、Fake 内存简化实现、Spy 记录调用与 Mock 交互断言）。它既消除外网抖动、限流与真实扣款副作用，又能低成本精确复现超时、503 与余额不足等异常分支。",
    example: {
      scenario: "订单退款服务依赖第三方支付网关扣回资金，并向用户发送短信通知。",
      good: "抽象 PaymentGateway 与 SmsSender 接口，在单测中注入可控 Stub 分别返回「退款成功 / 网关超时 / 渠道限流」，毫秒级覆盖全部重试与状态流转分支。",
      bad: "单测直接连第三方沙箱测试环境，一旦外网波动或沙箱限流全组 CI 集体红灯；或者反过来把本模块内部每个辅助函数都打桩，导致测试与实现强耦合。"
    },
    pitfalls: [
      "过度打桩（Over-mocking）：把内部私有协作全 mock 掉，测试只验证了「替身返回了预设值」。",
      "替身漂移（Stale Mock）：上游真实接口已改结构而本地 Stub 长期失真，需配合契约测试兜底。",
      "直接 Mock 第三方底层 SDK 细节而非自有端口接口，升级依赖版本即大面积崩溃。"
    ],
    keywords: ["Test Double", "Mock", "Stub", "依赖隔离", "确定性测试"],
    researchRef: "docs/research/09-testing.md#test-doubles-mocking",
    references: [
      {
        title: "Mocks Aren't Stubs",
        url: "https://martinfowler.com/articles/mocksArentStubs.html",
        source: "martinfowler.com",
        note: "经典辨析 Mock 与 Stub 差异，以及状态验证派与行为验证派的适用边界。"
      },
      {
        title: "Test Double",
        url: "https://martinfowler.com/bliki/TestDouble.html",
        source: "martinfowler.com",
        note: "定义 Dummy、Fake、Stub、Spy、Mock 五类测试替身的标准工程术语。"
      }
    ]
  },
  {
    id: "boundary-value-testing",
    code: "09.05",
    categoryId: "testing",
    name: "边界值测试",
    englishName: "Boundary Value Analysis",
    tagline: "专测空值、零、负数、超长字符等极端输入",
    mechanism:
      "软件缺陷在输入空间中并非均匀分布，而是高度聚集在等价类区间的交界处（如 < 与 <= 写反、数组差一越界、除零、空集合与整数溢出）。边界值分析结合等价类划分，对任意合法范围 [min, max] 强制构造 min-1、min、min+1、max-1、max、max+1 以及 null、空字符串、负数、超长字符串与特殊 Unicode 探测矩阵，以极少用例换取最高缺陷检出率。",
    example: {
      scenario: "转账风控校验单笔金额必须落在 [0.01, 50000.00] 元区间，且备注不超过 100 字符。",
      good: "使用参数化表驱动测试系统探测 null、-0.01、0、0.01、50000.00、50000.01 以及含 Emoji 的 100/101 字符备注，上线前立即抓出 amount < 50000 误拒整五万与 UTF-16 截断乱码。",
      bad: "只测了 100 元和「正常转账」两条开心路径（Happy Path），结果上线首日用户转 50000 元整被拒、传入 0 元反而生成了空账单。"
    },
    pitfalls: [
      "只测区间中间的正常代表值，完全忽略 0、空数组、最大值和越界 +1 等高危边界。",
      "漏测隐式边界：闰年 2 月 29 日、跨时区零点、Emoji 代理对长度以及 JS 超过 2^53-1 的大整数精度丢失。"
    ],
    keywords: ["边界值分析", "等价类划分", "Off-by-one", "表驱动测试", "极端输入"],
    researchRef: "docs/research/09-testing.md#boundary-value-testing",
    references: [
      {
        title: "Boundary-value analysis",
        url: "https://en.wikipedia.org/wiki/Boundary-value_analysis",
        source: "en.wikipedia.org",
        note: "阐述边界值分析的数学分区思想与经典区间探测点选取规则。"
      },
      {
        title: "Equivalence partitioning",
        url: "https://en.wikipedia.org/wiki/Equivalence_partitioning",
        source: "en.wikipedia.org",
        note: "说明如何用等价类划分收敛输入域并与边界值测试互补组合。"
      }
    ]
  },
  {
    id: "regression-testing",
    code: "09.06",
    categoryId: "testing",
    name: "回归测试",
    englishName: "Regression Testing",
    tagline: "每次修完 Bug 补一条用例，保证同类错误永不复发",
    mechanism:
      "软件在持续迭代、依赖升级和重构中极易无意破坏旧功能（退化/Regression）。回归测试的核心工程闭环是「先复现、再修复、永久入库」：每定位一个线上或测试环境 Bug，先补写一条在旧代码上必败的自动化用例，修复代码使该用例转绿，并接入 CI 合并门禁，让每一次历史教训都固化为长期防线，防止老问题卷土重来。",
    example: {
      scenario: "月度财务对账模块曾因跨 UTC+8 零点截断少算一天的流水记录。",
      good: "修复前先新增一条精确构造跨零点时间戳的回归单测复现失败，修复通过后永久合入主干 CI；半年后团队替换日期处理库时，该回归用例在 PR 阶段瞬间拦住同类退化。",
      bad: "口头改完一行代码手工点一下就上线，没有沉淀任何用例；三个月后新人重构同一模块时，把当年修过的零点截断 Bug 原封不动写了回来。"
    },
    pitfalls: [
      "修完 Bug 嫌麻烦不补复现用例，导致同类故障在几轮迭代后反复上演。",
      "依赖上线前全员通宵手工点测回归，迭代越快漏测越多。",
      "从不清理已下线功能或重复冗长的旧用例，拖慢 CI 反馈最终导致团队绕开检查。"
    ],
    keywords: ["回归测试", "自测试代码", "Bug 复现用例", "CI 门禁", "防退化"],
    researchRef: "docs/research/09-testing.md#regression-testing",
    references: [
      {
        title: "Regression testing",
        url: "https://en.wikipedia.org/wiki/Regression_testing",
        source: "en.wikipedia.org",
        note: "总结回归测试的触发场景、用例筛选策略与自动化演进实践。"
      },
      {
        title: "Self Testing Code",
        url: "https://martinfowler.com/bliki/SelfTestingCode.html",
        source: "martinfowler.com",
        note: "提出自测试代码理念：用一键可信测试套件为持续交付与重构兜底。"
      }
    ]
  },
  {
    id: "static-type-checking",
    code: "09.07",
    categoryId: "testing",
    name: "静态类型检查",
    englishName: "Static Type Checking",
    tagline: "编译期抓出拼写和空指针，少去线上当人肉测试",
    mechanism:
      "静态类型检查在程序尚未运行前，由编译器对抽象语法树（AST）执行严格的类型推导与约束校验，第一时间拦截字段拼写错误、参数类型错配、未判空的 null/undefined 引用以及联合类型分支遗漏。开启严格模式后，静态类型相当于零运行成本的全仓持续断言网，大幅减少用于兜底低级类型错误的防御性单元测试，并为跨文件重构提供可靠导航。",
    example: {
      scenario: "订单状态从原先 3 种扩展为 4 种（新增 partial_refund），全仓散布十余处状态渲染与计费逻辑。",
      good: "使用严格 TypeScript 判别联合类型配合 never 穷尽检查，新增状态字面量后，tsc 在 2 秒内精确标出全仓 7 处未处理该状态的 switch 分支，零遗漏同步修改。",
      bad: "全仓使用弱类型或随手标注 any / as 强转，改完字段名和枚举值后编译一路绿灯，直到上线用户点击部分退款订单页面直接抛 TypeError 白屏。"
    },
    pitfalls: [
      "遇到类型报错就随手贴上 any 或 as 强转逃避检查，相当于手动拆掉安全气囊。",
      "误以为编译期静态类型能保护运行时边界：外部 API JSON 与用户输入仍需 Schema 运行时校验。"
    ],
    keywords: ["静态类型", "TypeScript", "严格模式", "编译期校验", "穷尽检查"],
    researchRef: "docs/research/09-testing.md#static-type-checking",
    references: [
      {
        title: "TypeScript: Documentation - The Basics",
        url: "https://www.typescriptlang.org/docs/handbook/2/basic-types.html",
        source: "typescriptlang.org",
        note: "阐释静态类型检查如何在代码运行前捕获拼写错误、非法调用与空值缺陷。"
      },
      {
        title: "Type system",
        url: "https://en.wikipedia.org/wiki/Type_system#Static_type_checking",
        source: "en.wikipedia.org",
        note: "系统介绍静态类型系统的理论基础、类型安全保证与工程权衡。"
      }
    ]
  },
  {
    id: "contract-testing",
    code: "09.08",
    categoryId: "testing",
    name: "契约测试",
    englishName: "Consumer-Driven Contract Testing",
    tagline: "校验上下游接口格式是否偷偷变卦，防联调翻车",
    mechanism:
      "在微服务与前后端分离架构下，各方单测常用 Mock 隔离外部接口，久而久之极易出现「提供者偷偷改了字段类型，消费者本地 Mock 依然全绿」的联调翻车。消费者驱动契约测试（如 Pact）让消费者把自身真实依赖的请求/响应结构沉淀为契约文件发布到 Broker，提供者在自己每次 CI 构建中自动拉取所有下游契约回放验证，确保零破坏性漂移后方可独立部署。",
    example: {
      scenario: "账单服务准备将响应字段 totalAmount 从字符串改为整型分，下游有 Web 端、iOS BFF 与清结算服务。",
      good: "账单服务在 PR 阶段自动运行 Pact Provider 契约校验，立刻发现 iOS BFF 契约强依赖字符串格式并阻断合并，团队顺势改为新增 totalAmountCents 兼容过渡。",
      bad: "没有契约门禁，提供者认为自己单测全过且文档已更新便直接上线，结果导致移动端下单页解析金额 NaN 集体崩溃。"
    },
    pitfalls: [
      "把契约测试写成复杂的业务功能断言，契约应只锁住交互 Schema、必需字段与类型格式。",
      "在契约中写死具体时间戳或特定用户名而非匹配器（Matcher），导致无意义的脆弱失败。",
      "只生成契约文件却未在提供者 CI 接入强制校验与 can-i-deploy 门禁，形同虚设。"
    ],
    keywords: ["契约测试", "Pact", "CDC", "微服务解耦", "Schema 漂移"],
    researchRef: "docs/research/09-testing.md#contract-testing",
    references: [
      {
        title: "Contract Test",
        url: "https://martinfowler.com/bliki/ContractTest.html",
        source: "martinfowler.com",
        note: "解释契约测试如何弥补 Test Double 与真实外部服务脱节的结构性盲区。"
      },
      {
        title: "Introduction | Pact Docs",
        url: "https://docs.pact.io/",
        source: "docs.pact.io",
        note: "消费者驱动契约测试框架 Pact 的工作原理、Broker 协同与独立部署门禁。"
      }
    ]
  },
  {
    id: "fuzz-testing",
    code: "09.09",
    categoryId: "testing",
    name: "模糊测试 Fuzzing",
    englishName: "Fuzz Testing (Fuzzing)",
    tagline: "狂灌海量随机畸形输入，专炸隐藏崩溃漏洞",
    mechanism:
      "人工编写的测试用例受限于开发者思维盲区，很难覆盖错综复杂的畸形字节组合。现代覆盖率引导模糊测试（Coverage-Guided Fuzzing，如 Go Fuzz、libFuzzer）以种子语料为起点，每秒向解析器或核心函数灌注成千上万份自动变异的随机畸形输入，并依据新触发的代码分支不断进化变异方向，专门炸出空指针、切片越界、无限递归、内存暴涨与安全崩溃，并将触发崩溃的最小样本自动固化为回归语料。",
    example: {
      scenario: "API 网关自研自定义 HTTP Header 与令牌解析器，直接暴露在公网不可信流量前。",
      good: "使用 Go 原生 go test -fuzz 对解析函数持续压入随机变异字节流，10 分钟内自动构造出一组非法 UTF-8 与嵌套分隔符输入，提前捕获导致整进程 panic 宕机的切片越界漏洞。",
      bad: "仅靠 5 条手写合法格式单测就推上公网，上线后被外部扫描器发来的一个畸形 Header 包直接打崩核心网关进程。"
    },
    pitfalls: [
      "只检查是否崩溃却不定义核心不变量（如编解码往返一致），漏掉静默逻辑错误。",
      "定位崩溃后直接丢弃最小化语料，没有落盘进入常规回归测试套件。",
      "在 Fuzz 目标函数内发起真实网络或磁盘 I/O，拖慢变异吞吐量使探索效率骤降。"
    ],
    keywords: ["模糊测试", "Fuzzing", "覆盖率引导", "解析器安全", "崩溃挖掘"],
    researchRef: "docs/research/09-testing.md#fuzz-testing",
    references: [
      {
        title: "Go Fuzzing - The Go Programming Language",
        url: "https://go.dev/doc/security/fuzz/",
        source: "go.dev",
        note: "介绍 Go 内置覆盖率引导模糊测试架构、种子语料维护与回归固化流程。"
      },
      {
        title: "Fuzzing",
        url: "https://en.wikipedia.org/wiki/Fuzzing",
        source: "en.wikipedia.org",
        note: "概述模糊测试的分类演进、变异引擎机制以及在安全漏洞挖掘中的价值。"
      }
    ]
  },
  {
    id: "load-benchmark-testing",
    code: "09.10",
    categoryId: "testing",
    name: "压力基准测试",
    englishName: "Load & Benchmark Testing",
    tagline: "上线前模拟十倍峰值流量，摸清系统真实拐点",
    mechanism:
      "压力与基准测试通过在隔离类生产环境中阶梯式拉升虚拟用户（VU）或并发请求速率（RPS），持续观测吞吐量、P95/P99 尾延迟、错误率与底层资源饱和度的联合变化曲线，精准找到系统的真实性能拐点（Knee Point）与第一瓶颈组件。根据验证目标可组合平均负载、压力、尖峰（Spike）、断点与长时间浸泡（Soak）测试，并借助微基准持续监控代码性能退化。",
    example: {
      scenario: "电商大促预计峰值流量为日常 8 倍，需提前摸清下单接口真实容量上限。",
      good: "使用 k6 设计贴近真实分布的多商品参数化脚本，执行阶梯加压与 4 小时浸泡测试；提前发现 1800 VU 时数据库连接池率先饱和、P99 从 45ms 陡增至 1.9s，及时优化索引与扩容扛住大促。",
      bad: "只测单线程平均响应 12ms 就拍胸脯上线，或压测脚本反复查同一条热点商品导致缓存 100% 命中，结果大促开场 3 分钟真实长尾查询把数据库打穿。"
    },
    pitfalls: [
      "只盯平均响应时间而忽略 P95/P99 尾延迟，掩盖部分用户数秒卡顿与队列雪崩。",
      "压测数据过于单一导致缓存虚高，完全未触及真实磁盘读取与数据库锁竞争。",
      "忽视发压机自身 CPU/端口耗尽或协调遗漏（Coordinated Omission），得出失真的乐观报表。"
    ],
    keywords: ["压力测试", "基准测试", "k6", "P99 拐点", "容量规划"],
    researchRef: "docs/research/09-testing.md#load-benchmark-testing",
    references: [
      {
        title: "Load test types | Grafana k6 documentation",
        url: "https://grafana.com/docs/k6/latest/testing-guides/test-types/",
        source: "grafana.com",
        note: "系统区分 Smoke、Load、Stress、Spike、Breakpoint 与 Soak 六类压测场景与目标。"
      },
      {
        title: "Load testing",
        url: "https://en.wikipedia.org/wiki/Load_testing",
        source: "en.wikipedia.org",
        note: "定义负载测试与压力测试的基本工程概念、建模方法及验收判据。"
      }
    ]
  }
] as const;
