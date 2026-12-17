import type { PrincipleItem } from "../../types/atlas";

export const CAT12_PRINCIPLES: readonly PrincipleItem[] = [
  {
    id: "plan-before-coding",
    code: "12.01",
    categoryId: "ai-coding",
    name: "先出方案再编码",
    englishName: "Plan-First AI Workflow",
    tagline: "让 AI 先列改动文件和逻辑，确认无误再动手",
    mechanism:
      "在 AI 辅助编码中，直接让模型“边想边改全仓文件”极易因为对业务边界或现有架构理解偏差而产出大面积返工。先出方案再编码将流程强制拆成“只读探索 → 输出明确修改清单、接口设计与验证步骤 → 人工审阅确认 → 执行落盘”四段，把架构纠偏成本压低在落笔之前的几行方案文本里。",
    example: {
      good: "先要求 Agent 阅读现有状态模块并给出方案：列出待改 3 个文件、新增数据结构、边界处理与要跑的测试命令；人工确认漏项并修订后再放行写代码。",
      bad: "扔给 AI 一句模糊需求“帮我加上权限系统和导出功能”便允许自动修改十几个文件，最后发现表结构与路由约定全都不符合团队规范，被迫整批丢弃重写。",
      scenario:
        "给导入任务新增断点续传能力前，工程师先审阅 Agent 输出的方案，提前发现缺少过期分片清理与幂等键设计，修改方案后编码一次性通过全部集成测试。"
    },
    pitfalls: [
      "方案过于空洞（只写“优化模块逻辑并补测试”），未落到具体文件路径、接口签名和验收标准，失去了前置审查价值。",
      "需求在执行中途发生变化却不更新计划，导致后续编码继续沿着旧假设一路偏航。"
    ],
    keywords: [
      "Plan-First",
      "AI 工作流",
      "方案评审",
      "Spec-Driven",
      "Coding Agent",
      "前置纠偏"
    ],
    researchRef: "docs/research/12-ai-coding.md#plan-before-coding",
    references: [
      {
        title: "Best practices for Claude Code - Claude Code Docs",
        url: "https://www.anthropic.com/engineering/claude-code-best-practices",
        source: "anthropic.com",
        note: "Anthropic 官方工程实践，详解探索—计划—编码—验证分阶段工作流。"
      },
      {
        title: "Prompt engineering | OpenAI API",
        url: "https://platform.openai.com/docs/guides/prompt-engineering",
        source: "platform.openai.com",
        note: "OpenAI 官方提示工程指南，阐述任务拆解与显式中间步骤对复杂推理可靠性的提升。"
      }
    ]
  },
  {
    id: "context-boundary-locking",
    code: "12.02",
    categoryId: "ai-coding",
    name: "上下文边界锁定",
    englishName: "Context Engineering & Scope Locking",
    tagline: "明确喂给 AI 相关文件范围，防止它瞎猜乱改",
    mechanism:
      "大语言模型的上下文窗口是稀缺且注意力会随长度衰减的有限资源（Context Rot）。上下文边界锁定通过显式指定任务相关的目标文件、类型契约、参考范例与“禁止触碰区域”，用最小高信噪比上下文精准聚焦模型注意力，既防止无关历史噪声干扰推理，也避免模型凭空臆造不存在的接口或越界修改无关模块。",
    example: {
      good: "排查筛选状态同步缺陷时，只喂给 Agent FilterBar.tsx、lib/filter.ts、types/atlas.ts 与对应测试，并明确声明“严禁改动样式与无关组件”。",
      bad: "在一个已经聊了 50 轮其他功能的旧会话里把整份 3000 行构建日志和无关目录全贴进去，又不给真实类型定义，结果模型编造了不存在的字段并顺手改坏了导航栏。",
      scenario:
        "并行分发 6 个分类模块数据编写任务时，每个子代理只加载自己对应的参考 JSON 切片、统一类型文件与目标输出路径，全程零交叉污染与幻觉接口。"
    },
    pitfalls: [
      "迷信超大窗口而把整个代码库无关文件与冗长历史报错全量灌入，导致模型注意力稀释、忽视最关键的硬约束。",
      "任务切换主题后不清空或压缩历史上下文，让上一任务的错误假设与命名习惯污染新任务。"
    ],
    keywords: [
      "Context Engineering",
      "上下文边界",
      "Scope Locking",
      "信噪比",
      "防幻觉",
      "注意力衰减"
    ],
    researchRef: "docs/research/12-ai-coding.md#context-boundary-locking",
    references: [
      {
        title: "Effective context engineering for AI agents | Anthropic",
        url: "https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents",
        source: "anthropic.com",
        note: "Anthropic 深度剖析上下文工程原则：如何筛选高信号上下文并防止窗口退化。"
      },
      {
        title: "Exploring Generative AI",
        url: "https://martinfowler.com/articles/exploring-gen-ai.html",
        source: "martinfowler.com",
        note: "Martin Fowler 团队关于生成式 AI 辅助软件工程的一线观察与上下文控制实践。"
      }
    ]
  },
  {
    id: "minimal-diff-principle",
    code: "12.03",
    categoryId: "ai-coding",
    name: "最小改动原则",
    englishName: "Minimal Diff / Surgical Edits",
    tagline: "严禁顺手重构无关代码，只动本次需求的精准几行",
    mechanism:
      "最小改动原则要求 Coding Agent 像外科手术一样只触碰完成当前任务所必需的精准代码行，严禁顺手重排未涉及函数、修改无关命名、重格式化整份文件或删改历史注释。聚焦且极小的 Diff 能让人一眼审查完逻辑正确性，将回归风险与 Git 合并冲突降至最低；确需重构应单独拆成独立变更单。",
    example: {
      good: "修复日期解析时区 Bug 时，仅修改解析函数中的 3 行转换逻辑并新增 2 条边界单测，git diff 清晰干净、审查 2 分钟通过。",
      bad: "修一个 2 行逻辑 Bug 时 AI 顺手把整个 300 行文件改写成新风格并重构了 5 个无关工具函数，隐藏在巨型 diff 中的 1 处行为回归直接溜进生产。",
      scenario:
        "线上紧急热修复支付回调验签逻辑，严格约束 Agent 只允许局部替换签名拼接片段且不得调整其余代码，确保上线回归面绝对可控。"
    },
    pitfalls: [
      "让模型整文件重新输出覆盖原文件而非做精准局部编辑，极易意外丢失文件尾部的特殊注释、容错分支或埋点。",
      "把风格清理、依赖升级和业务 Bug 修复混在同一次 AI 改动中，导致代码审查难以聚焦真正风险点。"
    ],
    keywords: [
      "Minimal Diff",
      "Surgical Edits",
      "Small CLs",
      "代码审查",
      "精准改动",
      "防回归"
    ],
    researchRef: "docs/research/12-ai-coding.md#minimal-diff-principle",
    references: [
      {
        title: "Small CLs | Google Engineering Practices",
        url: "https://google.github.io/eng-practices/review/developer/small-cls.html",
        source: "google.github.io",
        note: "Google 工程评审指南，系统说明小而聚焦的变更单如何提升审阅质量与交付稳定性。"
      },
      {
        title: "Best practices for Claude Code - Claude Code Docs",
        url: "https://www.anthropic.com/engineering/claude-code-best-practices",
        source: "anthropic.com",
        note: "Anthropic 实践建议：约束变更范围并通过审查 diff 及时拒绝多余顺手改写。"
      }
    ]
  },
  {
    id: "single-source-of-truth",
    code: "12.04",
    categoryId: "ai-coding",
    name: "单一事实来源",
    englishName: "Single Source of Truth (SSOT)",
    tagline: "同一套常量配置只存一处，杜绝 AI 到处复制粘贴",
    mechanism:
      "在缺少显式约束时，AI 极易在当前正在编辑的文件里顺手复制一份状态枚举、校验正则、颜色令牌或路由常量，造成同一业务事实散落在多处并逐渐失步。单一事实来源要求每份核心配置、Schema 与元数据只在唯一权威位置定义，其余模块一律导入引用或自动派生类型，确保一处变更全局同步一致。",
    example: {
      good: "将 12 个分类的 ID、名称、语义色与档案路径统一定义在 categories.ts，筛选栏、卡片徽章、详情弹窗与单元测试全部从中导入消费。",
      bad: "AI 在前端筛选组件、后端接口校验和测试夹具里各硬编码了一份状态码数组；后来新增一个状态只改了两处，第三处静默失效导致线上数据被过滤丢失。",
      scenario:
        "表单校验同时需要运行时验证与 TypeScript 类型提示，团队以单一 Zod Schema 作为事实来源并用 z.infer 派生类型，彻底消除类型与校验规则两张皮问题。"
    },
    pitfalls: [
      "AI 为了减少跨文件读取，习惯在局部文件重新声明简化版常量或接口副本，悄悄制造数据口径分裂。",
      "教条式滥用去重，把只是巧合长得像、但属于不同业务演进方向的独立概念强行合并，反而引发高耦合。"
    ],
    keywords: [
      "SSOT",
      "DRY",
      "单一事实来源",
      "常量收敛",
      "Schema 派生",
      "防复制漂移"
    ],
    researchRef: "docs/research/12-ai-coding.md#single-source-of-truth",
    references: [
      {
        title: "Single source of truth",
        url: "https://en.wikipedia.org/wiki/Single_source_of_truth",
        source: "en.wikipedia.org",
        note: "定义单一事实来源架构原则，说明权威主数据如何避免多副本同步漂移。"
      },
      {
        title: "Don't repeat yourself",
        url: "https://en.wikipedia.org/wiki/Don%27t_repeat_yourself",
        source: "en.wikipedia.org",
        note: "阐明每一份系统知识只应拥有单一权威表达的经典软件工程准则。"
      }
    ]
  },
  {
    id: "type-contract-first",
    code: "12.05",
    categoryId: "ai-coding",
    name: "类型契约先行",
    englishName: "Type-First Development",
    tagline: "先让 AI 写好数据结构与接口类型，再填业务实现",
    mechanism:
      "强类型定义是机器可自动校验的最高密度规格说明。让 AI 先设计并锁定领域数据结构、字面量联合类型与函数输入输出签名，再填充具体业务实现，就能把编译器变成零延迟的守门员：凡是字段拼错、遗漏分支或空值未处理，都会在编译瞬间立刻暴露，无需等到线上运行才崩溃。",
    example: {
      good: "先定义 PrincipleItem、CategoryId 字面量联合类型及入口解析函数签名，确认契约严谨后再让 Agent 编写业务逻辑，并以 tsc --noEmit 严格校验零错误。",
      bad: "直接让 AI 边写业务逻辑边用 any 或松散 object 凑合，遇到类型报错顺手加上 as unknown as Foo 或 @ts-ignore 强行通过。",
      scenario:
        "多人与多个 Agent 并行编写 12 组领域数据和渲染组件前，团队先锁定共享类型契约文件，所有并行产出合入后由类型检查器一次扫清全部字段不匹配。"
    },
    pitfalls: [
      "默许 AI 使用 any、非空断言 ! 或 @ts-expect-error 绕开类型报错，让契约防线形同虚设。",
      "把本该用精确字面量联合类型（如 'blue' | 'violet'）或解析后领域对象表达的状态退化为宽泛 string，把错误留到运行期。"
    ],
    keywords: [
      "Type-First",
      "TypeScript",
      "类型驱动开发",
      "Parse don't validate",
      "编译期校验",
      "接口契约"
    ],
    researchRef: "docs/research/12-ai-coding.md#type-contract-first",
    references: [
      {
        title: "TypeScript: Documentation - Everyday Types",
        url: "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
        source: "typescriptlang.org",
        note: "TypeScript 官方手册，详解接口、类型别名与联合类型如何精准刻画数据结构契约。"
      },
      {
        title: "Parse, don’t validate",
        url: "https://lexi-lambda.github.io/blog/2019/11/05/parse-don-t-validate/",
        source: "lexi-lambda.github.io",
        note: "Alexis King 经典名篇，阐述如何在系统边界把非结构化输入解析为强类型不变量。"
      }
    ]
  },
  {
    id: "explicit-error-propagation",
    code: "12.06",
    categoryId: "ai-coding",
    name: "显式报错禁吞错",
    englishName: "Explicit Error Propagation (No Swallowing)",
    tagline: "禁止空 catch 悄悄吞异常，错误必须透传留痕",
    mechanism:
      "AI 为了让代码表面“不抛异常”或快速跑通快乐路径，常会生成空 catch {} 或在异常分支静默返回 null / []，把真实故障伪装成合法空数据。显式报错禁吞错要求底层模块在无法真正恢复故障时，保留原始异常原因与上下文（如 Error cause）向上透传或返回显式 Result 错误分支，在统一边界记录日志并明确暴露失败。",
    example: {
      good: "请求失败时包装业务上下文（new Error(`加载订单 ${id} 失败`, { cause: err })）向上透传，由顶层错误边界统一打点告警并向用户展示可重试的错误态。",
      bad: "在底层数据查询里写 try { return await fetchOrders(); } catch { return []; }，导致接口鉴权失效时页面安静显示“暂无订单”，事故潜伏数日才被客诉发现。",
      scenario:
        "定时同步任务因磁盘写满抛出 IO 异常，早期 AI 代码里的空 catch 让调度器连续两天收到退出码 0；改为显式透传异常后，首次失败立刻触发值班告警阻断数据静默丢失。"
    },
    pitfalls: [
      "吞掉错误并返回默认值（false / 0 / 空数组），导致上层无法区分“真的没有数据”还是“依赖服务已经挂了”。",
      "捕获异常时只打印一行泛泛的 console.error('failed') 却丢弃原始堆栈和关键实体 ID，令线上排障无从下手。"
    ],
    keywords: [
      "Error Propagation",
      "禁止吞错",
      "Error Hiding",
      "Fail Fast",
      "结构化报错",
      "异常处理"
    ],
    researchRef: "docs/research/12-ai-coding.md#explicit-error-propagation",
    references: [
      {
        title: "Error hiding",
        url: "https://en.wikipedia.org/wiki/Error_hiding",
        source: "en.wikipedia.org",
        note: "明确界定吞错（Error Swallowing）反模式及其引发静默数据损坏与排障困难的危害。"
      },
      {
        title: "Google TypeScript Style Guide: Exceptions",
        url: "https://google.github.io/styleguide/tsguide.html#exceptions",
        source: "google.github.io",
        note: "Google TypeScript 工程规范关于异常捕获、错误实例化与禁止静默吞错的具体准则。"
      }
    ]
  },
  {
    id: "pure-function-isolation",
    code: "12.07",
    categoryId: "ai-coding",
    name: "纯函数隔离副作用",
    englishName: "Functional Core, Imperative Shell",
    tagline: "复杂计算写纯函数、读写库单独抽离，极易排查",
    mechanism:
      "“函数式内核，命令式外壳”将复杂的条件判断、金额计算、筛选排序与状态推演抽离为无外部依赖、无副作用的纯函数核心；而数据库读写、网络请求、读取当前时间与文件 IO 统一收口在薄薄的外层壳中。对 AI 编程而言，纯函数意味着极小的上下文边界、零 Mock 瞬时单测与极高的一次生成准确率。",
    example: {
      good: "将筛选排序写为纯函数 filterPrinciples(items, state)，输入确定则输出恒定；把 URL 读写与 DOM 事件监听隔离在 App.tsx 与 urlSync 外壳层。",
      bad: "在一个 250 行的组件或接口处理函数里把查库、Date.now()、改全局缓存和复杂满减算法揉成一团，每次修改都得 Mock 六七个外部服务且频发隐蔽副作用。",
      scenario:
        "重构电商满减与优惠券叠加引擎时，团队把全部价格计算拆为纯函数核心，AI 在 10 秒内编写并跑通 30 个极端折扣组合单测，彻底告别脆弱的数据库集成测试。"
    },
    pitfalls: [
      "号称纯函数却在内部暗自调用 Date.now()、Math.random() 或原地修改入参数组（sort / push），导致结果不可复现。",
      "把外层 IO 外壳拆成过度繁琐的多层代理类，增加了不必要的跳转复杂度。"
    ],
    keywords: [
      "Pure Function",
      "Functional Core",
      "Imperative Shell",
      "副作用隔离",
      "可测试性",
      "确定性计算"
    ],
    researchRef: "docs/research/12-ai-coding.md#pure-function-isolation",
    references: [
      {
        title: "Functional Core, Imperative Shell",
        url: "https://www.destroyallsoftware.com/screencasts/catalog/functional-core-imperative-shell",
        source: "destroyallsoftware.com",
        note: "Gary Bernhardt 经典架构讲解，阐述如何以纯函数核心配合命令式外壳兼顾简洁与可测性。"
      },
      {
        title: "Pure function",
        url: "https://en.wikipedia.org/wiki/Pure_function",
        source: "en.wikipedia.org",
        note: "系统定义纯函数的确定性求值与无副作用特性及其在程序推理与测试中的价值。"
      }
    ]
  },
  {
    id: "small-incremental-steps",
    code: "12.08",
    categoryId: "ai-coding",
    name: "增量小步迭代",
    englishName: "Small Incremental Iteration",
    tagline: "大需求拆成几个可运行小步，每步验收再继续",
    mechanism:
      "让 AI 一次性端到端生成横跨数据库、后端、前端与测试的大型需求，错误会在长链路中逐级叠加放大直至失控。增量小步迭代把大目标拆解为若干垂直可运行的短步里程碑，每完成一小步立即运行编译、测试与构建验收并落盘检查点，绿灯后再推进下一步，大幅压缩排错半径与返工代价。",
    example: {
      good: "按步骤推进：第 1 步落类型契约并跑通 tsc；第 2 步实现纯筛选逻辑并跑通单测；第 3 步接入 UI 弹窗并验证构建；每步清晰可回退。",
      bad: "发一条千字超级提示词让 AI 连续修改 25 个文件后再首次运行构建，结果爆出 80 条串联错误，修复一处又带崩另外三处。",
      scenario:
        "从零搭建 120 项原则知识图谱时，先跑通框架与首批模块闭环验证，再按批次增量扩展词条与动效组件，每批即时校验，全程无“终局集成崩溃”。"
    },
    pitfalls: [
      "名义上拆分了步骤，但每步只写代码不跑真实校验命令，拖到最后才一起编译测试，丧失小步闭环意义。",
      "把步骤按水平切层（先写完 50 个空壳文件再填逻辑）而非垂直可验证切片，长时间无法获得真实运行反馈。"
    ],
    keywords: [
      "Incremental Iteration",
      "小步快跑",
      "检查点验证",
      "垂直切片",
      "风险收敛",
      "Agent 循环"
    ],
    researchRef: "docs/research/12-ai-coding.md#small-incremental-steps",
    references: [
      {
        title: "Frequency Reduces Difficulty",
        url: "https://martinfowler.com/bliki/FrequencyReducesDifficulty.html",
        source: "martinfowler.com",
        note: "Martin Fowler 阐述为何更高频、更小粒度的集成与验证能指数级降低变更风险。"
      },
      {
        title: "Building effective AI agents | Anthropic",
        url: "https://www.anthropic.com/engineering/building-effective-agents",
        source: "anthropic.com",
        note: "Anthropic 工程指南，强调在多步 Agent 任务中引入显式检查点与工具反馈闭环。"
      }
    ]
  },
  {
    id: "test-first-acceptance",
    code: "12.09",
    categoryId: "ai-coding",
    name: "测试先行验收",
    englishName: "Test-First AI Acceptance (TDD)",
    tagline: "先让 AI 写好边界测试用例，跑通才算真正交付",
    mechanism:
      "自然语言需求天然存在歧义，而自动化测试是无歧义的可执行验收标准。测试先行验收要求在实现业务代码前，先编写覆盖主流程、空值、极值与错误路径的测试用例并确认初始红灯（Red），随后让 AI 编写实现直到全部用例跑绿（Green）且不得篡改既有断言，赋予 AI 自我诊断与闭环纠错的硬标尺。",
    example: {
      good: "先为相邻切换与 URL hash 解析编写涵盖首尾回绕、非法 ID 与空结果的 Vitest 用例，确认红灯失败后实现逻辑并跑通全量测试才算完成。",
      bad: "先让 AI 写完代码并人工看两眼觉得没问题，事后让 AI 照着已有代码补测试，生成的测试只是复述错误实现，漏掉了全部真实边界条件。",
      scenario:
        "开发费率阶梯计费模块前，工程师与 AI 先落地 12 条精确金额边界用例（含 0 元、临界档位与舍入精度），AI 在自主运行测试循环中自动修复了 2 处浮点数精度 Bug。"
    },
    pitfalls: [
      "未确认新测试初始确实红灯失败，导致写出了永远通过的空壳测试或异步断言漏写 await。",
      "未人工核查测试代码，放任 AI 为凑绿灯把被测函数直接 Mock 掉或削弱断言条件。"
    ],
    keywords: [
      "TDD",
      "Test-First",
      "红绿重构",
      "验收门禁",
      "边界测试",
      "自动化闭环"
    ],
    researchRef: "docs/research/12-ai-coding.md#test-first-acceptance",
    references: [
      {
        title: "Test Driven Development",
        url: "https://martinfowler.com/bliki/TestDrivenDevelopment.html",
        source: "martinfowler.com",
        note: "Martin Fowler 综述测试驱动开发的 Red-Green-Refactor 循环与设计反馈价值。"
      },
      {
        title: "Best practices for Claude Code - Claude Code Docs",
        url: "https://www.anthropic.com/engineering/claude-code-best-practices",
        source: "anthropic.com",
        note: "Anthropic 将可执行测试验证闭环列为提升 Coding Agent 交付质量的核心杠杆。"
      }
    ]
  },
  {
    id: "codified-rules-file",
    code: "12.10",
    categoryId: "ai-coding",
    name: "规则文件固化",
    englishName: "Codified Repository Rules (AGENTS.md)",
    tagline: "把技术栈、命名和红线写进项目规范，省得次次重讲",
    mechanism:
      "反复在对话里口头叮嘱项目目录、构建校验命令与设计红线既低效又易在新会话中遗忘。规则文件固化将仓库架构、必跑校验命令、设计规范约束与历史踩坑经验版本化沉淀在根目录的 AGENTS.md 等约定文件中，使每一位工程师与每一次新启动的 Coding Agent 会话开箱即对齐统一工程标准。",
    example: {
      good: "在仓库根目录维护精炼的 AGENTS.md，写清目录职责、开发校验命令、12×10 数据同步约束与 $vint-draw 样式红线，并随团队每次踩坑增量更新。",
      bad: "重要约束全靠资深工程师每次开新对话手动复制一段长提示词，新人或并行子代理不知情导致提交代码频频违反路径基准与样式规范。",
      scenario:
        "DevAtlas 在 AGENTS.md 中固化了 base: '/dev-atlas/'、字重 400/500 限制与交付前必跑 check/test/build 等红线，多个独立子代理据此协同产出零偏差代码。"
    },
    pitfalls: [
      "把规则文件写成数千行面面俱到的流水账，或保留过时废弃命令，反而挤占上下文预算并误导 Agent。",
      "把本应由 ESLint、Prettier 或 TypeScript 强制执行的机械语法格式全堆在自然语言文档里，执行可靠性远不如静态检查器。"
    ],
    keywords: [
      "AGENTS.md",
      "项目规范",
      "规则固化",
      "工程红线",
      "团队对齐",
      "AI 协作标准"
    ],
    researchRef: "docs/research/12-ai-coding.md#codified-rules-file",
    references: [
      {
        title: "AGENTS.md",
        url: "https://agents.md/",
        source: "agents.md",
        note: "面向 Coding Agent 的开放仓库规范格式，为构建命令、目录结构与约束提供统一入口。"
      },
      {
        title: "Best practices for Claude Code - Claude Code Docs",
        url: "https://www.anthropic.com/engineering/claude-code-best-practices",
        source: "anthropic.com",
        note: "Anthropic 指南：如何编写精炼高信噪比的仓库级规则文件并持续迭代维护。"
      }
    ]
  }
];
