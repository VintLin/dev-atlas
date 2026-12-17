import type { ReactElement } from "react";

export const CAT02_ILLUSTRATIONS: Record<string, () => ReactElement> = {
  "strategy-pattern": () => (
    <g>
      {/* Context box */}
      <rect x={20} y={66} width={82} height={68} rx={8} className="da-plate-hi" />
      <text x={61} y={94} fontSize={9.5} textAnchor="middle" className="da-label-ink">
        CONTEXT
      </text>
      <text x={61} y={112} fontSize={8} textAnchor="middle">
        run(algo)
      </text>

      {/* Switch hub */}
      <line x1={102} y1={100} x2={132} y2={100} className="da-hl-hi" />
      <circle cx={144} cy={100} r={12} className="da-plate-hi" />
      <circle cx={144} cy={100} r={4.5} className="da-fill-marker da-anim-scale" />

      {/* 3 Hot-swappable strategies */}
      <g className="da-anim-step-1">
        <path d="M156 96 L196 48" className="da-stroke-blue da-anim-dash" />
        <rect x={198} y={28} width={100} height={38} rx={7} className="da-plate-hi" />
        <rect x={208} y={37} width={80} height={20} rx={4} className="da-fill-blue" />
        <text x={248} y={50} fontSize={8.5} textAnchor="middle" className="da-txt-blue">
          ALGO: FAST
        </text>
      </g>

      <g className="da-anim-step-2">
        <path d="M156 100 H196" className="da-stroke-violet da-anim-dash" />
        <rect x={198} y={81} width={100} height={38} rx={7} className="da-plate-hi" />
        <rect x={208} y={90} width={80} height={20} rx={4} className="da-fill-violet" />
        <text x={248} y={103} fontSize={8.5} textAnchor="middle" className="da-txt-violet">
          ALGO: SAFE
        </text>
      </g>

      <g className="da-anim-step-3">
        <path d="M156 104 L196 152" className="da-stroke-emerald da-anim-dash" />
        <rect x={198} y={134} width={100} height={38} rx={7} className="da-plate-hi" />
        <rect x={208} y={143} width={80} height={20} rx={4} className="da-fill-emerald" />
        <text x={248} y={156} fontSize={8.5} textAnchor="middle" className="da-txt-emerald">
          ALGO: ECO
        </text>
      </g>
    </g>
  ),

  "factory-pattern": () => (
    <g>
      {/* Spec input */}
      <rect x={18} y={82} width={52} height={36} rx={6} className="da-plate" />
      <text x={44} y={98} fontSize={8} textAnchor="middle">
        TYPE
      </text>
      <text x={44} y={111} fontSize={8.5} textAnchor="middle" className="da-label-ink">
        A/B/C
      </text>
      <line x1={70} y1={100} x2={96} y2={100} className="da-hl-hi da-anim-dash" />

      {/* Central Factory Machine */}
      <rect x={98} y={48} width={88} height={104} rx={9} className="da-plate-hi" />
      <text x={142} y={68} fontSize={9.5} textAnchor="middle" className="da-label-ink">
        FACTORY
      </text>
      {/* Spinning rotor icon */}
      <g className="da-anim-spin">
        <circle cx={142} cy={104} r={16} className="da-hl-edge" strokeDasharray="4 3" />
        <line x1={142} y1={92} x2={142} y2={116} className="da-hl-hi" />
        <line x1={130} y1={104} x2={154} y2={104} className="da-hl-hi" />
      </g>
      <circle cx={142} cy={104} r={4} className="da-fill-marker" />
      <text x={142} y={138} fontSize={8} textAnchor="middle">
        create()
      </text>

      {/* Output conveyor track */}
      <line x1={186} y1={100} x2={224} y2={100} className="da-hl-hi da-anim-dash" />
      <circle cx={190} cy={100} r={3.5} className="da-fill-marker da-anim-slide-short" />

      {/* Dispensed typed objects */}
      <g className="da-anim-step-1">
        <rect x={232} y={32} width={68} height={34} rx={6} className="da-plate" />
        <rect x={240} y={39} width={52} height={20} rx={4} className="da-fill-blue" />
        <text x={266} y={52} fontSize={8.5} textAnchor="middle" className="da-txt-blue">
          TRUCK
        </text>
      </g>
      <g className="da-anim-step-2">
        <rect x={232} y={83} width={68} height={34} rx={6} className="da-plate" />
        <rect x={240} y={90} width={52} height={20} rx={4} className="da-fill-violet" />
        <text x={266} y={103} fontSize={8.5} textAnchor="middle" className="da-txt-violet">
          SHIP
        </text>
      </g>
      <g className="da-anim-step-3">
        <rect x={232} y={134} width={68} height={34} rx={6} className="da-plate" />
        <rect x={240} y={141} width={52} height={20} rx={4} className="da-fill-emerald" />
        <text x={266} y={154} fontSize={8.5} textAnchor="middle" className="da-txt-emerald">
          PLANE
        </text>
      </g>
    </g>
  ),

  "state-machine-pattern": () => (
    <g>
      {/* Legal transition arrows */}
      <line x1={92} y1={74} x2={122} y2={74} className="da-hl-hi da-anim-dash" />
      <path d="M117 70 L123 74 L117 78" className="da-hl-hi" />
      <text x={107} y={62} fontSize={7.5} textAnchor="middle">
        pay
      </text>

      <line x1={196} y1={74} x2={226} y2={74} className="da-hl-hi da-anim-dash" />
      <path d="M221 70 L227 74 L221 78" className="da-hl-hi" />
      <text x={211} y={62} fontSize={7.5} textAnchor="middle">
        send
      </text>

      {/* State 1: INIT */}
      <g className="da-anim-step-1">
        <rect x={22} y={50} width={70} height={48} rx={8} className="da-plate-hi" />
        <rect x={30} y={60} width={54} height={20} rx={4} className="da-fill-blue" />
        <text x={57} y={73} fontSize={9} textAnchor="middle" className="da-txt-blue">
          INIT
        </text>
        <circle cx={57} cy={90} r={3} className="da-fill-marker" />
      </g>

      {/* State 2: PAID */}
      <g className="da-anim-step-2">
        <rect x={125} y={50} width={70} height={48} rx={8} className="da-plate-hi" />
        <rect x={133} y={60} width={54} height={20} rx={4} className="da-fill-violet" />
        <text x={160} y={73} fontSize={9} textAnchor="middle" className="da-txt-violet">
          PAID
        </text>
        <circle cx={160} cy={90} r={3} className="da-fill-marker" />
      </g>

      {/* State 3: SHIP */}
      <g className="da-anim-step-3">
        <rect x={228} y={50} width={70} height={48} rx={8} className="da-plate-hi" />
        <rect x={236} y={60} width={54} height={20} rx={4} className="da-fill-emerald" />
        <text x={263} y={73} fontSize={9} textAnchor="middle" className="da-txt-emerald">
          SHIP
        </text>
        <circle cx={263} cy={90} r={3} className="da-fill-marker" />
      </g>

      {/* Blocked illegal jump arc */}
      <path
        d="M57 104 Q160 156 263 104"
        className="da-stroke-rose"
        strokeDasharray="4 4"
      />
      <rect x={116} y={136} width={88} height={22} rx={5} className="da-fill-rose" />
      <text x={160} y={150} fontSize={8.5} textAnchor="middle" className="da-txt-rose">
        × ILLEGAL SKIP
      </text>

      <text x={160} y={180} fontSize={8} textAnchor="middle">
        FINITE STATES · EXPLICIT TRANSITIONS
      </text>
    </g>
  ),

  "observer-pattern": () => (
    <g>
      {/* Subject broadcast origin with expanding waves */}
      <circle cx={74} cy={100} r={30} className="da-stroke-violet da-anim-ring" />
      <circle cx={74} cy={100} r={30} className="da-stroke-marker da-anim-ring da-delay-2" />
      <circle cx={74} cy={100} r={28} className="da-plate-hi" />
      <rect x={52} y={90} width={44} height={20} rx={4} className="da-fill-violet" />
      <text x={74} y={103} fontSize={8.5} textAnchor="middle" className="da-txt-violet">
        STATE
      </text>

      {/* Broadcast signal lines */}
      <path d="M102 88 Q154 50 206 46" className="da-stroke-blue da-anim-dash" />
      <line x1={102} y1={100} x2={206} y2={100} className="da-stroke-violet da-anim-dash" />
      <path d="M102 112 Q154 150 206 154" className="da-stroke-emerald da-anim-dash" />

      {/* 3 Subscribed Observers */}
      <rect x={208} y={28} width={92} height={36} rx={7} className="da-plate-hi" />
      <rect x={216} y={36} width={54} height={20} rx={4} className="da-fill-blue" />
      <text x={243} y={49} fontSize={8.5} textAnchor="middle" className="da-txt-blue">
        OBS 1
      </text>
      <circle cx={284} cy={46} r={4} className="da-fill-marker da-anim-pulse" />

      <rect x={208} y={82} width={92} height={36} rx={7} className="da-plate-hi" />
      <rect x={216} y={90} width={54} height={20} rx={4} className="da-fill-violet" />
      <text x={243} y={103} fontSize={8.5} textAnchor="middle" className="da-txt-violet">
        OBS 2
      </text>
      <circle cx={284} cy={100} r={4} className="da-fill-marker da-anim-pulse da-delay-1" />

      <rect x={208} y={136} width={92} height={36} rx={7} className="da-plate-hi" />
      <rect x={216} y={144} width={54} height={20} rx={4} className="da-fill-emerald" />
      <text x={243} y={157} fontSize={8.5} textAnchor="middle" className="da-txt-emerald">
        OBS 3
      </text>
      <circle cx={284} cy={154} r={4} className="da-fill-marker da-anim-pulse da-delay-2" />
    </g>
  ),

  "adapter-pattern": () => (
    <g>
      {/* Left: Incompatible 3rd-party XML plug */}
      <rect x={20} y={64} width={72} height={72} rx={8} className="da-plate" />
      <rect x={30} y={80} width={52} height={20} rx={4} className="da-fill-amber" />
      <text x={56} y={93} fontSize={8.5} textAnchor="middle" className="da-txt-amber">
        3RD XML
      </text>
      <text x={56} y={118} fontSize={8} textAnchor="middle">
        LEGACY
      </text>
      {/* Triangular male plug */}
      <path d="M92 86 L108 100 L92 114 Z" className="da-plate-hi" />

      {/* Center: Adapter wrapper bridging mismatch */}
      <rect x={112} y={44} width={96} height={112} rx={9} className="da-plate-hi" />
      <text x={160} y={64} fontSize={9.5} textAnchor="middle" className="da-label-ink">
        ADAPTER
      </text>
      <line x1={124} y1={74} x2={196} y2={74} className="da-hl-mid" />
      {/* Internal translation track */}
      <line x1={128} y1={100} x2={192} y2={100} className="da-stroke-violet da-anim-dash" />
      <circle cx={142} cy={100} r={4} className="da-fill-marker da-anim-ping-x" />
      <text x={160} y={136} fontSize={8} textAnchor="middle">
        XML → JSON
      </text>

      {/* Square standard connector */}
      <rect x={208} y={90} width={16} height={20} rx={2} className="da-plate-hi" />

      {/* Right: Standard internal client */}
      <rect x={226} y={64} width={74} height={72} rx={8} className="da-plate-hi" />
      <rect x={236} y={80} width={54} height={20} rx={4} className="da-fill-emerald" />
      <text x={263} y={93} fontSize={8.5} textAnchor="middle" className="da-txt-emerald">
        STD API
      </text>
      <text x={263} y={118} fontSize={8} textAnchor="middle">
        JSON
      </text>
    </g>
  ),

  "decorator-pattern": () => (
    <g>
      {/* Outer Decorator: LOGGING */}
      <rect x={36} y={22} width={248} height={156} rx={14} className="da-plate" />
      <rect x={48} y={30} width={64} height={18} rx={4} className="da-fill-violet da-anim-step-1" />
      <text x={80} y={42} fontSize={8} textAnchor="middle" className="da-txt-violet">
        + LOGGING
      </text>

      {/* Middle Decorator: CACHE */}
      <rect x={72} y={54} width={176} height={106} rx={10} className="da-plate" />
      <rect x={84} y={62} width={58} height={18} rx={4} className="da-fill-blue da-anim-step-2" />
      <text x={113} y={74} fontSize={8} textAnchor="middle" className="da-txt-blue">
        + CACHE
      </text>

      {/* Inner Core Function (untouched) */}
      <rect x={110} y={90} width={100} height={52} rx={7} className="da-plate-hi" />
      <rect x={122} y={102} width={76} height={22} rx={4} className="da-fill-emerald da-anim-step-3" />
      <text x={160} y={116} fontSize={9} textAnchor="middle" className="da-txt-emerald">
        CORE FN
      </text>

      {/* Call traversal line piercing through layers */}
      <line x1={16} y1={116} x2={110} y2={116} className="da-hl-hi da-anim-dash" />
      <line x1={210} y1={116} x2={304} y2={116} className="da-hl-hi da-anim-dash" />
      <circle cx={28} cy={116} r={4} className="da-fill-marker da-anim-slide" />
    </g>
  ),

  "chain-of-responsibility": () => (
    <g>
      {/* Pipeline connectors */}
      <line x1={90} y1={72} x2={124} y2={72} className="da-hl-hi da-anim-dash" />
      <path d="M118 68 L125 72 L118 76" className="da-hl-hi" />
      <line x1={194} y1={72} x2={228} y2={72} className="da-hl-hi da-anim-dash" />
      <path d="M222 68 L229 72 L222 76" className="da-hl-hi" />

      {/* Node 1: AUTH */}
      <g className="da-anim-step-1">
        <rect x={20} y={44} width={70} height={56} rx={8} className="da-plate-hi" />
        <rect x={28} y={52} width={54} height={20} rx={4} className="da-fill-blue" />
        <text x={55} y={65} fontSize={8.5} textAnchor="middle" className="da-txt-blue">
          AUTH
        </text>
        <text x={55} y={88} fontSize={8} textAnchor="middle">
          next()
        </text>
      </g>

      {/* Node 2: RATE */}
      <g className="da-anim-step-2">
        <rect x={125} y={44} width={70} height={56} rx={8} className="da-plate-hi" />
        <rect x={133} y={52} width={54} height={20} rx={4} className="da-fill-amber" />
        <text x={160} y={65} fontSize={8.5} textAnchor="middle" className="da-txt-amber">
          RATE
        </text>
        <text x={160} y={88} fontSize={8} textAnchor="middle">
          next()
        </text>
      </g>

      {/* Node 3: CHECK */}
      <g className="da-anim-step-3">
        <rect x={230} y={44} width={70} height={56} rx={8} className="da-plate-hi" />
        <rect x={238} y={52} width={54} height={20} rx={4} className="da-fill-emerald" />
        <text x={265} y={65} fontSize={8.5} textAnchor="middle" className="da-txt-emerald">
          CHECK
        </text>
        <text x={265} y={88} fontSize={8} textAnchor="middle">
          200 OK
        </text>
      </g>

      {/* Sliding request token along top rail */}
      <line x1={55} y1={28} x2={265} y2={28} className="da-hl-lo" strokeDasharray="3 3" />
      <circle cx={90} cy={28} r={4} className="da-fill-marker da-anim-slide-long" />

      {/* Short-circuit reject drop from RATE */}
      <line x1={160} y1={100} x2={160} y2={140} className="da-stroke-rose da-anim-dash" />
      <path d="M156 135 L160 141 L164 135" className="da-stroke-rose" />
      <rect x={116} y={144} width={88} height={26} rx={6} className="da-fill-rose" />
      <text x={160} y={160} fontSize={8.5} textAnchor="middle" className="da-txt-rose">
        429 STOP
      </text>
    </g>
  ),

  "facade-pattern": () => (
    <g>
      {/* Simple client */}
      <rect x={18} y={74} width={62} height={52} rx={8} className="da-plate" />
      <text x={49} y={97} fontSize={9} textAnchor="middle" className="da-label-ink">
        CLIENT
      </text>
      <text x={49} y={113} fontSize={8} textAnchor="middle">
        1 CALL
      </text>

      {/* Single clean entry wire */}
      <line x1={80} y1={100} x2={114} y2={100} className="da-hl-hi da-anim-dash" />
      <circle cx={84} cy={100} r={3.5} className="da-fill-marker da-anim-ping-x" />

      {/* Tall Facade Wall */}
      <rect x={116} y={32} width={54} height={136} rx={8} className="da-plate-hi" />
      <rect x={123} y={42} width={40} height={116} rx={5} className="da-fill-violet" />
      <text x={143} y={96} fontSize={8.5} textAnchor="middle" className="da-txt-violet">
        FACADE
      </text>
      <text x={143} y={111} fontSize={7.5} textAnchor="middle" className="da-txt-violet">
        run()
      </text>

      {/* Internal tangled subsystem connections (hidden behind Facade) */}
      <path d="M170 68 L214 48" className="da-hl-edge da-anim-dash" />
      <line x1={170} y1={100} x2={214} y2={100} className="da-hl-edge da-anim-dash" />
      <path d="M170 132 L214 152" className="da-hl-edge da-anim-dash" />
      <path d="M256 64 L256 83 M256 117 L256 136" className="da-hl-lo" strokeDasharray="2 3" />
      <path d="M214 60 L296 140" className="da-hl-lo" strokeDasharray="2 3" />

      {/* 3 Subsystems */}
      <rect x={216} y={30} width={82} height={34} rx={6} className="da-plate" />
      <rect x={224} y={37} width={66} height={20} rx={4} className="da-fill-blue" />
      <text x={257} y={50} fontSize={8.5} textAnchor="middle" className="da-txt-blue">
        UPLOAD
      </text>

      <rect x={216} y={83} width={82} height={34} rx={6} className="da-plate" />
      <rect x={224} y={90} width={66} height={20} rx={4} className="da-fill-amber" />
      <text x={257} y={103} fontSize={8.5} textAnchor="middle" className="da-txt-amber">
        ENCODE
      </text>

      <rect x={216} y={136} width={82} height={34} rx={6} className="da-plate" />
      <rect x={224} y={143} width={66} height={20} rx={4} className="da-fill-emerald" />
      <text x={257} y={156} fontSize={8.5} textAnchor="middle" className="da-txt-emerald">
        AUDIT
      </text>
    </g>
  ),

  "publish-subscribe": () => (
    <g>
      {/* Publishers */}
      <rect x={20} y={44} width={68} height={38} rx={7} className="da-plate" />
      <text x={54} y={66} fontSize={9} textAnchor="middle" className="da-label-ink">
        PUB A
      </text>

      <rect x={20} y={118} width={68} height={38} rx={7} className="da-plate" />
      <text x={54} y={140} fontSize={9} textAnchor="middle" className="da-label-ink">
        PUB B
      </text>

      {/* Pub -> Bus wires */}
      <path d="M88 63 H122" className="da-stroke-violet da-anim-dash" />
      <path d="M88 137 H122" className="da-stroke-violet da-anim-dash da-delay-1" />

      {/* Central Decoupled Event Bus / Broker */}
      <rect x={124} y={26} width={72} height={148} rx={9} className="da-plate-hi" />
      <text x={160} y={46} fontSize={8.5} textAnchor="middle" className="da-label-ink">
        EVENT BUS
      </text>
      <rect x={132} y={56} width={56} height={20} rx={4} className="da-fill-violet" />
      <text x={160} y={69} fontSize={8} textAnchor="middle" className="da-txt-violet">
        TOPIC A
      </text>
      <circle cx={160} cy={100} r={6} className="da-fill-marker da-anim-scale" />
      <rect x={132} y={124} width={56} height={20} rx={4} className="da-fill-blue" />
      <text x={160} y={137} fontSize={8} textAnchor="middle" className="da-txt-blue">
        TOPIC B
      </text>
      <text x={160} y={162} fontSize={7.5} textAnchor="middle">
        ASYNC
      </text>

      {/* Bus -> Sub fan-out */}
      <path d="M196 58 L230 46" className="da-stroke-blue da-anim-dash" />
      <line x1={196} y1={100} x2={230} y2={100} className="da-stroke-emerald da-anim-dash da-delay-1" />
      <path d="M196 142 L230 154" className="da-stroke-amber da-anim-dash da-delay-2" />

      {/* Subscribers */}
      <rect x={232} y={30} width={68} height={32} rx={6} className="da-plate" />
      <rect x={238} y={36} width={56} height={20} rx={4} className="da-fill-blue" />
      <text x={266} y={49} fontSize={8.5} textAnchor="middle" className="da-txt-blue">
        SUB 1
      </text>

      <rect x={232} y={84} width={68} height={32} rx={6} className="da-plate" />
      <rect x={238} y={90} width={56} height={20} rx={4} className="da-fill-emerald" />
      <text x={266} y={103} fontSize={8.5} textAnchor="middle" className="da-txt-emerald">
        SUB 2
      </text>

      <rect x={232} y={138} width={68} height={32} rx={6} className="da-plate" />
      <rect x={238} y={144} width={56} height={20} rx={4} className="da-fill-amber" />
      <text x={266} y={157} fontSize={8.5} textAnchor="middle" className="da-txt-amber">
        SUB 3
      </text>
    </g>
  ),

  "template-method": () => (
    <g>
      {/* Parent locked skeleton frame */}
      <rect x={20} y={24} width={280} height={74} rx={9} className="da-plate-hi" />
      <text x={32} y={40} fontSize={8} className="da-label-ink">
        BASE TEMPLATE (LOCKED ORDER)
      </text>

      {/* Step 1: Locked */}
      <rect x={30} y={50} width={52} height={28} rx={5} className="da-plate" />
      <text x={56} y={67} fontSize={8.5} textAnchor="middle" className="da-label-ink">
        1.OPEN
      </text>
      <line x1={82} y1={64} x2={96} y2={64} className="da-hl-hi" />

      {/* Step 2: Open hook slot */}
      <rect
        x={96}
        y={50}
        width={56}
        height={28}
        rx={5}
        className="da-stroke-violet"
        strokeDasharray="3 3"
      />
      <text x={124} y={67} fontSize={8} textAnchor="middle" className="da-txt-violet">
        2.PARSE
      </text>
      <line x1={152} y1={64} x2={168} y2={64} className="da-hl-hi" />

      {/* Step 3: Open hook slot */}
      <rect
        x={168}
        y={50}
        width={56}
        height={28}
        rx={5}
        className="da-stroke-blue"
        strokeDasharray="3 3"
      />
      <text x={196} y={67} fontSize={8} textAnchor="middle" className="da-txt-blue">
        3.DIFF
      </text>
      <line x1={224} y1={64} x2={238} y2={64} className="da-hl-hi" />

      {/* Step 4: Locked */}
      <rect x={238} y={50} width={52} height={28} rx={5} className="da-plate" />
      <text x={264} y={67} fontSize={8.5} textAnchor="middle" className="da-label-ink">
        4.DONE
      </text>

      {/* Running focal marker along dedicated skeleton progress rail */}
      <line x1={56} y1={89} x2={264} y2={89} className="da-hl-lo" strokeDasharray="3 3" />
      <circle cx={90} cy={89} r={3.5} className="da-fill-marker da-anim-slide-long" />

      {/* Upward plug-in arrows from subclasses */}
      <line x1={124} y1={138} x2={124} y2={82} className="da-stroke-violet da-anim-dash" />
      <path d="M120 87 L124 81 L128 87" className="da-stroke-violet" />

      <line x1={196} y1={138} x2={196} y2={82} className="da-stroke-blue da-anim-dash da-delay-1" />
      <path d="M192 87 L196 81 L200 87" className="da-stroke-blue" />

      {/* Subclass hook implementations */}
      <g className="da-anim-float">
        <rect x={91} y={140} width={66} height={36} rx={7} className="da-plate" />
        <rect x={97} y={148} width={54} height={20} rx={4} className="da-fill-violet" />
        <text x={124} y={161} fontSize={8.5} textAnchor="middle" className="da-txt-violet">
          PDF SUB
        </text>
      </g>

      <g className="da-anim-float da-delay-2">
        <rect x={163} y={140} width={66} height={36} rx={7} className="da-plate" />
        <rect x={169} y={148} width={54} height={20} rx={4} className="da-fill-blue" />
        <text x={196} y={161} fontSize={8.5} textAnchor="middle" className="da-txt-blue">
          CSV SUB
        </text>
      </g>
    </g>
  )
};
