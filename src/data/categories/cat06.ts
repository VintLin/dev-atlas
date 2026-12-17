import type { PrincipleItem } from "../../types/atlas";

export const CAT06_PRINCIPLES: readonly PrincipleItem[] = [
  {
    id: "optimistic-ui",
    code: "06.01",
    categoryId: "frontend",
    name: "乐观更新",
    englishName: "Optimistic UI Updates",
    tagline: "点赞先立刻亮红心，后台失败再悄悄回滚",
    mechanism:
      "针对高成功率、低风险的轻量交互，在发出异步请求的同时假设其必然成功，立刻更新本地状态与界面反馈，彻底消除网络往返造成的延迟顿挫感。关键闭环在于更新前先保留旧状态快照并取消同键在途查询，一旦服务端返回失败或超时即刻精准回滚并轻提示，最终与服务端状态对齐。",
    example: {
      good: "使用 React `useOptimistic` 或 TanStack Query `onMutate` 点赞瞬间亮起红心并加一，保存旧快照，请求失败时在 `onError` 中无缝回滚并提示重试。",
      bad: "点击点赞或勾选待办事项后弹出全屏 Loading 遮罩，干等 350ms 服务端返回 200 才点亮图标，让高频轻交互显得沉重迟钝。",
      scenario: "社媒点赞收藏、待办事项勾选、即时聊天发送消息与看板卡片拖拽排序。"
    },
    pitfalls: [
      "严禁用于资金扣款、库存锁定、删除账号等高风险不可逆操作，避免虚假成功反馈引发严重信任与账务问题。",
      "用户快速连续点击触发多笔并发请求时，若未处理乱序返回或取消旧查询，界面会出现状态反复闪烁覆盖。"
    ],
    keywords: ["乐观更新", "Optimistic UI", "useOptimistic", "回滚", "即时反馈", "TanStack Query"],
    researchRef: "docs/research/06-frontend.md#optimistic-ui",
    references: [
      {
        title: "useOptimistic",
        url: "https://react.dev/reference/react/useOptimistic",
        source: "react.dev",
        note: "React 官方 useOptimistic Hook 参考，说明异步过渡期即时渲染预期状态的范式。"
      },
      {
        title: "Optimistic Updates | TanStack Query React Docs",
        url: "https://tanstack.com/query/latest/docs/framework/react/guides/optimistic-updates",
        source: "tanstack.com",
        note: "TanStack Query 官方乐观更新模式，详述快照保存、失败回滚与最终校准闭环。"
      }
    ]
  },
  {
    id: "skeleton-screen",
    code: "06.02",
    categoryId: "frontend",
    name: "骨架屏占位",
    englishName: "Skeleton Screen",
    tagline: "加载时先出灰块轮廓，告别白屏和转圈焦躁",
    mechanism:
      "在页面或模块异步拉取数据期间，先渲染与最终内容高度吻合的低对比度灰块线框轮廓并辅以克制的微光扫过（Shimmer），让用户在潜意识中提前建立版式预期，显著降低主观等待焦虑。同时通过严格预留真实区块尺寸，把数据加载完成时的累积布局偏移（CLS）压低至近乎为零。",
    example: {
      good: "卡片骨架的封面纵横比、标题行高与元信息占位与真实卡片严格 1:1 对齐，数据到位时原地平滑替换，CLS 指标稳定在 0.01 以内。",
      bad: "加载阶段整页空白只放一个居中转圈 Spinner，数据返回瞬间页面从上到下剧烈跳动，导致用户刚伸手点击就误触错位按钮。",
      scenario: "信息流列表、商品详情首屏、数据仪表盘卡片与异步内容模块加载。"
    },
    pitfalls: [
      "接口响应极快（< 150ms）时强行先闪一帧骨架屏反而显得画面闪动，可结合短暂延迟阈值或缓存直出避免闪烁。",
      "超过 10 秒的长耗时任务只挂着骨架屏会让用户以为死机，应切换为明确进度条或阶段文案。"
    ],
    keywords: ["骨架屏", "Skeleton Screen", "CLS", "布局偏移", "感知性能", "Shimmer"],
    researchRef: "docs/research/06-frontend.md#skeleton-screen",
    references: [
      {
        title: "Skeleton Screens 101 - NN/G",
        url: "https://www.nngroup.com/articles/skeleton-screens/",
        source: "nngroup.com",
        note: "Nielsen Norman Group 可用性指南，解析骨架屏的感知提速机理与适用时长区间。"
      },
      {
        title: "Cumulative Layout Shift (CLS) | web.dev",
        url: "https://web.dev/articles/cls",
        source: "web.dev",
        note: "Google Core Web Vitals 官方文档，详解预留占位尺寸消除布局抖动的重要性。"
      }
    ]
  },
  {
    id: "virtual-scrolling",
    code: "06.03",
    categoryId: "frontend",
    name: "虚拟滚动列表",
    englishName: "Virtual Scrolling / Windowing",
    tagline: "一万条数据只渲染屏幕可见的二十条，绝不卡顿",
    mechanism:
      "虚拟滚动（窗口化渲染）在内存中持有完整大数据集，用外层占位容器撑出真实滚动总高度，但仅根据当前滚动偏移 `scrollTop` 计算视口内可见的起止索引（叠加少量上下缓冲 overscan），只向浏览器 DOM 挂载这十几至二十余个节点并用 `transform` 定位，使 DOM 数量与内存占用恒定为 O(1)，稳定维持 60FPS 流畅度。",
    example: {
      good: "日志控制台展示 50,000 条记录时接入 TanStack Virtual，页面仅维持约 25 个真实 DOM 行节点，首屏 40ms 呈现且急速拖拽滚动条零掉帧。",
      bad: "直接把 10,000 条表格数据用 `.map()` 一次性渲染进 DOM，生成数十万节点，导致浏览器主线程卡死数秒、内存飙升甚至标签页崩溃。",
      scenario: "日志检索流、超大明细数据表、万级联系人选择器与无限加载消息记录。"
    },
    pitfalls: [
      "未挂载的离屏节点无法被浏览器原生 `Ctrl+F` 搜索到，大列表需配套提供内置搜索与跳转定位入口。",
      "若条目内部维护了未受控的临时状态（如展开面板、输入草稿），滚出视口被卸载后会丢失，须将状态提升到外层数据层。"
    ],
    keywords: ["虚拟滚动", "Virtual Scrolling", "Windowing", "长列表优化", "60FPS", "TanStack Virtual"],
    researchRef: "docs/research/06-frontend.md#virtual-scrolling",
    references: [
      {
        title: "Virtualize large lists with react-window | web.dev",
        url: "https://web.dev/articles/virtualize-long-lists-react-window",
        source: "web.dev",
        note: "Google web.dev 长列表窗口化原理教程，对比全量渲染与虚拟化的性能差异。"
      },
      {
        title: "TanStack Virtual",
        url: "https://tanstack.com/virtual/latest",
        source: "tanstack.com",
        note: "无头虚拟化引擎文档，涵盖定高/不定高动态测量、网格与 60FPS 滚动实践。"
      }
    ]
  },
  {
    id: "debounce-throttle",
    code: "06.04",
    categoryId: "frontend",
    name: "防抖与节流",
    englishName: "Debounce & Throttle",
    tagline: "搜索停顿再发请求，滚动事件按固定频率采样",
    mechanism:
      "两者均用于驯服高频事件流但策略截然不同：防抖（Debounce）在连续触发期间不断重置倒计时，仅当静默超过设定延迟后触发一次，适合只关心最终结果的输入联想或窗口缩放；节流（Throttle）在持续高频触发中按固定时间片匀速采样放行，适合滚动位置计算、拖拽追踪等需要持续平滑反馈的场景。",
    example: {
      good: "搜索输入框加 250ms 防抖并搭配 `AbortController` 取消过期请求；滚动吸顶与进度计算采用 100ms 节流或 `requestAnimationFrame` 驱动。",
      bad: "输入框每敲一个按键就发一次远端检索压垮接口；或者对页面滚动事件误用防抖，导致用户持续滚动时吸顶栏僵住、松手才突兀闪现。",
      scenario: "搜索框实时联想、窗口 resize 重排、滚动触底加载、拖拽画布与自动保存草稿。"
    },
    pitfalls: [
      "在函数组件每次渲染时重新生成 `debounce(fn)` 而未持久化引用，会导致定时器不断丢失、防抖完全失效。",
      "组件卸载时忘记取消尚未触发的延迟定时器，容易在已销毁组件上发起多余网络请求或引发状态警告。"
    ],
    keywords: ["防抖", "节流", "Debounce", "Throttle", "高频事件", "性能优化"],
    researchRef: "docs/research/06-frontend.md#debounce-throttle",
    references: [
      {
        title: "Debouncing and Throttling Explained Through Examples | CSS-Tricks",
        url: "https://css-tricks.com/debouncing-throttling-explained-examples/",
        source: "css-tricks.com",
        note: "经典图解文章，通过可视化时间轴直白区分防抖与节流的行为及典型用例。"
      },
      {
        title: "Throttle - Glossary",
        url: "https://developer.mozilla.org/en-US/docs/Glossary/Throttle",
        source: "developer.mozilla.org",
        note: "MDN 官方术语定义，明确节流与防抖在持续触发条件下的核心差别。"
      }
    ]
  },
  {
    id: "unidirectional-data-flow",
    code: "06.05",
    categoryId: "frontend",
    name: "单向数据流",
    englishName: "Unidirectional Data Flow",
    tagline: "数据只从上往下传，彻底消灭状态改乱查无源头",
    mechanism:
      "单向数据流规定应用状态由单一真相源（父组件或中心 Store）集中持有，沿组件树自顶向下只读传递渲染视图（`State → View`）；子组件绝不直接修改传入数据，只能通过回调或派发 `Action` 向上表达变更意图，由唯一状态更新入口生成新状态再驱动重渲染，使复杂界面的状态演进完全可预测、可追踪。",
    example: {
      good: "筛选条、搜索框与结果网格共享顶层不可变 `FilterState`，状态由上而下分发，任何控件交互仅派发明确回调，派生列表在渲染期纯函数计算。",
      bad: "多个兄弟组件各存一份筛选条件副本并借全局事件总线双向互改，一次筛选触发级联循环更新，界面数据经常对不上账。",
      scenario: "复杂多条件筛选控制台、富表单联动、多视图同步工作台与前端全局状态架构。"
    },
    pitfalls: [
      "把仅属于单个按钮的临时 UI 状态（如悬浮提示开关）也强行塞进全局 Store，会增加样板代码并放大重渲染范围。",
      "盲目逐层透传十层 Props（Prop Drilling）会降低可维护性，可通过组件组合（Children）或局部 Context 优雅收口。"
    ],
    keywords: ["单向数据流", "Unidirectional Data Flow", "单一数据源", "State", "React", "Redux"],
    researchRef: "docs/research/06-frontend.md#unidirectional-data-flow",
    references: [
      {
        title: "Thinking in React",
        url: "https://react.dev/learn/thinking-in-react",
        source: "react.dev",
        note: "React 核心设计哲学，系统讲解单一真相源、最小状态集与自顶向下数据流。"
      },
      {
        title: "Redux Fundamentals, Part 2: Concepts and Data Flow | Redux",
        url: "https://redux.js.org/tutorials/fundamentals/part-2-concepts-data-flow",
        source: "redux.js.org",
        note: "Redux 官方数据流闭环图解，阐述 State → View → Action → State 的可预测演进。"
      }
    ]
  },
  {
    id: "server-side-rendering",
    code: "06.06",
    categoryId: "frontend",
    name: "服务端渲染 SSR",
    englishName: "Server-Side Rendering (SSR)",
    tagline: "页面先在服务器拼好 HTML，首屏秒开利 SEO",
    mechanism:
      "服务端渲染在收到浏览器页面请求时，先在服务器侧拉取首屏数据并将组件树直出为完整语义化 HTML；浏览器接收即可立刻完成首屏绘制（显著优化 FCP 与 LCP）并让搜索引擎完整抓取内容，随后异步下载前端脚本执行水合（Hydration）接管交互事件。配合流式渲染与边缘缓存，可兼顾动态实时性与极速首屏。",
    example: {
      good: "内容社区文章页与电商商品落地页采用流式 SSR + CDN 缓存直出完整 HTML，弱网首屏可见时间（LCP）压至 1 秒内且自然搜索收录率大幅提升。",
      bad: "面向公开检索的官网与内容页采用纯客户端 SPA 渲染，首屏只返回空 `<div id=\"root\"></div>`，用户长时间白屏且社交卡片与搜索引擎抓不到正文。",
      scenario: "电商落地页、内容社区与博客、文档站点及强依赖 SEO 与首屏转化率的公开站点。"
    },
    pitfalls: [
      "服务端与客户端首帧渲染结果不一致（如直接使用 `window` 或非确定随机数）会触发 Hydration Mismatch 报错与页面闪动。",
      "未配合缓存与流式分块的高并发全量 SSR 会把算力压力集中到 Node 服务器，反而拉高 TTFB；纯内部登录后台通常无需强上 SSR。"
    ],
    keywords: ["服务端渲染", "SSR", "Hydration", "水合", "SEO", "FCP", "LCP"],
    researchRef: "docs/research/06-frontend.md#server-side-rendering",
    references: [
      {
        title: "Rendering on the web | web.dev",
        url: "https://web.dev/articles/rendering-on-the-web",
        source: "web.dev",
        note: "Google web.dev 渲染模式全景对比，权衡 CSR、SSR、SSG 对核心性能指标的影响。"
      },
      {
        title: "Server React DOM APIs",
        url: "https://react.dev/reference/react-dom/server",
        source: "react.dev",
        note: "React 官方服务端渲染 API 文档，详解流式 HTML 输出与客户端水合协同。"
      }
    ]
  },
  {
    id: "route-lazy-loading",
    code: "06.07",
    categoryId: "frontend",
    name: "路由懒加载",
    englishName: "Route-Based Code Splitting",
    tagline: "点到哪个页面再加载哪块代码，压低首包体积",
    mechanism:
      "路由懒加载依托 ES 动态 `import()` 与构建工具代码分割能力，将庞大的单页应用按路由及重型功能边界切分为精简的核心首包与多个独立异步 Chunk。用户首访时仅加载当前页必需脚本，大幅削减下载体积与主线程解析编译耗时；切换路由或悬停导航时再按需拉取对应模块，辅以 `<Suspense>` 提供平滑过渡。",
    example: {
      good: "控制台核心壳包仅保留 145KB（gzip），把 ECharts 图表页、富文本编辑器与 PDF 导出拆分为 `React.lazy` 异步 Chunk，并在导航 hover 时静默预取。",
      bad: "将 30 个后台页面、重型可视化库与编辑器全部静态 `import` 打进单个 2.5MB `main.js`，用户打开登录页也要先下载解析全站代码。",
      scenario: "中后台多页面 SaaS 系统、集成重型图表/编辑器/地图组件的 Web 应用与移动端 H5。"
    },
    pitfalls: [
      "过度细碎地按微小按钮拆分会产生几十个零散网络请求，形成请求瀑布流反而拖慢页面。",
      "发版覆盖旧产物后，停留在老页面的用户点击懒加载路由可能触发 `ChunkLoadError`，需保留旧构建静态资源或捕获后引导刷新。"
    ],
    keywords: ["路由懒加载", "Code Splitting", "代码分割", "React.lazy", "首包体积", "Prefetch"],
    researchRef: "docs/research/06-frontend.md#route-lazy-loading",
    references: [
      {
        title: "Reduce JavaScript payloads with code splitting | web.dev",
        url: "https://web.dev/articles/reduce-javascript-payloads-with-code-splitting",
        source: "web.dev",
        note: "Google web.dev 详解如何借代码分割压低首包体积并减轻浏览器主线程解析开销。"
      },
      {
        title: "lazy",
        url: "https://react.dev/reference/react/lazy",
        source: "react.dev",
        note: "React 官方延迟加载 API 文档与 Suspense 回退边界最佳实践。"
      }
    ]
  },
  {
    id: "duplicate-submit-lock",
    code: "06.08",
    categoryId: "frontend",
    name: "防重复提交锁",
    englishName: "Double-Submit Prevention",
    tagline: "支付按钮点完立刻禁用，杜绝连点扣双倍钱",
    mechanism:
      "弱网或响应稍慢时，用户极易在 1 秒内连点多次提交按钮或刷新结果页，引发重复建单与双倍扣款。前端在点击瞬间同时施加同步互斥锁（如 `ref` 门控）与按钮 `disabled` / `pending` 态拦截连击，提交成功后采用 PRG（Post/Redirect/Get）跳转防刷新重放，并随请求携带唯一幂等键与后端共同构成端到端防重防线。",
    example: {
      good: "点击“立即支付”瞬间用同步 `submittingRef` 门控并切换按钮为禁用处理中，请求头携带前端生成的 `Idempotency-Key`，最终在 `finally` 中安全释放锁。",
      bad: "提交按钮点击后既不禁用也不展示处理状态，用户以为没点中连续猛击三次，前端一口气发出三条独立扣款 POST 请求。",
      scenario: "在线收银台支付、电商创建订单、优惠券领取、表单审批提交与资金转账按钮。"
    },
    pitfalls: [
      "仅依赖异步 `useState(true)` 控制 `disabled` 而在两次快速双击间存在渲染空窗，仍可能穿透发出两条请求，需辅以同步引用锁。",
      "请求报错或超时后忘记在 `finally` 中重置锁定态，会导致按钮永久置灰无法重试；且前端锁不能替代后端接口幂等校验。"
    ],
    keywords: ["防重复提交", "Double-Submit", "提交锁", "useFormStatus", "PRG", "支付防连点"],
    researchRef: "docs/research/06-frontend.md#duplicate-submit-lock",
    references: [
      {
        title: "Post/Redirect/Get",
        url: "https://en.wikipedia.org/wiki/Post/Redirect/Get",
        source: "en.wikipedia.org",
        note: "经典 Web 表单 PRG 模式，防止提交后刷新浏览器触发二次重复 POST。"
      },
      {
        title: "useFormStatus",
        url: "https://react.dev/reference/react-dom/hooks/useFormStatus",
        source: "react.dev",
        note: "React DOM 官方表单状态 Hook，用于声明式读取 pending 状态并锁定提交按钮。"
      }
    ]
  },
  {
    id: "error-boundary",
    code: "06.09",
    categoryId: "frontend",
    name: "错误边界兜底",
    englishName: "Error Boundaries",
    tagline: "局部组件崩了只显重试卡片，绝不拖垮整页白屏",
    mechanism:
      "在组件树架构中，单个子组件渲染期抛出的未捕获异常默认会向上冒泡并卸载整棵页面树造成全站白屏。错误边界（Error Boundary）如同前端断路器，按路由与独立业务面板粒度包裹子树：异常发生时原地切换为带重试按钮的友好降级卡片并上报组件堆栈，确保同页其他核心模块继续正常交互。",
    example: {
      good: "工作台将行情图、新闻流与 AI 摘要分别包裹在独立 `ErrorBoundary` 中，某个卡片因脏数据崩溃时仅局部展示“渲染异常 · 点击重试”并自动上报监控。",
      bad: "整站没有任何错误边界保护，侧边栏一个非核心广告推荐组件访问 `undefined.title` 抛错，直接令整个结账主页面瞬间白屏。",
      scenario: "多模块仪表盘、插件化工作台、第三方嵌入组件、异步懒加载路由与核心交易页面。"
    },
    pitfalls: [
      "只在应用最根部套一层错误边界粒度过粗，次要小组件崩坏仍会吞掉整个页面体验，必须按功能区合理分层隔离。",
      "错误边界仅捕获渲染与生命周期中的同步异常，点击事件处理器或 `async/await` 异步报错仍需在局部 `try/catch` 中妥善处理。"
    ],
    keywords: ["错误边界", "Error Boundary", "防白屏", "局部降级", "故障隔离", "React"],
    researchRef: "docs/research/06-frontend.md#error-boundary",
    references: [
      {
        title: "Component – Catching rendering errors with an error boundary",
        url: "https://react.dev/reference/react/Component#catching-rendering-errors-with-an-error-boundary",
        source: "react.dev",
        note: "React 官方错误边界机制说明，涵盖捕获范围、降级展示与监控上报钩子。"
      },
      {
        title: "bvaughn/react-error-boundary: Simple reusable React error boundary component",
        url: "https://github.com/bvaughn/react-error-boundary",
        source: "github.com",
        note: "React 生态标准声明式错误边界组件库，支持 FallbackUI 与 resetKeys 自动恢复。"
      }
    ]
  },
  {
    id: "web-accessibility",
    code: "06.10",
    categoryId: "frontend",
    name: "无障碍访问 A11y",
    englishName: "Web Accessibility (A11y / WCAG)",
    tagline: "语义化标签配键盘焦点，机器和人都能顺畅用",
    mechanism:
      "无障碍访问要求前端优先使用原生语义化 HTML（`<nav>`、`<main>`、`<button>`、`<label>`）构建清晰文档地标，保证所有交互完整支持 `Tab`、方向键与 `Esc` 键盘导航及清晰可见的 `:focus-visible` 焦点环，辅以规范的 ARIA 状态语义与 WCAG 对比度标准。这不仅保障残障人士平等使用，也让效率键盘党、读屏软件、自动化测试与 AI 代理更稳定地理解界面。",
    example: {
      good: "弹窗采用 Base UI 无障碍原语，自动管理焦点循环（Focus Trap）、`Esc` 关闭与焦点归还，图标按钮附带 `aria-label` 且严格保留 `:focus-visible` 轮廓。",
      bad: "通篇用 `<div>` 加 `onClick` 模拟按钮与弹窗，在全局样式里暴力写 `outline: none` 清除焦点环，导致键盘用户完全无法操作页面。",
      scenario: "面向公众的 Web 产品、企业级设计系统组件库、弹窗/表单/导航等核心交互控件。"
    },
    pitfalls: [
      "全局暴力去掉 `outline` 会让键盘用户彻底失去当前位置感，应改用 `:focus-visible` 兼顾视觉美观与键盘可见性。",
      "滥用或错配 ARIA 属性比不写更糟（No ARIA is better than bad ARIA），能用原生语义标签解决时绝不手造 `div + role`。"
    ],
    keywords: ["无障碍", "A11y", "WCAG", "ARIA", "语义化", "键盘焦点", "Focus Visible"],
    researchRef: "docs/research/06-frontend.md#web-accessibility",
    references: [
      {
        title: "ARIA Authoring Practices Guide | APG | WAI | W3C",
        url: "https://www.w3.org/WAI/ARIA/apg/",
        source: "w3.org",
        note: "W3C WAI 官方交互组件无障碍蓝本，详列弹窗、标签页、菜单的语义角色与键盘契约。"
      },
      {
        title: "Accessibility",
        url: "https://developer.mozilla.org/en-US/docs/Web/Accessibility",
        source: "developer.mozilla.org",
        note: "MDN 无障碍权威指南，覆盖语义化 HTML、WCAG 对比度与读屏器适配实践。"
      }
    ]
  }
] as const;
