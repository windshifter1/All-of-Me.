import type { ThemeId } from "./types";

export interface ThemeTokens {
  id: ThemeId;
  label: string;
  description: string;
  vars: Record<string, string>;
}

export const THEMES: Record<ThemeId, ThemeTokens> = {
  "obsidian-glass": {
    id: "obsidian-glass",
    label: "Obsidian Glass",
    description: "Deep slate glass, high-contrast cyan & amber",
    vars: {
      "--bg": "#0A0A0C",
      "--bg-elevated": "rgba(22, 22, 28, 0.72)",
      "--bg-card": "rgba(18, 18, 24, 0.65)",
      "--border": "rgba(255, 255, 255, 0.08)",
      "--border-strong": "rgba(255, 255, 255, 0.14)",
      "--text": "#F4F4F5",
      "--text-muted": "rgba(244, 244, 245, 0.55)",
      "--accent": "#5EEAD4",
      "--accent-2": "#FBBF24",
      "--glow": "rgba(94, 234, 212, 0.18)",
      "--pattern":
        "radial-gradient(ellipse at 20% 0%, rgba(94,234,212,0.08), transparent 50%), radial-gradient(ellipse at 80% 100%, rgba(251,191,36,0.06), transparent 45%)",
    },
  },
  "editorial-zine": {
    id: "editorial-zine",
    label: "Editorial Zine",
    description: "Ink black collage with cream & coral type energy",
    vars: {
      "--bg": "#0C0B0A",
      "--bg-elevated": "rgba(28, 24, 20, 0.78)",
      "--bg-card": "rgba(24, 20, 16, 0.7)",
      "--border": "rgba(245, 235, 220, 0.1)",
      "--border-strong": "rgba(245, 235, 220, 0.18)",
      "--text": "#F5EBDC",
      "--text-muted": "rgba(245, 235, 220, 0.55)",
      "--accent": "#FF7A59",
      "--accent-2": "#E8D5A3",
      "--glow": "rgba(255, 122, 89, 0.16)",
      "--pattern":
        "radial-gradient(ellipse at 10% 20%, rgba(255,122,89,0.1), transparent 40%), radial-gradient(ellipse at 90% 80%, rgba(232,213,163,0.08), transparent 45%)",
    },
  },
  "acid-synth": {
    id: "acid-synth",
    label: "Acid Synth",
    description: "Neon lime & magenta on void black",
    vars: {
      "--bg": "#050508",
      "--bg-elevated": "rgba(16, 12, 28, 0.8)",
      "--bg-card": "rgba(12, 10, 22, 0.72)",
      "--border": "rgba(180, 255, 80, 0.12)",
      "--border-strong": "rgba(255, 60, 200, 0.25)",
      "--text": "#E8FFE8",
      "--text-muted": "rgba(232, 255, 232, 0.5)",
      "--accent": "#B4FF50",
      "--accent-2": "#FF3CC8",
      "--glow": "rgba(180, 255, 80, 0.2)",
      "--pattern":
        "radial-gradient(ellipse at 30% 10%, rgba(180,255,80,0.12), transparent 40%), radial-gradient(ellipse at 70% 90%, rgba(255,60,200,0.1), transparent 45%)",
    },
  },
  "minimal-mono": {
    id: "minimal-mono",
    label: "Minimal Monochrome",
    description: "Stark black / white with quiet gray structure",
    vars: {
      "--bg": "#090909",
      "--bg-elevated": "rgba(20, 20, 20, 0.85)",
      "--bg-card": "rgba(16, 16, 16, 0.8)",
      "--border": "rgba(255, 255, 255, 0.1)",
      "--border-strong": "rgba(255, 255, 255, 0.22)",
      "--text": "#FAFAFA",
      "--text-muted": "rgba(250, 250, 250, 0.5)",
      "--accent": "#FFFFFF",
      "--accent-2": "#A3A3A3",
      "--glow": "rgba(255, 255, 255, 0.08)",
      "--pattern":
        "linear-gradient(135deg, rgba(255,255,255,0.03) 0%, transparent 40%), linear-gradient(225deg, rgba(255,255,255,0.02) 0%, transparent 50%)",
    },
  },
};

export const FONT_PAIRINGS = {
  geometric: {
    label: "Sans / Mono",
    display: "var(--font-display)",
    body: "var(--font-sans)",
    mono: "var(--font-mono)",
  },
  editorial: {
    label: "Serif / Sans",
    display: "var(--font-serif)",
    body: "var(--font-sans)",
    mono: "var(--font-mono)",
  },
  "mono-tech": {
    label: "Mono / Mono",
    display: "var(--font-mono)",
    body: "var(--font-mono)",
    mono: "var(--font-mono)",
  },
} as const;
