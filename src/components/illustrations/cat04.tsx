import type { ReactElement } from "react";

export const CAT04_ILLUSTRATIONS: Record<string, () => ReactElement> = {
  "composite-index": () => (
    <g>
      {/* Composite key header */}
      <rect x={84} y={18} width={152} height={26} rx={6} className="da-plate-hi" />
      <rect x={92} y={23} width={64} height={16} rx={3} className="da-fill-blue" />
      <text x={124} y={34} fontSize={8.5} textAnchor="middle" className="da-txt-blue">
        user_id
      </text>
      <rect x={164} y={23} width={64} height={16} rx={3} className="da-fill-emerald" />
      <text x={196} y={34} fontSize={8.5} textAnchor="middle" className="da-txt-emerald">
        time
      </text>

      {/* B+ Tree Level 1 */}
      <path d="M160 44 L76 72" className="da-hl-lo" />
      <path d="M160 44 L160 72" className="da-stroke-blue da-anim-dash" />
      <path d="M160 44 L244 72" className="da-hl-lo" />

      <rect x={44} y={74} width={64} height={24} rx={5} className="da-subtle" />
      <text x={76} y={89} fontSize={8} textAnchor="middle">
        u: 10..39
      </text>

      <rect x={128} y={74} width={64} height={24} rx={5} className="da-fill-blue" />
      <text x={160} y={89} fontSize={8.5} textAnchor="middle" className="da-txt-blue">
        u: 42
      </text>

      <rect x={212} y={74} width={64} height={24} rx={5} className="da-subtle" />
      <text x={244} y={89} fontSize={8} textAnchor="middle">
        u: 43..99
      </text>

      {/* Level 2 -> Target Leaf */}
      <path d="M160 98 L108 130" className="da-hl-lo" />
      <path d="M160 98 L194 130" className="da-stroke-emerald da-anim-dash da-delay-1" />
      <path d="M160 98 L266 130" className="da-hl-lo" />

      {/* Leaf row strip */}
      <rect x={26} y={132} width={58} height={30} rx={5} className="da-subtle" />
      <text x={55} y={150} fontSize={8} textAnchor="middle">
        42, 09:00
      </text>

      <rect x={92} y={132} width={58} height={30} rx={5} className="da-subtle" />
      <text x={121} y={150} fontSize={8} textAnchor="middle">
        42, 09:30
      </text>

      <rect x={158} y={132} width={72} height={30} rx={5} className="da-fill-emerald da-anim-pulse" />
      <text x={194} y={150} fontSize={8.5} textAnchor="middle" className="da-txt-emerald">
        42, 10:00 ★
      </text>

      <rect x={238} y={132} width={58} height={30} rx={5} className="da-subtle" />
      <text x={267} y={150} fontSize={8} textAnchor="middle">
        42, 10:30
      </text>

      <text x={160} y={182} fontSize={8.5} textAnchor="middle">
        B+ Composite Key (user, time) → Direct Leaf
      </text>
    </g>
  ),

  "leftmost-prefix": () => (
    <g>
      {/* Top index definition bar */}
      <text x={160} y={24} fontSize={8.5} textAnchor="middle" className="da-label-ink">
        INDEX ( A , B , C )
      </text>

      {/* Row 1: HIT (A -> B) */}
      <rect x={20} y={40} width={56} height={36} rx={6} className="da-fill-emerald da-anim-step-1" />
      <text x={48} y={62} fontSize={10} textAnchor="middle" className="da-txt-emerald">
        A
      </text>
      <path d="M78 58 H96" className="da-stroke-emerald da-anim-dash" />
      <path d="M92 54 L97 58 L92 62" className="da-stroke-emerald" />

      <rect x={100} y={40} width={56} height={36} rx={6} className="da-fill-emerald da-anim-step-2" />
      <text x={128} y={62} fontSize={10} textAnchor="middle" className="da-txt-emerald">
        B
      </text>

      <rect x={166} y={40} width={44} height={36} rx={6} className="da-subtle" />
      <text x={188} y={62} fontSize={9.5} textAnchor="middle">
        C
      </text>

      <path d="M214 58 H234" className="da-stroke-emerald" />
      <rect x={236} y={44} width={66} height={28} rx={5} className="da-fill-emerald" />
      <text x={269} y={61} fontSize={8.5} textAnchor="middle" className="da-txt-emerald">
        HIT ✓
      </text>

      {/* Divider */}
      <line x1={20} y1={96} x2={300} y2={96} className="da-hl-lo" strokeDasharray="3 3" />

      {/* Row 2: Skipped A -> FULL SCAN */}
      <rect x={20} y={114} width={56} height={36} rx={6} className="da-plate" strokeDasharray="3 3" />
      <text x={48} y={136} fontSize={9.5} textAnchor="middle" className="da-txt-rose">
        A ×
      </text>

      <rect x={100} y={114} width={56} height={36} rx={6} className="da-fill-rose" />
      <text x={128} y={136} fontSize={10} textAnchor="middle" className="da-txt-rose">
        B
      </text>

      <rect x={166} y={114} width={44} height={36} rx={6} className="da-subtle" />
      <text x={188} y={136} fontSize={9.5} textAnchor="middle">
        C
      </text>

      <path d="M214 132 H234" className="da-stroke-rose da-anim-dash-slow" />
      <rect x={236} y={118} width={66} height={28} rx={5} className="da-fill-rose" />
      <text x={269} y={135} fontSize={8} textAnchor="middle" className="da-txt-rose">
        FULL SCAN
      </text>

      <text x={160} y={178} fontSize={8.5} textAnchor="middle">
        Leftmost match uses B+ tree · Skip A breaks order
      </text>
    </g>
  ),

  "covering-index": () => (
    <g>
      {/* Query box */}
      <rect x={18} y={54} width={76} height={68} rx={7} className="da-plate" />
      <text x={56} y={78} fontSize={9} textAnchor="middle" className="da-label-ink">
        SELECT
      </text>
      <text x={56} y={96} fontSize={8.5} textAnchor="middle" className="da-txt-emerald">
        id, amount
      </text>
      <text x={56} y={112} fontSize={7.5} textAnchor="middle">
        WHERE uid=?
      </text>

      {/* Query -> Index Leaf */}
      <path d="M94 78 H122" className="da-stroke-emerald da-anim-dash" />
      <path d="M117 74 L123 78 L117 82" className="da-stroke-emerald" />

      {/* Direct return from Index Leaf */}
      <path d="M124 102 H96" className="da-stroke-emerald da-anim-dash" />
      <path d="M101 98 L95 102 L101 106" className="da-stroke-emerald" />

      {/* Covering Index Leaf */}
      <rect x={126} y={38} width={96} height={88} rx={8} className="da-plate-hi" />
      <text x={174} y={56} fontSize={8.5} textAnchor="middle" className="da-label-ink">
        Index Leaf
      </text>
      <rect x={136} y={66} width={76} height={22} rx={4} className="da-fill-emerald da-anim-pulse" />
      <text x={174} y={80} fontSize={8} textAnchor="middle" className="da-txt-emerald">
        uid · id · amt
      </text>
      <text x={174} y={108} fontSize={8} textAnchor="middle" className="da-txt-emerald">
        Index-Only ✓
      </text>

      {/* Avoided detour to Table Heap */}
      <path
        d="M222 82 H244 V116"
        className="da-hl-lo"
        strokeDasharray="3 3"
      />
      <line x1={236} y1={92} x2={252} y2={106} className="da-stroke-rose" />
      <line x1={252} y1={92} x2={236} y2={106} className="da-stroke-rose" />

      {/* Table Heap untouched */}
      <rect x={210} y={120} width={90} height={44} rx={7} className="da-subtle" />
      <text x={255} y={139} fontSize={8.5} textAnchor="middle">
        Table Heap
      </text>
      <text x={255} y={154} fontSize={8} textAnchor="middle" className="da-txt-rose">
        No Lookup
      </text>

      <text x={108} y={162} fontSize={8.5} textAnchor="middle" className="da-txt-emerald">
        Zero random heap I/O
      </text>
    </g>
  ),

  "prevent-n-plus-one": () => (
    <g>
      {/* Top: N+1 anti-pattern */}
      <rect x={20} y={24} width={64} height={52} rx={6} className="da-plate" />
      <text x={52} y={47} fontSize={9} textAnchor="middle" className="da-label-ink">
        App
      </text>
      <text x={52} y={62} fontSize={7.5} textAnchor="middle" className="da-txt-rose">
        for loop
      </text>

      <path d="M86 34 H232" className="da-stroke-rose da-anim-dash" />
      <path d="M86 46 H232" className="da-stroke-rose da-anim-dash da-delay-1" />
      <path d="M86 58 H232" className="da-stroke-rose da-anim-dash da-delay-2" />
      <path d="M86 70 H232" className="da-stroke-rose da-anim-dash da-delay-3" />

      <rect x={128} y={40} width={64} height={20} rx={4} className="da-fill-rose" />
      <text x={160} y={53} fontSize={8.5} textAnchor="middle" className="da-txt-rose">
        1 + N SQL
      </text>

      <rect x={236} y={24} width={64} height={52} rx={6} className="da-plate" />
      <text x={268} y={54} fontSize={9.5} textAnchor="middle" className="da-label-ink">
        DB
      </text>

      {/* Divider */}
      <line x1={20} y1={98} x2={300} y2={98} className="da-hl-lo" strokeDasharray="3 3" />

      {/* Bottom: Batched WHERE IN */}
      <rect x={20} y={118} width={64} height={52} rx={6} className="da-plate-hi" />
      <text x={52} y={141} fontSize={9} textAnchor="middle" className="da-label-ink">
        App
      </text>
      <text x={52} y={156} fontSize={7.5} textAnchor="middle" className="da-txt-emerald">
        Batch
      </text>

      <path d="M86 144 H230" className="da-stroke-emerald da-anim-dash" />
      <path d="M225 140 L231 144 L225 148" className="da-stroke-emerald" />

      <rect x={102} y={120} width={116} height={20} rx={4} className="da-fill-emerald" />
      <text x={160} y={133} fontSize={8} textAnchor="middle" className="da-txt-emerald">
        WHERE id IN (...)
      </text>
      <text x={160} y={162} fontSize={8} textAnchor="middle">
        2 queries total · low latency
      </text>

      <rect x={236} y={118} width={64} height={52} rx={6} className="da-plate-hi" />
      <text x={268} y={148} fontSize={9.5} textAnchor="middle" className="da-label-ink">
        DB
      </text>
    </g>
  ),

  "pessimistic-optimistic-locking": () => (
    <g>
      {/* Center divider */}
      <line x1={160} y1={20} x2={160} y2={180} className="da-hl-lo" strokeDasharray="3 3" />

      {/* Left Pane: Pessimistic Lock */}
      <text x={86} y={28} fontSize={9} textAnchor="middle" className="da-label-ink">
        Pessimistic
      </text>
      <rect x={44} y={36} width={84} height={18} rx={4} className="da-fill-amber" />
      <text x={86} y={48} fontSize={8} textAnchor="middle" className="da-txt-amber">
        FOR UPDATE
      </text>

      {/* Locked Row */}
      <rect x={36} y={72} width={100} height={44} rx={7} className="da-plate-hi" />
      {/* Lock icon */}
      <path d="M52 90 V86 A5 5 0 0 1 62 86 V90" className="da-stroke-amber" />
      <rect x={49} y={90} width={16} height={13} rx={2} className="da-fill-amber" />
      <text x={98} y={92} fontSize={8.5} textAnchor="middle" className="da-label-ink">
        Row #7
      </text>
      <text x={98} y={106} fontSize={7.5} textAnchor="middle" className="da-txt-amber">
        Tx1 Holds
      </text>

      {/* Waiting Tx2 */}
      <path d="M86 142 V120" className="da-stroke-rose da-anim-dash-slow" />
      <rect x={48} y={144} width={76} height={24} rx={5} className="da-fill-rose" />
      <text x={86} y={159} fontSize={8} textAnchor="middle" className="da-txt-rose">
        Tx2 WAIT
      </text>

      {/* Right Pane: Optimistic Lock (CAS) */}
      <text x={234} y={28} fontSize={9} textAnchor="middle" className="da-label-ink">
        Optimistic
      </text>
      <rect x={196} y={36} width={76} height={18} rx={4} className="da-fill-emerald" />
      <text x={234} y={48} fontSize={8} textAnchor="middle" className="da-txt-emerald">
        CAS Version
      </text>

      {/* Versioned Row */}
      <rect x={182} y={72} width={104} height={44} rx={7} className="da-plate-hi" />
      <text x={234} y={90} fontSize={8.5} textAnchor="middle" className="da-label-ink">
        Row #7
      </text>
      <rect x={196} y={96} width={76} height={15} rx={3} className="da-fill-emerald da-anim-pulse" />
      <text x={234} y={107} fontSize={8} textAnchor="middle" className="da-txt-emerald">
        ver = 3 → 4
      </text>

      {/* CAS Check flow */}
      <path d="M234 142 V120" className="da-stroke-emerald da-anim-dash" />
      <rect x={184} y={144} width={100} height={24} rx={5} className="da-subtle" />
      <text x={234} y={159} fontSize={8} textAnchor="middle" className="da-label-ink">
        WHERE ver=3 ✓
      </text>
    </g>
  ),

  "acid-transactions": () => (
    <g>
      {/* Atomic Transaction Boundary */}
      <rect
        x={38}
        y={28}
        width={244}
        height={104}
        rx={10}
        className="da-plate-hi"
        strokeDasharray="5 3"
      />
      <rect x={52} y={20} width={92} height={16} rx={3} className="da-fill-blue" />
      <text x={98} y={31} fontSize={8} textAnchor="middle" className="da-txt-blue">
        ATOMIC TX
      </text>

      {/* Ledger A: -100 */}
      <rect x={54} y={54} width={82} height={54} rx={7} className="da-fill-rose da-anim-step-1" />
      <text x={95} y={74} fontSize={8.5} textAnchor="middle" className="da-label-ink">
        Account A
      </text>
      <text x={95} y={94} fontSize={11} textAnchor="middle" className="da-txt-rose">
        -100
      </text>

      {/* Atomic link between ops */}
      <path d="M138 81 H180" className="da-stroke-blue da-anim-dash" />
      <path d="M175 77 L181 81 L175 85" className="da-stroke-blue" />

      {/* Ledger B: +100 */}
      <rect x={184} y={54} width={82} height={54} rx={7} className="da-fill-emerald da-anim-step-2" />
      <text x={225} y={74} fontSize={8.5} textAnchor="middle" className="da-label-ink">
        Account B
      </text>
      <text x={225} y={94} fontSize={11} textAnchor="middle" className="da-txt-emerald">
        +100
      </text>

      {/* Commit / Rollback Integrity Bar */}
      <path d="M116 132 V148" className="da-stroke-emerald" />
      <path d="M204 132 V148" className="da-stroke-rose" />

      <rect x={54} y={150} width={96} height={26} rx={5} className="da-fill-emerald da-anim-step-3" />
      <text x={102} y={166} fontSize={8.5} textAnchor="middle" className="da-txt-emerald">
        COMMIT ✓
      </text>

      <rect x={170} y={150} width={96} height={26} rx={5} className="da-fill-rose" />
      <text x={218} y={166} fontSize={8.5} textAnchor="middle" className="da-txt-rose">
        ROLLBACK ↺
      </text>
    </g>
  ),

  "soft-delete": () => (
    <g>
      {/* Active Row */}
      <rect x={24} y={34} width={166} height={38} rx={6} className="da-plate-hi" />
      <text x={66} y={56} fontSize={8.5} textAnchor="middle" className="da-label-ink">
        Row #7 · Active
      </text>
      <rect x={122} y={43} width={58} height={20} rx={4} className="da-fill-emerald" />
      <text x={151} y={56} fontSize={8} textAnchor="middle" className="da-txt-emerald">
        del: NULL
      </text>

      {/* Crossed out hard drop */}
      <rect x={228} y={36} width={72} height={34} rx={6} className="da-subtle" />
      <text x={264} y={56} fontSize={8} textAnchor="middle" className="da-txt-rose">
        DROP ×
      </text>
      <path d="M192 53 H224" className="da-hl-lo" strokeDasharray="3 3" />

      {/* Downward soft-delete arrow */}
      <path d="M107 74 V116" className="da-stroke-amber da-anim-dash" />
      <path d="M103 111 L107 117 L111 111" className="da-stroke-amber" />
      <text x={62} y={100} fontSize={8} textAnchor="middle" className="da-txt-amber">
        SET deleted_at
      </text>

      {/* Archived Row */}
      <rect x={24} y={122} width={166} height={40} rx={6} className="da-fill-amber" />
      <text x={66} y={145} fontSize={8.5} textAnchor="middle" className="da-txt-amber">
        Row #7 · Archive
      </text>
      <rect x={122} y={132} width={58} height={20} rx={4} className="da-plate" />
      <text x={151} y={145} fontSize={7.5} textAnchor="middle" className="da-label-ink">
        2026-05
      </text>

      {/* Reversible restore arc */}
      <path
        d="M192 142 C258 142 264 98 194 64"
        className="da-stroke-emerald da-anim-dash da-delay-2"
      />
      <path d="M200 62 L193 64 L197 70" className="da-stroke-emerald" />
      <rect x={224} y={94} width={68} height={20} rx={4} className="da-fill-emerald" />
      <text x={258} y={107} fontSize={8} textAnchor="middle" className="da-txt-emerald">
        Restore ↺
      </text>

      <text x={160} y={184} fontSize={8.5} textAnchor="middle">
        Reversible timestamp flag · Safe audit trail
      </text>
    </g>
  ),

  "normalization-denormalization": () => (
    <g>
      {/* Left: 3NF Normalized Linked Tables */}
      <text x={72} y={28} fontSize={9} textAnchor="middle" className="da-label-ink">
        3NF Linked
      </text>
      <rect x={22} y={40} width={100} height={38} rx={6} className="da-plate" />
      <text x={72} y={57} fontSize={8.5} textAnchor="middle" className="da-label-ink">
        Users
      </text>
      <text x={72} y={71} fontSize={7.5} textAnchor="middle">
        id · name
      </text>

      <line x1={72} y1={78} x2={72} y2={102} className="da-stroke-blue da-anim-dash-slow" />
      <text x={84} y={94} fontSize={7.5} className="da-txt-blue">
        fk
      </text>

      <rect x={22} y={102} width={100} height={38} rx={6} className="da-plate" />
      <text x={72} y={119} fontSize={8.5} textAnchor="middle" className="da-label-ink">
        Orders
      </text>
      <text x={72} y={133} fontSize={7.5} textAnchor="middle">
        id · user_id
      </text>

      <rect x={34} y={154} width={76} height={20} rx={4} className="da-fill-blue" />
      <text x={72} y={167} fontSize={8} textAnchor="middle" className="da-txt-blue">
        Write Safe
      </text>

      {/* Center Balance Fulcrum */}
      <g className="da-anim-float">
        <line x1={134} y1={96} x2={186} y2={96} className="da-hl-hi" />
        <circle cx={160} cy={96} r={5} className="da-fill-amber" />
        <path d="M152 114 L160 101 L168 114 Z" className="da-hl-edge" />
      </g>

      {/* Right: Denormalized Embedded Snapshot */}
      <text x={248} y={28} fontSize={9} textAnchor="middle" className="da-label-ink">
        Denormalized
      </text>
      <rect x={198} y={48} width={100} height={86} rx={8} className="da-plate-hi" />
      <text x={248} y={68} fontSize={8.5} textAnchor="middle" className="da-label-ink">
        Order Card
      </text>
      <rect x={208} y={76} width={80} height={20} rx={4} className="da-subtle" />
      <text x={248} y={89} fontSize={8} textAnchor="middle">
        order_id
      </text>
      <rect x={208} y={102} width={80} height={22} rx={4} className="da-fill-emerald da-anim-pulse" />
      <text x={248} y={116} fontSize={7.5} textAnchor="middle" className="da-txt-emerald">
        +user_snapshot
      </text>

      <rect x={210} y={154} width={76} height={20} rx={4} className="da-fill-emerald" />
      <text x={248} y={167} fontSize={8} textAnchor="middle" className="da-txt-emerald">
        Read Fast
      </text>
    </g>
  ),

  "read-write-splitting": () => (
    <g>
      {/* Left traffic inputs */}
      <rect x={18} y={42} width={60} height={26} rx={5} className="da-fill-amber" />
      <text x={48} y={58} fontSize={8.5} textAnchor="middle" className="da-txt-amber">
        WRITE
      </text>

      <rect x={18} y={132} width={60} height={26} rx={5} className="da-fill-emerald" />
      <text x={48} y={148} fontSize={8.5} textAnchor="middle" className="da-txt-emerald">
        READ
      </text>

      {/* WRITE -> Primary DB */}
      <path d="M80 55 H112" className="da-stroke-amber da-anim-dash" />
      <path d="M107 51 L113 55 L107 59" className="da-stroke-amber" />

      {/* Primary DB */}
      <rect x={116} y={28} width={76} height={54} rx={8} className="da-plate-hi" />
      <text x={154} y={51} fontSize={9} textAnchor="middle" className="da-label-ink">
        Primary
      </text>
      <text x={154} y={67} fontSize={7.5} textAnchor="middle" className="da-txt-amber">
        R / W Master
      </text>

      {/* Async WAL replication to 2 Replicas */}
      <path d="M192 50 H222" className="da-stroke-blue da-anim-dash-slow" />
      <path d="M217 46 L223 50 L217 54" className="da-stroke-blue" />

      <path d="M174 82 V124 H222" className="da-stroke-blue da-anim-dash-slow da-delay-1" />
      <path d="M217 120 L223 124 L217 128" className="da-stroke-blue" />
      <text x={150} y={108} fontSize={7.5} textAnchor="middle" className="da-txt-blue">
        Async WAL
      </text>

      {/* READ -> Read Replicas */}
      <path d="M80 145 H222" className="da-stroke-emerald da-anim-dash" />
      <path d="M217 141 L223 145 L217 149" className="da-stroke-emerald" />
      <path d="M204 145 V66 H222" className="da-stroke-emerald da-anim-dash da-delay-1" />
      <path d="M217 62 L223 66 L217 70" className="da-stroke-emerald" />

      {/* Read Replica 1 */}
      <rect x={226} y={32} width={76} height={48} rx={7} className="da-fill-emerald" />
      <text x={264} y={53} fontSize={8.5} textAnchor="middle" className="da-txt-emerald">
        Replica 1
      </text>
      <text x={264} y={68} fontSize={7.5} textAnchor="middle">
        Read Only
      </text>

      {/* Read Replica 2 */}
      <rect x={226} y={114} width={76} height={48} rx={7} className="da-fill-emerald" />
      <text x={264} y={135} fontSize={8.5} textAnchor="middle" className="da-txt-emerald">
        Replica 2
      </text>
      <text x={264} y={150} fontSize={7.5} textAnchor="middle">
        Read Only
      </text>

      <text x={160} y={184} fontSize={8.5} textAnchor="middle">
        Writes isolated on Primary · Reads scale out
      </text>
    </g>
  ),

  "versioned-migrations": () => (
    <g>
      {/* Header */}
      <text x={160} y={28} fontSize={8.5} textAnchor="middle" className="da-label-ink">
        Git-Tracked Schema Migrations
      </text>

      {/* V001 */}
      <rect x={24} y={52} width={70} height={60} rx={7} className="da-plate" />
      <rect x={34} y={60} width={50} height={18} rx={4} className="da-fill-emerald" />
      <text x={59} y={72} fontSize={8.5} textAnchor="middle" className="da-txt-emerald">
        V001
      </text>
      <text x={59} y={96} fontSize={8} textAnchor="middle">
        init.sql
      </text>

      {/* Arrow 1 -> 2 */}
      <path d="M96 82 H120" className="da-stroke-emerald da-anim-dash" />
      <path d="M115 78 L121 82 L115 86" className="da-stroke-emerald" />

      {/* V002 */}
      <rect x={125} y={52} width={70} height={60} rx={7} className="da-plate" />
      <rect x={135} y={60} width={50} height={18} rx={4} className="da-fill-emerald" />
      <text x={160} y={72} fontSize={8.5} textAnchor="middle" className="da-txt-emerald">
        V002
      </text>
      <text x={160} y={96} fontSize={8} textAnchor="middle">
        +idx.sql
      </text>

      {/* Arrow 2 -> 3 */}
      <path d="M197 82 H221" className="da-stroke-blue da-anim-dash da-delay-1" />
      <path d="M216 78 L222 82 L216 86" className="da-stroke-blue" />

      {/* V003 Active */}
      <rect x={226} y={52} width={70} height={60} rx={7} className="da-plate-hi" />
      <rect x={236} y={60} width={50} height={18} rx={4} className="da-fill-blue da-anim-pulse" />
      <text x={261} y={72} fontSize={8.5} textAnchor="middle" className="da-txt-blue">
        V003
      </text>
      <text x={261} y={96} fontSize={8} textAnchor="middle" className="da-label-ink">
        +col.sql
      </text>

      {/* Schema version progress tracker */}
      <rect x={24} y={136} width={272} height={24} rx={5} className="da-plate" />
      <rect x={28} y={140} width={264} height={16} rx={3} className="da-fill-emerald da-anim-meter" />
      <text x={160} y={151} fontSize={8} textAnchor="middle" className="da-label-ink">
        schema_migrations → V003
      </text>

      <text x={160} y={182} fontSize={8.5} textAnchor="middle">
        Immutable · Checksummed · Zero manual DDL
      </text>
    </g>
  )
};
