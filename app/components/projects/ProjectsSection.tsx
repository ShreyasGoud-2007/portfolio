"use client";

import { useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { GitHubIcon } from "../hero/SocialIcons";

/* ─────────────────────────────────────────────────────────────────────────
   TYPES & DATA
───────────────────────────────────────────────────────────────────────── */

interface Project {
  id: string;
  index: string;         // e.g. "P.01"
  title: string;
  tagline: string;
  description: string;
  features: string[];
  stack: string[];
  accent: "cyan" | "purple";
  featured: boolean;     // SplitMate + PayGuard get more visual weight
  status: string;        // e.g. "IN DEVELOPMENT", "PROTOTYPE"
  githubUrl: string | null;
  demoUrl: string | null;
}

const PROJECTS: Project[] = [
  {
    id: "splitmate",
    index: "P.01",
    title: "SplitMate AI",
    tagline: "AI-powered receipt scanning and bill splitting.",
    description:
      "An AI-powered bill splitting application designed to scan receipts, extract bill details, and allow groups to divide expenses item by item — removing the manual work from shared payments.",
    features: [
      "Receipt scanning and OCR extraction",
      "Item-wise bill assignment",
      "Split across multiple people",
      "Currency handling",
    ],
    stack: ["React Native", "Expo", "TypeScript", "FastAPI", "Python", "OpenAI API", "Supabase"],
    accent: "cyan",
    featured: true,
    status: "IN DEVELOPMENT",
    githubUrl: "https://github.com/ShreyasGoud-2007/SplitMateAi",
    demoUrl: null,
  },
  {
    id: "payguard",
    index: "P.02",
    title: "PayGuard AI",
    tagline: "AI-assisted accounts payable control system.",
    description:
      "An AI-assisted system designed to evaluate vendor invoices before they become payable obligations — adding a structured layer of verification between invoice receipt and approval.",
    features: [
      "Invoice intake pipeline",
      "Purchase order verification",
      "Duplicate detection",
      "Financial validation",
      "Approval workflow",
      "Audit trail",
    ],
    stack: ["React", "Vite", "Tailwind CSS", "FastAPI", "Python", "Supabase"],
    accent: "purple",
    featured: true,
    status: "PROTOTYPE",
    githubUrl: "https://github.com/ShreyasGoud-2007/payguard-ai",
    demoUrl: null,
  },
  {
    id: "distributed-storage",
    index: "P.03",
    title: "Distributed Cloud Storage",
    tagline: "File chunking and distribution across storage nodes.",
    description:
      "A distributed storage concept exploring how files can be split into chunks and spread across multiple storage nodes, with coordination logic for reconstruction.",
    features: [
      "File chunking",
      "Distributed storage nodes",
      "File reconstruction",
      "Storage coordination",
    ],
    stack: ["React", "Node.js", "Supabase"],
    accent: "cyan",
    featured: false,
    status: "CONCEPT",
    githubUrl: "https://github.com/ShreyasGoud-2007/cloud-scatter",
    demoUrl: null,
  },
  {
    id: "ecounseling",
    index: "P.04",
    title: "MLRIT E-Counseling Book",
    tagline: "Digital academic records and counseling-book workflow.",
    description:
      "A digital prototype designed to maintain student academic records and support an electronic counseling-book process, replacing paper-based workflows with structured data storage.",
    features: [
      "Student academic record management",
      "Digital counseling-book workflow",
      "Structured record storage",
    ],
    stack: ["React", "JSON", "Vercel"],
    accent: "purple",
    featured: false,
    status: "PROTOTYPE",
    githubUrl: null,
    demoUrl: null,
  },
];

/* ─────────────────────────────────────────────────────────────────────────
   ACCENT TOKENS
───────────────────────────────────────────────────────────────────────── */

const ACCENT = {
  cyan: {
    border:        "rgba(0,255,255,0.16)",
    borderHover:   "rgba(0,255,255,0.35)",
    glow:          "rgba(0,255,255,0.055)",
    glowHover:     "rgba(0,255,255,0.1)",
    dot:           "rgba(0,255,255,0.8)",
    dotGlow:       "0 0 6px rgba(0,255,255,0.7)",
    label:         "rgba(0,255,255,0.5)",
    labelDim:      "rgba(0,255,255,0.28)",
    stackChip:     "rgba(0,255,255,0.08)",
    stackChipBorder:"rgba(0,255,255,0.16)",
    stackText:     "rgba(0,255,255,0.65)",
    statusBg:      "rgba(0,255,255,0.06)",
    statusBorder:  "rgba(0,255,255,0.2)",
    statusText:    "rgba(0,255,255,0.7)",
    cornerTick:    "rgba(0,255,255,0.4)",
    scanLine:      "rgba(0,255,255,0.14)",
    btnPrimary:    "rgba(0,255,255,0.9)",
    btnPrimaryBorder: "rgba(0,255,255,0.5)",
    btnPrimaryHoverBg: "rgba(0,255,255,1)",
    shadowHover:   "0 0 32px rgba(0,255,255,0.1), 0 0 1px rgba(0,255,255,0.3)",
  },
  purple: {
    border:        "rgba(140,80,255,0.18)",
    borderHover:   "rgba(140,80,255,0.38)",
    glow:          "rgba(140,80,255,0.05)",
    glowHover:     "rgba(140,80,255,0.09)",
    dot:           "rgba(160,100,255,0.8)",
    dotGlow:       "0 0 6px rgba(160,100,255,0.7)",
    label:         "rgba(160,100,255,0.55)",
    labelDim:      "rgba(160,100,255,0.3)",
    stackChip:     "rgba(140,80,255,0.07)",
    stackChipBorder:"rgba(140,80,255,0.18)",
    stackText:     "rgba(190,140,255,0.7)",
    statusBg:      "rgba(140,80,255,0.06)",
    statusBorder:  "rgba(140,80,255,0.22)",
    statusText:    "rgba(190,140,255,0.75)",
    cornerTick:    "rgba(160,100,255,0.4)",
    scanLine:      "rgba(140,80,255,0.12)",
    btnPrimary:    "rgba(190,140,255,0.9)",
    btnPrimaryBorder: "rgba(160,100,255,0.45)",
    btnPrimaryHoverBg: "rgba(170,110,255,1)",
    shadowHover:   "0 0 32px rgba(140,80,255,0.1), 0 0 1px rgba(160,100,255,0.3)",
  },
};

/* ─────────────────────────────────────────────────────────────────────────
   ANIMATION VARIANTS — matches About + Skills pattern exactly
───────────────────────────────────────────────────────────────────────── */

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  show:   { opacity: 1, y: 0  },
};

const stagger = {
  hidden: {},
  show:   { transition: { staggerChildren: 0.1 } },
};

const cardVariant = {
  hidden: { opacity: 0, y: 28 },
  show:   { opacity: 1, y: 0  },
};

/* ─────────────────────────────────────────────────────────────────────────
   ABSTRACT PREVIEW — CSS-only decorative visual, no images needed
───────────────────────────────────────────────────────────────────────── */

function ProjectPreview({
  project,
  hovered,
}: {
  project: Project;
  hovered: boolean;
}) {
  const shouldReduce = useReducedMotion();
  const a = ACCENT[project.accent];

  /* Each project gets a unique abstract composition keyed by ID */
  const previews: Record<string, React.ReactNode> = {
    splitmate: (
      <>
        {/* Receipt outline */}
        <div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-32 border"
          style={{ borderColor: a.border }}
        >
          {[20, 32, 44, 56, 68, 80].map((y) => (
            <div
              key={y}
              className="absolute left-3 right-3 h-px"
              style={{ top: y, background: `linear-gradient(90deg, ${a.glow === ACCENT.cyan.glow ? "rgba(0,255,255,0.15)" : "rgba(140,80,255,0.15)"}, transparent)` }}
            />
          ))}
          {/* Scan line */}
          {!shouldReduce && (
            <motion.div
              className="absolute left-0 right-0 h-px"
              style={{ background: `linear-gradient(90deg, transparent, ${a.dot}, transparent)` }}
              animate={hovered ? { top: ["10%", "90%", "10%"] } : { top: "50%" }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
            />
          )}
        </div>
        {/* Corner bracket */}
        <div className="absolute top-4 right-4 w-4 h-4"
          style={{ borderTop: `1px solid ${a.cornerTick}`, borderRight: `1px solid ${a.cornerTick}` }} />
        <div className="absolute bottom-4 left-4 w-4 h-4"
          style={{ borderBottom: `1px solid ${a.cornerTick}`, borderLeft: `1px solid ${a.cornerTick}` }} />
        {/* AI node dots */}
        {[[20, 20], [75, 35], [60, 70]].map(([x, y], i) => (
          <motion.div key={i}
            className="absolute w-1.5 h-1.5 rounded-full"
            style={{ left: `${x}%`, top: `${y}%`, background: a.dot, boxShadow: a.dotGlow }}
            animate={shouldReduce ? {} : { opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 1.4 + i * 0.4, repeat: Infinity, delay: i * 0.3 }}
          />
        ))}
      </>
    ),
    payguard: (
      <>
        {/* Flow diagram — stacked nodes */}
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
          {["INVOICE", "VERIFY", "APPROVE"].map((label, i) => (
            <div key={label} className="flex flex-col items-center gap-1">
              <div
                className="px-3 py-1 text-[7px] tracking-[0.2em] font-mono border"
                style={{
                  borderColor: a.border,
                  color: a.label,
                  background: a.glow === ACCENT.purple.glow ? "rgba(140,80,255,0.04)" : "rgba(0,255,255,0.03)",
                }}
              >
                {label}
              </div>
              {i < 2 && (
                <div className="w-px h-2" style={{ background: a.border }} />
              )}
            </div>
          ))}
        </div>
        {/* Corner bracket */}
        <div className="absolute top-4 left-4 w-4 h-4"
          style={{ borderTop: `1px solid ${a.cornerTick}`, borderLeft: `1px solid ${a.cornerTick}` }} />
        <div className="absolute bottom-4 right-4 w-4 h-4"
          style={{ borderBottom: `1px solid ${a.cornerTick}`, borderRight: `1px solid ${a.cornerTick}` }} />
        {/* Pulsing validation dot */}
        <motion.div
          className="absolute right-6 top-6 w-2 h-2 rounded-full"
          style={{ background: a.dot, boxShadow: a.dotGlow }}
          animate={shouldReduce ? {} : { opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 1.6, repeat: Infinity }}
        />
      </>
    ),
    "distributed-storage": (
      <>
        {/* Node grid */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="grid grid-cols-3 gap-3">
            {Array.from({ length: 9 }, (_, i) => (
              <motion.div
                key={i}
                className="w-4 h-4 border"
                style={{ borderColor: i === 4 ? a.dot : a.border, background: i === 4 ? a.glow : "transparent" }}
                animate={shouldReduce ? {} : { opacity: [0.4, i === 4 ? 1 : 0.7, 0.4] }}
                transition={{ duration: 1.8 + (i % 3) * 0.3, repeat: Infinity, delay: i * 0.12 }}
              />
            ))}
          </div>
        </div>
        <div className="absolute top-4 right-4 w-4 h-4"
          style={{ borderTop: `1px solid ${a.cornerTick}`, borderRight: `1px solid ${a.cornerTick}` }} />
      </>
    ),
    ecounseling: (
      <>
        {/* Table rows */}
        <div className="absolute inset-0 flex flex-col justify-center px-6 gap-1.5">
          <div className="h-px w-full" style={{ background: a.border }} />
          {[70, 55, 40, 30].map((w, i) => (
            <div key={i} className="flex items-center gap-2">
              <div className="w-2 h-2 border shrink-0" style={{ borderColor: a.border }} />
              <div className="h-1.5 rounded-sm" style={{ width: `${w}%`, background: a.glow === ACCENT.cyan.glow ? "rgba(0,255,255,0.12)" : "rgba(140,80,255,0.12)" }} />
            </div>
          ))}
          <div className="h-px w-full" style={{ background: a.border }} />
        </div>
        <div className="absolute bottom-4 right-4 w-4 h-4"
          style={{ borderBottom: `1px solid ${a.cornerTick}`, borderRight: `1px solid ${a.cornerTick}` }} />
      </>
    ),
  };

  return (
    <div
      className="relative w-full overflow-hidden"
      style={{ height: 160, background: "rgba(255,255,255,0.012)" }}
    >
      {/* Top-edge accent glow */}
      <div
        className="absolute top-0 left-0 right-0 h-20 pointer-events-none"
        style={{ background: `linear-gradient(to bottom, ${a.glow}, transparent)` }}
      />
      {previews[project.id]}
      {/* System tag overlay — bottom-left */}
      <div
        className="absolute bottom-2 left-3 text-[7px] tracking-[0.2em] font-mono uppercase"
        style={{ color: a.labelDim }}
      >
        {project.index}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────
   TECH STACK CHIP
───────────────────────────────────────────────────────────────────────── */

function StackChip({ name, accent }: { name: string; accent: "cyan" | "purple" }) {
  const a = ACCENT[accent];
  return (
    <span
      className="inline-flex items-center px-2 py-0.5 text-[9px] tracking-wide font-mono"
      style={{
        background: a.stackChip,
        border: `1px solid ${a.stackChipBorder}`,
        color: a.stackText,
      }}
    >
      {name}
    </span>
  );
}

/* ─────────────────────────────────────────────────────────────────────────
   PROJECT CARD
───────────────────────────────────────────────────────────────────────── */

function ProjectCard({ project, delay }: { project: Project; delay: number }) {
  const shouldReduce = useReducedMotion();
  const [hovered, setHovered] = useState(false);
  const a = ACCENT[project.accent];

  return (
    <motion.article
      variants={cardVariant}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: shouldReduce ? 0 : delay }}
      className="relative group overflow-hidden flex flex-col"
      style={{
        border: `1px solid ${hovered ? a.borderHover : a.border}`,
        background: "rgba(255,255,255,0.016)",
        transition: "border-color 0.3s ease, box-shadow 0.3s ease",
        boxShadow: hovered ? a.shadowHover : "none",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Animated corner tick — top-right */}
      {!shouldReduce && (
        <motion.div
          aria-hidden
          className="absolute top-0 right-0 w-3 h-3 pointer-events-none z-10"
          style={{ borderTop: `1px solid ${a.dot}`, borderRight: `1px solid ${a.dot}` }}
          animate={{ opacity: [0.3, 0.9, 0.3] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
        />
      )}

      {/* Abstract visual preview */}
      <ProjectPreview project={project} hovered={hovered} />

      {/* Divider */}
      <div className="h-px w-full" style={{ background: a.border }} />

      {/* Card body */}
      <div className="flex flex-col flex-1 p-5 gap-4">

        {/* Header row: index + status badge */}
        <div className="flex items-center justify-between">
          <span
            className="text-[9px] tracking-[0.3em] font-mono"
            style={{ color: a.labelDim }}
          >
            {project.index}
          </span>
          <span
            className="text-[8px] tracking-[0.2em] font-mono px-2 py-0.5"
            style={{
              background: a.statusBg,
              border: `1px solid ${a.statusBorder}`,
              color: a.statusText,
            }}
          >
            {project.status}
          </span>
        </div>

        {/* Title + tagline */}
        <div>
          <h3
            className="text-base sm:text-lg font-bold tracking-tight text-white leading-tight"
            style={{ textShadow: `0 0 20px ${a.glow}` }}
          >
            {project.title}
          </h3>
          <p
            className="mt-1 text-[11px] tracking-wide font-mono"
            style={{ color: a.label }}
          >
            {project.tagline}
          </p>
        </div>

        {/* Description */}
        <p
          className="text-xs sm:text-[13px] leading-relaxed"
          style={{ color: "rgba(161,161,170,0.82)" }}
        >
          {project.description}
        </p>

        {/* Features list */}
        <ul className="space-y-1">
          {project.features.map((f) => (
            <li key={f} className="flex items-start gap-2">
              <span
                className="mt-[5px] w-1 h-1 rounded-full shrink-0"
                style={{ background: a.dot, boxShadow: `0 0 3px ${a.dot}` }}
              />
              <span
                className="text-[11px] leading-relaxed"
                style={{ color: "rgba(161,161,170,0.72)" }}
              >
                {f}
              </span>
            </li>
          ))}
        </ul>

        {/* Spacer pushes footer to bottom */}
        <div className="flex-1" />

        {/* Tech stack chips */}
        <div className="flex flex-wrap gap-1.5">
          {project.stack.map((s) => (
            <StackChip key={s} name={s} accent={project.accent} />
          ))}
        </div>

        {/* Footer divider */}
        <div className="h-px w-full" style={{ background: `linear-gradient(90deg, ${a.border}, transparent)` }} />

        {/* Action buttons */}
        <div className="flex items-center gap-3">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} on GitHub`}
              className="flex items-center gap-1.5 text-[10px] tracking-[0.15em] font-mono uppercase transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-400"
              style={{ color: "rgba(113,113,122,0.8)" }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = a.label)}
              onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "rgba(113,113,122,0.8)")}
            >
              <GitHubIcon size={12} />
              <span>Source</span>
            </a>
          )}

          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} live demo`}
              className="flex items-center gap-1.5 text-[10px] tracking-[0.15em] font-mono uppercase transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-400"
              style={{ color: a.label }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = a.dot)}
              onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = a.label)}
            >
              <ExternalLink size={11} />
              <span>Live Demo</span>
            </a>
          )}
        </div>
      </div>

      {/* Animated scan line — sweeps on hover */}
      {!shouldReduce && hovered && (
        <motion.div
          aria-hidden
          className="absolute left-0 right-0 h-px pointer-events-none z-10"
          style={{
            background: `linear-gradient(90deg, transparent, ${a.scanLine}, transparent)`,
          }}
          animate={{ top: ["0%", "100%"] }}
          transition={{ duration: 1.8, ease: "linear" }}
        />
      )}
    </motion.article>
  );
}

/* ─────────────────────────────────────────────────────────────────────────
   FEATURED CARD  — wider layout for P.01 and P.02
   On lg screens these span 2 cols each in a 2-col grid (full width),
   stacking two featured projects side-by-side. The layout differs from
   the standard card by having a horizontal split (preview | info).
───────────────────────────────────────────────────────────────────────── */

function FeaturedCard({ project, delay }: { project: Project; delay: number }) {
  const shouldReduce = useReducedMotion();
  const [hovered, setHovered] = useState(false);
  const a = ACCENT[project.accent];

  return (
    <motion.article
      variants={cardVariant}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1], delay: shouldReduce ? 0 : delay }}
      className="relative group overflow-hidden"
      style={{
        border: `1px solid ${hovered ? a.borderHover : a.border}`,
        background: "rgba(255,255,255,0.018)",
        transition: "border-color 0.3s ease, box-shadow 0.3s ease",
        boxShadow: hovered ? a.shadowHover : "none",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Animated corner tick */}
      {!shouldReduce && (
        <motion.div
          aria-hidden
          className="absolute top-0 right-0 w-3 h-3 pointer-events-none z-10"
          style={{ borderTop: `1px solid ${a.dot}`, borderRight: `1px solid ${a.dot}` }}
          animate={{ opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        />
      )}

      {/* Two-column split on sm+ */}
      <div className="flex flex-col sm:flex-row">

        {/* Left — abstract preview */}
        <div
          className="relative sm:w-56 lg:w-64 shrink-0 border-b sm:border-b-0 sm:border-r"
          style={{ borderColor: a.border, minHeight: 200 }}
        >
          <ProjectPreview project={project} hovered={hovered} />
          {/* Extend preview height on larger split */}
          <div
            className="hidden sm:block absolute inset-0 pointer-events-none"
            style={{ background: `linear-gradient(to right, transparent 70%, ${a.glow})` }}
          />
        </div>

        {/* Right — content */}
        <div className="flex flex-col flex-1 p-5 gap-4">

          {/* Header row */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span
                className="w-1.5 h-1.5 rounded-full"
                style={{ background: a.dot, boxShadow: a.dotGlow }}
              />
              <span
                className="text-[9px] tracking-[0.3em] font-mono"
                style={{ color: a.labelDim }}
              >
                {project.index} · FEATURED
              </span>
            </div>
            <span
              className="text-[8px] tracking-[0.2em] font-mono px-2 py-0.5"
              style={{
                background: a.statusBg,
                border: `1px solid ${a.statusBorder}`,
                color: a.statusText,
              }}
            >
              {project.status}
            </span>
          </div>

          {/* Title + tagline */}
          <div>
            <h3
              className="text-lg sm:text-xl lg:text-2xl font-bold tracking-tight text-white leading-tight"
              style={{ textShadow: `0 0 30px ${a.glow}` }}
            >
              {project.title}
            </h3>
            <p
              className="mt-1.5 text-[11px] tracking-wide font-mono"
              style={{ color: a.label }}
            >
              {project.tagline}
            </p>
          </div>

          {/* Description */}
          <p
            className="text-xs sm:text-[13px] leading-relaxed max-w-lg"
            style={{ color: "rgba(161,161,170,0.82)" }}
          >
            {project.description}
          </p>

          {/* Features — two columns on wider layouts */}
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1">
            {project.features.map((f) => (
              <li key={f} className="flex items-start gap-2">
                <span
                  className="mt-[5px] w-1 h-1 rounded-full shrink-0"
                  style={{ background: a.dot, boxShadow: `0 0 3px ${a.dot}` }}
                />
                <span
                  className="text-[11px] leading-relaxed"
                  style={{ color: "rgba(161,161,170,0.72)" }}
                >
                  {f}
                </span>
              </li>
            ))}
          </ul>

          <div className="flex-1" />

          {/* Stack chips */}
          <div className="flex flex-wrap gap-1.5">
            {project.stack.map((s) => (
              <StackChip key={s} name={s} accent={project.accent} />
            ))}
          </div>

          {/* Footer */}
          <div className="h-px w-full" style={{ background: `linear-gradient(90deg, ${a.border}, transparent)` }} />

          <div className="flex items-center gap-4">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} on GitHub`}
                className="group/btn relative flex items-center gap-2 px-4 py-2 text-[10px] tracking-[0.2em] font-mono uppercase overflow-hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-400"
                style={{ border: `1px solid ${a.border}`, color: "rgba(161,161,170,0.7)" }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = a.cornerTick;
                  (e.currentTarget as HTMLElement).style.color = a.label;
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = a.border;
                  (e.currentTarget as HTMLElement).style.color = "rgba(161,161,170,0.7)";
                }}
              >
                <GitHubIcon size={11} />
                <span>Source</span>
              </a>
            )}

            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} live demo`}
                className="group/btn relative flex items-center gap-2 px-4 py-2 text-[10px] tracking-[0.2em] font-mono uppercase overflow-hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-400"
                style={{ border: `1px solid ${a.btnPrimaryBorder}`, color: a.btnPrimary }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.background = a.btnPrimaryHoverBg;
                  (e.currentTarget as HTMLElement).style.color = "rgba(0,0,0,0.9)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.background = "";
                  (e.currentTarget as HTMLElement).style.color = a.btnPrimary;
                }}
              >
                <ExternalLink size={11} />
                <span>Live Demo</span>
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Hover scan line */}
      {!shouldReduce && hovered && (
        <motion.div
          aria-hidden
          className="absolute left-0 right-0 h-px pointer-events-none z-10"
          style={{ background: `linear-gradient(90deg, transparent, ${a.scanLine}, transparent)` }}
          animate={{ top: ["0%", "100%"] }}
          transition={{ duration: 2.2, ease: "linear" }}
        />
      )}
    </motion.article>
  );
}

/* ─────────────────────────────────────────────────────────────────────────
   MAIN PROJECTS SECTION
───────────────────────────────────────────────────────────────────────── */

export default function ProjectsSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const shouldReduce = useReducedMotion();

  const animateState = shouldReduce || isInView ? "show" : "hidden";

  const featured = PROJECTS.filter((p) => p.featured);
  const standard = PROJECTS.filter((p) => !p.featured);

  return (
    <section
      id="projects"
      ref={ref}
      className="relative w-full overflow-hidden bg-black"
      style={{ fontFamily: "var(--font-geist-sans)" }}
    >
      {/* ── Ambient glows ── */}
      <div
        aria-hidden
        className="absolute top-0 left-0 w-[700px] h-[500px] pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 10% 10%, rgba(0,80,200,0.1) 0%, transparent 60%)",
        }}
      />
      <div
        aria-hidden
        className="absolute bottom-0 right-0 w-[600px] h-[600px] pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 90% 90%, rgba(100,0,220,0.1) 0%, transparent 60%)",
        }}
      />

      {/* ── Top separator ── */}
      <div
        className="w-full h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, rgba(0,255,255,0.1) 30%, rgba(0,255,255,0.22) 50%, rgba(0,255,255,0.1) 70%, transparent 100%)",
        }}
      />

      {/* ── Content ── */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 sm:px-10 lg:px-16 py-24 lg:py-32 pb-28 lg:pb-36">

        {/* Section label */}
        <motion.div
          className="flex items-center gap-3 mb-12"
          initial="hidden"
          animate={animateState}
          variants={fadeUp}
          transition={{ duration: 0.6 }}
        >
          <div
            className="h-px w-8"
            style={{ background: "linear-gradient(90deg, rgba(0,255,255,0.7), transparent)" }}
          />
          <span
            className="text-[10px] tracking-[0.35em] font-mono uppercase"
            style={{ color: "rgba(0,255,255,0.55)" }}
          >
            04 / SELECTED PROJECTS
          </span>
        </motion.div>

        {/* Heading block */}
        <motion.div
          initial="hidden"
          animate={animateState}
          variants={stagger}
          className="mb-16"
        >
          <motion.h2
            variants={fadeUp}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl sm:text-5xl lg:text-[3.25rem] font-black tracking-tight leading-[1.08] text-white"
            style={{ textShadow: "0 0 60px rgba(0,255,255,0.08)" }}
          >
            Things I&apos;ve
            <br />
            <span
              style={{
                background:
                  "linear-gradient(90deg, rgba(255,255,255,1) 0%, rgba(140,180,255,0.75) 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              built.
            </span>
          </motion.h2>

          {/* Accent rule */}
          <motion.div
            variants={fadeUp}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-3 mt-6"
          >
            <div
              className="h-px max-w-[200px] w-full"
              style={{
                background:
                  "linear-gradient(90deg, rgba(0,255,255,0.5) 0%, rgba(60,80,255,0.2) 60%, transparent 100%)",
              }}
            />
            <div className="flex gap-1.5">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="w-1 h-1"
                  style={{
                    background: "rgba(0,255,255,0.4)",
                    boxShadow: "0 0 4px rgba(0,255,255,0.4)",
                  }}
                />
              ))}
            </div>
          </motion.div>

          {/* Subheading */}
          <motion.p
            variants={fadeUp}
            transition={{ duration: 0.5 }}
            className="mt-5 text-sm sm:text-[15px] leading-relaxed max-w-xl font-mono"
            style={{ color: "rgba(161,161,170,0.6)" }}
          >
            Experiments, applications and ideas brought to life through code.
          </motion.p>
        </motion.div>

        {/* ── Featured projects (P.01, P.02) ── */}
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-5"
          initial="hidden"
          animate={animateState}
          variants={stagger}
        >
          {featured.map((project, i) => (
            <FeaturedCard key={project.id} project={project} delay={i * 0.1} />
          ))}
        </motion.div>

        {/* ── Standard projects (P.03, P.04) ── */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 gap-5"
          initial="hidden"
          animate={animateState}
          variants={stagger}
        >
          {standard.map((project, i) => (
            <ProjectCard key={project.id} project={project} delay={0.2 + i * 0.1} />
          ))}
        </motion.div>

        {/* ── Bottom status strip ── */}
        <motion.div
          className="mt-14 flex items-center justify-between"
          initial="hidden"
          animate={animateState}
          variants={fadeUp}
          transition={{ duration: 0.5, delay: shouldReduce ? 0 : 0.6 }}
        >
          <div className="flex items-center gap-3">
            <div className="h-px w-8" style={{ background: "rgba(0,255,255,0.3)" }} />
            <span
              className="text-[9px] tracking-[0.3em] font-mono uppercase"
              style={{ color: "rgba(0,255,255,0.3)" }}
            >
              {PROJECTS.length.toString().padStart(2, "0")}&nbsp;PROJECTS LOADED
            </span>
          </div>
          <span
            className="text-[9px] tracking-[0.25em] font-mono hidden sm:block"
            style={{ color: "rgba(255,255,255,0.1)" }}
          >
            SYS::PROJECTS_v1
          </span>
        </motion.div>

      </div>

      {/* ── Bottom separator ── */}
      <div
        className="w-full h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, rgba(0,255,255,0.08) 40%, rgba(0,255,255,0.15) 50%, rgba(0,255,255,0.08) 70%, transparent 100%)",
        }}
      />
    </section>
  );
}
