import type { ReactElement } from "react";

export const CAT10_ILLUSTRATIONS: Record<string, () => ReactElement> = {
  "structured-logging": () => (
    <g>
      {/* Structured JSON log stream */}
      <g className="da-anim-step-1">
        <rect x="18" y="34" width="178" height="30" rx="5" className="da-plate" />
        <rect x="24" y="40" width="34" height="18" rx="3" className="da-fill-blue" />
        <text x="41" y="52" fontSize="8" textAnchor="middle" className="da-txt-blue">
          INFO
        </text>
        <text x="66" y="52" fontSize="8.5" className="da-label-ink">
          req:a9f
        </text>
        <text x="150" y="52" fontSize="8.5" className="da-txt-emerald">
          14ms
        </text>
      </g>

      <g className="da-anim-step-2">
        <rect x="18" y="74" width="178" height="30" rx="5" className="da-plate" />
        <rect x="24" y="80" width="34" height="18" rx="3" className="da-fill-amber" />
        <text x="41" y="92" fontSize="8" textAnchor="middle" className="da-txt-amber">
          WARN
        </text>
        <text x="66" y="92" fontSize="8.5" className="da-label-ink">
          req:b2c
        </text>
        <text x="148" y="92" fontSize="8.5" className="da-txt-amber">
          210ms
        </text>
      </g>

      <g className="da-anim-step-3">
        <rect x="18" y="114" width="178" height="30" rx="5" className="da-plate-hi" />
        <rect x="24" y="120" width="34" height="18" rx="3" className="da-fill-rose" />
        <text x="41" y="132" fontSize="8" textAnchor="middle" className="da-txt-rose">
          ERR
        </text>
        <text x="66" y="132" fontSize="8.5" className="da-label-ink">
          req:c7e
        </text>
        <text x="150" y="132" fontSize="8.5" className="da-txt-rose">
          502
        </text>
      </g>

      {/* Stream connector */}
      <line x1="196" y1="89" x2="222" y2="89" className="da-stroke-emerald da-anim-dash" />
      <path d="M 218 85 L 224 89 L 218 93" className="da-stroke-emerald" />

      {/* Searchable index store */}
      <rect x="226" y="34" width="76" height="110" rx="6" className="da-plate-hi" />
      <rect x="227" y="35" width="74" height="20" rx="5" className="da-subtle" />
      <text x="264" y="48" fontSize="8.5" textAnchor="middle" className="da-label-ink">
        INDEX
      </text>
      <rect x="234" y="64" width="60" height="16" rx="3" className="da-fill-emerald" />
      <text x="264" y="75" fontSize="7.5" textAnchor="middle" className="da-txt-emerald">
        level=ERR
      </text>
      <line x1="236" y1="94" x2="292" y2="94" className="da-hl-lo" />
      <line x1="236" y1="108" x2="284" y2="108" className="da-hl-lo" />
      <line x1="236" y1="122" x2="278" y2="122" className="da-hl-lo" />
      <line x1="234" y1="84" x2="294" y2="84" className="da-stroke-blue da-anim-scan-y" />

      <text x="160" y="176" fontSize="9" textAnchor="middle">
        JSON KEY-VALUE STREAM · SEARCHABLE INDEX
      </text>
    </g>
  ),

  "distributed-tracing": () => (
    <g>
      {/* Trace header */}
      <rect x="20" y="22" width="280" height="22" rx="4" className="da-subtle" />
      <text x="30" y="36" fontSize="8.5" className="da-label-ink">
        trace_id: 9f4c...a1
      </text>
      <text x="290" y="36" fontSize="8.5" textAnchor="end" className="da-txt-amber">
        total 420ms
      </text>

      {/* Time grid columns */}
      <line x1="80" y1="50" x2="80" y2="152" className="da-hl-lo" />
      <line x1="134" y1="50" x2="134" y2="152" className="da-hl-lo" />
      <line x1="188" y1="50" x2="188" y2="152" className="da-hl-lo" />
      <line x1="242" y1="50" x2="242" y2="152" className="da-hl-lo" />
      <line x1="296" y1="50" x2="296" y2="152" className="da-hl-lo" />

      {/* Span 1: GW */}
      <text x="24" y="69" fontSize="9" className="da-label-ink">
        GW
      </text>
      <rect x="80" y="57" width="212" height="16" rx="3" className="da-fill-blue" />
      <text x="88" y="68" fontSize="8" className="da-txt-blue">
        420ms
      </text>

      {/* Span 2: Order */}
      <text x="24" y="95" fontSize="9" className="da-label-ink">
        Order
      </text>
      <rect x="92" y="83" width="48" height="16" rx="3" className="da-fill-emerald" />
      <text x="98" y="94" fontSize="8" className="da-txt-emerald">
        42ms
      </text>

      {/* Span 3: Pay (Bottleneck) */}
      <text x="24" y="121" fontSize="9" className="da-txt-rose">
        Pay
      </text>
      <rect x="140" y="109" width="126" height="16" rx="3" className="da-fill-rose da-anim-pulse" />
      <text x="203" y="120" fontSize="8.5" textAnchor="middle" className="da-txt-rose">
        310ms SLOW!
      </text>

      {/* Span 4: DB */}
      <text x="24" y="147" fontSize="9" className="da-label-ink">
        DB
      </text>
      <rect x="266" y="135" width="24" height="16" rx="3" className="da-fill-violet" />
      <text x="260" y="146" fontSize="7.5" textAnchor="end" className="da-txt-violet">
        18ms
      </text>

      {/* Waterfall scan cursor */}
      <line x1="94" y1="50" x2="94" y2="152" className="da-stroke-amber da-anim-scan-x" />

      <text x="160" y="176" fontSize="9" textAnchor="middle">
        SINGLE TRACE WATERFALL · BOTTLENECK SPAN
      </text>
    </g>
  ),

  "four-golden-signals": () => (
    <g>
      {/* Quad 1: Latency */}
      <rect x="22" y="24" width="132" height="62" rx="6" className="da-plate" />
      <text x="32" y="40" fontSize="8.5" className="da-label-ink">
        Latency
      </text>
      <text x="144" y="40" fontSize="8.5" textAnchor="end" className="da-txt-blue">
        P99 42ms
      </text>
      <polyline
        points="32,74 52,70 72,72 92,56 112,64 132,58 144,62"
        className="da-stroke-blue da-anim-dash-slow"
      />

      {/* Quad 2: Traffic */}
      <rect x="166" y="24" width="132" height="62" rx="6" className="da-plate" />
      <text x="176" y="40" fontSize="8.5" className="da-label-ink">
        Traffic
      </text>
      <text x="288" y="40" fontSize="8.5" textAnchor="end" className="da-txt-emerald">
        4.2k rps
      </text>
      <rect x="180" y="54" width="14" height="22" rx="2" className="da-fill-emerald da-anim-bar-y" />
      <rect
        x="202"
        y="48"
        width="14"
        height="28"
        rx="2"
        className="da-fill-emerald da-anim-bar-y da-delay-1"
      />
      <rect
        x="224"
        y="56"
        width="14"
        height="20"
        rx="2"
        className="da-fill-emerald da-anim-bar-y da-delay-2"
      />
      <rect
        x="246"
        y="46"
        width="14"
        height="30"
        rx="2"
        className="da-fill-emerald da-anim-bar-y da-delay-3"
      />
      <rect
        x="268"
        y="52"
        width="14"
        height="24"
        rx="2"
        className="da-fill-emerald da-anim-bar-y da-delay-4"
      />

      {/* Quad 3: Errors */}
      <rect x="22" y="96" width="132" height="62" rx="6" className="da-plate" />
      <text x="32" y="112" fontSize="8.5" className="da-label-ink">
        Errors
      </text>
      <text x="144" y="112" fontSize="8.5" textAnchor="end" className="da-txt-rose">
        0.08%
      </text>
      <line x1="32" y1="144" x2="144" y2="144" className="da-hl-lo" />
      <polyline
        points="32,144 62,144 74,126 86,144 114,144 122,134 130,144 144,144"
        className="da-stroke-rose da-anim-pulse"
      />

      {/* Quad 4: Saturation */}
      <rect x="166" y="96" width="132" height="62" rx="6" className="da-plate" />
      <text x="176" y="112" fontSize="8.5" className="da-label-ink">
        Saturation
      </text>
      <text x="288" y="112" fontSize="8.5" textAnchor="end" className="da-txt-amber">
        78% pool
      </text>
      <rect x="178" y="128" width="108" height="16" rx="4" className="da-subtle" />
      <rect x="178" y="128" width="84" height="16" rx="4" className="da-fill-amber da-anim-meter" />

      <text x="160" y="178" fontSize="9" textAnchor="middle">
        FOUR GOLDEN SIGNALS · SERVICE TELEMETRY
      </text>
    </g>
  ),

  "slow-query-log": () => (
    <g>
      {/* Incoming SQL queries */}
      <rect x="18" y="34" width="130" height="28" rx="4" className="da-plate" />
      <text x="26" y="51" fontSize="8.5" className="da-label-ink">
        SELECT id...
      </text>
      <rect x="106" y="40" width="36" height="16" rx="3" className="da-fill-emerald" />
      <text x="124" y="51" fontSize="8" textAnchor="middle" className="da-txt-emerald">
        2ms
      </text>

      <rect x="18" y="74" width="130" height="30" rx="4" className="da-plate-hi" />
      <text x="26" y="92" fontSize="8.5" className="da-txt-rose">
        SELECT * ORD
      </text>
      <rect x="102" y="80" width="40" height="18" rx="3" className="da-fill-rose da-anim-pulse" />
      <text x="122" y="92" fontSize="8" textAnchor="middle" className="da-txt-rose">
        840ms
      </text>

      <rect x="18" y="116" width="130" height="28" rx="4" className="da-plate" />
      <text x="26" y="133" fontSize="8.5" className="da-label-ink">
        UPDATE inv..
      </text>
      <rect x="106" y="122" width="36" height="16" rx="3" className="da-fill-emerald" />
      <text x="124" y="133" fontSize="8" textAnchor="middle" className="da-txt-emerald">
        4ms
      </text>

      {/* Threshold filter line */}
      <line
        x1="166"
        y1="26"
        x2="166"
        y2="152"
        className="da-stroke-amber"
        strokeDasharray="3 3"
      />
      <text x="166" y="21" fontSize="7.5" textAnchor="middle" className="da-txt-amber">
        &gt;100ms
      </text>

      {/* Fast pass indicator */}
      <line x1="148" y1="48" x2="188" y2="48" className="da-hl-lo" />
      <rect x="192" y="38" width="106" height="20" rx="4" className="da-fill-emerald" />
      <text x="245" y="51" fontSize="8.5" textAnchor="middle" className="da-txt-emerald">
        FAST &lt;5ms PASS
      </text>

      {/* Slow query routed to EXPLAIN */}
      <line x1="148" y1="89" x2="186" y2="104" className="da-stroke-rose da-anim-dash" />
      <rect x="188" y="70" width="112" height="78" rx="6" className="da-plate-hi" />
      <rect x="189" y="71" width="110" height="19" rx="5" className="da-subtle" />
      <text x="244" y="84" fontSize="8.5" textAnchor="middle" className="da-label-ink">
        EXPLAIN PLAN
      </text>
      <rect x="198" y="96" width="92" height="18" rx="3" className="da-fill-rose" />
      <text x="244" y="108" fontSize="8" textAnchor="middle" className="da-txt-rose">
        Seq Scan 3M
      </text>
      <rect x="198" y="120" width="92" height="18" rx="3" className="da-fill-emerald da-anim-pulse" />
      <text x="244" y="132" fontSize="8" textAnchor="middle" className="da-txt-emerald">
        → Index 3ms
      </text>

      <text x="160" y="176" fontSize="9" textAnchor="middle">
        SLOW QUERY CAPTURE · EXPLAIN INDEX TUNING
      </text>
    </g>
  ),

  "audit-trail-logging": () => (
    <g>
      {/* Top immutability badge */}
      <rect x="218" y="20" width="80" height="18" rx="4" className="da-fill-amber" />
      <text x="258" y="32" fontSize="8" textAnchor="middle" className="da-txt-amber">
        APPEND-ONLY
      </text>

      {/* Entry #101 */}
      <rect x="20" y="48" width="80" height="98" rx="6" className="da-plate" />
      <rect x="21" y="49" width="78" height="19" rx="5" className="da-subtle" />
      <text x="60" y="62" fontSize="8.5" textAnchor="middle" className="da-label-ink">
        #101
      </text>
      <text x="60" y="82" fontSize="8" textAnchor="middle">
        who: admin
      </text>
      <text x="60" y="96" fontSize="8" textAnchor="middle">
        at: 10:02
      </text>
      <text x="60" y="110" fontSize="8.5" textAnchor="middle" className="da-txt-emerald">
        bal +$500
      </text>
      <rect x="28" y="120" width="64" height="18" rx="3" className="da-fill-blue" />
      <text x="60" y="132" fontSize="8" textAnchor="middle" className="da-txt-blue">
        h:7a2f
      </text>

      {/* Checksum link 1->2 */}
      <line x1="100" y1="129" x2="120" y2="129" className="da-stroke-amber da-anim-dash" />

      {/* Entry #102 */}
      <rect x="120" y="48" width="80" height="98" rx="6" className="da-plate" />
      <rect x="121" y="49" width="78" height="19" rx="5" className="da-subtle" />
      <text x="160" y="62" fontSize="8.5" textAnchor="middle" className="da-label-ink">
        #102
      </text>
      <text x="160" y="82" fontSize="8" textAnchor="middle">
        who: ops
      </text>
      <text x="160" y="96" fontSize="8" textAnchor="middle">
        at: 10:15
      </text>
      <text x="160" y="110" fontSize="8.5" textAnchor="middle" className="da-txt-amber">
        role: +fin
      </text>
      <rect x="128" y="120" width="64" height="18" rx="3" className="da-fill-blue" />
      <text x="160" y="132" fontSize="8" textAnchor="middle" className="da-txt-blue">
        h:3e9c
      </text>

      {/* Checksum link 2->3 */}
      <line x1="200" y1="129" x2="220" y2="129" className="da-stroke-amber da-anim-dash da-delay-1" />

      {/* Entry #103 (Latest sealed) */}
      <rect x="220" y="48" width="80" height="98" rx="6" className="da-plate-hi" />
      <rect x="221" y="49" width="78" height="19" rx="5" className="da-subtle" />
      <text x="260" y="62" fontSize="8.5" textAnchor="middle" className="da-label-ink">
        #103
      </text>
      <text x="260" y="82" fontSize="8" textAnchor="middle">
        who: fin
      </text>
      <text x="260" y="96" fontSize="8" textAnchor="middle">
        at: 10:41
      </text>
      <text x="260" y="110" fontSize="8.5" textAnchor="middle" className="da-txt-rose">
        bal -$200
      </text>
      <rect x="228" y="120" width="64" height="18" rx="3" className="da-fill-emerald da-anim-pulse" />
      <text x="260" y="132" fontSize="8" textAnchor="middle" className="da-txt-emerald">
        h:9b1d ✓
      </text>

      <text x="160" y="176" fontSize="9" textAnchor="middle">
        WHO / WHEN / DIFF · TAMPER-EVIDENT CHAIN
      </text>
    </g>
  ),

  "flame-graph-profiling": () => (
    <g>
      {/* Hot plateau callout */}
      <rect x="86" y="22" width="128" height="20" rx="4" className="da-fill-amber" />
      <text x="150" y="35" fontSize="8.5" textAnchor="middle" className="da-txt-amber">
        HOT FRAME · 62% CPU
      </text>
      <line x1="150" y1="42" x2="150" y2="54" className="da-stroke-amber da-anim-pulse" />

      {/* Level 3 (top hot leaf frame) */}
      <rect x="86" y="56" width="128" height="20" rx="3" className="da-fill-rose da-anim-pulse" />
      <line x1="88" y1="54" x2="212" y2="54" className="da-stroke-marker" />
      <text x="150" y="69" fontSize="8.5" textAnchor="middle" className="da-txt-rose">
        regexCompile()
      </text>

      {/* Level 2 */}
      <rect x="24" y="80" width="58" height="20" rx="3" className="da-fill-emerald" />
      <text x="53" y="93" fontSize="8" textAnchor="middle" className="da-txt-emerald">
        auth()
      </text>
      <rect x="86" y="80" width="128" height="20" rx="3" className="da-fill-amber" />
      <text x="150" y="93" fontSize="8.5" textAnchor="middle" className="da-txt-amber">
        serializeReport()
      </text>
      <rect x="218" y="80" width="56" height="20" rx="3" className="da-fill-violet" />
      <text x="246" y="93" fontSize="8" textAnchor="middle" className="da-txt-violet">
        sweep()
      </text>

      {/* Level 1 */}
      <rect x="24" y="104" width="190" height="20" rx="3" className="da-fill-blue" />
      <text x="119" y="117" fontSize="8.5" textAnchor="middle" className="da-txt-blue">
        handleExportRequest()
      </text>
      <rect x="218" y="104" width="78" height="20" rx="3" className="da-fill-violet" />
      <text x="257" y="117" fontSize="8" textAnchor="middle" className="da-txt-violet">
        runtime.gc()
      </text>

      {/* Level 0 (base stack) */}
      <rect x="24" y="128" width="272" height="20" rx="3" className="da-fill-blue" />
      <text x="160" y="141" fontSize="8.5" textAnchor="middle" className="da-txt-blue">
        main() · 100% CPU samples
      </text>

      <text x="160" y="176" fontSize="9" textAnchor="middle">
        STACK FRAME WIDTH = CPU HOTSPOT SHARE
      </text>
    </g>
  ),

  "heap-snapshot-profiling": () => (
    <g>
      {/* Chart axes */}
      <line x1="34" y1="28" x2="34" y2="148" className="da-hl-hi" />
      <line x1="34" y1="148" x2="212" y2="148" className="da-hl-hi" />
      <text x="30" y="36" fontSize="8" textAnchor="end">
        MB
      </text>

      {/* Healthy GC sawtooth curve */}
      <polyline
        points="38,134 62,116 66,134 90,114 94,134 118,116 122,134 146,114 150,134 174,116 178,134 204,118"
        className="da-stroke-emerald"
      />
      <text x="208" y="143" fontSize="7.5" textAnchor="end" className="da-txt-emerald">
        Healthy GC
      </text>

      {/* Rising memory leak slope */}
      <polyline
        points="38,112 62,92 66,102 90,78 94,88 118,64 122,74 146,48 150,60 176,38 202,28"
        className="da-stroke-rose"
      />
      <text x="66" y="64" fontSize="8" className="da-txt-rose">
        Leak ↑
      </text>

      {/* Snapshot markers S1 & S2 */}
      <line x1="88" y1="30" x2="88" y2="148" className="da-hl-mid" strokeDasharray="3 3" />
      <circle cx="88" cy="80" r="3.5" className="da-fill-amber" />
      <text x="88" y="25" fontSize="8" textAnchor="middle" className="da-txt-amber">
        S1
      </text>

      <line x1="146" y1="30" x2="146" y2="148" className="da-hl-mid" strokeDasharray="3 3" />
      <circle cx="146" cy="48" r="7" className="da-stroke-rose da-anim-ring" />
      <circle cx="146" cy="48" r="3.5" className="da-fill-rose" />
      <text x="146" y="25" fontSize="8" textAnchor="middle" className="da-txt-rose">
        S2
      </text>

      {/* Snapshot diff panel */}
      <rect x="220" y="36" width="82" height="112" rx="6" className="da-plate-hi" />
      <rect x="221" y="37" width="80" height="19" rx="5" className="da-subtle" />
      <text x="261" y="50" fontSize="8" textAnchor="middle" className="da-label-ink">
        DIFF S2-S1
      </text>

      <rect x="228" y="64" width="66" height="28" rx="4" className="da-fill-rose da-anim-pulse" />
      <text x="261" y="76" fontSize="8" textAnchor="middle" className="da-txt-rose">
        Closure
      </text>
      <text x="261" y="88" fontSize="8" textAnchor="middle" className="da-txt-rose">
        +42 MB
      </text>

      <rect x="228" y="100" width="66" height="28" rx="4" className="da-fill-amber" />
      <text x="261" y="112" fontSize="8" textAnchor="middle" className="da-txt-amber">
        Listener
      </text>
      <text x="261" y="124" fontSize="8" textAnchor="middle" className="da-txt-amber">
        +18 MB
      </text>

      <text x="160" y="176" fontSize="9" textAnchor="middle">
        GC SAWTOOTH VS LEAK SLOPE · RETAINED DIFF
      </text>
    </g>
  ),

  "alert-noise-reduction": () => (
    <g>
      <text x="58" y="28" fontSize="8" textAnchor="middle" className="da-txt-rose">
        12 NOISY ALERTS
      </text>

      {/* 3x4 storm of noisy alerts */}
      <rect x="20" y="38" width="22" height="14" rx="3" className="da-fill-rose da-anim-blink" />
      <rect x="47" y="38" width="22" height="14" rx="3" className="da-fill-amber da-anim-blink da-delay-1" />
      <rect x="74" y="38" width="22" height="14" rx="3" className="da-fill-rose da-anim-blink da-delay-2" />

      <rect x="20" y="60" width="22" height="14" rx="3" className="da-fill-amber da-anim-blink da-delay-2" />
      <rect x="47" y="60" width="22" height="14" rx="3" className="da-fill-rose da-anim-blink da-delay-3" />
      <rect x="74" y="60" width="22" height="14" rx="3" className="da-fill-amber da-anim-blink" />

      <rect x="20" y="82" width="22" height="14" rx="3" className="da-fill-rose da-anim-blink da-delay-1" />
      <rect x="47" y="82" width="22" height="14" rx="3" className="da-fill-rose da-anim-blink da-delay-4" />
      <rect x="74" y="82" width="22" height="14" rx="3" className="da-fill-amber da-anim-blink da-delay-2" />

      <rect x="20" y="104" width="22" height="14" rx="3" className="da-fill-amber da-anim-blink da-delay-3" />
      <rect x="47" y="104" width="22" height="14" rx="3" className="da-fill-rose da-anim-blink da-delay-1" />
      <rect x="74" y="104" width="22" height="14" rx="3" className="da-fill-rose da-anim-blink da-delay-4" />

      {/* Converging wires */}
      <path d="M 98 46 L 122 66" className="da-stroke-rose da-anim-dash" />
      <path d="M 98 78 L 122 86" className="da-stroke-amber da-anim-dash da-delay-1" />
      <path d="M 98 110 L 122 104" className="da-stroke-rose da-anim-dash da-delay-2" />

      {/* Dedupe / Grouping funnel */}
      <path d="M 122 44 L 194 68 L 194 106 L 122 130 Z" className="da-plate-hi" />
      <text x="155" y="78" fontSize="8" textAnchor="middle" className="da-label-ink">
        DEDUPE
      </text>
      <text x="155" y="92" fontSize="8" textAnchor="middle" className="da-txt-amber">
        GROUP
      </text>
      <text x="155" y="106" fontSize="8" textAnchor="middle">
        INHIBIT
      </text>

      {/* Single actionable output wire */}
      <line x1="194" y1="87" x2="218" y2="87" className="da-stroke-emerald da-anim-dash" />
      <path d="M 213 83 L 219 87 L 213 91" className="da-stroke-emerald" />

      {/* 1 Actionable Incident */}
      <rect x="220" y="48" width="82" height="78" rx="6" className="da-plate-hi" />
      <rect x="228" y="56" width="66" height="18" rx="3" className="da-fill-amber" />
      <text x="261" y="68" fontSize="8" textAnchor="middle" className="da-txt-amber">
        1 INCIDENT
      </text>
      <text x="261" y="92" fontSize="8.5" textAnchor="middle" className="da-label-ink">
        Redis Down
      </text>
      <rect x="228" y="100" width="66" height="18" rx="3" className="da-fill-emerald da-anim-pulse" />
      <text x="261" y="112" fontSize="7.5" textAnchor="middle" className="da-txt-emerald">
        RUNBOOK →
      </text>

      <text x="160" y="176" fontSize="9" textAnchor="middle">
        ALERT AGGREGATION · ZERO PAGER FATIGUE
      </text>
    </g>
  ),

  "funnel-telemetry": () => (
    <g>
      {/* Stage 1: Visit */}
      <rect x="34" y="26" width="212" height="24" rx="4" className="da-fill-blue" />
      <text x="140" y="41" fontSize="9" textAnchor="middle" className="da-txt-blue">
        1. Visit
      </text>
      <text x="258" y="41" fontSize="9" className="da-label-ink">
        100%
      </text>

      {/* Stage 2: Cart */}
      <rect x="58" y="58" width="164" height="24" rx="4" className="da-fill-blue" />
      <text x="140" y="73" fontSize="9" textAnchor="middle" className="da-txt-blue">
        2. Cart
      </text>
      <text x="258" y="73" fontSize="9" className="da-label-ink">
        68%
      </text>

      {/* Stage 3: Pay (Drop-off highlighted) */}
      <rect x="94" y="90" width="92" height="24" rx="4" className="da-fill-rose da-anim-pulse" />
      <text x="140" y="105" fontSize="9" textAnchor="middle" className="da-txt-rose">
        3. Pay !
      </text>
      <text x="258" y="105" fontSize="9" className="da-txt-rose">
        21% ↓
      </text>

      {/* Drop-off callout on left */}
      <rect x="18" y="92" width="64" height="20" rx="3" className="da-fill-amber" />
      <text x="50" y="105" fontSize="8" textAnchor="middle" className="da-txt-amber">
        DROP -47%
      </text>
      <line x1="82" y1="102" x2="92" y2="102" className="da-stroke-rose" />

      {/* Stage 4: Done */}
      <rect x="104" y="122" width="72" height="24" rx="4" className="da-fill-emerald" />
      <text x="140" y="137" fontSize="9" textAnchor="middle" className="da-txt-emerald">
        4. Done
      </text>
      <text x="258" y="137" fontSize="9" className="da-txt-emerald">
        18%
      </text>

      {/* Flowing event drop */}
      <circle cx="140" cy="54" r="2.8" className="da-fill-amber da-anim-drop" />
      <circle cx="140" cy="86" r="2.8" className="da-fill-rose da-anim-drop da-delay-2" />

      <text x="160" y="176" fontSize="9" textAnchor="middle">
        4-STAGE FUNNEL · PINPOINT DROP-OFF STEP
      </text>
    </g>
  ),

  "slo-error-budget": () => (
    <g>
      {/* Header metrics */}
      <text x="24" y="34" fontSize="9.5" className="da-label-ink">
        SLO 99.9% (30d)
      </text>
      <text x="296" y="34" fontSize="9" textAnchor="end" className="da-txt-amber">
        Error Budget: 43.2m
      </text>

      {/* Budget bar container */}
      <rect x="24" y="46" width="272" height="30" rx="6" className="da-plate-hi" />
      {/* Burned portion */}
      <rect x="28" y="50" width="166" height="22" rx="4" className="da-fill-rose" />
      <text x="111" y="64" fontSize="8.5" textAnchor="middle" className="da-txt-rose">
        BURNED 64%
      </text>
      {/* Remaining portion */}
      <rect x="198" y="50" width="94" height="22" rx="4" className="da-fill-emerald da-anim-pulse" />
      <text x="245" y="64" fontSize="8.5" textAnchor="middle" className="da-txt-emerald">
        LEFT 36%
      </text>

      {/* Policy connectors branching cleanly from budget bar */}
      <path d="M 160 76 L 160 90 M 87 90 L 233 90 M 87 90 L 87 102 M 233 90 L 233 102" className="da-hl-mid" />

      {/* Left card: Budget remaining -> ship features */}
      <rect x="24" y="102" width="126" height="50" rx="6" className="da-plate" />
      <text x="87" y="118" fontSize="8.5" textAnchor="middle">
        Budget &gt; 0
      </text>
      <rect x="36" y="124" width="102" height="20" rx="4" className="da-fill-emerald da-anim-step-1" />
      <text x="87" y="137" fontSize="8.5" textAnchor="middle" className="da-txt-emerald">
        SHIP FEATURES ✓
      </text>

      {/* Right card: Budget exhausted -> freeze & harden */}
      <rect x="170" y="102" width="126" height="50" rx="6" className="da-plate" />
      <text x="233" y="118" fontSize="8.5" textAnchor="middle">
        Budget = 0
      </text>
      <rect x="182" y="124" width="102" height="20" rx="4" className="da-fill-amber da-anim-step-3" />
      <text x="233" y="137" fontSize="8.5" textAnchor="middle" className="da-txt-amber">
        FREEZE &amp; HARDEN
      </text>

      <text x="160" y="176" fontSize="9" textAnchor="middle">
        ERROR BUDGET = 1 - SLO · RELEASE VELOCITY GATE
      </text>
    </g>
  )
};
