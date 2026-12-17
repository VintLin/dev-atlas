import type { ReactElement } from "react";

export const CAT11_ILLUSTRATIONS: Record<string, () => ReactElement> = {
  "atomic-commits": () => (
    <g>
      <text x={24} y={24} fontSize={8.5}>
        MAIN BRANCH
      </text>
      <text x={296} y={24} textAnchor="end" fontSize={8.5} className="da-txt-emerald">
        REVERT SAFE
      </text>

      {/* Main commit chain */}
      <line x1={34} y1={92} x2={286} y2={92} className="da-hl-edge" />
      <path d="M 102 92 H 146" className="da-stroke-blue da-anim-dash" />
      <path d="M 174 92 H 234" className="da-stroke-emerald da-anim-dash" />

      {/* Commit 1: feat */}
      <rect x={42} y={44} width={60} height={24} rx={4} className="da-fill-blue" />
      <text x={72} y={59} textAnchor="middle" fontSize={8.5} className="da-txt-blue">
        feat
      </text>
      <line x1={72} y1={68} x2={72} y2={82} className="da-hl-mid" />
      <circle cx={72} cy={92} r={9} className="da-plate-hi" />
      <circle cx={72} cy={92} r={3.5} className="da-fill-blue" />
      <text x={72} y={115} textAnchor="middle" fontSize={8}>
        a1c9
      </text>
      <text x={72} y={163} textAnchor="middle" fontSize={7.5}>
        UNTOUCHED
      </text>

      {/* Commit 2: fix (isolated revert target) */}
      <rect x={130} y={44} width={60} height={24} rx={4} className="da-fill-rose" />
      <text x={160} y={59} textAnchor="middle" fontSize={8.5} className="da-txt-rose">
        fix
      </text>
      <line x1={160} y1={68} x2={160} y2={82} className="da-hl-mid" />
      <circle cx={160} cy={92} r={13} className="da-stroke-rose da-anim-pulse" />
      <circle cx={160} cy={92} r={9} className="da-plate" />
      <circle cx={160} cy={92} r={3.5} className="da-fill-rose" />
      <text x={160} y={115} textAnchor="middle" fontSize={8} className="da-txt-rose">
        b4f2
      </text>

      {/* Commit 3: test */}
      <rect x={218} y={44} width={60} height={24} rx={4} className="da-fill-emerald" />
      <text x={248} y={59} textAnchor="middle" fontSize={8.5} className="da-txt-emerald">
        test
      </text>
      <line x1={248} y1={68} x2={248} y2={82} className="da-hl-mid" />
      <circle cx={248} cy={92} r={9} className="da-plate-hi" />
      <circle cx={248} cy={92} r={3.5} className="da-fill-emerald" />
      <text x={248} y={115} textAnchor="middle" fontSize={8}>
        d8e0
      </text>
      <text x={248} y={163} textAnchor="middle" fontSize={7.5}>
        UNTOUCHED
      </text>

      {/* Clean single-commit revert path */}
      <path d="M 160 123 V 144" className="da-stroke-amber da-anim-dash" />
      <path d="M 156 140 L 160 145 L 164 140" className="da-stroke-amber" />
      <rect x={106} y={148} width={108} height={24} rx={4} className="da-fill-amber" />
      <text x={160} y={163} textAnchor="middle" fontSize={8.5} className="da-txt-amber">
        git revert b4f2
      </text>
    </g>
  ),

  "semantic-versioning": () => (
    <g>
      <text x={160} y={24} textAnchor="middle" fontSize={8.5}>
        SEMVER 2.0.0 · MAJOR . MINOR . PATCH
      </text>

      {/* Column 1: MAJOR */}
      <rect x={26} y={38} width={78} height={110} rx={6} className="da-plate" />
      <rect x={34} y={46} width={62} height={18} rx={3} className="da-fill-rose" />
      <text x={65} y={58} textAnchor="middle" fontSize={8} className="da-txt-rose">
        MAJOR
      </text>
      <text
        x={65}
        y={106}
        textAnchor="middle"
        fontSize={30}
        className="da-label-ink da-anim-step-1"
      >
        2
      </text>
      <text x={65} y={134} textAnchor="middle" fontSize={8}>
        BREAKING
      </text>

      {/* Dot 1 */}
      <circle cx={113} cy={98} r={3} className="da-fill-blue" />

      {/* Column 2: MINOR */}
      <rect x={121} y={38} width={78} height={110} rx={6} className="da-plate" />
      <rect x={129} y={46} width={62} height={18} rx={3} className="da-fill-blue" />
      <text x={160} y={58} textAnchor="middle" fontSize={8} className="da-txt-blue">
        MINOR
      </text>
      <text
        x={160}
        y={106}
        textAnchor="middle"
        fontSize={30}
        className="da-label-ink da-anim-step-2"
      >
        4
      </text>
      <text x={160} y={134} textAnchor="middle" fontSize={8}>
        FEATURE
      </text>

      {/* Dot 2 */}
      <circle cx={207} cy={98} r={3} className="da-fill-blue" />

      {/* Column 3: PATCH */}
      <rect x={216} y={38} width={78} height={110} rx={6} className="da-plate" />
      <rect x={224} y={46} width={62} height={18} rx={3} className="da-fill-emerald" />
      <text x={255} y={58} textAnchor="middle" fontSize={8} className="da-txt-emerald">
        PATCH
      </text>
      <text
        x={255}
        y={106}
        textAnchor="middle"
        fontSize={30}
        className="da-label-ink da-anim-step-3"
      >
        1
      </text>
      <text x={255} y={134} textAnchor="middle" fontSize={8}>
        BUGFIX
      </text>

      {/* Compatibility strips */}
      <rect x={26} y={160} width={78} height={18} rx={3} className="da-fill-rose" />
      <text x={65} y={172} textAnchor="middle" fontSize={7.5} className="da-txt-rose">
        INCOMPATIBLE
      </text>
      <rect x={121} y={160} width={173} height={18} rx={3} className="da-fill-emerald" />
      <text x={207} y={172} textAnchor="middle" fontSize={7.5} className="da-txt-emerald">
        BACKWARD COMPATIBLE
      </text>
    </g>
  ),

  "feature-flags": () => (
    <g>
      <text x={22} y={24} fontSize={8.5}>
        LIVE FLAG GATE
      </text>
      <text x={298} y={24} textAnchor="end" fontSize={8.5} className="da-txt-emerald">
        NO REDEPLOY
      </text>

      {/* Incoming traffic */}
      <rect x={20} y={76} width={60} height={48} rx={5} className="da-plate" />
      <text x={50} y={97} textAnchor="middle" fontSize={8.5} className="da-label-ink">
        USERS
      </text>
      <text x={50} y={112} textAnchor="middle" fontSize={7.5}>
        ALLOWLIST
      </text>

      {/* Flow into toggle gate */}
      <path d="M 80 100 H 112" className="da-stroke-blue da-anim-dash" />
      <path d="M 108 96 L 113 100 L 108 104" className="da-stroke-blue" />

      {/* Center toggle switch box */}
      <rect x={114} y={64} width={78} height={72} rx={6} className="da-plate-hi" />
      <text x={153} y={81} textAnchor="middle" fontSize={8} className="da-label-ink">
        FLAG_V2
      </text>
      <rect x={126} y={91} width={54} height={18} rx={9} className="da-fill-emerald" />
      <circle cx={139} cy={100} r={6} className="da-plate-hi da-anim-ping-x" />
      <text x={153} y={125} textAnchor="middle" fontSize={7.5}>
        RUNTIME EVAL
      </text>

      {/* Routed paths */}
      <path d="M 192 86 C 210 86, 208 58, 226 58" className="da-stroke-emerald da-anim-dash" />
      <path d="M 222 54 L 227 58 L 222 62" className="da-stroke-emerald" />
      <path d="M 192 114 C 210 114, 208 142, 226 142" className="da-hl-mid da-anim-dash-slow" />
      <path d="M 222 138 L 227 142 L 222 146" className="da-hl-mid" />

      {/* New Feature V2 */}
      <rect x={228} y={36} width={72} height={44} rx={5} className="da-fill-emerald" />
      <text x={264} y={55} textAnchor="middle" fontSize={8.5} className="da-txt-emerald">
        NEW V2
      </text>
      <text x={264} y={70} textAnchor="middle" fontSize={7.5} className="da-txt-emerald">
        BETA ON
      </text>

      {/* Stable Fallback V1 */}
      <rect x={228} y={120} width={72} height={44} rx={5} className="da-fill-blue" />
      <text x={264} y={139} textAnchor="middle" fontSize={8.5} className="da-txt-blue">
        STABLE V1
      </text>
      <text x={264} y={154} textAnchor="middle" fontSize={7.5} className="da-txt-blue">
        DEFAULT
      </text>

      <text x={160} y={186} textAnchor="middle" fontSize={8}>
        DEPLOY SEPARATED FROM RELEASE
      </text>
    </g>
  ),

  "continuous-integration": () => (
    <g>
      {/* Top push event */}
      <rect x={22} y={20} width={68} height={22} rx={4} className="da-fill-blue" />
      <text x={56} y={34} textAnchor="middle" fontSize={8} className="da-txt-blue">
        git push
      </text>
      <path d="M 56 42 V 68" className="da-stroke-blue da-anim-dash" />
      <path d="M 52 64 L 56 69 L 60 64" className="da-stroke-blue" />
      <text x={298} y={34} textAnchor="end" fontSize={8.5}>
        AUTO CI GATE
      </text>

      {/* Stage 1: LINT */}
      <rect x={22} y={72} width={56} height={52} rx={5} className="da-plate" />
      <rect x={28} y={78} width={44} height={16} rx={2} className="da-fill-blue" />
      <text x={50} y={89} textAnchor="middle" fontSize={8} className="da-txt-blue">
        LINT
      </text>
      <text x={50} y={113} textAnchor="middle" fontSize={8} className="da-txt-emerald da-anim-step-1">
        PASS
      </text>

      {/* Connector 1 -> 2 */}
      <path d="M 78 98 H 94" className="da-stroke-blue da-anim-dash" />
      <path d="M 90 94 L 95 98 L 90 102" className="da-stroke-blue" />

      {/* Stage 2: BUILD */}
      <rect x={96} y={72} width={56} height={52} rx={5} className="da-plate" />
      <rect x={102} y={78} width={44} height={16} rx={2} className="da-fill-violet" />
      <text x={124} y={89} textAnchor="middle" fontSize={8} className="da-txt-violet">
        BUILD
      </text>
      <text x={124} y={113} textAnchor="middle" fontSize={8} className="da-txt-emerald da-anim-step-2">
        PASS
      </text>

      {/* Connector 2 -> 3 */}
      <path d="M 152 98 H 168" className="da-stroke-violet da-anim-dash" />
      <path d="M 164 94 L 169 98 L 164 102" className="da-stroke-violet" />

      {/* Stage 3: TEST */}
      <rect x={170} y={72} width={56} height={52} rx={5} className="da-plate" />
      <rect x={176} y={78} width={44} height={16} rx={2} className="da-fill-amber" />
      <text x={198} y={89} textAnchor="middle" fontSize={8} className="da-txt-amber">
        TEST
      </text>
      <text x={198} y={113} textAnchor="middle" fontSize={8} className="da-txt-emerald da-anim-step-3">
        PASS
      </text>

      {/* Connector 3 -> 4 */}
      <path d="M 226 98 H 242" className="da-stroke-emerald da-anim-dash" />
      <path d="M 238 94 L 243 98 L 238 102" className="da-stroke-emerald" />

      {/* Stage 4: MERGE */}
      <rect x={244} y={72} width={56} height={52} rx={5} className="da-plate-hi" />
      <rect x={250} y={78} width={44} height={16} rx={2} className="da-fill-emerald" />
      <text x={272} y={89} textAnchor="middle" fontSize={8} className="da-txt-emerald">
        MERGE
      </text>
      <text x={272} y={113} textAnchor="middle" fontSize={8} className="da-label-ink da-anim-pulse">
        MAIN
      </text>

      {/* Bottom progress rail */}
      <line x1={32} y1={152} x2={288} y2={152} className="da-hl-lo" />
      <circle cx={90} cy={152} r={3.5} className="da-fill-emerald da-anim-slide-long" />
      <text x={160} y={178} textAnchor="middle" fontSize={8}>
        EVERY COMMIT VERIFIED BEFORE MERGE
      </text>
    </g>
  ),

  containerization: () => (
    <g>
      {/* Sealed OCI Image */}
      <rect x={92} y={16} width={136} height={78} rx={6} className="da-plate-hi" />
      <text x={160} y={30} textAnchor="middle" fontSize={8} className="da-label-ink">
        OCI IMAGE · SEALED
      </text>
      <rect x={102} y={37} width={116} height={14} rx={2} className="da-fill-blue" />
      <text x={160} y={47} textAnchor="middle" fontSize={7.5} className="da-txt-blue">
        APP CODE
      </text>
      <rect x={102} y={54} width={116} height={14} rx={2} className="da-fill-violet" />
      <text x={160} y={64} textAnchor="middle" fontSize={7.5} className="da-txt-violet">
        RUNTIME
      </text>
      <rect x={102} y={71} width={116} height={14} rx={2} className="da-fill-emerald" />
      <text x={160} y={81} textAnchor="middle" fontSize={7.5} className="da-txt-emerald">
        SYS LIBS
      </text>

      {/* Distribution pipes */}
      <path d="M 136 94 V 108 H 80 V 122" className="da-stroke-blue da-anim-dash" />
      <path d="M 76 118 L 80 123 L 84 118" className="da-stroke-blue" />
      <path d="M 184 94 V 108 H 240 V 122" className="da-stroke-emerald da-anim-dash" />
      <path d="M 236 118 L 240 123 L 244 118" className="da-stroke-emerald" />

      {/* Dev Host */}
      <rect x={22} y={124} width={116} height={58} rx={5} className="da-plate" />
      <text x={80} y={139} textAnchor="middle" fontSize={8} className="da-label-ink">
        DEV HOST
      </text>
      <rect x={34} y={147} width={92} height={24} rx={3} className="da-fill-blue da-anim-pulse" />
      <text x={80} y={162} textAnchor="middle" fontSize={8} className="da-txt-blue">
        EXACT DIGEST
      </text>

      {/* Parity symbol */}
      <line x1={152} y1={150} x2={168} y2={150} className="da-hl-hi" />
      <line x1={152} y1={156} x2={168} y2={156} className="da-hl-hi" />

      {/* Prod Host */}
      <rect x={182} y={124} width={116} height={58} rx={5} className="da-plate" />
      <text x={240} y={139} textAnchor="middle" fontSize={8} className="da-label-ink">
        PROD HOST
      </text>
      <rect
        x={194}
        y={147}
        width={92}
        height={24}
        rx={3}
        className="da-fill-emerald da-anim-pulse da-delay-2"
      />
      <text x={240} y={162} textAnchor="middle" fontSize={8} className="da-txt-emerald">
        EXACT DIGEST
      </text>
    </g>
  ),

  "infrastructure-as-code": () => (
    <g>
      {/* Left declarative .tf file */}
      <rect x={20} y={30} width={108} height={140} rx={6} className="da-plate-hi" />
      <rect x={28} y={38} width={92} height={18} rx={3} className="da-fill-violet" />
      <text x={74} y={50} textAnchor="middle" fontSize={8.5} className="da-txt-violet">
        main.tf
      </text>

      {/* Subtle scan highlight */}
      <rect x={26} y={66} width={96} height={16} rx={2} className="da-fill-blue da-anim-scan-y" opacity={0.45} />

      <text x={32} y={77} fontSize={7.5} className="da-label-ink">
        resource &quot;vpc&quot;
      </text>
      <text x={32} y={99} fontSize={7.5} className="da-label-ink">
        resource &quot;vm&quot;
      </text>
      <text x={32} y={121} fontSize={7.5} className="da-label-ink">
        resource &quot;iam&quot;
      </text>
      <text x={32} y={154} fontSize={7.5} className="da-txt-emerald">
        state: synced
      </text>

      {/* Reconcile flows */}
      <text x={160} y={24} textAnchor="middle" fontSize={8}>
        PLAN · APPLY
      </text>
      <path d="M 128 100 C 160 100, 158 50, 192 50" className="da-stroke-blue da-anim-dash" />
      <path d="M 128 100 H 192" className="da-stroke-emerald da-anim-dash" />
      <path d="M 128 100 C 160 100, 158 150, 192 150" className="da-stroke-amber da-anim-dash" />
      <path d="M 188 46 L 193 50 L 188 54" className="da-stroke-blue" />
      <path d="M 188 96 L 193 100 L 188 104" className="da-stroke-emerald" />
      <path d="M 188 146 L 193 150 L 188 154" className="da-stroke-amber" />

      {/* Reconciled cloud blocks */}
      <rect x={194} y={30} width={106} height={40} rx={5} className="da-plate" />
      <rect x={200} y={38} width={32} height={24} rx={3} className="da-fill-blue" />
      <text x={216} y={53} textAnchor="middle" fontSize={8} className="da-txt-blue">
        VPC
      </text>
      <text x={240} y={53} fontSize={8} className="da-label-ink">
        NET / SG
      </text>
      <circle cx={290} cy={50} r={2.5} className="da-fill-emerald da-anim-pulse" />

      <rect x={194} y={80} width={106} height={40} rx={5} className="da-plate" />
      <rect x={200} y={88} width={32} height={24} rx={3} className="da-fill-emerald" />
      <text x={216} y={103} textAnchor="middle" fontSize={8} className="da-txt-emerald">
        VM
      </text>
      <text x={240} y={103} fontSize={8} className="da-label-ink">
        COMPUTE
      </text>
      <circle cx={290} cy={100} r={2.5} className="da-fill-emerald da-anim-pulse da-delay-1" />

      <rect x={194} y={130} width={106} height={40} rx={5} className="da-plate" />
      <rect x={200} y={138} width={32} height={24} rx={3} className="da-fill-amber" />
      <text x={216} y={153} textAnchor="middle" fontSize={8} className="da-txt-amber">
        IAM
      </text>
      <text x={240} y={153} fontSize={8} className="da-label-ink">
        ROLES
      </text>
      <circle cx={290} cy={150} r={2.5} className="da-fill-emerald da-anim-pulse da-delay-2" />
    </g>
  ),

  "blue-green-deployment": () => (
    <g>
      {/* Incoming 100% traffic */}
      <rect x={18} y={76} width={56} height={48} rx={5} className="da-plate" />
      <text x={46} y={97} textAnchor="middle" fontSize={9.5} className="da-label-ink">
        100%
      </text>
      <text x={46} y={112} textAnchor="middle" fontSize={7.5}>
        LIVE
      </text>

      <path d="M 74 100 H 102" className="da-stroke-blue da-anim-dash" />
      <path d="M 98 96 L 103 100 L 98 104" className="da-stroke-blue" />

      {/* Center Router Toggle */}
      <rect x={104} y={68} width={56} height={64} rx={6} className="da-plate-hi" />
      <text x={132} y={85} textAnchor="middle" fontSize={8} className="da-label-ink">
        ROUTER
      </text>
      <circle cx={116} cy={106} r={3} className="da-fill-emerald" />
      <line x1={116} y1={106} x2={146} y2={106} className="da-stroke-emerald da-anim-breaker" />
      <circle cx={148} cy={92} r={2.5} className="da-fill-blue" />
      <circle cx={148} cy={116} r={2.5} className="da-fill-emerald" />

      {/* Router to Blue (standby / instant rollback) */}
      <path d="M 160 88 C 178 88, 178 56, 196 56" className="da-hl-mid da-anim-dash-rev" />
      {/* Router to Green (active) */}
      <path d="M 160 112 C 178 112, 178 144, 196 144" className="da-stroke-emerald da-anim-dash" />
      <path d="M 192 140 L 197 144 L 192 148" className="da-stroke-emerald" />

      {/* Blue Stack v1 */}
      <rect x={198} y={24} width={104} height={62} rx={6} className="da-plate" />
      <rect x={206} y={32} width={88} height={20} rx={3} className="da-fill-blue" />
      <text x={250} y={45} textAnchor="middle" fontSize={8.5} className="da-txt-blue">
        BLUE · v1
      </text>
      <text x={250} y={72} textAnchor="middle" fontSize={8}>
        HOT STANDBY
      </text>

      {/* Green Stack v2 */}
      <rect x={198} y={114} width={104} height={62} rx={6} className="da-plate-hi" />
      <rect x={206} y={122} width={88} height={20} rx={3} className="da-fill-emerald" />
      <text x={250} y={135} textAnchor="middle" fontSize={8.5} className="da-txt-emerald">
        GREEN · v2
      </text>
      <text x={250} y={162} textAnchor="middle" fontSize={8} className="da-txt-emerald da-anim-pulse">
        ACTIVE 100%
      </text>

      <text x={160} y={191} textAnchor="middle" fontSize={8}>
        INSTANT CUTOVER · SECOND-LEVEL ROLLBACK
      </text>
    </g>
  ),

  "canary-release": () => (
    <g>
      {/* Splitter */}
      <rect x={18} y={70} width={66} height={60} rx={6} className="da-plate-hi" />
      <text x={51} y={96} textAnchor="middle" fontSize={8.5} className="da-label-ink">
        SPLITTER
      </text>
      <text x={51} y={111} textAnchor="middle" fontSize={7.5}>
        GATEWAY
      </text>

      {/* 95% Stable stream */}
      <path d="M 84 88 C 122 88, 126 52, 162 52" className="da-stroke-blue da-anim-dash" />
      <path d="M 158 48 L 163 52 L 158 56" className="da-stroke-blue" />
      <rect x={102} y={40} width={36} height={18} rx={3} className="da-fill-blue" />
      <text x={120} y={52} textAnchor="middle" fontSize={8.5} className="da-txt-blue">
        95%
      </text>

      {/* 5% Canary stream */}
      <path d="M 84 112 C 122 112, 126 142, 162 142" className="da-stroke-amber da-anim-dash-slow" />
      <path d="M 158 138 L 163 142 L 158 146" className="da-stroke-amber" />
      <rect x={102} y={136} width={36} height={18} rx={3} className="da-fill-amber" />
      <text x={120} y={148} textAnchor="middle" fontSize={8.5} className="da-txt-amber">
        5%
      </text>

      {/* Stable v1 pool */}
      <rect x={164} y={24} width={136} height={58} rx={6} className="da-plate" />
      <rect x={172} y={32} width={68} height={18} rx={3} className="da-fill-blue" />
      <text x={206} y={44} textAnchor="middle" fontSize={8} className="da-txt-blue">
        STABLE v1
      </text>
      <rect x={172} y={58} width={24} height={14} rx={2} className="da-fill-blue" />
      <rect x={202} y={58} width={24} height={14} rx={2} className="da-fill-blue" />
      <rect x={232} y={58} width={24} height={14} rx={2} className="da-fill-blue" />
      <rect x={262} y={58} width={24} height={14} rx={2} className="da-fill-blue" />

      {/* Canary v2 + live metrics check */}
      <rect x={164} y={102} width={136} height={74} rx={6} className="da-plate-hi" />
      <rect x={172} y={110} width={68} height={18} rx={3} className="da-fill-amber" />
      <text x={206} y={122} textAnchor="middle" fontSize={8} className="da-txt-amber">
        CANARY v2
      </text>
      <text x={288} y={122} textAnchor="end" fontSize={8} className="da-txt-emerald da-anim-pulse">
        SLI OK
      </text>
      <text x={172} y={144} fontSize={7.5}>
        ERR 0.0% · P99 18ms
      </text>
      <rect x={172} y={154} width={118} height={8} rx={4} className="da-subtle" />
      <rect x={172} y={154} width={86} height={8} rx={4} className="da-fill-emerald da-anim-meter" />
    </g>
  ),

  "immutable-infrastructure": () => (
    <g>
      {/* Forbidden SSH header */}
      <rect x={102} y={16} width={116} height={22} rx={4} className="da-fill-rose" />
      <text x={160} y={30} textAnchor="middle" fontSize={8.5} className="da-txt-rose">
        NO SSH PATCHING
      </text>

      {/* Old broken server v1 */}
      <g opacity={0.7}>
        <rect x={22} y={58} width={96} height={92} rx={6} className="da-plate" />
        <rect x={30} y={66} width={80} height={18} rx={3} className="da-fill-rose" />
        <text x={70} y={78} textAnchor="middle" fontSize={8} className="da-txt-rose">
          SERVER v1
        </text>
        <path d="M 60 100 L 80 120 M 80 100 L 60 120" className="da-stroke-rose" />
        <text x={70} y={139} textAnchor="middle" fontSize={8} className="da-txt-rose">
          DISCARD
        </text>
      </g>

      {/* Replacement pipeline */}
      <text x={160} y={92} textAnchor="middle" fontSize={8} className="da-label-ink">
        REBUILD
      </text>
      <path d="M 122 104 H 196" className="da-stroke-emerald da-anim-dash" />
      <path d="M 192 100 L 197 104 L 192 108" className="da-stroke-emerald" />
      <circle cx={136} cy={104} r={3.5} className="da-fill-emerald da-anim-slide-short" />

      {/* Fresh immutable image v2 */}
      <rect x={202} y={58} width={96} height={92} rx={6} className="da-plate-hi" />
      <rect x={210} y={66} width={80} height={18} rx={3} className="da-fill-emerald" />
      <text x={250} y={78} textAnchor="middle" fontSize={8} className="da-txt-emerald">
        IMAGE v2
      </text>
      <circle cx={250} cy={110} r={14} className="da-stroke-emerald da-anim-pulse" />
      <path d="M 244 110 L 248 114 L 257 105" className="da-stroke-emerald" />
      <text x={250} y={139} textAnchor="middle" fontSize={8} className="da-txt-emerald">
        FRESH BOOT
      </text>

      <text x={160} y={178} textAnchor="middle" fontSize={8}>
        REPLACE INSTANCE · ZERO CONFIG DRIFT
      </text>
    </g>
  ),

  "dependency-lockfiles": () => (
    <g>
      {/* Left manifest package.json */}
      <rect x={16} y={50} width={76} height={100} rx={5} className="da-plate" />
      <rect x={22} y={58} width={64} height={16} rx={2} className="da-fill-amber" />
      <text x={54} y={69} textAnchor="middle" fontSize={8} className="da-txt-amber">
        pkg.json
      </text>
      <text x={24} y={96} fontSize={7.5}>
        react ^19
      </text>
      <text x={24} y={114} fontSize={7.5}>
        vite ^6
      </text>
      <text x={24} y={132} fontSize={7.5}>
        zod ^3
      </text>

      {/* Arrow into Lockfile */}
      <path d="M 92 100 H 114" className="da-hl-hi" />
      <path d="M 110 96 L 115 100 L 110 104" className="da-hl-hi" />

      {/* Center Lockfile SHA vault */}
      <rect x={116} y={28} width={90} height={144} rx={6} className="da-plate-hi" />
      <rect x={124} y={36} width={74} height={18} rx={3} className="da-fill-blue" />
      <text x={161} y={48} textAnchor="middle" fontSize={8} className="da-txt-blue">
        LOCKFILE
      </text>

      {/* Padlock hairline icon */}
      <path d="M 155 72 V 67 A 6 6 0 0 1 167 67 V 72" className="da-stroke-blue" />
      <rect x={152} y={72} width={18} height={13} rx={2} className="da-plate" />

      <text x={161} y={106} textAnchor="middle" fontSize={7.5} className="da-label-ink">
        19.0.0 #a9f
      </text>
      <text x={161} y={124} textAnchor="middle" fontSize={7.5} className="da-label-ink">
        6.2.1 #c4e
      </text>
      <text x={161} y={142} textAnchor="middle" fontSize={7.5} className="da-label-ink">
        3.24.2 #7b1
      </text>
      <text x={161} y={161} textAnchor="middle" fontSize={7.5} className="da-txt-emerald da-anim-pulse">
        SHA-512 PINNED
      </text>

      {/* Distribution arrows to identical machines */}
      <path d="M 206 84 C 218 84, 218 64, 230 64" className="da-stroke-emerald da-anim-dash" />
      <path d="M 226 60 L 231 64 L 226 68" className="da-stroke-emerald" />
      <path d="M 206 116 C 218 116, 218 136, 230 136" className="da-stroke-emerald da-anim-dash" />
      <path d="M 226 132 L 231 136 L 226 140" className="da-stroke-emerald" />

      {/* Machine 1: DEV */}
      <rect x={232} y={42} width={72} height={44} rx={5} className="da-fill-emerald" />
      <text x={268} y={61} textAnchor="middle" fontSize={8} className="da-txt-emerald">
        DEV BOX
      </text>
      <text x={268} y={75} textAnchor="middle" fontSize={7.5} className="da-txt-emerald">
        SAME TREE
      </text>

      {/* Machine 2: CI */}
      <rect x={232} y={114} width={72} height={44} rx={5} className="da-fill-emerald" />
      <text x={268} y={133} textAnchor="middle" fontSize={8} className="da-txt-emerald">
        CI BUILD
      </text>
      <text x={268} y={147} textAnchor="middle" fontSize={7.5} className="da-txt-emerald">
        SAME TREE
      </text>
    </g>
  )
};
