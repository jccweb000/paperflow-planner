export type EngineType = "daily-planner" | "habit-tracker";
export type PaperSize = "a4" | "letter";
export type ThemeKey = "charcoal" | "sage" | "terracotta" | "nordic" | "rose";
export type FontStyle = "sans" | "serif" | "mono";

export interface ThemePalette {
  key: ThemeKey;
  label: { en: string; zh: string };
  accent: string;
  soft: string;
  border: string;
  muted: string;
  badgeText: string;
}

export const THEME_PALETTES: Record<ThemeKey, ThemePalette> = {
  charcoal: {
    key: "charcoal",
    label: { en: "Charcoal", zh: "极简炭黑" },
    accent: "#1F2937",
    soft: "#F3F4F6",
    border: "#D1D5DB",
    muted: "#6B7280",
    badgeText: "#111827",
  },
  sage: {
    key: "sage",
    label: { en: "Sage", zh: "鼠尾草绿" },
    accent: "#3D6352",
    soft: "#EDF3F0",
    border: "#C5D6CD",
    muted: "#5A786A",
    badgeText: "#284538",
  },
  terracotta: {
    key: "terracotta",
    label: { en: "Terracotta", zh: "暖陶土橘" },
    accent: "#9C4A32",
    soft: "#FAF0EC",
    border: "#E4C5BA",
    muted: "#9A6758",
    badgeText: "#7A3723",
  },
  nordic: {
    key: "nordic",
    label: { en: "Nordic", zh: "北欧雾蓝" },
    accent: "#3B5B7C",
    soft: "#EEF3F8",
    border: "#C4D4E4",
    muted: "#5B748F",
    badgeText: "#27405B",
  },
  rose: {
    key: "rose",
    label: { en: "Dusty Rose", zh: "烟粉玫瑰" },
    accent: "#8E4B5C",
    soft: "#F9EFF2",
    border: "#DFC5CC",
    muted: "#8C636E",
    badgeText: "#6D3543",
  },
};

export const PAPER_DIMENSIONS: Record<
  PaperSize,
  { widthPx: number; heightPx: number; widthMm: number; heightMm: number; cssPage: string }
> = {
  a4: {
    widthPx: 794,
    heightPx: 1123,
    widthMm: 210,
    heightMm: 297,
    cssPage: "A4 portrait",
  },
  letter: {
    widthPx: 816,
    heightPx: 1056,
    widthMm: 215.9,
    heightMm: 279.4,
    cssPage: "letter portrait",
  },
};

export interface DailyPlannerConfig {
  startHour: number;
  endHour: number;
  intervalMinutes: 15 | 30 | 60;
  use24Hour: boolean;
  showPriorities: boolean;
  showTodos: boolean;
  notesStyle: "dot" | "lined" | "blank";
  showWellnessBar: boolean;
  adhdMode: boolean;
  samplePriorities?: { en: string[]; zh: string[] };
  sampleTodos?: { en: string[]; zh: string[] };
  sampleSlots?: { en: Record<string, string>; zh: Record<string, string> };
}

export interface HabitTrackerConfig {
  layoutMode: "30-day" | "weekly" | "75-hard" | "100-day";
  habitCount: number;
  checkShape: "circle" | "square" | "star";
  showStreakGoal: boolean;
  showReflection: boolean;
  presetHabits: { en: string[]; zh: string[] };
  presetGoals?: string[];
  presetRules?: { en: string[]; zh: string[] };
}

export interface LocalizedTemplateCopy {
  cardTitle: string;
  cardSummary: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  subtitle: string;
  sheetDefaultTitle: string;
  badge: string;
  guideTitle: string;
  guideParagraphs: string[];
  tips: { title: string; body: string }[];
  faqs: { question: string; answer: string }[];
}

export interface TemplateDefinition {
  slug: string;
  engine: EngineType;
  defaultPaper: PaperSize;
  defaultTheme: ThemeKey;
  defaultFont: FontStyle;
  dailyDefaults?: DailyPlannerConfig;
  habitDefaults?: HabitTrackerConfig;
  locales: Record<"en" | "zh", LocalizedTemplateCopy>;
  relatedSlugs: string[];
}
