"use client";

import { motion, useReducedMotion } from "framer-motion";

/*
 * GeometricCenterpiece
 * ─────────────────────
 * A purely CSS/SVG wireframe sphere illusion built from:
 *   • Latitude ellipses (horizontal slices)
 *   • Two longitude arcs (vertical great-circles)
 *   • Three independently rotating orbital rings outside the sphere
 *   • Scattered node dots at ring intersections
 *   • A soft radial glow behind everything
 *
 * No canvas, no WebGL, no Three.js — just SVG + Framer Motion.
 * The whole thing lives in a single <svg> so layout is trivial.
 */

const R = 160; // sphere radius (SVG units)
const CX = 260; // viewBox centre-x
const CY = 260; // viewBox centre-y
const VB = 520; // viewBox size (square)

/* ── Helpers ────────────────────────────────────────────────────────────── */

/** Latitude slices: 7 evenly-spaced rings across the sphere. */
const LATITUDES = [-3, -2, -1, 0, 1, 2, 3].map((step) => {
  const t = step / 3.5; // −1 … 1
  const y = CY + t * R;
  const sinA = Math.sqrt(Math.max(0, 1 - t * t));
  const rx = R * sinA;
  const ry = rx * 0.28; // perspective flattening
  const opacity = 0.18 + 0.14 * (1 - Math.abs(t));
  return { y, rx, ry, opacity, key: step };
});

/** Two longitude great-circles: rotated 0° and 60°. */
const LONGITUDES = [
  { rx: R * 0.28, ry: R, opacity: 0.22, key: "lon-a" },
  { rx: R * 0.28, ry: R, opacity: 0.16, rotate: 60, key: "lon-b" },
];

/** Node dots at a few meaningful intersections. */
const NODES = [
  { cx: CX + R, cy: CY, r: 3 },
  { cx: CX - R, cy: CY, r: 3 },
  { cx: CX, cy: CY - R, r: 2.5 },
  { cx: CX, cy: CY + R, r: 2.5 },
  { cx: CX + R * 0.7, cy: CY - R * 0.5, r: 2 },
  { cx: CX - R * 0.6, cy: CY + R * 0.6, r: 2 },
];

/* ── Orbital ring data ───────────────────────────────────────────────────── */
interface OrbitalRingDef {
  key: string;
  rx: number;
  ry: number;
  tilt: number; // SVG skewY degrees for perspective feel
  dur: number;
  color: string;
  opacity: number;
  dotColor: string;
  dotOffset: number; // initial position offset 0-1
}

const ORBITAL_RINGS: OrbitalRingDef[] = [
  {
    key: "ring-a",
    rx: R + 44,
    ry: (R + 44) * 0.3,
    tilt: 0,
    dur: 18,
    color: "rgba(0,255,255,0.35)",
    opacity: 1,
    dotColor: "rgba(0,255,255,0.9)",
    dotOffset: 0,
  },
  {
    key: "ring-b",
    rx: R + 70,
    ry: (R + 70) * 0.22,
    tilt: -14,
    dur: 28,
    color: "rgba(130,80,255,0.25)",
    opacity: 1,
    dotColor: "rgba(160,100,255,0.9)",
    dotOffset: 0.33,
  },
  {
    key: "ring-c",
    rx: R + 20,
    ry: (R + 20) * 0.42,
    tilt: 12,
    dur: 22,
    color: "rgba(0,180,255,0.2)",
    opacity: 1,
    dotColor: "rgba(60,200,255,0.9)",
    dotOffset: 0.66,
  },
];

/* ── Orbital dot that travels an ellipse ────────────────────────────────── */
function OrbitalDot({
  rx,
  ry,
  dur,
  color,
  offset,
}: {
  rx: number;
  ry: number;
  dur: number;
  color: string;
  offset: number;
}) {
  const shouldReduce = useReducedMotion();

  /* parametric ellipse: x = cx + rx·cos(θ), y = cy + ry·sin(θ) */
  const steps = 60;
  const points = Array.from({ length: steps + 1 }, (_, i) => {
    const θ = (2 * Math.PI * i) / steps + offset * 2 * Math.PI;
    return {
      x: CX + rx * Math.cos(θ),
      y: CY + ry * Math.sin(θ),
    };
  });

  /* Animate by cycling the starting index */
  const xs = points.map((p) => p.x);
  const ys = points.map((p) => p.y);

  return (
    <motion.circle
      r={4}
      fill={color}
      filter="url(#dotGlow)"
      animate={
        shouldReduce
          ? { cx: xs[0], cy: ys[0] }
          : {
              cx: xs,
              cy: ys,
            }
      }
      transition={
        shouldReduce
          ? {}
          : {
              duration: dur,
              repeat: Infinity,
              ease: "linear",
            }
      }
    />
  );
}

/* ── Main component ─────────────────────────────────────────────────────── */
export default function GeometricCenterpiece() {
  const shouldReduce = useReducedMotion();

  return (
    <div
      className="relative w-full h-full flex items-center justify-center pointer-events-none select-none"
      aria-hidden
    >
      {/* Soft radial glow behind the sphere */}
      <div
        className="absolute inset-0 flex items-center justify-center"
        style={{ zIndex: 0 }}
      >
        <div
          className="w-[380px] h-[380px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(0,255,255,0.055) 0%, rgba(80,0,255,0.03) 50%, transparent 72%)",
          }}
        />
      </div>

      {/* SVG sphere + rings */}
      <motion.svg
        viewBox={`0 0 ${VB} ${VB}`}
        width="100%"
        height="100%"
        style={{ zIndex: 1, maxWidth: 460, maxHeight: 460, overflow: "visible" }}
        initial={{ opacity: 0, scale: 0.88 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1], delay: 0.6 }}
      >
        <defs>
          {/* Glow filter for dots */}
          <filter id="dotGlow" x="-150%" y="-150%" width="400%" height="400%">
            <feGaussianBlur stdDeviation="3.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Soft glow for sphere lines */}
          <filter id="lineGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="1.2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Radial fade mask — fades sphere lines near edges */}
          <radialGradient id="sphereMask" cx="50%" cy="50%" r="50%">
            <stop offset="60%" stopColor="white" stopOpacity="1" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </radialGradient>
          <mask id="sphereFadeMask">
            <rect x="0" y="0" width={VB} height={VB} fill="url(#sphereMask)" />
          </mask>
        </defs>

        {/* ── Slow whole-sphere rotation ── */}
        <motion.g
          style={{ transformOrigin: `${CX}px ${CY}px` }}
          animate={shouldReduce ? {} : { rotate: [0, 360] }}
          transition={{ duration: 90, repeat: Infinity, ease: "linear" }}
        >
          {/* Latitude rings */}
          <g mask="url(#sphereFadeMask)" filter="url(#lineGlow)">
            {LATITUDES.map((lat) => (
              <ellipse
                key={lat.key}
                cx={CX}
                cy={lat.y}
                rx={lat.rx}
                ry={lat.ry}
                fill="none"
                stroke="rgba(0,255,255,1)"
                strokeWidth="0.7"
                strokeOpacity={lat.opacity}
              />
            ))}

            {/* Longitude great-circles */}
            {LONGITUDES.map((lon) => (
              <ellipse
                key={lon.key}
                cx={CX}
                cy={CY}
                rx={lon.rx}
                ry={lon.ry}
                fill="none"
                stroke="rgba(0,255,255,1)"
                strokeWidth="0.7"
                strokeOpacity={lon.opacity}
                transform={
                  lon.rotate
                    ? `rotate(${lon.rotate}, ${CX}, ${CY})`
                    : undefined
                }
              />
            ))}
          </g>

          {/* Node dots on sphere surface */}
          {NODES.map((node, i) => (
            <circle
              key={i}
              cx={node.cx}
              cy={node.cy}
              r={node.r}
              fill="rgba(0,255,255,0.7)"
              filter="url(#dotGlow)"
            />
          ))}
        </motion.g>

        {/* ── Orbital rings (independent rotation via animating the dot position) ── */}
        {ORBITAL_RINGS.map((ring) => (
          <g
            key={ring.key}
            style={{
              transform: `skewY(${ring.tilt}deg)`,
              transformOrigin: `${CX}px ${CY}px`,
            }}
          >
            {/* Ring ellipse */}
            <ellipse
              cx={CX}
              cy={CY}
              rx={ring.rx}
              ry={ring.ry}
              fill="none"
              stroke={ring.color}
              strokeWidth="1"
              strokeOpacity={ring.opacity}
              strokeDasharray="4 8"
            />

            {/* Travelling dot */}
            {!shouldReduce && (
              <OrbitalDot
                rx={ring.rx}
                ry={ring.ry}
                dur={ring.dur}
                color={ring.dotColor}
                offset={ring.dotOffset}
              />
            )}
          </g>
        ))}

        {/* ── Centre crosshair ── */}
        <g opacity="0.25" stroke="rgba(0,255,255,1)" strokeWidth="0.6">
          <line x1={CX - 10} y1={CY} x2={CX + 10} y2={CY} />
          <line x1={CX} y1={CY - 10} x2={CX} y2={CY + 10} />
          <circle cx={CX} cy={CY} r={3} fill="none" />
        </g>

        {/* ── Coordinate label (top-right of sphere) ── */}
        <text
          x={CX + R + 50}
          y={CY - R + 10}
          fill="rgba(0,255,255,0.3)"
          fontSize="9"
          fontFamily="var(--font-geist-mono), monospace"
          letterSpacing="2"
        >
          0,0
        </text>
      </motion.svg>

      {/* Corner bracket — top-left */}
      <div
        className="absolute top-[12%] left-[8%] w-6 h-6 pointer-events-none"
        style={{
          borderTop: "1px solid rgba(0,255,255,0.2)",
          borderLeft: "1px solid rgba(0,255,255,0.2)",
        }}
      />
      {/* Corner bracket — bottom-right */}
      <div
        className="absolute bottom-[12%] right-[8%] w-6 h-6 pointer-events-none"
        style={{
          borderBottom: "1px solid rgba(0,255,255,0.2)",
          borderRight: "1px solid rgba(0,255,255,0.2)",
        }}
      />

      {/* Subtle data readout — below the sphere */}
      <motion.div
        className="absolute bottom-[8%] left-1/2 -translate-x-1/2 flex items-center gap-3"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 0.8 }}
      >
        {["LAT 00°00′", "LNG 00°00′", "ALT ∞"].map((label) => (
          <span
            key={label}
            className="text-[8px] tracking-[0.2em] font-mono"
            style={{ color: "rgba(0,255,255,0.22)" }}
          >
            {label}
          </span>
        ))}
      </motion.div>
    </div>
  );
}
