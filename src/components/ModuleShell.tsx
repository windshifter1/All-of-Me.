"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface ModuleShellProps {
  title: string;
  subtitle?: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
  wide?: boolean;
}

export function ModuleShell({
  title,
  subtitle,
  action,
  children,
  className = "",
  wide,
}: ModuleShellProps) {
  return (
    <motion.section
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 260, damping: 24 }}
      className={`module-shell glass-panel relative flex flex-col overflow-hidden ${wide ? "md:col-span-2" : ""} ${className}`}
    >
      <header className="flex items-start justify-between gap-3 border-b border-[var(--border)] px-4 py-3 md:px-5">
        <div>
          <h2 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--text-muted)]">
            {title}
          </h2>
          {subtitle ? (
            <p className="mt-1 text-sm text-[var(--text)]/90">{subtitle}</p>
          ) : null}
        </div>
        {action}
      </header>
      <div className="relative min-h-0 flex-1 p-4 md:p-5">{children}</div>
    </motion.section>
  );
}
