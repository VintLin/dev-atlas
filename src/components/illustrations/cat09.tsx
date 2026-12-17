import type { ReactElement } from "react";

export const CAT09_ILLUSTRATIONS: Record<string, () => ReactElement> = {
  "unit-testing": () => (
    <g>
      {/* Input fixtures on left */}
      <g>
        <rect x="20" y="42" width="52" height="22" rx="4" className="da-plate" />
        <text x="46" y="56" fontSize="9.5" textAnchor="middle" className="da-label-ink">
          x = 2
        </text>
        <rect x="20" y="80" width="52" height="22" rx="4" className="da-plate" />
        <text x="46" y="94" fontSize="9.5" textAnchor="middle" className="da-label-ink">
          x = 0
        </text>
        <rect x="20" y="118" width="52" height="22" rx="4" className="da-plate" />
        <text x="46" y="132" fontSize="9.5" textAnchor="middle" className="da-label-ink">
          x = 9
        </text>
      </g>

      {/* Input connectors */}
      <path d="M 72 53 L 106 76" className="da-hl-mid da-anim-dash" />
      <path d="M 72 91 L 106 91" className="da-hl-mid da-anim-dash da-delay-1" />
      <path d="M 72 129 L 106 106" className="da-hl-mid da-anim-dash da-delay-2" />

      {/* Isolated unit boundary */}
      <rect
        x="98"
        y="34"
        width="102"
        height="114"
        rx="8"
        className="da-hl-lo"
        strokeDasharray="3 3"
      />
      <rect x="106" y="46" width="86" height="90" rx="6" className="da-plate-hi" />
      <rect x="114" y="54" width="70" height="16" rx="3" className="da-fill-blue" />
      <text x="149" y="65" fontSize="8.5" textAnchor="middle" className="da-txt-blue">
        PURE UNIT
      </text>
      <text x="149" y="96" fontSize="14" textAnchor="middle" className="da-label-ink">
        fn(x)
      </text>
      <rect x="122" y="112" width="54" height="16" rx="3" className="da-fill-emerald" />
      <text x="149" y="123" fontSize="8.5" textAnchor="middle" className="da-txt-emerald">
        0.4 ms
      </text>

      {/* Output connectors */}
      <path d="M 192 76 L 222 53" className="da-stroke-emerald da-anim-dash" />
      <path d="M 192 91 L 222 91" className="da-stroke-emerald da-anim-dash da-delay-1" />
      <path d="M 192 106 L 222 129" className="da-stroke-emerald da-anim-dash da-delay-2" />

      {/* Fast assertion ticks */}
      <g className="da-anim-step-1">
        <rect x="224" y="42" width="76" height="22" rx="4" className="da-fill-emerald" />
        <path d="M 234 53 L 238 57 L 245 49" className="da-stroke-emerald" />
        <text x="272" y="56" fontSize="9" textAnchor="middle" className="da-txt-emerald">
          PASS 1
        </text>
      </g>
      <g className="da-anim-step-2">
        <rect x="224" y="80" width="76" height="22" rx="4" className="da-fill-emerald" />
        <path d="M 234 91 L 238 95 L 245 87" className="da-stroke-emerald" />
        <text x="272" y="94" fontSize="9" textAnchor="middle" className="da-txt-emerald">
          PASS 2
        </text>
      </g>
      <g className="da-anim-step-3">
        <rect x="224" y="118" width="76" height="22" rx="4" className="da-fill-emerald" />
        <path d="M 234 129 L 238 133 L 245 125" className="da-stroke-emerald" />
        <text x="272" y="132" fontSize="9" textAnchor="middle" className="da-txt-emerald">
          PASS 3
        </text>
      </g>

      <text x="160" y="176" fontSize="9" textAnchor="middle">
        ISOLATED ASSERTIONS · MILLISECOND FEEDBACK
      </text>
    </g>
  ),

  "integration-testing": () => (
    <g>
      {/* API module */}
      <rect x="22" y="46" width="96" height="96" rx="6" className="da-plate-hi" />
      <rect x="23" y="47" width="94" height="20" rx="5" className="da-subtle" />
      <text x="70" y="60" fontSize="9" textAnchor="middle" className="da-label-ink">
        Order API
      </text>
      <rect x="34" y="76" width="72" height="18" rx="3" className="da-fill-blue" />
      <text x="70" y="88" fontSize="8.5" textAnchor="middle" className="da-txt-blue">
        OrderRepo
      </text>
      <line x1="34" y1="106" x2="106" y2="106" className="da-hl-lo" />
      <text x="70" y="122" fontSize="8.5" textAnchor="middle">
        TX + Schema
      </text>

      {/* Round-trip query wires */}
      <line x1="118" y1="80" x2="188" y2="80" className="da-stroke-blue da-anim-dash" />
      <path d="M 183 76 L 189 80 L 183 84" className="da-stroke-blue" />
      <text x="153" y="73" fontSize="8.5" textAnchor="middle" className="da-txt-blue">
        SQL QUERY
      </text>

      <line x1="188" y1="114" x2="118" y2="114" className="da-stroke-emerald da-anim-dash-rev" />
      <path d="M 123 110 L 117 114 L 123 118" className="da-stroke-emerald" />
      <text x="153" y="130" fontSize="8.5" textAnchor="middle" className="da-txt-emerald">
        LIVE ROW ✓
      </text>

      {/* Ephemeral container box */}
      <rect
        x="190"
        y="34"
        width="108"
        height="118"
        rx="8"
        className="da-hl-edge"
        strokeDasharray="4 3"
      />
      <rect x="200" y="42" width="88" height="16" rx="3" className="da-fill-blue" />
      <text x="244" y="53" fontSize="8" textAnchor="middle" className="da-txt-blue">
        EPHEMERAL DB
      </text>

      {/* Database cylinder */}
      <path d="M 212 76 L 212 114 A 32 9 0 0 0 276 114 L 276 76" className="da-plate" />
      <ellipse cx="244" cy="76" rx="32" ry="9" className="da-plate-hi" />
      <path d="M 212 95 A 32 9 0 0 0 276 95" className="da-hl-lo" />
      <text x="244" y="109" fontSize="8.5" textAnchor="middle" className="da-label-ink">
        Postgres 16
      </text>

      <rect x="208" y="128" width="72" height="16" rx="3" className="da-fill-emerald da-anim-pulse" />
      <text x="244" y="139" fontSize="8" textAnchor="middle" className="da-txt-emerald">
        ISOLATED OK
      </text>

      <text x="160" y="176" fontSize="9" textAnchor="middle">
        REAL CONTAINER · LIVE ROUND-TRIP VERIFIED
      </text>
    </g>
  ),

  "e2e-testing": () => (
    <g>
      {/* Browser shell */}
      <rect x="24" y="26" width="272" height="128" rx="8" className="da-plate-hi" />
      <rect x="25" y="27" width="270" height="22" rx="7" className="da-subtle" />
      <line x1="24" y1="49" x2="296" y2="49" className="da-hl-edge" />
      <circle cx="38" cy="38" r="2.8" className="da-fill-rose" />
      <circle cx="48" cy="38" r="2.8" className="da-fill-amber" />
      <circle cx="58" cy="38" r="2.8" className="da-fill-emerald" />
      <rect x="74" y="32" width="160" height="12" rx="3" className="da-plate" />
      <text x="154" y="41" fontSize="8" textAnchor="middle">
        https://app.demo/checkout
      </text>

      {/* Step 1: Login */}
      <g className="da-anim-step-1">
        <rect x="38" y="66" width="66" height="54" rx="5" className="da-plate" />
        <rect x="46" y="74" width="50" height="16" rx="3" className="da-fill-blue" />
        <text x="71" y="85" fontSize="8.5" textAnchor="middle" className="da-txt-blue">
          1. Login
        </text>
        <line x1="48" y1="100" x2="94" y2="100" className="da-hl-lo" />
        <line x1="48" y1="108" x2="82" y2="108" className="da-hl-lo" />
      </g>

      <path d="M 106 93 L 122 93" className="da-hl-mid da-anim-dash" />
      <path d="M 118 89 L 123 93 L 118 97" className="da-hl-mid" />

      {/* Step 2: Cart */}
      <g className="da-anim-step-2">
        <rect x="126" y="66" width="66" height="54" rx="5" className="da-plate" />
        <rect x="134" y="74" width="50" height="16" rx="3" className="da-fill-amber" />
        <text x="159" y="85" fontSize="8.5" textAnchor="middle" className="da-txt-amber">
          2. Cart
        </text>
        <line x1="136" y1="100" x2="182" y2="100" className="da-hl-lo" />
        <line x1="136" y1="108" x2="170" y2="108" className="da-hl-lo" />
      </g>

      <path d="M 194 93 L 210 93" className="da-hl-mid da-anim-dash da-delay-1" />
      <path d="M 206 89 L 211 93 L 206 97" className="da-hl-mid" />

      {/* Step 3: Pay */}
      <g className="da-anim-step-3">
        <rect x="214" y="66" width="68" height="54" rx="5" className="da-plate" />
        <rect x="222" y="74" width="52" height="16" rx="3" className="da-fill-emerald" />
        <text x="248" y="85" fontSize="8.5" textAnchor="middle" className="da-txt-emerald">
          3. Pay ✓
        </text>
        <line x1="224" y1="100" x2="272" y2="100" className="da-hl-lo" />
        <text x="248" y="112" fontSize="8" textAnchor="middle" className="da-txt-emerald">
          200 OK
        </text>
      </g>

      {/* Automated cursor gliding from Login -> Cart -> Pay */}
      <g className="da-anim-slide-long">
        <path
          d="M 80 124 L 80 139 L 84 135 L 88 142 L 90 141 L 86 134 L 91 134 Z"
          className="da-plate-hi"
        />
      </g>

      <text x="160" y="176" fontSize="9" textAnchor="middle">
        AUTOMATED BROWSER · CRITICAL USER JOURNEY
      </text>
    </g>
  ),

  "test-doubles-mocking": () => (
    <g>
      {/* Subject under test */}
      <rect x="22" y="58" width="84" height="72" rx="6" className="da-plate-hi" />
      <text x="64" y="86" fontSize="10" textAnchor="middle" className="da-label-ink">
        OrderSvc
      </text>
      <rect x="32" y="98" width="64" height="18" rx="3" className="da-fill-blue" />
      <text x="64" y="110" fontSize="8.5" textAnchor="middle" className="da-txt-blue">
        charge()
      </text>

      {/* Isolation boundary */}
      <line
        x1="136"
        y1="26"
        x2="136"
        y2="156"
        className="da-hl-lo"
        strokeDasharray="3 3"
      />
      <text x="136" y="21" fontSize="8" textAnchor="middle">
        PORT
      </text>

      {/* Detached flaky external gateway */}
      <g opacity="0.52">
        <rect x="176" y="30" width="120" height="44" rx="6" className="da-plate" />
        <text x="236" y="48" fontSize="9" textAnchor="middle" className="da-label-ink">
          Real Pay / SMS
        </text>
        <text x="236" y="64" fontSize="8" textAnchor="middle" className="da-txt-rose">
          EXTERNAL · FLAKY
        </text>
      </g>
      <path d="M 106 78 L 174 52" className="da-hl-lo" strokeDasharray="2 3" />
      {/* Cut mark */}
      <g>
        <line x1="131" y1="60" x2="141" y2="70" className="da-stroke-rose" />
        <line x1="141" y1="60" x2="131" y2="70" className="da-stroke-rose" />
      </g>

      {/* Active deterministic Mock Stub */}
      <rect x="176" y="96" width="120" height="58" rx="6" className="da-plate-hi" />
      <text x="236" y="114" fontSize="9.5" textAnchor="middle" className="da-label-ink">
        Local Mock Stub
      </text>
      <rect x="188" y="122" width="96" height="22" rx="4" className="da-fill-emerald da-anim-pulse" />
      <text x="236" y="136" fontSize="8.5" textAnchor="middle" className="da-txt-emerald">
        200 {"{ ok: true }"}
      </text>

      {/* Active wires */}
      <path d="M 106 104 L 174 118" className="da-stroke-blue da-anim-dash" />
      <path d="M 174 134 L 106 118" className="da-stroke-emerald da-anim-dash-rev" />

      <text x="160" y="176" fontSize="9" textAnchor="middle">
        SWAPPED DEPENDENCY · REPEATABLE FIXTURE
      </text>
    </g>
  ),

  "boundary-value-testing": () => (
    <g>
      {/* Invalid and valid range bands */}
      <rect x="24" y="88" width="94" height="24" rx="4" className="da-fill-rose" opacity="0.55" />
      <rect x="122" y="88" width="104" height="24" rx="4" className="da-fill-emerald" />
      <rect x="230" y="88" width="66" height="24" rx="4" className="da-fill-rose" opacity="0.55" />

      <text x="174" y="34" fontSize="9" textAnchor="middle" className="da-txt-emerald">
        VALID DOMAIN [0 .. MAX]
      </text>

      {/* Scanning probe chevron */}
      <g className="da-anim-scan-x">
        <path d="M 122 50 L 128 60 L 116 60 Z" className="da-fill-amber" />
        <line x1="122" y1="60" x2="122" y2="84" className="da-stroke-amber" />
      </g>

      {/* Number line */}
      <line x1="20" y1="100" x2="300" y2="100" className="da-hl-hi" />

      {/* Probe 1: null */}
      <line x1="46" y1="84" x2="46" y2="126" className="da-stroke-rose" />
      <circle cx="46" cy="100" r="4" className="da-fill-rose da-anim-pulse" />
      <rect x="28" y="130" width="36" height="18" rx="3" className="da-fill-rose" />
      <text x="46" y="142" fontSize="8.5" textAnchor="middle" className="da-txt-rose">
        null
      </text>

      {/* Probe 2: -1 */}
      <line x1="94" y1="84" x2="94" y2="126" className="da-stroke-rose" />
      <circle cx="94" cy="100" r="4" className="da-fill-rose da-anim-pulse da-delay-1" />
      <rect x="80" y="130" width="28" height="18" rx="3" className="da-fill-rose" />
      <text x="94" y="142" fontSize="8.5" textAnchor="middle" className="da-txt-rose">
        -1
      </text>

      {/* Probe 3: 0 */}
      <line x1="126" y1="84" x2="126" y2="126" className="da-stroke-emerald" />
      <circle cx="126" cy="100" r="4.5" className="da-fill-emerald da-anim-scale" />
      <rect x="114" y="130" width="24" height="18" rx="3" className="da-fill-emerald" />
      <text x="126" y="142" fontSize="8.5" textAnchor="middle" className="da-txt-emerald">
        0
      </text>

      {/* Probe 4: MAX */}
      <line x1="222" y1="84" x2="222" y2="126" className="da-stroke-emerald" />
      <circle cx="222" cy="100" r="4.5" className="da-fill-emerald da-anim-scale da-delay-2" />
      <rect x="204" y="130" width="36" height="18" rx="3" className="da-fill-emerald" />
      <text x="222" y="142" fontSize="8.5" textAnchor="middle" className="da-txt-emerald">
        MAX
      </text>

      {/* Probe 5: MAX+1 */}
      <line x1="270" y1="84" x2="270" y2="126" className="da-stroke-rose" />
      <circle cx="270" cy="100" r="4" className="da-fill-rose da-anim-pulse da-delay-3" />
      <rect x="248" y="130" width="44" height="18" rx="3" className="da-fill-rose" />
      <text x="270" y="142" fontSize="8.5" textAnchor="middle" className="da-txt-rose">
        MAX+1
      </text>

      <text x="160" y="176" fontSize="9" textAnchor="middle">
        BOUNDARY PROBES · OFF-BY-ONE DEFENSE
      </text>
    </g>
  ),

  "regression-testing": () => (
    <g>
      {/* Caught bug pinned into permanent test gate */}
      <rect x="22" y="34" width="76" height="24" rx="4" className="da-fill-rose" />
      <text x="60" y="49" fontSize="9" textAnchor="middle" className="da-txt-rose">
        Bug #42
      </text>
      <path d="M 98 46 Q 118 46 122 114" className="da-stroke-amber da-anim-dash" />
      <path d="M 118 110 L 122 116 L 126 110" className="da-stroke-amber" />

      {/* Future commits flowing right */}
      <line x1="24" y1="100" x2="116" y2="100" className="da-hl-edge" />
      <circle cx="34" cy="100" r="5" className="da-plate" />
      <circle cx="64" cy="100" r="5" className="da-plate" />
      <circle cx="94" cy="100" r="5" className="da-plate-hi" />
      <text x="64" y="118" fontSize="8.5" textAnchor="middle">
        Future PRs
      </text>

      {/* Permanent CI Regression Gate */}
      <rect x="124" y="36" width="90" height="114" rx="6" className="da-plate-hi" />
      <rect x="125" y="37" width="88" height="20" rx="5" className="da-subtle" />
      <text x="169" y="50" fontSize="8.5" textAnchor="middle" className="da-label-ink">
        CI TEST GATE
      </text>

      <rect x="134" y="64" width="70" height="18" rx="3" className="da-fill-emerald" />
      <text x="169" y="76" fontSize="8.5" textAnchor="middle" className="da-txt-emerald">
        test_01 ✓
      </text>
      <rect x="134" y="88" width="70" height="18" rx="3" className="da-fill-emerald" />
      <text x="169" y="100" fontSize="8.5" textAnchor="middle" className="da-txt-emerald">
        test_02 ✓
      </text>
      <rect x="134" y="112" width="70" height="24" rx="3" className="da-fill-amber da-anim-pulse" />
      <text x="169" y="127" fontSize="8.5" textAnchor="middle" className="da-txt-amber">
        pin #42 ✓
      </text>

      {/* Outcome branches on right */}
      <path d="M 214 78 L 236 62" className="da-stroke-emerald da-anim-dash" />
      <rect x="238" y="48" width="60" height="24" rx="4" className="da-fill-emerald" />
      <text x="268" y="63" fontSize="8.5" textAnchor="middle" className="da-txt-emerald">
        MERGE ✓
      </text>

      <path d="M 214 122 L 236 122" className="da-stroke-rose" />
      <rect x="238" y="108" width="60" height="26" rx="4" className="da-fill-rose da-anim-blink" />
      <text x="268" y="124" fontSize="8.5" textAnchor="middle" className="da-txt-rose">
        BLOCK ×
      </text>

      <text x="160" y="176" fontSize="9" textAnchor="middle">
        CAUGHT BUG PINNED · NEVER REGRESS TWICE
      </text>
    </g>
  ),

  "static-type-checking": () => (
    <g>
      {/* Source code card */}
      <rect x="20" y="34" width="128" height="114" rx="6" className="da-plate-hi" />
      <rect x="21" y="35" width="126" height="19" rx="5" className="da-subtle" />
      <text x="32" y="48" fontSize="8.5" className="da-label-ink">
        calc.ts
      </text>
      <text x="30" y="72" fontSize="9" className="da-label-ink">
        fn add(n: number)
      </text>
      <text x="30" y="96" fontSize="9" className="da-label-ink">
        add(&quot;42&quot;)
      </text>
      {/* Squiggly compile error underline */}
      <path
        d="M 52 101 Q 55 104 58 101 Q 61 98 64 101 Q 67 104 70 101 Q 73 98 76 101"
        className="da-stroke-rose da-anim-pulse"
      />
      <rect x="28" y="114" width="112" height="22" rx="4" className="da-fill-rose" />
      <text x="84" y="128" fontSize="8.5" textAnchor="middle" className="da-txt-rose">
        string ≠ number
      </text>

      {/* Connector to AST type checker */}
      <line x1="148" y1="91" x2="168" y2="91" className="da-stroke-amber da-anim-dash" />

      {/* AST / Type Checker Gate */}
      <rect x="170" y="44" width="52" height="94" rx="6" className="da-plate-hi" />
      <text x="196" y="60" fontSize="9" textAnchor="middle" className="da-label-ink">
        AST
      </text>
      <text x="196" y="72" fontSize="8" textAnchor="middle" className="da-txt-amber">
        TSC
      </text>
      {/* Vertical scan line inside AST gate */}
      <line x1="178" y1="80" x2="214" y2="80" className="da-stroke-amber da-anim-ping-y" />
      <rect x="178" y="112" width="36" height="18" rx="3" className="da-fill-rose" />
      <text x="196" y="124" fontSize="8" textAnchor="middle" className="da-txt-rose">
        STOP
      </text>

      {/* Blocked path to Runtime */}
      <line x1="222" y1="91" x2="242" y2="91" className="da-hl-lo" strokeDasharray="2 3" />
      <line x1="234" y1="81" x2="234" y2="101" className="da-stroke-rose" />

      {/* Protected Runtime */}
      <rect
        x="246"
        y="54"
        width="54"
        height="74"
        rx="6"
        className="da-plate"
        strokeDasharray="3 2"
      />
      <text x="273" y="82" fontSize="8.5" textAnchor="middle" className="da-label-ink">
        Prod
      </text>
      <rect x="253" y="94" width="40" height="18" rx="3" className="da-fill-emerald" />
      <text x="273" y="106" fontSize="8" textAnchor="middle" className="da-txt-emerald">
        SAFE
      </text>

      <text x="160" y="176" fontSize="9" textAnchor="middle">
        COMPILE-TIME TYPE CHECK · BEFORE RUNTIME
      </text>
    </g>
  ),

  "contract-testing": () => (
    <g>
      {/* Consumer */}
      <rect x="20" y="46" width="82" height="96" rx="6" className="da-plate" />
      <rect x="28" y="54" width="66" height="18" rx="3" className="da-fill-blue" />
      <text x="61" y="66" fontSize="8.5" textAnchor="middle" className="da-txt-blue">
        Consumer
      </text>
      <text x="61" y="94" fontSize="8.5" textAnchor="middle" className="da-label-ink">
        id: string
      </text>
      <text x="61" y="114" fontSize="8.5" textAnchor="middle" className="da-label-ink">
        amt: int
      </text>
      <text x="61" y="132" fontSize="7.5" textAnchor="middle">
        expects
      </text>

      {/* Consumer -> Pact */}
      <line x1="102" y1="94" x2="120" y2="94" className="da-stroke-blue da-anim-dash" />

      {/* Shared Pact Contract */}
      <rect x="122" y="34" width="76" height="118" rx="6" className="da-plate-hi" />
      <text x="160" y="52" fontSize="9" textAnchor="middle" className="da-label-ink">
        PACT
      </text>
      <line x1="132" y1="60" x2="188" y2="60" className="da-hl-lo" />
      <rect x="132" y="68" width="56" height="18" rx="3" className="da-fill-emerald" />
      <text x="160" y="80" fontSize="8" textAnchor="middle" className="da-txt-emerald">
        id ✓
      </text>
      <rect x="132" y="92" width="56" height="18" rx="3" className="da-fill-emerald" />
      <text x="160" y="104" fontSize="8" textAnchor="middle" className="da-txt-emerald">
        amt ✓
      </text>
      <rect x="132" y="120" width="56" height="22" rx="4" className="da-fill-emerald da-anim-pulse" />
      <text x="160" y="134" fontSize="8.5" textAnchor="middle" className="da-txt-emerald">
        0 DRIFT
      </text>

      {/* Provider -> Pact */}
      <line x1="218" y1="94" x2="200" y2="94" className="da-stroke-emerald da-anim-dash-rev" />

      {/* Provider */}
      <rect x="218" y="46" width="82" height="96" rx="6" className="da-plate" />
      <rect x="226" y="54" width="66" height="18" rx="3" className="da-fill-violet" />
      <text x="259" y="66" fontSize="8.5" textAnchor="middle" className="da-txt-violet">
        Provider
      </text>
      <text x="259" y="94" fontSize="8.5" textAnchor="middle" className="da-label-ink">
        id: string
      </text>
      <text x="259" y="114" fontSize="8.5" textAnchor="middle" className="da-label-ink">
        amt: int
      </text>
      <text x="259" y="132" fontSize="7.5" textAnchor="middle">
        verifies
      </text>

      <text x="160" y="176" fontSize="9" textAnchor="middle">
        CONSUMER PACT · PROVIDER SCHEMA MATCH
      </text>
    </g>
  ),

  "fuzz-testing": () => (
    <g>
      {/* Fuzzer mutator */}
      <rect x="20" y="44" width="76" height="100" rx="6" className="da-plate-hi" />
      <text x="58" y="64" fontSize="9" textAnchor="middle" className="da-label-ink">
        Fuzzer
      </text>
      <g className="da-anim-spin">
        <circle cx="58" cy="96" r="14" className="da-stroke-amber" strokeDasharray="16 8" />
      </g>
      <circle cx="58" cy="96" r="4" className="da-fill-amber" />
      <text x="58" y="130" fontSize="8" textAnchor="middle" className="da-txt-amber">
        MUTATE
      </text>

      {/* Flying mutated payloads */}
      <g className="da-anim-slide-short">
        <rect x="104" y="52" width="38" height="18" rx="3" className="da-fill-amber" />
        <text x="123" y="64" fontSize="8" textAnchor="middle" className="da-txt-amber">
          0xFF
        </text>
      </g>
      <g className="da-anim-slide-short da-delay-1">
        <rect x="104" y="85" width="38" height="18" rx="3" className="da-fill-rose" />
        <text x="123" y="97" fontSize="8" textAnchor="middle" className="da-txt-rose">
          \0%n
        </text>
      </g>
      <g className="da-anim-slide-short da-delay-2">
        <rect x="104" y="118" width="38" height="18" rx="3" className="da-fill-amber" />
        <text x="123" y="130" fontSize="8" textAnchor="middle" className="da-txt-amber">
          NaN!
        </text>
      </g>

      {/* Target parser with execution branch graph */}
      <rect x="192" y="38" width="108" height="112" rx="6" className="da-plate-hi" />
      <rect x="193" y="39" width="106" height="19" rx="5" className="da-subtle" />
      <text x="246" y="52" fontSize="8.5" textAnchor="middle" className="da-label-ink">
        Parser Branches
      </text>

      {/* Branch tree */}
      <path d="M 208 94 L 228 74 L 256 74" className="da-hl-mid" />
      <path d="M 208 94 L 232 94 L 256 94" className="da-hl-mid" />
      <path d="M 208 94 L 228 122 L 244 122" className="da-stroke-rose da-anim-dash" />

      <circle cx="208" cy="94" r="3" className="da-fill-blue" />
      <circle cx="258" cy="74" r="3" className="da-fill-emerald" />
      <circle cx="258" cy="94" r="3" className="da-fill-emerald" />

      {/* Uncovered crash edge */}
      <circle cx="246" cy="122" r="8" className="da-stroke-rose da-anim-ring" />
      <rect x="246" y="112" width="46" height="20" rx="4" className="da-fill-rose da-anim-pulse" />
      <text x="269" y="125" fontSize="8" textAnchor="middle" className="da-txt-rose">
        CRASH!
      </text>

      <text x="160" y="176" fontSize="9" textAnchor="middle">
        RANDOM MALFORMED INPUT · EDGE CRASH FOUND
      </text>
    </g>
  ),

  "load-benchmark-testing": () => (
    <g>
      {/* Chart frame */}
      <line x1="42" y1="30" x2="42" y2="148" className="da-hl-hi" />
      <line x1="42" y1="148" x2="294" y2="148" className="da-hl-hi" />
      <line x1="42" y1="68" x2="290" y2="68" className="da-hl-lo" />
      <line x1="42" y1="108" x2="290" y2="108" className="da-hl-lo" />

      <text x="36" y="38" fontSize="8" textAnchor="end">
        P99
      </text>
      <text x="288" y="160" fontSize="8" textAnchor="end">
        VU / RPS →
      </text>

      {/* Throughput curve saturating at knee */}
      <path
        d="M 46 144 Q 124 94 192 74 L 284 72"
        className="da-stroke-blue"
        strokeOpacity="0.7"
      />
      <text x="98" y="92" fontSize="8" className="da-txt-blue">
        RPS
      </text>

      {/* P99 latency inflection curve */}
      <path
        d="M 46 138 L 134 134 Q 178 130 194 112 Q 218 82 266 36"
        className="da-stroke-amber"
      />
      <path
        d="M 46 138 L 134 134 Q 178 130 194 112 Q 218 82 266 36"
        className="da-stroke-rose da-anim-dash"
      />

      {/* Knee point marker */}
      <line
        x1="194"
        y1="36"
        x2="194"
        y2="148"
        className="da-stroke-rose"
        strokeDasharray="3 3"
      />
      <circle cx="194" cy="112" r="9" className="da-stroke-rose da-anim-ring" />
      <circle cx="194" cy="112" r="4" className="da-fill-rose" />

      {/* Knee callout */}
      <rect x="206" y="114" width="84" height="24" rx="4" className="da-fill-rose" />
      <text x="248" y="129" fontSize="8.5" textAnchor="middle" className="da-txt-rose">
        KNEE · P99 ↑
      </text>

      <rect x="52" y="38" width="66" height="18" rx="3" className="da-fill-emerald" />
      <text x="85" y="50" fontSize="8" textAnchor="middle" className="da-txt-emerald">
        SAFE ZONE
      </text>

      <text x="160" y="178" fontSize="9" textAnchor="middle">
        RAMPING VIRTUAL USERS · LATENCY INFLECTION
      </text>
    </g>
  )
};
