"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { defaultState } from "@/lib/defaults";
import {
  exportStateJson,
  importStateJson,
  loadState,
  saveState,
  uid,
} from "@/lib/storage";
import type {
  AppSettings,
  AppState,
  BoardData,
  DockItem,
  Memory,
  ModuleId,
  Project,
  ScheduleItem,
} from "@/lib/types";

interface BoardContextValue {
  hydrated: boolean;
  state: AppState;
  settings: AppSettings;
  data: BoardData;
  chaosFactor: number;
  updateSettings: (patch: Partial<AppSettings>) => void;
  setModules: (modules: ModuleId[]) => void;
  setDock: (dock: DockItem[]) => void;
  addMemory: (partial?: Partial<Memory>) => Memory;
  addScheduleItem: (partial?: Partial<ScheduleItem>) => ScheduleItem;
  toggleScheduleDone: (id: string) => void;
  updatePulse: (patch: Partial<BoardData["pulse"]>) => void;
  cycleScreenshot: () => void;
  pinScreenshot: (id: string) => void;
  updateProject: (id: string, patch: Partial<Project>) => void;
  exportJson: () => string;
  importJson: (json: string) => void;
  resetAll: () => void;
}

const BoardContext = createContext<BoardContextValue | null>(null);

export function BoardProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>(() => defaultState());
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setState(loadState());
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    saveState(state);
  }, [state, hydrated]);

  const updateSettings = useCallback((patch: Partial<AppSettings>) => {
    setState((s) => ({ ...s, settings: { ...s.settings, ...patch } }));
  }, []);

  const setModules = useCallback((modules: ModuleId[]) => {
    setState((s) => ({ ...s, settings: { ...s.settings, modules } }));
  }, []);

  const setDock = useCallback((dock: DockItem[]) => {
    setState((s) => ({ ...s, settings: { ...s.settings, dock } }));
  }, []);

  const addMemory = useCallback((partial?: Partial<Memory>) => {
    const memory: Memory = {
      id: uid("m"),
      title: partial?.title ?? "Untitled frame",
      note: partial?.note ?? "Captured from Spotlight.",
      date: partial?.date ?? new Date().toISOString().slice(0, 10),
      location: partial?.location ?? "Here",
      mood: partial?.mood ?? "curious",
      color: partial?.color ?? "#1e293b",
      rotation: partial?.rotation ?? (Math.random() * 6 - 3),
      imageHint: partial?.imageHint ?? "note",
    };
    setState((s) => ({
      ...s,
      data: { ...s.data, memories: [memory, ...s.data.memories] },
    }));
    return memory;
  }, []);

  const addScheduleItem = useCallback((partial?: Partial<ScheduleItem>) => {
    const item: ScheduleItem = {
      id: uid("t"),
      time: partial?.time ?? new Date().toTimeString().slice(0, 5),
      title: partial?.title ?? "Quick task",
      detail: partial?.detail ?? "Added via Spotlight",
      done: false,
    };
    setState((s) => ({
      ...s,
      data: { ...s.data, schedule: [...s.data.schedule, item] },
    }));
    return item;
  }, []);

  const toggleScheduleDone = useCallback((id: string) => {
    setState((s) => ({
      ...s,
      data: {
        ...s.data,
        schedule: s.data.schedule.map((t) =>
          t.id === id ? { ...t, done: !t.done } : t,
        ),
      },
    }));
  }, []);

  const updatePulse = useCallback((patch: Partial<BoardData["pulse"]>) => {
    setState((s) => ({
      ...s,
      data: { ...s.data, pulse: { ...s.data.pulse, ...patch } },
    }));
  }, []);

  const cycleScreenshot = useCallback(() => {
    setState((s) => {
      const list = [...s.data.screenshots];
      if (list.length < 2) return s;
      const first = list.shift()!;
      list.push(first);
      return { ...s, data: { ...s.data, screenshots: list } };
    });
  }, []);

  const pinScreenshot = useCallback((id: string) => {
    setState((s) => ({
      ...s,
      data: {
        ...s.data,
        screenshots: s.data.screenshots.map((shot) =>
          shot.id === id
            ? { ...shot, pinned: !shot.pinned }
            : { ...shot, pinned: false },
        ),
      },
    }));
  }, []);

  const updateProject = useCallback((id: string, patch: Partial<Project>) => {
    setState((s) => ({
      ...s,
      data: {
        ...s.data,
        projects: s.data.projects.map((p) =>
          p.id === id ? { ...p, ...patch } : p,
        ),
      },
    }));
  }, []);

  const exportJson = useCallback(() => exportStateJson(state), [state]);

  const importJson = useCallback((json: string) => {
    setState(importStateJson(json));
  }, []);

  const resetAll = useCallback(() => {
    setState(defaultState());
  }, []);

  const chaosFactor = state.settings.chaos / 100;

  const value = useMemo<BoardContextValue>(
    () => ({
      hydrated,
      state,
      settings: state.settings,
      data: state.data,
      chaosFactor,
      updateSettings,
      setModules,
      setDock,
      addMemory,
      addScheduleItem,
      toggleScheduleDone,
      updatePulse,
      cycleScreenshot,
      pinScreenshot,
      updateProject,
      exportJson,
      importJson,
      resetAll,
    }),
    [
      hydrated,
      state,
      chaosFactor,
      updateSettings,
      setModules,
      setDock,
      addMemory,
      addScheduleItem,
      toggleScheduleDone,
      updatePulse,
      cycleScreenshot,
      pinScreenshot,
      updateProject,
      exportJson,
      importJson,
      resetAll,
    ],
  );

  return (
    <BoardContext.Provider value={value}>{children}</BoardContext.Provider>
  );
}

export function useBoard() {
  const ctx = useContext(BoardContext);
  if (!ctx) throw new Error("useBoard must be used within BoardProvider");
  return ctx;
}
