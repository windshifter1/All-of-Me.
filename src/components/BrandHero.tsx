"use client";

import { motion } from "framer-motion";
import { useBoard } from "@/context/BoardContext";

export function BrandHero() {
  const { chaosFactor } = useBoard();

  return (
    <motion.section
      layout
      className="brand-hero glass-panel relative col-span-full overflow-hidden"
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: "spring", stiffness: 200, damping: 22 }}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-80"
        style={{
          background:
            "linear-gradient(120deg, color-mix(in oklab, var(--accent) 18%, transparent), transparent 42%), linear-gradient(300deg, color-mix(in oklab, var(--accent-2) 14%, transparent), transparent 50%)",
        }}
      />
      <div className="noise-veil absolute inset-0" />
      <div className="relative z-10 flex flex-col justify-between gap-6 px-6 py-8 md:flex-row md:items-end md:px-10 md:py-10">
        <div>
          <motion.p
            className="font-mono text-[11px] uppercase tracking-[0.28em] text-[var(--accent)]"
            animate={{ opacity: [0.55, 1, 0.55] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
          >
            Personal OS · local-first
          </motion.p>
          <h1
            className="brand-mark mt-3 text-5xl leading-[0.92] tracking-tight md:text-7xl lg:text-8xl"
            style={{
              transform: `rotate(${(-1.2 * chaosFactor).toFixed(2)}deg)`,
            }}
          >
            Me.
          </h1>
          <p className="mt-3 max-w-md text-base text-[var(--text-muted)] md:text-lg">
            All of Me. — a montage board for memories, pulse, projects, and the
            tools that keep the day moving.
          </p>
        </div>
        <div className="font-mono text-xs text-[var(--text-muted)]">
          <div className="rounded-full border border-[var(--border-strong)] bg-black/30 px-3 py-1.5 backdrop-blur-md">
            Cmd/Ctrl + K · capture anything
          </div>
        </div>
      </div>
    </motion.section>
  );
}
