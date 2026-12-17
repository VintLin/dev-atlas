import type { ReactElement } from "react";

export const CAT08_ILLUSTRATIONS: Record<string, () => ReactElement> = {
  "parameterized-queries": () => (
    <g>
      <text x={160} y={21} fontSize={8.5} textAnchor="middle">
        CODE / DATA SEPARATION · 指令与数据隔离
      </text>

      {/* SQL Template channel */}
      <rect x={18} y={36} width={104} height={46} rx={6} className="da-plate" />
      <text x={70} y={52} fontSize={7.5} textAnchor="middle">
        SQL TEMPLATE
      </text>
      <rect x={26} y={58} width={88} height={18} rx={4} className="da-fill-blue" />
      <text x={70} y={70} fontSize={7.5} textAnchor="middle" className="da-txt-blue">
        WHERE id = $1
      </text>

      {/* Bound Data slot */}
      <rect x={18} y={112} width={104} height={48} rx={6} className="da-plate" />
      <text x={70} y={128} fontSize={7.5} textAnchor="middle">
        BOUND PARAM ($1)
      </text>
      <rect x={26} y={134} width={88} height={18} rx={4} className="da-fill-amber da-anim-pulse" />
      <text x={70} y={146} fontSize={7.5} textAnchor="middle" className="da-txt-amber">
        &apos; OR 1=1 --
      </text>

      {/* Separate channels into DB */}
      <line x1={122} y1={59} x2={150} y2={59} className="da-stroke-blue da-anim-dash" />
      <line x1={122} y1={136} x2={150} y2={136} className="da-stroke-amber da-anim-dash" />

      {/* DB Engine with barrier */}
      <rect x={152} y={36} width={72} height={124} rx={7} className="da-plate-hi" />
      <text x={188} y={58} fontSize={8} textAnchor="middle" className="da-txt-blue">
        AST PLAN
      </text>
      <text x={188} y={71} fontSize={7.5} textAnchor="middle">
        LOCKED
      </text>
      <line x1={160} y1={96} x2={216} y2={96} className="da-hl-hi" />
      <text x={188} y={124} fontSize={8} textAnchor="middle" className="da-txt-amber">
        LITERAL
      </text>
      <text x={188} y={137} fontSize={7.5} textAnchor="middle">
        PLAIN TEXT
      </text>

      {/* Safe Execution output */}
      <line x1={224} y1={96} x2={242} y2={96} className="da-stroke-emerald da-anim-dash" />
      <rect x={244} y={66} width={58} height={62} rx={6} className="da-plate" />
      <text x={273} y={89} fontSize={8} textAnchor="middle" className="da-label-ink">
        SAFE
      </text>
      <rect x={251} y={98} width={44} height={20} rx={4} className="da-fill-emerald" />
      <text x={273} y={111} fontSize={7.5} textAnchor="middle" className="da-txt-emerald">
        0 SQLi
      </text>

      <text x={160} y={182} fontSize={8} textAnchor="middle" className="da-label-zh">
        恶意语句降级为普通字符串，永不改变查询语法树
      </text>
    </g>
  ),

  "xss-output-escaping": () => (
    <g>
      <text x={160} y={22} fontSize={8.5} textAnchor="middle">
        CONTEXT-AWARE OUTPUT ENCODING
      </text>

      {/* Raw Untrusted Input */}
      <rect x={16} y={62} width={84} height={68} rx={6} className="da-plate" />
      <text x={58} y={82} fontSize={8} textAnchor="middle" className="da-label-ink">
        RAW INPUT
      </text>
      <rect x={24} y={94} width={68} height={22} rx={4} className="da-fill-rose da-anim-pulse" />
      <text x={58} y={108} fontSize={8} textAnchor="middle" className="da-txt-rose">
        &lt;script&gt;
      </text>

      {/* Incoming dashed arrow */}
      <line x1={100} y1={96} x2={122} y2={96} className="da-stroke-rose da-anim-dash" />
      <path d="M 117 92 L 123 96 L 117 100" className="da-stroke-rose" />

      {/* Encoder Gate */}
      <rect x={124} y={44} width={72} height={104} rx={7} className="da-plate-hi" />
      <text x={160} y={64} fontSize={8} textAnchor="middle" className="da-label-ink">
        ENCODER
      </text>
      <rect x={134} y={76} width={52} height={10} rx={3} className="da-fill-blue da-anim-ping-y" />
      <text x={160} y={128} fontSize={7.5} textAnchor="middle" className="da-txt-blue">
        HTML ESCAPE
      </text>
      <text x={160} y={140} fontSize={7.5} textAnchor="middle">
        + CSP
      </text>

      {/* Outgoing safe dashed arrow */}
      <line x1={196} y1={96} x2={218} y2={96} className="da-stroke-emerald da-anim-dash" />
      <path d="M 213 92 L 219 96 L 213 100" className="da-stroke-emerald" />

      {/* Safe DOM output */}
      <rect x={220} y={62} width={84} height={68} rx={6} className="da-plate" />
      <text x={262} y={82} fontSize={8} textAnchor="middle" className="da-label-ink">
        SAFE DOM
      </text>
      <rect x={226} y={94} width={72} height={22} rx={4} className="da-fill-emerald" />
      <text x={262} y={108} fontSize={7} textAnchor="middle" className="da-txt-emerald">
        &amp;lt;script&amp;gt;
      </text>

      <text x={160} y={176} fontSize={8} textAnchor="middle" className="da-label-zh">
        恶意标签经转义闸门化为无害纯文本，彻底阻断脚本执行
      </text>
    </g>
  ),

  "csrf-token-protection": () => (
    <g>
      <text x={24} y={22} fontSize={8.5} className="da-label-ink">
        ORIGIN + CSRF TOKEN VERIFICATION
      </text>

      {/* Forged cross-site POST */}
      <rect x={18} y={40} width={86} height={50} rx={6} className="da-plate" />
      <text x={61} y={59} fontSize={8} textAnchor="middle" className="da-txt-rose">
        EVIL SITE
      </text>
      <text x={61} y={76} fontSize={7.5} textAnchor="middle">
        POST · NO TOKEN
      </text>

      <line x1={104} y1={65} x2={188} y2={65} className="da-stroke-rose da-anim-dash" />
      <line x1={194} y1={46} x2={194} y2={84} className="da-stroke-rose" />
      <rect x={130} y={45} width={52} height={15} rx={3} className="da-fill-rose da-anim-blink" />
      <text x={156} y={55} fontSize={7.5} textAnchor="middle" className="da-txt-rose">
        FORGED
      </text>

      {/* Valid same-origin POST */}
      <rect x={18} y={114} width={86} height={52} rx={6} className="da-plate-hi" />
      <text x={61} y={133} fontSize={8} textAnchor="middle" className="da-label-ink">
        TRUSTED APP
      </text>
      <rect x={26} y={142} width={70} height={16} rx={4} className="da-fill-blue" />
      <text x={61} y={153} fontSize={7.5} textAnchor="middle" className="da-txt-blue">
        X-CSRF-Token
      </text>

      <line x1={104} y1={140} x2={204} y2={140} className="da-stroke-emerald da-anim-dash" />
      <path d="M 199 136 L 205 140 L 199 144" className="da-stroke-emerald" />

      {/* Server verification gate */}
      <rect x={208} y={38} width={94} height={130} rx={7} className="da-plate-hi" />
      <text x={255} y={55} fontSize={8} textAnchor="middle" className="da-label-ink">
        SERVER GATE
      </text>

      <rect x={220} y={64} width={70} height={22} rx={4} className="da-fill-rose da-anim-blink" />
      <text x={255} y={78} fontSize={8} textAnchor="middle" className="da-txt-rose">
        403 DENY
      </text>

      <line x1={220} y1={104} x2={290} y2={104} className="da-hl-lo" />

      <rect x={220} y={126} width={70} height={24} rx={4} className="da-fill-emerald da-anim-pulse" />
      <text x={255} y={141} fontSize={8} textAnchor="middle" className="da-txt-emerald">
        200 ALLOW
      </text>

      <text x={160} y={187} fontSize={8} textAnchor="middle" className="da-label-zh">
        校验同源与随机票据，跨站伪造请求一律 403 拦截
      </text>
    </g>
  ),

  "least-privilege": () => (
    <g>
      <text x={24} y={22} fontSize={8.5} className="da-label-ink">
        DEFAULT DENY · 最小权限矩阵
      </text>

      {/* Service principal */}
      <rect x={20} y={66} width={74} height={68} rx={7} className="da-plate-hi" />
      <text x={57} y={90} fontSize={8} textAnchor="middle" className="da-label-ink">
        SERVICE
      </text>
      <rect x={28} y={102} width={58} height={18} rx={4} className="da-fill-blue" />
      <text x={57} y={114} fontSize={7.5} textAnchor="middle" className="da-txt-blue">
        REPORT-RO
      </text>

      {/* Single granted connection */}
      <path d="M 94 92 L 116 54 L 130 54" className="da-stroke-emerald da-anim-dash" />
      <path d="M 125 50 L 131 54 L 125 58" className="da-stroke-emerald" />

      {/* Scope Matrix */}
      <rect x={134} y={32} width={166} height={140} rx={7} className="da-plate" />

      {/* Row 1: Granted */}
      <rect x={144} y={42} width={146} height={24} rx={4} className="da-fill-emerald da-anim-pulse" />
      <text x={154} y={57} fontSize={8} className="da-txt-emerald">
        read:order
      </text>
      <text x={280} y={57} fontSize={7.5} textAnchor="end" className="da-txt-emerald">
        GRANTED ✓
      </text>

      {/* Row 2: Locked */}
      <rect x={144} y={74} width={146} height={24} rx={4} className="da-subtle" />
      <text x={154} y={89} fontSize={8}>
        write:order
      </text>
      <text x={280} y={89} fontSize={7.5} textAnchor="end">
        LOCKED
      </text>

      {/* Row 3: Locked */}
      <rect x={144} y={106} width={146} height={24} rx={4} className="da-fill-rose" />
      <text x={154} y={121} fontSize={8} className="da-txt-rose">
        drop:table
      </text>
      <text x={280} y={121} fontSize={7.5} textAnchor="end" className="da-txt-rose">
        DENIED ✕
      </text>

      {/* Row 4: Locked */}
      <rect x={144} y={138} width={146} height={24} rx={4} className="da-fill-rose" />
      <text x={154} y={153} fontSize={8} className="da-txt-rose">
        admin:*
      </text>
      <text x={280} y={153} fontSize={7.5} textAnchor="end" className="da-txt-rose">
        DENIED ✕
      </text>

      <text x={160} y={189} fontSize={8} textAnchor="middle" className="da-label-zh">
        仅授必需只读 Scope，高危与管理权限默认锁定
      </text>
    </g>
  ),

  "rbac-authorization": () => (
    <g>
      {/* Column headers */}
      <text x={52} y={24} fontSize={8.5} textAnchor="middle" className="da-label-ink">
        USER
      </text>
      <text x={156} y={24} fontSize={8.5} textAnchor="middle" className="da-label-ink">
        ROLE
      </text>
      <text x={264} y={24} fontSize={8.5} textAnchor="middle" className="da-label-ink">
        PERMISSION
      </text>

      {/* Inactive edges */}
      <line x1={84} y1={134} x2={122} y2={134} className="da-hl-lo" />
      <line x1={190} y1={134} x2={226} y2={58} className="da-hl-lo" />

      {/* Active RBAC path edges */}
      <line x1={84} y1={68} x2={122} y2={68} className="da-stroke-violet da-anim-dash" />
      <path d="M 190 68 L 226 58" className="da-stroke-emerald da-anim-dash" />
      <path d="M 190 74 L 226 102" className="da-stroke-emerald da-anim-dash da-delay-1" />

      {/* Column 1: Users */}
      <rect x={20} y={48} width={64} height={40} rx={6} className="da-plate-hi" />
      <circle cx={34} cy={68} r={4} className="da-fill-blue da-anim-pulse" />
      <text x={58} y={71} fontSize={8.5} textAnchor="middle" className="da-label-ink">
        Alice
      </text>

      <rect x={20} y={114} width={64} height={40} rx={6} className="da-plate" />
      <text x={52} y={137} fontSize={8.5} textAnchor="middle">
        Guest
      </text>

      {/* Column 2: Roles */}
      <rect x={122} y={48} width={68} height={40} rx={6} className="da-plate-hi" />
      <rect x={131} y={59} width={50} height={18} rx={4} className="da-fill-violet da-anim-pulse" />
      <text x={156} y={71} fontSize={8} textAnchor="middle" className="da-txt-violet">
        Editor
      </text>

      <rect x={122} y={114} width={68} height={40} rx={6} className="da-plate" />
      <text x={156} y={137} fontSize={8} textAnchor="middle">
        Viewer
      </text>

      {/* Column 3: Permissions */}
      <rect x={228} y={42} width={72} height={30} rx={5} className="da-fill-emerald" />
      <text x={264} y={60} fontSize={8} textAnchor="middle" className="da-txt-emerald">
        doc:read ✓
      </text>

      <rect x={228} y={86} width={72} height={30} rx={5} className="da-fill-emerald da-anim-pulse" />
      <text x={264} y={104} fontSize={8} textAnchor="middle" className="da-txt-emerald">
        doc:edit ✓
      </text>

      <rect x={228} y={130} width={72} height={30} rx={5} className="da-subtle" />
      <text x={264} y={148} fontSize={8} textAnchor="middle">
        sys:admin
      </text>

      <text x={160} y={184} fontSize={8} textAnchor="middle" className="da-label-zh">
        用户 → 角色 → 权限三层解耦，统一鉴权清晰可控
      </text>
    </g>
  ),

  "dual-token-auth": () => (
    <g>
      <text x={160} y={21} fontSize={8.5} textAnchor="middle">
        SHORT ACCESS + SILENT REFRESH ROTATION
      </text>

      {/* Client */}
      <rect x={18} y={64} width={62} height={74} rx={7} className="da-plate-hi" />
      <text x={49} y={97} fontSize={8.5} textAnchor="middle" className="da-label-ink">
        CLIENT
      </text>
      <text x={49} y={112} fontSize={7.5} textAnchor="middle" className="da-label-zh">
        前端应用
      </text>

      {/* Top lane: Access Token -> API */}
      <path d="M 80 82 L 116 56 L 220 56" className="da-stroke-blue da-anim-dash" />
      <path d="M 214 52 L 221 56 L 214 60" className="da-stroke-blue" />
      <rect x={116} y={36} width={86} height={18} rx={4} className="da-fill-blue da-anim-step-1" />
      <text x={159} y={48} fontSize={7.5} textAnchor="middle" className="da-txt-blue">
        ACCESS · 15m
      </text>

      {/* API Server */}
      <rect x={224} y={36} width={78} height={46} rx={6} className="da-plate" />
      <text x={263} y={56} fontSize={8.5} textAnchor="middle" className="da-label-ink">
        API
      </text>
      <text x={263} y={71} fontSize={7.5} textAnchor="middle" className="da-txt-blue">
        FAST VERIFY
      </text>

      {/* Bottom lane: Refresh Token -> Auth Center */}
      <path d="M 80 120 L 116 138 L 220 138" className="da-stroke-emerald da-anim-dash" />
      <path d="M 214 134 L 221 138 L 214 142" className="da-stroke-emerald" />
      <rect
        x={114}
        y={116}
        width={90}
        height={18}
        rx={4}
        className="da-fill-emerald da-anim-step-2"
      />
      <text x={159} y={128} fontSize={7.5} textAnchor="middle" className="da-txt-emerald">
        REFRESH · 7d
      </text>

      {/* Silent renew return arrow */}
      <path
        d="M 220 156 L 106 156 L 74 138"
        className="da-stroke-violet da-anim-dash-rev"
      />
      <rect
        x={124}
        y={148}
        width={72}
        height={16}
        rx={4}
        className="da-fill-violet da-anim-step-3"
      />
      <text x={160} y={159} fontSize={7.5} textAnchor="middle" className="da-txt-violet">
        NEW PAIR ↻
      </text>

      {/* Auth Server */}
      <rect x={224} y={120} width={78} height={48} rx={6} className="da-plate" />
      <text x={263} y={140} fontSize={8.5} textAnchor="middle" className="da-label-ink">
        AUTH
      </text>
      <text x={263} y={155} fontSize={7.5} textAnchor="middle" className="da-txt-emerald">
        ROTATE / REVOKE
      </text>

      <text x={160} y={188} fontSize={8} textAnchor="middle" className="da-label-zh">
        短效令牌高频调用，过期凭 HttpOnly 刷新令牌无感换新
      </text>
    </g>
  ),

  "env-secrets-isolation": () => (
    <g>
      <text x={160} y={20} fontSize={8.5} textAnchor="middle">
        12-FACTOR SECRETS ISOLATION
      </text>

      {/* Clean Git Repo */}
      <rect x={20} y={36} width={112} height={128} rx={7} className="da-plate" />
      <text x={76} y={54} fontSize={8.5} textAnchor="middle" className="da-label-ink">
        GIT REPO
      </text>
      <rect x={32} y={64} width={88} height={20} rx={4} className="da-subtle" />
      <text x={76} y={77} fontSize={7.5} textAnchor="middle">
        src/app.ts
      </text>
      <rect x={32} y={90} width={88} height={20} rx={4} className="da-subtle" />
      <text x={76} y={103} fontSize={7.5} textAnchor="middle">
        .env.example
      </text>
      <rect x={32} y={124} width={88} height={24} rx={5} className="da-fill-emerald da-anim-pulse" />
      <text x={76} y={139} fontSize={8} textAnchor="middle" className="da-txt-emerald">
        0 SECRETS ✓
      </text>

      {/* Strict boundary wall */}
      <line x1={158} y1={32} x2={158} y2={166} className="da-stroke-rose" strokeDasharray="4 4" />
      <rect x={136} y={88} width={44} height={22} rx={4} className="da-fill-rose" />
      <text x={158} y={102} fontSize={7.5} textAnchor="middle" className="da-txt-rose">
        WALL
      </text>

      {/* Runtime Vault / Env injection */}
      <rect x={186} y={36} width={114} height={74} rx={7} className="da-plate-hi" />
      <text x={243} y={53} fontSize={8} textAnchor="middle" className="da-label-ink">
        .ENV / VAULT
      </text>
      <rect x={198} y={62} width={90} height={16} rx={4} className="da-fill-amber" />
      <text x={243} y={73} fontSize={7.5} textAnchor="middle" className="da-txt-amber">
        DB_PASS=***
      </text>
      <rect x={198} y={84} width={90} height={16} rx={4} className="da-fill-amber" />
      <text x={243} y={95} fontSize={7.5} textAnchor="middle" className="da-txt-amber">
        API_KEY=***
      </text>

      {/* Runtime injection arrow */}
      <line x1={243} y1={110} x2={243} y2={132} className="da-stroke-blue da-anim-dash" />
      <path d="M 239 127 L 243 133 L 247 127" className="da-stroke-blue" />

      {/* Runtime Container */}
      <rect x={186} y={134} width={114} height={30} rx={6} className="da-fill-blue" />
      <text x={243} y={152} fontSize={8} textAnchor="middle" className="da-txt-blue">
        RUNTIME INJECT
      </text>

      <text x={160} y={185} fontSize={8} textAnchor="middle" className="da-label-zh">
        代码仓零明文密钥，敏感配置仅在运行时安全注入
      </text>
    </g>
  ),

  "data-masking-encryption": () => (
    <g>
      <text x={160} y={21} fontSize={8.5} textAnchor="middle">
        PII MASKING &amp; AT-REST ENCRYPTION
      </text>

      {/* Raw PII */}
      <rect x={16} y={64} width={86} height={68} rx={6} className="da-plate" />
      <text x={59} y={84} fontSize={8} textAnchor="middle" className="da-label-ink">
        RAW PII
      </text>
      <rect x={22} y={95} width={74} height={22} rx={4} className="da-fill-rose" />
      <text x={59} y={109} fontSize={7.5} textAnchor="middle" className="da-txt-rose">
        13812345678
      </text>

      <line x1={102} y1={98} x2={124} y2={98} className="da-stroke-rose da-anim-dash" />

      {/* Mask & Crypto Filter */}
      <rect x={126} y={60} width={54} height={76} rx={7} className="da-plate-hi" />
      <circle cx={153} cy={88} r={11} className="da-fill-violet da-anim-scale" />
      <text x={153} y={91} fontSize={8} textAnchor="middle" className="da-txt-violet">
        ***
      </text>
      <text x={153} y={120} fontSize={7.5} textAnchor="middle" className="da-label-ink">
        FILTER
      </text>

      {/* Upper output: Masked UI/Logs */}
      <path d="M 180 84 L 204 58" className="da-stroke-emerald da-anim-dash" />
      <rect x={206} y={34} width={96} height={54} rx={6} className="da-plate" />
      <text x={254} y={51} fontSize={8} textAnchor="middle" className="da-label-ink">
        UI / LOGS
      </text>
      <rect x={216} y={59} width={76} height={20} rx={4} className="da-fill-emerald da-anim-pulse" />
      <text x={254} y={72} fontSize={8} textAnchor="middle" className="da-txt-emerald">
        138****5678
      </text>

      {/* Lower output: Encrypted DB */}
      <path d="M 180 112 L 204 138" className="da-stroke-blue da-anim-dash da-delay-1" />
      <rect x={206} y={110} width={96} height={54} rx={6} className="da-plate" />
      <text x={254} y={127} fontSize={8} textAnchor="middle" className="da-label-ink">
        DB AT REST
      </text>
      <rect x={216} y={135} width={76} height={20} rx={4} className="da-fill-blue" />
      <text x={254} y={148} fontSize={7.5} textAnchor="middle" className="da-txt-blue">
        AES-256-GCM
      </text>

      <text x={160} y={185} fontSize={8} textAnchor="middle" className="da-label-zh">
        展示与日志默认打码，落库采用认证加密存储
      </text>
    </g>
  ),

  "salted-password-hashing": () => (
    <g>
      <text x={160} y={21} fontSize={8.5} textAnchor="middle">
        ONE-WAY ADAPTIVE PASSWORD HASHING
      </text>

      {/* Password input */}
      <rect x={18} y={40} width={82} height={42} rx={6} className="da-plate" />
      <text x={59} y={56} fontSize={7.5} textAnchor="middle">
        PASSWORD
      </text>
      <text x={59} y={72} fontSize={8.5} textAnchor="middle" className="da-label-ink">
        p@ssw0rd
      </text>

      {/* Unique Random Salt */}
      <rect x={18} y={114} width={82} height={44} rx={6} className="da-plate" />
      <text x={59} y={130} fontSize={7.5} textAnchor="middle">
        UNIQUE SALT
      </text>
      <rect x={26} y={136} width={66} height={16} rx={4} className="da-fill-amber da-anim-pulse" />
      <text x={59} y={147} fontSize={7.5} textAnchor="middle" className="da-txt-amber">
        9f4a2c8e
      </text>

      {/* Converging arrows into Argon2 funnel */}
      <path d="M 100 61 L 126 84" className="da-stroke-blue da-anim-dash" />
      <path d="M 100 136 L 126 114" className="da-stroke-amber da-anim-dash" />

      {/* One-way Argon2 funnel */}
      <polygon points="128,50 202,74 202,124 128,148" className="da-plate-hi" />
      <text x={162} y={93} fontSize={8.5} textAnchor="middle" className="da-txt-violet">
        Argon2id
      </text>
      <text x={162} y={108} fontSize={7} textAnchor="middle">
        ONE-WAY →
      </text>

      {/* Output arrow */}
      <line x1={202} y1={99} x2={220} y2={99} className="da-stroke-emerald da-anim-dash" />
      <path d="M 215 95 L 221 99 L 215 103" className="da-stroke-emerald" />

      {/* Irreversible Digest */}
      <rect x={222} y={62} width={80} height={74} rx={6} className="da-plate" />
      <text x={262} y={81} fontSize={8} textAnchor="middle" className="da-label-ink">
        DIGEST
      </text>
      <rect x={229} y={90} width={66} height={20} rx={4} className="da-fill-emerald da-anim-pulse" />
      <text x={262} y={103} fontSize={7} textAnchor="middle" className="da-txt-emerald">
        $argon2id$..
      </text>
      <text x={262} y={125} fontSize={7} textAnchor="middle">
        NO REVERSE
      </text>

      <text x={160} y={182} fontSize={8} textAnchor="middle" className="da-label-zh">
        每户独立随机盐 + 内存硬慢哈希，拖库也无法还原明文
      </text>
    </g>
  ),

  "server-side-validation": () => (
    <g>
      <text x={60} y={22} fontSize={8} textAnchor="middle">
        UNTRUSTED CLIENT
      </text>
      <text x={234} y={22} fontSize={8} textAnchor="middle" className="da-label-ink">
        AUTHORITATIVE SERVER
      </text>

      {/* Tampered client request */}
      <rect x={18} y={48} width={86} height={106} rx={6} className="da-plate" />
      <text x={61} y={68} fontSize={8} textAnchor="middle" className="da-label-ink">
        POST /order
      </text>
      <rect x={26} y={78} width={70} height={20} rx={4} className="da-subtle" />
      <text x={61} y={91} fontSize={7.5} textAnchor="middle">
        sku: #1042
      </text>
      <rect x={26} y={106} width={70} height={22} rx={4} className="da-fill-rose da-anim-blink" />
      <text x={61} y={120} fontSize={8} textAnchor="middle" className="da-txt-rose">
        price: $1 !
      </text>
      <text x={61} y={144} fontSize={7} textAnchor="middle" className="da-txt-rose">
        TAMPERED
      </text>

      {/* Crossing Trust Boundary */}
      <line x1={104} y1={100} x2={164} y2={100} className="da-stroke-amber da-anim-dash" />
      <path d="M 159 96 L 165 100 L 159 104" className="da-stroke-amber" />
      <line x1={136} y1={32} x2={136} y2={168} className="da-stroke-amber" strokeDasharray="4 4" />
      <rect x={112} y={40} width={48} height={16} rx={4} className="da-fill-amber" />
      <text x={136} y={51} fontSize={7} textAnchor="middle" className="da-txt-amber">
        BOUNDARY
      </text>

      {/* Authoritative Server recalculation */}
      <rect x={166} y={42} width={136} height={118} rx={7} className="da-plate-hi" />
      <rect x={178} y={54} width={112} height={20} rx={4} className="da-fill-rose" />
      <text x={234} y={67} fontSize={7.5} textAnchor="middle" className="da-txt-rose">
        IGNORE CLIENT $1 ✕
      </text>

      <line x1={234} y1={74} x2={234} y2={92} className="da-stroke-blue da-anim-dash" />

      <rect x={178} y={94} width={112} height={20} rx={4} className="da-fill-blue" />
      <text x={234} y={107} fontSize={7.5} textAnchor="middle" className="da-txt-blue">
        LOOKUP DB SKU #1042
      </text>

      <line x1={234} y1={114} x2={234} y2={126} className="da-stroke-emerald da-anim-dash" />

      <rect x={178} y={128} width={112} height={22} rx={4} className="da-fill-emerald da-anim-pulse" />
      <text x={234} y={142} fontSize={8.5} textAnchor="middle" className="da-txt-emerald">
        RECALC: $99 ✓
      </text>

      <text x={160} y={185} fontSize={8} textAnchor="middle" className="da-label-zh">
        永不信任客户端金额，越过信任边界后由服务端权威重算
      </text>
    </g>
  )
};
