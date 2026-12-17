import type { ReactElement } from "react";

export const CAT03_ILLUSTRATIONS: Record<string, () => ReactElement> = {
  "api-idempotency": () => (
    <g>
      {/* Incoming duplicate requests */}
      <text x={52} y={24} fontSize={8.5} textAnchor="middle">
        Key: #9A
      </text>
      <g>
        <rect x={20} y={36} width={64} height={26} rx={5} className="da-plate" />
        <text x={52} y={52} fontSize={8.5} textAnchor="middle" className="da-label-ink">
          POST #1
        </text>
      </g>
      <g>
        <rect x={20} y={84} width={64} height={26} rx={5} className="da-plate" />
        <text x={52} y={100} fontSize={8.5} textAnchor="middle">
          POST #2
        </text>
      </g>
      <g>
        <rect x={20} y={132} width={64} height={26} rx={5} className="da-plate" />
        <text x={52} y={148} fontSize={8.5} textAnchor="middle">
          POST #3
        </text>
      </g>

      {/* Flow lines to Dedupe Gate */}
      <path d="M84 49 H104 L118 82" className="da-stroke-blue da-anim-dash" />
      <path d="M84 97 H118" className="da-hl-mid da-anim-dash da-delay-1" />
      <path d="M84 145 H104 L118 112" className="da-hl-mid da-anim-dash da-delay-2" />

      {/* Central Dedupe Gate */}
      <rect x={118} y={56} width={76} height={84} rx={8} className="da-plate-hi" />
      <text x={156} y={76} fontSize={8.5} textAnchor="middle" className="da-label-ink">
        DEDUPE
      </text>
      <rect x={128} y={86} width={56} height={20} rx={4} className="da-fill-blue" />
      <text x={156} y={99} fontSize={8.5} textAnchor="middle" className="da-txt-blue">
        #9A LOCK
      </text>
      <text x={156} y={126} fontSize={8} textAnchor="middle">
        1st exec
      </text>

      {/* Output paths */}
      <path d="M194 78 H222" className="da-stroke-emerald da-anim-dash" />
      <path d="M217 74 L223 78 L217 82" className="da-stroke-emerald" />

      <path d="M194 120 H222" className="da-stroke-amber da-anim-dash-slow da-delay-1" />
      <path d="M217 116 L223 120 L217 124" className="da-stroke-amber" />

      {/* Right top: Execute once */}
      <rect x={226} y={48} width={74} height={54} rx={7} className="da-fill-emerald da-anim-pulse" />
      <text x={263} y={70} fontSize={9.5} textAnchor="middle" className="da-txt-emerald">
        EXEC ×1
      </text>
      <text x={263} y={88} fontSize={8.5} textAnchor="middle" className="da-label-ink">
        200 OK
      </text>

      {/* Right bottom: Cached replay */}
      <rect x={226} y={110} width={74} height={54} rx={7} className="da-fill-amber" />
      <text x={263} y={132} fontSize={9} textAnchor="middle" className="da-txt-amber">
        CACHED
      </text>
      <text x={263} y={150} fontSize={8.5} textAnchor="middle" className="da-label-ink">
        200 OK
      </text>

      {/* Bottom caption */}
      <text x={160} y={184} fontSize={8.5} textAnchor="middle">
        3 retries → 1 mutation · identical response
      </text>
    </g>
  ),

  "contract-first": () => (
    <g>
      {/* Left: Frontend parallel track */}
      <rect x={18} y={44} width={76} height={104} rx={7} className="da-plate" />
      <text x={56} y={64} fontSize={9} textAnchor="middle" className="da-label-ink">
        Frontend
      </text>
      <rect x={28} y={76} width={56} height={22} rx={4} className="da-fill-emerald" />
      <text x={56} y={90} fontSize={8} textAnchor="middle" className="da-txt-emerald">
        TS Types
      </text>
      <rect x={28} y={108} width={56} height={22} rx={4} className="da-subtle" />
      <text x={56} y={122} fontSize={8} textAnchor="middle">
        Mock UI
      </text>

      {/* Right: Backend parallel track */}
      <rect x={226} y={44} width={76} height={104} rx={7} className="da-plate" />
      <text x={264} y={64} fontSize={9} textAnchor="middle" className="da-label-ink">
        Backend
      </text>
      <rect x={236} y={76} width={56} height={22} rx={4} className="da-fill-violet" />
      <text x={264} y={90} fontSize={8} textAnchor="middle" className="da-txt-violet">
        Handlers
      </text>
      <rect x={236} y={108} width={56} height={22} rx={4} className="da-subtle" />
      <text x={264} y={122} fontSize={8} textAnchor="middle">
        Validator
      </text>

      {/* Branch arrows from central spec */}
      <path d="M122 96 H98" className="da-stroke-emerald da-anim-dash" />
      <path d="M103 92 L97 96 L103 100" className="da-stroke-emerald" />

      <path d="M198 96 H222" className="da-stroke-violet da-anim-dash" />
      <path d="M217 92 L223 96 L217 100" className="da-stroke-violet" />

      {/* Center: OpenAPI Spec */}
      <rect x={122} y={36} width={76} height={120} rx={8} className="da-plate-hi" />
      <rect x={132} y={46} width={56} height={20} rx={4} className="da-fill-blue" />
      <text x={160} y={59} fontSize={8.5} textAnchor="middle" className="da-txt-blue">
        OpenAPI
      </text>
      <line x1={134} y1={82} x2={186} y2={82} className="da-hl-mid" />
      <text x={160} y={97} fontSize={8} textAnchor="middle">
        paths:
      </text>
      <text x={160} y={114} fontSize={8} textAnchor="middle">
        schema:
      </text>
      <text x={160} y={131} fontSize={8} textAnchor="middle">
        errors:
      </text>
      <circle cx={160} cy={145} r={3} className="da-fill-blue da-anim-pulse" />

      {/* Footer status */}
      <rect x={110} y={168} width={100} height={18} rx={4} className="da-fill-blue" />
      <text x={160} y={180} fontSize={8.5} textAnchor="middle" className="da-txt-blue">
        Parallel Tracks
      </text>
    </g>
  ),

  "cursor-pagination": () => (
    <g>
      {/* Faded OFFSET anti-pattern arc */}
      <path
        d="M42 94 Q112 52 182 94"
        className="da-hl-lo"
        strokeDasharray="3 3"
      />
      <text x={112} y={67} fontSize={8} textAnchor="middle">
        OFFSET scan ×
      </text>

      {/* Cursor badge and direct seek arc */}
      <rect x={22} y={22} width={86} height={24} rx={5} className="da-fill-blue" />
      <text x={65} y={37} fontSize={8.5} textAnchor="middle" className="da-txt-blue">
        after=id_42
      </text>

      <path
        d="M108 34 C166 34 202 48 214 90"
        className="da-stroke-emerald da-anim-dash"
      />
      <path d="M210 85 L214 92 L219 86" className="da-stroke-emerald" />

      {/* Record row strip */}
      <rect x={22} y={96} width={40} height={38} rx={5} className="da-subtle" />
      <text x={42} y={119} fontSize={8} textAnchor="middle">
        id_39
      </text>

      <rect x={68} y={96} width={40} height={38} rx={5} className="da-subtle" />
      <text x={88} y={119} fontSize={8} textAnchor="middle">
        id_40
      </text>

      <rect x={114} y={96} width={40} height={38} rx={5} className="da-subtle" />
      <text x={134} y={119} fontSize={8} textAnchor="middle">
        id_41
      </text>

      <rect x={160} y={96} width={40} height={38} rx={5} className="da-plate" />
      <text x={180} y={119} fontSize={8} textAnchor="middle" className="da-label-ink">
        id_42
      </text>

      {/* Cursor marker divider */}
      <line x1={206} y1={88} x2={206} y2={142} className="da-stroke-emerald da-anim-pulse" />

      {/* Target fetched slice */}
      <rect x={212} y={96} width={40} height={38} rx={5} className="da-fill-emerald da-anim-step-1" />
      <text x={232} y={119} fontSize={8.5} textAnchor="middle" className="da-txt-emerald">
        id_43
      </text>

      <rect x={258} y={96} width={40} height={38} rx={5} className="da-fill-emerald da-anim-step-2" />
      <text x={278} y={119} fontSize={8.5} textAnchor="middle" className="da-txt-emerald">
        id_44
      </text>

      {/* Slice bracket & caption */}
      <path d="M214 146 V154 H296 V146" className="da-stroke-emerald" />
      <text x={255} y={170} fontSize={8.5} textAnchor="middle" className="da-txt-emerald">
        Next Slice
      </text>
      <text x={96} y={170} fontSize={8.5} textAnchor="middle">
        B+ Index Seek · O(log N)
      </text>
    </g>
  ),

  "unified-error-codes": () => (
    <g>
      {/* Chaotic raw error strings on left */}
      <rect x={20} y={36} width={76} height={24} rx={4} className="da-fill-rose" />
      <text x={58} y={51} fontSize={8} textAnchor="middle" className="da-txt-rose">
        "err: fail!"
      </text>

      <rect x={28} y={84} width={74} height={24} rx={4} className="da-fill-rose" />
      <text x={65} y={99} fontSize={8} textAnchor="middle" className="da-txt-rose">
        500 HTML
      </text>

      <rect x={18} y={132} width={82} height={24} rx={4} className="da-fill-rose" />
      <text x={59} y={147} fontSize={8} textAnchor="middle" className="da-txt-rose">
        "no balance"
      </text>

      {/* Funnel to normalized schema */}
      <path d="M98 48 L124 96" className="da-hl-mid da-anim-dash" />
      <path d="M104 96 H124" className="da-hl-mid da-anim-dash da-delay-1" />
      <path d="M102 144 L124 96" className="da-hl-mid da-anim-dash da-delay-2" />

      <circle cx={132} cy={96} r={11} className="da-plate-hi" />
      <text x={132} y={99} fontSize={8} textAnchor="middle" className="da-label-ink">
        {"{}"}
      </text>
      <path d="M143 96 H164" className="da-stroke-blue da-anim-dash" />
      <path d="M159 92 L165 96 L159 100" className="da-stroke-blue" />

      {/* Standardized RFC 9457 JSON Error Card */}
      <rect x={168} y={34} width={132} height={128} rx={8} className="da-plate-hi" />
      <rect x={178} y={44} width={112} height={20} rx={4} className="da-fill-blue" />
      <text x={234} y={57} fontSize={8.5} textAnchor="middle" className="da-txt-blue">
        HTTP 422 · RFC 9457
      </text>

      <text x={180} y={84} fontSize={8.5} className="da-label-ink">
        code:
      </text>
      <rect x={214} y={73} width={76} height={16} rx={3} className="da-fill-amber" />
      <text x={252} y={84} fontSize={8} textAnchor="middle" className="da-txt-amber">
        LOW_BAL
      </text>

      <text x={180} y={110} fontSize={8.5} className="da-label-ink">
        msg:
      </text>
      <text x={214} y={110} fontSize={8.5}>
        "Insufficient"
      </text>

      <text x={180} y={136} fontSize={8.5} className="da-label-ink">
        trace:
      </text>
      <rect x={214} y={125} width={76} height={16} rx={3} className="da-fill-emerald da-anim-pulse" />
      <text x={252} y={136} fontSize={8} textAnchor="middle" className="da-txt-emerald">
        tr_8f2a9
      </text>

      <text x={160} y={182} fontSize={8.5} textAnchor="middle">
        Raw strings → Structured machine contract
      </text>
    </g>
  ),

  "conditional-etag": () => (
    <g>
      {/* Client Node */}
      <rect x={20} y={48} width={76} height={96} rx={8} className="da-plate" />
      <text x={58} y={70} fontSize={9.5} textAnchor="middle" className="da-label-ink">
        Client
      </text>
      <rect x={30} y={84} width={56} height={22} rx={4} className="da-fill-blue" />
      <text x={58} y={98} fontSize={8.5} textAnchor="middle" className="da-txt-blue">
        ETag "v7"
      </text>
      <text x={58} y={128} fontSize={8} textAnchor="middle">
        Local Cache
      </text>

      {/* Server Node */}
      <rect x={224} y={48} width={76} height={96} rx={8} className="da-plate-hi" />
      <text x={262} y={70} fontSize={9.5} textAnchor="middle" className="da-label-ink">
        Server
      </text>
      <rect x={234} y={84} width={56} height={22} rx={4} className="da-fill-emerald da-anim-pulse" />
      <text x={262} y={98} fontSize={8.5} textAnchor="middle" className="da-txt-emerald">
        Ver "v7"
      </text>
      <text x={262} y={128} fontSize={8} textAnchor="middle" className="da-txt-emerald">
        Match ✓
      </text>

      {/* Top request arrow */}
      <text x={160} y={56} fontSize={8.5} textAnchor="middle" className="da-label-ink">
        If-None-Match: "v7"
      </text>
      <path d="M98 68 H218" className="da-stroke-blue da-anim-dash" />
      <path d="M213 64 L219 68 L213 72" className="da-stroke-blue" />

      {/* Bottom 304 bounce back */}
      <path d="M222 124 H102" className="da-stroke-emerald da-anim-dash" />
      <path d="M107 120 L101 124 L107 128" className="da-stroke-emerald" />

      <rect x={110} y={102} width={100} height={18} rx={4} className="da-fill-emerald" />
      <text x={160} y={114} fontSize={8.5} textAnchor="middle" className="da-txt-emerald">
        304 Not Modified
      </text>

      {/* Bandwidth saved footer */}
      <text x={160} y={176} fontSize={8.5} textAnchor="middle">
        Empty body · 0 KB payload transfer
      </text>
    </g>
  ),

  "api-versioning": () => (
    <g>
      {/* Clients on left */}
      <rect x={18} y={36} width={72} height={44} rx={6} className="da-plate" />
      <text x={54} y={55} fontSize={8.5} textAnchor="middle" className="da-label-ink">
        Legacy App
      </text>
      <text x={54} y={70} fontSize={8} textAnchor="middle" className="da-txt-amber">
        /v1
      </text>

      <rect x={18} y={116} width={72} height={44} rx={6} className="da-plate" />
      <text x={54} y={135} fontSize={8.5} textAnchor="middle" className="da-label-ink">
        New App
      </text>
      <text x={54} y={150} fontSize={8} textAnchor="middle" className="da-txt-blue">
        /v2
      </text>

      {/* Lines into Gateway */}
      <path d="M90 58 H110 L124 84" className="da-stroke-amber da-anim-dash-slow" />
      <path d="M90 138 H110 L124 112" className="da-stroke-blue da-anim-dash" />

      {/* Gateway Router */}
      <rect x={124} y={64} width={68} height={68} rx={8} className="da-plate-hi" />
      <text x={158} y={92} fontSize={9} textAnchor="middle" className="da-label-ink">
        Gateway
      </text>
      <text x={158} y={108} fontSize={8} textAnchor="middle">
        Router
      </text>
      <circle cx={158} cy={120} r={3} className="da-fill-blue da-anim-pulse" />

      {/* Split outputs to isolated handlers */}
      <path d="M192 84 L208 58 H224" className="da-stroke-amber da-anim-dash-slow" />
      <path d="M219 54 L225 58 L219 62" className="da-stroke-amber" />

      <path d="M192 112 L208 138 H224" className="da-stroke-blue da-anim-dash" />
      <path d="M219 134 L225 138 L219 142" className="da-stroke-blue" />

      {/* Versioned APIs on right */}
      <rect x={228} y={34} width={74} height={48} rx={6} className="da-fill-amber" />
      <text x={265} y={54} fontSize={9.5} textAnchor="middle" className="da-txt-amber">
        API /v1
      </text>
      <text x={265} y={70} fontSize={8} textAnchor="middle">
        Stable · Sunset
      </text>

      <rect x={228} y={114} width={74} height={48} rx={6} className="da-fill-blue" />
      <text x={265} y={134} fontSize={9.5} textAnchor="middle" className="da-txt-blue">
        API /v2
      </text>
      <text x={265} y={150} fontSize={8} textAnchor="middle">
        Current
      </text>

      <text x={160} y={184} fontSize={8.5} textAnchor="middle">
        Isolated contracts · Zero breaking upgrades
      </text>
    </g>
  ),

  "request-batching": () => (
    <g>
      {/* 4 fragmented small requests */}
      <circle cx={40} cy={42} r={9} className="da-fill-blue da-anim-pulse" />
      <text x={40} y={45} fontSize={8} textAnchor="middle" className="da-txt-blue">
        1
      </text>

      <circle cx={40} cy={78} r={9} className="da-fill-blue da-anim-pulse da-delay-1" />
      <text x={40} y={81} fontSize={8} textAnchor="middle" className="da-txt-blue">
        2
      </text>

      <circle cx={40} cy={114} r={9} className="da-fill-blue da-anim-pulse da-delay-2" />
      <text x={40} y={117} fontSize={8} textAnchor="middle" className="da-txt-blue">
        3
      </text>

      <circle cx={40} cy={150} r={9} className="da-fill-blue da-anim-pulse da-delay-3" />
      <text x={40} y={153} fontSize={8} textAnchor="middle" className="da-txt-blue">
        4
      </text>

      {/* Converging curves */}
      <path d="M51 42 C78 42 86 86 112 96" className="da-hl-mid da-anim-dash" />
      <path d="M51 78 C78 78 88 92 112 96" className="da-hl-mid da-anim-dash da-delay-1" />
      <path d="M51 114 C78 114 88 100 112 96" className="da-hl-mid da-anim-dash da-delay-2" />
      <path d="M51 150 C78 150 86 106 112 96" className="da-hl-mid da-anim-dash da-delay-3" />

      {/* Wire track */}
      <line x1={112} y1={96} x2={232} y2={96} className="da-hl-edge" />
      <path d="M227 92 L233 96 L227 100" className="da-hl-hi" />

      {/* Bundled batch packet gliding along wire */}
      <g className="da-anim-ping-x">
        <rect x={122} y={76} width={72} height={40} rx={7} className="da-plate-hi" />
        <rect x={129} y={84} width={12} height={24} rx={3} className="da-fill-blue" />
        <rect x={144} y={84} width={12} height={24} rx={3} className="da-fill-blue" />
        <rect x={159} y={84} width={12} height={24} rx={3} className="da-fill-blue" />
        <rect x={174} y={84} width={12} height={24} rx={3} className="da-fill-blue" />
      </g>

      <text x={172} y={62} fontSize={8.5} textAnchor="middle" className="da-label-ink">
        1× Batch Packet
      </text>

      {/* Server box on right */}
      <rect x={238} y={60} width={62} height={72} rx={8} className="da-plate-hi" />
      <text x={269} y={90} fontSize={9.5} textAnchor="middle" className="da-label-ink">
        Server
      </text>
      <rect x={248} y={102} width={42} height={16} rx={3} className="da-fill-emerald" />
      <text x={269} y={113} fontSize={8} textAnchor="middle" className="da-txt-emerald">
        1 RTT
      </text>

      <text x={160} y={180} fontSize={8.5} textAnchor="middle">
        4 fragmented calls → 1 bundled batchGet
      </text>
    </g>
  ),

  "server-sent-events": () => (
    <g>
      {/* Server */}
      <rect x={18} y={54} width={68} height={84} rx={8} className="da-plate-hi" />
      <text x={52} y={84} fontSize={9.5} textAnchor="middle" className="da-label-ink">
        Server
      </text>
      <rect x={28} y={96} width={48} height={18} rx={4} className="da-fill-blue" />
      <text x={52} y={108} fontSize={8} textAnchor="middle" className="da-txt-blue">
        Stream
      </text>

      {/* Persistent one-way HTTP pipe */}
      <line x1={88} y1={84} x2={232} y2={84} className="da-hl-lo" />
      <line x1={88} y1={108} x2={232} y2={108} className="da-hl-lo" />
      <line x1={90} y1={96} x2={228} y2={96} className="da-stroke-blue da-anim-dash" />
      <path d="M223 92 L229 96 L223 100" className="da-stroke-blue" />

      {/* Streaming data chunks */}
      <g className="da-anim-slide">
        <rect x={92} y={86} width={42} height={20} rx={4} className="da-fill-emerald" />
        <text x={113} y={99} fontSize={8} textAnchor="middle" className="da-txt-emerald">
          data:1
        </text>
      </g>
      <g className="da-anim-slide da-delay-2">
        <rect x={92} y={86} width={42} height={20} rx={4} className="da-fill-blue" />
        <text x={113} y={99} fontSize={8} textAnchor="middle" className="da-txt-blue">
          data:2
        </text>
      </g>
      <g className="da-anim-slide da-delay-4">
        <rect x={92} y={86} width={42} height={20} rx={4} className="da-fill-violet" />
        <text x={113} y={99} fontSize={8} textAnchor="middle" className="da-txt-violet">
          data:3
        </text>
      </g>

      {/* Client */}
      <rect x={234} y={54} width={68} height={84} rx={8} className="da-plate" />
      <text x={268} y={84} fontSize={9.5} textAnchor="middle" className="da-label-ink">
        Client
      </text>
      <rect x={242} y={96} width={52} height={18} rx={4} className="da-fill-emerald" />
      <text x={268} y={108} fontSize={7.5} textAnchor="middle" className="da-txt-emerald">
        EventSrc
      </text>

      {/* Header & Footer annotations */}
      <text x={160} y={40} fontSize={8.5} textAnchor="middle" className="da-label-ink">
        Content-Type: text/event-stream
      </text>
      <text x={160} y={172} fontSize={8.5} textAnchor="middle">
        Persistent one-way HTTP · auto reconnect
      </text>
    </g>
  ),

  "webhook-callbacks": () => (
    <g>
      {/* Client & Listener */}
      <rect x={20} y={36} width={74} height={124} rx={8} className="da-plate" />
      <text x={57} y={56} fontSize={9.5} textAnchor="middle" className="da-label-ink">
        Client
      </text>
      <rect x={30} y={66} width={54} height={20} rx={4} className="da-subtle" />
      <text x={57} y={79} fontSize={8} textAnchor="middle">
        Submit
      </text>
      <rect x={30} y={124} width={54} height={22} rx={4} className="da-fill-blue" />
      <text x={57} y={138} fontSize={7.5} textAnchor="middle" className="da-txt-blue">
        /webhook
      </text>

      {/* Top sync request + 202 Accepted */}
      <path d="M96 52 H214" className="da-hl-edge da-anim-dash" />
      <path d="M209 48 L215 52 L209 56" className="da-hl-hi" />
      <text x={155} y={44} fontSize={8} textAnchor="middle">
        POST /jobs
      </text>

      <path d="M216 74 H98" className="da-stroke-emerald da-anim-dash" />
      <path d="M103 70 L97 74 L103 78" className="da-stroke-emerald" />
      <rect x={115} y={64} width={80} height={18} rx={4} className="da-fill-emerald" />
      <text x={155} y={76} fontSize={8} textAnchor="middle" className="da-txt-emerald">
        202 Accepted
      </text>

      {/* API Node */}
      <rect x={218} y={36} width={82} height={48} rx={7} className="da-plate-hi" />
      <text x={259} y={64} fontSize={9.5} textAnchor="middle" className="da-label-ink">
        API Gate
      </text>

      {/* Async handoff down to worker */}
      <path d="M259 84 V110" className="da-stroke-amber da-anim-dash" />
      <path d="M255 106 L259 112 L263 106" className="da-stroke-amber" />

      {/* Background Worker */}
      <rect x={218} y={114} width={82} height={46} rx={7} className="da-fill-amber" />
      <text x={259} y={134} fontSize={9} textAnchor="middle" className="da-txt-amber">
        Worker
      </text>
      <text x={259} y={149} fontSize={8} textAnchor="middle">
        Async Job
      </text>

      {/* Signed callback POST returning later */}
      <path d="M216 136 H98" className="da-stroke-blue da-anim-dash da-delay-2" />
      <path d="M103 132 L97 136 L103 140" className="da-stroke-blue" />
      <text x={156} y={128} fontSize={8} textAnchor="middle" className="da-txt-blue">
        POST + HMAC
      </text>

      <text x={160} y={182} fontSize={8.5} textAnchor="middle">
        Fast 202 ack · Signed callback on completion
      </text>
    </g>
  ),

  "graceful-schema-evolution": () => (
    <g>
      {/* Central Payload Schema */}
      <rect x={22} y={34} width={144} height={128} rx={8} className="da-plate-hi" />
      <text x={94} y={53} fontSize={9} textAnchor="middle" className="da-label-ink">
        Response Schema
      </text>

      {/* Existing intact fields */}
      <rect x={34} y={64} width={120} height={24} rx={4} className="da-subtle" />
      <text x={44} y={79} fontSize={8.5} className="da-label-ink">
        id: "u_102"
      </text>

      <rect x={34} y={94} width={120} height={24} rx={4} className="da-subtle" />
      <text x={44} y={109} fontSize={8.5} className="da-label-ink">
        name: "Lin"
      </text>

      {/* Additive optional v2 field */}
      <rect x={34} y={124} width={120} height={26} rx={4} className="da-fill-emerald da-anim-pulse" />
      <text x={44} y={140} fontSize={8.5} className="da-txt-emerald">
        +v2: avatar?
      </text>

      {/* Connections to v1 and v2 readers */}
      <path d="M166 86 H196 L216 64" className="da-stroke-blue da-anim-dash-slow" />
      <path d="M210 64 L217 63 L215 70" className="da-stroke-blue" />

      <path d="M166 136 H216" className="da-stroke-emerald da-anim-dash" />
      <path d="M211 132 L217 136 L211 140" className="da-stroke-emerald" />

      {/* Old Reader v1 */}
      <rect x={220} y={38} width={80} height={50} rx={7} className="da-plate" />
      <text x={260} y={58} fontSize={9} textAnchor="middle" className="da-label-ink">
        v1 Reader
      </text>
      <rect x={232} y={65} width={56} height={16} rx={3} className="da-fill-blue" />
      <text x={260} y={76} fontSize={7.5} textAnchor="middle" className="da-txt-blue">
        Ignores +v2
      </text>

      {/* New Reader v2 */}
      <rect x={220} y={110} width={80} height={50} rx={7} className="da-plate-hi" />
      <text x={260} y={130} fontSize={9} textAnchor="middle" className="da-label-ink">
        v2 Reader
      </text>
      <rect x={232} y={137} width={56} height={16} rx={3} className="da-fill-emerald" />
      <text x={260} y={148} fontSize={7.5} textAnchor="middle" className="da-txt-emerald">
        Uses +v2 ✓
      </text>

      <text x={160} y={182} fontSize={8.5} textAnchor="middle">
        Additive only · Tolerant old readers stay safe
      </text>
    </g>
  )
};
