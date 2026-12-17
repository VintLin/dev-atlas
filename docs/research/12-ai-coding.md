# 12. AI 编程与上下文控制（AI Coding & Context）研究档案

> 本档案沉淀 DevAtlas 第 12 大类（`12.01` – `12.10`）的权威参考资料、核心机制提炼、工程实践案例与常见误区，对应数据文件 [`src/data/categories/cat12.ts`](../../src/data/categories/cat12.ts) 与动效插图 [`src/components/illustrations/cat12.tsx`](../../src/components/illustrations/cat12.tsx)。

---

## <a id="plan-before-coding"></a>12.01 先出方案再编码（Plan-First AI Workflow）

- **一句话核心**：让 AI 先列改动文件和逻辑，确认无误再动手。
- **权威参考资料**：
  - [Best practices for Claude Code - Claude Code Docs](https://www.anthropic.com/engineering/claude-code-best-practices)（`anthropic.com`）— Anthropic 官方工程实践，核心倡导“探索 → 制定计划 → 编码 → 验证”分阶段工作流，先对齐架构与改动清单再落盘修改。
  - [Prompt engineering | OpenAI API](https://platform.openai.com/docs/guides/prompt-engineering)（`platform.openai.com`）— OpenAI 官方指南，强调将复杂任务显式拆解为清晰的中间步骤与可校验输出结构，减少一步到位生成带来的推理漂移。
- **核心要点提炼**：
  1. 在写入任何代码前，先要求 Coding Agent 阅读相关源码并输出结构化方案：涉及文件清单、数据流/接口变更、边界条件与验证命令。
  2. 方案阶段的纠偏成本近乎为零；一旦允许 Agent 盲目直接编辑十几个文件，后续评审、回退与清理残余改动的成本会成倍放大。
  3. 确认计划后再进入执行阶段，使每一处代码变更都能追溯到已批准的设计决策。
- **工程落地案例**：在给导出服务新增断点续传能力时，工程师先让 Agent 以只读模式梳理现有任务表和队列消费者，输出包含 3 个待改文件与幂等键设计的实现计划；评审发现其漏掉了过期分片清理，修改两行方案文本后再放行编码，一次性通过所有集成测试。
- **常见误区**：
  - 丢给 Agent 一句模糊的“帮我加个权限系统”就直接放权自动改写全仓，结果生成大量不符合项目约定的冗余抽象。
  - 方案写得过于空泛（如“优化架构并完善细节”），没有列出具体文件路径、函数签名和验收方式，起不到前置把关作用。

---

## <a id="context-boundary-locking"></a>12.02 上下文边界锁定（Context Engineering & Scope Locking）

- **一句话核心**：明确喂给 AI 相关文件范围，防止它瞎猜乱改。
- **权威参考资料**：
  - [Effective context engineering for AI agents | Anthropic](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents)（`anthropic.com`）— Anthropic 深度文章，提出“上下文工程”核心原则：将上下文窗口视为稀缺且注意力会衰减的有限预算，以最小高信号 token 集合精准支撑推理。
  - [Exploring Generative AI](https://martinfowler.com/articles/exploring-gen-ai.html)（`martinfowler.com`）— Martin Fowler 与 Thoughtworks 团队关于生成式 AI 辅助软件交付的一线实践笔记，剖析上下文噪声对生成质量的影响。
- **核心要点提炼**：
  1. 大模型上下文存在“注意力稀释（Context Rot）”现象：塞入过多无关日志、历史对话和无关模块会显著拉低模型对关键约束的遵循度。
  2. 每次派发任务应显式锁定读取与修改边界（目标目录、相关类型定义、参考样例与禁止触碰的区域），并提供真实契约而非让模型凭猜测臆造 API。
  3. 当会话切换至不相关子任务或历史报错堆积过多时，应主动压缩摘要或开启干净新会话，避免旧噪声污染新推理。
- **工程落地案例**：排查筛选器状态不同步问题时，工程师明确只提供 `FilterBar.tsx`、`lib/filter.ts`、`types/atlas.ts` 与对应单测，并禁止修改 UI 样式文件；Agent 在极少上下文中迅速定位到 URL query 解码边界错误，未产生任何越界改动。
- **常见误区**：
  - 认为“窗口越大越好”，把整个仓库几十个无关模块或数千行未裁剪日志一股脑粘贴进提示词，导致模型遗漏真正关键的约束。
  - 不提供真实类型定义与后端接口文档，仅靠口头描述，诱使 Agent 编造不存在的字段名与第三方库方法。

---

## <a id="minimal-diff-principle"></a>12.03 最小改动原则（Minimal Diff / Surgical Edits）

- **一句话核心**：严禁顺手重构无关代码，只动本次需求的精准几行。
- **权威参考资料**：
  - [Small CLs | Google Engineering Practices](https://google.github.io/eng-practices/review/developer/small-cls.html)（`google.github.io`）— Google 工程评审准则，明确阐述小而专注的变更（Small CL）如何显著提升代码审查质量、降低回归与合并冲突风险。
  - [Best practices for Claude Code - Claude Code Docs](https://www.anthropic.com/engineering/claude-code-best-practices)（`anthropic.com`）— 强调约束 Agent 聚焦当前任务范围、检查 `git diff` 并回绝无关顺手修改。
- **核心要点提炼**：
  1. 一次编辑只服务于单一明确目标，不顺手重排未触及函数的顺序、不更改无关变量命名、不批量重写文件格式或删除与任务无关的注释。
  2. 手术刀式的最小 Diff 让人类 Review 可以一眼验证逻辑正确性，并在出现回归时把排查范围锁死在寥寥数行之内。
  3. 若在修复过程中确有结构重构需求，应作为独立的后续重构变更单提交，与业务修复彻底隔离。
- **工程落地案例**：修复表单日期解析时区偏移时，Agent 初版改动顺手把整个文件 200 行改写为箭头函数并重命名了 4 个辅助函数；工程师要求严格遵循最小 Diff，最终仅调整 3 行解析逻辑并补充 2 条单测，PR 2 分钟即获批准合入。
- **常见误区**：
  - 对 Agent 宽容其“顺便优化一下附近代码”，导致一个 5 行 Bug 修复夹带 300 行风格改动，掩盖了隐藏在其中的真实逻辑回归。
  - 让模型整文件重写输出而非精准局部替换，极易造成原文件末尾细节、注释或特殊边界处理被意外截断丢失。

---

## <a id="single-source-of-truth"></a>12.04 单一事实来源（Single Source of Truth (SSOT)）

- **一句话核心**：同一套常量配置只存一处，杜绝 AI 到处复制粘贴。
- **权威参考资料**：
  - [Single source of truth](https://en.wikipedia.org/wiki/Single_source_of_truth)（`en.wikipedia.org`）— 定义信息系统中每项核心数据与规则只在一处权威维护、其余节点通过引用或派生保持一致的架构原则。
  - [Don't repeat yourself](https://en.wikipedia.org/wiki/Don%27t_repeat_yourself)（`en.wikipedia.org`）— 强调系统中的每一份知识都必须拥有单一、明确、权威的表达，避免多副本演化产生静默漂移。
- **核心要点提炼**：
  1. Coding Agent 在缺少显式指引时倾向于在当前文件内直接内联一份枚举、正则、错误码或类型副本，导致同一业务规则散落四处。
  2. 应将状态枚举、路由路径、设计令牌、Schema 定义集中在唯一权威模块中导出，其他模块与测试一律导入或从中派生类型（如 `z.infer` / `keyof typeof`）。
  3. 一处修改即全局同步生效，既降低人工维护心智负担，也能在模型修改其中一个端点时通过类型系统自动暴露所有需要联动更新的消费方。
- **工程落地案例**：订单状态枚举原本被 AI 分别硬编码在前端徽章组件、接口校验函数和筛选器数组三处，新增 `REFUNDING` 状态时遗漏了前端筛选器导致线上漏单；收敛到 `domain/orderStatus.ts` 作为 SSOT 并用 `Record<OrderStatus, ...>` 约束映射后，编译期即可强制所有消费方同步完备。
- **常见误区**：
  - 为图快让 AI 在前端、后端、测试文件里各抄一份字段列表或校验正则，后续需求变更时只改了一处引发线上口径撕裂。
  - 把毫无业务关联、只是代码长相相似的两段逻辑强行合并成僵硬抽象（误用 DRY），反而制造不必要的模块耦合。

---

## <a id="type-contract-first"></a>12.05 类型契约先行（Type-First Development）

- **一句话核心**：先让 AI 写好数据结构与接口类型，再填业务实现。
- **权威参考资料**：
  - [TypeScript: Documentation - Everyday Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)（`typescriptlang.org`）— TypeScript 官方手册，阐述如何用精确类型、联合类型与接口刻画数据形状并在编译期捕获错误。
  - [Parse, don’t validate](https://lexi-lambda.github.io/blog/2019/11/05/parse-don-t-validate/)（`lexi-lambda.github.io`）— Alexis King 经典类型驱动设计名篇，主张在边界把非结构化输入解析为强类型数据结构，将不变量编码进类型系统。
- **核心要点提炼**：
  1. 类型签名是最紧凑、无歧义的机器可校验规格说明书：先定义输入输出类型、领域状态联合体与函数签名，再由 Agent 填充实现。
  2. 编译器充当零延迟的自动校验器，一旦 Agent 臆造字段、漏判 `null/undefined` 或忘记处理联合类型分支，类型检查立刻报错纠正。
  3. 配合“Parse, don't validate”在系统入口把原始 JSON 解析为受信领域类型，内部模块无需重复做防御性判空。
- **工程落地案例**：开发筛选与分享链接模块前，工程师先锁定 `src/types/atlas.ts` 中的 `CategoryId`、`PrincipleItem` 与 `FilterState` 契约，并开启严格模式；随后多名子代理并行编写 12 个分类数据与组件，所有字段拼写、必填项与枚举值全部由 `tsc --noEmit` 零遗漏把关。
- **常见误区**：
  - 允许 Agent 使用 `any`、`as unknown as T` 或 `@ts-ignore` 绕过报错，直接瓦解了类型契约的防线。
  - 只给字符串写宽泛的 `string` 而不用精确字面量联合类型，把本可在编译期拦住的拼写错误留到线上才爆发。

---

## <a id="explicit-error-propagation"></a>12.06 显式报错禁吞错（Explicit Error Propagation (No Swallowing)）

- **一句话核心**：禁止空 catch 悄悄吞异常，错误必须透传留痕。
- **权威参考资料**：
  - [Error hiding](https://en.wikipedia.org/wiki/Error_hiding)（`en.wikipedia.org`）— 系统定义“吞错/隐藏错误”反模式：捕获异常后既不记录、不恢复也不向上透传，导致系统带着损坏状态继续运行。
  - [Google TypeScript Style Guide: Exceptions](https://google.github.io/styleguide/tsguide.html#exceptions)（`google.github.io`）— Google TypeScript 规范中关于异常抛出、捕获与避免盲目吞掉错误的明确工程准则。
- **核心要点提炼**：
  1. AI 为了让代码“看起来不报错”或“先跑通当前用例”，经常自动补上 `try { ... } catch {}` 或在异常时默默返回 `null` / `[]`，把真正的故障伪装成合法空结果。
  2. 底层函数若无法真正恢复错误，应保留原始上下文与堆栈（如 `new Error("...", { cause: err })`）向上层边界显式透传，或使用显式 `Result<T, E>` 返回值表达失败分支。
  3. 仅在顶层边界（HTTP 中间件、任务调度器、UI ErrorBoundary）统一记录结构化日志、上报告警并返回明确的失败状态。
- **工程落地案例**：数据同步脚本中一段由 AI 生成的保存逻辑写了 `catch (e) { return true; }`，导致磁盘满后连续三天返回“同步成功”却丢失全部增量数据；引入禁空 `catch` 规范并改为显式透传错误与告警后，故障在首次失败即被秒级拦截。
- **常见误区**：
  - 用 `catch { return [] }` 掩盖网络超时或鉴权失效，前端页面显示“暂无数据”，让用户与排查人员误以为数据库被清空。
  - 只记录 `console.log(err.message)` 却丢弃堆栈和关键业务上下文（请求 ID、参数标识），或捕获后既打印日志又重复向上抛出导致同一错误刷屏多条告警。

---

## <a id="pure-function-isolation"></a>12.07 纯函数隔离副作用（Functional Core, Imperative Shell）

- **一句话核心**：复杂计算写纯函数、读写库单独抽离，极易排查。
- **权威参考资料**：
  - [Functional Core, Imperative Shell](https://www.destroyallsoftware.com/screencasts/catalog/functional-core-imperative-shell)（`destroyallsoftware.com`）— Gary Bernhardt 提出的经典架构模式：核心决策逻辑保持纯函数无副作用，外层薄壳统一负责数据库、网络与时钟等 I/O 编排。
  - [Pure function](https://en.wikipedia.org/wiki/Pure_function)（`en.wikipedia.org`）— 定义纯函数的两大核心属性：相同输入永远产生相同输出（确定性），且不产生任何外部可观测副作用。
- **核心要点提炼**：
  1. 当业务逻辑与数据库读写、HTTP 调用、当前时间及全局状态缠绕在一起时，AI 修改一处极易引发不可预知的隐蔽副作用，且必须编写脆弱的大量 Mock 才能测试。
  2. 将价格计算、权限判定、状态流转、筛选排序抽离为独立纯函数核心（Functional Core），外层命令式外壳（Imperative Shell）仅做“读取输入 → 调用纯核心 → 持久化输出”。
  3. 纯函数天然具备极小上下文依赖与毫秒级单测速度，极大提高 Coding Agent 一次写对与自我验证的成功率。
- **工程落地案例**：促销结算原本在一个 280 行的路由处理函数里混杂着查库、读当前时间、算满减和发券写库，AI 每次改满减规则都要 Mock 6 个外部服务；拆分为 `calculateOrderPricing(cart, coupons, now)` 纯函数后，15 个边界用例在 8ms 内跑完且零 Mock。
- **常见误区**：
  - 在标榜纯函数的计算逻辑内部悄悄调用 `Date.now()`、`Math.random()` 或原地 mutate 入参数组/对象，导致测试结果随运行时间偶发波动。
  - 把外壳薄层写得过度抽象、层层透传无意义包装器，反而增加调用追踪难度。

---

## <a id="small-incremental-steps"></a>12.08 增量小步迭代（Small Incremental Iteration）

- **一句话核心**：大需求拆成几个可运行小步，每步验收再继续。
- **权威参考资料**：
  - [Frequency Reduces Difficulty](https://martinfowler.com/bliki/FrequencyReducesDifficulty.html)（`martinfowler.com`）— Martin Fowler 总结“痛点越痛就越要高频小步做”，指出集成与验证间隔越长，错误叠加复杂度呈指数级上升。
  - [Building effective AI agents | Anthropic](https://www.anthropic.com/engineering/building-effective-agents)（`anthropic.com`）— Anthropic 官方指南，强调把复杂任务拆解为带检查点（Checkpoint）和真实工具反馈的短步链条，避免长链路失控漂移。
- **核心要点提炼**：
  1. 端到端一步生成跨越十余个文件的大型功能极易在中间某一步产生假设偏差，且后续代码全建立在错误假设之上，最终陷入反复打补丁的死循环。
  2. 将大需求切成若干垂直可运行里程碑（例如：步骤 1 类型与数据契约 → 步骤 2 核心纯逻辑与单测 → 步骤 3 UI 接入 → 步骤 4 端到端验收），每步必须经过真实命令验证（编译、测试、构建）绿灯后才迈向下一步。
  3. 每一小步都对应一个干净的 Git 检查点，一旦某步方向跑偏可无成本回退重来。
- **工程落地案例**：构建 120 词条图谱应用时，团队先完成类型契约、基础框架与首个分类闭环并跑通 `check + test + build`，再按分类批次并行增量填充与逐批校验；任何拼写或布局问题都在当下小步暴露，全程零“最后一天大爆炸集成”。
- **常见误区**：
  - 试图用一条超级 Prompt 让 AI 一口气完成后端接口、数据库迁移、前端页面和部署脚本，结果报错百余条无从下手。
  - 拆分步骤却只按“写代码不验证”推进，直到所有步骤全部堆完才首次运行测试，失去了小步闭环的价值。

---

## <a id="test-first-acceptance"></a>12.09 测试先行验收（Test-First AI Acceptance (TDD)）

- **一句话核心**：先让 AI 写好边界测试用例，跑通才算真正交付。
- **权威参考资料**：
  - [Test Driven Development](https://martinfowler.com/bliki/TestDrivenDevelopment.html)（`martinfowler.com`）— Martin Fowler 详解 Kent Beck 提出的红—绿—重构（Red-Green-Refactor）循环，以可执行测试精准定义软件行为。
  - [Best practices for Claude Code - Claude Code Docs](https://www.anthropic.com/engineering/claude-code-best-practices)（`anthropic.com`）— Anthropic 将“为 Agent 提供可执行的自动化验证闭环（测试/类型/构建）”列为提升代码交付可靠性的首要杠杆。
- **核心要点提炼**：
  1. 在让 AI 编写业务实现前，先共同确立覆盖正常路径、空输入、极值边界与异常分支的测试用例，并亲眼确认新测试在未实现前确实失败（Red），排除“永远通过的空壳测试”。
  2. 实现阶段禁止 Agent 为迎合错误代码而篡改既定测试断言；只有让真实实现跑绿全部测试且不破坏历史回归测试（Green），才算通过验收。
  3. 测试把模糊的自然语言需求转化为确定性的机器判定标准，让 Agent 能够自我诊断、自我修正，大幅减少人工肉眼盯错。
- **工程落地案例**：在实现 URL 分享参数同步与相邻原则切换功能前，先编写涵盖空列表、首尾循环越界、非法 `principle` ID 及大小写空格检索的 Vitest 用例并确认红灯；随后让 Agent 编写实现直到全量绿灯，交付后线上零边界崩溃。
- **常见误区**：
  - 事后才让 AI 照着刚写完的实现补测试，生成的测试只会“复读已有 Bug”，无法检验真实业务需求。
  - 未审查测试代码导致 Agent 悄悄把断言改成 `expect(true).toBe(true)` 或在测试里把被测函数直接 Mock 掉，制造虚假绿灯。

---

## <a id="codified-rules-file"></a>12.10 规则文件固化（Codified Repository Rules (AGENTS.md)）

- **一句话核心**：把技术栈、命名和红线写进项目规范，省得次次重讲。
- **权威参考资料**：
  - [AGENTS.md](https://agents.md/)（`agents.md`）— 超过 6 万个开源仓库采用的开放规范，将 `AGENTS.md` 定位为“面向 Coding Agent 的 README”，在固定位置沉淀构建命令、目录约定与工程红线。
  - [Best practices for Claude Code - Claude Code Docs](https://www.anthropic.com/engineering/claude-code-best-practices)（`anthropic.com`）— 强调将反复提醒的项目规则、校验命令和例外零容忍约束固化进仓库级指导文件，并保持精炼高信噪比。
- **核心要点提炼**：
  1. 每次开启新会话都靠人工口头重复“不要用 any、构建前跑某命令、遵循某设计令牌”既低效又极易遗漏；将其版本化沉淀在仓库根目录的 `AGENTS.md` 中，即可让每个新会话与每位协作者默认共享同一套工程标准。
  2. 规则文件应聚焦机器可执行的硬信息：目录结构、开发/测试/构建命令、架构约束、设计规范红线与常见踩坑清单，并随团队踩坑持续迭代（每次纠偏沉淀一条规则）。
  3. 保持精炼克制、避免堆砌冗长套话，否则过长的规则文件反而会占用宝贵上下文预算并稀释关键红线的权重。
- **工程落地案例**：DevAtlas 在仓库根目录维护 `AGENTS.md`，明确记录 12×10 词条同步约束、`$vint-draw` 填充描边互斥原则、`base: "/dev-atlas/"` 路径约束与 `npm run check && npm test && npm run build` 交付门禁；此后每个并行子代理与新会话都能开箱即用，无需重复口述背景。
- **常见误区**：
  - 把 `AGENTS.md` 写成几千行面面俱到的百科全书，或塞满早已过时的旧命令，导致 Agent 照旧踩坑甚至执行错误脚本。
  - 把本该由 Linter / TypeScript / Pre-commit 强行校验的格式细节全靠自然语言写在规则文件里，既浪费上下文又不如静态工具可靠。
