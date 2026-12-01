"use client";

import { useRef } from "react";
import {
  motion,
  useInView,
  useReducedMotion,
} from "framer-motion";
import { HERO_CONTENT } from "../hero/types";

/* ─────────────────────────────────────────────────────────────────────────
   CONSTANTS
───────────────────────────────────────────────────────────────────────── */

const ABOUT_PARAGRAPHS = [
  "I'm a developer who enjoys building digital products, exploring emerging technologies, and turning ideas into practical solutions.",
  "I work across frontend and backend development, experimenting with different tools and technologies to create applications that are useful, intuitive, and visually engaging.",
  "I'm also interested in Artificial Intelligence and how it can be integrated into real-world products to solve meaningful problems.",
];

const PROFILE_FIELDS: { label: string; value: string }[] = [
  { label: "NAME",     value: HERO_CONTENT.name },
  { label: "ROLE",     value: HERO_CONTENT.role },
  { label: "INTEREST", value: "AI & EMERGING TECH" },
  { label: "STATUS",   value: "ALWAYS LEARNING" },
];

/* ─────────────────────────────────────────────────────────────────────────
   ANIMATION VARIANTS
   Single shared set so the section feels consistent.
───────────────────────────────────────────────────────────────────────── */
const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  show:   { opacity: 1, y: 0  },
};

const stagger = {
  hidden: {},
  show:   { transition: { staggerChildren: 0.1 } },
};

/* ─────────────────────────────────────────────────────────────────────────
   SECTION DIVIDER LINE  (reused aesthetic from NeonGrid accent lines)
───────────────────────────────────────────────────────────────────────── */
function AccentLine() {
  return (
    <div className="flex items-center gap-3 mt-6 mb-10">
      <div
        className="h-px flex-1 max-w-[200px]"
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
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────
   PROFILE CARD  — terminal / system-interface aesthetic
───────────────────────────────────────────────────────────────────────── */
function ProfileCard() {
  const shouldReduce = useReducedMotion();

  return (
    <motion.div
      variants={fadeUp}
      className="relative w-full"
      style={{ fontFamily: "var(--font-geist-mono)" }}
    >
      {/* Outer glow halo */}
      <div
        aria-hidden
        className="absolute -inset-px rounded-none pointer-events-none"
        style={{
          boxShadow:
            "0 0 40px rgba(0,255,255,0.05), 0 0 1px rgba(0,255,255,0.15)",
        }}
      />

      {/* Card shell */}
      <div
        className="relative border overflow-hidden"
        style={{ borderColor: "rgba(0,255,255,0.14)" }}
      >
        {/* Title bar */}
        <div
          className="flex items-center justify-between px-4 py-2.5 border-b"
          style={{
            borderColor: "rgba(0,255,255,0.1)",
            background: "rgba(0,255,255,0.03)",
          }}
        >
          <div className="flex items-center gap-2">
            {/* Traffic-light dots — purely decorative, terminal metaphor */}
            <div className="flex gap-1.5">
              {["rgba(255,80,80,0.5)", "rgba(255,180,0,0.5)", "rgba(0,255,180,0.5)"].map(
                (c, i) => (
                  <div
                    key={i}
                    className="w-2 h-2 rounded-full"
                    style={{ background: c }}
                  />
                )
              )}
            </div>
            <span
              className="text-[9px] tracking-[0.25em] uppercase ml-1"
              style={{ color: "rgba(0,255,255,0.35)" }}
            >
              identity.sys
            </span>
          </div>
          {/* Pulsing status indicator */}
          <div className="flex items-center gap-1.5">
            <motion.div
              className="w-1.5 h-1.5 rounded-full"
              style={{ background: "rgba(0,255,255,0.7)" }}
              animate={shouldReduce ? {} : { opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            />
            <span
              className="text-[9px] tracking-widest uppercase"
              style={{ color: "rgba(0,255,255,0.4)" }}
            >
              ACTIVE
            </span>
          </div>
        </div>

        {/* Field rows */}
        <div className="px-4 py-4 space-y-0 divide-y"
          style={{ divideColor: "rgba(0,255,255,0.06)" } as React.CSSProperties}
        >
          {PROFILE_FIELDS.map(({ label, value }, i) => (
            <motion.div
              key={label}
              className="flex items-start gap-3 py-3"
              initial={{ opacity: 0, x: 12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                delay: shouldReduce ? 0 : 0.5 + i * 0.09,
                duration: 0.45,
                ease: "easeOut",
              }}
            >
              <span
                className="text-[9px] tracking-[0.28em] uppercase pt-0.5 shrink-0 w-20"
                style={{ color: "rgba(0,255,255,0.38)" }}
              >
                {label}
              </span>
              <span
                className="w-px self-stretch shrink-0"
                style={{ background: "rgba(0,255,255,0.12)" }}
              />
              <span
                className="text-[12px] tracking-wide leading-snug"
                style={{ color: "rgba(220,230,255,0.82)" }}
              >
                {value}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Footer bar */}
        <div
          className="px-4 py-2.5 border-t flex items-center justify-between"
          style={{
            borderColor: "rgba(0,255,255,0.08)",
            background: "rgba(0,255,255,0.02)",
          }}
        >
          <span
            className="text-[8px] tracking-[0.3em] uppercase"
            style={{ color: "rgba(0,255,255,0.22)" }}
          >
            SYS::PROFILE_v1
          </span>
          <span
            className="text-[8px] tracking-[0.2em]"
            style={{ color: "rgba(0,255,255,0.18)" }}
          >
            VERIFIED
          </span>
        </div>
      </div>

      {/* Decorative corner brackets outside the card */}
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
          style={{ borderColor: "rgba(0,255,255,0.3)" }}
        />
      ))}

      {/* Subtle animated scan line across the card */}
      {!shouldReduce && (
        <motion.div
          aria-hidden
          className="absolute left-0 right-0 h-px pointer-events-none"
          style={{
            background:
              "linear-gradient(90deg, transparent, rgba(0,255,255,0.12) 40%, rgba(0,255,255,0.22) 50%, rgba(0,255,255,0.12) 60%, transparent)",
          }}
          animate={{ top: ["0%", "100%"] }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "linear",
            repeatDelay: 3,
          }}
        />
      )}
    </motion.div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────
   MAIN ABOUT SECTION
───────────────────────────────────────────────────────────────────────── */
export default function AboutSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const shouldReduce = useReducedMotion();

  const animate = shouldReduce || isInView ? "show" : "hidden";

  return (
    <section
      id="about"
      ref={ref}
      className="relative w-full overflow-hidden bg-black"
      style={{ fontFamily: "var(--font-geist-sans)" }}
    >
      {/* ── Ambient background glows — mirrors hero palette ── */}
      <div
        aria-hidden
        className="absolute top-0 left-0 w-[600px] h-[600px] pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 10% 20%, rgba(60,0,180,0.1) 0%, transparent 60%)",
        }}
      />
      <div
        aria-hidden
        className="absolute bottom-0 right-0 w-[500px] h-[500px] pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 80% 80%, rgba(0,180,255,0.07) 0%, transparent 60%)",
        }}
      />

      {/* ── Top separator — thin cyan rule ── */}
      <div
        className="w-full h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, rgba(0,255,255,0.15) 30%, rgba(0,255,255,0.3) 50%, rgba(0,255,255,0.15) 70%, transparent 100%)",
        }}
      />

      {/* ── Main content ── */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 sm:px-10 lg:px-16 py-24 lg:py-32">

        {/* Section label */}
        <motion.div
          className="flex items-center gap-3 mb-12"
          initial="hidden"
          animate={animate}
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
            02 / ABOUT ME
          </span>
        </motion.div>

        {/* ── Two-column grid ── */}
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-start"
          initial="hidden"
          animate={animate}
          variants={stagger}
        >

          {/* ── LEFT: text content ── */}
          <div>
            {/* Heading */}
            <motion.h2
              variants={fadeUp}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="text-4xl sm:text-5xl lg:text-[3.25rem] font-black tracking-tight leading-[1.08] text-white"
              style={{
                textShadow: "0 0 60px rgba(0,255,255,0.1)",
              }}
            >
              Beyond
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
                the code.
              </span>
            </motion.h2>

            <AccentLine />

            {/* Body paragraphs */}
            <motion.div
              variants={stagger}
              className="space-y-5"
            >
              {ABOUT_PARAGRAPHS.map((para, i) => (
                <motion.p
                  key={i}
                  variants={fadeUp}
                  transition={{ duration: 0.55, ease: "easeOut" }}
                  className="text-sm sm:text-[15px] leading-[1.85] max-w-xl"
                  style={{ color: "rgba(161,161,170,0.88)" }}
                >
                  {para}
                </motion.p>
              ))}
            </motion.div>

            {/* Highlighted statement */}
            <motion.div
              variants={fadeUp}
              transition={{ duration: 0.5 }}
              className="mt-10 flex items-center gap-3"
            >
              <div
                className="h-px w-5 shrink-0"
                style={{ background: "rgba(0,255,255,0.4)" }}
              />
              <span
                className="text-[10px] sm:text-[11px] tracking-[0.3em] font-mono uppercase"
                style={{ color: "rgba(0,255,255,0.5)" }}
              >
                BUILDING&nbsp;•&nbsp;EXPERIMENTING&nbsp;•&nbsp;LEARNING
              </span>
            </motion.div>
          </div>

          {/* ── RIGHT: profile card ── */}
          <ProfileCard />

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
