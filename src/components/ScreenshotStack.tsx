"use client";

import { motion } from "framer-motion";
import { Pin, RefreshCw } from "lucide-react";
import { useBoard } from "@/context/BoardContext";
import { chaosHoverLift, chaosOverlap, chaosRotation, chaosSpring } from "@/lib/chaos";
import { ModuleShell } from "./ModuleShell";

const KIND_LABEL = {
  ui: "UI",
  tweet: "Tweet",
  code: "Code",
  photo: "Still",
} as const;

export function ScreenshotStack() {
  const { data, chaosFactor, cycleScreenshot, pinScreenshot } = useBoard();
  const ordered = [...data.screenshots].sort((a, b) =>
    a.pinned === b.pinned ? 0 : a.pinned ? -1 : 1,
  );

  return (
    <ModuleShell
      title="Screenshot Stack"
      subtitle="Fanned deck — hover to fan"
      action={
        <button
          type="button"
          onClick={cycleScreenshot}
          className="inline-flex items-center gap-1 rounded-full border border-[var(--border)] bg-white/5 px-2.5 py-1 text-[11px] text-[var(--text)] transition hover:border-[var(--accent)]"
        >
          <RefreshCw className="h-3.5 w-3.5" />
          Cycle
        </button>
      }
    >
      <div className="relative mx-auto h-[240px] w-full max-w-[280px] perspective-[900px]">
        {ordered.map((shot, index) => {
          const baseRot = chaosRotation(shot.rotation, chaosFactor);
          const fan = chaosFactor * (index - (ordered.length - 1) / 2) * 7;
          const x = chaosOverlap(index, chaosFactor) + index * 10 * chaosFactor;
          return (
            <motion.article
              key={shot.id}
              className="absolute left-1/2 top-4 w-[200px] -translate-x-1/2 cursor-grab active:cursor-grabbing"
              style={{ zIndex: ordered.length - index }}
              initial={false}
              animate={{
                rotate: baseRot + fan * 0.35,
                x: x - 20 * chaosFactor,
                y: index * 6 * chaosFactor,
              }}
              whileHover={{
                rotate: 0,
                y: chaosHoverLift(chaosFactor) - 8,
                x: (index - 2) * 28 * Math.max(chaosFactor, 0.35),
                scale: 1.05,
                zIndex: 50,
              }}
              drag
              dragConstraints={{ left: -30, right: 30, top: -20, bottom: 20 }}
              transition={chaosSpring(chaosFactor)}
            >
              <div
                className="overflow-hidden rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card)] shadow-[0_20px_50px_rgba(0,0,0,0.5)] backdrop-blur-md"
                style={{
                  boxShadow: `0 20px 50px rgba(0,0,0,0.5), 0 0 0 1px ${shot.accent}33`,
                }}
              >
                <div
                  className="flex h-28 items-end px-3 pb-2"
                  style={{
                    background: `linear-gradient(145deg, ${shot.accent}33, transparent 60%), linear-gradient(180deg,#111,#1a1a22)`,
                  }}
                >
                  <span className="rounded-full border border-white/15 bg-black/35 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-white/80">
                    {KIND_LABEL[shot.kind]}
                  </span>
                </div>
                <div className="space-y-2 p-3">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-sm font-medium leading-snug">
                      {shot.title}
                    </h3>
                    <button
                      type="button"
                      aria-label={shot.pinned ? "Unpin" : "Pin"}
                      onClick={(e) => {
                        e.stopPropagation();
                        pinScreenshot(shot.id);
                      }}
                      className={`rounded-md p-1 transition ${shot.pinned ? "text-[var(--accent-2)]" : "text-[var(--text-muted)] hover:text-[var(--text)]"}`}
                    >
                      <Pin className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <p className="font-mono text-[11px] leading-relaxed text-[var(--text-muted)]">
                    {shot.caption}
                  </p>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>
    </ModuleShell>
  );
}
