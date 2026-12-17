import type { ReactElement } from "react";

export const CAT01_ILLUSTRATIONS: Record<string, () => ReactElement> = {
  "single-responsibility": () => (
    <g>
      {/* Left bloated god module */}
      <rect x={20} y={42} width={82} height={106} rx={8} className="da-plate" />
      <text x={61} y={58} fontSize={9} textAnchor="middle" className="da-label-ink">
        GOD CLASS
      </text>
      <rect x={30} y={68} width={62} height={20} rx={4} className="da-fill-blue" />
      <text x={61} y={81} fontSize={8.5} textAnchor="middle" className="da-txt-blue">
        PRICE
      </text>
      <rect x={30} y={93} width={62} height={20} rx={4} className="da-fill-emerald" />
      <text x={61} y={106} fontSize={8.5} textAnchor="middle" className="da-txt-emerald">
        SQL
      </text>
      <rect x={30} y={118} width={62} height={20} rx={4} className="da-fill-amber" />
      <text x={61} y={131} fontSize={8.5} textAnchor="middle" className="da-txt-amber">
        PDF
      </text>

      {/* Split fan-out tracks */}
      <path d="M102 95 H132 L176 46" className="da-hl-edge da-anim-dash" />
      <path d="M102 95 H176" className="da-hl-hi da-anim-dash" />
      <path d="M102 95 H132 L176 144" className="da-hl-edge da-anim-dash" />
      <circle cx={132} cy={95} r={4} className="da-fill-marker da-anim-scale" />

      {/* Right 3 focused single-actor modules */}
      <g className="da-anim-step-1">
        <rect x={178} y={28} width={122} height={36} rx={7} className="da-plate-hi" />
        <rect x={186} y={36} width={48} height={20} rx={4} className="da-fill-blue" />
        <text x={210} y={49} fontSize={8.5} textAnchor="middle" className="da-txt-blue">
          PRICE
        </text>
        <text x={267} y={49} fontSize={8.5} textAnchor="middle">
          FINANCE
        </text>
      </g>

      <g className="da-anim-step-2">
        <rect x={178} y={77} width={122} height={36} rx={7} className="da-plate-hi" />
        <rect x={186} y={85} width={48} height={20} rx={4} className="da-fill-emerald" />
        <text x={210} y={98} fontSize={8.5} textAnchor="middle" className="da-txt-emerald">
          REPO
        </text>
        <text x={267} y={98} fontSize={8.5} textAnchor="middle">
          DBA
        </text>
      </g>

      <g className="da-anim-step-3">
        <rect x={178} y={126} width={122} height={36} rx={7} className="da-plate-hi" />
        <rect x={186} y={134} width={48} height={20} rx={4} className="da-fill-amber" />
        <text x={210} y={147} fontSize={8.5} textAnchor="middle" className="da-txt-amber">
          EXPORT
        </text>
        <text x={267} y={147} fontSize={8.5} textAnchor="middle">
          OPS
        </text>
      </g>

      <text x={160} y={180} fontSize={8.5} textAnchor="middle">
        1 MODULE · 1 REASON TO CHANGE
      </text>
    </g>
  ),

  "separation-of-concerns": () => (
    <g>
      {/* Layer 1: Presentation */}
      <rect x={58} y={24} width={204} height={38} rx={7} className="da-plate-hi" />
      <rect x={68} y={33} width={46} height={20} rx={4} className="da-fill-blue" />
      <text x={91} y={46} fontSize={9} textAnchor="middle" className="da-txt-blue">
        UI
      </text>
      <text x={190} y={46} fontSize={9.5} textAnchor="middle" className="da-label-ink">
        PRESENTATION
      </text>

      {/* Layer 2: Domain */}
      <rect x={58} y={81} width={204} height={38} rx={7} className="da-plate-hi" />
      <rect x={68} y={90} width={46} height={20} rx={4} className="da-fill-emerald" />
      <text x={91} y={103} fontSize={9} textAnchor="middle" className="da-txt-emerald">
        BIZ
      </text>
      <text x={190} y={103} fontSize={9.5} textAnchor="middle" className="da-label-ink">
        DOMAIN RULES
      </text>

      {/* Layer 3: Data */}
      <rect x={58} y={138} width={204} height={38} rx={7} className="da-plate-hi" />
      <rect x={68} y={147} width={46} height={20} rx={4} className="da-fill-violet" />
      <text x={91} y={160} fontSize={9} textAnchor="middle" className="da-txt-violet">
        DB
      </text>
      <text x={190} y={160} fontSize={9.5} textAnchor="middle" className="da-label-ink">
        DATA ACCESS
      </text>

      {/* Horizontal isolation boundary guides */}
      <line x1={38} y1={71} x2={282} y2={71} className="da-hl-lo" strokeDasharray="3 4" />
      <line x1={38} y1={128} x2={282} y2={128} className="da-hl-lo" strokeDasharray="3 4" />

      {/* Left downward REQ channel */}
      <path d="M36 43 V157" className="da-stroke-blue da-anim-dash" />
      <path d="M32 152 L36 158 L40 152" className="da-stroke-blue" />
      <text x={24} y={103} fontSize={8.5} textAnchor="middle">
        IN
      </text>
      <circle cx={36} cy={62} r={3.5} className="da-fill-marker da-anim-ping-y" />

      {/* Right upward DTO channel */}
      <path d="M284 157 V43" className="da-stroke-emerald da-anim-dash" />
      <path d="M280 48 L284 42 L288 48" className="da-stroke-emerald" />
      <text x={298} y={103} fontSize={8.5} textAnchor="middle">
        OUT
      </text>
    </g>
  ),

  "dependency-injection": () => (
    <g>
      {/* Pluggable Provider 1: REAL */}
      <g className="da-anim-step-1">
        <rect x={22} y={34} width={86} height={46} rx={7} className="da-plate-hi" />
        <rect x={32} y={44} width={66} height={20} rx={4} className="da-fill-blue" />
        <text x={65} y={57} fontSize={9} textAnchor="middle" className="da-txt-blue">
          REAL DB
        </text>
        <text x={65} y={74} fontSize={8} textAnchor="middle">
          PROD
        </text>
      </g>

      {/* Pluggable Provider 2: MOCK */}
      <g className="da-anim-step-2">
        <rect x={22} y={118} width={86} height={46} rx={7} className="da-plate-hi" />
        <rect x={32} y={128} width={66} height={20} rx={4} className="da-fill-emerald" />
        <text x={65} y={141} fontSize={9} textAnchor="middle" className="da-txt-emerald">
          MOCK STUB
        </text>
        <text x={65} y={158} fontSize={8} textAnchor="middle">
          TEST
        </text>
      </g>

      {/* Injection lines converging into socket */}
      <path d="M108 57 H132 V96 H162" className="da-hl-edge da-anim-dash" />
      <path d="M108 141 H132 V104 H162" className="da-hl-edge da-anim-dash" />
      <circle cx={116} cy={100} r={4} className="da-fill-marker da-anim-slide-short" />

      {/* Target Service with DI socket */}
      <rect x={170} y={40} width={128} height={120} rx={9} className="da-plate-hi" />
      <rect x={158} y={82} width={22} height={36} rx={4} className="da-plate" />
      <text x={169} y={103} fontSize={8.5} textAnchor="middle" className="da-label-ink">
        DI
      </text>

      <text x={238} y={66} fontSize={10} textAnchor="middle" className="da-label-ink">
        SERVICE
      </text>
      <line x1={192} y1={78} x2={284} y2={78} className="da-hl-mid" />
      <rect x={196} y={90} width={84} height={24} rx={4} className="da-fill-amber" />
      <text x={238} y={105} fontSize={9} textAnchor="middle" className="da-txt-amber">
        fn(dep)
      </text>
      <circle cx={276} cy={56} r={3.5} className="da-fill-marker da-anim-pulse" />
      <text x={238} y={140} fontSize={8.5} textAnchor="middle">
        ZERO HARDCODED NEW
      </text>
    </g>
  ),

  "high-cohesion-low-coupling": () => (
    <g>
      {/* Module A: High Cohesion cluster */}
      <rect x={22} y={36} width={104} height={116} rx={10} className="da-plate-hi" />
      <text x={74} y={54} fontSize={9} textAnchor="middle" className="da-label-ink">
        MOD A
      </text>
      <path d="M74 74 L50 124 L98 124 Z" className="da-hl-hi" />
      <circle cx={74} cy={74} r={10} className="da-fill-blue da-anim-pulse" />
      <circle cx={50} cy={124} r={10} className="da-fill-blue da-anim-pulse da-delay-1" />
      <circle cx={98} cy={124} r={10} className="da-fill-blue da-anim-pulse da-delay-2" />
      <text x={74} y={77} fontSize={8} textAnchor="middle" className="da-txt-blue">
        A1
      </text>
      <text x={50} y={127} fontSize={8} textAnchor="middle" className="da-txt-blue">
        A2
      </text>
      <text x={98} y={127} fontSize={8} textAnchor="middle" className="da-txt-blue">
        A3
      </text>

      {/* Single thin contract bridge (Low Coupling) */}
      <line x1={126} y1={96} x2={194} y2={96} className="da-hl-hi da-anim-dash" />
      <rect x={138} y={74} width={44} height={16} rx={4} className="da-fill-amber" />
      <text x={160} y={85} fontSize={8} textAnchor="middle" className="da-txt-amber">
        API
      </text>
      <circle cx={136} cy={96} r={3.5} className="da-fill-marker da-anim-slide-short" />

      {/* Module B: High Cohesion cluster */}
      <rect x={194} y={36} width={104} height={116} rx={10} className="da-plate-hi" />
      <text x={246} y={54} fontSize={9} textAnchor="middle" className="da-label-ink">
        MOD B
      </text>
      <path d="M246 74 L222 124 L270 124 Z" className="da-hl-hi" />
      <circle cx={246} cy={74} r={10} className="da-fill-emerald da-anim-pulse" />
      <circle cx={222} cy={124} r={10} className="da-fill-emerald da-anim-pulse da-delay-1" />
      <circle cx={270} cy={124} r={10} className="da-fill-emerald da-anim-pulse da-delay-2" />
      <text x={246} y={77} fontSize={8} textAnchor="middle" className="da-txt-emerald">
        B1
      </text>
      <text x={222} y={127} fontSize={8} textAnchor="middle" className="da-txt-emerald">
        B2
      </text>
      <text x={270} y={127} fontSize={8} textAnchor="middle" className="da-txt-emerald">
        B3
      </text>

      <text x={74} y={172} fontSize={8.5} textAnchor="middle">
        HIGH COHESION
      </text>
      <text x={160} y={172} fontSize={8.5} textAnchor="middle">
        1 WIRE
      </text>
      <text x={246} y={172} fontSize={8.5} textAnchor="middle">
        HIGH COHESION
      </text>
    </g>
  ),

  "program-to-interfaces": () => (
    <g>
      {/* Caller module */}
      <rect x={20} y={66} width={72} height={68} rx={8} className="da-plate" />
      <text x={56} y={96} fontSize={9.5} textAnchor="middle" className="da-label-ink">
        CALLER
      </text>
      <text x={56} y={113} fontSize={8} textAnchor="middle">
        POLICY
      </text>

      {/* Caller depends on Interface */}
      <line x1={92} y1={100} x2={120} y2={100} className="da-hl-hi" />
      <path d="M115 96 L121 100 L115 104" className="da-hl-hi" />

      {/* Central Interface Contract */}
      <rect x={122} y={30} width={66} height={140} rx={8} className="da-plate-hi" />
      <rect x={130} y={40} width={50} height={20} rx={4} className="da-fill-blue" />
      <text x={155} y={53} fontSize={8.5} textAnchor="middle" className="da-txt-blue">
        IFACE
      </text>
      <line x1={132} y1={72} x2={178} y2={72} className="da-hl-mid" />
      <text x={155} y={92} fontSize={8.5} textAnchor="middle" className="da-label-ink">
        put()
      </text>
      <text x={155} y={110} fontSize={8.5} textAnchor="middle" className="da-label-ink">
        get()
      </text>
      <text x={155} y={128} fontSize={8.5} textAnchor="middle">
        del()
      </text>
      <circle cx={155} cy={152} r={3.5} className="da-fill-marker da-anim-pulse" />

      {/* Concrete implementations pointing INWARD to Interface (DIP) */}
      <g className="da-anim-step-1">
        <path d="M224 48 H191" className="da-stroke-blue da-anim-dash" />
        <path d="M196 44 L190 48 L196 52" className="da-stroke-blue" />
        <rect x={226} y={32} width={72} height={32} rx={6} className="da-plate" />
        <rect x={234} y={38} width={56} height={20} rx={4} className="da-fill-blue" />
        <text x={262} y={51} fontSize={8.5} textAnchor="middle" className="da-txt-blue">
          AWS S3
        </text>
      </g>

      <g className="da-anim-step-2">
        <path d="M224 100 H191" className="da-stroke-emerald da-anim-dash" />
        <path d="M196 96 L190 100 L196 104" className="da-stroke-emerald" />
        <rect x={226} y={84} width={72} height={32} rx={6} className="da-plate" />
        <rect x={234} y={90} width={56} height={20} rx={4} className="da-fill-emerald" />
        <text x={262} y={103} fontSize={8.5} textAnchor="middle" className="da-txt-emerald">
          MINIO
        </text>
      </g>

      <g className="da-anim-step-3">
        <path d="M224 152 H191" className="da-stroke-amber da-anim-dash" />
        <path d="M196 148 L190 152 L196 156" className="da-stroke-amber" />
        <rect x={226} y={136} width={72} height={32} rx={6} className="da-plate" />
        <rect x={234} y={142} width={56} height={20} rx={4} className="da-fill-amber" />
        <text x={262} y={155} fontSize={8.5} textAnchor="middle" className="da-txt-amber">
          DISK
        </text>
      </g>
    </g>
  ),

  "clean-architecture": () => (
    <g>
      {/* Concentric rings */}
      <circle cx={160} cy={100} r={80} className="da-hl-lo" strokeDasharray="4 4" />
      <circle cx={160} cy={100} r={54} className="da-hl-edge" />
      <circle cx={160} cy={100} r={32} className="da-plate-hi" />
      <circle cx={160} cy={100} r={22} className="da-fill-blue" />
      <circle cx={160} cy={100} r={32} className="da-stroke-marker da-anim-ring" />

      <text x={160} y={98} fontSize={9.5} textAnchor="middle" className="da-txt-blue">
        CORE
      </text>
      <text x={160} y={110} fontSize={7.5} textAnchor="middle" className="da-txt-blue">
        DOMAIN
      </text>

      <text x={160} y={58} fontSize={8} textAnchor="middle">
        USE CASES
      </text>
      <text x={160} y={148} fontSize={8} textAnchor="middle">
        ADAPTERS
      </text>

      {/* Outer plugins with inward dependency arrows */}
      <rect x={20} y={40} width={48} height={22} rx={5} className="da-plate" />
      <text x={44} y={54} fontSize={8.5} textAnchor="middle" className="da-label-ink">
        WEB
      </text>
      <line x1={68} y1={56} x2={128} y2={84} className="da-stroke-blue da-anim-dash" />
      <path d="M122 86 L129 84 L125 78" className="da-stroke-blue" />

      <rect x={252} y={40} width={48} height={22} rx={5} className="da-plate" />
      <text x={276} y={54} fontSize={8.5} textAnchor="middle" className="da-label-ink">
        DB
      </text>
      <line x1={252} y1={56} x2={192} y2={84} className="da-stroke-emerald da-anim-dash" />
      <path d="M195 78 L191 84 L198 86" className="da-stroke-emerald" />

      <rect x={20} y={138} width={48} height={22} rx={5} className="da-plate" />
      <text x={44} y={152} fontSize={8.5} textAnchor="middle" className="da-label-ink">
        CLI
      </text>
      <line x1={68} y1={144} x2={128} y2={116} className="da-stroke-violet da-anim-dash" />
      <path d="M125 122 L129 116 L122 114" className="da-stroke-violet" />

      <rect x={252} y={138} width={48} height={22} rx={5} className="da-plate" />
      <text x={276} y={152} fontSize={8.5} textAnchor="middle" className="da-label-ink">
        MQ
      </text>
      <line x1={252} y1={144} x2={192} y2={116} className="da-stroke-amber da-anim-dash" />
      <path d="M198 114 L191 116 L195 122" className="da-stroke-amber" />
    </g>
  ),

  "domain-driven-design": () => (
    <g>
      {/* Left Bounded Context */}
      <rect
        x={20}
        y={28}
        width={116}
        height={138}
        rx={10}
        className="da-hl-edge"
        strokeDasharray="4 3"
      />
      <text x={78} y={45} fontSize={8.5} textAnchor="middle" className="da-label-ink">
        INVENTORY BC
      </text>
      <rect x={32} y={56} width={92} height={50} rx={7} className="da-plate-hi" />
      <rect x={42} y={64} width={72} height={20} rx={4} className="da-fill-blue" />
      <text x={78} y={77} fontSize={8.5} textAnchor="middle" className="da-txt-blue">
        AGGREGATE
      </text>
      <text x={78} y={98} fontSize={8} textAnchor="middle">
        SKU · STOCK
      </text>
      <rect x={40} y={118} width={76} height={26} rx={5} className="da-plate" />
      <text x={78} y={134} fontSize={8} textAnchor="middle">
        VO: Warehouse
      </text>

      {/* Explicit Context Map / Event Bridge */}
      <line x1={136} y1={96} x2={184} y2={96} className="da-hl-hi da-anim-dash" />
      <rect x={141} y={72} width={38} height={16} rx={4} className="da-fill-amber" />
      <text x={160} y={83} fontSize={8} textAnchor="middle" className="da-txt-amber">
        ACL
      </text>
      <circle cx={146} cy={96} r={3.5} className="da-fill-marker da-anim-ping-x" />

      {/* Right Bounded Context */}
      <rect
        x={184}
        y={28}
        width={116}
        height={138}
        rx={10}
        className="da-hl-edge"
        strokeDasharray="4 3"
      />
      <text x={242} y={45} fontSize={8.5} textAnchor="middle" className="da-label-ink">
        BILLING BC
      </text>
      <rect x={196} y={56} width={92} height={50} rx={7} className="da-plate-hi" />
      <rect x={206} y={64} width={72} height={20} rx={4} className="da-fill-emerald" />
      <text x={242} y={77} fontSize={8.5} textAnchor="middle" className="da-txt-emerald">
        AGGREGATE
      </text>
      <text x={242} y={98} fontSize={8} textAnchor="middle">
        ORDER · TAX
      </text>
      <rect x={204} y={118} width={76} height={26} rx={5} className="da-plate" />
      <text x={242} y={134} fontSize={8} textAnchor="middle">
        VO: Money
      </text>

      <text x={160} y={182} fontSize={8} textAnchor="middle">
        UBIQUITOUS LANGUAGE · BOUNDED CONTEXTS
      </text>
    </g>
  ),

  "composition-over-inheritance": () => (
    <g>
      {/* Left: Rigid deep inheritance (dimmed) */}
      <rect x={24} y={32} width={68} height={24} rx={5} className="da-hl-lo" />
      <text x={58} y={47} fontSize={8} textAnchor="middle">
        BASE
      </text>
      <line x1={58} y1={56} x2={58} y2={76} className="da-hl-lo" />
      <rect x={24} y={76} width={68} height={24} rx={5} className="da-hl-lo" />
      <text x={58} y={91} fontSize={8} textAnchor="middle">
        SUB_A
      </text>
      <line x1={58} y1={100} x2={58} y2={120} className="da-hl-lo" />
      <rect x={24} y={120} width={68} height={24} rx={5} className="da-hl-lo" />
      <text x={58} y={135} fontSize={8} textAnchor="middle">
        SUB_AB
      </text>
      <rect x={26} y={154} width={64} height={18} rx={4} className="da-fill-rose" />
      <text x={58} y={166} fontSize={8} textAnchor="middle" className="da-txt-rose">
        × RIGID
      </text>

      {/* Divider */}
      <line x1={110} y1={28} x2={110} y2={172} className="da-hl-lo" strokeDasharray="3 4" />

      {/* Right: Modular composition bricks plugging into chassis */}
      <g className="da-anim-ping-x">
        <rect x={124} y={40} width={52} height={24} rx={5} className="da-fill-blue" />
        <text x={150} y={55} fontSize={8.5} textAnchor="middle" className="da-txt-blue">
          AUTH
        </text>
      </g>
      <g className="da-anim-ping-x da-delay-1">
        <rect x={124} y={84} width={52} height={24} rx={5} className="da-fill-emerald" />
        <text x={150} y={99} fontSize={8.5} textAnchor="middle" className="da-txt-emerald">
          RETRY
        </text>
      </g>
      <g className="da-anim-ping-x da-delay-2">
        <rect x={124} y={128} width={52} height={24} rx={5} className="da-fill-amber" />
        <text x={150} y={143} fontSize={8.5} textAnchor="middle" className="da-txt-amber">
          CACHE
        </text>
      </g>

      {/* Target composed client */}
      <rect x={210} y={32} width={88} height={128} rx={9} className="da-plate-hi" />
      <text x={254} y={52} fontSize={9.5} textAnchor="middle" className="da-label-ink">
        CLIENT
      </text>
      <line x1={222} y1={62} x2={286} y2={62} className="da-hl-mid" />
      <rect x={224} y={72} width={60} height={18} rx={4} className="da-hl-edge" strokeDasharray="3 3" />
      <rect x={224} y={98} width={60} height={18} rx={4} className="da-hl-edge" strokeDasharray="3 3" />
      <rect x={224} y={124} width={60} height={18} rx={4} className="da-hl-edge" strokeDasharray="3 3" />
      <circle cx={284} cy={46} r={3.5} className="da-fill-marker da-anim-pulse" />
      <text x={254} y={176} fontSize={8} textAnchor="middle">
        COMPOSE PARTS
      </text>
    </g>
  ),

  "defensive-programming": () => (
    <g>
      {/* Incoming inputs */}
      <rect x={20} y={46} width={56} height={24} rx={5} className="da-fill-emerald" />
      <text x={48} y={61} fontSize={9} textAnchor="middle" className="da-txt-emerald">
        +100
      </text>

      <rect x={20} y={126} width={56} height={24} rx={5} className="da-fill-rose" />
      <text x={48} y={141} fontSize={9} textAnchor="middle" className="da-txt-rose">
        -50 / Ø
      </text>

      {/* Valid lane flowing straight through shield */}
      <line x1={76} y1={58} x2={212} y2={58} className="da-stroke-emerald da-anim-dash" />
      <path d="M206 54 L213 58 L206 62" className="da-stroke-emerald" />
      <circle cx={96} cy={58} r={4} className="da-fill-marker da-anim-slide" />

      {/* Invalid lane deflected into 400 FAIL */}
      <path d="M76 138 H134 V156 H198" className="da-stroke-rose da-anim-dash" />
      <path d="M192 152 L199 156 L192 160" className="da-stroke-rose" />

      {/* Central Guard / Schema Firewall */}
      <rect x={122} y={26} width={44} height={116} rx={7} className="da-plate-hi" />
      <rect x={128} y={32} width={32} height={18} rx={4} className="da-fill-amber" />
      <text x={144} y={44} fontSize={7.5} textAnchor="middle" className="da-txt-amber">
        GATE
      </text>
      <circle cx={144} cy={58} r={5} className="da-fill-emerald" />
      <text x={144} y={96} fontSize={8} textAnchor="middle" className="da-label-ink">
        CHECK
      </text>
      <line x1={134} y1={116} x2={154} y2={132} className="da-stroke-rose" />
      <line x1={154} y1={116} x2={134} y2={132} className="da-stroke-rose" />

      {/* Protected Core */}
      <rect x={214} y={30} width={86} height={66} rx={8} className="da-plate-hi" />
      <text x={257} y={56} fontSize={9.5} textAnchor="middle" className="da-label-ink">
        CORE
      </text>
      <rect x={228} y={66} width={58} height={18} rx={4} className="da-fill-emerald" />
      <text x={257} y={78} fontSize={8} textAnchor="middle" className="da-txt-emerald">
        SAFE OK
      </text>

      {/* Fast fail reject box */}
      <rect x={202} y={140} width={98} height={32} rx={6} className="da-plate" />
      <rect x={210} y={146} width={82} height={20} rx={4} className="da-fill-rose" />
      <text x={251} y={159} fontSize={8.5} textAnchor="middle" className="da-txt-rose">
        400 FAIL FAST
      </text>
    </g>
  ),

  "early-return": () => (
    <g>
      {/* Entry node */}
      <rect x={44} y={18} width={64} height={22} rx={5} className="da-plate-hi" />
      <text x={76} y={32} fontSize={8.5} textAnchor="middle" className="da-label-ink">
        INPUT
      </text>

      {/* Straight vertical happy-path spine (zero indentation) */}
      <line x1={76} y1={40} x2={76} y2={144} className="da-stroke-emerald da-anim-dash" />
      <path d="M72 139 L76 145 L80 139" className="da-stroke-emerald" />
      <circle cx={76} cy={124} r={4} className="da-fill-marker da-anim-drop" />

      {/* Guard 1 short-circuit */}
      <g className="da-anim-step-1">
        <rect x={44} y={52} width={64} height={22} rx={5} className="da-plate" />
        <text x={76} y={66} fontSize={8.5} textAnchor="middle" className="da-label-ink">
          !AUTH
        </text>
        <line x1={108} y1={63} x2={176} y2={63} className="da-stroke-rose da-anim-dash" />
        <path d="M170 59 L177 63 L170 67" className="da-stroke-rose" />
        <rect x={180} y={51} width={114} height={24} rx={5} className="da-fill-rose" />
        <text x={237} y={66} fontSize={8.5} textAnchor="middle" className="da-txt-rose">
          RETURN 401
        </text>
      </g>

      {/* Guard 2 short-circuit */}
      <g className="da-anim-step-2">
        <rect x={44} y={86} width={64} height={22} rx={5} className="da-plate" />
        <text x={76} y={100} fontSize={8.5} textAnchor="middle" className="da-label-ink">
          !VALID
        </text>
        <line x1={108} y1={97} x2={176} y2={97} className="da-stroke-amber da-anim-dash" />
        <path d="M170 93 L177 97 L170 101" className="da-stroke-amber" />
        <rect x={180} y={85} width={114} height={24} rx={5} className="da-fill-amber" />
        <text x={237} y={100} fontSize={8.5} textAnchor="middle" className="da-txt-amber">
          RETURN 400
        </text>
      </g>

      {/* Happy Path execution */}
      <g className="da-anim-step-3">
        <rect x={36} y={148} width={258} height={32} rx={7} className="da-plate-hi" />
        <rect x={44} y={154} width={68} height={20} rx={4} className="da-fill-emerald" />
        <text x={78} y={167} fontSize={8.5} textAnchor="middle" className="da-txt-emerald">
          EXEC OK
        </text>
        <text x={200} y={167} fontSize={9} textAnchor="middle" className="da-label-ink">
          FLAT HAPPY PATH
        </text>
      </g>
    </g>
  )
};
