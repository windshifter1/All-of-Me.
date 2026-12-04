"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  CalendarPlus,
  Camera,
  ExternalLink,
  Search,
  Settings,
  StickyNote,
} from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useBoard } from "@/context/BoardContext";

interface SpotlightProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onOpenSettings: () => void;
}

type Result =
  | { id: string; kind: "action"; label: string; hint: string; run: () => void }
  | { id: string; kind: "app"; label: string; hint: string; url: string }
  | { id: string; kind: "memory"; label: string; hint: string }
  | { id: string; kind: "project"; label: string; hint: string; url?: string };

export function Spotlight({
  open,
  onOpenChange,
  onOpenSettings,
}: SpotlightProps) {
  const { data, settings, addMemory, addScheduleItem } = useBoard();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        onOpenChange(!open);
      }
      if (e.key === "Escape" && open) onOpenChange(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onOpenChange]);

  useEffect(() => {
    if (open) {
      setQuery("");
      setActive(0);
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [open]);

  const close = useCallback(() => onOpenChange(false), [onOpenChange]);

  const results = useMemo<Result[]>(() => {
    const q = query.trim().toLowerCase();
    const actions: Result[] = [
      {
        id: "a-memory",
        kind: "action",
        label: "New memory",
        hint: "Drop a polaroid frame",
        run: () => {
          addMemory({
            title: q || "Spotlight capture",
            note: q ? `Captured: ${q}` : "Quick capture from Spotlight.",
          });
          close();
        },
      },
      {
        id: "a-note",
        kind: "action",
        label: "New note memory",
        hint: "Save a mood note",
        run: () => {
          addMemory({
            title: "Note",
            note: q || "Untitled note",
            mood: "noted",
            imageHint: "note",
          });
          close();
        },
      },
      {
        id: "a-task",
        kind: "action",
        label: "New schedule task",
        hint: "Add to today's timeline",
        run: () => {
          addScheduleItem({ title: q || "Spotlight task" });
          close();
        },
      },
      {
        id: "a-settings",
        kind: "action",
        label: "Open settings",
        hint: "Theme · chaos · dock",
        run: () => {
          onOpenSettings();
          close();
        },
      },
    ];

    const apps: Result[] = settings.dock.map((d) => ({
      id: `app-${d.id}`,
      kind: "app" as const,
      label: d.label,
      hint: d.url,
      url: d.url,
    }));

    const memories: Result[] = data.memories.map((m) => ({
      id: `mem-${m.id}`,
      kind: "memory" as const,
      label: m.title,
      hint: `${m.date}${m.location ? ` · ${m.location}` : ""}`,
    }));

    const projects: Result[] = data.projects.map((p) => ({
      id: `proj-${p.id}`,
      kind: "project" as const,
      label: p.name,
      hint: p.blurb,
      url: p.link,
    }));

    const all = [...actions, ...apps, ...memories, ...projects];
    if (!q) return all.slice(0, 10);
    return all.filter(
      (r) =>
        r.label.toLowerCase().includes(q) ||
        r.hint.toLowerCase().includes(q),
    );
  }, [
    query,
    data.memories,
    data.projects,
    settings.dock,
    addMemory,
    addScheduleItem,
    close,
    onOpenSettings,
  ]);

  useEffect(() => {
    setActive(0);
  }, [query]);

  const runResult = (item: Result | undefined) => {
    if (!item) return;
    if (item.kind === "action") item.run();
    else if (item.kind === "app" || (item.kind === "project" && item.url)) {
      window.open(
        item.kind === "app" ? item.url : item.url!,
        "_blank",
        "noopener,noreferrer",
      );
      close();
    }
  };

  const runActive = () => runResult(results[active]);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-[90] flex items-start justify-center bg-black/65 px-4 pt-[12vh] backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={close}
        >
          <motion.div
            role="dialog"
            aria-label="Spotlight"
            className="w-full max-w-xl overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] shadow-[0_30px_80px_rgba(0,0,0,0.65)]"
            initial={{ y: 12, scale: 0.98 }}
            animate={{ y: 0, scale: 1 }}
            exit={{ y: 8, opacity: 0 }}
            transition={{ type: "spring", stiffness: 340, damping: 26 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-[var(--border)] px-4 py-3">
              <Search className="h-4 w-4 text-[var(--text-muted)]" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "ArrowDown") {
                    e.preventDefault();
                    setActive((i) => Math.min(i + 1, results.length - 1));
                  } else if (e.key === "ArrowUp") {
                    e.preventDefault();
                    setActive((i) => Math.max(i - 1, 0));
                  } else if (e.key === "Enter") {
                    e.preventDefault();
                    runActive();
                  }
                }}
                placeholder="Filter everything, launch apps, capture…"
                className="w-full bg-transparent text-sm outline-none placeholder:text-[var(--text-muted)]"
              />
              <kbd className="hidden rounded border border-[var(--border)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--text-muted)] sm:inline">
                esc
              </kbd>
            </div>
            <ul className="max-h-[50vh] overflow-y-auto p-2">
              {results.length === 0 ? (
                <li className="px-3 py-6 text-center text-sm text-[var(--text-muted)]">
                  Nothing matched — Enter still works on New memory.
                </li>
              ) : (
                results.map((item, index) => {
                  const Icon =
                    item.kind === "action"
                      ? item.id.includes("task")
                        ? CalendarPlus
                        : item.id.includes("settings")
                          ? Settings
                          : item.id.includes("note")
                            ? StickyNote
                            : Camera
                      : ExternalLink;
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        onMouseEnter={() => setActive(index)}
                        onClick={() => runResult(item)}
                        className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition ${
                          index === active
                            ? "bg-white/10 text-[var(--text)]"
                            : "text-[var(--text)]/85 hover:bg-white/5"
                        }`}
                      >
                        <Icon className="h-4 w-4 shrink-0 text-[var(--accent)]" />
                        <span className="min-w-0 flex-1">
                          <span className="block text-sm">{item.label}</span>
                          <span className="block truncate font-mono text-[11px] text-[var(--text-muted)]">
                            {item.hint}
                          </span>
                        </span>
                        <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                          {item.kind}
                        </span>
                      </button>
                    </li>
                  );
                })
              )}
            </ul>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
