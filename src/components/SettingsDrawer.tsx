"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  Download,
  GripVertical,
  RotateCcw,
  Upload,
  X,
} from "lucide-react";
import { useRef } from "react";
import { useBoard } from "@/context/BoardContext";
import { FONT_PAIRINGS, THEMES } from "@/lib/themes";
import type { FontPairing, ModuleId, ThemeId } from "@/lib/types";

interface SettingsDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const MODULE_LABELS: Record<ModuleId, string> = {
  brand: "Brand hero",
  memories: "Memories Canvas",
  screenshots: "Screenshot Stack",
  schedule: "Daily Schedule",
  projects: "Active Projects",
};

const ALL_MODULES: ModuleId[] = [
  "brand",
  "memories",
  "screenshots",
  "schedule",
  "projects",
];

export function SettingsDrawer({ open, onOpenChange }: SettingsDrawerProps) {
  const {
    settings,
    updateSettings,
    setModules,
    setDock,
    exportJson,
    importJson,
    resetAll,
  } = useBoard();
  const fileRef = useRef<HTMLInputElement>(null);

  const moveModule = (id: ModuleId, dir: -1 | 1) => {
    const list = [...settings.modules];
    const i = list.indexOf(id);
    if (i < 0) return;
    const j = i + dir;
    if (j < 0 || j >= list.length) return;
    [list[i], list[j]] = [list[j], list[i]];
    setModules(list);
  };

  const toggleModule = (id: ModuleId) => {
    if (settings.modules.includes(id)) {
      if (settings.modules.length <= 1) return;
      setModules(settings.modules.filter((m) => m !== id));
    } else {
      setModules([...settings.modules, id]);
    }
  };

  return (
    <AnimatePresence>
      {open ? (
        <>
          <motion.button
            type="button"
            aria-label="Close settings backdrop"
            className="fixed inset-0 z-[70] bg-black/55 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => onOpenChange(false)}
          />
          <motion.aside
            className="fixed right-0 top-0 z-[75] flex h-full w-full max-w-md flex-col border-l border-[var(--border-strong)] bg-[var(--bg-elevated)] shadow-2xl backdrop-blur-md"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
          >
            <header className="flex items-center justify-between border-b border-[var(--border)] px-5 py-4">
              <div>
                <h2 className="text-sm font-semibold tracking-wide">Settings</h2>
                <p className="font-mono text-[11px] text-[var(--text-muted)]">
                  Live · localStorage
                </p>
              </div>
              <button
                type="button"
                aria-label="Close settings"
                onClick={() => onOpenChange(false)}
                className="rounded-lg border border-[var(--border)] p-2 hover:bg-white/5"
              >
                <X className="h-4 w-4" />
              </button>
            </header>

            <div className="flex-1 space-y-8 overflow-y-auto px-5 py-5">
              <section className="space-y-3">
                <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--text-muted)]">
                  Theme presets
                </h3>
                <div className="grid grid-cols-1 gap-2">
                  {(Object.keys(THEMES) as ThemeId[]).map((id) => {
                    const theme = THEMES[id];
                    const selected = settings.theme === id;
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => {
                          updateSettings({
                            theme: id,
                            accentPrimary: theme.vars["--accent"],
                            accentSecondary: theme.vars["--accent-2"],
                          });
                        }}
                        className={`rounded-xl border px-3 py-2.5 text-left transition ${
                          selected
                            ? "border-[var(--accent)] bg-white/10"
                            : "border-[var(--border)] hover:border-[var(--border-strong)]"
                        }`}
                      >
                        <div className="text-sm">{theme.label}</div>
                        <div className="mt-0.5 text-xs text-[var(--text-muted)]">
                          {theme.description}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </section>

              <section className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--text-muted)]">
                    Montage Chaos
                  </h3>
                  <span className="font-mono text-xs text-[var(--accent)]">
                    {settings.chaos}%
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={settings.chaos}
                  onChange={(e) =>
                    updateSettings({ chaos: Number(e.target.value) })
                  }
                  className="chaos-slider w-full"
                />
                <p className="text-xs text-[var(--text-muted)]">
                  0 = flat grid · 100 = collage overlap, rotation, springy drag
                </p>
              </section>

              <section className="space-y-3">
                <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--text-muted)]">
                  Typography & accents
                </h3>
                <div className="grid grid-cols-3 gap-2">
                  {(Object.keys(FONT_PAIRINGS) as FontPairing[]).map((id) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => updateSettings({ fontPairing: id })}
                      className={`rounded-xl border px-2 py-2 text-xs ${
                        settings.fontPairing === id
                          ? "border-[var(--accent)] bg-white/10"
                          : "border-[var(--border)]"
                      }`}
                    >
                      {FONT_PAIRINGS[id].label}
                    </button>
                  ))}
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <label className="space-y-1 text-xs text-[var(--text-muted)]">
                    Primary
                    <input
                      type="color"
                      value={settings.accentPrimary}
                      onChange={(e) =>
                        updateSettings({ accentPrimary: e.target.value })
                      }
                      className="h-9 w-full cursor-pointer rounded-lg border border-[var(--border)] bg-transparent"
                    />
                  </label>
                  <label className="space-y-1 text-xs text-[var(--text-muted)]">
                    Secondary
                    <input
                      type="color"
                      value={settings.accentSecondary}
                      onChange={(e) =>
                        updateSettings({ accentSecondary: e.target.value })
                      }
                      className="h-9 w-full cursor-pointer rounded-lg border border-[var(--border)] bg-transparent"
                    />
                  </label>
                </div>
              </section>

              <section className="space-y-3">
                <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--text-muted)]">
                  Modular grid
                </h3>
                <ul className="space-y-2">
                  {ALL_MODULES.map((id) => {
                    const enabled = settings.modules.includes(id);
                    const order = settings.modules.indexOf(id);
                    return (
                      <li
                        key={id}
                        className="flex items-center gap-2 rounded-xl border border-[var(--border)] px-2 py-2"
                      >
                        <GripVertical className="h-4 w-4 text-[var(--text-muted)]" />
                        <label className="flex flex-1 items-center gap-2 text-sm">
                          <input
                            type="checkbox"
                            checked={enabled}
                            onChange={() => toggleModule(id)}
                          />
                          {MODULE_LABELS[id]}
                        </label>
                        {enabled ? (
                          <div className="flex gap-1">
                            <button
                              type="button"
                              className="rounded border border-[var(--border)] px-1.5 text-xs"
                              onClick={() => moveModule(id, -1)}
                              disabled={order <= 0}
                            >
                              ↑
                            </button>
                            <button
                              type="button"
                              className="rounded border border-[var(--border)] px-1.5 text-xs"
                              onClick={() => moveModule(id, 1)}
                              disabled={order === settings.modules.length - 1}
                            >
                              ↓
                            </button>
                          </div>
                        ) : null}
                      </li>
                    );
                  })}
                </ul>
              </section>

              <section className="space-y-3">
                <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--text-muted)]">
                  Dock manager
                </h3>
                <div className="space-y-2">
                  {settings.dock.map((item, index) => (
                    <div
                      key={item.id}
                      className="grid grid-cols-[1fr_1.4fr_auto] gap-2"
                    >
                      <input
                        value={item.label}
                        onChange={(e) => {
                          const dock = settings.dock.map((d, i) =>
                            i === index ? { ...d, label: e.target.value } : d,
                          );
                          setDock(dock);
                        }}
                        className="rounded-lg border border-[var(--border)] bg-black/20 px-2 py-1.5 text-xs outline-none focus:border-[var(--accent)]"
                        placeholder="Label"
                      />
                      <input
                        value={item.url}
                        onChange={(e) => {
                          const dock = settings.dock.map((d, i) =>
                            i === index ? { ...d, url: e.target.value } : d,
                          );
                          setDock(dock);
                        }}
                        className="rounded-lg border border-[var(--border)] bg-black/20 px-2 py-1.5 text-xs outline-none focus:border-[var(--accent)]"
                        placeholder="https://"
                      />
                      <input
                        value={item.icon}
                        onChange={(e) => {
                          const dock = settings.dock.map((d, i) =>
                            i === index ? { ...d, icon: e.target.value } : d,
                          );
                          setDock(dock);
                        }}
                        className="w-20 rounded-lg border border-[var(--border)] bg-black/20 px-2 py-1.5 text-xs outline-none focus:border-[var(--accent)]"
                        placeholder="Icon"
                        title="Lucide icon name"
                      />
                    </div>
                  ))}
                </div>
              </section>

              <section className="space-y-3">
                <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--text-muted)]">
                  Backup
                </h3>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border)] px-3 py-2 text-xs hover:border-[var(--accent)]"
                    onClick={() => {
                      const blob = new Blob([exportJson()], {
                        type: "application/json",
                      });
                      const url = URL.createObjectURL(blob);
                      const a = document.createElement("a");
                      a.href = url;
                      a.download = "all-of-me-backup.json";
                      a.click();
                      URL.revokeObjectURL(url);
                    }}
                  >
                    <Download className="h-3.5 w-3.5" />
                    Export JSON
                  </button>
                  <button
                    type="button"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border)] px-3 py-2 text-xs hover:border-[var(--accent)]"
                    onClick={() => fileRef.current?.click()}
                  >
                    <Upload className="h-3.5 w-3.5" />
                    Import JSON
                  </button>
                  <button
                    type="button"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border)] px-3 py-2 text-xs text-[var(--text-muted)] hover:border-rose-400 hover:text-rose-300"
                    onClick={() => {
                      if (
                        window.confirm(
                          "Reset board + settings to defaults?",
                        )
                      ) {
                        resetAll();
                      }
                    }}
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Reset
                  </button>
                  <input
                    ref={fileRef}
                    type="file"
                    accept="application/json,.json"
                    className="hidden"
                    onChange={async (e) => {
                      const file = e.target.files?.[0];
                      if (!file) return;
                      try {
                        importJson(await file.text());
                      } catch {
                        window.alert("Could not import that JSON backup.");
                      }
                      e.target.value = "";
                    }}
                  />
                </div>
              </section>
            </div>
          </motion.aside>
        </>
      ) : null}
    </AnimatePresence>
  );
}
