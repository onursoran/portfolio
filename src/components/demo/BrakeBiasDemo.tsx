import { useCallback, useEffect, useId, useRef, useState } from 'react';
import { Info } from 'lucide-react';
import {
  ARM,
  BrakeBiasMechanism,
  frontShare,
  type MechanismPart,
  type MechanismPhase,
} from '../visuals/BrakeBiasMechanism';

/**
 * Interactive, conceptual demonstration of the proposed brake-bias system.
 * The force split is the idealized balance-bar moment balance (Eq. 3) on illustrative
 * geometry. It is not measured brake bias, hydraulic pressure or vehicle data.
 */

const STEPS = 4;
const OFFSET_PER_STEP = 4.5;
const MOTOR_TURNS_PER_STEP = 2;

const PARTS: { id: MechanismPart; name: string; text: string }[] = [
  {
    id: 'wheel',
    name: 'Steering-wheel buttons',
    text: 'Two momentary buttons on the wheel: F moves bias forward one increment, R moves it rearward. The input circuitry is still planned.',
  },
  {
    id: 'mcu',
    name: 'STM32 controller',
    text: 'The STM32G0B1CBT6 reads the buttons, checks whether a move is allowed and sends STEP and DIR commands to the driver. Its schematic is drawn; the firmware is planned.',
  },
  {
    id: 'driver',
    name: 'DRV8825 stepper driver',
    text: 'Turns STEP and DIR commands into regulated current in the motor’s two windings, so the microcontroller never has to switch motor current itself.',
  },
  {
    id: 'motor',
    name: 'Stepper motor',
    text: 'A bipolar stepper motor turns the cable where the driver’s hand used to. The exact motor and its torque requirement are still being worked out.',
  },
  {
    id: 'cable',
    name: 'Tilton flexible cable',
    text: 'The car’s existing remote adjuster cable. A rotating inner core inside a fixed sheath carries the motor’s rotation to the balance bar’s threaded rod.',
  },
  {
    id: 'bar',
    name: 'Balance bar',
    text: 'Turning the threaded rod slides the bar through the pedal’s pivot, which changes the two lever arms. That’s the only thing the electronics can change.',
  },
  {
    id: 'mc',
    name: 'Master cylinders and pushrods',
    text: 'One master cylinder per hydraulic circuit, front and rear. The pushrod closer to the pivot takes the larger share of the pedal force (Eq. 3).',
  },
  {
    id: 'pedal',
    name: 'Brake pedal',
    text: 'The driver’s foot is the only source of braking force. The pedal pushes straight on the balance bar: there is nothing electronic in this path.',
  },
];

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);
  return reduced;
}

const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);

export function BrakeBiasDemo() {
  const id = useId();
  const reduced = usePrefersReducedMotion();

  const [position, setPosition] = useState(0);
  const [offset, setOffset] = useState(0);
  const [motorAngle, setMotorAngle] = useState(0);
  const [pedal, setPedal] = useState(0);
  const [braking, setBraking] = useState(false);
  const [phase, setPhase] = useState<MechanismPhase>('idle');
  const [pressed, setPressed] = useState<'front' | 'rear' | null>(null);
  const [labels, setLabels] = useState(true);
  const [selected, setSelected] = useState<MechanismPart | null>(null);
  const [status, setStatus] = useState('Ready. Press a bias button or the brake pedal.');

  const timers = useRef<number[]>([]);
  const frames = useRef<number[]>([]);
  const busy = phase !== 'idle';

  const clearAll = useCallback(() => {
    timers.current.forEach((t) => window.clearTimeout(t));
    frames.current.forEach((f) => window.cancelAnimationFrame(f));
    timers.current = [];
    frames.current = [];
  }, []);

  useEffect(() => clearAll, [clearAll]);

  const later = (ms: number, fn: () => void) => {
    timers.current.push(window.setTimeout(fn, ms));
  };

  const tween = (from: number, to: number, ms: number, set: (v: number) => void) => {
    if (reduced || ms <= 0) {
      set(to);
      return;
    }
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / ms);
      set(from + (to - from) * ease(t));
      if (t < 1) frames.current.push(window.requestAnimationFrame(tick));
    };
    frames.current.push(window.requestAnimationFrame(tick));
  };

  const adjust = (dir: 1 | -1) => {
    if (busy || braking) return;
    const next = position + dir;
    if (Math.abs(next) > STEPS) return;
    const which = dir > 0 ? 'front' : 'rear';
    const targetOffset = next * OFFSET_PER_STEP;
    const targetAngle = motorAngle + dir * 360 * MOTOR_TURNS_PER_STEP;
    setPressed(which);
    setPosition(next);

    if (reduced) {
      setOffset(targetOffset);
      setMotorAngle(targetAngle);
      setStatus(`Bias moved one step ${dir > 0 ? 'forward' : 'rearward'}: button → controller → driver → motor → cable → balance bar.`);
      return;
    }

    setPhase('press');
    setStatus(`${which === 'front' ? 'F' : 'R'} button pressed: the request goes to the controller.`);
    later(300, () => {
      setPhase('mcu');
      setStatus('Controller checks the request and sends STEP and DIR to the driver.');
    });
    later(850, () => {
      setPhase('driver');
      setStatus('Driver energises the motor windings.');
    });
    later(1300, () => {
      setPhase('turn');
      setStatus('Motor turns the cable’s inner core; the threaded rod slides the balance bar.');
      tween(motorAngle, targetAngle, 1100, setMotorAngle);
      later(250, () => tween(offset, targetOffset, 850, setOffset));
    });
    later(2500, () => {
      setPhase('idle');
      setPressed(null);
      setStatus(`Bias moved one step ${dir > 0 ? 'forward' : 'rearward'}. Press the brake pedal to see the new force split.`);
    });
  };

  const togglePedal = () => {
    if (busy) return;
    const apply = !braking;
    setBraking(apply);
    tween(pedal, apply ? 1 : 0, 450, setPedal);
    setStatus(
      apply
        ? 'Pedal applied: the force goes through the balance bar to both pushrods, split by the lever arms. Bias adjustment is blocked while braking (a planned firmware rule).'
        : 'Pedal released.',
    );
  };

  const reset = () => {
    clearAll();
    setPhase('idle');
    setPressed(null);
    setBraking(false);
    setPosition(0);
    tween(offset, 0, 500, setOffset);
    tween(pedal, 0, 400, setPedal);
    setStatus('Reset to the centre position.');
  };

  const share = frontShare(offset);
  const shownShare = frontShare(position * OFFSET_PER_STEP);
  const dFront = ARM - position * OFFSET_PER_STEP;
  const dRear = ARM + position * OFFSET_PER_STEP;
  const frontPct = Math.round(shownShare * 100);
  const info = PARTS.find((p) => p.id === selected);

  return (
    <section className="demo bbd" aria-labelledby={`${id}-title`}>
      <header className="demo__header">
        <p className="mono accent demo__kicker">Conceptual engineering demonstration</p>
        <h3 id={`${id}-title`} className="demo__title">
          From a button on the wheel to the balance bar
        </h3>
        <p className="demo__note">
          <Info size={14} aria-hidden="true" />
          A simplified drawing of the proposed design, not a CAD model. The force split is the idealized balance-bar
          moment balance (Eq. 3, under System Architecture) on illustrative geometry. It isn’t measured brake bias or
          hydraulic pressure.
        </p>
      </header>

      <div className="bbd__layout">
        <div className="bbd__controls" role="group" aria-label="Demonstration controls">
          <button type="button" className="btn btn--secondary bbd__btn" onClick={() => adjust(1)} aria-disabled={busy || braking || position >= STEPS}>
            Increase front bias
          </button>
          <button type="button" className="btn btn--secondary bbd__btn" onClick={() => adjust(-1)} aria-disabled={busy || braking || position <= -STEPS}>
            Increase rear bias
          </button>
          <button type="button" className={`btn bbd__btn ${braking ? 'btn--primary' : 'btn--secondary'}`} onClick={togglePedal} aria-disabled={busy} aria-pressed={braking}>
            {braking ? 'Release brake pedal' : 'Apply brake pedal'}
          </button>
          <button type="button" className="btn btn--ghost bbd__btn" onClick={reset}>
            Reset
          </button>
          <button type="button" className="chip bbd__labels" onClick={() => setLabels((l) => !l)} aria-pressed={labels}>
            Engineering labels
          </button>
        </div>

        <div className="bbd__stage">
          <div className="bbd__canvas">
            <BrakeBiasMechanism
              offset={offset}
              motorAngle={motorAngle}
              pedal={pedal}
              phase={phase}
              pressed={pressed}
              turnDirection={pressed === 'rear' ? -1 : 1}
              labels={labels}
              selected={selected}
              onSelect={(p) => setSelected((cur) => (cur === p ? null : p))}
              className="bbd__svg"
            />
          </div>
          <ul className="bbd__legend" aria-label="Legend">
            <li><span className="bbd__key bbd__key--elec" aria-hidden="true" />Electrical signal</li>
            <li><span className="bbd__key bbd__key--rot" aria-hidden="true" />Rotation</li>
            <li><span className="bbd__key bbd__key--force" aria-hidden="true" />Mechanical force</li>
          </ul>
        </div>

        <div className="bbd__panel">
          <div className="bbd__main">
          <p className="bbd__status" role="status" aria-live="polite">
            {status}
          </p>

          <dl className="demo__readout bbd__readout">
            <div>
              <dt>Adjuster position</dt>
              <dd className="mono">
                {position === 0 ? 'centre' : `${Math.abs(position)} step${Math.abs(position) > 1 ? 's' : ''} ${position > 0 ? 'forward' : 'rearward'}`}
                {Math.abs(position) === STEPS ? ' (end of illustrated range)' : ''}
              </dd>
            </div>
            <div>
              <dt>
                Lever arms d<sub>front</sub> : d<sub>rear</sub>
              </dt>
              <dd className="mono">
                {dFront.toFixed(1)} : {dRear.toFixed(1)}
              </dd>
            </div>
          </dl>

          <div className="bbd__split" aria-label={`Idealized pushrod force split: front ${frontPct}%, rear ${100 - frontPct}%`} role="img">
            <div className="bbd__split-head">
              <span>Idealized pushrod force split (Eq. 3)</span>
            </div>
            <div className="bbd__split-bar" aria-hidden="true">
              <span className="bbd__split-front" style={{ width: `${share * 100}%` }}>
                Front {frontPct}%
              </span>
              <span className="bbd__split-rear">Rear {100 - frontPct}%</span>
            </div>
          </div>

          </div>

          <div className="bbd__parts">
            <p className="bbd__parts-title">Tap a part to see what it does</p>
            <div className="bbd__chips" role="group" aria-label="System components">
              {PARTS.map((p) => (
                <button key={p.id} type="button" className="chip" aria-pressed={selected === p.id} onClick={() => setSelected((cur) => (cur === p.id ? null : p.id))}>
                  {p.name}
                </button>
              ))}
            </div>
            <div className="bbd__info" aria-live="polite">
              {info ? (
                <>
                  <p className="bbd__info-name">{info.name}</p>
                  <p>{info.text}</p>
                </>
              ) : (
                <p className="muted">Select a part in the drawing or from the list.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
