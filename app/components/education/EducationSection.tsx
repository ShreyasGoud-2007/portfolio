"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

/* ─────────────────────────────────────────────────────────────────────────
   DATA
   Only confirmed details are populated. Fields left as null will not
   render, keeping the layout clean until real data is added.
───────────────────────────────────────────────────────────────────────── */

interface EducationEntry {
  id: string;
  index: string;
  institution: string;
  institutionShort: string;
  degree: string | null;
  branch: string | null;
  period: string | null;
  status: "CURRENT" | "COMPLETED" | null;
  description: string | null;
}

const EDUCATION: EducationEntry[] = [
  {
    id: "mlrit",
    index: "EDU.01",
    institution: "MLR Institute of Technology",
    institutionShort: "MLRIT",
    degree: "Bachelor of Engineering",
    branch: "Computer Science & Engineering",
    period: null,
    status: "CURRENT",
    description:
      "Pursuing an undergraduate engineering degree with a focus on software development, computer science fundamentals, and emerging technologies.",
  },
];

/* ─────────────────────────────────────────────────────────────────────────
   ANIMATION VARIANTS — matches the established portfolio pattern exactly
───────────────────────────────────────────────────────────────────────── */

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  show:   { opacity: 1, y: 0  },
};

const stagger = {
  hidden: {},
  show:   { transition: { staggerChildren: 0.12 } },
};

const slideIn = {
  hidden: { opacity: 0, x: -18 },
  show:   { opacity: 1, x: 0   },
};

/* ─────────────────────────────────────────────────────────────────────────
   TIMELINE NODE — the glowing dot on the vertical spine
───────────────────────────────────────────────────────────────────────── */

function TimelineNode({
  active,
  delay,
}: {
  active: boolean;
  delay: number;
}) {
  const shouldReduce = useReducedMotion();

  return (
    <div className="relative flex items-center justify-center w-5 h-5 shrink-0 mt-1">
      {/* Ping ring — only on active/current node */}
      {active && !shouldReduce && (
        <motion.span
          className="absolute inline-flex w-full h-full rounded-full"
          style={{ background: "rgba(0,255,255,0.18)" }}
          animate={{ scale: [1, 1.9], opacity: [0.5, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut", delay }}
        />
      )}
      {/* Outer ring */}
      <span
        className="absolute w-4 h-4 rounded-full border"
        style={{
          borderColor: active ? "rgba(0,255,255,0.5)" : "rgba(255,255,255,0.1)",
          background: active ? "rgba(0,255,255,0.06)" : "transparent",
        }}
      />
      {/* Inner dot */}
      <span
        className="relative w-1.5 h-1.5 rounded-full"
        style={{
          background: active ? "rgba(0,255,255,0.9)" : "rgba(255,255,255,0.2)",
          boxShadow: active ? "0 0 6px rgba(0,255,255,0.8), 0 0 12px rgba(0,255,255,0.3)" : "none",
        }}
      />
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────
   EDUCATION CARD — primary (populated) variant
───────────────────────────────────────────────────────────────────────── */

function PrimaryCard({ entry }: { entry: EducationEntry }) {
  const shouldReduce = useReducedMotion();

  return (
    <motion.div
      variants={slideIn}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="relative flex-1"
    >
      {/* Outer glow halo */}
      <div
        aria-hidden
        className="absolute -inset-px pointer-events-none"
        style={{
          boxShadow:
            "0 0 40px rgba(0,255,255,0.05), 0 0 1px rgba(0,255,255,0.18)",
        }}
      />

      {/* Card shell */}
      <div
        className="relative overflow-hidden"
        style={{
          border: "1px solid rgba(0,255,255,0.18)",
          background: "rgba(255,255,255,0.016)",
        }}
      >
        {/* Top-edge colour wash */}
        <div
          aria-hidden
          className="absolute top-0 left-0 right-0 h-20 pointer-events-none"
          style={{
            background:
              "linear-gradient(to bottom, rgba(0,255,255,0.055), transparent)",
          }}
        />

        {/* Title bar */}
        <div
          className="relative flex items-center justify-between px-4 py-2.5 border-b"
          style={{
            borderColor: "rgba(0,255,255,0.1)",
            background: "rgba(0,255,255,0.025)",
          }}
        >
          <div className="flex items-center gap-2">
            {/* Traffic-light dots — purely decorative */}
            <div className="flex gap-1.5">
              {[
                "rgba(255,80,80,0.5)",
                "rgba(255,180,0,0.5)",
                "rgba(0,255,180,0.5)",
              ].map((c, i) => (
                <div
                  key={i}
                  className="w-2 h-2 rounded-full"
                  style={{ background: c }}
                />
              ))}
            </div>
            <span
              className="text-[9px] tracking-[0.25em] uppercase ml-1 font-mono"
              style={{ color: "rgba(0,255,255,0.4)" }}
            >
              {entry.institutionShort.toLowerCase()}.sys
            </span>
          </div>

          {/* Status badge */}
          {entry.status && (
            <div className="flex items-center gap-1.5">
              {!shouldReduce && (
                <motion.div
                  className="w-1.5 h-1.5 rounded-full"
                  style={{ background: "rgba(0,255,255,0.75)" }}
                  animate={{ opacity: [0.4, 1, 0.4] }}
                  transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
                />
              )}
              {shouldReduce && (
                <div
                  className="w-1.5 h-1.5 rounded-full"
                  style={{ background: "rgba(0,255,255,0.75)" }}
                />
              )}
              <span
                className="text-[9px] tracking-widest uppercase font-mono"
                style={{ color: "rgba(0,255,255,0.5)" }}
              >
                {entry.status}
              </span>
            </div>
          )}
        </div>

        {/* Body */}
        <div className="relative z-10 px-5 py-5 space-y-4">
          {/* Institution */}
          <div>
            <p
              className="text-[9px] tracking-[0.3em] font-mono uppercase mb-1.5"
              style={{ color: "rgba(0,255,255,0.38)" }}
            >
              {entry.index} · INSTITUTION
            </p>
            <h3
              className="text-lg sm:text-xl font-bold tracking-tight text-white leading-tight"
              style={{
                textShadow:
                  "0 0 30px rgba(0,255,255,0.15), 0 0 60px rgba(0,255,255,0.05)",
              }}
            >
              {entry.institution}
            </h3>
          </div>

          {/* Degree + branch */}
          {(entry.degree || entry.branch) && (
            <div className="space-y-1.5">
              {entry.degree && (
                <div className="flex items-start gap-3">
                  <span
                    className="text-[8px] tracking-[0.28em] uppercase font-mono shrink-0 pt-0.5 w-16"
                    style={{ color: "rgba(0,255,255,0.32)" }}
                  >
                    DEGREE
                  </span>
                  <span
                    className="w-px self-stretch shrink-0"
                    style={{ background: "rgba(0,255,255,0.1)" }}
                  />
                  <span
                    className="text-[13px] font-mono"
                    style={{ color: "rgba(220,230,255,0.82)" }}
                  >
                    {entry.degree}
                  </span>
                </div>
              )}
              {entry.branch && (
                <div className="flex items-start gap-3">
                  <span
                    className="text-[8px] tracking-[0.28em] uppercase font-mono shrink-0 pt-0.5 w-16"
                    style={{ color: "rgba(0,255,255,0.32)" }}
                  >
                    BRANCH
                  </span>
                  <span
                    className="w-px self-stretch shrink-0"
                    style={{ background: "rgba(0,255,255,0.1)" }}
                  />
                  <span
                    className="text-[13px] font-mono"
                    style={{ color: "rgba(220,230,255,0.82)" }}
                  >
                    {entry.branch}
                  </span>
                </div>
              )}
              {entry.period && (
                <div className="flex items-start gap-3">
                  <span
                    className="text-[8px] tracking-[0.28em] uppercase font-mono shrink-0 pt-0.5 w-16"
                    style={{ color: "rgba(0,255,255,0.32)" }}
                  >
                    PERIOD
                  </span>
                  <span
                    className="w-px self-stretch shrink-0"
                    style={{ background: "rgba(0,255,255,0.1)" }}
                  />
                  <span
                    className="text-[13px] font-mono"
                    style={{ color: "rgba(220,230,255,0.82)" }}
                  >
                    {entry.period}
                  </span>
                </div>
              )}
            </div>
          )}

          {/* Description */}
          {entry.description && (
            <p
              className="text-sm leading-relaxed max-w-lg"
              style={{ color: "rgba(161,161,170,0.82)" }}
            >
              {entry.description}
            </p>
          )}
        </div>

        {/* Footer */}
        <div
          className="px-5 py-2.5 border-t flex items-center justify-between"
          style={{
            borderColor: "rgba(0,255,255,0.08)",
            background: "rgba(0,255,255,0.015)",
          }}
        >
          <span
            className="text-[8px] tracking-[0.3em] uppercase font-mono"
            style={{ color: "rgba(0,255,255,0.2)" }}
          >
            SYS::ACADEMIC_RECORD
          </span>
          <span
            className="text-[8px] tracking-[0.2em] font-mono"
            style={{ color: "rgba(0,255,255,0.15)" }}
          >
            ENROLLED
          </span>
        </div>

        {/* Animated scan line */}
        {!shouldReduce && (
          <motion.div
            aria-hidden
            className="absolute left-0 right-0 h-px pointer-events-none"
            style={{
              background:
                "linear-gradient(90deg, transparent, rgba(0,255,255,0.1) 40%, rgba(0,255,255,0.2) 50%, rgba(0,255,255,0.1) 60%, transparent)",
            }}
            animate={{ top: ["0%", "100%"] }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "linear",
              repeatDelay: 4,
            }}
          />
        )}
      </div>

      {/* Corner bracket decorations */}
      {[
        "top-[-5px] left-[-5px] border-t border-l",
        "top-[-5px] right-[-5px] border-t border-r",
        "bottom-[-5px] left-[-5px] border-b border-l",
        "bottom-[-5px] right-[-5px] border-b border-r",
      ].map((cls, i) => (
        <span
          key={i}
          aria-hidden
          className={`absolute w-3 h-3 pointer-events-none ${cls}`}
          style={{ borderColor: "rgba(0,255,255,0.28)" }}
        />
      ))}
    </motion.div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────
   TIMELINE ROW — node + connector + card
───────────────────────────────────────────────────────────────────────── */

function TimelineRow({
  entry,
  isLast,
  nodeDelay,
}: {
  entry: EducationEntry;
  isLast: boolean;
  nodeDelay: number;
}) {
  return (
    <div className="flex gap-5 sm:gap-8">
      {/* Left spine: node + vertical connector */}
      <div className="flex flex-col items-center">
        <TimelineNode active={entry.status === "CURRENT"} delay={nodeDelay} />
        {!isLast && (
          <div
            className="flex-1 w-px mt-2"
            style={{
              background:
                "linear-gradient(to bottom, rgba(0,255,255,0.18) 0%, rgba(140,80,255,0.1) 60%, transparent 100%)",
              minHeight: 32,
            }}
          />
        )}
      </div>

      {/* Card */}
      <div className="flex-1 pb-10 last:pb-0">
        <PrimaryCard entry={entry} />
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────
   MAIN EDUCATION SECTION
───────────────────────────────────────────────────────────────────────── */

export default function EducationSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const shouldReduce = useReducedMotion();

  const animateState = shouldReduce || isInView ? "show" : "hidden";

  return (
    <section
      id="education"
      ref={ref}
      className="relative w-full overflow-hidden bg-black"
      style={{ fontFamily: "var(--font-geist-sans)" }}
    >
      {/* ── Ambient glows ── */}
      <div
        aria-hidden
        className="absolute top-0 right-0 w-[600px] h-[500px] pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 85% 15%, rgba(60,0,180,0.1) 0%, transparent 60%)",
        }}
      />
      <div
        aria-hidden
        className="absolute bottom-0 left-0 w-[500px] h-[400px] pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 15% 85%, rgba(0,180,255,0.07) 0%, transparent 60%)",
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
            04 / EDUCATION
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
            Academic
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
              trajectory.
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

        {/* ── Timeline ── */}
        <motion.div
          className="max-w-2xl"
          initial="hidden"
          animate={animateState}
          variants={stagger}
        >
          {EDUCATION.map((entry, i) => (
            <TimelineRow
              key={entry.id}
              entry={entry}
              isLast={i === EDUCATION.length - 1}
              nodeDelay={i * 0.15}
            />
          ))}
        </motion.div>

        {/* ── Bottom status strip ── */}
        <motion.div
          className="mt-14 flex items-center justify-between"
          initial="hidden"
          animate={animateState}
          variants={fadeUp}
          transition={{ duration: 0.5, delay: shouldReduce ? 0 : 0.5 }}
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
              {EDUCATION.filter((e) => e.status === "CURRENT").length > 0
                ? "1 ACTIVE ENROLLMENT"
                : "RECORDS LOADED"}
            </span>
          </div>
          <span
            className="text-[9px] tracking-[0.25em] font-mono hidden sm:block"
            style={{ color: "rgba(255,255,255,0.1)" }}
          >
            SYS::EDUCATION_v1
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
