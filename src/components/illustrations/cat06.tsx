import type { ReactElement } from "react";

export const CAT06_ILLUSTRATIONS: Record<string, () => ReactElement> = {
  "optimistic-ui": () => (
    <g>
      {/* Left: UI Card with instant heart light-up */}
      <rect x="20" y="34" width="108" height="128" rx="6" className="da-plate-hi" />
      <rect x="30" y="44" width="54" height="16" rx="3" className="da-fill-emerald" />
      <text x="57" y="55" fontSize="7.5" textAnchor="middle" className="da-txt-emerald">
        0ms UI
      </text>

      {/* Post mock lines */}
      <rect x="30" y="70" width="88" height="8" rx="2" className="da-subtle" />
      <rect x="30" y="84" width="64" height="8" rx="2" className="da-subtle" />

      {/* Optimistic heart button with pulse ring */}
      <circle cx="54" cy="126" r="14" className="da-stroke-rose da-anim-ring" />
      <rect x="30" y="110" width="88" height="32" rx="5" className="da-fill-rose" />
      <path
        d="M 54 132 C 54 132 45 126.5 45 121.5 A 4.5 4.5 0 0 1 54 120 A 4.5 4.5 0 0 1 63 121.5 C 63 126.5 54 132 54 132 Z"
        className="da-txt-rose da-anim-scale"
      />
      <text x="86" y="130" fontSize="10" textAnchor="middle" className="da-txt-rose">
        129
      </text>

      {/* Top async sync path */}
      <line x1="128" y1="74" x2="224" y2="74" className="da-stroke-blue da-anim-dash" />
      <path d="M 218 70 L 225 74 L 218 78" className="da-stroke-blue" />
      <circle cx="136" cy="74" r="3.8" className="da-fill-blue da-anim-slide" />
      <text x="176" y="64" fontSize="8" textAnchor="middle" className="da-txt-blue">
        POST /like
      </text>

      {/* Bottom rollback safety path */}
      <line x1="224" y1="126" x2="132" y2="126" className="da-stroke-rose da-anim-dash-rev" />
      <path d="M 138 122 L 131 126 L 138 130" className="da-stroke-rose" />
      <text x="178" y="142" fontSize="7.5" textAnchor="middle" className="da-txt-rose">
        onError → rollback
      </text>

      {/* Right: Server */}
      <rect x="228" y="54" width="72" height="90" rx="6" className="da-plate" />
      <text x="264" y="88" fontSize="9" textAnchor="middle" className="da-label-ink">
        SERVER
      </text>
      <rect x="240" y="102" width="48" height="16" rx="3" className="da-fill-blue da-anim-pulse" />
      <text x="264" y="113" fontSize="7.5" textAnchor="middle" className="da-txt-blue">
        ASYNC
      </text>

      <text x="160" y="182" fontSize="8" textAnchor="middle">
        instant visual commit · snapshot rollback
      </text>
    </g>
  ),

  "skeleton-screen": () => (
    <g>
      {/* Outer card frame */}
      <rect x="44" y="22" width="232" height="148" rx="8" className="da-plate-hi" />

      {/* Clipped skeleton layout + calm shimmer sweep */}
      <svg x="46" y="24" width="228" height="144" overflow="hidden">
        {/* Avatar placeholder */}
        <circle cx="34" cy="30" r="15" className="da-subtle" />
        {/* Title & subtitle bars */}
        <rect x="58" y="20" width="96" height="9" rx="4.5" className="da-subtle" />
        <rect x="58" y="35" width="60" height="7" rx="3.5" className="da-subtle" />
        {/* Top-right badge pill */}
        <rect x="174" y="20" width="38" height="16" rx="4" className="da-fill-violet" />

        {/* Media placeholder box */}
        <rect x="18" y="56" width="194" height="46" rx="5" className="da-subtle" />
        <path d="M 32 94 L 54 74 L 72 88 L 90 78 L 110 94" className="da-hl-lo" />

        {/* Body text bars */}
        <rect x="18" y="112" width="176" height="8" rx="4" className="da-subtle" />
        <rect x="18" y="126" width="124" height="8" rx="4" className="da-subtle" />

        {/* Calm shimmer highlight band */}
        <g className="da-anim-shimmer">
          <rect x="0" y="0" width="34" height="144" className="da-fill-blue" opacity="0.45" />
        </g>
      </svg>

      {/* Bottom CLS stability indicator */}
      <rect x="82" y="176" width="156" height="16" rx="3" className="da-fill-emerald" />
      <text x="160" y="187" fontSize="8" textAnchor="middle" className="da-txt-emerald">
        CLS 0.00 · STRUCTURE LOCKED
      </text>
    </g>
  ),

  "virtual-scrolling": () => (
    <g>
      {/* Offscreen ghost rows above */}
      <rect x="52" y="14" width="144" height="12" rx="3" className="da-hl-lo" strokeDasharray="3 3" />
      <rect x="52" y="30" width="144" height="12" rx="3" className="da-hl-lo" strokeDasharray="3 3" />
      <text x="124" y="23" fontSize="7" textAnchor="middle">
        #102 (unmounted)
      </text>

      {/* Offscreen ghost rows below */}
      <rect x="52" y="158" width="144" height="12" rx="3" className="da-hl-lo" strokeDasharray="3 3" />
      <rect x="52" y="174" width="144" height="12" rx="3" className="da-hl-lo" strokeDasharray="3 3" />
      <text x="124" y="183" fontSize="7" textAnchor="middle">
        #110 (unmounted)
      </text>

      {/* Viewport window frame */}
      <rect x="40" y="48" width="168" height="104" rx="6" className="da-plate-hi" />
      <path d="M 36 58 L 36 44 L 50 44" className="da-stroke-violet" />
      <path d="M 212 142 L 212 156 L 198 156" className="da-stroke-violet" />

      {/* Gliding rendered DOM rows inside viewport */}
      <svg x="46" y="54" width="156" height="92" overflow="hidden">
        <g className="da-anim-ping-y">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <g key={i} transform={`translate(0, ${i * 18 - 18})`}>
              <rect
                x="4"
                y="2"
                width="148"
                height="14"
                rx="3"
                className={i % 2 === 0 ? "da-fill-violet" : "da-subtle"}
              />
              <text
                x="14"
                y="12"
                fontSize="7.5"
                className={i % 2 === 0 ? "da-txt-violet" : "da-label-ink"}
              >
                row #{104 + i} · DOM node
              </text>
            </g>
          ))}
        </g>
      </svg>

      {/* Tiny scrollbar thumb */}
      <rect x="200" y="56" width="3" height="88" rx="1.5" className="da-subtle" />
      <rect x="200" y="62" width="3" height="18" rx="1.5" className="da-fill-violet da-anim-ping-y" />

      {/* Right metric callouts */}
      <rect x="222" y="48" width="80" height="26" rx="4" className="da-subtle" />
      <text x="262" y="60" fontSize="7.5" textAnchor="middle">
        DATASET
      </text>
      <text x="262" y="70" fontSize="8.5" textAnchor="middle" className="da-label-ink">
        10,000 rows
      </text>

      <rect x="222" y="84" width="80" height="30" rx="4" className="da-fill-emerald" />
      <text x="262" y="97" fontSize="7.5" textAnchor="middle" className="da-txt-emerald">
        MOUNTED
      </text>
      <text x="262" y="109" fontSize="9.5" textAnchor="middle" className="da-txt-emerald">
        5 DOM
      </text>

      <rect x="222" y="124" width="80" height="24" rx="4" className="da-fill-violet" />
      <text x="262" y="139" fontSize="8.5" textAnchor="middle" className="da-txt-violet">
        60 FPS
      </text>
    </g>
  ),

  "debounce-throttle": () => (
    <g>
      {/* Lane 1: DEBOUNCE */}
      <rect x="18" y="20" width="66" height="18" rx="3" className="da-fill-violet" />
      <text x="51" y="32" fontSize="8" textAnchor="middle" className="da-txt-violet">
        DEBOUNCE
      </text>
      <text x="296" y="32" fontSize="7.5" textAnchor="end">
        fire after idle
      </text>

      {/* Debounce input timeline */}
      <line x1="20" y1="64" x2="298" y2="64" className="da-hl-mid" />
      {/* Burst 1 */}
      {[42, 52, 62, 72].map((bx) => (
        <line key={bx} x1={bx} y1="50" x2={bx} y2="64" className="da-hl-hi" />
      ))}
      {/* Idle wait gap */}
      <path d="M 74 56 L 122 56" className="da-stroke-violet da-anim-dash" />
      <text x="98" y="51" fontSize="7" textAnchor="middle" className="da-txt-violet">
        delay
      </text>
      {/* Single trailing fire */}
      <circle cx="132" cy="64" r="9" className="da-stroke-emerald da-anim-ring" />
      <circle cx="132" cy="64" r="5" className="da-fill-emerald" />
      <text x="132" y="84" fontSize="7.5" textAnchor="middle" className="da-txt-emerald">
        1× FIRE
      </text>

      {/* Burst 2 */}
      {[196, 206, 216].map((bx) => (
        <line key={bx} x1={bx} y1="50" x2={bx} y2="64" className="da-hl-hi" />
      ))}
      <path d="M 218 56 L 262 56" className="da-stroke-violet da-anim-dash da-delay-2" />
      <circle cx="272" cy="64" r="5" className="da-fill-emerald da-anim-pulse" />
      <text x="272" y="84" fontSize="7.5" textAnchor="middle" className="da-txt-emerald">
        1× FIRE
      </text>

      {/* Separator */}
      <line x1="20" y1="100" x2="298" y2="100" className="da-hl-lo" strokeDasharray="3 3" />

      {/* Lane 2: THROTTLE */}
      <rect x="18" y="112" width="66" height="18" rx="3" className="da-fill-blue" />
      <text x="51" y="124" fontSize="8" textAnchor="middle" className="da-txt-blue">
        THROTTLE
      </text>
      <text x="296" y="124" fontSize="7.5" textAnchor="end">
        sample every Δt
      </text>

      {/* Continuous high-frequency input ticks */}
      <line x1="20" y1="158" x2="298" y2="158" className="da-hl-mid" />
      {Array.from({ length: 24 }, (_, i) => 36 + i * 10.5).map((tx) => (
        <line key={tx} x1={tx} y1="146" x2={tx} y2="158" className="da-hl-lo" />
      ))}

      {/* Evenly sampled output pulses */}
      {[
        { x: 48, cls: "da-anim-step-1" },
        { x: 122, cls: "da-anim-step-2" },
        { x: 196, cls: "da-anim-step-3" },
        { x: 270, cls: "da-anim-step-1" }
      ].map((pt, idx) => (
        <g key={pt.x}>
          <circle cx={pt.x} cy="158" r="5" className={`da-fill-blue ${pt.cls}`} />
          {idx < 3 && (
            <text x={pt.x + 37} y="176" fontSize="7" textAnchor="middle" className="da-txt-blue">
              Δt
            </text>
          )}
        </g>
      ))}
    </g>
  ),

  "unidirectional-data-flow": () => (
    <g>
      {/* Top Node: STATE */}
      <rect x="110" y="20" width="100" height="38" rx="6" className="da-fill-violet da-anim-step-1" />
      <text x="160" y="38" fontSize="9.5" textAnchor="middle" className="da-txt-violet">
        STATE
      </text>
      <text x="160" y="50" fontSize="7.5" textAnchor="middle" className="da-txt-violet">
        single source
      </text>

      {/* Bottom-Right Node: VIEW */}
      <rect x="200" y="126" width="96" height="40" rx="6" className="da-plate-hi" />
      <rect x="208" y="132" width="80" height="14" rx="3" className="da-fill-emerald da-anim-step-2" />
      <text x="248" y="142" fontSize="8" textAnchor="middle" className="da-txt-emerald">
        VIEW
      </text>
      <text x="248" y="159" fontSize="7.5" textAnchor="middle">
        UI = f(state)
      </text>

      {/* Bottom-Left Node: ACTION */}
      <rect x="24" y="126" width="96" height="40" rx="6" className="da-plate-hi" />
      <rect x="32" y="132" width="80" height="14" rx="3" className="da-fill-blue da-anim-step-3" />
      <text x="72" y="142" fontSize="8" textAnchor="middle" className="da-txt-blue">
        ACTION
      </text>
      <text x="72" y="159" fontSize="7.5" textAnchor="middle">
        dispatch()
      </text>

      {/* Arrow 1: STATE -> VIEW (top-down props) */}
      <path d="M 212 42 Q 252 58 252 122" className="da-stroke-violet da-anim-dash" />
      <path d="M 248 116 L 252 123 L 256 116" className="da-stroke-violet" />
      <text x="268" y="84" fontSize="8" textAnchor="middle" className="da-txt-violet">
        props
      </text>

      {/* Arrow 2: VIEW -> ACTION (user event) */}
      <path d="M 198 148 L 124 148" className="da-stroke-emerald da-anim-dash" />
      <path d="M 130 144 L 123 148 L 130 152" className="da-stroke-emerald" />
      <text x="160" y="164" fontSize="8" textAnchor="middle" className="da-txt-emerald">
        event
      </text>

      {/* Arrow 3: ACTION -> STATE (reducer update) */}
      <path d="M 68 122 Q 68 58 106 42" className="da-stroke-blue da-anim-dash" />
      <path d="M 99 40 L 107 42 L 102 48" className="da-stroke-blue" />
      <text x="52" y="84" fontSize="8" textAnchor="middle" className="da-txt-blue">
        reduce
      </text>

      {/* Center subtle watermark */}
      <circle cx="160" cy="100" r="18" className="da-hl-lo" strokeDasharray="3 3" />
      <text x="160" y="103" fontSize="7.5" textAnchor="middle">
        1-WAY
      </text>
    </g>
  ),

  "server-side-rendering": () => (
    <g>
      {/* Left: Server assembling ready HTML */}
      <rect x="18" y="34" width="84" height="126" rx="6" className="da-plate-hi" />
      <rect x="28" y="44" width="64" height="18" rx="3" className="da-fill-violet" />
      <text x="60" y="56" fontSize="8" textAnchor="middle" className="da-txt-violet">
        SERVER
      </text>
      <text x="60" y="78" fontSize="7.5" textAnchor="middle" className="da-label-ink">
        renderHTML()
      </text>
      <rect x="30" y="88" width="60" height="8" rx="2" className="da-fill-emerald" />
      <rect x="30" y="102" width="44" height="8" rx="2" className="da-subtle" />
      <rect x="30" y="116" width="54" height="8" rx="2" className="da-subtle" />
      <text x="60" y="146" fontSize="7.5" textAnchor="middle">
        &lt;html&gt; ready
      </text>

      {/* Top transfer: Ready HTML -> Instant paint */}
      <line x1="102" y1="74" x2="192" y2="74" className="da-stroke-emerald da-anim-dash" />
      <path d="M 186 70 L 193 74 L 186 78" className="da-stroke-emerald" />
      <rect x="114" y="54" width="66" height="15" rx="3" className="da-fill-emerald" />
      <text x="147" y="64.5" fontSize="7.5" textAnchor="middle" className="da-txt-emerald">
        HTML · FCP
      </text>

      {/* Bottom transfer: JS hydration */}
      <line x1="102" y1="124" x2="192" y2="124" className="da-stroke-blue da-anim-dash-slow" />
      <path d="M 186 120 L 193 124 L 186 128" className="da-stroke-blue" />
      <rect x="114" y="130" width="66" height="15" rx="3" className="da-fill-blue" />
      <text x="147" y="140.5" fontSize="7.5" textAnchor="middle" className="da-txt-blue">
        + HYDRATE
      </text>

      {/* Right: Browser viewport */}
      <rect x="196" y="34" width="104" height="126" rx="6" className="da-plate-hi" />
      <line x1="196" y1="52" x2="300" y2="52" className="da-hl-edge" />
      <circle cx="206" cy="43" r="2.2" className="da-fill-rose" />
      <circle cx="214" cy="43" r="2.2" className="da-fill-amber" />
      <circle cx="222" cy="43" r="2.2" className="da-fill-emerald" />
      <text x="262" y="46" fontSize="7.5" textAnchor="middle">
        BROWSER
      </text>

      {/* Instant painted UI blocks */}
      <rect x="208" y="62" width="80" height="14" rx="3" className="da-fill-emerald da-anim-step-1" />
      <text x="248" y="72" fontSize="7.5" textAnchor="middle" className="da-txt-emerald">
        1. PAINTED
      </text>

      <rect x="208" y="84" width="80" height="24" rx="3" className="da-subtle" />
      <rect x="216" y="92" width="52" height="7" rx="2" className="da-fill-blue" opacity="0.45" />

      <rect x="208" y="118" width="80" height="18" rx="3" className="da-fill-blue da-anim-step-2" />
      <text x="248" y="130" fontSize="7.5" textAnchor="middle" className="da-txt-blue">
        2. INTERACTIVE
      </text>

      <text x="248" y="152" fontSize="7.5" textAnchor="middle" className="da-txt-emerald">
        SEO friendly
      </text>

      <text x="160" y="182" fontSize="8" textAnchor="middle">
        server HTML for instant paint · client hydrate
      </text>
    </g>
  ),

  "route-lazy-loading": () => (
    <g>
      {/* Top Route Bar */}
      <rect x="20" y="20" width="280" height="28" rx="5" className="da-plate" />
      <rect x="28" y="25" width="60" height="18" rx="3" className="da-fill-emerald" />
      <text x="58" y="37" fontSize="8" textAnchor="middle" className="da-txt-emerald">
        /home
      </text>
      <rect x="96" y="25" width="76" height="18" rx="3" className="da-fill-violet da-anim-pulse" />
      <text x="134" y="37" fontSize="8" textAnchor="middle" className="da-txt-violet">
        /charts ★
      </text>
      <rect x="180" y="25" width="68" height="18" rx="3" className="da-subtle" />
      <text x="214" y="37" fontSize="8" textAnchor="middle">
        /admin
      </text>

      {/* Left: Slim Core Initial Bundle */}
      <rect x="20" y="72" width="90" height="90" rx="6" className="da-plate-hi" />
      <rect x="30" y="82" width="70" height="20" rx="3" className="da-fill-emerald" />
      <text x="65" y="95" fontSize="8.5" textAnchor="middle" className="da-txt-emerald">
        core.js
      </text>
      <text x="65" y="122" fontSize="10" textAnchor="middle" className="da-label-ink">
        42 KB
      </text>
      <text x="65" y="142" fontSize="7.5" textAnchor="middle" className="da-txt-emerald">
        initial load
      </text>

      {/* On-demand dynamic import line */}
      <path d="M 110 100 L 172 100" className="da-stroke-violet da-anim-dash" />
      <path d="M 166 96 L 173 100 L 166 104" className="da-stroke-violet" />
      <text x="141" y="92" fontSize="7.5" textAnchor="middle" className="da-txt-violet">
        import()
      </text>

      {/* Active lazy chunk */}
      <rect x="176" y="74" width="124" height="44" rx="5" className="da-plate-hi" />
      <rect x="184" y="82" width="108" height="16" rx="3" className="da-fill-violet da-anim-pulse" />
      <text x="238" y="93" fontSize="8" textAnchor="middle" className="da-txt-violet">
        chart.chunk.js
      </text>
      <text x="238" y="111" fontSize="7.5" textAnchor="middle" className="da-label-ink">
        fetched on route click
      </text>

      {/* Dormant unvisited chunk */}
      <rect
        x="176"
        y="128"
        width="124"
        height="34"
        rx="5"
        className="da-hl-lo"
        strokeDasharray="4 3"
      />
      <text x="238" y="144" fontSize="8" textAnchor="middle">
        admin.chunk.js
      </text>
      <text x="238" y="156" fontSize="7" textAnchor="middle">
        idle · not downloaded
      </text>

      <text x="160" y="182" fontSize="8" textAnchor="middle">
        split heavy routes to keep first paint lean
      </text>
    </g>
  ),

  "duplicate-submit-lock": () => (
    <g>
      {/* Left: Rapid extra click ripples */}
      <circle cx="46" cy="96" r="16" className="da-stroke-rose da-anim-ring" />
      <circle cx="46" cy="96" r="5" className="da-fill-blue" />
      <text x="46" y="54" fontSize="8" textAnchor="middle" className="da-txt-rose">
        click ×3
      </text>

      {/* Click 1 passes, Clicks 2 & 3 blocked */}
      <path d="M 54 90 L 108 76" className="da-stroke-emerald da-anim-dash" />
      <path d="M 54 96 L 98 96" className="da-stroke-rose" />
      <path d="M 54 102 L 98 118" className="da-stroke-rose" />

      {/* Blocked X marks */}
      <path d="M 96 92 L 104 100 M 104 92 L 96 100" className="da-stroke-rose da-anim-blink" />
      <path d="M 96 114 L 104 122 M 104 114 L 96 122" className="da-stroke-rose da-anim-blink da-delay-1" />

      {/* Center: Pay Button in locked / pending state */}
      <rect x="112" y="58" width="96" height="76" rx="7" className="da-plate-hi" />
      <rect x="122" y="68" width="76" height="26" rx="4" className="da-fill-amber" />
      {/* Mini spinner + lock label */}
      <circle
        cx="134"
        cy="81"
        r="4.5"
        className="da-stroke-amber da-anim-spin"
        strokeDasharray="16 10"
      />
      <text x="167" y="84" fontSize="8.5" textAnchor="middle" className="da-txt-amber">
        PAYING...
      </text>

      <rect x="126" y="102" width="68" height="18" rx="3" className="da-subtle" />
      <text x="160" y="114" fontSize="7.5" textAnchor="middle" className="da-label-ink">
        disabled = true
      </text>

      {/* Single outgoing request to Server */}
      <line x1="208" y1="96" x2="236" y2="96" className="da-stroke-emerald da-anim-dash" />
      <path d="M 231 92 L 237 96 L 231 100" className="da-stroke-emerald" />

      {/* Right: Single charge confirmed */}
      <rect x="240" y="64" width="62" height="64" rx="6" className="da-plate" />
      <rect x="248" y="76" width="46" height="20" rx="3" className="da-fill-emerald" />
      <text x="271" y="89" fontSize="8.5" textAnchor="middle" className="da-txt-emerald">
        1× POST
      </text>
      <text x="271" y="114" fontSize="7.5" textAnchor="middle" className="da-label-ink">
        paid once
      </text>

      <text x="160" y="168" fontSize="8" textAnchor="middle">
        sync ref lock + disabled + idempotency key
      </text>
    </g>
  ),

  "error-boundary": () => (
    <g>
      {/* Outer App Frame */}
      <rect x="24" y="20" width="272" height="156" rx="7" className="da-plate" />

      {/* Top-Left: Healthy KPI Panel */}
      <rect x="34" y="30" width="120" height="62" rx="5" className="da-plate-hi" />
      <rect x="42" y="38" width="42" height="14" rx="3" className="da-fill-emerald" />
      <text x="63" y="48" fontSize="7.5" textAnchor="middle" className="da-txt-emerald">
        KPI · OK
      </text>
      <rect x="42" y="60" width="74" height="7" rx="2" className="da-subtle" />
      <rect x="42" y="73" width="52" height="7" rx="2" className="da-subtle" />

      {/* Top-Right: Healthy Feed Panel */}
      <rect x="164" y="30" width="122" height="62" rx="5" className="da-plate-hi" />
      <rect x="172" y="38" width="46" height="14" rx="3" className="da-fill-emerald" />
      <text x="195" y="48" fontSize="7.5" textAnchor="middle" className="da-txt-emerald">
        FEED · OK
      </text>
      <rect x="172" y="60" width="96" height="7" rx="2" className="da-subtle" />
      <rect x="172" y="73" width="68" height="7" rx="2" className="da-subtle" />

      {/* Bottom-Left: Healthy Chart Panel */}
      <rect x="34" y="102" width="120" height="64" rx="5" className="da-plate-hi" />
      <rect x="42" y="110" width="54" height="14" rx="3" className="da-fill-emerald" />
      <text x="69" y="120" fontSize="7.5" textAnchor="middle" className="da-txt-emerald">
        CHART · OK
      </text>
      <rect x="46" y="136" width="12" height="22" rx="2" className="da-fill-blue da-anim-bar-y" />
      <rect x="64" y="130" width="12" height="28" rx="2" className="da-fill-blue da-anim-bar-y da-delay-1" />
      <rect x="82" y="140" width="12" height="18" rx="2" className="da-fill-blue da-anim-bar-y da-delay-2" />
      <rect x="100" y="133" width="12" height="25" rx="2" className="da-fill-blue da-anim-bar-y da-delay-3" />

      {/* Bottom-Right: Isolated Broken Widget inside Error Boundary */}
      <rect x="164" y="102" width="122" height="64" rx="5" className="da-stroke-rose da-anim-dash-slow" />

      <circle cx="182" cy="122" r="8" className="da-fill-rose" />
      <text x="182" y="125.5" fontSize="10" textAnchor="middle" className="da-txt-rose">
        !
      </text>
      <text x="234" y="120" fontSize="8" textAnchor="middle" className="da-txt-rose">
        ISOLATED CRASH
      </text>
      <text x="234" y="132" fontSize="7" textAnchor="middle">
        ErrorBoundary
      </text>

      <rect x="196" y="141" width="58" height="17" rx="3" className="da-plate-hi da-anim-pulse" />
      <text x="225" y="152.5" fontSize="7.5" textAnchor="middle" className="da-label-ink">
        ↻ RETRY
      </text>

      <text x="160" y="191" fontSize="8" textAnchor="middle">
        contain local failure · zero full-page crash
      </text>
    </g>
  ),

  "web-accessibility": () => (
    <g>
      {/* Semantic Landmark Frame */}
      <rect x="24" y="18" width="272" height="148" rx="6" className="da-plate" />

      {/* <nav> landmark region */}
      <rect x="34" y="28" width="252" height="36" rx="4" className="da-hl-mid" strokeDasharray="3 2" />
      <text x="42" y="40" fontSize="7.5" className="da-txt-blue">
        &lt;nav&gt;
      </text>

      {/* Nav links */}
      <rect x="86" y="36" width="52" height="20" rx="4" className="da-subtle" />
      <text x="112" y="49" fontSize="8" textAnchor="middle" className="da-label-ink">
        Docs
      </text>
      {/* Focus Ring Step 1 */}
      <rect x="83" y="33" width="58" height="26" rx="5" className="da-stroke-violet da-anim-step-1" />

      <rect x="150" y="36" width="56" height="20" rx="4" className="da-subtle" />
      <text x="178" y="49" fontSize="8" textAnchor="middle">
        Guides
      </text>

      <rect x="218" y="36" width="56" height="20" rx="4" className="da-subtle" />
      <text x="246" y="49" fontSize="8" textAnchor="middle">
        About
      </text>

      {/* <main> landmark region */}
      <rect x="34" y="74" width="252" height="82" rx="4" className="da-hl-mid" strokeDasharray="3 2" />
      <text x="42" y="86" fontSize="7.5" className="da-txt-blue">
        &lt;main&gt;
      </text>

      {/* Search input control */}
      <rect x="46" y="96" width="136" height="24" rx="4" className="da-plate-hi" />
      <text x="56" y="111" fontSize="8">
        aria-label=&quot;Search&quot;
      </text>
      {/* Focus Ring Step 2 */}
      <rect x="43" y="93" width="142" height="30" rx="5" className="da-stroke-violet da-anim-step-2" />

      {/* Submit button control */}
      <rect x="198" y="96" width="76" height="24" rx="4" className="da-fill-violet" />
      <text x="236" y="111" fontSize="8.5" textAnchor="middle" className="da-txt-violet">
        &lt;button&gt;
      </text>
      {/* Focus Ring Step 3 */}
      <rect x="195" y="93" width="82" height="30" rx="5" className="da-stroke-violet da-anim-step-3" />

      {/* Semantic contrast & ARIA metadata bar */}
      <rect x="46" y="132" width="96" height="16" rx="3" className="da-fill-emerald" />
      <text x="94" y="143" fontSize="7.5" textAnchor="middle" className="da-txt-emerald">
        WCAG AA 4.5:1
      </text>
      <text x="216" y="143" fontSize="7.5" textAnchor="middle">
        :focus-visible
      </text>

      {/* Bottom Keyboard Tab Keycap indicator */}
      <rect x="48" y="173" width="44" height="18" rx="3" className="da-plate-hi" />
      <text x="70" y="185" fontSize="8" textAnchor="middle" className="da-label-ink">
        Tab ⇥
      </text>
      <text x="102" y="185" fontSize="8">
        keyboard &amp; screen reader ready
      </text>
    </g>
  )
};
