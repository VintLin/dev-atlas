# 08 安全合规与攻防底线（Security & Defense）权威参考档案

> 本档案面向 DevAtlas `08.01`–`08.10` 词条，系统沉淀 Web 安全、身份鉴权、访问控制、密钥隔离与敏感数据保护的权威标准与工程实践。

---

<a id="parameterized-queries"></a>
## 08.01 参数化查询 · Parameterized Queries / Prepared Statements

- **一句话核心**：彻底把数据和指令隔离，根治 SQL 注入漏洞。
- **权威参考文章**：
  - [SQL Injection Prevention - OWASP Cheat Sheet Series](https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html) — `cheatsheetseries.owasp.org`
  - [Prepared statement](https://en.wikipedia.org/wiki/Prepared_statement) — `en.wikipedia.org`

### 核心提炼
1. **指令与数据分离的底层机制**：预编译语句（Prepared Statement）先将带占位符（`?` / `$1`）的 SQL 模板发送给数据库解析并编译出固定抽象语法树（AST），随后才把用户输入作为纯标量参数绑定执行，输入中的 `' OR 1=1 --` 永远不可能改变查询语义。
2. **黑名单过滤不可靠**：依赖正则替换单引号或过滤 `SELECT`/`UNION` 关键字极易被编码变形、注释符或二次注入绕过；OWASP 将参数化查询列为防御 SQL 注入的首选主防线。
3. **无法参数化的动态标识符**：表名、列名与 `ORDER BY` 排序方向不能使用值占位符绑定，必须通过严格的静态白名单映射（`switch` / `Map`）校验后再拼装。

### 工程实践案例
- 用户检索接口使用 `SELECT id, name FROM users WHERE email = $1 AND status = $2` 并通过驱动参数数组传入变量；对前端传入的 `sortBy` 字段仅允许映射至 `{"createdAt": "created_at", "price": "price"}` 白名单，彻底杜绝注入面。

### 常见陷阱
- 虽然引入了 ORM，却在复杂报表查询或 `LIKE` 模糊匹配中回退到模板字符串拼接（如 `` `... WHERE name LIKE '%${kw}%'` ``），重新打开注入漏洞。
- 误以为存储过程天然免疫注入，却在存储过程内部再次动态拼接并 `EXEC` 字符串 SQL。

---

<a id="xss-output-escaping"></a>
## 08.02 XSS 输出转义 · XSS Output Encoding & Sanitization

- **一句话核心**：用户输入展示前严格编码，防恶意脚本执行。
- **权威参考文章**：
  - [Cross Site Scripting Prevention - OWASP Cheat Sheet Series](https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html) — `cheatsheetseries.owasp.org`
  - [Cross-site scripting (XSS) - Security](https://developer.mozilla.org/en-US/docs/Web/Security/Attacks/XSS) — `developer.mozilla.org`

### 核心提炼
1. **上下文感知的输出编码（Context-Aware Output Encoding）**：XSS 的根源是不可信数据被浏览器当作可执行代码解析。HTML 文本上下文需转义 `< > & " '`，HTML 属性、JavaScript 字面量、CSS 与 URL（拦截 `javascript:` 伪协议）各自有独立编码规则。
2. **默认安全模板与富文本净化**：现代前端框架（React/Vue）的文本插值默认执行 HTML 转义，但一旦使用 `dangerouslySetInnerHTML` / `v-html` 渲染 Markdown 或富文本，必须经由 DOMPurify 等白名单 HTML Sanitizer 剥离 `<script>` 与 `onerror` 等事件属性。
3. **纵深防御（Defense in Depth）**：叠加严格的 `Content-Security-Policy`（CSP，禁用 `unsafe-inline` 并启用 nonce/hash）与 `HttpOnly` Cookie，即便局部出现编码遗漏也能大幅压缩攻击者窃取凭证的空间。

### 工程实践案例
- 社区评论系统坚持“原样存库、展示转义”：普通文本由 React JSX 自动编码输出，Markdown 富文本经由服务端 + 前端双重 DOMPurify 白名单过滤，且对链接 `href` 仅放行 `https:` / `http:` / `mailto:` 协议，配合 CSP 策略阻断内联脚本执行。

### 常见陷阱
- 在数据入库时提前做 HTML 实体转义，导致数据在移动端 App、CSV 导出或 JSON API 中到处充斥 `&lt;` 乱码，且依然防不住 JS/URL 上下文注入。
- 仅用简单正则过滤 `<script>` 标签，轻易被 `<img src=x onerror=...>` 或 `<svg onload=...>` 绕过。

---

<a id="csrf-token-protection"></a>
## 08.03 CSRF 令牌校验 · CSRF Token & SameSite Protection

- **一句话核心**：校验请求来源与随机票据，防跨站借刀操作。
- **权威参考文章**：
  - [Cross-Site Request Forgery Prevention - OWASP Cheat Sheet Series](https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html) — `cheatsheetseries.owasp.org`
  - [Cross-site request forgery (CSRF) - Security](https://developer.mozilla.org/en-US/docs/Web/Security/Attacks/CSRF) — `developer.mozilla.org`

### 核心提炼
1. **攻击本质**：浏览器向目标域发请求时会自动附带该域的 Session Cookie；恶意网站可诱导已登录用户提交隐藏表单或跨站请求，使服务端误以为是用户本人意愿。
2. **多层协同防线**：
   - **Anti-CSRF Token**：对所有改变状态的请求（POST/PUT/PATCH/DELETE）校验不可预测的密码学随机令牌（Synchronizer Token 或 Double Submit Cookie），攻击者因同源策略无法读取该令牌；
   - **`SameSite` Cookie 属性**：为会话 Cookie 设置 `SameSite=Lax`（或高敏场景 `Strict`）阻止跨站自动携带；
   - **源站头校验**：利用 `Origin` / `Referer` 与浏览器原生 `Sec-Fetch-Site` 请求头拒绝跨站写操作。
3. **HTTP 方法语义纪律**：严格禁止用 `GET` 请求执行删除、转账、改密等副作用操作，防止被 `<img>` 或外链直接触发。

### 工程实践案例
- 后台管理系统会话 Cookie 配置 `HttpOnly; Secure; SameSite=Lax`，前端 SPA 在所有非幂等请求头中携带服务端签发并绑定会话的 `X-CSRF-Token`，网关层同步校验 `Origin` 属于受信白名单，拦截伪造跨站 POST 返回 `403 Forbidden`。

### 常见陷阱
- 将接口错误配置为 `Access-Control-Allow-Origin: *` 或动态反射任意 `Origin` 且开启 `Access-Control-Allow-Credentials: true`，直接击穿跨站防护。
- 仅校验 Cookie 与 Header 中的 CSRF Token 相等，却在存在子域 XSS 或不安全 Cookie 注入时未做 HMAC 签名绑定会话。

---

<a id="least-privilege"></a>
## 08.04 最小权限原则 · Principle of Least Privilege (PoLP)

- **一句话核心**：账号和服务只给刚好够用的权限，绝不给超管。
- **权威参考文章**：
  - [Principle of least privilege](https://en.wikipedia.org/wiki/Principle_of_least_privilege) — `en.wikipedia.org`
  - [least privilege - Glossary | CSRC](https://csrc.nist.gov/glossary/term/least_privilege) — `csrc.nist.gov`

### 核心提炼
1. **压缩攻击与误操作的爆炸半径**：无论是人类运维账号、微服务进程、数据库用户还是 CI/CD 令牌，都只授予完成其本职工作所需的最小操作集合与最小数据范围，做到“默认拒绝（Default Deny）”。
2. **权限分层与时效收口**：应用读写账号不授予 `DROP TABLE` / `ALTER` 等 DDL 权限；容器进程使用非 `root` UID 运行；临时排障采用按需审批的即时提权（Just-In-Time Access）并自动到期回收。
3. **持续审计与防权限膨胀**：人员转岗或服务下线时及时回收冗余 Scope 与 IAM Role，避免“只加不减”的权限堆积成为横向移动跳板。

### 工程实践案例
- 报表统计服务仅分配只读从库的 `SELECT` 权限且限定特定视图；对象存储上传服务仅拥有目标桶 `uploads/*` 前缀的 `PutObject` 权限，无权列举或删除其他目录文件；线上容器以只读根文件系统和非 root 用户运行。

### 常见陷阱
- 开发图省事直接把数据库 `root`/`sa` 账号或云平台 `AdministratorAccess` 填进业务服务配置，一次普通 SSRF 或依赖漏洞就演变为全库被删或账号接管。
- 仅在前端隐藏“删除/导出”按钮，却未在服务端和底层 IAM 收缩真实权限。

---

<a id="rbac-authorization"></a>
## 08.05 RBAC 角色权限 · Role-Based Access Control (RBAC)

- **一句话核心**：用户绑角色、角色绑权限，权限管理清晰不乱。
- **权威参考文章**：
  - [Role-based access control](https://en.wikipedia.org/wiki/Role-based_access_control) — `en.wikipedia.org`
  - [Authorization - OWASP Cheat Sheet Series](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html) — `cheatsheetseries.owasp.org`

### 核心提炼
1. **三层解耦模型**：通过 `User ↔ Role ↔ Permission` 的中间抽象，把高频变动的人员组织与相对稳定的业务能力解耦，彻底告别“按用户 ID 写死权限”的维护噩梦。
2. **功能级权限与数据级权限缺一不可**：OWASP 授权规范强调，除了通过 RBAC 校验“某角色能否调用某接口（Function Level）”，还必须校验“当前用户是否有权操作该具体资源 ID（Object Level / IDOR 防护）”。
3. **默认拒绝与集中鉴权**：将权限校验统一收口在中间件、网关或策略引擎，避免在零散 Controller 里手动写 `if (role === 'admin')`，确保新接口默认拒绝未授权访问。

### 工程实践案例
- 企业协作平台将权限原子化为 `project:read`、`project:edit`、`member:invite`、`billing:manage`，组装为 `Viewer / Editor / Admin` 角色；服务端每次修改项目时同时检查角色拥有 `project:edit` 且目标项目归属当前租户（Tenant Isolation）。

### 常见陷阱
- 角色数量随着个性化需求无节制膨胀（如 `sales_east_with_export_no_delete`），此时应引入 ABAC（基于属性）或细粒度资源策略，而非继续堆砌上百个角色。
- 修改用户角色后未及时刷新或失效其权限缓存/JWT 声明，导致已被降权员工仍可继续操作敏感功能。

---

<a id="dual-token-auth"></a>
## 08.06 双令牌鉴权 · Access & Refresh Token Pair

- **一句话核心**：短效访问令牌配刷新令牌，兼顾安全与免登体验。
- **权威参考文章**：
  - [OAuth 2.0 — OAuth](https://oauth.net/2/) — `oauth.net`
  - [What is a Refresh Token - OAuth 2.0](https://oauth.net/2/refresh-tokens/) — `oauth.net`

### 核心提炼
1. **职责分离的生命周期设计**：
   - **Access Token**（如 10~15 分钟）：随每个 API 请求传输，无状态自包含（如签名 JWT）便于网关高性能校验，即便泄露暴露窗口极短；
   - **Refresh Token**（如 7~30 天）：高熵不透明随机串，仅在向认证中心换取新 Access Token 时发送，服务端持久化可随时吊销。
2. **令牌轮换与重放检测（Refresh Token Rotation）**：每次使用 Refresh Token 换新时同时签发一对新的 Access + Refresh Token，并将旧 Refresh Token 标记已使用；一旦检测到旧令牌被二次使用，立即判定令牌家族泄露并吊销整条会话链。
3. **安全存储边界**：Web 端推荐将 Refresh Token 存于 `HttpOnly; Secure; SameSite=Strict/Lax` Cookie 中，避免暴露给 `localStorage` 被 XSS 一键盗取。

### 工程实践案例
- 移动端与 Web 应用采用 15 分钟有效期 JWT Access Token 配合 14 天有效期 Refresh Token；前端请求拦截器在收到 `401` 时通过单飞锁（Singleflight）静默调用 `/auth/refresh` 换新并重放挂起请求，用户无感续签，登出或改密时服务端立即注销整个令牌家族。

### 常见陷阱
- 给无状态 JWT Access Token 设 30 天有效期且不配 Refresh 机制，用户被盗号或离职后无法立即踢下线。
- 并发 5 个接口同时遇到 Access Token 过期，各自触发一次带 Rotation 的刷新请求，导致后 4 个请求误触“重放检测”把正常用户踢出登录。

---

<a id="env-secrets-isolation"></a>
## 08.07 环境变量隔离 · Secrets & Config Isolation (12-Factor)

- **一句话核心**：密钥和数据库密码绝不硬编码进代码仓库。
- **权威参考文章**：
  - [The Twelve-Factor App](https://12factor.net/config) — `12factor.net`
  - [Secrets Management - OWASP Cheat Sheet Series](https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html) — `cheatsheetseries.owasp.org`

### 核心提炼
1. **代码与配置彻底分离（12-Factor III）**：一份构建产物应当能原封不动部署到开发、预发与生产环境，所有随环境变化的配置与密钥必须通过环境变量或专用密钥管理服务（KMS / Vault / AWS Secrets Manager）在运行时注入。
2. **黄金检验标准**：代码仓库哪怕此刻立即开源，也不应泄露任何生产数据库密码、第三方 API Key、私钥或签名盐值。
3. **密钥生命周期与防泄露闭环**：使用 `.gitignore` 屏蔽 `.env.local`，仓库中仅保留无敏占位的 `.env.example`；在 Git pre-commit 与 CI 阶段引入 Secret Scanning（如 gitleaks），并建立定期轮换机制，一旦误提交即视为已泄露并立刻吊销重签。

### 工程实践案例
- 后端镜像通过 Kubernetes External Secrets Operator 从 HashiCorp Vault 动态挂载临时数据库凭证，CI 流水线启用 gitleaks 拦截任何疑似高熵 Key 提交；本地仅通过 `.env.example` 引导开发者注入测试环境配置。

### 常见陷阱
- 误把私钥提交进 Git 后仅通过一个新 Commit 删除了该文件，却忘了旧的提交历史依然公开可读且未吊销旧密钥。
- 在前端构建工具中把服务端密钥加上 `VITE_` / `NEXT_PUBLIC_` 前缀，导致打包后直接明文暴露在浏览器 JS Bundle 中。

---

<a id="data-masking-encryption"></a>
## 08.08 敏感数据脱敏 · Sensitive Data Masking & PII Protection

- **一句话核心**：手机号落库加密、展示打码、日志禁打明文。
- **权威参考文章**：
  - [Data masking](https://en.wikipedia.org/wiki/Data_masking) — `en.wikipedia.org`
  - [Logging - OWASP Cheat Sheet Series](https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html) — `cheatsheetseries.owasp.org`

### 核心提炼
1. **全链路 PII 保护三道关**：
   - **传输与存储加密**：链路强制 TLS，落库对身份证号、银行卡、手机号采用信封加密（AEAD 如 AES-256-GCM），需检索字段辅以带密钥 HMAC 盲索引；
   - **展示动态脱敏**：面向普通客服、运营及前端接口默认输出掩码形态（如 `138****5678`），仅在高权限并记录审计日志后允许按单条明文解密查看；
   - **日志与异常严禁泄露**：日志框架层统一配置脱敏序列化器，自动屏蔽 `password`、`token`、`Authorization`、`phone`、`idCard` 字段。
2. **测试环境数据去标识化**：禁止把生产库原始备份直接导入开发/测试环境，必须先执行静态脱敏或合成假数据替换。

### 工程实践案例
- 订单与用户中心对手机号落库执行 AES-GCM 加密，API DTO 默认通过脱敏注解返回 `138****5678`；Pino/Zap 日志器注册统一 `redact` 规则，自动将请求头 `Authorization`、Cookie 与身份证字段替换为 `[REDACTED]`。

### 常见陷阱
- 后端接口把完整明文手机号返回给前端，仅在前端 UI 里用星号遮挡，打开浏览器 DevTools Network 面板即可一览无余。
- 全局异常捕获直接序列化整个 Request Body 打印进错误日志，结果把用户登录密码、支付卡号全部写进了公开可查的日志平台。

---

<a id="salted-password-hashing"></a>
## 08.09 密码加盐哈希 · Salted Adaptive Password Hashing

- **一句话核心**：用户密码必用 bcrypt 或 Argon2 不可逆存储。
- **权威参考文章**：
  - [Password Storage - OWASP Cheat Sheet Series](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html) — `cheatsheetseries.owasp.org`
  - [Argon2](https://en.wikipedia.org/wiki/Argon2) — `en.wikipedia.org`

### 核心提炼
1. **为何绝不能用明文、可逆加密或快速哈希**：MD5、SHA-1、SHA-256 为高速校验设计，现代 GPU 每秒可暴力枚举百亿次；密码存储必须选用单向、抗并行计算的自适应慢哈希算法。
2. **每条密码独立随机盐（Unique Per-User Salt）**：由 CSPRNG 为每个用户生成至少 128-bit 唯一随机盐并与哈希摘要一同存储，彻底废掉彩虹表并确保两个相同密码拥有完全不同的存储密文。
3. **内存硬算法首选 Argon2id**：OWASP 推荐首选 `Argon2id`（抗 GPU/ASIC 破解且兼顾防侧信道攻击），其次为 `scrypt` 与 `bcrypt`；并可通过调高内存/迭代成本随硬件算力演进平滑升级。

### 工程实践案例
- 认证服务统一采用 `Argon2id`（如 `memory=19MiB, iterations=2, parallelism=1`）存储用户口令，登录校验使用恒定时间比较（Constant-Time Comparison）防计时攻击；当旧用户仍为遗留哈希时，在其下次登录验证通过的瞬间透明重哈希升级为 Argon2id。

### 常见陷阱
- 所有用户共用一个写死在代码里的全局固定 Salt，虽然挡住了通用彩虹表，但一旦拖库依然会暴露相同密码并被批量针对性撞库。
- 使用 `bcrypt` 时忽略其 72 字节输入截断特性，或把超长密码直接截断导致安全预期偏差。

---

<a id="server-side-validation"></a>
## 08.10 服务端最终校验 · Server-Side Validation & Trust Boundary

- **一句话核心**：前端校验只为体验，金额权限必须后端重算。
- **权威参考文章**：
  - [Input Validation - OWASP Cheat Sheet Series](https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html) — `cheatsheetseries.owasp.org`
  - [A04 Insecure Design - OWASP Top 10:2021](https://owasp.org/Top10/A04_2021-Insecure_Design/) — `owasp.org`

### 核心提炼
1. **一切客户端输入皆不可信（Never Trust the Client）**：浏览器、App 与小程序运行在用户完全掌控的设备上，攻击者可通过抓包代理、curl 或修改内存任意篡改价格、折扣、数量、用户 ID 或隐藏字段。
2. **语法校验 + 业务语义重算**：服务端入口必须同时校验字段类型、范围与格式（Schema Validation），更要依据后端权威数据源重新计算关键业务状态——例如只接受客户端传来的 `skuId` 与正整数 `quantity`，由服务端查库重算单价、优惠券资格、运费与应付总额。
3. **身份来自可信会话而非请求体**：当前操作人 `userId` 与权限角色必须从服务端已验证的 Session / JWT 中提取，绝不信任请求参数里附带的 `userId` 或 `isAdmin` 字段。

### 工程实践案例
- 电商下单接口拒绝接收前端传入的 `unitPrice` 与 `totalAmount`，仅接收 `{ items: [{ skuId, qty }], couponCode }`；服务端校验 `qty` 为 `1..99` 的整数，查商品主库与风控优惠引擎实时计算实付金额并生成签名支付单，成功拦截篡改金额为 `0.01` 元的恶意下单。

### 常见陷阱
- 仅校验数量 `qty !== 0` 而未限制 `qty > 0`，被攻击者提交负数商品数量冲抵购物车总价实现“零元购”。
- 批量更新接口直接把前端 JSON 对象透传给 ORM `update(req.body)`（Mass Assignment 漏洞），导致攻击者额外塞入 `"role": "admin"` 或 `"balance": 999999` 字段被直接写入数据库。
