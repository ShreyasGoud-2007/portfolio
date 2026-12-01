"use client";

import { motion, AnimatePresence } from "framer-motion";
import { THEMES, type ThemeId } from "./types";

interface ThemeSwitcherProps {
  current: ThemeId;
  onChange: (id: ThemeId) => void;
}

/* Per-theme accent colours used to tint the active indicator */
const THEME_ACCENTS: Record<ThemeId, { active: string; dot: string; border: string; glow: string }> = {
  "neon-grid": {
    active: "text-cyan-300",
    dot: "bg-cyan-400",
    border: "border-cyan-500/50",
    glow: "shadow-[0_0_12px_rgba(0,255,255,0.4)]",
  },
  orbit: {
    active: "text-blue-300",
    dot: "bg-blue-400",
    border: "border-blue-500/50",
    glow: "shadow-[0_0_12px_rgba(100,160,255,0.4)]",
  },
  "terminal-x": {
    active: "text-zinc-200",
    dot: "bg-white",
    border: "border-zinc-400/50",
    glow: "shadow-[0_0_8px_rgba(255,255,255,0.15)]",
  },
};

export default function ThemeSwitcher({ current, onChange }: ThemeSwitcherProps) {

  return (
    <motion.div
      className="fixed bottom-4 left-1/2 z-50 -translate-x-1/2 pointer-events-none"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.8, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      role="group"
      aria-label="Theme switcher"
    >
      {/* Glass pill */}
      <div
        className="flex items-center gap-1 p-1 rounded-full border border-white/[0.08] backdrop-blur-md pointer-events-auto"
        style={{ background: "rgba(0,0,0,0.6)" }}
      >
        {THEMES.map((theme) => {
          const isActive = theme.id === current;
          const a = THEME_ACCENTS[theme.id];

          return (
            <button
              key={theme.id}
              onClick={() => onChange(theme.id)}
              aria-pressed={isActive}
              aria-label={`Switch to ${theme.label} theme`}
              className={[
                "relative flex items-center gap-2 px-4 py-2 rounded-full text-[10px] tracking-[0.2em] font-mono uppercase",
                "transition-colors duration-200 outline-none",
                "focus-visible:ring-2 focus-visible:ring-white/40 focus-visible:ring-offset-2 focus-visible:ring-offset-black",
                isActive ? `${a.active} ${a.glow}` : "text-zinc-600 hover:text-zinc-400",
              ].join(" ")}
            >
              {/* Active pill background */}
              <AnimatePresence>
                {isActive && (
                  <motion.span
                    layoutId="theme-pill-bg"
                    className={`absolute inset-0 rounded-full border ${a.border}`}
                    style={{ background: "rgba(255,255,255,0.04)" }}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25 }}
                  />
                )}
              </AnimatePresence>

              {/* Active dot */}
              <span className="relative z-10 flex items-center gap-1.5">
                <AnimatePresence mode="wait">
                  {isActive && (
                    <motion.span
                      key={theme.id + "-dot"}
                      className={`w-1 h-1 rounded-full ${a.dot}`}
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    />
                  )}
                </AnimatePresence>
                {/* Full label on sm+, short on xs */}
                <span className="hidden sm:inline">{theme.label}</span>
                <span className="sm:hidden">{theme.shortLabel}</span>
              </span>
            </button>
          );
        })}
      </div>
    </motion.div>
  );
}
