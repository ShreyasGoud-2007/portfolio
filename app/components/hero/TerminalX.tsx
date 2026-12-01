"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Mail, ChevronDown, ExternalLink, Download, Terminal } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./SocialIcons";
import { HERO_CONTENT } from "./types";

/* ─── Typing animation hook ──────────────────────────────────────────────── */
function useTyping(text: string, speed = 45, startDelay = 0) {
  const shouldReduce = useReducedMotion();
  // When reduced motion is requested, start with the full text already shown.
  const [displayed, setDisplayed] = useState(() => (shouldReduce ? text : ""));
  const [done, setDone] = useState(() => !!shouldReduce);

  useEffect(() => {
    // If reduced motion is active the initial state is already correct — skip.
    if (shouldReduce) return;
    let i = 0;
    const start = setTimeout(() => {
      const interval = setInterval(() => {
        i++;
        setDisplayed(text.slice(0, i));
        if (i >= text.length) {
          clearInterval(interval);
          setDone(true);
        }
      }, speed);
      return () => clearInterval(interval);
    }, startDelay);
    return () => clearTimeout(start);
  }, [text, speed, startDelay, shouldReduce]);

  return { displayed, done };
}

/* ─── Blinking cursor ────────────────────────────────────────────────────── */
function Cursor({ visible = true }: { visible?: boolean }) {
  const shouldReduce = useReducedMotion();
  if (!visible) return null;
  return (
    <motion.span
      className="inline-block w-2 h-4 bg-white align-middle ml-0.5"
      animate={shouldReduce ? {} : { opacity: [1, 0, 1] }}
      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
      aria-hidden
    />
  );
}

/* ─── Terminal line component ─────────────────────────────────────────────── */
function TermLine({ prompt, text, delay = 0, dim = false }: { prompt?: string; text: string; delay?: number; dim?: boolean }) {
  const shouldReduce = useReducedMotion();
  return (
    <motion.div
      className="flex gap-2"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: shouldReduce ? 0 : delay, duration: 0.3 }}
    >
      {prompt && <span className="text-zinc-500 select-none shrink-0">{prompt}</span>}
      <span className={dim ? "text-zinc-600" : "text-zinc-300"}>{text}</span>
    </motion.div>
  );
}

/* ─── Status badge ───────────────────────────────────────────────────────── */
function StatusBadge({ label, value, ok = true }: { label: string; value: string; ok?: boolean }) {
  return (
    <div className="flex items-center gap-2 text-[10px]" style={{ fontFamily: "var(--font-geist-mono)" }}>
      <span className="text-zinc-600 uppercase tracking-widest">{label}</span>
      <span className="text-zinc-800">:</span>
      <span className={ok ? "text-zinc-300" : "text-zinc-500"}>{value}</span>
      {ok && <div className="w-1 h-1 rounded-full bg-white/60" />}
    </div>
  );
}

/* ─── ASCII corner decoration ────────────────────────────────────────────── */
function CornerDecor() {
  return (
    <pre
      className="hidden lg:block absolute top-6 right-10 text-[9px] leading-tight text-zinc-800 select-none pointer-events-none"
      aria-hidden
    >{`┌──────────────┐
│  SYS::ACTIVE │
│  BUILD:PROD  │
│  NODE:READY  │
└──────────────┘`}</pre>
  );
}

/* ─── Main TerminalX component ───────────────────────────────────────────── */
export default function TerminalX() {
  const shouldReduce = useReducedMotion();

  /* Typing for the main name */
  const { displayed: nameDisplayed, done: nameDone } = useTyping(HERO_CONTENT.name, 55, 800);
  /* Typing for the tagline */
  const { displayed: tagDisplayed, done: tagDone } = useTyping(HERO_CONTENT.tagline, 22, 2200);

  /* Scroll position for the right panel */
  const [lineCount, setLineCount] = useState(() => (shouldReduce ? 20 : 0));
  const lineRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    // Skip the interval when reduced motion is active — lines start pre-filled.
    if (shouldReduce) return;
    lineRef.current = setInterval(() => {
      setLineCount((c) => (c >= 20 ? c : c + 1));
    }, 180);
    return () => { if (lineRef.current) clearInterval(lineRef.current); };
  }, [shouldReduce]);

  const sysLines = [
    "$ initialising portfolio...",
    "> loading modules",
    "> react@19 ✓",
    "> next@16 ✓",
    "> framer-motion ✓",
    "$ env :: production",
    "> NODE_ENV=production",
    "$ git log --oneline -3",
    "  a1b2c3d feat: hero section",
    "  d4e5f6a chore: config",
    "  7g8h9i0 init: project",
    "$ status",
    "> all systems operational",
    "$ uptime",
    "> 99.9% availability",
    "$ whoami",
    "> chetty.shreyas.goud",
    "$ skills --list",
    "> [TS, React, Next, Node, AI]",
    "$ _",
  ];

  return (
    <div
      className="relative w-full min-h-screen bg-black overflow-hidden flex flex-col"
      style={{ fontFamily: "var(--font-geist-mono)" }}
    >
      {/* Very subtle noise grain */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none opacity-[0.015]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
          backgroundRepeat: "repeat",
          backgroundSize: "128px 128px",
        }}
      />

      <CornerDecor />

      {/* Top bar — terminal title bar */}
      <motion.header
        className="relative z-10 flex items-center gap-3 px-6 sm:px-10 pt-5 pb-4 border-b border-zinc-900"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <Terminal size={12} className="text-zinc-600" />
        <span className="text-[10px] tracking-[0.25em] text-zinc-600 uppercase">
          terminal — portfolio — zsh
        </span>
        <div className="ml-auto flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-zinc-800" />
          <div className="w-2 h-2 rounded-full bg-zinc-800" />
          <div className="w-2 h-2 rounded-full bg-zinc-700" />
        </div>
      </motion.header>

      {/* Two-column layout */}
      <main className="relative z-10 flex-1 flex flex-col lg:flex-row">

        {/* ── Left column: main content ── */}
        <div className="flex-1 flex flex-col justify-center px-6 sm:px-10 lg:px-14 xl:px-20 pt-10 pb-10 lg:border-r lg:border-zinc-900">

          {/* System prompt lines (small, above name) */}
          <motion.div
            className="mb-8 space-y-1 text-[11px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <TermLine prompt="$" text="whoami" delay={0.2} />
            <TermLine prompt=">" text={`${HERO_CONTENT.role.toLowerCase()} + ${HERO_CONTENT.identity.toLowerCase()}`} delay={0.5} dim />
          </motion.div>

          {/* Name — the centrepiece */}
          <div className="mb-2">
            <div className="text-[11px] text-zinc-700 mb-2 tracking-widest uppercase">
              $ echo $NAME
            </div>
            <h1
              className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold tracking-tight leading-none text-white"
              aria-label={HERO_CONTENT.name}
            >
              {nameDisplayed}
              <Cursor visible={!nameDone} />
            </h1>
          </div>

          {/* Horizontal rule */}
          <motion.div
            className="mt-6 mb-6 flex items-center gap-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.6, duration: 0.5 }}
          >
            <div className="h-px flex-1 max-w-sm bg-zinc-800" />
            <span className="text-[9px] text-zinc-700 tracking-widest">──────────</span>
          </motion.div>

          {/* Tagline typed out */}
          <motion.div
            className="text-[11px] sm:text-[12px] text-zinc-500 leading-relaxed max-w-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.0, duration: 0.4 }}
          >
            <span className="text-zinc-700">$ echo &quot;$TAGLINE&quot;</span>
            <br />
            <span className="text-zinc-400">
              &quot;{tagDisplayed}&quot;
              <Cursor visible={!tagDone} />
            </span>
          </motion.div>

          {/* Status badges */}
          <motion.div
            className="mt-8 flex flex-wrap gap-x-6 gap-y-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.6, duration: 0.5 }}
          >
            <StatusBadge label="STATUS" value="ACTIVE" ok />
            <StatusBadge label="BUILD" value="PRODUCTION" ok />
            <StatusBadge label="ENV" value="NODE 20.x" ok />
          </motion.div>

          {/* Divider */}
          <motion.div
            className="mt-8 h-px bg-zinc-900"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 2.8, duration: 0.6, ease: "easeOut" }}
            style={{ transformOrigin: "left" }}
          />

          {/* Buttons */}
          <motion.div
            className="mt-8 flex flex-wrap gap-4"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 3.0, duration: 0.5 }}
          >
            <a
              href="#projects"
              className="group flex items-center gap-2 px-5 py-2.5 text-[11px] tracking-[0.2em] uppercase border border-zinc-700 text-zinc-300 hover:border-white hover:text-white transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
            >
              <span className="text-zinc-600 group-hover:text-zinc-400 transition-colors">&gt;</span>
              <ExternalLink size={11} />
              <span>./explore-projects</span>
            </a>
            <a
              href="/resume.pdf"
              download
              className="group flex items-center gap-2 px-5 py-2.5 text-[11px] tracking-[0.2em] uppercase border border-zinc-800 text-zinc-500 hover:border-zinc-600 hover:text-zinc-300 transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
            >
              <span className="text-zinc-700 group-hover:text-zinc-600 transition-colors">&gt;</span>
              <Download size={11} />
              <span>./resume.pdf</span>
            </a>
          </motion.div>

          {/* Social links */}
          <motion.div
            className="mt-8 flex items-center gap-5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 3.2, duration: 0.5 }}
          >
            <span className="text-[9px] text-zinc-700 tracking-widest uppercase">$ links</span>
            <div className="h-px flex-none w-4 bg-zinc-800" />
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
                className="text-zinc-700 hover:text-zinc-200 transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white focus-visible:rounded"
              >
                <Icon size={15} />
              </a>
            ))}
          </motion.div>
        </div>

        {/* ── Right column: live terminal log (desktop only) ── */}
        <motion.aside
          className="hidden lg:flex flex-col w-80 xl:w-96 px-6 pt-10 pb-10 border-zinc-900 overflow-hidden"
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6, duration: 0.7 }}
        >
          <div className="text-[9px] text-zinc-700 tracking-widest mb-4 uppercase">
            system log
          </div>
          <div className="space-y-1 text-[10px] leading-relaxed">
            {sysLines.slice(0, lineCount).map((line, i) => (
              <div
                key={i}
                className={
                  line.startsWith("$")
                    ? "text-zinc-400"
                    : line.startsWith(">")
                    ? "text-zinc-600"
                    : "text-zinc-700"
                }
              >
                {line}
              </div>
            ))}
            {lineCount >= sysLines.length && <Cursor visible />}
          </div>
        </motion.aside>
      </main>

      {/* Scroll indicator */}
      <motion.div
        className="relative z-10 flex flex-col items-center gap-1.5 pb-7 pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3.5, duration: 0.6 }}
      >
        <span className="text-[9px] tracking-[0.4em] text-zinc-700 uppercase">scroll</span>
        <motion.div
          animate={shouldReduce ? {} : { y: [0, 5, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown size={12} className="text-zinc-700" />
        </motion.div>
      </motion.div>
    </div>
  );
}
