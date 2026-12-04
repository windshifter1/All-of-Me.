"use client";

import { useEffect } from "react";
import { useBoard } from "@/context/BoardContext";
import { FONT_PAIRINGS, THEMES } from "@/lib/themes";

export function ThemeApplier() {
  const { settings, hydrated } = useBoard();

  useEffect(() => {
    if (!hydrated) return;
    const root = document.documentElement;
    const theme = THEMES[settings.theme];
    Object.entries(theme.vars).forEach(([key, value]) => {
      root.style.setProperty(key, value);
    });
    root.style.setProperty("--accent", settings.accentPrimary);
    root.style.setProperty("--accent-2", settings.accentSecondary);
    root.style.setProperty("--chaos", String(settings.chaos / 100));

    const fonts = FONT_PAIRINGS[settings.fontPairing];
    root.style.setProperty("--font-display-active", fonts.display);
    root.style.setProperty("--font-body-active", fonts.body);
    root.dataset.theme = settings.theme;
    root.dataset.fonts = settings.fontPairing;
  }, [settings, hydrated]);

  return null;
}
