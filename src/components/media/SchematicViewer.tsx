import { useCallback, useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, Minimize2, MessageSquare, RotateCcw, X, ZoomIn, ZoomOut } from 'lucide-react';
import type { SchematicItem } from '../../data/types';
import { asset, isSet } from '../../lib/asset';

/**
 * Schematic gallery with a full-screen viewer (zoom, pan, numbered notes, previous/next).
 *
 * Only shows items whose `media.src` is set, and renders nothing at all until at least
 * one exists, so there are never empty placeholders on the public site.
 * Add images in src/data/projects.ts (see the `schematics` list there).
 */

const MIN_ZOOM = 1;
const MAX_ZOOM = 6;

export function SchematicViewer({ items }: { items: SchematicItem[] }) {
  const available = items.filter((i) => isSet(i.media.src));
  const categories = Array.from(new Set(available.map((i) => i.category)));
  const [category, setCategory] = useState<string | null>(null);
  const shown = category ? available.filter((i) => i.category === category) : available;

  const dialogRef = useRef<HTMLDialogElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [notes, setNotes] = useState(true);
  const [fullscreen, setFullscreen] = useState(false);
  const drag = useRef<{ x: number; y: number; px: number; py: number } | null>(null);

  const resetView = useCallback(() => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  }, []);

  const open = (i: number) => {
    setIndex(i);
    resetView();
    dialogRef.current?.showModal();
  };

  const close = () => {
    if (document.fullscreenElement) void document.exitFullscreen();
    dialogRef.current?.close();
  };

  const step = (d: number) => {
    setIndex((i) => (i + d + shown.length) % shown.length);
    resetView();
  };

  const zoomBy = (factor: number) => {
    setZoom((z) => {
      const next = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, z * factor));
      if (next === 1) setPan({ x: 0, y: 0 });
      return next;
    });
  };

  const toggleFullscreen = async () => {
    const el = dialogRef.current;
    if (!el) return;
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await el.requestFullscreen();
    } catch {
      /* fullscreen not available; the dialog is already full-size */
    }
  };

  useEffect(() => {
    const onChange = () => setFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onChange);
    return () => document.removeEventListener('fullscreenchange', onChange);
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    return () => dialog?.close();
  }, []);

  // Wheel zoom needs a non-passive listener so the page doesn't scroll.
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      zoomBy(e.deltaY < 0 ? 1.15 : 1 / 1.15);
    };
    stage.addEventListener('wheel', onWheel, { passive: false });
    return () => stage.removeEventListener('wheel', onWheel);
  });

  if (available.length === 0) return null;

  const active = shown[Math.min(index, shown.length - 1)];

  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (zoom === 1) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { x: e.clientX, y: e.clientY, px: pan.x, py: pan.y };
  };
  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!drag.current) return;
    setPan({ x: drag.current.px + (e.clientX - drag.current.x), y: drag.current.py + (e.clientY - drag.current.y) });
  };
  const onPointerUp = () => {
    drag.current = null;
  };

  return (
    <section className="schem" aria-label="Schematic gallery">
      <div className="schem__head">
        <h3 className="case-subheading">Schematics from Altium</h3>
        {categories.length > 1 && (
          <div className="bbd__chips" role="group" aria-label="Filter schematics">
            <button type="button" className="chip" aria-pressed={category === null} onClick={() => setCategory(null)}>
              All
            </button>
            {categories.map((c) => (
              <button key={c} type="button" className="chip" aria-pressed={category === c} onClick={() => setCategory(c)}>
                {c}
              </button>
            ))}
          </div>
        )}
      </div>

      <ul className="schem__grid">
        {shown.map((item, i) => (
          <li key={item.media.src}>
            <button type="button" className="schem__thumb" onClick={() => open(i)}>
              <img src={asset(item.media.src!)} alt={item.media.alt} loading="lazy" width={item.media.width} height={item.media.height} />
              <span className="schem__thumb-meta">{item.category}</span>
              <span className="schem__thumb-title">{item.title}</span>
              <span className="schem__thumb-what">{item.what}</span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        className={`schem-viewer${fullscreen ? ' is-fullscreen' : ''}`}
        aria-label="Schematic viewer"
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight' && shown.length > 1) step(1);
          else if (e.key === 'ArrowLeft' && shown.length > 1) step(-1);
          else if (e.key === '+' || e.key === '=') zoomBy(1.25);
          else if (e.key === '-') zoomBy(0.8);
          else if (e.key === '0') resetView();
        }}
      >
        {active && (
          <>
            <div className="schem-viewer__bar">
              <p className="schem-viewer__title">
                <span className="mono muted">
                  {Math.min(index, shown.length - 1) + 1} / {shown.length} · {active.category}
                </span>
                <span>{active.title}</span>
              </p>
              <div className="schem-viewer__tools">
                {active.annotations && active.annotations.length > 0 && (
                  <button type="button" className="icon-btn" onClick={() => setNotes((n) => !n)} aria-pressed={notes} aria-label="Show numbered notes">
                    <MessageSquare size={17} />
                  </button>
                )}
                <button type="button" className="icon-btn" onClick={() => zoomBy(0.8)} aria-label="Zoom out" disabled={zoom <= MIN_ZOOM}>
                  <ZoomOut size={17} />
                </button>
                <span className="schem-viewer__zoom mono" aria-live="polite">
                  {Math.round(zoom * 100)}%
                </span>
                <button type="button" className="icon-btn" onClick={() => zoomBy(1.25)} aria-label="Zoom in" disabled={zoom >= MAX_ZOOM}>
                  <ZoomIn size={17} />
                </button>
                <button type="button" className="icon-btn" onClick={resetView} aria-label="Reset zoom">
                  <RotateCcw size={16} />
                </button>
                <button type="button" className="icon-btn" onClick={toggleFullscreen} aria-label={fullscreen ? 'Exit full screen' : 'Full screen'}>
                  {fullscreen ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
                </button>
                <button type="button" className="icon-btn" onClick={close} aria-label="Close schematic viewer" autoFocus>
                  <X size={18} />
                </button>
              </div>
            </div>

            <div
              ref={stageRef}
              className={`schem-viewer__stage${zoom > 1 ? ' is-zoomed' : ''}`}
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={onPointerUp}
              onPointerCancel={onPointerUp}
              onDoubleClick={() => (zoom > 1 ? resetView() : zoomBy(2))}
            >
              <div className="schem-viewer__canvas" style={{ transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})` }}>
                <img src={asset(active.media.src!)} alt={active.media.alt} draggable={false} />
                {notes &&
                  active.annotations?.map((a, n) => (
                    <span key={n} className="schem-viewer__pin" style={{ left: `${a.x}%`, top: `${a.y}%` }} aria-hidden="true">
                      {n + 1}
                    </span>
                  ))}
              </div>
              {shown.length > 1 && (
                <>
                  <button type="button" className="icon-btn schem-viewer__nav schem-viewer__nav--prev" onClick={() => step(-1)} aria-label="Previous schematic">
                    <ChevronLeft size={20} />
                  </button>
                  <button type="button" className="icon-btn schem-viewer__nav schem-viewer__nav--next" onClick={() => step(1)} aria-label="Next schematic">
                    <ChevronRight size={20} />
                  </button>
                </>
              )}
            </div>

            <div className="schem-viewer__caption">
              <dl>
                <div>
                  <dt>What it does</dt>
                  <dd>{active.what}</dd>
                </div>
                <div>
                  <dt>Why it’s needed</dt>
                  <dd>{active.why}</dd>
                </div>
                <div>
                  <dt>Problem it solves</dt>
                  <dd>{active.problem}</dd>
                </div>
              </dl>
              {notes && active.annotations && active.annotations.length > 0 && (
                <ol className="schem-viewer__notes">
                  {active.annotations.map((a, n) => (
                    <li key={n}>{a.text}</li>
                  ))}
                </ol>
              )}
              <p className="schem-viewer__hint muted">Scroll or use + and − to zoom, drag to pan, double-click to zoom in or reset.</p>
            </div>
          </>
        )}
      </dialog>
    </section>
  );
}
