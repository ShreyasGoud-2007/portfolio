"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Mail, ChevronDown, ExternalLink, Download } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./SocialIcons";
import { HERO_CONTENT } from "./types";
import GeometricCenterpiece from "./GeometricCenterpiece";

/* ─────────────────────────────────────────────────────────────────────────
   PERSPECTIVE GRID
   Animated floor-grid with a horizontal scan beam sweeping top-to-bottom.
───────────────────────────────────────────────────────────────────────── */
function PerspectiveGrid() {
  const shouldReduce = useReducedMotion();

  return (
    <div
      className="absolute inset-0 overflow-hidden pointer-events-none"
      aria-hidden
    >
      {/* Static base grid */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `
            linear-gradient(rgba(0,255,255,0.08) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,255,255,0.08) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
          transform: "perspective(600px) rotateX(20deg) scaleY(1.4)",
          transformOrigin: "50% 100%",
          maskImage:
            "linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.3) 50%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.3) 50%, transparent 100%)",
        }}
      />

      {/* Scroll-forward animation layer */}
      {!shouldReduce && (
        <motion.div
          className="absolute inset-0"
          style={{
            backgroundImage: `linear-gradient(rgba(0,255,255,0.05) 1px, transparent 1px)`,
            backgroundSize: "60px 120px",
            transform: "perspective(600px) rotateX(20deg) scaleY(1.4)",
            transformOrigin: "50% 100%",
            maskImage:
              "linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 55%)",
            WebkitMaskImage:
              "linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 55%)",
          }}
          animate={{ backgroundPositionY: ["0px", "120px"] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: "linear" }}
        />
      )}

      {/* Horizontal scan beam — sweeps downward slowly */}
      {!shouldReduce && (
        <motion.div
          className="absolute left-0 right-0 h-[2px] pointer-events-none"
          style={{
            background:
              "linear-gradient(90deg, transparent 0%, rgba(0,255,255,0.18) 20%, rgba(0,255,255,0.45) 50%, rgba(0,255,255,0.18) 80%, transparent 100%)",
            boxShadow: "0 0 18px 2px rgba(0,255,255,0.2)",
          }}
          initial={{ top: "0%" }}
          animate={{ top: ["0%", "100%"] }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "linear",
            repeatDelay: 2,
          }}
        />
      )}

      {/* Bottom horizon glow */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[900px] h-[280px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 50% 100%, rgba(0,255,255,0.18) 0%, transparent 68%)",
        }}
      />
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────
   SCANLINES
───────────────────────────────────────────────────────────────────────── */
function Scanlines() {
  return (
    <div
      className="absolute inset-0 pointer-events-none opacity-[0.025]"
      style={{
        backgroundImage:
          "repeating-linear-gradient(0deg, rgba(0,0,0,0.6) 0px, rgba(0,0,0,0.6) 1px, transparent 1px, transparent 3px)",
        backgroundSize: "100% 3px",
      }}
      aria-hidden
    />
  );
}

/* ─────────────────────────────────────────────────────────────────────────
   HUD INDICATOR  — with pulsing dot and corner-bracket frame
───────────────────────────────────────────────────────────────────────── */
function HudIndicator({
  label,
  value,
  x,
  y,
  delay = 0,
  align = "left",
}: {
  label: string;
  value: string;
  x: string;
  y: string;
  delay?: number;
  align?: "left" | "right";
}) {
  const shouldReduce = useReducedMotion();

  return (
    <motion.div
      className="absolute hidden lg:block pointer-events-none"
      style={{
        left: align === "left" ? x : undefined,
        right: align === "right" ? x : undefined,
        top: y,
      }}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.7, ease: "easeOut" }}
    >
      {/* Corner bracket frame */}
      <div className="relative px-3 py-2.5" style={{ minWidth: 110 }}>
        {/* TL bracket */}
        <span
          className="absolute top-0 left-0 w-2.5 h-2.5"
          style={{
            borderTop: "1px solid rgba(0,255,255,0.35)",
            borderLeft: "1px solid rgba(0,255,255,0.35)",
          }}
        />
        {/* BR bracket */}
        <span
          className="absolute bottom-0 right-0 w-2.5 h-2.5"
          style={{
            borderBottom: "1px solid rgba(0,255,255,0.35)",
            borderRight: "1px solid rgba(0,255,255,0.35)",
          }}
        />

        {/* Label */}
        <span
          className="block text-[8px] tracking-[0.3em] font-mono uppercase mb-1"
          style={{ color: "rgba(0,255,255,0.4)" }}
        >
          {label}
        </span>

        {/* Value row */}
        <div className="flex items-center gap-1.5">
          {/* Pulsing status dot */}
          <span className="relative flex h-1.5 w-1.5 shrink-0">
            {/* Ping ring */}
            {!shouldReduce && (
              <motion.span
                className="absolute inline-flex h-full w-full rounded-full"
                style={{ background: "rgba(0,255,255,0.4)" }}
                animate={{ scale: [1, 2.2], opacity: [0.6, 0] }}
                transition={{
                  duration: 1.6,
                  repeat: Infinity,
                  ease: "easeOut",
                  delay,
                }}
              />
            )}
            <span
              className="relative inline-flex rounded-full h-1.5 w-1.5"
              style={{
                background: "rgba(0,255,255,0.9)",
                boxShadow: "0 0 5px rgba(0,255,255,0.8)",
              }}
            />
          </span>

          <span
            className="text-[11px] tracking-widest font-mono"
            style={{ color: "rgba(0,255,255,0.75)" }}
          >
            {value}
          </span>
        </div>

        {/* Animated underline */}
        {!shouldReduce && (
          <motion.div
            className="mt-1.5 h-px"
            style={{
              background:
                "linear-gradient(90deg, rgba(0,255,255,0.4), transparent)",
              transformOrigin: "left",
            }}
            animate={{ scaleX: [0.5, 1, 0.5], opacity: [0.4, 0.8, 0.4] }}
            transition={{
              duration: 2.8,
              repeat: Infinity,
              ease: "easeInOut",
              delay,
            }}
          />
        )}
      </div>
    </motion.div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────
   GLITCH NAME
───────────────────────────────────────────────────────────────────────── */
function GlitchName({ name }: { name: string }) {
  const shouldReduce = useReducedMotion();
  const [glitching, setGlitching] = useState(false);

  useEffect(() => {
    if (shouldReduce) return;
    const schedule = (): ReturnType<typeof setTimeout> => {
      const wait = 4000 + Math.random() * 7000;
      return setTimeout(() => {
        setGlitching(true);
        setTimeout(() => setGlitching(false), 380);
        schedule();
      }, wait);
    };
    const t = schedule();
    return () => clearTimeout(t);
  }, [shouldReduce]);

  const sharedClass =
    "font-sans text-4xl sm:text-5xl lg:text-[3.25rem] xl:text-[4.25rem] font-black tracking-[-0.03em] leading-none";

  return (
    <div className="relative select-none" aria-label={name}>
      <h1
        className={`${sharedClass} text-white`}
        style={{
          textShadow:
            "0 0 40px rgba(0,255,255,0.28), 0 0 80px rgba(0,255,255,0.08)",
        }}
      >
        {name}
      </h1>

      {/* Glitch slice layers */}
      {glitching && !shouldReduce && (
        <>
          <span
            aria-hidden
            className={`absolute inset-0 ${sharedClass} text-cyan-400 mix-blend-screen`}
            style={{
              clipPath: "polygon(0 15%, 100% 15%, 100% 38%, 0 38%)",
              transform: "translateX(-4px) skewX(-1deg)",
            }}
          >
            {name}
          </span>
          <span
            aria-hidden
            className={`absolute inset-0 ${sharedClass} text-purple-400 mix-blend-screen`}
            style={{
              clipPath: "polygon(0 52%, 100% 52%, 100% 73%, 0 73%)",
              transform: "translateX(4px) skewX(1deg)",
            }}
          >
            {name}
          </span>
        </>
      )}
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────
   MAIN NEONGRID COMPONENT
───────────────────────────────────────────────────────────────────────── */
export default function NeonGrid() {
  const shouldReduce = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={containerRef}
      className="relative w-full min-h-screen bg-black overflow-hidden flex flex-col"
      style={{ fontFamily: "var(--font-geist-sans)" }}
    >
      {/* ── Background layers ── */}
      <PerspectiveGrid />
      <Scanlines />

      {/* Ambient purple glow — top-right, behind the centerpiece */}
      <div
        aria-hidden
        className="absolute top-[-8%] right-[-4%] w-[640px] h-[640px] pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 70% 25%, rgba(110,20,255,0.14) 0%, transparent 60%)",
        }}
      />
      {/* Cyan accent glow — mid-right, halos the sphere */}
      <div
        aria-hidden
        className="absolute top-[15%] right-[0%] w-[520px] h-[520px] pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 80% 50%, rgba(0,255,255,0.06) 0%, transparent 55%)",
        }}
      />
      {/* Blue glow — left edge */}
      <div
        aria-hidden
        className="absolute top-1/4 -left-32 w-[400px] h-[400px] pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(0,80,200,0.12) 0%, transparent 70%)",
        }}
      />

      {/* ── Top navigation bar ── */}
      <motion.header
        className="relative z-10 flex items-center justify-between px-6 sm:px-10 pt-6 pb-4"
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        {/* Logo mark */}
        <div className="flex items-center gap-2.5">
          <div className="relative w-5 h-5 border border-cyan-500/50 flex items-center justify-center">
            <div
              className="w-2 h-2 bg-cyan-400"
              style={{ boxShadow: "0 0 7px rgba(0,255,255,0.9)" }}
            />
            {/* animated corner tick */}
            {!shouldReduce && (
              <motion.div
                className="absolute -top-px -right-px w-1.5 h-1.5"
                style={{
                  borderTop: "1px solid rgba(0,255,255,0.7)",
                  borderRight: "1px solid rgba(0,255,255,0.7)",
                }}
                animate={{ opacity: [0.4, 1, 0.4] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            )}
          </div>
          <span className="text-[10px] tracking-[0.3em] text-cyan-500/70 font-mono">
            SYS::PORTFOLIO
          </span>
        </div>

        {/* Top-right status strip */}
        <div className="hidden sm:flex items-center gap-5 text-[10px] tracking-[0.2em] font-mono">
          <span style={{ color: "rgba(0,255,255,0.35)" }}>V_2024.1</span>
          <span
            className="w-px h-3"
            style={{ background: "rgba(0,255,255,0.2)" }}
          />
          {/* Pulsing ONLINE badge */}
          <div className="flex items-center gap-1.5">
            {!shouldReduce && (
              <motion.div
                className="w-1 h-1 rounded-full"
                style={{ background: "rgba(0,255,255,0.8)" }}
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 1.4, repeat: Infinity }}
              />
            )}
            <span style={{ color: "rgba(0,255,255,0.6)" }}>ONLINE</span>
          </div>
        </div>
      </motion.header>

      {/* ── HUD floating indicators ── */}
      {/* STATUS: top-left, clear of nav bar */}
      <HudIndicator label="STATUS" value="ACTIVE"          x="3%"  y="20%" delay={1.0} align="left"  />
      {/* BUILD + STACK: right side, vertically stacked in the upper sphere zone.
          right:1.5% keeps them close to the viewport edge but inside the sphere column.
          y values chosen so they sit above the sphere centre and well below the header. */}
      <HudIndicator label="BUILD"  value="PROD"             x="1.5%" y="22%" delay={1.2} align="right" />
      <HudIndicator label="STACK"  value="TS · NEXT · AI"   x="1.5%" y="37%" delay={1.4} align="right" />

      {/* ── Main two-column layout ── */}
      <main className="relative z-10 flex-1 flex flex-col lg:flex-row items-center px-6 sm:px-10 lg:px-16 xl:px-20 pt-4 pb-24">

        {/* ── LEFT: text content ── */}
        <div className="flex-1 flex flex-col justify-center max-w-2xl xl:max-w-[640px] w-full lg:pr-8">

          {/* Role badge */}
          <motion.div
            className="flex items-center gap-3 mb-7"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            <div
              className="h-px w-8"
              style={{
                background:
                  "linear-gradient(90deg, rgba(0,255,255,0.8), transparent)",
              }}
            />
            <span
              className="text-[10px] sm:text-xs tracking-[0.3em] font-mono"
              style={{ color: "rgba(0,255,255,0.75)" }}
            >
              {HERO_CONTENT.role}
            </span>
            <span
              className="text-[10px] sm:text-xs tracking-[0.3em] font-mono"
              style={{ color: "rgba(160,80,255,0.6)" }}
            >
              / {HERO_CONTENT.identity}
            </span>
          </motion.div>

          {/* Name */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          >
            <GlitchName name={HERO_CONTENT.name} />
          </motion.div>

          {/* Accent rule */}
          <motion.div
            className="mt-6 flex items-center gap-4"
            initial={{ opacity: 0, scaleX: 0 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ delay: 0.9, duration: 0.7, ease: "easeOut" }}
            style={{ transformOrigin: "left" }}
          >
            <div
              className="h-px flex-1 max-w-[280px]"
              style={{
                background:
                  "linear-gradient(90deg, rgba(0,255,255,0.7) 0%, rgba(60,80,255,0.3) 60%, transparent 100%)",
              }}
            />
            <div className="flex gap-1.5">
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  className="w-1 h-1"
                  style={{
                    background: "rgba(0,255,255,0.5)",
                    boxShadow: "0 0 4px rgba(0,255,255,0.5)",
                  }}
                  animate={
                    shouldReduce
                      ? {}
                      : { opacity: [0.4, 1, 0.4] }
                  }
                  transition={{
                    duration: 1.6,
                    repeat: Infinity,
                    delay: i * 0.3,
                  }}
                />
              ))}
            </div>
          </motion.div>

          {/* Tagline */}
          <motion.p
            className="mt-7 max-w-md text-sm sm:text-[15px] leading-relaxed font-mono"
            style={{ color: "rgba(161,161,170,0.85)" }}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.0, duration: 0.6 }}
          >
            <span style={{ color: "rgba(0,255,255,0.45)" }}>{"// "}</span>
            {HERO_CONTENT.tagline}
          </motion.p>

          {/* CTA buttons */}
          <motion.div
            className="mt-10 flex flex-wrap gap-4"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.6 }}
          >
            {/* Primary — filled slide */}
            <a
              href="#projects"
              className="group relative flex items-center gap-2 px-6 py-3 text-xs tracking-[0.2em] font-mono uppercase overflow-hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-400"
              style={{
                border: "1px solid rgba(0,255,255,0.55)",
                color: "rgba(0,255,255,0.9)",
              }}
            >
              {/* Fill slide on hover */}
              <span
                className="absolute inset-0 translate-x-[-101%] group-hover:translate-x-0 transition-transform duration-300 ease-out"
                style={{ background: "rgba(0,255,255,1)" }}
              />
              {/* Glow on hover */}
              <span
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ boxShadow: "0 0 20px rgba(0,255,255,0.4) inset" }}
              />
              <ExternalLink
                size={12}
                className="relative z-10 group-hover:text-black transition-colors duration-300"
              />
              <span className="relative z-10 group-hover:text-black transition-colors duration-300">
                Explore Projects
              </span>
            </a>

            {/* Secondary — border glow */}
            <a
              href="/resume.pdf"
              download
              className="group flex items-center gap-2 px-6 py-3 text-xs tracking-[0.2em] font-mono uppercase transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-400"
              style={{
                border: "1px solid rgba(63,63,70,0.9)",
                color: "rgba(161,161,170,0.7)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor =
                  "rgba(0,255,255,0.3)";
                (e.currentTarget as HTMLElement).style.color =
                  "rgba(0,255,255,0.75)";
                (e.currentTarget as HTMLElement).style.boxShadow =
                  "0 0 12px rgba(0,255,255,0.08)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor =
                  "rgba(63,63,70,0.9)";
                (e.currentTarget as HTMLElement).style.color =
                  "rgba(161,161,170,0.7)";
                (e.currentTarget as HTMLElement).style.boxShadow = "none";
              }}
            >
              <Download size={12} />
              <span>Download Resume</span>
            </a>
          </motion.div>

          {/* Social links */}
          <motion.div
            className="mt-9 flex items-center gap-5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.4, duration: 0.6 }}
          >
            <div
              className="h-px w-6"
              style={{ background: "rgba(63,63,70,0.8)" }}
            />
            {[
              {
                href: HERO_CONTENT.githubUrl,
                Icon: GitHubIcon,
                label: "GitHub",
              },
              {
                href: HERO_CONTENT.linkedinUrl,
                Icon: LinkedInIcon,
                label: "LinkedIn",
              },
              {
                href: `mailto:${HERO_CONTENT.email}`,
                Icon: Mail,
                label: "Email",
              },
            ].map(({ href, Icon, label }) => (
              <a
                key={label}
                href={href}
                target={label !== "Email" ? "_blank" : undefined}
                rel={label !== "Email" ? "noopener noreferrer" : undefined}
                aria-label={label}
                className="relative group focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-400 focus-visible:rounded"
                style={{ color: "rgba(113,113,122,0.9)" }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.color =
                    "rgba(0,255,255,0.9)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.color =
                    "rgba(113,113,122,0.9)";
                }}
              >
                {/* Glow halo on hover */}
                <span
                  className="absolute inset-0 -m-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                  style={{
                    background:
                      "radial-gradient(circle, rgba(0,255,255,0.08) 0%, transparent 70%)",
                  }}
                />
                <span className="relative transition-colors duration-200">
                  <Icon size={16} />
                </span>
              </a>
            ))}
          </motion.div>
        </div>

        {/* ── RIGHT: geometric centerpiece (desktop only) ── */}
        <motion.div
          className="hidden lg:flex items-center justify-center flex-shrink-0"
          style={{ width: 440, height: 440 }}
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.7, duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
        >
          <GeometricCenterpiece />
        </motion.div>
      </main>

      {/* ── Scroll indicator ── */}
      <motion.div
        className="relative z-10 flex flex-col items-center gap-2 pb-7 pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.0, duration: 0.8 }}
      >
        <span
          className="text-[9px] tracking-[0.4em] font-mono"
          style={{ color: "rgba(0,255,255,0.3)" }}
        >
          SCROLL
        </span>
        <motion.div
          animate={shouldReduce ? {} : { y: [0, 6, 0], opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown size={14} style={{ color: "rgba(0,255,255,0.35)" }} />
        </motion.div>
      </motion.div>
    </div>
  );
}
