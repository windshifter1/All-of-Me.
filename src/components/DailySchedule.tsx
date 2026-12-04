"use client";

import { motion } from "framer-motion";
import { Headphones, Plus, Zap } from "lucide-react";
import { useBoard } from "@/context/BoardContext";
import { ModuleShell } from "./ModuleShell";

const FOCUS_COLORS = {
  "Deep Focus": "var(--accent)",
  Open: "var(--accent-2)",
  Busy: "#fb7185",
  Away: "var(--text-muted)",
} as const;

export function DailySchedule() {
  const { data, toggleScheduleDone, addScheduleItem, updatePulse } = useBoard();
  const today = new Date().toLocaleDateString(undefined, {
    weekday: "short",
    month: "short",
    day: "numeric",
  });

  return (
    <ModuleShell
      title="Daily Schedule & Pulse"
      subtitle={today}
      action={
        <button
          type="button"
          onClick={() => addScheduleItem({ title: "New beat" })}
          className="inline-flex items-center gap-1 rounded-full border border-[var(--border)] bg-white/5 px-2.5 py-1 text-[11px] transition hover:border-[var(--accent)]"
        >
          <Plus className="h-3.5 w-3.5" />
          Task
        </button>
      }
    >
      <div className="mb-4 flex flex-wrap gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-white/5 px-2.5 py-1 text-[11px]">
          <Zap className="h-3 w-3 text-[var(--accent-2)]" />
          <span className="text-[var(--text-muted)]">Vibe</span>
          <span>{data.pulse.vibe}</span>
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-white/5 px-2.5 py-1 text-[11px]">
          <Headphones className="h-3 w-3 text-[var(--accent)]" />
          <span className="max-w-[160px] truncate">{data.pulse.nowPlaying}</span>
        </span>
        <button
          type="button"
          onClick={() => {
            const order = ["Deep Focus", "Open", "Busy", "Away"] as const;
            const i = order.indexOf(data.pulse.focus);
            updatePulse({ focus: order[(i + 1) % order.length] });
          }}
          className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px]"
          style={{
            borderColor: FOCUS_COLORS[data.pulse.focus],
            color: FOCUS_COLORS[data.pulse.focus],
          }}
        >
          Focus · {data.pulse.focus}
        </button>
      </div>

      <ol className="relative space-y-0 border-l border-[var(--border)] pl-4">
        {data.schedule.map((item, index) => (
          <motion.li
            key={item.id}
            className="relative pb-4 last:pb-0"
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.04 }}
          >
            <span className="absolute -left-[21px] top-1.5 h-2.5 w-2.5 rounded-full border border-[var(--bg)] bg-[var(--accent)]" />
            <button
              type="button"
              onClick={() => toggleScheduleDone(item.id)}
              className="group flex w-full items-start gap-3 text-left"
            >
              <span className="w-12 shrink-0 font-mono text-[11px] text-[var(--text-muted)]">
                {item.time}
              </span>
              <span className="min-w-0">
                <span
                  className={`block text-sm ${item.done ? "text-[var(--text-muted)] line-through" : ""}`}
                >
                  {item.title}
                </span>
                {item.detail ? (
                  <span className="mt-0.5 block text-xs text-[var(--text-muted)]">
                    {item.detail}
                  </span>
                ) : null}
              </span>
            </button>
          </motion.li>
        ))}
      </ol>
    </ModuleShell>
  );
}
