import { useId, useState } from 'react';

/**
 * System architecture of the proposed brake-bias system: the adjustment path
 * (electrical, then rotary) and the independent mechanical braking path, which meet
 * only at the balance bar. Parts can be selected from the drawing or the buttons below it.
 */

type NodeId =
  | 'buttons'
  | 'mcu'
  | 'driver'
  | 'motor'
  | 'shaft'
  | 'bar'
  | 'feedback'
  | 'driverInput'
  | 'pedal'
  | 'pushrods'
  | 'hydraulics';

type Path = 'adjust' | 'brake' | 'both';

interface NodeInfo {
  id: NodeId;
  label: string;
  sub: string;
  path: Path;
  text: string;
}

const NODES: NodeInfo[] = [
  { id: 'buttons', label: 'Bias +/− buttons', sub: 'Steering wheel', path: 'adjust', text: 'Two buttons on the wheel. Each press asks for one increment of bias forward or rearward. They feed the microcontroller; the input circuitry is still planned.' },
  { id: 'mcu', label: 'STM32G0B1CBT6', sub: 'Microcontroller', path: 'adjust', text: 'Decides whether a request is allowed (limits, braking, faults) and sends STEP and DIR to the driver. It is also where the proposed position feedback would come back to. Schematic drawn; firmware planned.' },
  { id: 'driver', label: 'DRV8825', sub: 'Stepper driver', path: 'adjust', text: 'Converts STEP and DIR into regulated current in the two motor windings, and reports faults back to the microcontroller.' },
  { id: 'motor', label: 'Bipolar stepper', sub: 'Motor', path: 'adjust', text: 'Where the signal becomes rotation. It turns the cable in place of the driver’s hand. Final motor not selected yet.' },
  { id: 'shaft', label: 'Tilton flexible shaft', sub: 'Existing cable', path: 'adjust', text: 'The existing remote adjuster cable carries rotation to the balance bar’s threaded rod. Its twist and backlash are why motor steps alone don’t prove the bar moved.' },
  { id: 'bar', label: 'Brake balance bar', sub: 'Where both paths meet', path: 'both', text: 'The only shared part. The adjustment path can move the bar’s pivot point; the braking path pushes through it. The electronics never carry braking force.' },
  { id: 'feedback', label: 'Position feedback', sub: 'Proposed', path: 'adjust', text: 'A proposed measurement of the real mechanical position, returned to the microcontroller. Where to measure is still open (Decision 05).' },
  { id: 'driverInput', label: 'Driver input', sub: 'Foot force', path: 'brake', text: 'The driver’s foot: the only source of braking force in the system.' },
  { id: 'pedal', label: 'Brake pedal', sub: 'Mechanical', path: 'brake', text: 'Transmits foot force to the balance bar’s pivot. Nothing electronic sits in this path.' },
  { id: 'pushrods', label: 'MC pushrods', sub: 'Front + rear', path: 'brake', text: 'Each master-cylinder pushrod takes a share of the pedal force set by the bar’s lever arms (Eq. 3).' },
  { id: 'hydraulics', label: 'Hydraulic circuits', sub: 'Front · rear', path: 'brake', text: 'Two independent hydraulic circuits, front and rear, as the Formula SAE rules require.' },
];

const W = 130;
const H = 56;
const COL = [15, 163, 311, 459, 607];
const ROW_A = 44;
const ROW_C = 244;

const POS: Record<Exclude<NodeId, 'feedback'>, [number, number]> = {
  buttons: [COL[0], ROW_A],
  mcu: [COL[1], ROW_A],
  driver: [COL[2], ROW_A],
  motor: [COL[3], ROW_A],
  shaft: [COL[4], ROW_A],
  driverInput: [COL[0], ROW_C],
  pedal: [COL[1], ROW_C],
  bar: [COL[2], ROW_C],
  pushrods: [COL[3], ROW_C],
  hydraulics: [COL[4], ROW_C],
};

export function BrakeBiasArchitecture() {
  const id = useId();
  // Hover previews a part; a click or tap pins it. The pinned part stays shown after the pointer leaves.
  const [hovered, setHovered] = useState<NodeId | null>(null);
  const [pinned, setPinned] = useState<NodeId | null>(null);
  const selected = hovered ?? pinned;
  const info = NODES.find((n) => n.id === selected);
  const focusPath: Path | null = info ? info.path : null;
  const dim = (p: Path) => (focusPath && focusPath !== 'both' && p !== 'both' && p !== focusPath ? ' is-dim' : '');
  const pick = (n: NodeId) => {
    setHovered(null);
    setPinned((cur) => (cur === n ? null : n));
  };

  const box = (n: NodeInfo) => {
    if (n.id === 'feedback') return null;
    const [x, y] = POS[n.id];
    return (
      <g
        key={n.id}
        className={`arch-node arch-node--${n.path}${selected === n.id ? ' is-selected' : ''}${dim(n.path)}`}
        onClick={() => pick(n.id)}
        onMouseEnter={() => setHovered(n.id)}
      >
        <rect x={x} y={y} width={W} height={H} rx={12} />
        <text x={x + W / 2} y={y + 25} textAnchor="middle" className="arch-label">
          {n.label}
        </text>
        <text x={x + W / 2} y={y + 42} textAnchor="middle" className="arch-sub">
          {n.sub}
        </text>
      </g>
    );
  };

  const arrow = (x1: number, x2: number, y: number, cls: string, p: Path) => (
    <line x1={x1} y1={y} x2={x2} y2={y} className={`arch-edge ${cls}${dim(p)}`} markerEnd={`url(#${id}-${cls})`} />
  );

  return (
    <figure className="arch">
      <div className="arch__frame">
        <svg
          viewBox="0 0 752 350"
          className="arch__svg"
          role="img"
          aria-label="System architecture. Adjustment path: steering-wheel bias buttons to the STM32G0B1CBT6 microcontroller, to the DRV8825 stepper driver, to a bipolar stepper motor, to the Tilton flexible shaft, to the brake balance bar, with proposed position feedback from the balance bar back to the microcontroller. Mechanical braking path: driver input to the brake pedal, to the balance bar, to the front and rear master-cylinder pushrods, to the hydraulic brake circuits."
          onMouseLeave={() => setHovered(null)}
        >
          <defs>
            {['elec', 'rot', 'force', 'fb'].map((k) => (
              <marker key={k} id={`${id}-${k}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                <path d="M0 0 L10 5 L0 10 z" className={`arch-head arch-head--${k}`} />
              </marker>
            ))}
          </defs>

          <text x={15} y={30} className={`arch-lane arch-lane--adjust${dim('adjust')}`}>
            ADJUSTMENT PATH · electrical, then rotary
          </text>
          <text x={15} y={334} className={`arch-lane arch-lane--brake${dim('brake')}`}>
            MECHANICAL BRAKING PATH · works without any electronics
          </text>

          {/* Adjustment path */}
          {arrow(COL[0] + W, COL[1] - 2, ROW_A + H / 2, 'elec', 'adjust')}
          {arrow(COL[1] + W, COL[2] - 2, ROW_A + H / 2, 'elec', 'adjust')}
          {arrow(COL[2] + W, COL[3] - 2, ROW_A + H / 2, 'elec', 'adjust')}
          {arrow(COL[3] + W, COL[4] - 2, ROW_A + H / 2, 'rot', 'adjust')}
          <path
            d={`M ${COL[4] + W / 2} ${ROW_A + H} L ${COL[4] + W / 2} 172 L ${COL[2] + 104} 172 L ${COL[2] + 104} ${ROW_C - 2}`}
            className={`arch-edge rot${dim('adjust')}`}
            markerEnd={`url(#${id}-rot)`}
          />
          <text x={COL[3] + 70} y={164} textAnchor="middle" className={`arch-sub${dim('adjust')}`}>
            rotation
          </text>

          {/* Proposed position feedback */}
          <g
            className={`arch-feedback${selected === 'feedback' ? ' is-selected' : ''}${dim('adjust')}`}
            onClick={() => pick('feedback')}
            onMouseEnter={() => setHovered('feedback')}
          >
            <path
              d={`M ${COL[2] + 30} ${ROW_C} L ${COL[2] + 30} 128 L ${COL[1] + W / 2} 128 L ${COL[1] + W / 2} ${ROW_A + H + 2}`}
              className="arch-edge fb"
              markerEnd={`url(#${id}-fb)`}
            />
            <path d={`M ${COL[2] + 30} ${ROW_C} L ${COL[2] + 30} 128 L ${COL[1] + W / 2} 128 L ${COL[1] + W / 2} ${ROW_A + H + 2}`} className="arch-hit" />
            <text x={COL[1] + W / 2 + 8} y={120} className="arch-sub arch-sub--fb">
              position feedback (proposed)
            </text>
          </g>

          {/* Mechanical path */}
          {arrow(COL[0] + W, COL[1] - 2, ROW_C + H / 2, 'force', 'brake')}
          {arrow(COL[1] + W, COL[2] - 2, ROW_C + H / 2, 'force', 'brake')}
          {arrow(COL[2] + W, COL[3] - 2, ROW_C + H / 2, 'force', 'brake')}
          {arrow(COL[3] + W, COL[4] - 2, ROW_C + H / 2, 'force', 'brake')}

          {NODES.map(box)}
        </svg>
      </div>

      <div className="arch__controls">
        <div className="bbd__chips" role="group" aria-label="Architecture components">
          {NODES.map((n) => (
            <button key={n.id} type="button" className={`chip arch-chip arch-chip--${n.path}`} aria-pressed={pinned === n.id} onClick={() => pick(n.id)}>
              {n.label}
            </button>
          ))}
        </div>
        <div className="bbd__info" aria-live="polite">
          {info ? (
            <>
              <p className="bbd__info-name">
                {info.label}
                <span className="arch__path-tag">
                  {info.path === 'adjust' ? 'Adjustment path' : info.path === 'brake' ? 'Mechanical braking path' : 'Both paths'}
                </span>
              </p>
              <p>{info.text}</p>
            </>
          ) : (
            <p className="muted">Hover over or select a part to see what it does and how it connects.</p>
          )}
        </div>
      </div>
      <figcaption className="figure__caption">
        Proposed architecture. The two paths only meet at the balance bar, so a failure anywhere in the adjustment path
        can’t take braking away. Component choices are preliminary.
      </figcaption>
    </figure>
  );
}
