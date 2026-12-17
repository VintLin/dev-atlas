import type { PrincipleItem } from "../../types/atlas";

export const CAT08_PRINCIPLES: readonly PrincipleItem[] = [
  {
    id: "parameterized-queries",
    code: "08.01",
    categoryId: "security",
    name: "参数化查询",
    englishName: "Parameterized Queries / Prepared Statements",
    tagline: "彻底把数据和指令隔离，根治 SQL 注入漏洞",
    mechanism:
      "数据库驱动先将带有占位符（`?` / `$1`）的 SQL 语句模板发送给数据库预编译为固定语法树，再把用户输入作为纯数据值绑定传入执行；因为结构与数据彻底隔离，输入中的 `' OR 1=1 --` 或分号语句只能被当作普通字符串匹配，从机制上根除 SQL 注入。",
    example: {
      good: "使用 `db.query('SELECT id, name FROM users WHERE email = $1', [email])`，并对动态 `ORDER BY` 列名采用静态白名单字典映射。",
      bad: "通过字符串拼接构造查询 `` `SELECT * FROM users WHERE email = '${req.body.email}'` ``，攻击者传入 `' OR '1'='1` 即可拖出全表。",
      scenario: "所有关系型数据库查询、ORM 原生 SQL 片段、模糊检索与动态排序筛选接口。"
    },
    pitfalls: [
      "项目虽然用了 ORM，但在复杂统计报表或 `LIKE` 模糊搜索中写原生拼接 SQL，瞬间绕过框架保护。",
      "误以为用正则把单引号或 `SELECT` 关键字删掉就能防注入，极易被编码变形、注释符或二次注入绕过。",
      "对无法使用值占位符的表名、列名和排序方向（ASC/DESC）直接拼接前端参数，而未通过白名单枚举校验。"
    ],
    keywords: ["参数化查询", "预编译语句", "SQL注入", "Prepared Statement", "OWASP", "白名单"],
    researchRef: "docs/research/08-security.md#parameterized-queries",
    references: [
      {
        title: "SQL Injection Prevention - OWASP Cheat Sheet Series",
        url: "https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html",
        source: "cheatsheetseries.owasp.org",
        note: "OWASP 官方 SQL 注入防御速查表，明确将参数化查询列为首要防线。"
      },
      {
        title: "Prepared statement",
        url: "https://en.wikipedia.org/wiki/Prepared_statement",
        source: "en.wikipedia.org",
        note: "阐释预编译语句将查询模板与绑定参数分离执行的底层原理与性能收益。"
      }
    ]
  },
  {
    id: "xss-output-escaping",
    code: "08.02",
    categoryId: "security",
    name: "XSS 输出转义",
    englishName: "XSS Output Encoding & Sanitization",
    tagline: "用户输入展示前严格编码，防恶意脚本执行",
    mechanism:
      "坚持“原样存储、按渲染上下文输出编码”原则：把不可信文本插入 HTML 正文、属性、URL 或脚本前执行严格转义（如将 `<script>` 编码为 `&lt;script&gt;`），富文本场景经由 DOMPurify 白名单净化，再叠加严格的 CSP 与 `HttpOnly` Cookie 形成纵深防御，阻止恶意 JS 在受害者浏览器执行。",
    example: {
      good: "普通文本依赖 React/Vue 默认安全插值，Markdown 富文本经 DOMPurify 白名单过滤并拦截 `javascript:` 链接协议，同时下发严格 CSP 策略。",
      bad: "将用户昵称或评论直接塞进 `innerHTML` / `dangerouslySetInnerHTML`，导致 `<img src=x onerror=fetch(...)>` 被执行并盗取会话。",
      scenario: "用户评论区、富文本编辑器、站内搜索关键词回显与自定义个人简介页。"
    },
    pitfalls: [
      "在数据写入数据库前就做 HTML 实体转义，导致同一份数据在 App、邮件或 CSV 导出里满屏 `&lt;` 乱码且防不住 JS/URL 上下文注入。",
      "自己写简单正则替换 `<script>` 标签，轻而易举被 `<svg onload=...>`、大小写混淆或事件属性绕过。",
      "忽略 `href`/`src` 属性中的 `javascript:` 与 `data:` 伪协议校验，点击链接即触发脚本执行。"
    ],
    keywords: ["XSS防护", "输出转义", "DOMPurify", "CSP", "富文本净化", "Output Encoding"],
    researchRef: "docs/research/08-security.md#xss-output-escaping",
    references: [
      {
        title: "Cross Site Scripting Prevention - OWASP Cheat Sheet Series",
        url: "https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html",
        source: "cheatsheetseries.owasp.org",
        note: "OWASP 权威指南，按 HTML/属性/JS/URL 上下文系统拆解 XSS 编码与净化规则。"
      },
      {
        title: "Cross-site scripting (XSS) - Security",
        url: "https://developer.mozilla.org/en-US/docs/Web/Security/Attacks/XSS",
        source: "developer.mozilla.org",
        note: "MDN 详解反射型、存储型与 DOM 型 XSS 攻击路径及现代浏览器防护机制。"
      }
    ]
  },
  {
    id: "csrf-token-protection",
    code: "08.03",
    categoryId: "security",
    name: "CSRF 令牌校验",
    englishName: "CSRF Token & SameSite Protection",
    tagline: "校验请求来源与随机票据，防跨站借刀操作",
    mechanism:
      "由于浏览器发起跨站请求时会自动携带目标域的 Cookie，服务端对所有状态变更操作（POST/PUT/DELETE）必须叠加多重校验：验证不可预测且绑定会话的随机 Anti-CSRF Token、为会话 Cookie 配置 `SameSite=Lax/Strict`，并校验 `Origin` / `Sec-Fetch-Site` 请求头，拦截第三方恶意页面伪造的借刀操作。",
    example: {
      good: "会话 Cookie 设置 `HttpOnly; Secure; SameSite=Lax`，前端所有写请求头携带服务端签发的 `X-CSRF-Token`，服务端同时核验 `Origin` 白名单，伪造跨站 POST 返回 403。",
      bad: "仅靠浏览器自动附带的 Session Cookie 识别身份且允许 `GET /account/delete?id=12` 执行删除操作，用户点开钓鱼网页即中招。",
      scenario: "基于 Cookie 维持登录态的 Web 后台、转账支付、改密绑手机与账户设置提交。"
    },
    pitfalls: [
      "把删除、审批或状态流转做成 GET 请求，不仅破坏 HTTP 幂等语义，还易被 `<img>` 或预加载直接触发。",
      "错误配置 CORS 动态反射任意 `Origin` 并开启 `Access-Control-Allow-Credentials: true`，直接击穿跨站防护。",
      "CSRF Token 未绑定当前用户会话或长期固定不变，或者在所有接口中遗漏了 JSON 以外的表单提交端点。"
    ],
    keywords: ["CSRF防护", "Anti-CSRF Token", "SameSite", "Origin校验", "跨站请求伪造", "Cookie安全"],
    researchRef: "docs/research/08-security.md#csrf-token-protection",
    references: [
      {
        title: "Cross-Site Request Forgery Prevention - OWASP Cheat Sheet Series",
        url: "https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html",
        source: "cheatsheetseries.owasp.org",
        note: "OWASP 详述同步器令牌、双重提交 Cookie、SameSite 与 Fetch Metadata 协同防御方案。"
      },
      {
        title: "Cross-site request forgery (CSRF) - Security",
        url: "https://developer.mozilla.org/en-US/docs/Web/Security/Attacks/CSRF",
        source: "developer.mozilla.org",
        note: "MDN 清晰解析 CSRF 攻击成因与现代 Web 纵深防御措施。"
      }
    ]
  },
  {
    id: "least-privilege",
    code: "08.04",
    categoryId: "security",
    name: "最小权限原则",
    englishName: "Principle of Least Privilege (PoLP)",
    tagline: "账号和服务只给刚好够用的权限，绝不给超管",
    mechanism:
      "遵循“默认拒绝、按需最小授权”铁律，确保每个用户账号、微服务进程、数据库用户、容器 UID 与云 IAM 角色仅拥有完成其明确职责所需的最小操作集与数据范围，并在任务完成后及时回收临时权限，把凭证泄露或代码漏洞的爆炸半径压缩到最小。",
    example: {
      good: "报表服务仅获授只读从库特定视图的 `SELECT` 权限；图片上传服务仅拥有目标桶 `uploads/*` 的 `PutObject` 权限；容器以非 root 用户和只读根文件系统运行。",
      bad: "为了省去配置麻烦，直接把数据库 `root` 账号和云平台 `AdministratorAccess` 密钥写进业务微服务，一次注入漏洞导致全库被删。",
      scenario: "数据库账号拆分、云服务 IAM 策略编写、CI/CD 令牌授权与生产容器运行时加固。"
    },
    pitfalls: [
      "应用读写账号同时拥有 `DROP`/`ALTER` 等 DDL 权限，代码缺陷或注入漏洞直接危及表结构安全。",
      "员工转岗、离职或服务下线后从未回收历史权限，形成大量长期潜伏的“僵尸高权账号”。",
      "只在前端隐藏管理员入口或按钮，却未在后端接口与底层 IAM 策略中真实收紧权限。"
    ],
    keywords: ["最小权限", "PoLP", "IAM策略", "默认拒绝", "爆炸半径", "非root容器"],
    researchRef: "docs/research/08-security.md#least-privilege",
    references: [
      {
        title: "Principle of least privilege",
        url: "https://en.wikipedia.org/wiki/Principle_of_least_privilege",
        source: "en.wikipedia.org",
        note: "系统介绍最小权限原则的理论起源、安全隔离价值与多层次实践。"
      },
      {
        title: "least privilege - Glossary | CSRC",
        url: "https://csrc.nist.gov/glossary/term/least_privilege",
        source: "csrc.nist.gov",
        note: "美国国家标准与技术研究院（NIST）对最小权限原则的权威安全术语定义。"
      }
    ]
  },
  {
    id: "rbac-authorization",
    code: "08.05",
    categoryId: "security",
    name: "RBAC 角色权限",
    englishName: "Role-Based Access Control (RBAC)",
    tagline: "用户绑角色、角色绑权限，权限管理清晰不乱",
    mechanism:
      "在用户与原子权限之间引入“角色（Role）”抽象层，形成 `User → Role → Permission` 三层映射模型；鉴权代码只校验抽象权限码（如 `order:refund`）而非写死角色名或用户 ID，并在集中鉴权中间件中同时落地功能级校验与对象级数据归属校验（防越权 IDOR）。",
    example: {
      good: "业务权限拆分为 `order:read`、`order:refund`、`user:manage` 并绑定至客服/财务/管理员角色，服务端网关统一拦截未授权请求并校验订单归属当前租户。",
      bad: "在几十个 Controller 里散落 `if (user.id === 1 || user.role === 'ops')`，新加一个角色或微调权限就要全局改代码且极易漏检。",
      scenario: "B 端 SaaS 多租户管理后台、内容协作平台与企业内部审批系统。"
    },
    pitfalls: [
      "只做了功能级角色检查（能否访问接口），却遗漏对象级资源归属检查（B 用户改 URL 里的 `orderId` 查看 A 用户订单，即 IDOR）。",
      "用堆砌上百个特例角色来满足复杂条件授权（角色爆炸），此时应结合 ABAC 属性策略而非继续膨胀角色表。",
      "管理员回收某员工角色后，未及时失效其权限缓存或短效会话，导致已被降权的账号仍可继续执行高危操作。"
    ],
    keywords: ["RBAC", "角色权限", "访问控制", "防越权", "IDOR", "Authorization"],
    researchRef: "docs/research/08-security.md#rbac-authorization",
    references: [
      {
        title: "Role-based access control",
        url: "https://en.wikipedia.org/wiki/Role-based_access_control",
        source: "en.wikipedia.org",
        note: "系统阐述 RBAC 的用户-角色-权限关系模型、角色继承与职责分离约束。"
      },
      {
        title: "Authorization - OWASP Cheat Sheet Series",
        url: "https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html",
        source: "cheatsheetseries.owasp.org",
        note: "OWASP 授权最佳实践，强调默认拒绝、集中校验与对象级访问控制。"
      }
    ]
  },
  {
    id: "dual-token-auth",
    code: "08.06",
    categoryId: "security",
    name: "双令牌鉴权",
    englishName: "Access & Refresh Token Pair",
    tagline: "短效访问令牌配刷新令牌，兼顾安全与免登体验",
    mechanism:
      "将身份凭证拆分为短生命周期的 Access Token（如 15 分钟，随业务请求传输、无状态高速验签）与长生命周期的 Refresh Token（如 7~14 天，存储于 `HttpOnly` 安全通道、仅用于向认证服务换新且服务端可随时吊销）；搭配令牌轮换（Rotation）与重放检测，在保障长期免登体验的同时大幅缩小泄露窗口。",
    example: {
      good: "接口使用 15 分钟 JWT Access Token，过期后前端通过单飞队列携带 `HttpOnly` Cookie 中的 Refresh Token 静默续签并轮换新令牌，登出立即吊销整条令牌家族。",
      bad: "签发一个 30 天有效的无状态 JWT 存在 `localStorage` 里且无刷新与吊销机制，一旦被 XSS 窃取攻击者可畅通无阻访问一整月。",
      scenario: "现代 SPA 单页应用、移动端 App 登录态维持与 OAuth 2.0 第三方开放平台。"
    },
    pitfalls: [
      "前端并发 5 个请求同时遇到 Access Token 过期，各自触发带轮换机制的 `/refresh` 请求，导致后到达的请求误触重放检测把正常用户踢下线。",
      "把 Refresh Token 也放进 `localStorage` 或随每个普通业务接口一起发送，彻底丧失双令牌的安全隔离意义。",
      "只吊销了 Refresh Token 却未对修改密码、封号等高危事件配合短有效期或关键黑名单及时阻断剩余 Access Token。"
    ],
    keywords: ["双令牌", "Access Token", "Refresh Token", "JWT", "OAuth 2.0", "无感刷新"],
    researchRef: "docs/research/08-security.md#dual-token-auth",
    references: [
      {
        title: "OAuth 2.0 — OAuth",
        url: "https://oauth.net/2/",
        source: "oauth.net",
        note: "OAuth 2.0 官方标准门户，涵盖现代授权流程与安全实践演进（OAuth 2.1）。"
      },
      {
        title: "What is a Refresh Token - OAuth 2.0",
        url: "https://oauth.net/2/refresh-tokens/",
        source: "oauth.net",
        note: "详解 Refresh Token 的生命周期、令牌轮换与防盗用绑定策略。"
      }
    ]
  },
  {
    id: "env-secrets-isolation",
    code: "08.07",
    categoryId: "security",
    name: "环境变量隔离",
    englishName: "Secrets & Config Isolation (12-Factor)",
    tagline: "密钥和数据库密码绝不硬编码进代码仓库",
    mechanism:
      "严格践行 12-Factor 配置与代码分离原则：代码仓库只保存无敏感值的模板文件（`.env.example`），所有数据库密码、API Key、签名私钥与第三方凭证一律通过部署环境注入或由专用密钥管理中心（Vault / KMS / Secrets Manager）动态挂载，并叠加 Git 密钥扫描与定期轮换闭环。",
    example: {
      good: "生产容器通过 External Secrets 从 Vault 动态注入临时凭证，本地 `.env.local` 加入 `.gitignore`，CI 流水线集成 gitleaks 自动拦截疑似密钥提交。",
      bad: "把生产库密码和支付商户私钥直接写死在 `config.ts` 并推上 Git 仓库，即使后续删除也永远残留在 Git 提交历史中被爬虫扫走。",
      scenario: "多环境持续交付、开源项目协作、云原生容器部署与第三方支付/AI Key 管理。"
    },
    pitfalls: [
      "误将密钥提交到 Git 后只补了一个新 Commit 删除文件，却未重写历史也未第一时间吊销并重签已泄露的密钥。",
      "在前端工程中把后端私钥错加了 `VITE_` / `NEXT_PUBLIC_` 前缀，构建时被内联进公开下发的浏览器 JS 文件。",
      "把包含全套生产密钥的 `.env` 文件通过即时通讯工具直接发来发去，缺乏审计与按人收回能力。"
    ],
    keywords: ["环境变量", "密钥隔离", "12-Factor", "Secrets Management", "Vault", "防泄露"],
    researchRef: "docs/research/08-security.md#env-secrets-isolation",
    references: [
      {
        title: "The Twelve-Factor App",
        url: "https://12factor.net/config",
        source: "12factor.net",
        note: "12-Factor 第三要素经典论述：严格将随部署环境变化的配置从代码库剥离。"
      },
      {
        title: "Secrets Management - OWASP Cheat Sheet Series",
        url: "https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html",
        source: "cheatsheetseries.owasp.org",
        note: "OWASP 密钥全生命周期管理规范，覆盖存储、注入、轮换与防泄露检测。"
      }
    ]
  },
  {
    id: "data-masking-encryption",
    code: "08.08",
    categoryId: "security",
    name: "敏感数据脱敏",
    englishName: "Sensitive Data Masking & PII Protection",
    tagline: "手机号落库加密、展示打码、日志禁打明文",
    mechanism:
      "对个人身份信息（PII，如手机号、身份证、银行卡与邮箱）实施全链路分级保护：落库采用 AEAD 认证加密（如 AES-256-GCM）并辅以盲索引检索，接口与前端展示默认输出掩码形态（`138****5678`），日志序列化层统一配置自动脱敏拦截，测试环境严禁直接拷贝生产明文库。",
    example: {
      good: "手机号落库 AES-GCM 加密，API 默认返回 `138****5678`；日志框架全局 `redact` 自动屏蔽 `Authorization`、密码、手机号字段，客服查看明文需单独鉴权并留审计日志。",
      bad: "后端接口把明文手机号与身份证号全量返给前端，只在页面上用 JS 打星号遮挡，同时错误日志把完整 Request Body 明文打进 ELK。",
      scenario: "用户中心、订单物流详情、客服工单系统与集中式日志监控平台。"
    },
    pitfalls: [
      "只在前端 UI 视觉层打码，网络抓包或浏览器 DevTools Network 面板仍可直接看到后端返回的完整明文 PII。",
      "全局异常处理器直接 `JSON.stringify(req.body)` 打印日志，导致登录密码、短信验证码与支付卡号全部泄露进日志系统。",
      "开发联调图方便直接把生产库备份导进测试环境，未执行静态脱敏，导致测试库沦为高危数据泄露入口。"
    ],
    keywords: ["数据脱敏", "PII保护", "日志脱敏", "落库加密", "AES-GCM", "合规隐私"],
    researchRef: "docs/research/08-security.md#data-masking-encryption",
    references: [
      {
        title: "Data masking",
        url: "https://en.wikipedia.org/wiki/Data_masking",
        source: "en.wikipedia.org",
        note: "概述静态脱敏、动态脱敏与令牌化等敏感数据混淆保护方法。"
      },
      {
        title: "Logging - OWASP Cheat Sheet Series",
        url: "https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html",
        source: "cheatsheetseries.owasp.org",
        note: "OWASP 安全日志规范，明确列举严禁落盘打印的敏感数据清单与脱敏准则。"
      }
    ]
  },
  {
    id: "salted-password-hashing",
    code: "08.09",
    categoryId: "security",
    name: "密码加盐哈希",
    englishName: "Salted Adaptive Password Hashing",
    tagline: "用户密码必用 bcrypt 或 Argon2 不可逆存储",
    mechanism:
      "用户密码严禁明文保存、可逆加密或用 MD5/SHA-256 等高速摘要直接计算；必须为每条密码生成密码学强随机独立盐值（Per-User Salt），交由内存硬、可调计算成本的单向自适应慢哈希算法（首选 Argon2id，其次 scrypt / bcrypt）生成不可逆摘要，并用恒定时间比对防侧信道攻击。",
    example: {
      good: "注册时为每位用户生成 128-bit 独立随机盐，使用 `Argon2id` 计算摘要存库；老系统遗留哈希在用户下次登录校验通过时透明升级重算为 Argon2id。",
      bad: "使用 `MD5(password)` 或所有用户共用同一个写死的全局固定盐，一旦数据库泄露，GPU 集群几分钟即可撞破绝大多数用户口令。",
      scenario: "账号注册、密码登录验证、改密流程与遗留身份系统安全升级。"
    },
    pitfalls: [
      "全表共用一个写死在代码里的静态 Salt，拖库后相同密码呈现一致密文且可被攻击者批量构造专属彩虹表破解。",
      "使用 `SHA-256 + 独立盐` 替代慢哈希，忽视了现代 GPU 每秒可执行数十亿次 SHA-256 暴力枚举的算力现实。",
      "使用 `bcrypt` 时忽略其 72 字节截断限制，或校验摘要时用普通字符串 `===` 比较而非恒定时间比对函数。"
    ],
    keywords: ["密码哈希", "Argon2id", "bcrypt", "随机盐", "防彩虹表", "不可逆存储"],
    researchRef: "docs/research/08-security.md#salted-password-hashing",
    references: [
      {
        title: "Password Storage - OWASP Cheat Sheet Series",
        url: "https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html",
        source: "cheatsheetseries.owasp.org",
        note: "OWASP 密码存储权威推荐：Argon2id 参数基线、scrypt/bcrypt 降级选型与加盐规范。"
      },
      {
        title: "Argon2",
        url: "https://en.wikipedia.org/wiki/Argon2",
        source: "en.wikipedia.org",
        note: "介绍密码哈希竞赛冠军 Argon2 的内存硬设计及抗 GPU/ASIC 破解机制。"
      }
    ]
  },
  {
    id: "server-side-validation",
    code: "08.10",
    categoryId: "security",
    name: "服务端最终校验",
    englishName: "Server-Side Validation & Trust Boundary",
    tagline: "前端校验只为体验，金额权限必须后端重算",
    mechanism:
      "一切来自浏览器、App 或客户端的请求都位于不可信边界之外；前端表单校验仅用于提升交互体验，服务端必须作为唯一权威裁决者，对所有入参执行严格 Schema 校验，并依据服务端主库与可信会话重新计算商品单价、优惠折扣、应付总额与操作人权限。",
    example: {
      good: "下单接口只接收 `{ items: [{ skuId, qty }], couponCode }`，服务端校验 `qty` 为合法正整数并从商品库实时重算总价，直接忽略客户端传来的任何价格字段。",
      bad: "前端算好 `totalPrice: 99` 直接传给后端入库发起支付，攻击者用抓包工具改成 `totalPrice: 0.01` 或把某件商品数量改为 `-2` 轻松实现“一分钱购”。",
      scenario: "电商下单计价、优惠券核销、积分兑换、审批流状态提交与用户资料更新。"
    },
    pitfalls: [
      "仅校验数量 `qty !== 0` 而漏判 `qty > 0` 和合理上限，被攻击者传入负数商品数量反向冲抵购物车总额。",
      "把请求体直接透传给 ORM `update(req.body)` 引发批量赋值漏洞（Mass Assignment），被恶意注入 `role: 'admin'` 或 `balance: 99999`。",
      "从请求体或 URL 参数读取 `userId` 作为操作人身份，而非从服务端已验签的 Session/JWT 上下文中提取。"
    ],
    keywords: ["服务端校验", "信任边界", "防篡改", "金额重算", "Mass Assignment", "Schema校验"],
    researchRef: "docs/research/08-security.md#server-side-validation",
    references: [
      {
        title: "Input Validation - OWASP Cheat Sheet Series",
        url: "https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html",
        source: "cheatsheetseries.owasp.org",
        note: "OWASP 输入校验指南，强调在信任边界服务端同时执行语法与业务语义校验。"
      },
      {
        title: "A04 Insecure Design - OWASP Top 10:2021",
        url: "https://owasp.org/Top10/A04_2021-Insecure_Design/",
        source: "owasp.org",
        note: "OWASP Top 10 深入剖析缺乏服务端业务边界与信任模型引发的安全设计缺陷。"
      }
    ]
  }
] as const;
