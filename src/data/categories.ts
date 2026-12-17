import type { CategoryId, CategoryMeta } from "../types/atlas";

export const CATEGORIES: readonly CategoryMeta[] = [
  {
    id: "architecture",
    number: 1,
    index: "01",
    name: "软件架构与代码解耦",
    shortName: "架构解耦",
    englishName: "Architecture & Decoupling",
    description: "控制模块边界、依赖方向与变更半径，让复杂系统长期保持可读与可演进。",
    accent: "blue",
    researchFile: "docs/research/01-architecture.md"
  },
  {
    id: "design-patterns",
    number: 2,
    index: "02",
    name: "高频经典设计模式",
    shortName: "设计模式",
    englishName: "Design Patterns",
    description: "用经过验证的对象协作结构化解条件分支膨胀、接口异构与状态失控。",
    accent: "violet",
    researchFile: "docs/research/02-design-patterns.md"
  },
  {
    id: "api-contracts",
    number: 3,
    index: "03",
    name: "接口设计与前后端契约",
    shortName: "接口契约",
    englishName: "API & Contracts",
    description: "建立清晰、幂等、向后兼容的通信协议，降低跨端协作与演进摩擦。",
    accent: "blue",
    researchFile: "docs/research/03-api-contracts.md"
  },
  {
    id: "database",
    number: 4,
    index: "04",
    name: "数据库设计与查询优化",
    shortName: "数据库优化",
    englishName: "Database & Querying",
    description: "围绕索引结构、并发锁机制与事务语义设计高吞吐、零脏数据的持久层。",
    accent: "emerald",
    researchFile: "docs/research/04-database.md"
  },
  {
    id: "concurrency-cache",
    number: 5,
    index: "05",
    name: "高并发与缓存策略",
    shortName: "高并发缓存",
    englishName: "Concurrency & Caching",
    description: "在峰值流量下利用多层缓存、限流与异步削峰守住后端存储与延迟底线。",
    accent: "amber",
    researchFile: "docs/research/05-concurrency-cache.md"
  },
  {
    id: "frontend",
    number: 6,
    index: "06",
    name: "前端工程与交互体验",
    shortName: "前端工程",
    englishName: "Frontend Engineering",
    description: "平衡首屏速度、渲染帧率、状态可预测性与无障碍体验的界面工程实践。",
    accent: "violet",
    researchFile: "docs/research/06-frontend.md"
  },
  {
    id: "reliability",
    number: 7,
    index: "07",
    name: "系统可靠性与容错设计",
    shortName: "可靠性容错",
    englishName: "Reliability & Resilience",
    description: "假定任何依赖都会失败，通过隔离、熔断、降级与自愈避免单点演变为雪崩。",
    accent: "rose",
    researchFile: "docs/research/07-reliability.md"
  },
  {
    id: "security",
    number: 8,
    index: "08",
    name: "安全合规与攻防底线",
    shortName: "安全底线",
    englishName: "Security & Defense",
    description: "从输入净化、鉴权授权到密钥与敏感数据保护，构筑纵深安全防线。",
    accent: "rose",
    researchFile: "docs/research/08-security.md"
  },
  {
    id: "testing",
    number: 9,
    index: "09",
    name: "测试体系与质量保障",
    shortName: "测试体系",
    englishName: "Testing & Quality",
    description: "建立分层自动化验证网，把缺陷拦截在合并与发布之前，赋予持续重构底气。",
    accent: "emerald",
    researchFile: "docs/research/09-testing.md"
  },
  {
    id: "observability",
    number: 10,
    index: "10",
    name: "可观测性与排障体系",
    shortName: "可观测性",
    englishName: "Observability & Profiling",
    description: "借助日志、指标、链路追踪与剖析工具，让线上系统的真实状态随时透明可问。",
    accent: "amber",
    researchFile: "docs/research/10-observability.md"
  },
  {
    id: "git-delivery",
    number: 11,
    index: "11",
    name: "Git 协作与交付运维",
    shortName: "协作交付",
    englishName: "Git & Delivery Ops",
    description: "通过可复现构建、渐进发布与声明式环境，让每次代码交付低风险且可回滚。",
    accent: "blue",
    researchFile: "docs/research/11-git-delivery.md"
  },
  {
    id: "ai-coding",
    number: 12,
    index: "12",
    name: "AI 编程与上下文控制",
    shortName: "AI 编程",
    englishName: "AI Coding & Context",
    description: "约束上下文边界、类型契约与小步验收，让 Coding Agent 输出稳定可靠的工程代码。",
    accent: "violet",
    researchFile: "docs/research/12-ai-coding.md"
  }
] as const;

export const CATEGORY_MAP: Record<CategoryId, CategoryMeta> = Object.fromEntries(
  CATEGORIES.map((category) => [category.id, category])
) as Record<CategoryId, CategoryMeta>;
