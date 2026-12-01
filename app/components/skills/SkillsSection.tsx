"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

/* ─────────────────────────────────────────────────────────────────────────
   DATA
───────────────────────────────────────────────────────────────────────── */

interface Skill {
  name: string;
  note?: string; // optional sub-label — keeps context without claiming levels
}

interface Category {
  id: string;
  label: string;       // e.g. "FRONTEND"
  tag: string;         // mono system tag e.g. "SYS::UI"
  accent: "cyan" | "purple" | "blue" | "violet" | "teal";
  skills: Skill[];
}

const CATEGORIES: Category[] = [
  {
    id: "frontend",
    label: "FRONTEND",
    tag: "SYS::UI_LAYER",
    accent: "cyan",
    skills: [
      { name: "HTML" },
      { name: "CSS" },
      { name: "JavaScript" },
      { name: "TypeScript" },
      { name: "React" },
      { name: "Next.js" },
      { name: "Tailwind CSS" },
    ],
  },
  {
    id: "backend",
    label: "BACKEND",
    tag: "SYS::SERVER",
    accent: "purple",
    skills: [
      { name: "Python" },
      { name: "FastAPI" },
      { name: "Node.js" },
    ],
  },
  {
    id: "database",
    label: "DATABASE",
    tag: "SYS::DATA",
    accent: "blue",
    skills: [
      { name: "Supabase" },
      { name: "PostgreSQL" },
    ],
  },
  {
    id: "tools",
    label: "TOOLS & DEV",
    tag: "SYS::TOOLCHAIN",
    accent: "violet",
    skills: [
      { name: "Git" },
      { name: "GitHub" },
      { name: "VS Code" },
    ],
  },
  {
    id: "ai",
    label: "AI & EXPLORATION",
    tag: "SYS::RESEARCH",
    accent: "teal",
    skills: [
      { name: "AI Integration",          note: "applied" },
      { name: "AI-assisted Development", note: "workflow" },
      { name: "API Integration",         note: "applied" },
    ],
  },
];

/* ─────────────────────────────────────────────────────────────────────────
   ACCENT COLOUR MAPS
   All values are raw CSS colour strings so we stay off Tailwind's
   dynamic-class purge path and keep everything in one place.
───────────────────────────────────────────────────────────────────────── */

type AccentKey = Category["accent"];

const ACCENT: Record<
  AccentKey,
  { border: string; glow: string; chipBorder: string; chipHoverBg: string; chipHoverText: string; dot: string; label: string }
> = {
  cyan: {
    border:        "rgba(0,255,255,0.18)",
    glow:          "rgba(0,255,255,0.07)",
    chipBorder:    "rgba(0,255,255,0.18)",
    chipHoverBg:   "rgba(0,255,255,0.08)",
    chipHoverText: "rgba(0,255,255,0.95)",
    dot:           "rgba(0,255,255,0.75)",
    label:         "rgba(0,255,255,0.45)",
  },
  purple: {
    border:        "rgba(140,80,255,0.22)",
    glow:          "rgba(140,80,255,0.07)",
    chipBorder:    "rgba(140,80,255,0.22)",
    chipHoverBg:   "rgba(140,80,255,0.09)",
    chipHoverText: "rgba(190,140,255,0.95)",
    dot:           "rgba(160,100,255,0.75)",
    label:         "rgba(160,100,255,0.5)",
  },
  blue: {
    border:        "rgba(60,120,255,0.22)",
    glow:          "rgba(60,120,255,0.07)",
    chipBorder:    "rgba(60,120,255,0.22)",
    chipHoverBg:   "rgba(60,120,255,0.09)",
    chipHoverText: "rgba(120,170,255,0.95)",
    dot:           "rgba(80,140,255,0.75)",
    label:         "rgba(80,140,255,0.5)",
  },
  violet: {
    border:        "rgba(180,80,255,0.2)",
    glow:          "rgba(180,80,255,0.06)",
    chipBorder:    "rgba(180,80,255,0.2)",
    chipHoverBg:   "rgba(180,80,255,0.08)",
    chipHoverText: "rgba(210,150,255,0.95)",
    dot:           "rgba(190,100,255,0.75)",
    label:         "rgba(190,100,255,0.5)",
  },
  teal: {
    border:        "rgba(0,220,180,0.2)",
    glow:          "rgba(0,220,180,0.06)",
    chipBorder:    "rgba(0,220,180,0.2)",
    chipHoverBg:   "rgba(0,220,180,0.08)",
    chipHoverText: "rgba(80,240,200,0.95)",
    dot:           "rgba(0,220,180,0.75)",
    label:         "rgba(0,220,180,0.5)",
  },
};

/* ─────────────────────────────────────────────────────────────────────────
   ANIMATION VARIANTS  (same pattern as About section)
───────────────────────────────────────────────────────────────────────── */

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show:   { opacity: 1, y: 0  },
};

const stagger = {
  hidden: {},
  show:   { transition: { staggerChildren: 0.08 } },
};

const chipVariant = {
  hidden: { opacity: 0, scale: 0.9 },
  show:   { opacity: 1, scale: 1   },
};

/* ─────────────────────────────────────────────────────────────────────────
   SKILL CHIP
───────────────────────────────────────────────────────────────────────── */

function SkillChip({
  skill,
  accent,
  index,
}: {
  skill: Skill;
  accent: AccentKey;
  index: number;
}) {
  const shouldReduce = useReducedMotion();
  const a = ACCENT[accent];

  return (
    <motion.div
      variants={chipVariant}
      transition={{ duration: 0.3, ease: "easeOut", delay: shouldReduce ? 0 : index * 0.04 }}
      whileHover={shouldReduce ? {} : { y: -2 }}
      className="group relative flex items-center gap-2 px-3 py-1.5 cursor-default select-none transition-colors duration-200"
      style={{
        border: `1px solid ${a.chipBorder}`,
        fontFamily: "var(--font-geist-mono)",
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget as HTMLElement;
        el.style.background = a.chipHoverBg;
        el.style.borderColor = a.dot;
        el.style.boxShadow = `0 0 10px ${a.glow}, inset 0 0 8px ${a.glow}`;
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget as HTMLElement;
        el.style.background = "";
        el.style.borderColor = a.chipBorder;
        el.style.boxShadow = "";
      }}
    >
      {/* Accent dot */}
      <span
        className="w-1 h-1 rounded-full shrink-0 transition-all duration-200 group-hover:scale-125"
        style={{ background: a.dot, boxShadow: `0 0 4px ${a.dot}` }}
      />
      {/* Skill name */}
      <span
        className="text-[11px] tracking-wide leading-none transition-colors duration-200"
        style={{ color: "rgba(200,210,230,0.8)" }}
        onMouseEnter={(e) =>
          ((e.currentTarget as HTMLElement).style.color = a.chipHoverText)
        }
        onMouseLeave={(e) =>
          ((e.currentTarget as HTMLElement).style.color = "rgba(200,210,230,0.8)")
        }
      >
        {skill.name}
      </span>
      {/* Optional sub-note */}
      {skill.note && (
        <span
          className="text-[8px] tracking-[0.2em] uppercase leading-none"
          style={{ color: a.label }}
        >
          {skill.note}
        </span>
      )}
    </motion.div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────
   CATEGORY PANEL
───────────────────────────────────────────────────────────────────────── */

function CategoryPanel({ category }: { category: Category }) {
  const shouldReduce = useReducedMotion();
  const a = ACCENT[category.accent];

  return (
    <motion.div
      variants={fadeUp}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      className="relative overflow-hidden"
      style={{
        border: `1px solid ${a.border}`,
        background: "rgba(255,255,255,0.016)",
      }}
    >
      {/* Inner glow at top edge */}
      <div
        aria-hidden
        className="absolute top-0 left-0 right-0 h-16 pointer-events-none"
        style={{
          background: `linear-gradient(to bottom, ${a.glow}, transparent)`,
        }}
      />

      {/* Panel header */}
      <div
        className="relative flex items-center justify-between px-4 py-3 border-b"
        style={{ borderColor: a.border }}
      >
        {/* Category label */}
        <div className="flex items-center gap-2.5">
          <span
            className="w-1.5 h-1.5 rounded-full shrink-0"
            style={{ background: a.dot, boxShadow: `0 0 6px ${a.dot}` }}
          />
          <span
            className="text-[10px] tracking-[0.3em] font-mono font-medium uppercase"
            style={{ color: a.label }}
          >
            {category.label}
          </span>
        </div>
        {/* System tag */}
        <span
          className="text-[8px] tracking-[0.2em] font-mono uppercase"
          style={{ color: "rgba(255,255,255,0.12)" }}
        >
          {category.tag}
        </span>
      </div>

      {/* Skill chips */}
      <motion.div
        className="relative z-10 flex flex-wrap gap-2 p-4"
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-50px" }}
      >
        {category.skills.map((skill, i) => (
          <SkillChip
            key={skill.name}
            skill={skill}
            accent={category.accent}
            index={i}
          />
        ))}
      </motion.div>

      {/* Count badge bottom-right */}
      <div className="px-4 pb-3 flex justify-end">
        <span
          className="text-[8px] tracking-[0.25em] font-mono"
          style={{ color: "rgba(255,255,255,0.1)" }}
        >
          {category.skills.length.toString().padStart(2, "0")}&nbsp;MODULES
        </span>
      </div>

      {/* Animated corner tick — top-right */}
      {!shouldReduce && (
        <motion.div
          aria-hidden
          className="absolute top-0 right-0 w-3 h-3 pointer-events-none"
          style={{
            borderTop: `1px solid ${a.dot}`,
            borderRight: `1px solid ${a.dot}`,
          }}
          animate={{ opacity: [0.3, 0.9, 0.3] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
        />
      )}
    </motion.div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────
   MAIN SKILLS SECTION
───────────────────────────────────────────────────────────────────────── */

export default function SkillsSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const shouldReduce = useReducedMotion();

  const animateState = shouldReduce || isInView ? "show" : "hidden";

  return (
    <section
      id="skills"
      ref={ref}
      className="relative w-full overflow-hidden bg-black"
      style={{ fontFamily: "var(--font-geist-sans)" }}
    >
      {/* ── Ambient glows ── */}
      <div
        aria-hidden
        className="absolute top-0 right-0 w-[700px] h-[500px] pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 90% 10%, rgba(80,0,200,0.1) 0%, transparent 60%)",
        }}
      />
      <div
        aria-hidden
        className="absolute bottom-0 left-0 w-[500px] h-[400px] pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 10% 90%, rgba(0,180,255,0.07) 0%, transparent 60%)",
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
      <div className="relative z-10 max-w-6xl mx-auto px-6 sm:px-10 lg:px-16 py-24 lg:py-32">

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
            style={{
              background:
                "linear-gradient(90deg, rgba(0,255,255,0.7), transparent)",
            }}
          />
          <span
            className="text-[10px] tracking-[0.35em] font-mono uppercase"
            style={{ color: "rgba(0,255,255,0.55)" }}
          >
            03 / TECHNICAL ARSENAL
          </span>
        </motion.div>

        {/* Heading */}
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
            Tools of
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
              the trade.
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
        </motion.div>

        {/* ── Category panels grid ──
            Layout strategy:
            • Mobile:  1 col
            • md:      2 cols
            • lg:      3 cols, with the two smaller categories (database, tools)
                       sharing a column via a nested sub-grid                    */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 items-start"
          initial="hidden"
          animate={animateState}
          variants={stagger}
        >
          {/* Frontend — spans 1 col on all sizes (largest panel) */}
          <CategoryPanel category={CATEGORIES[0]} />

          {/* Backend */}
          <CategoryPanel category={CATEGORIES[1]} />

          {/* Database + Tools stacked in the third column on lg */}
          <div className="flex flex-col gap-5 md:col-span-2 lg:col-span-1">
            <CategoryPanel category={CATEGORIES[2]} />
            <CategoryPanel category={CATEGORIES[3]} />
          </div>

          {/* AI & Exploration — full width on mobile/md, spans 3 on lg */}
          <div className="md:col-span-2 lg:col-span-3">
            <CategoryPanel category={CATEGORIES[4]} />
          </div>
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
            <div
              className="h-px w-8"
              style={{ background: "rgba(0,255,255,0.3)" }}
            />
            <span
              className="text-[9px] tracking-[0.3em] font-mono uppercase"
              style={{ color: "rgba(0,255,255,0.3)" }}
            >
              {CATEGORIES.reduce((n, c) => n + c.skills.length, 0)}&nbsp;TECHNOLOGIES LOADED
            </span>
          </div>
          <span
            className="text-[9px] tracking-[0.25em] font-mono hidden sm:block"
            style={{ color: "rgba(255,255,255,0.1)" }}
          >
            SYS::ARSENAL_v1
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
