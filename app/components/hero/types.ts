export type ThemeId = "neon-grid" | "orbit" | "terminal-x";

export interface Theme {
  id: ThemeId;
  label: string;
  shortLabel: string;
}

export const THEMES: Theme[] = [
  { id: "neon-grid", label: "NEON GRID", shortLabel: "NEON" },
  { id: "orbit", label: "ORBIT", shortLabel: "ORBIT" },
  { id: "terminal-x", label: "TERMINAL X", shortLabel: "TERM" },
];

export const HERO_CONTENT = {
  name: "CHETTY SHREYAS GOUD",
  nameShort: "SHREYAS",
  role: "FULL-STACK DEVELOPER",
  identity: "AI ENTHUSIAST",
  tagline:
    "Building digital experiences, experimenting with AI, and turning ideas into reality.",
  email: "chettyshreyasgoud2007@gmail.com",
  githubUrl: "https://github.com",
  linkedinUrl: "https://linkedin.com",
};
