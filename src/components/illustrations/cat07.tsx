import type { ReactElement } from "react";

export const CAT07_ILLUSTRATIONS: Record<string, () => ReactElement> = {
  "circuit-breaker": () => (
    <g>
      <text x={160} y={24} fontSize={8.5} textAnchor="middle">
        CLOSED → OPEN → HALF-OPEN
      </text>

      {/* Caller */}
      <rect x={20} y={56} width={66} height={52} rx={6} className="da-plate" />
      <text x={53} y={78} fontSize={8.5} textAnchor="middle" className="da-label-ink">
        CALLER
      </text>
      <text x={53} y={94} fontSize={8} textAnchor="middle" className="da-label-zh">
        上游服务
      </text>

      {/* Incoming line to breaker */}
      <line x1={86} y1={82} x2={114} y2={82} className="da-stroke-blue da-anim-dash" />

      {/* Circuit breaker chamber */}
      <rect x={114} y={38} width={92} height={82} rx={8} className="da-plate-hi" />
      <rect x={128} y={46} width={64} height={16} rx={4} className="da-fill-rose da-anim-blink" />
      <text x={160} y={57} fontSize={8} textAnchor="middle" className="da-txt-rose">
        OPEN · 熔断
      </text>

      {/* Switch terminals & animated breaker arm */}
      <circle cx={132} cy={92} r={3.5} className="da-fill-rose" />
      <circle cx={188} cy={92} r={3.5} className="da-hl-edge" />
      <rect
        x={132}
        y={90.5}
        width={54}
        height={3}
        rx={1.5}
        className="da-fill-rose da-anim-breaker"
      />
      <text x={160} y={112} fontSize={7.5} textAnchor="middle">
        ERR &gt; 50% TRIP
      </text>

      {/* Blocked line to downstream */}
      <line x1={206} y1={82} x2={234} y2={82} className="da-stroke-rose" strokeDasharray="3 3" />

      {/* Failing downstream */}
      <rect x={234} y={56} width={66} height={52} rx={6} className="da-plate" />
      <text x={267} y={75} fontSize={8} textAnchor="middle" className="da-label-ink">
        TARGET
      </text>
      <rect x={243} y={83} width={48} height={16} rx={4} className="da-fill-rose da-anim-pulse" />
      <text x={267} y={94} fontSize={7.5} textAnchor="middle" className="da-txt-rose">
        503 FAIL
      </text>

      {/* Fast fallback bypass */}
      <path
        d="M 53 108 L 53 158 L 106 158"
        className="da-stroke-emerald da-anim-dash"
      />
      <path d="M 101 154 L 107 158 L 101 162" className="da-stroke-emerald" />
      <rect x={110} y={144} width={128} height={28} rx={6} className="da-fill-emerald" />
      <text x={174} y={156} fontSize={8} textAnchor="middle" className="da-txt-emerald">
        FAST FALLBACK · 1ms
      </text>
      <text x={174} y={167} fontSize={7.5} textAnchor="middle" className="da-txt-emerald">
        快速失败兜底，保护线程
      </text>
    </g>
  ),

  "graceful-degradation": () => (
    <g>
      <text x={160} y={21} fontSize={8.5} textAnchor="middle">
        LOAD SHEDDING · 弃边缘保核心
      </text>

      {/* Traffic spike box */}
      <rect x={20} y={40} width={72} height={124} rx={6} className="da-plate" />
      <text x={56} y={56} fontSize={8} textAnchor="middle" className="da-label-ink">
        TRAFFIC 8×
      </text>
      <rect x={32} y={78} width={10} height={62} rx={2} className="da-fill-amber da-anim-bar-y" />
      <rect
        x={51}
        y={68}
        width={10}
        height={72}
        rx={2}
        className="da-fill-rose da-anim-bar-y da-delay-1"
      />
      <rect
        x={70}
        y={84}
        width={10}
        height={56}
        rx={2}
        className="da-fill-amber da-anim-bar-y da-delay-2"
      />
      <text x={56} y={155} fontSize={7.5} textAnchor="middle">
        峰值过载
      </text>

      {/* Router node */}
      <rect x={112} y={84} width={28} height={36} rx={5} className="da-plate-hi" />
      <text x={126} y={105} fontSize={7.5} textAnchor="middle" className="da-label-ink">
        GW
      </text>
      <line x1={92} y1={102} x2={112} y2={102} className="da-stroke-amber da-anim-dash" />

      {/* Core lane (Checkout) */}
      <path d="M 140 94 L 156 58 L 174 58" className="da-stroke-emerald da-anim-dash" />
      <rect x={176} y={36} width={124} height={44} rx={6} className="da-plate-hi" />
      <rect x={184} y={44} width={52} height={16} rx={4} className="da-fill-emerald da-anim-pulse" />
      <text x={210} y={55} fontSize={7.5} textAnchor="middle" className="da-txt-emerald">
        P0 CORE
      </text>
      <text x={268} y={55} fontSize={8.5} textAnchor="middle" className="da-label-zh">
        下单支付
      </text>
      <text x={238} y={72} fontSize={7.5} textAnchor="middle" className="da-txt-emerald">
        100% CAPACITY PROTECTED
      </text>

      {/* Non-core lane 1: Recommend */}
      <path d="M 140 104 L 174 108" className="da-stroke-rose" strokeDasharray="3 3" />
      <path d="M 155 101 L 163 111 M 163 101 L 155 111" className="da-stroke-rose" />
      <rect x={176} y={92} width={124} height={32} rx={6} className="da-plate" />
      <text x={212} y={111} fontSize={8.5} textAnchor="middle" className="da-label-zh">
        猜你喜欢
      </text>
      <rect x={248} y={100} width={44} height={16} rx={4} className="da-fill-rose da-anim-blink" />
      <text x={270} y={111} fontSize={7.5} textAnchor="middle" className="da-txt-rose">
        SHED
      </text>

      {/* Non-core lane 2: Comments */}
      <path d="M 140 112 L 156 150 L 174 150" className="da-stroke-rose" strokeDasharray="3 3" />
      <path d="M 156 144 L 164 154 M 164 144 L 156 154" className="da-stroke-rose" />
      <rect x={176} y={134} width={124} height={32} rx={6} className="da-plate" />
      <text x={212} y={153} fontSize={8.5} textAnchor="middle" className="da-label-zh">
        评论挂件
      </text>
      <rect
        x={248}
        y={142}
        width={44}
        height={16}
        rx={4}
        className="da-fill-rose da-anim-blink da-delay-1"
      />
      <text x={270} y={153} fontSize={7.5} textAnchor="middle" className="da-txt-rose">
        SHED
      </text>

      <text x={160} y={184} fontSize={8} textAnchor="middle">
        Prioritize checkout · shed non-critical traffic early
      </text>
    </g>
  ),

  "exponential-backoff-jitter": () => (
    <g>
      <text x={24} y={24} fontSize={8.5} className="da-label-ink">
        FULL JITTER BACKOFF
      </text>
      <rect x={236} y={14} width={64} height={16} rx={4} className="da-fill-emerald" />
      <text x={268} y={25} fontSize={7.5} textAnchor="middle" className="da-txt-emerald">
        200 OK
      </text>

      {/* Timeline axis */}
      <line x1={24} y1={144} x2={296} y2={144} className="da-hl-hi" />
      <path d="M 290 140 L 297 144 L 290 148" className="da-hl-hi" />

      {/* Initial failure */}
      <rect x={24} y={116} width={22} height={22} rx={4} className="da-fill-rose" />
      <text x={35} y={130} fontSize={7.5} textAnchor="middle" className="da-txt-rose">
        503
      </text>
      <text x={35} y={158} fontSize={7.5} textAnchor="middle">
        t=0
      </text>

      {/* Window 1: 1s */}
      <rect x={54} y={88} width={38} height={50} rx={5} className="da-fill-amber" />
      <text x={73} y={79} fontSize={8} textAnchor="middle" className="da-txt-amber">
        1s ±r
      </text>
      <circle cx={66} cy={112} r={4} className="da-fill-blue da-anim-step-1" />
      <circle cx={81} cy={126} r={3.5} className="da-fill-blue da-anim-step-1 da-delay-1" />
      <text x={73} y={158} fontSize={7.5} textAnchor="middle">
        retry #1
      </text>

      {/* Window 2: 2s */}
      <rect x={102} y={74} width={72} height={64} rx={5} className="da-fill-amber" />
      <text x={138} y={65} fontSize={8} textAnchor="middle" className="da-txt-amber">
        2s ±rand
      </text>
      <circle cx={116} cy={104} r={4} className="da-fill-blue da-anim-step-2" />
      <circle cx={138} cy={120} r={4} className="da-fill-blue da-anim-step-2 da-delay-1" />
      <circle cx={160} cy={96} r={3.5} className="da-fill-blue da-anim-step-2 da-delay-2" />
      <text x={138} y={158} fontSize={7.5} textAnchor="middle">
        retry #2
      </text>

      {/* Window 3: 4s */}
      <rect x={184} y={52} width={108} height={86} rx={5} className="da-fill-emerald" />
      <text x={238} y={44} fontSize={8} textAnchor="middle" className="da-txt-emerald">
        4s ±rand (dispersed)
      </text>
      <circle cx={202} cy={92} r={4} className="da-fill-emerald da-anim-step-3" />
      <circle cx={226} cy={114} r={4} className="da-fill-emerald da-anim-step-3 da-delay-1" />
      <circle cx={252} cy={82} r={4} className="da-fill-emerald da-anim-step-3 da-delay-2" />
      <circle cx={276} cy={104} r={4} className="da-fill-emerald da-anim-step-3 da-delay-3" />
      <text x={238} y={158} fontSize={7.5} textAnchor="middle">
        retry #3
      </text>

      {/* Trend curve connecting retry windows */}
      <path
        d="M 35 112 Q 73 84, 138 70 T 276 48"
        className="da-stroke-blue da-anim-dash-slow"
      />

      <text x={160} y={182} fontSize={8} textAnchor="middle" className="da-label-zh">
        指数拉长退避窗口 + 随机抖动打散并发重试波峰
      </text>
    </g>
  ),

  "end-to-end-timeouts": () => (
    <g>
      <text x={24} y={24} fontSize={8.5} className="da-label-ink">
        DEADLINE BUDGET: 500ms
      </text>
      <rect x={234} y={13} width={66} height={16} rx={4} className="da-fill-rose da-anim-blink" />
      <text x={267} y={24} fontSize={7.5} textAnchor="middle" className="da-txt-rose">
        CUTOFF 0ms
      </text>

      {/* Budget meter bar */}
      <rect x={24} y={36} width={272} height={12} rx={4} className="da-plate" />
      <rect x={26} y={38} width={236} height={8} rx={3} className="da-fill-amber da-anim-meter" />
      <line x1={268} y1={31} x2={268} y2={53} className="da-stroke-rose" />

      {/* Hop 1: Gateway */}
      <rect x={24} y={70} width={70} height={56} rx={6} className="da-plate" />
      <text x={59} y={88} fontSize={8.5} textAnchor="middle" className="da-label-ink">
        GATEWAY
      </text>
      <rect x={34} y={98} width={50} height={16} rx={4} className="da-fill-blue" />
      <text x={59} y={109} fontSize={8} textAnchor="middle" className="da-txt-blue">
        500ms
      </text>

      {/* Arrow 1 -> 2 */}
      <line x1={94} y1={98} x2={122} y2={98} className="da-stroke-blue da-anim-dash" />
      <path d="M 117 94 L 123 98 L 117 102" className="da-stroke-blue" />

      {/* Hop 2: Order */}
      <rect x={124} y={70} width={70} height={56} rx={6} className="da-plate" />
      <text x={159} y={88} fontSize={8.5} textAnchor="middle" className="da-label-ink">
        ORDER
      </text>
      <rect x={134} y={98} width={50} height={16} rx={4} className="da-fill-amber" />
      <text x={159} y={109} fontSize={8} textAnchor="middle" className="da-txt-amber">
        320ms
      </text>

      {/* Arrow 2 -> 3 */}
      <line x1={194} y1={98} x2={222} y2={98} className="da-stroke-amber da-anim-dash" />
      <path d="M 217 94 L 223 98 L 217 102" className="da-stroke-amber" />

      {/* Hop 3: Hung Downstream cut off */}
      <rect x={224} y={70} width={72} height={56} rx={6} className="da-plate" />
      <text x={260} y={88} fontSize={8.5} textAnchor="middle" className="da-label-ink">
        STOCK DB
      </text>
      <rect x={233} y={98} width={54} height={16} rx={4} className="da-fill-rose da-anim-pulse" />
      <text x={260} y={109} fontSize={7.5} textAnchor="middle" className="da-txt-rose">
        120ms ✕
      </text>

      {/* Cancel propagation return path */}
      <path
        d="M 260 126 L 260 154 L 59 154 L 59 128"
        className="da-stroke-rose da-anim-dash-rev"
      />
      <rect x={108} y={144} width={104} height={18} rx={4} className="da-fill-rose" />
      <text x={160} y={156} fontSize={7.5} textAnchor="middle" className="da-txt-rose">
        CTX CANCEL PROPAGATED
      </text>

      <text x={160} y={182} fontSize={8} textAnchor="middle" className="da-label-zh">
        剩余时间逐跳递减，耗尽立即中止挂起调用
      </text>
    </g>
  ),

  "bulkhead-isolation": () => (
    <g>
      <text x={160} y={22} fontSize={8.5} textAnchor="middle">
        WATERTIGHT THREAD POOLS · 舱壁隔离
      </text>

      {/* Outer hull */}
      <rect x={20} y={34} width={280} height={134} rx={8} className="da-plate" />

      {/* Watertight bulkhead walls */}
      <line x1={114} y1={34} x2={114} y2={168} className="da-hl-hi" />
      <line x1={206} y1={34} x2={206} y2={168} className="da-hl-hi" />

      {/* Compartment 1: Order Pool */}
      <text x={67} y={52} fontSize={8} textAnchor="middle" className="da-label-ink">
        ORDER POOL
      </text>
      <rect x={34} y={64} width={66} height={14} rx={3} className="da-fill-emerald da-anim-pulse" />
      <rect x={34} y={84} width={66} height={14} rx={3} className="da-fill-emerald" />
      <rect x={34} y={104} width={66} height={14} rx={3} className="da-subtle" />
      <rect x={34} y={136} width={66} height={18} rx={4} className="da-fill-emerald" />
      <text x={67} y={148} fontSize={7.5} textAnchor="middle" className="da-txt-emerald">
        OK · 18ms
      </text>

      {/* Compartment 2: Pay Pool */}
      <text x={160} y={52} fontSize={8} textAnchor="middle" className="da-label-ink">
        PAY POOL
      </text>
      <rect
        x={127}
        y={64}
        width={66}
        height={14}
        rx={3}
        className="da-fill-blue da-anim-pulse da-delay-1"
      />
      <rect x={127} y={84} width={66} height={14} rx={3} className="da-fill-blue" />
      <rect x={127} y={104} width={66} height={14} rx={3} className="da-subtle" />
      <rect x={127} y={136} width={66} height={18} rx={4} className="da-fill-blue" />
      <text x={160} y={148} fontSize={7.5} textAnchor="middle" className="da-txt-blue">
        OK · 24ms
      </text>

      {/* Compartment 3: Flooded Export Pool */}
      <text x={253} y={52} fontSize={8} textAnchor="middle" className="da-label-ink">
        EXPORT POOL
      </text>
      <rect
        x={216}
        y={64}
        width={74}
        height={64}
        rx={4}
        className="da-fill-rose da-anim-bar-y"
      />
      <text x={253} y={94} fontSize={8} textAnchor="middle" className="da-txt-rose">
        FLOODED
      </text>
      <text x={253} y={108} fontSize={7.5} textAnchor="middle" className="da-txt-rose">
        100% FULL
      </text>
      <rect x={220} y={136} width={66} height={18} rx={4} className="da-fill-rose da-anim-blink" />
      <text x={253} y={148} fontSize={7.5} textAnchor="middle" className="da-txt-rose">
        ISOLATED
      </text>

      <text x={160} y={185} fontSize={8} textAnchor="middle" className="da-label-zh">
        报表池满载阻塞，相邻核心交易池零受影响
      </text>
    </g>
  ),

  "dead-letter-queue": () => (
    <g>
      <text x={24} y={24} fontSize={8.5} className="da-label-ink">
        MAIN QUEUE · 主消费通道
      </text>

      {/* Main conveyor rails */}
      <line x1={22} y1={46} x2={224} y2={46} className="da-hl-edge" />
      <line x1={22} y1={78} x2={224} y2={78} className="da-hl-edge" />

      {/* Flowing healthy messages */}
      <rect x={30} y={54} width={22} height={16} rx={3} className="da-fill-emerald da-anim-slide" />
      <rect
        x={30}
        y={54}
        width={22}
        height={16}
        rx={3}
        className="da-fill-blue da-anim-slide da-delay-2"
      />
      <rect
        x={30}
        y={54}
        width={22}
        height={16}
        rx={3}
        className="da-fill-emerald da-anim-slide da-delay-4"
      />

      {/* Retry counter gate */}
      <rect x={126} y={40} width={58} height={44} rx={6} className="da-plate-hi" />
      <text x={155} y={58} fontSize={7.5} textAnchor="middle" className="da-label-ink">
        RETRY
      </text>
      <rect x={135} y={63} width={40} height={14} rx={3} className="da-fill-amber" />
      <text x={155} y={73} fontSize={7.5} textAnchor="middle" className="da-txt-amber">
        MAX 3×
      </text>

      {/* Healthy consumer */}
      <line x1={184} y1={62} x2={226} y2={62} className="da-stroke-emerald da-anim-dash" />
      <path d="M 220 58 L 226 62 L 220 66" className="da-stroke-emerald" />
      <rect x={228} y={40} width={72} height={44} rx={6} className="da-plate" />
      <text x={264} y={59} fontSize={8} textAnchor="middle" className="da-label-ink">
        CONSUMER
      </text>
      <text x={264} y={73} fontSize={7.5} textAnchor="middle" className="da-txt-emerald">
        FLOWING ✓
      </text>

      {/* Divert path to DLQ */}
      <path d="M 155 84 L 155 142 L 184 142" className="da-stroke-rose da-anim-dash" />
      <path d="M 179 138 L 185 142 L 179 146" className="da-stroke-rose" />

      {/* Dropping poison message */}
      <rect x={145} y={96} width={20} height={14} rx={3} className="da-fill-rose da-anim-drop" />

      {/* DLQ container */}
      <rect x={188} y={118} width={112} height={48} rx={6} className="da-plate-hi" />
      <rect x={198} y={126} width={40} height={16} rx={4} className="da-fill-rose da-anim-pulse" />
      <text x={218} y={137} fontSize={8} textAnchor="middle" className="da-txt-rose">
        DLQ
      </text>
      <text x={268} y={137} fontSize={8} textAnchor="middle" className="da-label-zh">
        死信队列
      </text>
      <text x={244} y={156} fontSize={7.5} textAnchor="middle">
        ALERT · INSPECT · REDRIVE
      </text>

      {/* Side note */}
      <rect x={22} y={124} width={112} height={36} rx={6} className="da-subtle" />
      <text x={78} y={139} fontSize={8} textAnchor="middle" className="da-label-zh">
        毒丸消息自动分流
      </text>
      <text x={78} y={152} fontSize={7.5} textAnchor="middle">
        不阻塞正常分区消费
      </text>
    </g>
  ),

  "graceful-shutdown": () => (
    <g>
      {/* SIGTERM signal */}
      <rect x={76} y={16} width={68} height={20} rx={5} className="da-fill-amber da-anim-pulse" />
      <text x={110} y={29} fontSize={8.5} textAnchor="middle" className="da-txt-amber">
        SIGTERM
      </text>
      <line x1={110} y1={36} x2={110} y2={58} className="da-stroke-amber da-anim-dash" />

      {/* Blocked new requests */}
      <rect x={18} y={66} width={68} height={58} rx={6} className="da-plate" />
      <text x={52} y={86} fontSize={8} textAnchor="middle" className="da-label-ink">
        NEW REQ
      </text>
      <rect x={28} y={96} width={48} height={16} rx={4} className="da-fill-rose da-anim-blink" />
      <text x={52} y={107} fontSize={7.5} textAnchor="middle" className="da-txt-rose">
        REJECT
      </text>
      <line x1={86} y1={95} x2={104} y2={95} className="da-stroke-rose" strokeDasharray="3 3" />

      {/* Entry gate wall */}
      <line x1={110} y1={58} x2={110} y2={132} className="da-stroke-rose" />
      <circle cx={110} cy={95} r={4} className="da-fill-rose" />

      {/* In-flight draining pool */}
      <rect x={124} y={56} width={96} height={78} rx={6} className="da-plate-hi" />
      <text x={172} y={72} fontSize={8} textAnchor="middle" className="da-label-ink">
        IN-FLIGHT (3→0)
      </text>
      <rect x={134} y={81} width={42} height={10} rx={3} className="da-fill-blue da-anim-slide-short" />
      <rect
        x={134}
        y={96}
        width={42}
        height={10}
        rx={3}
        className="da-fill-blue da-anim-slide-short da-delay-1"
      />
      <rect
        x={134}
        y={111}
        width={42}
        height={10}
        rx={3}
        className="da-fill-emerald da-anim-slide-short da-delay-2"
      />

      {/* Drain path to clean exit */}
      <line x1={220} y1={95} x2={242} y2={95} className="da-stroke-emerald da-anim-dash" />
      <path d="M 237 91 L 243 95 L 237 99" className="da-stroke-emerald" />

      {/* Exit 0 box */}
      <rect x={244} y={66} width={58} height={58} rx={6} className="da-plate" />
      <text x={273} y={86} fontSize={8.5} textAnchor="middle" className="da-label-ink">
        EXIT 0
      </text>
      <rect x={251} y={96} width={44} height={16} rx={4} className="da-fill-emerald" />
      <text x={273} y={107} fontSize={7.5} textAnchor="middle" className="da-txt-emerald">
        CLEAN
      </text>

      {/* Bottom 3-step summary */}
      <rect x={22} y={152} width={84} height={24} rx={5} className="da-subtle" />
      <text x={64} y={167} fontSize={8} textAnchor="middle" className="da-label-zh">
        1. 摘流拒新
      </text>
      <rect x={118} y={152} width={84} height={24} rx={5} className="da-subtle" />
      <text x={160} y={167} fontSize={8} textAnchor="middle" className="da-label-zh">
        2. 排空在途
      </text>
      <rect x={214} y={152} width={84} height={24} rx={5} className="da-subtle" />
      <text x={256} y={167} fontSize={8} textAnchor="middle" className="da-label-zh">
        3. 安全关闭
      </text>
    </g>
  ),

  "health-check-probes": () => (
    <g>
      <text x={24} y={22} fontSize={8.5} className="da-label-ink">
        GET /readyz · 定时心跳探针
      </text>

      {/* Load Balancer + Probe */}
      <rect x={20} y={66} width={76} height={68} rx={7} className="da-plate-hi" />
      <circle cx={58} cy={88} r={10} className="da-stroke-blue da-anim-ring" />
      <circle cx={58} cy={88} r={4} className="da-fill-blue" />
      <text x={58} y={111} fontSize={8} textAnchor="middle" className="da-label-ink">
        LB PROBE
      </text>
      <text x={58} y={124} fontSize={7.5} textAnchor="middle" className="da-txt-blue">
        every 5s
      </text>

      {/* Route to Node A (Healthy) */}
      <path d="M 96 84 C 134 84, 140 48, 184 48" className="da-stroke-emerald da-anim-dash" />
      <rect x={186} y={28} width={114} height={40} rx={6} className="da-plate" />
      <text x={216} y={51} fontSize={8.5} textAnchor="middle" className="da-label-ink">
        NODE-A
      </text>
      <rect x={246} y={40} width={46} height={16} rx={4} className="da-fill-emerald da-anim-pulse" />
      <text x={269} y={51} fontSize={7.5} textAnchor="middle" className="da-txt-emerald">
        200 OK
      </text>

      {/* Route to Node B (Unrouted / Failed) */}
      <line x1={96} y1={100} x2={184} y2={100} className="da-stroke-rose" strokeDasharray="3 4" />
      <path d="M 136 95 L 146 105 M 146 95 L 136 105" className="da-stroke-rose" />
      <rect x={186} y={80} width={114} height={40} rx={6} className="da-plate" />
      <text x={216} y={103} fontSize={8.5} textAnchor="middle" className="da-label-ink">
        NODE-B
      </text>
      <rect x={242} y={92} width={52} height={16} rx={4} className="da-fill-rose da-anim-blink" />
      <text x={268} y={103} fontSize={7.5} textAnchor="middle" className="da-txt-rose">
        UNROUTED
      </text>

      {/* Route to Node C (Healthy) */}
      <path
        d="M 96 116 C 134 116, 140 152, 184 152"
        className="da-stroke-emerald da-anim-dash da-delay-1"
      />
      <rect x={186} y={132} width={114} height={40} rx={6} className="da-plate" />
      <text x={216} y={155} fontSize={8.5} textAnchor="middle" className="da-label-ink">
        NODE-C
      </text>
      <rect
        x={246}
        y={144}
        width={46}
        height={16}
        rx={4}
        className="da-fill-emerald da-anim-pulse da-delay-1"
      />
      <text x={269} y={155} fontSize={7.5} textAnchor="middle" className="da-txt-emerald">
        200 OK
      </text>

      <text x={160} y={188} fontSize={8} textAnchor="middle" className="da-label-zh">
        异常实例自动摘流，健康节点继续稳定承接
      </text>
    </g>
  ),

  "automatic-failover": () => (
    <g>
      <text x={24} y={22} fontSize={8.5} className="da-label-ink">
        MULTI-AZ AUTOMATIC FAILOVER
      </text>

      {/* Traffic VIP Router */}
      <rect x={20} y={72} width={68} height={56} rx={6} className="da-plate-hi" />
      <text x={54} y={96} fontSize={8.5} textAnchor="middle" className="da-label-ink">
        VIP / DNS
      </text>
      <text x={54} y={111} fontSize={7.5} textAnchor="middle" className="da-label-zh">
        入口路由
      </text>

      {/* Broken route to Primary */}
      <path d="M 88 88 L 136 58 L 174 58" className="da-stroke-rose" strokeDasharray="3 4" />
      <path d="M 124 60 L 134 70 M 134 60 L 124 70" className="da-stroke-rose" />

      {/* Failed Primary node */}
      <rect x={176} y={32} width={124} height={50} rx={6} className="da-plate" />
      <text x={214} y={53} fontSize={8.5} textAnchor="middle" className="da-label-ink">
        PRIMARY
      </text>
      <rect x={248} y={42} width={44} height={16} rx={4} className="da-fill-rose da-anim-blink" />
      <text x={270} y={53} fontSize={7.5} textAnchor="middle" className="da-txt-rose">
        FAULT
      </text>
      <text x={238} y={72} fontSize={7.5} textAnchor="middle">
        AZ-A · FENCED OFF
      </text>

      {/* Quorum election link */}
      <line x1={238} y1={82} x2={238} y2={118} className="da-stroke-amber da-anim-dash" />
      <rect x={198} y={92} width={80} height={16} rx={4} className="da-fill-amber" />
      <text x={238} y={103} fontSize={7.5} textAnchor="middle" className="da-txt-amber">
        QUORUM · 8s
      </text>

      {/* Active switched route to Standby */}
      <path d="M 88 112 L 136 144 L 174 144" className="da-stroke-emerald da-anim-dash" />
      <path d="M 168 140 L 175 144 L 168 148" className="da-stroke-emerald" />

      {/* Promoted Standby node */}
      <rect x={176} y={118} width={124} height={52} rx={6} className="da-plate-hi" />
      <text x={212} y={139} fontSize={8.5} textAnchor="middle" className="da-label-ink">
        STANDBY
      </text>
      <rect
        x={244}
        y={128}
        width={48}
        height={16}
        rx={4}
        className="da-fill-emerald da-anim-pulse"
      />
      <text x={268} y={139} fontSize={7.5} textAnchor="middle" className="da-txt-emerald">
        ACTIVE
      </text>
      <text x={238} y={159} fontSize={7.5} textAnchor="middle" className="da-txt-emerald">
        AZ-B · PROMOTED PRIMARY
      </text>

      <text x={160} y={187} fontSize={8} textAnchor="middle" className="da-label-zh">
        主节点故障隔离，备节点自动升主无感切流
      </text>
    </g>
  ),

  "static-snapshot-fallback": () => (
    <g>
      <text x={160} y={22} fontSize={8.5} textAnchor="middle">
        STALE-IF-ERROR · EDGE SNAPSHOT
      </text>

      {/* User browser */}
      <rect x={18} y={66} width={60} height={64} rx={6} className="da-plate" />
      <text x={48} y={93} fontSize={8.5} textAnchor="middle" className="da-label-ink">
        USER
      </text>
      <rect x={27} y={104} width={42} height={16} rx={4} className="da-fill-emerald" />
      <text x={48} y={115} fontSize={7.5} textAnchor="middle" className="da-txt-emerald">
        200 OK
      </text>

      {/* Served snapshot arrow back to user */}
      <line x1={78} y1={98} x2={110} y2={98} className="da-stroke-emerald da-anim-dash-rev" />
      <path d="M 84 94 L 78 98 L 84 102" className="da-stroke-emerald" />

      {/* Edge CDN with static snapshot */}
      <rect x={112} y={44} width={96} height={108} rx={7} className="da-plate-hi" />
      <text x={160} y={62} fontSize={8.5} textAnchor="middle" className="da-label-ink">
        EDGE CDN
      </text>
      <rect x={124} y={72} width={72} height={54} rx={5} className="da-fill-emerald da-anim-pulse" />
      <text x={160} y={91} fontSize={8} textAnchor="middle" className="da-txt-emerald">
        HTML SNAPSHOT
      </text>
      <line x1={134} y1={101} x2={186} y2={101} className="da-stroke-emerald" />
      <line x1={134} y1={110} x2={174} y2={110} className="da-stroke-emerald" />
      <text x={160} y={142} fontSize={7.5} textAnchor="middle">
        SERVE STALE
      </text>

      {/* Broken link to Origin */}
      <line x1={208} y1={98} x2={236} y2={98} className="da-stroke-rose" strokeDasharray="3 3" />
      <path d="M 218 93 L 226 103 M 226 93 L 218 103" className="da-stroke-rose" />

      {/* Origin Down */}
      <rect x={238} y={66} width={64} height={64} rx={6} className="da-plate" />
      <text x={270} y={91} fontSize={8.5} textAnchor="middle" className="da-label-ink">
        ORIGIN
      </text>
      <rect x={246} y={102} width={48} height={16} rx={4} className="da-fill-rose da-anim-blink" />
      <text x={270} y={113} fontSize={7.5} textAnchor="middle" className="da-txt-rose">
        503 DOWN
      </text>

      <text x={160} y={178} fontSize={8} textAnchor="middle" className="da-label-zh">
        源站 503 宕机时，边缘节点无缝吐出最近静态快照
      </text>
    </g>
  )
};
