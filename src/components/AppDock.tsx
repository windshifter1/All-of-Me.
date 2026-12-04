"use client";

import { motion } from "framer-motion";
import {
  FileText,
  GitBranch,
  Music,
  PenTool,
  Sparkles,
  SquareKanban,
  ExternalLink,
  type LucideIcon,
} from "lucide-react";
import { useBoard } from "@/context/BoardContext";

const ICONS: Record<string, LucideIcon> = {
  FileText,
  PenTool,
  Figma: PenTool,
  GitBranch,
  Github: GitBranch,
  SquareKanban,
  Music,
  Sparkles,
  ExternalLink,
};

export function AppDock() {
  const { settings } = useBoard();

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-40 flex justify-center pb-4 md:pb-6">
      <motion.nav
        aria-label="Favorite apps"
        className="pointer-events-auto flex items-end gap-1 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-2.5 py-2 shadow-[0_20px_60px_rgba(0,0,0,0.55)] backdrop-blur-md md:gap-1.5 md:px-3"
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 22, delay: 0.15 }}
      >
        {settings.dock.map((item) => {
          const Icon = ICONS[item.icon] ?? ExternalLink;
          return (
            <motion.a
              key={item.id}
              href={item.url}
              target="_blank"
              rel="noreferrer"
              title={item.label}
              className="group relative flex h-11 w-11 items-center justify-center rounded-xl border border-transparent bg-white/5 text-[var(--text)] transition hover:border-[var(--border-strong)] hover:bg-white/10 md:h-12 md:w-12"
              whileHover={{ y: -10, scale: 1.18 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 400, damping: 18 }}
            >
              <Icon className="h-5 w-5" />
              <span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md border border-[var(--border)] bg-black/80 px-2 py-0.5 font-mono text-[10px] opacity-0 backdrop-blur transition group-hover:opacity-100">
                {item.label}
              </span>
            </motion.a>
          );
        })}
      </motion.nav>
    </div>
  );
}
