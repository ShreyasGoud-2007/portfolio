"use client";

import { useState, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { type ThemeId } from "./types";
import ThemeSwitcher from "./ThemeSwitcher";
import NeonGrid from "./NeonGrid";
import Orbit from "./Orbit";
import TerminalX from "./TerminalX";

const SESSION_KEY = "portfolio-theme";
const VALID_THEMES = new Set<ThemeId>(["neon-grid", "orbit", "terminal-x"]);

/* Map theme IDs to their components */
const THEME_COMPONENTS: Record<ThemeId, React.ComponentType> = {
  "neon-grid": NeonGrid,
  orbit: Orbit,
  "terminal-x": TerminalX,
};

/*
 * Per-theme transition tints for the crossfade overlay.
 * Gives a flavour-matched feel instead of a plain black wipe.
 */
const TRANSITION_TINT: Record<ThemeId, string> = {
  "neon-grid": "rgba(0,255,255,0.03)",
  orbit: "rgba(60,100,220,0.04)",
  "terminal-x": "rgba(255,255,255,0.02)",
};

function readSavedTheme(): ThemeId {
  try {
    const saved = sessionStorage.getItem(SESSION_KEY) as ThemeId | null;
    if (saved && VALID_THEMES.has(saved)) return saved;
  } catch {
    /* sessionStorage unavailable */
  }
  return "neon-grid";
}

export default function HeroSection() {
  /*
   * Lazy initialiser runs only on the client, so sessionStorage is safe here.
   * On the server this component is never rendered because it has "use client"
   * and its parent (page.tsx) is a server component that imports it — Next.js
   * will SSR the shell but the lazy initialiser only runs in the browser.
   */
  const [theme, setTheme] = useState<ThemeId>(readSavedTheme);

  const handleChange = useCallback((id: ThemeId) => {
    setTheme(id);
    try {
      sessionStorage.setItem(SESSION_KEY, id);
    } catch {
      /* ignore */
    }
  }, []);

  const ActiveTheme = THEME_COMPONENTS[theme];

  return (
    <section className="relative w-full" id="hero">
      {/* Theme environment with crossfade transition */}
      <AnimatePresence mode="wait">
        <motion.div
          key={theme}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: "easeInOut" }}
          style={{ background: TRANSITION_TINT[theme] }}
        >
          <ActiveTheme />
        </motion.div>
      </AnimatePresence>

      {/* Theme switcher floats above all theme content */}
      <ThemeSwitcher current={theme} onChange={handleChange} />
    </section>
  );
}
