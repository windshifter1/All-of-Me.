"use client";

import { Settings, Command } from "lucide-react";
import { useState, type ReactNode } from "react";
import { useBoard } from "@/context/BoardContext";
import type { ModuleId } from "@/lib/types";
import { ActiveProjects } from "./ActiveProjects";
import { AppDock } from "./AppDock";
import { BrandHero } from "./BrandHero";
import { DailySchedule } from "./DailySchedule";
import { MemoriesCanvas } from "./MemoriesCanvas";
import { ScreenshotStack } from "./ScreenshotStack";
import { SettingsDrawer } from "./SettingsDrawer";
import { Spotlight } from "./Spotlight";
import { ThemeApplier } from "./ThemeApplier";

const MODULE_MAP: Record<ModuleId, () => ReactNode> = {
  brand: () => <BrandHero />,
  memories: () => <MemoriesCanvas />,
  screenshots: () => <ScreenshotStack />,
  schedule: () => <DailySchedule />,
  projects: () => <ActiveProjects />,
};

export function Board() {
  const { settings, hydrated } = useBoard();
  const [spotlightOpen, setSpotlightOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);

  return (
    <div className="board-root relative min-h-screen pb-32">
      <ThemeApplier />
      <div className="atmosphere pointer-events-none absolute inset-0" />

      <header className="sticky top-0 z-40 flex items-center justify-between gap-3 border-b border-[var(--border)] bg-[color-mix(in_oklab,var(--bg)_78%,transparent)] px-4 py-3 backdrop-blur-md md:px-6">
        <div className="flex items-center gap-3">
          <span className="brand-mark text-xl tracking-tight">Me.</span>
          <span className="hidden font-mono text-[11px] text-[var(--text-muted)] sm:inline">
            All of Me. · Everything OS
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setSpotlightOpen(true)}
            className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-white/5 px-3 py-1.5 text-xs text-[var(--text-muted)] transition hover:border-[var(--border-strong)] hover:text-[var(--text)]"
          >
            <Command className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Spotlight</span>
            <kbd className="rounded border border-[var(--border)] px-1 font-mono text-[10px]">
              ⌘K
            </kbd>
          </button>
          <button
            type="button"
            aria-label="Open settings"
            onClick={() => setSettingsOpen(true)}
            className="rounded-full border border-[var(--border)] bg-white/5 p-2 transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            <Settings className="h-4 w-4" />
          </button>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-7xl px-3 pb-8 pt-4 md:px-6 md:pt-6">
        {!hydrated ? (
          <div className="glass-panel flex min-h-[40vh] items-center justify-center rounded-2xl border border-[var(--border)]">
            <p className="font-mono text-xs text-[var(--text-muted)]">
              Hydrating board…
            </p>
          </div>
        ) : (
          <div className="board-grid grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
            {settings.modules.map((id) => (
              <div
                key={id}
                className={
                  id === "brand" || id === "memories"
                    ? "col-span-full"
                    : id === "projects"
                      ? "lg:col-span-1"
                      : ""
                }
              >
                {MODULE_MAP[id]()}
              </div>
            ))}
          </div>
        )}
      </main>

      <AppDock />
      <Spotlight
        open={spotlightOpen}
        onOpenChange={setSpotlightOpen}
        onOpenSettings={() => setSettingsOpen(true)}
      />
      <SettingsDrawer open={settingsOpen} onOpenChange={setSettingsOpen} />
    </div>
  );
}
