import type { ReactElement } from "react";

export const CAT12_ILLUSTRATIONS: Record<string, () => ReactElement> = {
  "plan-before-coding": () => (
    <g>
      {/* Left Plan / Spec checklist */}
      <rect x={22} y={26} width={116} height={148} rx={6} className="da-plate-hi" />
      <rect x={30} y={34} width={100} height={18} rx={3} className="da-fill-violet" />
      <text x={80} y={46} textAnchor="middle" fontSize={8} className="da-txt-violet">
        SPEC / PLAN
      </text>

      {/* Checklist item 1 */}
      <rect x={32} y={64} width={12} height={12} rx={2} className="da-plate" />
      <path d="M 35 70 L 37.5 72.5 L 41.5 67.5" className="da-stroke-emerald da-anim-step-1" />
      <text x={50} y={73} fontSize={7.5} className="da-label-ink">
        1. File list
      </text>

      {/* Checklist item 2 */}
      <rect x={32} y={88} width={12} height={12} rx={2} className="da-plate" />
      <path d="M 35 94 L 37.5 96.5 L 41.5 91.5" className="da-stroke-emerald da-anim-step-2" />
      <text x={50} y={97} fontSize={7.5} className="da-label-ink">
        2. API types
      </text>

      {/* Checklist item 3 */}
      <rect x={32} y={112} width={12} height={12} rx={2} className="da-plate" />
      <path d="M 35 118 L 37.5 120.5 L 41.5 115.5" className="da-stroke-emerald da-anim-step-3" />
      <text x={50} y={121} fontSize={7.5} className="da-label-ink">
        3. Test plan
      </text>

      {/* Approved lock pill */}
      <rect x={30} y={144} width={100} height={20} rx={3} className="da-fill-emerald da-anim-pulse" />
      <text x={80} y={157} textAnchor="middle" fontSize={8} className="da-txt-emerald">
        LOCKED ✓
      </text>

      {/* Gate connector */}
      <text x={158} y={90} textAnchor="middle" fontSize={8}>
        GATE
      </text>
      <path d="M 138 100 H 176" className="da-stroke-violet da-anim-dash" />
      <path d="M 172 96 L 177 100 L 172 104" className="da-stroke-violet" />

      {/* Right Code Execution */}
      <rect x={178} y={26} width={120} height={148} rx={6} className="da-plate" />
      <rect x={186} y={34} width={104} height={18} rx={3} className="da-fill-blue" />
      <text x={238} y={46} textAnchor="middle" fontSize={8} className="da-txt-blue">
        CODE EXEC
      </text>

      <rect x={188} y={66} width={100} height={22} rx={3} className="da-subtle" />
      <text x={196} y={80} fontSize={7.5} className="da-label-ink">
        + types.ts
      </text>

      <rect x={188} y={96} width={100} height={22} rx={3} className="da-subtle" />
      <text x={196} y={110} fontSize={7.5} className="da-label-ink">
        + service.ts
      </text>

      <rect x={188} y={128} width={100} height={28} rx={3} className="da-fill-emerald" />
      <text x={238} y={145} textAnchor="middle" fontSize={8} className="da-txt-emerald">
        CLEAN DIFF ✓
      </text>
    </g>
  ),

  "context-boundary-locking": () => (
    <g>
      {/* Repo boundary */}
      <rect
        x={18}
        y={18}
        width={284}
        height={156}
        rx={6}
        className="da-hl-lo"
        strokeDasharray="4 3"
      />
      <text x={28} y={33} fontSize={8}>
        REPO · 140 FILES
      </text>
      <text x={292} y={33} textAnchor="end" fontSize={8} className="da-txt-violet">
        3 IN SCOPE
      </text>

      {/* Dimmed out-of-scope noise (left) */}
      <g opacity={0.38}>
        <rect x={28} y={50} width={54} height={26} rx={3} className="da-subtle" />
        <text x={55} y={66} textAnchor="middle" fontSize={7.5}>
          legacy
        </text>
        <rect x={28} y={86} width={54} height={26} rx={3} className="da-subtle" />
        <text x={55} y={102} textAnchor="middle" fontSize={7.5}>
          assets
        </text>
        <rect x={28} y={122} width={54} height={26} rx={3} className="da-subtle" />
        <text x={55} y={138} textAnchor="middle" fontSize={7.5}>
          logs
        </text>
      </g>

      {/* Dimmed out-of-scope noise (right) */}
      <g opacity={0.38}>
        <rect x={238} y={50} width={54} height={26} rx={3} className="da-subtle" />
        <text x={265} y={66} textAnchor="middle" fontSize={7.5}>
          scripts
        </text>
        <rect x={238} y={86} width={54} height={26} rx={3} className="da-subtle" />
        <text x={265} y={102} textAnchor="middle" fontSize={7.5}>
          docs
        </text>
        <rect x={238} y={122} width={54} height={26} rx={3} className="da-subtle" />
        <text x={265} y={138} textAnchor="middle" fontSize={7.5}>
          deploy
        </text>
      </g>

      {/* Sharp spotlight scope frame */}
      <rect x={96} y={42} width={128} height={120} rx={6} className="da-plate-hi" />
      <path
        d="M 96 54 V 42 H 108 M 212 42 H 224 V 54 M 96 150 V 162 H 108 M 212 162 H 224 V 150"
        className="da-stroke-violet da-anim-pulse"
      />
      <text x={160} y={58} textAnchor="middle" fontSize={8} className="da-txt-violet">
        SCOPE LOCK
      </text>

      <rect x={106} y={66} width={108} height={24} rx={3} className="da-fill-violet" />
      <text x={160} y={81} textAnchor="middle" fontSize={8} className="da-txt-violet">
        types/atlas.ts
      </text>

      <rect x={106} y={96} width={108} height={24} rx={3} className="da-fill-blue" />
      <text x={160} y={111} textAnchor="middle" fontSize={8} className="da-txt-blue">
        lib/filter.ts
      </text>

      <rect x={106} y={126} width={108} height={24} rx={3} className="da-fill-emerald" />
      <text x={160} y={141} textAnchor="middle" fontSize={8} className="da-txt-emerald">
        filter.test.ts
      </text>

      <text x={160} y={190} textAnchor="middle" fontSize={8}>
        HIGH SIGNAL CONTEXT · ZERO NOISE
      </text>
    </g>
  ),

  "minimal-diff-principle": () => (
    <g>
      {/* File editor card */}
      <rect x={30} y={20} width={260} height={154} rx={6} className="da-plate-hi" />
      <line x1={30} y1={46} x2={290} y2={46} className="da-hl-lo" />
      <text x={44} y={36} fontSize={8.5} className="da-label-ink">
        src/lib/dateParser.ts
      </text>

      {/* Diff counters */}
      <rect x={222} y={26} width={28} height={15} rx={3} className="da-fill-emerald" />
      <text x={236} y={37} textAnchor="middle" fontSize={8} className="da-txt-emerald">
        +2
      </text>
      <rect x={254} y={26} width={28} height={15} rx={3} className="da-fill-rose" />
      <text x={268} y={37} textAnchor="middle" fontSize={8} className="da-txt-rose">
        -1
      </text>

      {/* Untouched lines above */}
      <text x={44} y={64} fontSize={7.5}>
        11
      </text>
      <rect x={64} y={57} width={128} height={7} rx={2} className="da-subtle" />

      <text x={44} y={79} fontSize={7.5}>
        12
      </text>
      <rect x={64} y={72} width={154} height={7} rx={2} className="da-subtle" />

      {/* Surgical diff lines */}
      <rect x={38} y={86} width={244} height={18} rx={3} className="da-fill-rose" />
      <text x={46} y={98} fontSize={8} className="da-txt-rose">
        - const d = new Date(raw);
      </text>

      <rect x={38} y={108} width={244} height={18} rx={3} className="da-fill-emerald da-anim-pulse" />
      <text x={46} y={120} fontSize={8} className="da-txt-emerald">
        + const utc = parseIsoUtc(raw);
      </text>

      <rect
        x={38}
        y={130}
        width={244}
        height={18}
        rx={3}
        className="da-fill-emerald da-anim-pulse da-delay-1"
      />
      <text x={46} y={142} fontSize={8} className="da-txt-emerald">
        + if (!utc) throw new Error(raw);
      </text>

      {/* Untouched line below */}
      <text x={44} y={164} fontSize={7.5}>
        16
      </text>
      <rect x={64} y={157} width={116} height={7} rx={2} className="da-subtle" />

      <text x={160} y={190} textAnchor="middle" fontSize={8}>
        SURGICAL DIFF · SURROUNDING LINES UNTOUCHED
      </text>
    </g>
  ),

  "single-source-of-truth": () => (
    <g>
      {/* Central SSOT Hub */}
      <rect x={22} y={56} width={96} height={88} rx={6} className="da-plate-hi" />
      <rect x={30} y={64} width={80} height={20} rx={3} className="da-fill-violet" />
      <text x={70} y={77} textAnchor="middle" fontSize={9} className="da-txt-violet">
        SSOT
      </text>
      <text x={70} y={106} textAnchor="middle" fontSize={8} className="da-label-ink">
        CONFIG
      </text>
      <text x={70} y={123} textAnchor="middle" fontSize={7.5}>
        SCHEMA · v1
      </text>

      {/* Broadcast port */}
      <circle cx={118} cy={100} r={8} className="da-stroke-violet da-anim-ring" />
      <circle cx={118} cy={100} r={3.5} className="da-fill-violet" />

      {/* Sync wires */}
      <path d="M 122 100 C 158 100, 158 46, 194 46" className="da-stroke-violet da-anim-dash" />
      <path d="M 122 100 H 194" className="da-stroke-blue da-anim-dash" />
      <path d="M 122 100 C 158 100, 158 154, 194 154" className="da-stroke-emerald da-anim-dash" />
      <path d="M 190 42 L 195 46 L 190 50" className="da-stroke-violet" />
      <path d="M 190 96 L 195 100 L 190 104" className="da-stroke-blue" />
      <path d="M 190 150 L 195 154 L 190 158" className="da-stroke-emerald" />

      {/* Consumer 1: UI */}
      <rect x={196} y={26} width={104} height={40} rx={5} className="da-plate" />
      <rect x={202} y={34} width={38} height={24} rx={3} className="da-fill-violet" />
      <text x={221} y={49} textAnchor="middle" fontSize={8} className="da-txt-violet">
        UI
      </text>
      <text x={248} y={49} fontSize={8} className="da-label-ink">
        SYNCED
      </text>

      {/* Consumer 2: API */}
      <rect x={196} y={80} width={104} height={40} rx={5} className="da-plate" />
      <rect x={202} y={88} width={38} height={24} rx={3} className="da-fill-blue" />
      <text x={221} y={103} textAnchor="middle" fontSize={8} className="da-txt-blue">
        API
      </text>
      <text x={248} y={103} fontSize={8} className="da-label-ink">
        SYNCED
      </text>

      {/* Consumer 3: TEST */}
      <rect x={196} y={134} width={104} height={40} rx={5} className="da-plate" />
      <rect x={202} y={142} width={38} height={24} rx={3} className="da-fill-emerald" />
      <text x={221} y={157} textAnchor="middle" fontSize={8} className="da-txt-emerald">
        TEST
      </text>
      <text x={248} y={157} fontSize={8} className="da-label-ink">
        SYNCED
      </text>

      <text x={160} y={191} textAnchor="middle" fontSize={8}>
        ONE SOURCE · ZERO COPY-PASTE DRIFT
      </text>
    </g>
  ),

  "type-contract-first": () => (
    <g>
      {/* Top Type Blueprint */}
      <rect x={28} y={18} width={264} height={62} rx={6} className="da-plate-hi" />
      <rect x={36} y={26} width={114} height={18} rx={3} className="da-fill-violet" />
      <text x={93} y={38} textAnchor="middle" fontSize={8} className="da-txt-violet">
        interface Schema
      </text>
      <rect x={210} y={26} width={74} height={18} rx={3} className="da-fill-emerald da-anim-pulse" />
      <text x={247} y={38} textAnchor="middle" fontSize={7.5} className="da-txt-emerald">
        TSC STRICT
      </text>
      <text x={160} y={64} textAnchor="middle" fontSize={8} className="da-label-ink">
        id: string · state: &apos;ok&apos; | &apos;err&apos;
      </text>

      {/* Downward constraint lines */}
      <path d="M 70 80 V 116" className="da-stroke-violet da-anim-dash" />
      <path d="M 66 112 L 70 117 L 74 112" className="da-stroke-violet" />

      <path d="M 160 80 V 116" className="da-stroke-violet da-anim-dash" />
      <path d="M 156 112 L 160 117 L 164 112" className="da-stroke-violet" />

      <path d="M 250 80 V 116" className="da-stroke-violet da-anim-dash" />
      <path d="M 246 112 L 250 117 L 254 112" className="da-stroke-violet" />

      {/* Constrained Implementation Blocks */}
      <rect x={28} y={118} width={84} height={54} rx={5} className="da-plate" />
      <rect x={35} y={125} width={70} height={16} rx={2} className="da-fill-blue" />
      <text x={70} y={136} textAnchor="middle" fontSize={8} className="da-txt-blue">
        PARSER
      </text>
      <text x={70} y={159} textAnchor="middle" fontSize={8} className="da-txt-emerald da-anim-step-1">
        TYPED ✓
      </text>

      <rect x={118} y={118} width={84} height={54} rx={5} className="da-plate" />
      <rect x={125} y={125} width={70} height={16} rx={2} className="da-fill-blue" />
      <text x={160} y={136} textAnchor="middle" fontSize={8} className="da-txt-blue">
        SERVICE
      </text>
      <text x={160} y={159} textAnchor="middle" fontSize={8} className="da-txt-emerald da-anim-step-2">
        TYPED ✓
      </text>

      <rect x={208} y={118} width={84} height={54} rx={5} className="da-plate" />
      <rect x={215} y={125} width={70} height={16} rx={2} className="da-fill-blue" />
      <text x={250} y={136} textAnchor="middle" fontSize={8} className="da-txt-blue">
        UI VIEW
      </text>
      <text x={250} y={159} textAnchor="middle" fontSize={8} className="da-txt-emerald da-anim-step-3">
        TYPED ✓
      </text>

      <text x={160} y={190} textAnchor="middle" fontSize={8}>
        CONTRACT FIRST · COMPILE-TIME GUARD
      </text>
    </g>
  ),

  "explicit-error-propagation": () => (
    <g>
      <text x={160} y={24} textAnchor="middle" fontSize={8.5}>
        EXPLICIT ERROR PROPAGATION
      </text>

      {/* Inner Call */}
      <rect x={18} y={42} width={76} height={58} rx={5} className="da-plate" />
      <rect x={24} y={49} width={64} height={18} rx={3} className="da-fill-rose" />
      <text x={56} y={61} textAnchor="middle" fontSize={7.5} className="da-txt-rose">
        INNER ERR
      </text>
      <text x={56} y={86} textAnchor="middle" fontSize={7.5}>
        throw cause
      </text>

      {/* Flow 1 */}
      <path d="M 94 71 H 120" className="da-stroke-rose da-anim-dash" />
      <path d="M 116 67 L 121 71 L 116 75" className="da-stroke-rose" />
      <circle cx={107} cy={71} r={3} className="da-fill-rose da-anim-pulse" />

      {/* Boundary */}
      <rect x={122} y={42} width={76} height={58} rx={5} className="da-plate-hi" />
      <rect x={128} y={49} width={64} height={18} rx={3} className="da-fill-amber" />
      <text x={160} y={61} textAnchor="middle" fontSize={7.5} className="da-txt-amber">
        BOUNDARY
      </text>
      <text x={160} y={86} textAnchor="middle" fontSize={7.5} className="da-label-ink">
        + context
      </text>

      {/* Flow 2 */}
      <path d="M 198 71 H 224" className="da-stroke-rose da-anim-dash" />
      <path d="M 220 67 L 225 71 L 220 75" className="da-stroke-rose" />
      <circle cx={211} cy={71} r={3} className="da-fill-rose da-anim-pulse da-delay-1" />

      {/* Structured Handler */}
      <rect x={226} y={42} width={76} height={58} rx={5} className="da-plate-hi" />
      <rect x={232} y={49} width={64} height={18} rx={3} className="da-fill-emerald" />
      <text x={264} y={61} textAnchor="middle" fontSize={7.5} className="da-txt-emerald">
        HANDLER
      </text>
      <text x={264} y={86} textAnchor="middle" fontSize={7.5} className="da-txt-emerald da-anim-pulse">
        LOG + ALERT
      </text>

      {/* Crossed out empty catch anti-pattern */}
      <rect x={76} y={128} width={168} height={36} rx={5} className="da-subtle" />
      <text x={160} y={150} textAnchor="middle" fontSize={8.5} className="da-txt-rose">
        catch (e) &#123; /* silent */ &#125;
      </text>
      <line x1={84} y1={159} x2={236} y2={133} className="da-stroke-rose" />

      <text x={160} y={185} textAnchor="middle" fontSize={8}>
        NEVER SWALLOW ERRORS SILENTLY
      </text>
    </g>
  ),

  "pure-function-isolation": () => (
    <g>
      {/* Outer I/O Shell */}
      <rect
        x={20}
        y={20}
        width={280}
        height={160}
        rx={10}
        className="da-hl-edge"
        strokeDasharray="4 3"
      />
      <text x={160} y={36} textAnchor="middle" fontSize={8}>
        IMPERATIVE I/O SHELL
      </text>

      {/* Left I/O Edge: HTTP / Clock */}
      <rect x={30} y={74} width={54} height={52} rx={5} className="da-fill-amber" />
      <text x={57} y={97} textAnchor="middle" fontSize={8.5} className="da-txt-amber">
        HTTP
      </text>
      <text x={57} y={112} textAnchor="middle" fontSize={7.5} className="da-txt-amber">
        INPUT
      </text>

      {/* Input arrow */}
      <path d="M 84 100 H 108" className="da-stroke-amber da-anim-dash" />
      <path d="M 104 96 L 109 100 L 104 104" className="da-stroke-amber" />

      {/* Center Pure Core */}
      <rect x={110} y={52} width={100} height={96} rx={8} className="da-plate-hi" />
      <rect x={118} y={60} width={84} height={80} rx={5} className="da-fill-emerald" />
      <text x={160} y={84} textAnchor="middle" fontSize={8.5} className="da-txt-emerald">
        PURE CORE
      </text>
      <text x={160} y={104} textAnchor="middle" fontSize={9.5} className="da-label-ink">
        f(x) =&gt; y
      </text>
      <text x={160} y={125} textAnchor="middle" fontSize={7.5} className="da-txt-emerald da-anim-pulse">
        0 SIDE EFFECTS
      </text>

      {/* Output arrow */}
      <path d="M 210 100 H 234" className="da-stroke-blue da-anim-dash" />
      <path d="M 230 96 L 235 100 L 230 104" className="da-stroke-blue" />

      {/* Right I/O Edge: DB / Storage */}
      <rect x={236} y={74} width={54} height={52} rx={5} className="da-fill-blue" />
      <text x={263} y={97} textAnchor="middle" fontSize={8.5} className="da-txt-blue">
        DB / FS
      </text>
      <text x={263} y={112} textAnchor="middle" fontSize={7.5} className="da-txt-blue">
        WRITE
      </text>

      <text x={160} y={168} textAnchor="middle" fontSize={7.5}>
        DETERMINISTIC LOGIC · FAST ZERO-MOCK TESTS
      </text>
    </g>
  ),

  "small-incremental-steps": () => (
    <g>
      <text x={24} y={32} fontSize={8.5} className="da-label-ink">
        INCREMENTAL STRIDES
      </text>
      <text x={24} y={46} fontSize={7.5}>
        VERIFY EVERY STEP
      </text>

      {/* Subtle staircase supports */}
      <line x1={24} y1={174} x2={296} y2={174} className="da-hl-lo" />
      <line x1={160} y1={126} x2={160} y2={174} className="da-hl-lo" strokeDasharray="3 3" />
      <line x1={256} y1={82} x2={256} y2={174} className="da-hl-lo" strokeDasharray="3 3" />

      {/* Step 1 */}
      <rect x={24} y={126} width={78} height={46} rx={5} className="da-plate" />
      <rect x={31} y={132} width={64} height={16} rx={2} className="da-fill-blue" />
      <text x={63} y={143} textAnchor="middle" fontSize={7.5} className="da-txt-blue">
        S1 · TYPES
      </text>
      <text x={63} y={162} textAnchor="middle" fontSize={8} className="da-txt-emerald da-anim-step-1">
        ✓ CHECK
      </text>

      {/* Connector S1 -> S2 */}
      <path d="M 102 148 H 112 V 104 H 120" className="da-stroke-violet da-anim-dash" />
      <path d="M 116 100 L 121 104 L 116 108" className="da-stroke-violet" />

      {/* Step 2 */}
      <rect x={121} y={82} width={78} height={46} rx={5} className="da-plate" />
      <rect x={128} y={88} width={64} height={16} rx={2} className="da-fill-violet" />
      <text x={160} y={99} textAnchor="middle" fontSize={7.5} className="da-txt-violet">
        S2 · CORE
      </text>
      <text x={160} y={118} textAnchor="middle" fontSize={8} className="da-txt-emerald da-anim-step-2">
        ✓ TEST
      </text>

      {/* Connector S2 -> S3 */}
      <path d="M 199 104 H 209 V 60 H 217" className="da-stroke-emerald da-anim-dash" />
      <path d="M 213 56 L 218 60 L 213 64" className="da-stroke-emerald" />

      {/* Step 3 */}
      <rect x={218} y={38} width={78} height={46} rx={5} className="da-plate-hi" />
      <rect x={225} y={44} width={64} height={16} rx={2} className="da-fill-emerald" />
      <text x={257} y={55} textAnchor="middle" fontSize={7.5} className="da-txt-emerald">
        S3 · UI
      </text>
      <text x={257} y={74} textAnchor="middle" fontSize={8} className="da-txt-emerald da-anim-step-3">
        ✓ BUILD
      </text>

      <text x={294} y={162} textAnchor="end" fontSize={8}>
        GREEN AT EACH CHECKPOINT
      </text>
    </g>
  ),

  "test-first-acceptance": () => (
    <g>
      <text x={160} y={26} textAnchor="middle" fontSize={8.5}>
        RED TEST → IMPL → GREEN PASS
      </text>

      {/* Stage 1: RED */}
      <rect x={20} y={48} width={76} height={70} rx={6} className="da-plate" />
      <rect x={27} y={56} width={62} height={18} rx={3} className="da-fill-rose" />
      <text x={58} y={68} textAnchor="middle" fontSize={8} className="da-txt-rose">
        1. RED
      </text>
      <text x={58} y={91} textAnchor="middle" fontSize={7.5} className="da-label-ink">
        WRITE TEST
      </text>
      <text x={58} y={107} textAnchor="middle" fontSize={7.5} className="da-txt-rose da-anim-step-1">
        FAIL FIRST
      </text>

      {/* Arrow 1 -> 2 */}
      <path d="M 96 83 H 120" className="da-stroke-rose da-anim-dash" />
      <path d="M 116 79 L 121 83 L 116 87" className="da-stroke-rose" />

      {/* Stage 2: IMPL */}
      <rect x={122} y={48} width={76} height={70} rx={6} className="da-plate" />
      <rect x={129} y={56} width={62} height={18} rx={3} className="da-fill-blue" />
      <text x={160} y={68} textAnchor="middle" fontSize={8} className="da-txt-blue">
        2. IMPL
      </text>
      <text x={160} y={91} textAnchor="middle" fontSize={7.5} className="da-label-ink">
        WRITE CODE
      </text>
      <text x={160} y={107} textAnchor="middle" fontSize={7.5} className="da-txt-blue da-anim-step-2">
        SOLVE SPEC
      </text>

      {/* Arrow 2 -> 3 */}
      <path d="M 198 83 H 222" className="da-stroke-emerald da-anim-dash" />
      <path d="M 218 79 L 223 83 L 218 87" className="da-stroke-emerald" />

      {/* Stage 3: GREEN */}
      <rect x={224} y={48} width={76} height={70} rx={6} className="da-plate-hi" />
      <rect x={231} y={56} width={62} height={18} rx={3} className="da-fill-emerald" />
      <text x={262} y={68} textAnchor="middle" fontSize={8} className="da-txt-emerald">
        3. GREEN
      </text>
      <text x={262} y={91} textAnchor="middle" fontSize={7.5} className="da-label-ink">
        ALL PASS
      </text>
      <text x={262} y={107} textAnchor="middle" fontSize={7.5} className="da-txt-emerald da-anim-step-3">
        SHIP GATE ✓
      </text>

      {/* Refactor loop back */}
      <path d="M 262 118 V 154 H 58 V 120" className="da-hl-mid da-anim-dash-slow" />
      <path d="M 54 124 L 58 119 L 62 124" className="da-hl-mid" />
      <rect x={112} y={145} width={96} height={18} rx={3} className="da-fill-violet" />
      <text x={160} y={157} textAnchor="middle" fontSize={7.5} className="da-txt-violet">
        REFACTOR CYCLE
      </text>
    </g>
  ),

  "codified-rules-file": () => (
    <g>
      {/* Persistent Pinned AGENTS.md Rulebook */}
      <rect x={20} y={24} width={118} height={152} rx={6} className="da-plate-hi" />
      <rect x={28} y={32} width={102} height={20} rx={3} className="da-fill-violet" />
      <text x={79} y={45} textAnchor="middle" fontSize={8.5} className="da-txt-violet">
        AGENTS.md
      </text>

      {/* Pin indicator */}
      <circle cx={128} cy={32} r={7} className="da-stroke-amber da-anim-pulse" />
      <circle cx={128} cy={32} r={3} className="da-fill-amber" />

      <rect x={30} y={64} width={98} height={22} rx={3} className="da-subtle" />
      <text x={79} y={78} textAnchor="middle" fontSize={7.5} className="da-label-ink">
        STACK &amp; PATHS
      </text>

      <rect x={30} y={94} width={98} height={22} rx={3} className="da-subtle" />
      <text x={79} y={108} textAnchor="middle" fontSize={7.5} className="da-label-ink">
        STYLE RULES
      </text>

      <rect x={30} y={124} width={98} height={22} rx={3} className="da-subtle" />
      <text x={79} y={138} textAnchor="middle" fontSize={7.5} className="da-label-ink">
        VERIFY CMDS
      </text>

      <text x={79} y={165} textAnchor="middle" fontSize={7.5}>
        PINNED IN REPO
      </text>

      {/* Alignment links to prompt sessions */}
      <path d="M 138 48 H 180" className="da-stroke-violet da-anim-dash" />
      <path d="M 176 44 L 181 48 L 176 52" className="da-stroke-violet" />

      <path d="M 138 100 H 180" className="da-stroke-violet da-anim-dash" />
      <path d="M 176 96 L 181 100 L 176 104" className="da-stroke-violet" />

      <path d="M 138 152 H 180" className="da-stroke-violet da-anim-dash" />
      <path d="M 176 148 L 181 152 L 176 156" className="da-stroke-violet" />

      {/* Agent Session 1 */}
      <rect x={182} y={28} width={118} height={40} rx={5} className="da-plate" />
      <rect x={188} y={36} width={44} height={24} rx={3} className="da-fill-blue" />
      <text x={210} y={51} textAnchor="middle" fontSize={7.5} className="da-txt-blue">
        TURN 1
      </text>
      <text x={266} y={51} textAnchor="middle" fontSize={8} className="da-txt-emerald da-anim-step-1">
        ALIGNED ✓
      </text>

      {/* Agent Session 2 */}
      <rect x={182} y={80} width={118} height={40} rx={5} className="da-plate" />
      <rect x={188} y={88} width={44} height={24} rx={3} className="da-fill-blue" />
      <text x={210} y={103} textAnchor="middle" fontSize={7.5} className="da-txt-blue">
        TURN 2
      </text>
      <text x={266} y={103} textAnchor="middle" fontSize={8} className="da-txt-emerald da-anim-step-2">
        ALIGNED ✓
      </text>

      {/* Agent Session N */}
      <rect x={182} y={132} width={118} height={40} rx={5} className="da-plate" />
      <rect x={188} y={140} width={44} height={24} rx={3} className="da-fill-blue" />
      <text x={210} y={155} textAnchor="middle" fontSize={7.5} className="da-txt-blue">
        TURN N
      </text>
      <text x={266} y={155} textAnchor="middle" fontSize={8} className="da-txt-emerald da-anim-step-3">
        ALIGNED ✓
      </text>
    </g>
  )
};
