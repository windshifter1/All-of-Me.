export type ThemeId =
  | "obsidian-glass"
  | "editorial-zine"
  | "acid-synth"
  | "minimal-mono";

export type FontPairing = "geometric" | "editorial" | "mono-tech";

export type ModuleId =
  | "brand"
  | "memories"
  | "screenshots"
  | "schedule"
  | "projects";

export interface Memory {
  id: string;
  title: string;
  note: string;
  date: string;
  location?: string;
  mood?: string;
  color: string;
  rotation: number;
  imageHint?: string;
}

export interface Screenshot {
  id: string;
  title: string;
  caption: string;
  kind: "ui" | "tweet" | "code" | "photo";
  pinned?: boolean;
  rotation: number;
  accent: string;
}

export interface ScheduleItem {
  id: string;
  time: string;
  title: string;
  detail?: string;
  done?: boolean;
}

export interface PulseState {
  vibe: string;
  nowPlaying: string;
  focus: "Deep Focus" | "Open" | "Busy" | "Away";
}

export interface Project {
  id: string;
  name: string;
  status: "active" | "paused" | "shipped";
  progress: number;
  tags: string[];
  link?: string;
  blurb: string;
}

export interface DockItem {
  id: string;
  label: string;
  url: string;
  icon: string;
}

export interface AppSettings {
  theme: ThemeId;
  chaos: number;
  fontPairing: FontPairing;
  accentPrimary: string;
  accentSecondary: string;
  modules: ModuleId[];
  dock: DockItem[];
}

export interface BoardData {
  memories: Memory[];
  screenshots: Screenshot[];
  schedule: ScheduleItem[];
  pulse: PulseState;
  projects: Project[];
}

export interface AppState {
  settings: AppSettings;
  data: BoardData;
  version: number;
}

export type SpotlightAction =
  | { type: "filter"; query: string }
  | { type: "launch"; url: string; label: string }
  | { type: "add-memory" }
  | { type: "add-note" }
  | { type: "add-task" }
  | { type: "open-settings" };
