"use client";

import { useCallback, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  PIVOT,
  POINTER_LENGTH,
  VIEWBOX,
  beamEndPoints,
  clampReading,
  pointerTip,
  readingToX,
  svgPointToBeamLocalX,
  xToReading,
} from "@/lib/geometry";
import { COMPONENT_MAP } from "@/data/components";
import { formatMg, trimNumber } from "@/lib/units";
import type { ComponentId, Lang, PlacedWeight } from "@/types";

/* -------------------------------------------------------------------------- */
/* Geometry constants used by the drawing                                     */
/* -------------------------------------------------------------------------- */

const SCALE_DIVISIONS = 100;
const BEAM_TOP = 125;
const BEAM_BOTTOM = 139;
const BEAM_LEFT = 150;
const BEAM_RIGHT = 850;
const PAN_HANG = 340;
const PAN_SUPPORT_DROP = 36;
const PAN_REST_Y = PIVOT.y + PAN_HANG; // 472
const PAN_SUPPORT_Y = PAN_REST_Y + PAN_SUPPORT_DROP; // 508
const PAN_RADIUS = 64;
const TILT_PIVOT = { x: 500, y: 700 };

const TICK_LABELS = [0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100];

interface Highlight {
  x: number;
  y: number;
  w: number;
  h: number;
}

/** Bounding boxes used for the hover and selection outlines. */
const WORLD_HIGHLIGHTS: Partial<Record<ComponentId, Highlight>> = {
  base: { x: 236, y: 628, w: 528, h: 58 },
  levellingScrews: { x: 252, y: 668, w: 496, h: 36 },
  spiritLevel: { x: 438, y: 644, w: 124, h: 28 },
  pillar: { x: 462, y: 156, w: 76, h: 486 },
  agatePlate: { x: 458, y: 138, w: 84, h: 22 },
  pointerScale: { x: 432, y: 508, w: 136, h: 52 },
  glassCase: { x: 112, y: 68, w: 776, h: 16 },
  arrestHandle: { x: 676, y: 636, w: 104, h: 62 },
  panLeft: { x: 82, y: 448, w: 136, h: 62 },
  panRight: { x: 782, y: 448, w: 136, h: 62 },
  hangers: { x: 128, y: 150, w: 44, h: 316 },
  sample: { x: 124, y: 414, w: 52, h: 52 },
  weights: { x: 796, y: 330, w: 108, h: 132 },
};

const BEAM_HIGHLIGHTS: Partial<Record<ComponentId, Highlight>> = {
  knifeEdge: { x: 478, y: 120, w: 44, h: 26 },
  beam: { x: 140, y: 118, w: 720, h: 26 },
  graduatedScale: { x: 158, y: 92, w: 684, h: 36 },
  pointer: { x: 486, y: 140, w: 28, h: 398 },
};

/* -------------------------------------------------------------------------- */
/* Small drawing helpers                                                      */
/* -------------------------------------------------------------------------- */

function pointerScalePath(radius: number, fromDeg: number, toDeg: number, step = 1): string {
  const points: string[] = [];
  for (let angle = fromDeg; angle <= toDeg + 1e-9; angle += step) {
    const rad = (angle * Math.PI) / 180;
    const x = PIVOT.x - radius * Math.sin(rad);
    const y = PIVOT.y + radius * Math.cos(rad);
    points.push(`${trimNumber(x, 2)},${trimNumber(y, 2)}`);
  }
  return `M ${points.join(" L ")}`;
}

function pointerScaleTick(angleDeg: number, inner: number, outer: number): { x1: number; y1: number; x2: number; y2: number } {
  const rad = (angleDeg * Math.PI) / 180;
  return {
    x1: PIVOT.x - inner * Math.sin(rad),
    y1: PIVOT.y + inner * Math.cos(rad),
    x2: PIVOT.x - outer * Math.sin(rad),
    y2: PIVOT.y + outer * Math.cos(rad),
  };
}

/* -------------------------------------------------------------------------- */
/* Component                                                                  */
/* -------------------------------------------------------------------------- */

export interface BalanceSVGProps {
  reading: number;
  placedWeights: PlacedWeight[];
  sampleMassMg: number | null;
  /** Rotation of the beam in SVG degrees (clockwise positive). */
  beamAngleDeg: number;
  arrested: boolean;
  glassOpen: boolean;
  levelOffset: number;
  selected: ComponentId | null;
  onSelect: (id: ComponentId | null) => void;
  onReadingChange: (reading: number) => void;
  lang: Lang;
  /** When false the rider is shown but cannot be dragged (e.g. during review). */
  interactive?: boolean;
}

export function BalanceSVG({
  reading,
  placedWeights,
  sampleMassMg,
  beamAngleDeg,
  arrested,
  glassOpen,
  levelOffset,
  selected,
  onSelect,
  onReadingChange,
  lang,
  interactive = true,
}: BalanceSVGProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const [hovered, setHovered] = useState<ComponentId | null>(null);
  const [dragging, setDragging] = useState(false);
  const dragRef = useRef<{ startX: number; startY: number; moved: boolean } | null>(null);

  const name = useCallback((id: ComponentId) => COMPONENT_MAP[id].name[lang], [lang]);

  const select = useCallback(
    (id: ComponentId) => {
      onSelect(selected === id ? null : id);
    },
    [onSelect, selected],
  );

  const clientToSvg = useCallback((clientX: number, clientY: number) => {
    const svg = svgRef.current;
    if (!svg) return null;
    const ctm = svg.getScreenCTM();
    if (!ctm) return null;
    const point = new DOMPoint(clientX, clientY).matrixTransform(ctm.inverse());
    return { x: point.x, y: point.y };
  }, []);

  /* ------------------------------ rider drag ----------------------------- */

  const onRiderPointerDown = (event: React.PointerEvent<SVGGElement>) => {
    if (!interactive) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    dragRef.current = { startX: event.clientX, startY: event.clientY, moved: false };
    setDragging(true);
  };

  const onRiderPointerMove = (event: React.PointerEvent<SVGGElement>) => {
    const drag = dragRef.current;
    if (!drag) return;
    if (!drag.moved && Math.hypot(event.clientX - drag.startX, event.clientY - drag.startY) > 4) {
      drag.moved = true;
    }
    if (!drag.moved) return;
    const point = clientToSvg(event.clientX, event.clientY);
    if (!point) return;
    const localX = svgPointToBeamLocalX(point.x, point.y, beamAngleDeg);
    onReadingChange(clampReading(xToReading(localX)));
  };

  const endDrag = (event: React.PointerEvent<SVGGElement>) => {
    const drag = dragRef.current;
    dragRef.current = null;
    setDragging(false);
    try {
      event.currentTarget.releasePointerCapture(event.pointerId);
    } catch {
      /* pointer capture may already be released */
    }
    // A press that did not move the rider is a click on the part.
    if (drag && !drag.moved) onSelect(selected === "rider" ? null : "rider");
  };

  const onRiderKeyDown = (event: React.KeyboardEvent<SVGGElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      select("rider");
      return;
    }
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      const step = event.shiftKey ? 10 : 1;
      onReadingChange(clampReading(reading + (event.key === "ArrowRight" ? step : -step)));
    }
  };

  /* ------------------------------ derived bits --------------------------- */

  const ends = useMemo(() => beamEndPoints(beamAngleDeg), [beamAngleDeg]);
  const leftPanY = arrested ? PAN_SUPPORT_Y : Math.min(PAN_REST_Y + (ends.left.y - PIVOT.y), PAN_SUPPORT_Y);
  const rightPanY = arrested ? PAN_SUPPORT_Y : Math.min(PAN_REST_Y + (ends.right.y - PIVOT.y), PAN_SUPPORT_Y);

  const riderX = readingToX(reading, SCALE_DIVISIONS);

  const stackedWeights = useMemo(() => {
    const sorted = [...placedWeights].sort((a, b) => b.valueMg - a.valueMg);
    const shown = sorted.slice(0, 9);
    return { shown, hidden: sorted.length - shown.length };
  }, [placedWeights]);

  const panTranslate = (angle: number, side: "left" | "right") => {
    const end = side === "left" ? ends.left : ends.right;
    const rest = side === "left" ? BEAM_LEFT : BEAM_RIGHT;
    const dx = end.x - rest;
    const panY = side === "left" ? leftPanY : rightPanY;
    return { dx, dy: panY - PAN_REST_Y };
  };

  const transition = dragging ? "none" : "transform 700ms cubic-bezier(0.22, 1, 0.36, 1)";
  const levelTilt = levelOffset * 1.2;
  const bubbleX = 500 + levelOffset * 22;

  const renderPart = (
    id: ComponentId,
    highlight: Highlight | undefined,
    children: React.ReactNode,
    options: {
      label?: string;
      disableClick?: boolean;
      onKeyDownOverride?: (event: React.KeyboardEvent<SVGGElement>) => void;
    } = {},
  ) => {
    const isSelected = selected === id;
    const isHovered = hovered === id;
    const box = highlight ?? { x: 0, y: 0, w: 0, h: 0 };
    return (
      <g
        role="button"
        tabIndex={interactive ? 0 : -1}
        aria-label={options.label ?? name(id)}
        aria-pressed={isSelected}
        onClick={
          options.disableClick
            ? undefined
            : () => {
                onSelect(isSelected ? null : id);
              }
        }
        onKeyDown={
          options.onKeyDownOverride ??
          ((event) => {
            if (event.key === "Enter" || event.key === " ") {
              event.preventDefault();
              onSelect(isSelected ? null : id);
            }
          })
        }
        onMouseEnter={() => setHovered(id)}
        onMouseLeave={() => setHovered((current) => (current === id ? null : current))}
        onFocus={() => setHovered(id)}
        onBlur={() => setHovered((current) => (current === id ? null : current))}
        style={{ outline: "none" }}
      >
        {children}
        {(isSelected || isHovered) && highlight ? (
          <motion.rect
            x={box.x}
            y={box.y}
            width={box.w}
            height={box.h}
            rx={10}
            fill={isSelected ? "var(--accent-soft)" : "transparent"}
            fillOpacity={isSelected ? 0.35 : 0}
            stroke={isSelected ? "var(--accent)" : "var(--line-strong)"}
            strokeWidth={isSelected ? 2.5 : 1.5}
            strokeDasharray={isSelected ? "8 6" : undefined}
            pointerEvents="none"
            initial={false}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.18 }}
          />
        ) : null}
      </g>
    );
  };

  /* ------------------------------ the drawing ---------------------------- */

  return (
    <svg
      ref={svgRef}
      viewBox={`0 0 ${VIEWBOX.width} ${VIEWBOX.height}`}
      className="balance-svg"
      style={{ width: "100%", height: "auto" }}
      aria-label="Interactive drawing of a Paul-Bunge balance"
      role="img"
    >
      <defs>
        <linearGradient id="pb-metal" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--metal)" />
          <stop offset="55%" stopColor="var(--metal-2)" />
          <stop offset="100%" stopColor="var(--metal-edge)" />
        </linearGradient>
        <linearGradient id="pb-beam" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e8eef4" />
          <stop offset="45%" stopColor="var(--metal)" />
          <stop offset="100%" stopColor="var(--metal-edge)" />
        </linearGradient>
        <linearGradient id="pb-brass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--brass)" />
          <stop offset="100%" stopColor="var(--brass-2)" />
        </linearGradient>
        <linearGradient id="pb-wood" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--wood)" />
          <stop offset="100%" stopColor="var(--wood-2)" />
        </linearGradient>
        <linearGradient id="pb-pan" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f2f5f8" />
          <stop offset="60%" stopColor="var(--pan)" />
          <stop offset="100%" stopColor="var(--metal-edge)" />
        </linearGradient>
        <linearGradient id="pb-glass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--glass)" stopOpacity="0.34" />
          <stop offset="55%" stopColor="var(--glass)" stopOpacity="0.12" />
          <stop offset="100%" stopColor="var(--glass)" stopOpacity="0.3" />
        </linearGradient>
        <radialGradient id="pb-agate" cx="50%" cy="40%" r="70%">
          <stop offset="0%" stopColor="#f6f1e6" />
          <stop offset="100%" stopColor="#cbbfa4" />
        </radialGradient>
      </defs>

      {/* Whole instrument tilts slightly when the base is not level */}
      <g
        style={{
          transform: `rotate(${levelTilt}deg)`,
          transformOrigin: `${TILT_PIVOT.x}px ${TILT_PIVOT.y}px`,
          transformBox: "view-box",
          transition: "transform 500ms ease",
        }}
      >
        {/* ---------------------------- glass case --------------------------- */}
        {renderPart(
          "glassCase",
          WORLD_HIGHLIGHTS.glassCase,
          <g>
            <rect x={118} y={74} width={764} height={560} rx={26} fill="url(#pb-glass)" stroke="var(--line-strong)" strokeWidth={2} />
            <rect x={130} y={86} width={740} height={536} rx={18} fill="none" stroke="var(--line-strong)" strokeWidth={1} strokeOpacity={0.5} />
            <AnimatePresence>
              {glassOpen ? (
                <motion.g
                  key="door-open"
                  initial={{ opacity: 0.35, y: 0 }}
                  animate={{ opacity: 0.3, y: -150 }}
                  exit={{ opacity: 0.3, y: 0 }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                >
                  <rect x={130} y={86} width={740} height={536} rx={18} fill="var(--surface)" fillOpacity={0.35} stroke="var(--line-strong)" strokeWidth={1.5} strokeDasharray="10 8" />
                  <rect x={470} y={600} width={60} height={12} rx={6} fill="var(--metal-edge)" />
                </motion.g>
              ) : (
                <motion.rect
                  key="door-closed"
                  x={130}
                  y={86}
                  width={740}
                  height={536}
                  rx={18}
                  fill="var(--surface)"
                  fillOpacity={0.16}
                  stroke="var(--line-strong)"
                  strokeWidth={1.5}
                  initial={false}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -150, opacity: 0.3 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                />
              )}
            </AnimatePresence>
            {!glassOpen ? <rect x={470} y={600} width={60} height={12} rx={6} fill="var(--metal-edge)" /> : null}
          </g>,
        )}

        {/* ------------------------------ base ------------------------------- */}
        {renderPart(
          "base",
          WORLD_HIGHLIGHTS.base,
          <g>
            <path d="M 258 634 L 742 634 L 772 682 L 228 682 Z" fill="url(#pb-wood)" stroke="var(--wood-2)" strokeWidth={2} strokeLinejoin="round" />
            <path d="M 258 634 L 742 634 L 746 646 L 254 646 Z" fill="var(--wood)" opacity={0.55} />
            <rect x={228} y={678} width={544} height={8} rx={4} fill="var(--wood-2)" opacity={0.75} />
          </g>,
        )}

        {/* --------------------------- levelling screws ---------------------- */}
        {renderPart(
          "levellingScrews",
          WORLD_HIGHLIGHTS.levellingScrews,
          <g>
            {[292, 500, 708].map((x) => (
              <g key={x}>
                <rect x={x - 9} y={682} width={18} height={14} rx={3} fill="url(#pb-metal)" stroke="var(--metal-edge)" strokeWidth={1} />
                <circle cx={x} cy={699} r={11} fill="url(#pb-brass)" stroke="var(--brass-2)" strokeWidth={1.2} />
                <line x1={x - 5} y1={699} x2={x + 5} y2={699} stroke="var(--brass-2)" strokeWidth={1.5} />
              </g>
            ))}
          </g>,
        )}

        {/* ---------------------------- spirit level ------------------------- */}
        {renderPart(
          "spiritLevel",
          WORLD_HIGHLIGHTS.spiritLevel,
          <g>
            <rect x={440} y={648} width={120} height={20} rx={10} fill="var(--surface-2)" stroke="var(--metal-edge)" strokeWidth={1.4} />
            <rect x={446} y={652} width={108} height={12} rx={6} fill="var(--ok-soft)" />
            <line x1={482} y1={648} x2={482} y2={668} stroke="var(--muted)" strokeWidth={1.2} />
            <line x1={518} y1={648} x2={518} y2={668} stroke="var(--muted)" strokeWidth={1.2} />
            <circle cx={bubbleX} cy={658} r={5.5} fill="var(--accent)" stroke="var(--accent-ink)" strokeWidth={0.8} style={{ transition: "cx 400ms ease" }} />
          </g>,
        )}

        {/* ------------------------------ pillar ----------------------------- */}
        {renderPart(
          "pillar",
          WORLD_HIGHLIGHTS.pillar,
          <g>
            <path d="M 472 634 L 528 634 L 520 168 L 480 168 Z" fill="url(#pb-metal)" stroke="var(--metal-edge)" strokeWidth={1.6} />
            <rect x={474} y={592} width={52} height={38} rx={6} fill="var(--metal-2)" opacity={0.6} />
            <path d="M 482 168 L 518 168 L 512 148 L 488 148 Z" fill="url(#pb-metal)" stroke="var(--metal-edge)" strokeWidth={1.4} />
          </g>,
        )}

        {/* ----------------------------- agate plate ------------------------- */}
        {renderPart(
          "agatePlate",
          WORLD_HIGHLIGHTS.agatePlate,
          <g>
            <rect x={462} y={140} width={76} height={14} rx={5} fill="url(#pb-agate)" stroke="#a4977b" strokeWidth={1.4} />
            <line x1={470} y1={147} x2={530} y2={147} stroke="#b7ab90" strokeWidth={1} />
          </g>,
        )}

        {/* ------------------------------ pointer scale ---------------------- */}
        {renderPart(
          "pointerScale",
          WORLD_HIGHLIGHTS.pointerScale,
          <g>
            <path d={pointerScalePath(414, -8, 8)} fill="none" stroke="var(--metal-edge)" strokeWidth={1.5} />
            <path d={pointerScalePath(386, -8, 8)} fill="none" stroke="var(--metal-edge)" strokeWidth={1.5} />
            {[-6, -5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6].map((step) => {
              const angle = step * 1.2;
              const tick = pointerScaleTick(angle, 386, step % 2 === 0 ? 416 : 406);
              return (
                <line
                  key={step}
                  x1={tick.x1}
                  y1={tick.y1}
                  x2={tick.x2}
                  y2={tick.y2}
                  stroke={step === 0 ? "var(--accent)" : "var(--metal-edge)"}
                  strokeWidth={step === 0 ? 2.4 : 1.3}
                />
              );
            })}
            <text x={PIVOT.x} y={PIVOT.y + POINTER_LENGTH + 30} textAnchor="middle" fontSize={17} fill="var(--accent)" fontWeight={600}>
              0
            </text>
          </g>,
        )}

        {/* ------------------------- beam (rotating group) ------------------- */}
        <g
          style={{
            transform: `rotate(${beamAngleDeg}deg)`,
            transformOrigin: `${PIVOT.x}px ${PIVOT.y}px`,
            transformBox: "view-box",
            transition,
          }}
        >
          {/* beam body */}
          {renderPart(
            "beam",
            BEAM_HIGHLIGHTS.beam,
            <g>
              <rect x={BEAM_LEFT} y={BEAM_TOP} width={BEAM_RIGHT - BEAM_LEFT} height={BEAM_BOTTOM - BEAM_TOP} rx={4} fill="url(#pb-beam)" stroke="var(--metal-edge)" strokeWidth={1.6} />
              <line x1={BEAM_LEFT + 6} y1={BEAM_TOP + 4} x2={BEAM_RIGHT - 6} y2={BEAM_TOP + 4} stroke="#ffffff" strokeOpacity={0.45} strokeWidth={1.4} />
              <circle cx={BEAM_LEFT} cy={132} r={7} fill="url(#pb-metal)" stroke="var(--metal-edge)" strokeWidth={1.2} />
              <circle cx={BEAM_RIGHT} cy={132} r={7} fill="url(#pb-metal)" stroke="var(--metal-edge)" strokeWidth={1.2} />
            </g>,
          )}

          {/* graduated scale 0..100 */}
          {renderPart(
            "graduatedScale",
            BEAM_HIGHLIGHTS.graduatedScale,
            <g>
              {Array.from({ length: SCALE_DIVISIONS + 1 }, (_, index) => {
                const x = readingToX(index, SCALE_DIVISIONS);
                const isMajor = index % 10 === 0;
                const isHalf = index % 5 === 0;
                const y1 = isMajor ? 104 : isHalf ? 112 : 117;
                return (
                  <line
                    key={index}
                    x1={x}
                    y1={y1}
                    x2={x}
                    y2={BEAM_TOP}
                    stroke={isMajor ? "var(--ink-soft)" : "var(--metal-edge)"}
                    strokeWidth={isMajor ? 1.7 : 1}
                    opacity={isMajor ? 0.9 : 0.7}
                  />
                );
              })}
              {TICK_LABELS.map((value) => (
                <text
                  key={value}
                  x={readingToX(value, SCALE_DIVISIONS)}
                  y={96}
                  textAnchor="middle"
                  fontSize={17}
                  fontWeight={600}
                  fill="var(--ink-soft)"
                >
                  {value}
                </text>
              ))}
            </g>,
          )}

          {/* central knife edge */}
          {renderPart(
            "knifeEdge",
            BEAM_HIGHLIGHTS.knifeEdge,
            <g>
              <path d="M 484 132 L 516 132 L 500 150 Z" fill="var(--metal-edge)" />
              <line x1={500} y1={150} x2={500} y2={154} stroke="var(--accent)" strokeWidth={2} />
            </g>,
          )}

          {/* pointer */}
          {renderPart(
            "pointer",
            BEAM_HIGHLIGHTS.pointer,
            <g>
              <path d="M 496 140 L 504 140 L 500.6 532 L 499.4 532 Z" fill="var(--metal-edge)" />
              <path d="M 497.5 140 L 500 140 L 499.6 528 L 499.2 528 Z" fill="var(--accent)" opacity={0.65} />
            </g>,
          )}

          {/* rider */}
          {renderPart(
            "rider",
            { x: riderX - 20, y: 92, w: 40, h: 46 },
            <g
              onPointerDown={onRiderPointerDown}
              onPointerMove={onRiderPointerMove}
              onPointerUp={(event) => endDrag(event)}
              onPointerCancel={() => {
                dragRef.current = null;
                setDragging(false);
              }}
              style={{ cursor: interactive ? (dragging ? "grabbing" : "grab") : "pointer" }}
            >
              <motion.g animate={{ x: riderX }} transition={dragging ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 32 }}>
                <circle cx={0} cy={98} r={7} fill="url(#pb-brass)" stroke="var(--brass-2)" strokeWidth={1.4} />
                <path d="M -9 100 L -9 124 Q -9 134 0 134 Q 9 134 9 124 L 9 100" fill="none" stroke="url(#pb-brass)" strokeWidth={4.5} strokeLinecap="round" />
                <line x1={-9} y1={118} x2={9} y2={118} stroke="var(--brass-2)" strokeWidth={2} opacity={0.8} />
                <rect x={-16} y={88} width={32} height={52} fill="transparent" />
              </motion.g>
            </g>,
            {
              disableClick: true,
              onKeyDownOverride: onRiderKeyDown,
            },
          )}
        </g>

        {/* ------------------------- left pan assembly ----------------------- */}
        <g
          style={{
            transform: `translate(${panTranslate(beamAngleDeg, "left").dx}px, ${panTranslate(beamAngleDeg, "left").dy}px)`,
            transition,
          }}
        >
          {renderPart(
            "hangers",
            { ...WORLD_HIGHLIGHTS.hangers!, x: 128, y: 150, w: 44, h: 316 },
            <g>
              {[-48, 0, 48].map((offset) => (
                <line key={offset} x1={BEAM_LEFT} y1={138} x2={BEAM_LEFT + offset} y2={PAN_REST_Y - 8} stroke="var(--metal-edge)" strokeWidth={1.5} opacity={0.85} />
              ))}
              <circle cx={BEAM_LEFT} cy={138} r={5} fill="url(#pb-metal)" stroke="var(--metal-edge)" strokeWidth={1.2} />
            </g>,
          )}
          {renderPart(
            "panLeft",
            WORLD_HIGHLIGHTS.panLeft,
            <g>
              <path d={`M ${BEAM_LEFT - PAN_RADIUS} ${PAN_REST_Y} Q ${BEAM_LEFT} ${PAN_REST_Y + 36} ${BEAM_LEFT + PAN_RADIUS} ${PAN_REST_Y} Z`} fill="url(#pb-pan)" stroke="var(--metal-edge)" strokeWidth={1.6} />
              <ellipse cx={BEAM_LEFT} cy={PAN_REST_Y} rx={PAN_RADIUS} ry={13} fill="url(#pb-pan)" stroke="var(--metal-edge)" strokeWidth={1.6} />
              <ellipse cx={BEAM_LEFT} cy={PAN_REST_Y} rx={PAN_RADIUS - 8} ry={9} fill="none" stroke="#ffffff" strokeOpacity={0.35} strokeWidth={1.2} />
            </g>,
          )}
          {renderPart(
            "sample",
            WORLD_HIGHLIGHTS.sample,
            sampleMassMg === null ? (
              <g opacity={0.35}>
                <rect x={BEAM_LEFT - 22} y={PAN_REST_Y - 44} width={44} height={40} rx={7} fill="none" stroke="var(--muted)" strokeWidth={1.5} strokeDasharray="5 5" />
                <text x={BEAM_LEFT} y={PAN_REST_Y - 20} textAnchor="middle" fontSize={15} fill="var(--muted)">
                  {lang === "bn" ? "নমুনা" : "sample"}
                </text>
              </g>
            ) : (
              <motion.g initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
                <rect x={BEAM_LEFT - 24} y={PAN_REST_Y - 44} width={48} height={42} rx={8} fill="var(--surface)" stroke="var(--metal-edge)" strokeWidth={1.6} />
                <rect x={BEAM_LEFT - 20} y={PAN_REST_Y - 54} width={40} height={12} rx={5} fill="url(#pb-brass)" stroke="var(--brass-2)" strokeWidth={1.2} />
                <path d={`M ${BEAM_LEFT - 16} ${PAN_REST_Y - 8} Q ${BEAM_LEFT} ${PAN_REST_Y - 26} ${BEAM_LEFT + 16} ${PAN_REST_Y - 8} Z`} fill="var(--accent)" opacity={0.5} />
                <text x={BEAM_LEFT} y={PAN_REST_Y - 34} textAnchor="middle" fontSize={14} fill="var(--ink-soft)" fontWeight={600}>
                  {formatMg(sampleMassMg, 3)}
                </text>
              </motion.g>
            ),
          )}
        </g>

        {/* ------------------------- right pan assembly ---------------------- */}
        <g
          style={{
            transform: `translate(${panTranslate(beamAngleDeg, "right").dx}px, ${panTranslate(beamAngleDeg, "right").dy}px)`,
            transition,
          }}
        >
          {renderPart(
            "hangers",
            { x: 828, y: 150, w: 44, h: 316 },
            <g>
              {[-48, 0, 48].map((offset) => (
                <line key={offset} x1={BEAM_RIGHT} y1={138} x2={BEAM_RIGHT + offset} y2={PAN_REST_Y - 8} stroke="var(--metal-edge)" strokeWidth={1.5} opacity={0.85} />
              ))}
              <circle cx={BEAM_RIGHT} cy={138} r={5} fill="url(#pb-metal)" stroke="var(--metal-edge)" strokeWidth={1.2} />
            </g>,
          )}
          {renderPart(
            "panRight",
            WORLD_HIGHLIGHTS.panRight,
            <g>
              <path d={`M ${BEAM_RIGHT - PAN_RADIUS} ${PAN_REST_Y} Q ${BEAM_RIGHT} ${PAN_REST_Y + 36} ${BEAM_RIGHT + PAN_RADIUS} ${PAN_REST_Y} Z`} fill="url(#pb-pan)" stroke="var(--metal-edge)" strokeWidth={1.6} />
              <ellipse cx={BEAM_RIGHT} cy={PAN_REST_Y} rx={PAN_RADIUS} ry={13} fill="url(#pb-pan)" stroke="var(--metal-edge)" strokeWidth={1.6} />
              <ellipse cx={BEAM_RIGHT} cy={PAN_REST_Y} rx={PAN_RADIUS - 8} ry={9} fill="none" stroke="#ffffff" strokeOpacity={0.35} strokeWidth={1.2} />
            </g>,
          )}
          {renderPart(
            "weights",
            WORLD_HIGHLIGHTS.weights,
            <g>
              {stackedWeights.shown.length === 0 ? (
                <text x={BEAM_RIGHT} y={PAN_REST_Y - 26} textAnchor="middle" fontSize={15} fill="var(--muted)" opacity={0.7}>
                  {lang === "bn" ? "বাটখারা" : "weights"}
                </text>
              ) : (
                <>
                  {stackedWeights.shown.map((piece, index) => {
                    const width = 34 + Math.min(40, Math.log10(piece.valueMg + 1) * 12);
                    const y = PAN_REST_Y - 12 - index * 15;
                    return (
                      <motion.rect
                        key={piece.key}
                        x={BEAM_RIGHT - width / 2}
                        y={y}
                        width={width}
                        height={14}
                        rx={4}
                        fill="url(#pb-brass)"
                        stroke="var(--brass-2)"
                        strokeWidth={1.1}
                        initial={{ opacity: 0, y: y - 12 }}
                        animate={{ opacity: 1, y }}
                        transition={{ duration: 0.22 }}
                      />
                    );
                  })}
                  <text x={BEAM_RIGHT} y={PAN_REST_Y - 12 - stackedWeights.shown.length * 15 - 6} textAnchor="middle" fontSize={15} fill="var(--ink-soft)" fontWeight={600}>
                    {formatMg(placedWeights.reduce((sum, piece) => sum + piece.valueMg, 0), 3)}
                    {stackedWeights.hidden > 0 ? ` +${stackedWeights.hidden}` : ""}
                  </text>
                </>
              )}
            </g>,
          )}
        </g>

        {/* --------------------------- pan supports -------------------------- */}
        {[BEAM_LEFT + PAN_RADIUS + 14, BEAM_RIGHT - PAN_RADIUS - 14].map((x) => (
          <g key={x} pointerEvents="none">
            <rect x={x - 4} y={524} width={8} height={110} rx={3} fill="var(--metal-edge)" opacity={0.55} />
            <path d={`M ${x - 10} 524 L ${x + 10} 524`} stroke="var(--metal-edge)" strokeWidth={5} strokeLinecap="round" opacity={0.7} />
          </g>
        ))}

        {/* --------------------------- pointer tip marker -------------------- */}
        <g pointerEvents="none">
          {(() => {
            const tip = pointerTip(beamAngleDeg);
            return <circle cx={tip.x} cy={tip.y} r={3.2} fill="var(--accent)" opacity={0.9} />;
          })()}
        </g>

        {/* --------------------------- arrest handle ------------------------- */}
        {renderPart(
          "arrestHandle",
          WORLD_HIGHLIGHTS.arrestHandle,
          <g>
            <rect x={676} y={654} width={104} height={26} rx={13} fill="var(--surface-2)" stroke="var(--metal-edge)" strokeWidth={1.6} />
            <line x1={700} y1={667} x2={736} y2={667} stroke="var(--muted)" strokeWidth={1.4} strokeDasharray="4 4" />
            <circle cx={arrested ? 752 : 700} cy={667} r={10} fill="url(#pb-brass)" stroke="var(--brass-2)" strokeWidth={1.4} style={{ transition: "cx 250ms ease" }} />
          </g>,
        )}
      </g>

    </svg>
  );
}

export default BalanceSVG;