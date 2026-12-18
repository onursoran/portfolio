import { useId } from 'react';

/**
 * Simplified drawing of the proposed electromechanical brake-bias system:
 * steering-wheel buttons → STM32 → DRV8825 → stepper motor → Tilton flexible cable →
 * balance bar between the front and rear master-cylinder pushrods, with the brake pedal
 * acting on the bar's pivot.
 *
 * Conceptual, not a design drawing: proportions and positions are illustrative.
 * Used statically as the project cover and driven by props in BrakeBiasDemo.
 */

export type MechanismPart = 'wheel' | 'mcu' | 'driver' | 'motor' | 'cable' | 'bar' | 'mc' | 'pedal';

export type MechanismPhase = 'idle' | 'press' | 'mcu' | 'driver' | 'turn';

export interface MechanismProps {
  /** Bar offset in drawing units; positive moves the bar right (more front bias). */
  offset?: number;
  /** Motor rotor angle in degrees. */
  motorAngle?: number;
  /** Pedal application, 0 (released) to 1 (applied). */
  pedal?: number;
  /** Which part of the adjustment sequence is active. */
  phase?: MechanismPhase;
  /** Which button was pressed (for highlighting). */
  pressed?: 'front' | 'rear' | null;
  /** Cable rotation direction while turning. */
  turnDirection?: 1 | -1;
  labels?: boolean;
  selected?: MechanismPart | null;
  onSelect?: (part: MechanismPart) => void;
  className?: string;
  title?: string;
}

/** Lever-arm geometry shared with the demo's force calculation. */
export const PIVOT_X = 320;
export const ARM = 90;
const FRONT_MC_X = PIVOT_X - ARM;
const REAR_MC_X = PIVOT_X + ARM;
const BAR_Y = 400;
const MC_BOTTOM = 285;
const PEDAL_TRAVEL = 12;

/** Idealized front share of pushrod force for a bar offset (moment balance, Eq. 3). */
export function frontShare(offset: number): number {
  const dFront = ARM - offset;
  const dRear = ARM + offset;
  return dRear / (dFront + dRear);
}

export function BrakeBiasMechanism({
  offset = 0,
  motorAngle = 0,
  pedal = 0,
  phase = 'idle',
  pressed = null,
  turnDirection = 1,
  labels = true,
  selected = null,
  onSelect,
  className = '',
  title = 'Concept drawing of the proposed brake-bias system: buttons on the steering wheel connect to an STM32 controller and a DRV8825 stepper driver, which drive a stepper motor. The motor turns the existing Tilton flexible cable, which moves the balance bar between the front and rear master-cylinder pushrods. The brake pedal pushes on the balance bar directly.',
}: MechanismProps) {
  const uid = useId().replace(/:/g, '');
  const headId = 'bbm-head-' + uid;
  const threadId = 'bbm-thread-' + uid;
  const s = offset;
  const lift = -PEDAL_TRAVEL * pedal;
  const turning = phase === 'turn';
  const live = (p: MechanismPhase[]) => p.includes(phase);
  const part = (id: MechanismPart) => ({
    className: `bbm-part${selected === id ? ' is-selected' : ''}${onSelect ? ' is-clickable' : ''}`,
    onClick: onSelect ? () => onSelect(id) : undefined,
  });

  const share = frontShare(s);
  const baseArrow = 140;
  const frontLen = baseArrow * share * pedal;
  const rearLen = baseArrow * (1 - share) * pedal;

  const cableEndX = 514 + s;
  const cableEndY = BAR_Y + lift;
  const cablePath = `M 535 176 C 540 300, 625 ${cableEndY}, ${cableEndX} ${cableEndY}`;

  return (
    <svg viewBox="0 0 640 560" className={`bbm ${className}`.trim()} role="img" aria-label={title}>
      <defs>
        <marker id={headId} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" className="bbm-head bbm-head--force" />
        </marker>
        <pattern id={threadId} width="5" height="10" patternUnits="userSpaceOnUse">
          <rect width="5" height="10" className="bbm-thread-bg" />
          <line x1="0" y1="0" x2="5" y2="10" className="bbm-thread-line" />
        </pattern>
      </defs>

      {/* ---------------- Adjustment path ---------------- */}

      {/* Steering wheel */}
      <g {...part('wheel')}>
        <path
          d="M 48 76 Q 95 62 142 76 L 160 80 Q 172 84 170 98 L 166 132 Q 164 148 148 150 L 124 152 Q 95 160 66 152 L 42 150 Q 26 148 24 132 L 20 98 Q 18 84 30 80 Z"
          className="bbm-wheel"
        />
        <rect x={74} y={96} width={42} height={24} rx={5} className="bbm-wheel-display" />
        <circle cx={50} cy={110} r={11} className={`bbm-btn${pressed === 'front' && phase !== 'idle' ? ' is-on' : ''}`} />
        <text x={50} y={114} textAnchor="middle" className="bbm-btn-text">F</text>
        <circle cx={140} cy={110} r={11} className={`bbm-btn${pressed === 'rear' && phase !== 'idle' ? ' is-on' : ''}`} />
        <text x={140} y={114} textAnchor="middle" className="bbm-btn-text">R</text>
        <rect x={16} y={70} width={158} height={92} rx={22} className="bbm-hit" />
      </g>

      {/* Wheel → controller */}
      <path d="M 170 110 L 196 110" className={`bbm-wire${live(['press', 'mcu']) ? ' is-live' : ''}`} />

      {/* STM32 controller */}
      <g {...part('mcu')}>
        <rect x={196} y={82} width={112} height={56} rx={8} className={`bbm-box${live(['mcu']) ? ' is-live' : ''}`} />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <line key={`t${i}`} x1={212 + i * 16} y1={76} x2={212 + i * 16} y2={82} className="bbm-pin" />
        ))}
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <line key={`b${i}`} x1={212 + i * 16} y1={138} x2={212 + i * 16} y2={144} className="bbm-pin" />
        ))}
        <text x={252} y={107} textAnchor="middle" className="bbm-chip-text">STM32</text>
        <text x={252} y={122} textAnchor="middle" className="bbm-chip-sub">G0B1CBT6</text>
      </g>

      {/* Controller → driver: STEP / DIR */}
      <path d="M 308 102 L 346 102" className={`bbm-wire${live(['mcu', 'driver']) ? ' is-live' : ''}`} />
      <path d="M 308 118 L 346 118" className={`bbm-wire${live(['mcu', 'driver']) ? ' is-live' : ''}`} />

      {/* DRV8825 driver */}
      <g {...part('driver')}>
        <rect x={346} y={82} width={104} height={56} rx={8} className={`bbm-box${live(['driver']) ? ' is-live' : ''}`} />
        <text x={398} y={107} textAnchor="middle" className="bbm-chip-text">DRV8825</text>
        <text x={398} y={122} textAnchor="middle" className="bbm-chip-sub">stepper driver</text>
      </g>

      {/* Driver → motor: two windings, four wires */}
      {[96, 104, 116, 124].map((y) => (
        <path key={y} d={`M 450 ${y} L 500 ${y}`} className={`bbm-wire bbm-wire--thin${live(['driver', 'turn']) ? ' is-live' : ''}`} />
      ))}

      {/* Stepper motor */}
      <g {...part('motor')}>
        <rect x={500} y={76} width={70} height={70} rx={8} className={`bbm-motor${turning ? ' is-live' : ''}`} />
        <circle cx={535} cy={111} r={24} className="bbm-motor-face" />
        <g className="bbm-rotor" style={{ transform: `rotate(${motorAngle}deg)`, transformOrigin: '535px 111px' }}>
          <circle cx={535} cy={111} r={16} className="bbm-rotor-disc" />
          <line x1={535} y1={111} x2={535} y2={95} className="bbm-rotor-mark" />
          <circle cx={535} cy={111} r={3} className="bbm-rotor-hub" />
        </g>
        <rect x={529} y={146} width={12} height={16} className="bbm-shaft" />
        <rect x={524} y={160} width={22} height={16} rx={3} className="bbm-coupler" />
      </g>

      {/* Flexible cable: fixed sheath with a rotating inner core */}
      <g {...part('cable')}>
        <path d={cablePath} className="bbm-cable-sheath" />
        <path
          d={cablePath}
          className={`bbm-cable-core${turning ? ' is-turning' : ''}${turnDirection < 0 ? ' is-reverse' : ''}`}
        />
        <path d={cablePath} className="bbm-hit-line" />
      </g>

      {/* ---------------- Mechanical braking path ---------------- */}

      {/* Master cylinders (fixed to the chassis) */}
      <g {...part('mc')}>
        {[FRONT_MC_X, REAR_MC_X].map((x) => (
          <g key={x}>
            <rect x={x - 15} y={182} width={30} height={22} rx={4} className="bbm-reservoir" />
            <rect x={x - 23} y={204} width={46} height={MC_BOTTOM - 204} rx={6} className="bbm-mc" />
            <line x1={x - 23} y1={226} x2={x + 23} y2={226} className="bbm-mc-line" />
          </g>
        ))}
        <path d={`M ${FRONT_MC_X - 23} 240 L ${FRONT_MC_X - 62} 240`} className="bbm-hydraulic" />
        <path d={`M ${REAR_MC_X + 23} 240 L ${REAR_MC_X + 62} 240`} className="bbm-hydraulic" />
        {/* Pushrods: from the master cylinders to the clevises on the bar */}
        <line x1={FRONT_MC_X} y1={MC_BOTTOM} x2={FRONT_MC_X + s} y2={BAR_Y - 6 + lift} className="bbm-pushrod" />
        <line x1={REAR_MC_X} y1={MC_BOTTOM} x2={REAR_MC_X + s} y2={BAR_Y - 6 + lift} className="bbm-pushrod" />
      </g>

      {/* Balance bar + threaded rod + pedal pivot, which move together under pedal force */}
      <g {...part('bar')}>
        <rect x={500 + s} y={BAR_Y - 4 + lift} width={14} height={8} className="bbm-rod" />
        <rect x={194 + s} y={BAR_Y - 7 + lift} width={312} height={14} rx={7} className={`bbm-bar${pedal > 0.01 ? ' is-loaded' : ''}`} />
        <rect x={430 + s} y={BAR_Y - 4 + lift} width={76} height={8} fill={`url(#${threadId})`} className="bbm-thread" />
        <circle cx={FRONT_MC_X + s} cy={BAR_Y + lift} r={5} className="bbm-clevis" />
        <circle cx={REAR_MC_X + s} cy={BAR_Y + lift} r={5} className="bbm-clevis" />
      </g>

      {/* Brake pedal with the spherical bearing (pivot) the bar slides through */}
      <g {...part('pedal')}>
        <rect x={PIVOT_X - 6} y={BAR_Y + lift} width={12} height={98} rx={4} className="bbm-pedal" />
        <rect x={PIVOT_X - 32} y={BAR_Y + 96 + lift} width={64} height={14} rx={5} className="bbm-pedal-pad" />
        <circle cx={PIVOT_X} cy={BAR_Y + lift} r={10} className="bbm-pivot" />
        <circle cx={PIVOT_X} cy={BAR_Y + lift} r={4} className="bbm-pivot-core" />
      </g>

      {/* Lever arms d_front and d_rear (measured along the bar) */}
      <g className="bbm-dims" aria-hidden="true">
        <line x1={FRONT_MC_X + s} y1={BAR_Y + 18 + lift} x2={FRONT_MC_X + s} y2={BAR_Y + 34 + lift} />
        <line x1={PIVOT_X} y1={BAR_Y + 18 + lift} x2={PIVOT_X} y2={BAR_Y + 34 + lift} />
        <line x1={REAR_MC_X + s} y1={BAR_Y + 18 + lift} x2={REAR_MC_X + s} y2={BAR_Y + 34 + lift} />
        <line x1={FRONT_MC_X + s} y1={BAR_Y + 28 + lift} x2={PIVOT_X - 8} y2={BAR_Y + 28 + lift} />
        <line x1={PIVOT_X + 8} y1={BAR_Y + 28 + lift} x2={REAR_MC_X + s} y2={BAR_Y + 28 + lift} />
        <text x={(FRONT_MC_X + s + PIVOT_X) / 2 - 4} y={BAR_Y + 48 + lift} textAnchor="middle">
          d<tspan baselineShift="sub" fontSize="8">front</tspan>
        </text>
        <text x={(REAR_MC_X + s + PIVOT_X) / 2 + 4} y={BAR_Y + 48 + lift} textAnchor="middle">
          d<tspan baselineShift="sub" fontSize="8">rear</tspan>
        </text>
      </g>

      {/* Forces (only while the pedal is applied) */}
      {pedal > 0.01 && (
        <g className="bbm-forces" style={{ opacity: Math.min(1, pedal * 1.4) }}>
          <line x1={PIVOT_X} y1={548} x2={PIVOT_X} y2={BAR_Y + 116 + lift} className="bbm-force" markerEnd={`url(#${headId})`} />
          <line x1={FRONT_MC_X + s - 22} y1={BAR_Y - 12 + lift} x2={FRONT_MC_X + s - 22} y2={BAR_Y - 12 + lift - frontLen} className="bbm-force" markerEnd={`url(#${headId})`} />
          <line x1={REAR_MC_X + s + 22} y1={BAR_Y - 12 + lift} x2={REAR_MC_X + s + 22} y2={BAR_Y - 12 + lift - rearLen} className="bbm-force" markerEnd={`url(#${headId})`} />
        </g>
      )}

      {labels && (
        <g className="bbm-labels" aria-hidden="true">
          <text x={95} y={54} textAnchor="middle">Steering wheel</text>
          <text x={252} y={62} textAnchor="middle">Controller</text>
          <text x={398} y={62} textAnchor="middle">Motor driver</text>
          <text x={535} y={62} textAnchor="middle">Stepper motor</text>
          <text x={FRONT_MC_X} y={172} textAnchor="middle">Front MC</text>
          <text x={REAR_MC_X} y={172} textAnchor="middle">Rear MC</text>
          <text x={FRONT_MC_X - 66} y={232} textAnchor="end" className="bbm-labels__sub">to front</text>
          <text x={FRONT_MC_X - 66} y={245} textAnchor="end" className="bbm-labels__sub">circuit</text>
          <text x={REAR_MC_X + 66} y={232} className="bbm-labels__sub">to rear</text>
          <text x={REAR_MC_X + 66} y={245} className="bbm-labels__sub">circuit</text>
          <text x={PIVOT_X} y={340} textAnchor="middle">Pushrods</text>
          <text x={176} y={BAR_Y + 4 + lift} textAnchor="end">Balance bar</text>
          <text x={PIVOT_X + 44} y={BAR_Y + 108 + lift}>Brake pedal</text>
          <text x={566} y={452} textAnchor="middle">Tilton flexible cable</text>
          <text x={566} y={467} textAnchor="middle" className="bbm-labels__sub">fixed sheath, rotating core</text>
        </g>
      )}
    </svg>
  );
}
