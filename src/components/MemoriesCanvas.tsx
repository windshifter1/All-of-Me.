"use client";

import { AnimatePresence, motion } from "framer-motion";
import { MapPin, Plus, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useBoard } from "@/context/BoardContext";
import { chaosHoverLift, chaosRotation, chaosSpring } from "@/lib/chaos";
import type { Memory } from "@/lib/types";
import { ModuleShell } from "./ModuleShell";

const HINT_GRADIENTS: Record<string, string> = {
  rain: "linear-gradient(145deg,#0f172a,#334155 40%,#64748b)",
  code: "linear-gradient(145deg,#1e1b4b,#312e81 45%,#6366f1)",
  market: "linear-gradient(145deg,#422006,#854d0e 40%,#fbbf24)",
  train: "linear-gradient(145deg,#083344,#155e75 45%,#67e8f9)",
  art: "linear-gradient(145deg,#3f1d2e,#9d174d 40%,#fda4af)",
  note: "linear-gradient(145deg,#18181b,#3f3f46 50%,#a1a1aa)",
};

export function MemoriesCanvas() {
  const { data, chaosFactor, addMemory } = useBoard();
  const [active, setActive] = useState<Memory | null>(null);

  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActive(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active]);

  return (
    <>
      <ModuleShell
        title="Memories Canvas"
        subtitle="Polaroids from the week"
        wide
        action={
          <button
            type="button"
            onClick={() =>
              addMemory({
                title: "Quick frame",
                note: "Dropped from the board.",
              })
            }
            className="inline-flex items-center gap-1 rounded-full border border-[var(--border)] bg-white/5 px-2.5 py-1 text-[11px] text-[var(--text)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            <Plus className="h-3.5 w-3.5" />
            Add
          </button>
        }
      >
        <div className="relative">
          <div className="flex flex-wrap justify-center gap-4 pb-2 md:gap-2 md:px-4">
            {data.memories.map((memory, index) => {
              const rot = chaosRotation(memory.rotation, chaosFactor);
              const overlap = chaosFactor > 0.15 ? -index * 6 * chaosFactor : 0;
              return (
                <motion.button
                  key={memory.id}
                  type="button"
                  onClick={() => setActive(memory)}
                  className="polaroid group relative w-[148px] shrink-0 cursor-pointer text-left md:w-[160px]"
                  style={{
                    zIndex: index + 1,
                    marginLeft: overlap,
                  }}
                  initial={false}
                  animate={{ rotate: rot }}
                  whileHover={{
                    rotate: 0,
                    y: chaosHoverLift(chaosFactor),
                    scale: 1.04,
                    zIndex: 40,
                  }}
                  whileTap={{ scale: 0.98 }}
                  drag={chaosFactor > 0.2}
                  dragConstraints={{ left: -40, right: 40, top: -30, bottom: 30 }}
                  dragElastic={0.12}
                  transition={chaosSpring(chaosFactor)}
                >
                  <div className="rounded-[2px] border border-black/40 bg-[#f4efe6] p-2 shadow-[0_18px_40px_rgba(0,0,0,0.45)]">
                    <div
                      className="aspect-[4/3] w-full rounded-[1px]"
                      style={{
                        background:
                          HINT_GRADIENTS[memory.imageHint ?? "note"] ??
                          HINT_GRADIENTS.note,
                      }}
                    />
                    <div className="mt-2 space-y-0.5 px-0.5 pb-1">
                      <p
                        className="text-[15px] leading-tight text-zinc-900"
                        style={{ fontFamily: "var(--font-hand), cursive" }}
                      >
                        {memory.title}
                      </p>
                      <p className="font-mono text-[10px] text-zinc-600">
                        {memory.date}
                        {memory.location ? ` · ${memory.location}` : ""}
                      </p>
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </ModuleShell>

      <AnimatePresence>
        {active ? (
          <motion.div
            className="fixed inset-0 z-[85] flex items-center justify-center bg-black/70 p-4 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
          >
            <motion.div
              role="dialog"
              aria-modal
              className="relative w-full max-w-md overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] shadow-2xl"
              initial={{ scale: 0.92, y: 16 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ type: "spring", stiffness: 320, damping: 24 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div
                className="h-44 w-full"
                style={{
                  background:
                    HINT_GRADIENTS[active.imageHint ?? "note"] ??
                    HINT_GRADIENTS.note,
                }}
              />
              <button
                type="button"
                aria-label="Close"
                className="absolute right-3 top-3 rounded-full bg-black/40 p-1.5 text-white backdrop-blur"
                onClick={() => setActive(null)}
              >
                <X className="h-4 w-4" />
              </button>
              <div className="space-y-3 p-5">
                <div>
                  <h3 className="brand-mark text-2xl tracking-tight">
                    {active.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-[var(--text-muted)]">
                    {active.date}
                    {active.mood ? ` · ${active.mood}` : ""}
                  </p>
                </div>
                <p className="text-sm leading-relaxed text-[var(--text)]/90">
                  {active.note}
                </p>
                {active.location ? (
                  <p className="inline-flex items-center gap-1.5 text-xs text-[var(--accent)]">
                    <MapPin className="h-3.5 w-3.5" />
                    {active.location}
                  </p>
                ) : null}
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
