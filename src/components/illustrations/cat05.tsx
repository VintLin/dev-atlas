import type { ReactElement } from "react";

export const CAT05_ILLUSTRATIONS: Record<string, () => ReactElement> = {
  "cache-penetration": () => (
    <g>
      {/* Left: invalid / null-key requests */}
      <rect x="20" y="42" width="58" height="22" rx="4" className="da-fill-rose" />
      <text x="49" y="56" fontSize="8.5" textAnchor="middle" className="da-txt-rose">
        id = -1
      </text>

      <rect x="20" y="88" width="58" height="22" rx="4" className="da-fill-rose" />
      <text x="49" y="102" fontSize="8.5" textAnchor="middle" className="da-txt-rose">
        id = 999?
      </text>

      <rect x="20" y="134" width="58" height="22" rx="4" className="da-fill-amber" />
      <text x="49" y="148" fontSize="8.5" textAnchor="middle" className="da-txt-amber">
        null key
      </text>

      {/* Incoming dashed attack lines hitting shield and deflecting */}
      <path d="M 78 53 L 116 53 Q 126 53 118 65 L 88 76" className="da-stroke-rose da-anim-dash" />
      <path d="M 93 72 L 86 77 L 94 78" className="da-stroke-rose" />

      <path d="M 78 99 L 118 99" className="da-stroke-rose da-anim-dash da-delay-1" />
      <path d="M 118 104 Q 108 118 86 118" className="da-stroke-rose da-anim-dash da-delay-1" />
      <path d="M 92 114 L 85 118 L 92 122" className="da-stroke-rose" />

      <path d="M 78 145 L 118 145" className="da-stroke-amber da-anim-dash da-delay-2" />

      {/* Center: Bloom + Null-Cache Shield */}
      <path
        d="M 158 30 L 194 42 L 194 114 C 194 142 174 160 158 168 C 142 160 122 142 122 114 L 122 42 Z"
        className="da-plate-hi"
      />
      <path
        d="M 158 36 L 188 46 L 188 112 C 188 136 171 152 158 160 C 145 152 128 136 128 112 L 128 46 Z"
        className="da-stroke-amber da-anim-pulse"
      />
      <rect x="135" y="64" width="46" height="18" rx="3" className="da-fill-amber" />
      <text x="158" y="76" fontSize="8" textAnchor="middle" className="da-txt-amber">
        BLOOM
      </text>
      <rect x="135" y="90" width="46" height="18" rx="3" className="da-fill-blue" />
      <text x="158" y="102" fontSize="8" textAnchor="middle" className="da-txt-blue">
        NULL TTL
      </text>
      <text x="158" y="128" fontSize="8" textAnchor="middle" className="da-label-ink">
        BLOCKED
      </text>

      {/* Quiet link to protected DB */}
      <line x1="198" y1="99" x2="230" y2="99" className="da-hl-lo" strokeDasharray="3 3" />
      <text x="214" y="92" fontSize="7.5" textAnchor="middle">
        0 hit
      </text>

      {/* Right: Protected Database Cylinder */}
      <rect x="234" y="60" width="66" height="78" rx="6" className="da-plate" />
      <ellipse cx="267" cy="70" rx="22" ry="6" className="da-hl-edge" />
      <path d="M 245 70 L 245 106 A 22 6 0 0 0 289 106 L 289 70" className="da-hl-edge" />
      <path d="M 245 88 A 22 6 0 0 0 289 88" className="da-hl-lo" />
      <text x="267" y="93" fontSize="9" textAnchor="middle" className="da-label-ink">
        DB
      </text>
      <rect x="243" y="116" width="48" height="15" rx="3" className="da-fill-emerald" />
      <text x="267" y="126.5" fontSize="7.5" textAnchor="middle" className="da-txt-emerald">
        SAFE
      </text>
    </g>
  ),

  "cache-breakdown": () => (
    <g>
      {/* Left: Concurrent traffic burst */}
      <text x="48" y="28" fontSize="8" textAnchor="middle">
        HOT KEY · TTL=0
      </text>
      <rect x="20" y="42" width="52" height="20" rx="3" className="da-plate" />
      <text x="46" y="55" fontSize="8" textAnchor="middle" className="da-label-ink">
        Req #1
      </text>
      <rect x="20" y="84" width="52" height="20" rx="3" className="da-plate" />
      <text x="46" y="97" fontSize="8" textAnchor="middle">
        Req #2
      </text>
      <rect x="20" y="126" width="52" height="20" rx="3" className="da-plate" />
      <text x="46" y="139" fontSize="8" textAnchor="middle">
        Req #3
      </text>

      {/* Lines into Mutex Gate */}
      <line x1="72" y1="52" x2="108" y2="52" className="da-stroke-emerald da-anim-dash" />
      <line x1="72" y1="94" x2="104" y2="94" className="da-hl-mid" />
      <line x1="72" y1="136" x2="104" y2="136" className="da-hl-mid" />

      {/* Center: Hot Cache & Mutex Gate */}
      <rect x="110" y="34" width="82" height="122" rx="6" className="da-plate-hi" />
      <rect x="120" y="43" width="62" height="18" rx="3" className="da-fill-amber da-anim-step-1" />
      <text x="151" y="55" fontSize="8" textAnchor="middle" className="da-txt-amber">
        MUTEX LOCK
      </text>

      {/* Wait barrier for concurrent peers */}
      <line x1="122" y1="80" x2="122" y2="146" className="da-stroke-amber" strokeDasharray="3 2" />
      <rect x="130" y="84" width="52" height="18" rx="3" className="da-subtle da-anim-step-2" />
      <text x="156" y="96" fontSize="8" textAnchor="middle">
        WAIT
      </text>
      <rect x="130" y="114" width="52" height="24" rx="3" className="da-fill-emerald da-anim-step-3" />
      <text x="156" y="129" fontSize="8" textAnchor="middle" className="da-txt-emerald">
        CACHE HIT
      </text>

      {/* Single loader path to DB */}
      <path d="M 192 52 L 234 52" className="da-stroke-emerald da-anim-dash" />
      <path d="M 229 48 L 235 52 L 229 56" className="da-stroke-emerald" />
      <text x="213" y="45" fontSize="7.5" textAnchor="middle" className="da-txt-emerald">
        1 loader
      </text>

      {/* Right: DB */}
      <rect x="238" y="38" width="60" height="62" rx="6" className="da-plate" />
      <text x="268" y="65" fontSize="9.5" textAnchor="middle" className="da-label-ink">
        DB
      </text>
      <rect x="246" y="75" width="44" height="15" rx="3" className="da-fill-blue" />
      <text x="268" y="85.5" fontSize="7.5" textAnchor="middle" className="da-txt-blue">
        1 SQL
      </text>

      {/* Refill return arc */}
      <path
        d="M 268 100 L 268 136 L 196 136"
        className="da-stroke-blue da-anim-dash-slow"
      />
      <path d="M 202 132 L 195 136 L 202 140" className="da-stroke-blue" />
      <text x="234" y="149" fontSize="8" textAnchor="middle" className="da-txt-blue">
        refill hot key
      </text>

      {/* Footer note */}
      <text x="160" y="180" fontSize="8" textAnchor="middle">
        singleflight · prevent dog-piling
      </text>
    </g>
  ),

  "cache-avalanche": () => (
    <g>
      {/* Top axis header */}
      <text x="22" y="24" fontSize="8">
        KEY
      </text>
      <text x="116" y="24" fontSize="8" textAnchor="middle">
        BASE TTL (60m)
      </text>
      <text x="228" y="24" fontSize="8" textAnchor="middle" className="da-txt-amber">
        + RAND JITTER
      </text>

      {/* Base TTL vertical reference guide */}
      <line x1="170" y1="30" x2="170" y2="154" className="da-hl-mid" strokeDasharray="3 3" />

      {/* 5 staggered TTL bars */}
      {[
        { label: "k:01", y: 38, jitter: 28, tag: "+4m", delay: "" },
        { label: "k:02", y: 62, jitter: 76, tag: "+12m", delay: "da-delay-1" },
        { label: "k:03", y: 86, jitter: 46, tag: "+7m", delay: "da-delay-2" },
        { label: "k:04", y: 110, jitter: 94, tag: "+16m", delay: "da-delay-3" },
        { label: "k:05", y: 134, jitter: 60, tag: "+9m", delay: "da-delay-4" }
      ].map((row) => (
        <g key={row.label}>
          <text x="22" y={row.y + 11} fontSize="8.5" className="da-label-ink">
            {row.label}
          </text>
          <rect x="58" y={row.y} width="112" height="15" rx="3" className="da-fill-blue" />
          <rect
            x="172"
            y={row.y}
            width={row.jitter}
            height="15"
            rx="3"
            className={`da-fill-amber da-anim-pulse ${row.delay}`}
          />
          <circle
            cx={172 + row.jitter + 5}
            cy={row.y + 7.5}
            r="2.2"
            className="da-fill-amber"
          />
          <text
            x={172 + row.jitter + 12}
            y={row.y + 10.5}
            fontSize="7.5"
            className="da-txt-amber"
          >
            {row.tag}
          </text>
        </g>
      ))}

      {/* Bottom timeline & summary pill */}
      <line x1="58" y1="158" x2="296" y2="158" className="da-hl-edge" />
      <rect x="46" y="166" width="228" height="20" rx="4" className="da-fill-emerald" />
      <text x="160" y="179" fontSize="8.5" textAnchor="middle" className="da-txt-emerald">
        TTL = base + rand(0, 20%) · NO CLIFF
      </text>
    </g>
  ),

  "bloom-filter": () => (
    <g>
      {/* Left: input key */}
      <rect x="18" y="68" width="60" height="32" rx="5" className="da-plate-hi" />
      <text x="48" y="82" fontSize="8" textAnchor="middle">
        query
      </text>
      <text x="48" y="94" fontSize="9" textAnchor="middle" className="da-label-ink">
        key:x9
      </text>

      {/* 3 Hash function curves */}
      <path d="M 78 76 C 102 42, 134 36, 166 64" className="da-stroke-blue da-anim-dash" />
      <text x="114" y="42" fontSize="8" textAnchor="middle" className="da-txt-blue">
        h1()
      </text>

      <path d="M 78 84 L 188 84" className="da-stroke-rose da-anim-dash da-delay-1" />
      <text x="114" y="79" fontSize="8" textAnchor="middle" className="da-txt-rose">
        h2()
      </text>

      <path d="M 78 92 C 110 132, 214 134, 254 102" className="da-stroke-blue da-anim-dash da-delay-2" />
      <text x="150" y="128" fontSize="8" textAnchor="middle" className="da-txt-blue">
        h3()
      </text>

      {/* Bit array: 0 1 0 1 1 0 1 */}
      <text x="218" y="54" fontSize="8" textAnchor="middle">
        BIT ARRAY (m bits)
      </text>
      {[
        { idx: 0, val: 0, hit: "none" },
        { idx: 1, val: 1, hit: "blue" },
        { idx: 2, val: 0, hit: "rose" },
        { idx: 3, val: 1, hit: "none" },
        { idx: 4, val: 1, hit: "none" },
        { idx: 5, val: 0, hit: "none" },
        { idx: 6, val: 1, hit: "blue" }
      ].map((cell) => {
        const x = 134 + cell.idx * 24;
        const fillClass =
          cell.hit === "rose"
            ? "da-fill-rose da-anim-pulse"
            : cell.val === 1
              ? "da-fill-blue"
              : "da-subtle";
        const textClass =
          cell.hit === "rose"
            ? "da-txt-rose"
            : cell.val === 1
              ? "da-txt-blue"
              : "";
        return (
          <g key={cell.idx}>
            <rect x={x} y="66" width="20" height="32" rx="3" className={fillClass} />
            <text x={x + 10} y="86" fontSize="10" textAnchor="middle" className={textClass}>
              {cell.val}
            </text>
            <text x={x + 10} y="109" fontSize="7" textAnchor="middle">
              {cell.idx}
            </text>
          </g>
        );
      })}

      {/* Highlight frame around missed bit[2] = 0 */}
      <rect x="180" y="64" width="24" height="36" rx="4" className="da-stroke-rose da-anim-pulse" />

      {/* Bottom decision readout */}
      <rect x="18" y="150" width="184" height="24" rx="4" className="da-fill-rose" />
      <text x="110" y="165" fontSize="8" textAnchor="middle" className="da-txt-rose">
        bit[2]=0 → 0% EXIST · REJECT
      </text>
      <rect x="210" y="150" width="92" height="24" rx="4" className="da-subtle" />
      <text x="256" y="165" fontSize="8" textAnchor="middle" className="da-label-ink">
        ~10 bit / item
      </text>
    </g>
  ),

  "token-bucket": () => (
    <g>
      {/* Top token dispenser */}
      <rect x="116" y="16" width="68" height="20" rx="4" className="da-plate" />
      <text x="150" y="29" fontSize="8" textAnchor="middle" className="da-label-ink">
        rate: r / s
      </text>
      <line x1="150" y1="36" x2="150" y2="58" className="da-hl-lo" strokeDasharray="2 3" />

      {/* Falling tokens */}
      <circle cx="144" cy="48" r="4.5" className="da-fill-amber da-anim-drop" />
      <circle cx="156" cy="48" r="4.5" className="da-fill-amber da-anim-drop da-delay-2" />

      {/* Left burst traffic */}
      <text x="48" y="84" fontSize="8" textAnchor="middle">
        BURST IN
      </text>
      <line x1="20" y1="98" x2="104" y2="98" className="da-stroke-blue da-anim-dash" />
      <line x1="20" y1="114" x2="104" y2="114" className="da-stroke-blue da-anim-dash da-delay-1" />
      <line x1="20" y1="130" x2="104" y2="130" className="da-stroke-rose da-anim-dash da-delay-2" />

      {/* Open-top bucket */}
      <path d="M 110 68 L 110 154 Q 110 162 118 162 L 182 162 Q 190 162 190 154 L 190 68" className="da-hl-hi" />
      <text x="150" y="177" fontSize="8" textAnchor="middle">
        BUCKET (cap = B)
      </text>

      {/* Stacked tokens inside bucket */}
      <rect x="120" y="138" width="60" height="14" rx="7" className="da-fill-amber" />
      <rect x="120" y="118" width="60" height="14" rx="7" className="da-fill-amber" />
      <rect x="120" y="98" width="60" height="14" rx="7" className="da-fill-amber da-anim-pulse" />
      <text x="150" y="148" fontSize="7.5" textAnchor="middle" className="da-txt-amber">
        TOKEN
      </text>
      <text x="150" y="128" fontSize="7.5" textAnchor="middle" className="da-txt-amber">
        TOKEN
      </text>
      <text x="150" y="108" fontSize="7.5" textAnchor="middle" className="da-txt-amber">
        TOKEN
      </text>

      {/* Right accepted path */}
      <path d="M 190 98 L 230 84" className="da-stroke-emerald da-anim-dash" />
      <path d="M 224 82 L 231 84 L 226 89" className="da-stroke-emerald" />
      <rect x="234" y="70" width="66" height="28" rx="4" className="da-fill-emerald" />
      <text x="267" y="83" fontSize="8.5" textAnchor="middle" className="da-txt-emerald">
        200 PASS
      </text>
      <text x="267" y="93" fontSize="7" textAnchor="middle" className="da-txt-emerald">
        -1 token
      </text>

      {/* Right overflow rejected path */}
      <path d="M 190 132 L 230 144" className="da-stroke-rose da-anim-dash-slow" />
      <path d="M 225 139 L 231 144 L 224 147" className="da-stroke-rose" />
      <rect x="234" y="130" width="66" height="28" rx="4" className="da-fill-rose" />
      <text x="267" y="143" fontSize="8.5" textAnchor="middle" className="da-txt-rose">
        429 DROP
      </text>
      <text x="267" y="153" fontSize="7" textAnchor="middle" className="da-txt-rose">
        empty
      </text>
    </g>
  ),

  "sliding-window-rate-limit": () => (
    <g>
      {/* Header */}
      <text x="24" y="26" fontSize="8.5" className="da-label-ink">
        ROLLING 60s WINDOW
      </text>
      <rect x="218" y="14" width="80" height="18" rx="3" className="da-fill-emerald" />
      <text x="258" y="26" fontSize="8" textAnchor="middle" className="da-txt-emerald">
        LIMIT: 5 req
      </text>

      {/* Timeline axis */}
      <line x1="24" y1="126" x2="296" y2="126" className="da-hl-edge" />
      {[40, 100, 160, 220, 280].map((tx, i) => (
        <g key={tx}>
          <line x1={tx} y1="122" x2={tx} y2="130" className="da-hl-mid" />
          <text x={tx} y="142" fontSize="7.5" textAnchor="middle">
            00:{String(i * 15).padStart(2, "0")}
          </text>
        </g>
      ))}

      {/* Faint fixed-window boundary marker */}
      <line x1="160" y1="44" x2="160" y2="122" className="da-hl-lo" strokeDasharray="2 3" />

      {/* Timestamp request dots */}
      {[
        { x: 46, y: 92 },
        { x: 74, y: 92 },
        { x: 94, y: 92 },
        { x: 118, y: 92 },
        { x: 144, y: 92 },
        { x: 154, y: 92 },
        { x: 174, y: 92 },
        { x: 196, y: 92 },
        { x: 218, y: 92 },
        { x: 242, y: 92 },
        { x: 274, y: 92 }
      ].map((pt) => (
        <g key={pt.x}>
          <line x1={pt.x} y1={pt.y + 4} x2={pt.x} y2="126" className="da-hl-lo" />
          <circle cx={pt.x} cy={pt.y} r="3.6" className="da-fill-blue" />
        </g>
      ))}

      {/* Sliding window frame sweeping smoothly across timeline */}
      <g className="da-anim-scan-x">
        <rect x="64" y="48" width="96" height="72" rx="5" className="da-stroke-blue" />
        <rect x="74" y="54" width="76" height="16" rx="3" className="da-fill-blue" />
        <text x="112" y="65" fontSize="7.5" textAnchor="middle" className="da-txt-blue">
          [now-60s, now]
        </text>
      </g>

      {/* Bottom explanation strip */}
      <rect x="24" y="158" width="272" height="22" rx="4" className="da-subtle" />
      <text x="160" y="172" fontSize="7.8" textAnchor="middle" className="da-label-ink">
        count = prev × (1 - ratio) + curr · no boundary spike
      </text>
    </g>
  ),

  "async-peak-shaving": () => (
    <g>
      {/* Left: Spiky burst traffic */}
      <text x="54" y="28" fontSize="8" textAnchor="middle" className="da-txt-rose">
        SPIKE 80k/s
      </text>
      <rect x="18" y="38" width="72" height="114" rx="5" className="da-plate" />
      <path
        d="M 24 134 L 32 134 L 38 66 L 44 132 L 50 50 L 56 130 L 62 72 L 68 134 L 74 88 L 84 134"
        className="da-stroke-rose"
      />
      <circle cx="50" cy="50" r="3" className="da-fill-rose da-anim-pulse" />
      <circle cx="38" cy="66" r="2.5" className="da-fill-rose da-anim-pulse da-delay-1" />

      {/* Arrow into MQ */}
      <line x1="90" y1="95" x2="112" y2="95" className="da-stroke-rose da-anim-dash" />
      <path d="M 107 91 L 113 95 L 107 99" className="da-stroke-rose" />

      {/* Center: MQ Buffer Tube */}
      <text x="160" y="58" fontSize="8.5" textAnchor="middle" className="da-label-ink">
        MQ BUFFER
      </text>
      <rect x="114" y="68" width="92" height="54" rx="6" className="da-plate-hi" />
      <svg x="118" y="72" width="84" height="46" overflow="hidden">
        <g className="da-anim-slide-short">
          <rect x="0" y="11" width="16" height="24" rx="3" className="da-fill-amber" />
          <rect x="22" y="11" width="16" height="24" rx="3" className="da-fill-amber" />
          <rect x="44" y="11" width="16" height="24" rx="3" className="da-fill-amber" />
          <rect x="66" y="11" width="16" height="24" rx="3" className="da-fill-amber" />
        </g>
      </svg>
      <rect x="128" y="132" width="64" height="18" rx="3" className="da-fill-amber" />
      <text x="160" y="144" fontSize="7.5" textAnchor="middle" className="da-txt-amber">
        QUEUE LEVEL
      </text>

      {/* Arrow to Workers */}
      <line x1="206" y1="95" x2="228" y2="95" className="da-stroke-emerald da-anim-dash-slow" />
      <path d="M 223 91 L 229 95 L 223 99" className="da-stroke-emerald" />

      {/* Right: Steady Worker Consumption */}
      <text x="266" y="28" fontSize="8" textAnchor="middle" className="da-txt-emerald">
        STEADY 4k/s
      </text>
      <rect x="230" y="38" width="72" height="114" rx="5" className="da-plate" />
      <path d="M 238 98 L 294 98" className="da-stroke-emerald" />
      <rect x="242" y="54" width="48" height="18" rx="3" className="da-fill-emerald" />
      <text x="266" y="66" fontSize="8" textAnchor="middle" className="da-txt-emerald">
        WORKER
      </text>
      <rect x="242" y="118" width="48" height="18" rx="3" className="da-subtle" />
      <text x="266" y="130" fontSize="8" textAnchor="middle" className="da-label-ink">
        DB SAFE
      </text>

      {/* Footer note */}
      <text x="160" y="178" fontSize="8" textAnchor="middle">
        decouple burst intake from steady writes
      </text>
    </g>
  ),

  backpressure: () => (
    <g>
      {/* Top Forward Data Flow */}
      <rect x="20" y="42" width="74" height="54" rx="5" className="da-plate-hi" />
      <text x="57" y="66" fontSize="8.5" textAnchor="middle" className="da-label-ink">
        PRODUCER
      </text>
      <rect x="31" y="74" width="52" height="15" rx="3" className="da-fill-amber da-anim-pulse" />
      <text x="57" y="84.5" fontSize="7" textAnchor="middle" className="da-txt-amber">
        THROTTLED
      </text>

      {/* Forward stream arrow */}
      <line x1="94" y1="68" x2="124" y2="68" className="da-stroke-blue da-anim-dash-slow" />
      <path d="M 119 64 L 125 68 L 119 72" className="da-stroke-blue" />

      {/* Center Bounded Buffer (near full) */}
      <rect x="128" y="34" width="64" height="72" rx="5" className="da-plate-hi" />
      <text x="160" y="26" fontSize="7.5" textAnchor="middle">
        BOUNDED BUF
      </text>
      <rect x="136" y="88" width="48" height="10" rx="2" className="da-fill-amber" />
      <rect x="136" y="74" width="48" height="10" rx="2" className="da-fill-amber" />
      <rect x="136" y="60" width="48" height="10" rx="2" className="da-fill-rose" />
      <rect x="136" y="46" width="48" height="10" rx="2" className="da-fill-rose da-anim-pulse" />
      <line x1="128" y1="43" x2="192" y2="43" className="da-stroke-rose" strokeDasharray="3 2" />

      {/* Downstream slow arrow */}
      <line x1="192" y1="68" x2="222" y2="68" className="da-hl-mid" />
      <path d="M 217 64 L 223 68 L 217 72" className="da-hl-mid" />

      {/* Right Consumer */}
      <rect x="226" y="42" width="74" height="54" rx="5" className="da-plate" />
      <text x="263" y="66" fontSize="8.5" textAnchor="middle" className="da-label-ink">
        CONSUMER
      </text>
      <rect x="237" y="74" width="52" height="15" rx="3" className="da-subtle" />
      <text x="263" y="84.5" fontSize="7" textAnchor="middle">
        BUSY 100%
      </text>

      {/* Bottom Reverse Backpressure Feedback Signal */}
      <path
        d="M 160 106 L 160 144 L 57 144 L 57 100"
        className="da-stroke-rose da-anim-dash-rev"
      />
      <path d="M 53 106 L 57 99 L 61 106" className="da-stroke-rose" />

      <rect x="82" y="132" width="108" height="22" rx="4" className="da-fill-rose" />
      <text x="136" y="146" fontSize="8.5" textAnchor="middle" className="da-txt-rose">
        ← SLOW · PAUSE
      </text>
      <circle cx="57" cy="144" r="6" className="da-stroke-rose da-anim-ring" />

      <text x="242" y="147" fontSize="7.5" textAnchor="middle">
        highWaterMark
      </text>
      <text x="160" y="180" fontSize="8" textAnchor="middle">
        bounded queue protects memory from OOM
      </text>
    </g>
  ),

  "distributed-lock": () => (
    <g>
      {/* Left: 3 contending server nodes */}
      <rect x="20" y="30" width="66" height="28" rx="4" className="da-plate-hi" />
      <text x="53" y="47" fontSize="8.5" textAnchor="middle" className="da-label-ink">
        Node A
      </text>

      <rect x="20" y="84" width="66" height="28" rx="4" className="da-plate" />
      <text x="53" y="101" fontSize="8.5" textAnchor="middle">
        Node B
      </text>

      <rect x="20" y="138" width="66" height="28" rx="4" className="da-plate" />
      <text x="53" y="155" fontSize="8.5" textAnchor="middle">
        Node C
      </text>

      {/* Contention paths */}
      <path d="M 86 44 L 106 44 L 106 82 L 122 82" className="da-stroke-emerald da-anim-dash" />
      <line x1="86" y1="98" x2="112" y2="98" className="da-hl-mid" />
      <path d="M 86 152 L 106 152 L 106 114 L 112 114" className="da-hl-mid" />

      {/* Blocked markers on B and C */}
      <path d="M 110 94 L 118 102 M 118 94 L 110 102" className="da-stroke-rose da-anim-blink" />
      <path d="M 110 110 L 118 118 M 118 110 L 110 118" className="da-stroke-rose da-anim-blink da-delay-1" />

      {/* Center: Redis Lock Key + TTL lease bar */}
      <rect x="124" y="52" width="76" height="92" rx="6" className="da-plate-hi" />
      {/* Mini padlock icon */}
      <path d="M 156 71 L 156 66 A 6 6 0 0 1 168 66 L 168 71" className="da-stroke-amber" />
      <rect x="152" y="71" width="20" height="14" rx="2.5" className="da-fill-amber" />
      <circle cx="162" cy="78" r="1.8" className="da-label-ink" />

      <text x="162" y="101" fontSize="8" textAnchor="middle" className="da-label-ink">
        SET NX PX
      </text>
      <text x="162" y="114" fontSize="7.5" textAnchor="middle">
        owner: A
      </text>

      {/* TTL Lease progress meter */}
      <rect x="134" y="122" width="56" height="8" rx="4" className="da-subtle" />
      <rect x="134" y="122" width="56" height="8" rx="4" className="da-fill-amber da-anim-meter" />
      <text x="162" y="139" fontSize="7" textAnchor="middle" className="da-txt-amber">
        TTL lease
      </text>

      {/* Granted path to Critical Section */}
      <line x1="200" y1="98" x2="228" y2="98" className="da-stroke-emerald da-anim-dash" />
      <path d="M 223 94 L 229 98 L 223 102" className="da-stroke-emerald" />

      {/* Right: Critical Section */}
      <rect x="232" y="56" width="68" height="84" rx="6" className="da-plate-hi" />
      <rect x="240" y="66" width="52" height="18" rx="3" className="da-fill-emerald" />
      <text x="266" y="78" fontSize="7.5" textAnchor="middle" className="da-txt-emerald">
        CRITICAL
      </text>
      <text x="266" y="103" fontSize="8" textAnchor="middle" className="da-label-ink">
        1 holder
      </text>
      <text x="266" y="117" fontSize="7.5" textAnchor="middle">
        + fence id
      </text>
    </g>
  ),

  "multi-level-cache": () => (
    <g>
      {/* Request entry */}
      <rect x="16" y="84" width="32" height="24" rx="4" className="da-plate-hi" />
      <text x="32" y="99" fontSize="8" textAnchor="middle" className="da-label-ink">
        REQ
      </text>
      <line x1="48" y1="96" x2="64" y2="96" className="da-stroke-emerald da-anim-dash" />

      {/* Tier 1: L1 Process Memory */}
      <rect x="66" y="32" width="66" height="128" rx="6" className="da-plate-hi" />
      <rect x="74" y="42" width="50" height="20" rx="3" className="da-fill-emerald da-anim-step-1" />
      <text x="99" y="55" fontSize="8.5" textAnchor="middle" className="da-txt-emerald">
        L1 MEM
      </text>
      <text x="99" y="86" fontSize="11" textAnchor="middle" className="da-label-ink">
        0.1ms
      </text>
      <text x="99" y="104" fontSize="7.5" textAnchor="middle" className="da-txt-emerald">
        85% hit
      </text>
      <text x="99" y="144" fontSize="7.5" textAnchor="middle">
        in-process
      </text>

      {/* L1 miss -> L2 */}
      <line x1="132" y1="96" x2="152" y2="96" className="da-stroke-amber da-anim-dash-slow" />
      <path d="M 147 92 L 153 96 L 147 100" className="da-stroke-amber" />

      {/* Tier 2: L2 Redis */}
      <rect x="154" y="50" width="66" height="110" rx="6" className="da-plate" />
      <rect x="162" y="60" width="50" height="20" rx="3" className="da-fill-amber da-anim-step-2" />
      <text x="187" y="73" fontSize="8.5" textAnchor="middle" className="da-txt-amber">
        L2 REDIS
      </text>
      <text x="187" y="102" fontSize="11" textAnchor="middle" className="da-label-ink">
        2ms
      </text>
      <text x="187" y="118" fontSize="7.5" textAnchor="middle" className="da-txt-amber">
        13% hit
      </text>
      <text x="187" y="144" fontSize="7.5" textAnchor="middle">
        shared
      </text>

      {/* L2 miss -> DB */}
      <line x1="220" y1="112" x2="240" y2="112" className="da-stroke-blue da-anim-dash-slow" />
      <path d="M 235 108 L 241 112 L 235 116" className="da-stroke-blue" />

      {/* Tier 3: Origin DB */}
      <rect x="242" y="70" width="60" height="90" rx="6" className="da-plate" />
      <rect x="250" y="80" width="44" height="20" rx="3" className="da-fill-blue da-anim-step-3" />
      <text x="272" y="93" fontSize="8.5" textAnchor="middle" className="da-txt-blue">
        DB
      </text>
      <text x="272" y="122" fontSize="10.5" textAnchor="middle" className="da-label-ink">
        30ms
      </text>
      <text x="272" y="144" fontSize="7.5" textAnchor="middle">
        2% origin
      </text>

      {/* Bottom latency gradient caption */}
      <text x="160" y="181" fontSize="8" textAnchor="middle">
        fast local L1 → shared L2 → persistent DB
      </text>
    </g>
  )
};
