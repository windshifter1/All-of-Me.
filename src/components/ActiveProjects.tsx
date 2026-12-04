"use client";

import { ExternalLink } from "lucide-react";
import { motion } from "framer-motion";
import { useBoard } from "@/context/BoardContext";
import { ModuleShell } from "./ModuleShell";

const STATUS_STYLE = {
  active: "text-[var(--accent)] border-[var(--accent)]/40",
  paused: "text-[var(--accent-2)] border-[var(--accent-2)]/40",
  shipped: "text-[var(--text-muted)] border-[var(--border-strong)]",
} as const;

export function ActiveProjects() {
  const { data } = useBoard();

  return (
    <ModuleShell title="Active Projects" subtitle="Status · progress · launch">
      <div className="grid gap-3">
        {data.projects.map((project, index) => (
          <motion.article
            key={project.id}
            className="rounded-xl border border-[var(--border)] bg-white/[0.03] p-3.5 transition hover:border-[var(--border-strong)]"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="text-sm font-medium">{project.name}</h3>
                <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
                  {project.blurb}
                </p>
              </div>
              <span
                className={`shrink-0 rounded-full border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wide ${STATUS_STYLE[project.status]}`}
              >
                {project.status}
              </span>
            </div>
            <div className="mt-3">
              <div className="mb-1 flex justify-between font-mono text-[10px] text-[var(--text-muted)]">
                <span>Progress</span>
                <span>{project.progress}%</span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                <motion.div
                  className="h-full rounded-full bg-[var(--accent)]"
                  initial={{ width: 0 }}
                  animate={{ width: `${project.progress}%` }}
                  transition={{ type: "spring", stiffness: 120, damping: 20 }}
                />
              </div>
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-1.5">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-[var(--border)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--text-muted)]"
                >
                  {tag}
                </span>
              ))}
              {project.link ? (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                  className="ml-auto inline-flex items-center gap-1 text-[11px] text-[var(--accent)] hover:underline"
                >
                  Launch <ExternalLink className="h-3 w-3" />
                </a>
              ) : null}
            </div>
          </motion.article>
        ))}
      </div>
    </ModuleShell>
  );
}
