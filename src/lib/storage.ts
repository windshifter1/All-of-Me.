import { defaultState, STATE_VERSION, STORAGE_KEY } from "./defaults";
import type { AppState } from "./types";

export function loadState(): AppState {
  if (typeof window === "undefined") return defaultState();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    const parsed = JSON.parse(raw) as AppState;
    if (!parsed || typeof parsed !== "object") return defaultState();
    const base = defaultState();
    return {
      version: STATE_VERSION,
      settings: { ...base.settings, ...parsed.settings },
      data: {
        memories: parsed.data?.memories ?? base.data.memories,
        screenshots: parsed.data?.screenshots ?? base.data.screenshots,
        schedule: parsed.data?.schedule ?? base.data.schedule,
        pulse: { ...base.data.pulse, ...parsed.data?.pulse },
        projects: parsed.data?.projects ?? base.data.projects,
      },
    };
  } catch {
    return defaultState();
  }
}

export function saveState(state: AppState): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // quota / private mode — ignore
  }
}

export function exportStateJson(state: AppState): string {
  return JSON.stringify(state, null, 2);
}

export function importStateJson(json: string): AppState {
  const parsed = JSON.parse(json) as AppState;
  if (!parsed?.settings || !parsed?.data) {
    throw new Error("Invalid All-of-Me backup");
  }
  const base = defaultState();
  return {
    version: STATE_VERSION,
    settings: { ...base.settings, ...parsed.settings },
    data: {
      memories: parsed.data.memories ?? base.data.memories,
      screenshots: parsed.data.screenshots ?? base.data.screenshots,
      schedule: parsed.data.schedule ?? base.data.schedule,
      pulse: { ...base.data.pulse, ...parsed.data.pulse },
      projects: parsed.data.projects ?? base.data.projects,
    },
  };
}

export function uid(prefix = "id"): string {
  return `${prefix}_${Math.random().toString(36).slice(2, 9)}_${Date.now().toString(36)}`;
}
