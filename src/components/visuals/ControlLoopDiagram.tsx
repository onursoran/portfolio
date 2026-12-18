/**
 * Proposed closed-loop position control for the brake-bias adjuster.
 * Illustrative only: none of this is implemented yet.
 */
function Node({ x, y, w, label, sub, tone = 'default' }: { x: number; y: number; w: number; label: string; sub: string; tone?: 'default' | 'accent' | 'proposed' }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={50} rx={12} className={`dg-box dg-box--${tone} loop-box`} />
      <text x={x + w / 2} y={y + 22} textAnchor="middle" className="dg-label">
        {label}
      </text>
      <text x={x + w / 2} y={y + 38} textAnchor="middle" className="dg-sub">
        {sub}
      </text>
    </g>
  );
}

export function ControlLoopDiagram({ className = '' }: { className?: string }) {
  const y = 48;
  const mid = y + 25;
  return (
    <svg
      viewBox="0 0 760 236"
      className={`diagram ${className}`.trim()}
      role="img"
      aria-label="Proposed control loop: driver request sets a target position; the controller compares it with the measured position and drives the motor controller, then the actuator, which makes the mechanical adjustment. A position measurement of the mechanical adjustment feeds back to the comparison."
    >
      <defs>
        <marker id="loop-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" className="dg-arrowhead" />
        </marker>
      </defs>

      <Node x={8} y={y} w={112} label="Driver request" sub="Button press" />
      <Node x={140} y={y} w={116} label="Target position" sub="Where the bar should be" />
      <circle cx={292} cy={mid} r={16} className="loop-sum" />
      <text x={292} y={mid + 5} textAnchor="middle" className="dg-label">Σ</text>
      <text x={292} y={y - 10} textAnchor="middle" className="dg-sub">Controller comparison</text>
      <text x={268} y={mid - 8} textAnchor="middle" className="dg-sub">+</text>
      <text x={302} y={mid + 34} className="dg-sub">−</text>
      <Node x={328} y={y} w={120} label="Motor controller" sub="STM32 + DRV8825" tone="accent" />
      <Node x={468} y={y} w={104} label="Actuator" sub="Stepper + cable" />
      <Node x={592} y={y} w={160} label="Mechanical adjustment" sub="Balance bar moves" />
      <Node x={430} y={150} w={160} label="Position measurement" sub="Sensor location open" tone="proposed" />

      <line x1={120} y1={mid} x2={138} y2={mid} className="dg-line" markerEnd="url(#loop-arrow)" />
      <line x1={256} y1={mid} x2={274} y2={mid} className="dg-line" markerEnd="url(#loop-arrow)" />
      <line x1={308} y1={mid} x2={326} y2={mid} className="dg-line" markerEnd="url(#loop-arrow)" />
      <line x1={448} y1={mid} x2={466} y2={mid} className="dg-line" markerEnd="url(#loop-arrow)" />
      <line x1={572} y1={mid} x2={590} y2={mid} className="dg-line" markerEnd="url(#loop-arrow)" />

      <path d={`M 672 ${y + 50} L 672 175 L 592 175`} className="dg-line dg-line--dashed" markerEnd="url(#loop-arrow)" />
      <path d={`M 430 175 L 292 175 L 292 ${mid + 18}`} className="dg-line dg-line--dashed" markerEnd="url(#loop-arrow)" />
      <text x={360} y={168} textAnchor="middle" className="dg-sub">measured position</text>

      <text x={8} y={226} className="dg-sub">PROPOSED · NOT IMPLEMENTED</text>
    </svg>
  );
}
