"use client";

import { useReducedMotion, motion } from "framer-motion";
import { Mail, ChevronDown, ExternalLink, Download } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./SocialIcons";
import { HERO_CONTENT } from "./types";

/* ─── Star field ─────────────────────────────────────────────────────────── */
const STARS = Array.from({ length: 120 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: Math.random() * 1.8 + 0.4,
  dur: 2 + Math.random() * 4,
  delay: Math.random() * 4,
}));

function StarField() {
  const shouldReduce = useReducedMotion();
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden>
      {STARS.map((s) => (
        <motion.div
          key={s.id}
          className="absolute rounded-full bg-white"
          style={{
            left: `${s.x}%`,
            top: `${s.y}%`,
            width: s.size,
            height: s.size,
          }}
          animate={
            shouldReduce
              ? { opacity: 0.6 }
              : { opacity: [0.2, 0.9, 0.2] }
          }
          transition={{
            duration: s.dur,
            repeat: Infinity,
            delay: s.delay,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

/* ─── Orbital rings ──────────────────────────────────────────────────────── */
function OrbitalRing({
  size,
  opacity,
  dur,
  delay = 0,
  tilt = 60,
  color = "rgba(100,160,255,0.15)",
}: {
  size: number;
  opacity: number;
  dur: number;
  delay?: number;
  tilt?: number;
  color?: string;
}) {
  const shouldReduce = useReducedMotion();
  return (
    <motion.div
      className="absolute rounded-full border pointer-events-none"
      style={{
        width: size,
        height: size,
        left: `calc(50% - ${size / 2}px)`,
        top: `calc(50% - ${size / 2}px)`,
        borderColor: color,
        transform: `rotateX(${tilt}deg)`,
        opacity,
      }}
      animate={shouldReduce ? {} : { rotateZ: [0, 360] }}
      transition={{ duration: dur, repeat: Infinity, ease: "linear", delay }}
    />
  );
}

/* ─── Floating orb ───────────────────────────────────────────────────────── */
function FloatingOrb({
  size,
  color,
  x,
  y,
  dur,
  delay = 0,
  glow,
}: {
  size: number;
  color: string;
  x: string;
  y: string;
  dur: number;
  delay?: number;
  glow: string;
}) {
  const shouldReduce = useReducedMotion();
  return (
    <motion.div
      className="absolute rounded-full pointer-events-none"
      style={{
        width: size,
        height: size,
        left: x,
        top: y,
        background: color,
        boxShadow: glow,
      }}
      animate={
        shouldReduce
          ? {}
          : { y: [-12, 12, -12], x: [-6, 6, -6] }
      }
      transition={{ duration: dur, repeat: Infinity, ease: "easeInOut", delay }}
    />
  );
}

/* ─── Orbit dot that travels the ring ───────────────────────────────────── */
function OrbitDot({ ringSize, dur, color, delay = 0 }: { ringSize: number; dur: number; color: string; delay?: number }) {
  const shouldReduce = useReducedMotion();
  if (shouldReduce) return null;
  const r = ringSize / 2;
  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{
        width: 6,
        height: 6,
        left: `calc(50% - 3px)`,
        top: `calc(50% - 3px)`,
        borderRadius: "50%",
        backgroundColor: color,
        boxShadow: `0 0 10px ${color}, 0 0 20px ${color}`,
      }}
      animate={{ rotate: 360 }}
      transition={{ duration: dur, repeat: Infinity, ease: "linear", delay }}
      transformTemplate={({ rotate }) =>
        `translateX(${r}px) rotate(${typeof rotate === "number" ? rotate : 0}deg) translateX(-${r}px)`
      }
    />
  );
}

/* ─── Main Orbit component ───────────────────────────────────────────────── */
export default function Orbit() {
  const shouldReduce = useReducedMotion();

  return (
    <div
      className="relative w-full min-h-screen overflow-hidden flex flex-col"
      style={{
        background: "radial-gradient(ellipse at 30% 40%, #0d1b3e 0%, #060d1f 50%, #030812 100%)",
        fontFamily: "var(--font-geist-sans)",
      }}
    >
      {/* Background layers */}
      <StarField />

      {/* Nebula blobs */}
      <div
        aria-hidden
        className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(50,30,120,0.35) 0%, transparent 65%)" }}
      />
      <div
        aria-hidden
        className="absolute bottom-[-5%] left-[-10%] w-[500px] h-[500px] pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(0,80,160,0.25) 0%, transparent 65%)" }}
      />

      {/* Central orbital system — desktop right side */}
      <div
        aria-hidden
        className="absolute hidden lg:block pointer-events-none"
        style={{ right: "5%", top: "50%", transform: "translateY(-50%)" }}
      >
        <OrbitalRing size={420} opacity={0.4} dur={28} tilt={62} color="rgba(100,160,255,0.12)" />
        <OrbitalRing size={300} opacity={0.5} dur={18} tilt={55} color="rgba(120,80,255,0.15)" delay={2} />
        <OrbitalRing size={180} opacity={0.6} dur={12} tilt={48} color="rgba(80,180,255,0.2)" delay={1} />

        {/* Orbiting dots */}
        <OrbitDot ringSize={420} dur={28} color="rgba(100,200,255,0.9)" />
        <OrbitDot ringSize={300} dur={18} color="rgba(180,120,255,0.9)" delay={3} />
        <OrbitDot ringSize={180} dur={12} color="rgba(100,220,255,0.9)" delay={1.5} />

        {/* Centre orb */}
        <motion.div
          className="absolute rounded-full"
          style={{
            width: 60,
            height: 60,
            left: "calc(50% - 30px)",
            top: "calc(50% - 30px)",
            background: "radial-gradient(circle, rgba(120,180,255,0.9) 0%, rgba(60,100,200,0.5) 60%, transparent 100%)",
            boxShadow: "0 0 40px rgba(100,160,255,0.6), 0 0 80px rgba(100,160,255,0.2)",
          }}
          animate={shouldReduce ? {} : { scale: [1, 1.1, 1] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      {/* Floating orbs */}
      <FloatingOrb size={8} color="rgba(120,200,255,0.8)" x="12%" y="20%" dur={5} glow="0 0 16px rgba(120,200,255,0.8)" />
      <FloatingOrb size={5} color="rgba(200,160,255,0.7)" x="78%" y="65%" dur={7} delay={1} glow="0 0 10px rgba(200,160,255,0.7)" />
      <FloatingOrb size={4} color="rgba(100,220,180,0.6)" x="90%" y="30%" dur={6} delay={2} glow="0 0 10px rgba(100,220,180,0.6)" />
      <FloatingOrb size={6} color="rgba(180,140,255,0.6)" x="5%" y="75%" dur={8} delay={0.5} glow="0 0 12px rgba(180,140,255,0.6)" />

      {/* Top bar */}
      <motion.header
        className="relative z-10 flex items-center justify-between px-6 sm:px-10 pt-6"
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div className="flex items-center gap-2">
          <div
            className="w-5 h-5 rounded-full border border-blue-400/40"
            style={{ background: "radial-gradient(circle, rgba(100,160,255,0.4) 0%, transparent 100%)" }}
          />
          <span className="text-[10px] tracking-[0.3em] text-blue-300/50 uppercase" style={{ fontFamily: "var(--font-geist-mono)" }}>
            PORTFOLIO
          </span>
        </div>
        <div className="hidden sm:flex items-center gap-2 text-[10px] text-blue-300/30" style={{ fontFamily: "var(--font-geist-mono)" }}>
          <div className="w-1.5 h-1.5 rounded-full bg-blue-400/60" />
          <span>ONLINE</span>
        </div>
      </motion.header>

      {/* Main content */}
      <main className="relative z-10 flex-1 flex flex-col justify-center px-6 sm:px-10 lg:px-16 xl:px-24 pt-8 pb-20">
        <div className="max-w-2xl w-full">
          {/* Identity badge */}
          <motion.div
            className="flex items-center gap-3 mb-8"
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.7 }}
          >
            <div className="flex gap-1 items-center">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="rounded-full"
                  style={{
                    width: 4 + i * 2,
                    height: 4 + i * 2,
                    background: `rgba(${100 + i * 30}, ${160 - i * 20}, 255, ${0.8 - i * 0.2})`,
                    boxShadow: `0 0 6px rgba(100,160,255,0.6)`,
                  }}
                />
              ))}
            </div>
            <span className="text-xs tracking-[0.3em] text-blue-300/60 uppercase" style={{ fontFamily: "var(--font-geist-mono)" }}>
              {HERO_CONTENT.role}
            </span>
          </motion.div>

          {/* Name */}
          <motion.h1
            className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.05] tracking-tight text-white"
            style={{ textShadow: "0 0 60px rgba(100,160,255,0.25), 0 0 120px rgba(100,160,255,0.08)" }}
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            {HERO_CONTENT.name}
          </motion.h1>

          {/* Secondary role */}
          <motion.div
            className="mt-4 flex items-center gap-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.0, duration: 0.6 }}
          >
            <div
              className="h-px w-10"
              style={{ background: "linear-gradient(90deg, rgba(100,160,255,0.6), transparent)" }}
            />
            <span
              className="text-xs tracking-[0.25em] uppercase"
              style={{ color: "rgba(160,200,255,0.5)", fontFamily: "var(--font-geist-mono)" }}
            >
              {HERO_CONTENT.identity}
            </span>
          </motion.div>

          {/* Tagline */}
          <motion.p
            className="mt-8 max-w-md text-sm sm:text-base leading-relaxed"
            style={{ color: "rgba(160,185,230,0.65)" }}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.7 }}
          >
            {HERO_CONTENT.tagline}
          </motion.p>

          {/* Buttons */}
          <motion.div
            className="mt-10 flex flex-wrap gap-4"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.3, duration: 0.6 }}
          >
            <a
              href="#projects"
              className="group relative flex items-center gap-2 px-7 py-3.5 text-xs tracking-[0.15em] uppercase font-medium rounded-full overflow-hidden transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-400"
              style={{
                background: "linear-gradient(135deg, rgba(60,100,220,0.5) 0%, rgba(100,60,200,0.4) 100%)",
                border: "1px solid rgba(100,160,255,0.3)",
                color: "rgba(180,210,255,0.9)",
                boxShadow: "0 0 20px rgba(60,100,220,0.2), inset 0 1px 0 rgba(255,255,255,0.05)",
              }}
            >
              <span
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full"
                style={{ background: "linear-gradient(135deg, rgba(80,120,255,0.4), rgba(140,80,255,0.3))" }}
              />
              <ExternalLink size={12} className="relative z-10" />
              <span className="relative z-10">Explore Projects</span>
            </a>
            <a
              href="/resume.pdf"
              download
              className="flex items-center gap-2 px-7 py-3.5 text-xs tracking-[0.15em] uppercase font-medium rounded-full transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-400"
              style={{
                border: "1px solid rgba(100,160,255,0.2)",
                color: "rgba(140,180,255,0.6)",
              }}
            >
              <Download size={12} />
              <span>Download Resume</span>
            </a>
          </motion.div>

          {/* Social links */}
          <motion.div
            className="mt-10 flex items-center gap-5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 0.6 }}
          >
            {[
              { href: HERO_CONTENT.githubUrl, Icon: GitHubIcon, label: "GitHub" },
              { href: HERO_CONTENT.linkedinUrl, Icon: LinkedInIcon, label: "LinkedIn" },
              { href: `mailto:${HERO_CONTENT.email}`, Icon: Mail, label: "Email" },
            ].map(({ href, Icon, label }) => (
              <a
                key={label}
                href={href}
                target={label !== "Email" ? "_blank" : undefined}
                rel={label !== "Email" ? "noopener noreferrer" : undefined}
                aria-label={label}
                className="p-2 transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-400 focus-visible:rounded-full"
                style={{ color: "rgba(100,160,255,0.4)" }}
                onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "rgba(160,210,255,0.9)")}
                onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "rgba(100,160,255,0.4)")}
              >
                <Icon size={16} />
              </a>
            ))}
          </motion.div>
        </div>
      </main>

      {/* Scroll indicator */}
      <motion.div
        className="relative z-10 flex flex-col items-center gap-2 pb-8 pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.8 }}
      >
        <span
          className="text-[9px] tracking-[0.4em] uppercase"
          style={{ color: "rgba(100,160,255,0.3)", fontFamily: "var(--font-geist-mono)" }}
        >
          SCROLL
        </span>
        <motion.div
          animate={shouldReduce ? {} : { y: [0, 6, 0], opacity: [0.3, 0.7, 0.3] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown size={14} style={{ color: "rgba(100,160,255,0.4)" }} />
        </motion.div>
      </motion.div>
    </div>
  );
}
