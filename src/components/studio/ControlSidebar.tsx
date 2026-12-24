"use client";

import React from "react";
import { Eraser, RotateCcw, Sparkles } from "lucide-react";
import { DICTIONARIES, Locale } from "@/lib/i18n";
import {
  DailyPlannerConfig,
  EngineType,
  FontStyle,
  HabitTrackerConfig,
  PaperSize,
  THEME_PALETTES,
  ThemeKey,
} from "@/lib/templates/types";

interface ControlSidebarProps {
  locale: Locale;
  engine: EngineType;
  paper: PaperSize;
  themeKey: ThemeKey;
  fontStyle: FontStyle;
  dailyConfig?: DailyPlannerConfig;
  habitConfig?: HabitTrackerConfig;
  onChangePaper: (paper: PaperSize) => void;
  onChangeTheme: (theme: ThemeKey) => void;
  onChangeFont: (font: FontStyle) => void;
  onChangeDailyConfig?: (updater: (prev: DailyPlannerConfig) => DailyPlannerConfig) => void;
  onChangeHabitConfig?: (updater: (prev: HabitTrackerConfig) => HabitTrackerConfig) => void;
  onFillSamples: () => void;
  onClearText: () => void;
  onResetDefaults: () => void;
}

function SegmentedButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-all cursor-pointer text-center ${
        active
          ? "bg-stone-900 text-white shadow-xs"
          : "text-stone-600 hover:text-stone-900 hover:bg-stone-100/80"
      }`}
    >
      {children}
    </button>
  );
}

function ToggleRow({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (val: boolean) => void;
}) {
  return (
    <label className="flex items-center justify-between py-1.5 cursor-pointer group">
      <span className="text-xs text-stone-700 group-hover:text-stone-950 transition-colors">
        {label}
      </span>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative inline-flex h-5 w-9 shrink-0 rounded-full border-2 border-transparent transition-colors cursor-pointer ${
          checked ? "bg-stone-900" : "bg-stone-200"
        }`}
      >
        <span
          className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow-xs transition-transform ${
            checked ? "translate-x-4" : "translate-x-0"
          }`}
        />
      </button>
    </label>
  );
}

export function ControlSidebar({
  locale,
  engine,
  paper,
  themeKey,
  fontStyle,
  dailyConfig,
  habitConfig,
  onChangePaper,
  onChangeTheme,
  onChangeFont,
  onChangeDailyConfig,
  onChangeHabitConfig,
  onFillSamples,
  onClearText,
  onResetDefaults,
}: ControlSidebarProps) {
  const dict = DICTIONARIES[locale];
  const s = dict.studio;

  return (
    <aside className="space-y-5 text-stone-800">
      {/* Paper Size */}
      <div>
        <div className="text-[11px] font-semibold uppercase tracking-wider text-stone-500 mb-2">
          {s.paperSize}
        </div>
        <div className="grid grid-cols-2 gap-1 p-1 bg-stone-100 rounded-lg border border-stone-200/80">
          <SegmentedButton active={paper === "a4"} onClick={() => onChangePaper("a4")}>
            {s.paperA4}
          </SegmentedButton>
          <SegmentedButton active={paper === "letter"} onClick={() => onChangePaper("letter")}>
            {s.paperLetter}
          </SegmentedButton>
        </div>
      </div>

      {/* Ink Palette */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-stone-500">
            {s.themeColor}
          </span>
          <span className="text-[11px] text-stone-500">
            {THEME_PALETTES[themeKey].label[locale]}
          </span>
        </div>
        <div className="flex items-center gap-2.5">
          {(Object.keys(THEME_PALETTES) as ThemeKey[]).map((key) => {
            const p = THEME_PALETTES[key];
            const isActive = themeKey === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => onChangeTheme(key)}
                title={p.label[locale]}
                aria-label={p.label[locale]}
                className={`w-8 h-8 rounded-full flex items-center justify-center transition-transform cursor-pointer ${
                  isActive ? "scale-110 ring-2 ring-offset-2 ring-stone-900" : "hover:scale-105"
                }`}
                style={{ backgroundColor: p.accent }}
              >
                {isActive && <span className="w-2 h-2 rounded-full bg-white" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Typography */}
      <div>
        <div className="text-[11px] font-semibold uppercase tracking-wider text-stone-500 mb-2">
          {s.typography}
        </div>
        <div className="grid grid-cols-3 gap-1 p-1 bg-stone-100 rounded-lg border border-stone-200/80">
          <SegmentedButton
            active={fontStyle === "sans"}
            onClick={() => onChangeFont("sans")}
          >
            {s.fontSans}
          </SegmentedButton>
          <SegmentedButton
            active={fontStyle === "serif"}
            onClick={() => onChangeFont("serif")}
          >
            {s.fontSerif}
          </SegmentedButton>
          <SegmentedButton
            active={fontStyle === "mono"}
            onClick={() => onChangeFont("mono")}
          >
            {s.fontMono}
          </SegmentedButton>
        </div>
      </div>

      <div className="h-px bg-stone-200/80" />

      {/* DAILY PLANNER CONTROLS */}
      {engine === "daily-planner" && dailyConfig && onChangeDailyConfig && (
        <div className="space-y-4">
          {/* Time Granularity */}
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-wider text-stone-500 mb-2">
              {s.timeInterval}
            </div>
            <div className="grid grid-cols-3 gap-1 p-1 bg-stone-100 rounded-lg border border-stone-200/80">
              <SegmentedButton
                active={dailyConfig.intervalMinutes === 15}
                onClick={() =>
                  onChangeDailyConfig((prev) => ({ ...prev, intervalMinutes: 15 }))
                }
              >
                {s.interval15}
              </SegmentedButton>
              <SegmentedButton
                active={dailyConfig.intervalMinutes === 30}
                onClick={() =>
                  onChangeDailyConfig((prev) => ({ ...prev, intervalMinutes: 30 }))
                }
              >
                {s.interval30}
              </SegmentedButton>
              <SegmentedButton
                active={dailyConfig.intervalMinutes === 60}
                onClick={() =>
                  onChangeDailyConfig((prev) => ({ ...prev, intervalMinutes: 60 }))
                }
              >
                {s.interval60}
              </SegmentedButton>
            </div>
          </div>

          {/* Start & End Hour */}
          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label
                htmlFor="start-hour-select"
                className="block text-[11px] font-semibold uppercase tracking-wider text-stone-500 mb-1.5"
              >
                {s.startHour}
              </label>
              <select
                id="start-hour-select"
                value={dailyConfig.startHour}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  onChangeDailyConfig((prev) => ({
                    ...prev,
                    startHour: val,
                    endHour: Math.max(prev.endHour, val + 4),
                  }));
                }}
                className="w-full rounded-lg border border-stone-200 bg-white px-2.5 py-1.5 text-xs font-medium text-stone-800 outline-none focus:border-stone-900"
              >
                {[5, 6, 7, 8, 9, 10].map((h) => (
                  <option key={h} value={h}>
                    {String(h).padStart(2, "0")}:00
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label
                htmlFor="end-hour-select"
                className="block text-[11px] font-semibold uppercase tracking-wider text-stone-500 mb-1.5"
              >
                {s.endHour}
              </label>
              <select
                id="end-hour-select"
                value={dailyConfig.endHour}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  onChangeDailyConfig((prev) => ({
                    ...prev,
                    endHour: Math.max(val, prev.startHour + 4),
                  }));
                }}
                className="w-full rounded-lg border border-stone-200 bg-white px-2.5 py-1.5 text-xs font-medium text-stone-800 outline-none focus:border-stone-900"
              >
                {[17, 18, 19, 20, 21, 22, 23].map((h) => (
                  <option key={h} value={h}>
                    {String(h).padStart(2, "0")}:00
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Clock Format */}
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-wider text-stone-500 mb-2">
              {s.timeFormat}
            </div>
            <div className="grid grid-cols-2 gap-1 p-1 bg-stone-100 rounded-lg border border-stone-200/80">
              <SegmentedButton
                active={!dailyConfig.use24Hour}
                onClick={() =>
                  onChangeDailyConfig((prev) => ({ ...prev, use24Hour: false }))
                }
              >
                {s.format12h}
              </SegmentedButton>
              <SegmentedButton
                active={dailyConfig.use24Hour}
                onClick={() =>
                  onChangeDailyConfig((prev) => ({ ...prev, use24Hour: true }))
                }
              >
                {s.format24h}
              </SegmentedButton>
            </div>
          </div>

          {/* Notes Grid Style */}
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-wider text-stone-500 mb-2">
              {s.notesStyle}
            </div>
            <div className="grid grid-cols-3 gap-1 p-1 bg-stone-100 rounded-lg border border-stone-200/80">
              <SegmentedButton
                active={dailyConfig.notesStyle === "dot"}
                onClick={() =>
                  onChangeDailyConfig((prev) => ({ ...prev, notesStyle: "dot" }))
                }
              >
                {s.notesDot}
              </SegmentedButton>
              <SegmentedButton
                active={dailyConfig.notesStyle === "lined"}
                onClick={() =>
                  onChangeDailyConfig((prev) => ({ ...prev, notesStyle: "lined" }))
                }
              >
                {s.notesLined}
              </SegmentedButton>
              <SegmentedButton
                active={dailyConfig.notesStyle === "blank"}
                onClick={() =>
                  onChangeDailyConfig((prev) => ({ ...prev, notesStyle: "blank" }))
                }
              >
                {s.notesBlank}
              </SegmentedButton>
            </div>
          </div>

          {/* Sheet Sections */}
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-wider text-stone-500 mb-1">
              {s.modules}
            </div>
            <div className="divide-y divide-stone-100">
              <ToggleRow
                label={s.showPriorities}
                checked={dailyConfig.showPriorities}
                onChange={(val) =>
                  onChangeDailyConfig((prev) => ({ ...prev, showPriorities: val }))
                }
              />
              <ToggleRow
                label={s.showTodos}
                checked={dailyConfig.showTodos}
                onChange={(val) =>
                  onChangeDailyConfig((prev) => ({ ...prev, showTodos: val }))
                }
              />
              <ToggleRow
                label={s.showWellness}
                checked={dailyConfig.showWellnessBar}
                onChange={(val) =>
                  onChangeDailyConfig((prev) => ({ ...prev, showWellnessBar: val }))
                }
              />
              <ToggleRow
                label={s.adhdMode}
                checked={dailyConfig.adhdMode}
                onChange={(val) =>
                  onChangeDailyConfig((prev) => ({ ...prev, adhdMode: val }))
                }
              />
            </div>
          </div>
        </div>
      )}

      {/* HABIT TRACKER CONTROLS */}
      {engine === "habit-tracker" && habitConfig && onChangeHabitConfig && (
        <div className="space-y-4">
          {/* Layout Mode */}
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-wider text-stone-500 mb-2">
              {s.layoutMode}
            </div>
            <div className="grid grid-cols-2 gap-1 p-1 bg-stone-100 rounded-lg border border-stone-200/80">
              <SegmentedButton
                active={habitConfig.layoutMode === "30-day"}
                onClick={() =>
                  onChangeHabitConfig((prev) => ({ ...prev, layoutMode: "30-day" }))
                }
              >
                {s.mode30Day}
              </SegmentedButton>
              <SegmentedButton
                active={habitConfig.layoutMode === "weekly"}
                onClick={() =>
                  onChangeHabitConfig((prev) => ({ ...prev, layoutMode: "weekly" }))
                }
              >
                {s.modeWeekly}
              </SegmentedButton>
              <SegmentedButton
                active={habitConfig.layoutMode === "75-hard"}
                onClick={() =>
                  onChangeHabitConfig((prev) => ({ ...prev, layoutMode: "75-hard" }))
                }
              >
                {s.mode75Hard}
              </SegmentedButton>
              <SegmentedButton
                active={habitConfig.layoutMode === "100-day"}
                onClick={() =>
                  onChangeHabitConfig((prev) => ({ ...prev, layoutMode: "100-day" }))
                }
              >
                {s.mode100Day}
              </SegmentedButton>
            </div>
          </div>

          {(habitConfig.layoutMode === "30-day" ||
            habitConfig.layoutMode === "weekly") && (
            <>
              {/* Habit Rows */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-stone-500">
                    {s.habitRows}
                  </span>
                  <span className="text-xs font-bold tabular-nums text-stone-900">
                    {habitConfig.habitCount}
                  </span>
                </div>
                <input
                  type="range"
                  min={5}
                  max={14}
                  value={habitConfig.habitCount}
                  onChange={(e) =>
                    onChangeHabitConfig((prev) => ({
                      ...prev,
                      habitCount: Number(e.target.value),
                    }))
                  }
                  aria-label={s.habitRows}
                  className="w-full accent-stone-900 cursor-pointer"
                />
              </div>

              {/* Check Shape */}
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-wider text-stone-500 mb-2">
                  {s.checkShape}
                </div>
                <div className="grid grid-cols-3 gap-1 p-1 bg-stone-100 rounded-lg border border-stone-200/80">
                  <SegmentedButton
                    active={habitConfig.checkShape === "circle"}
                    onClick={() =>
                      onChangeHabitConfig((prev) => ({ ...prev, checkShape: "circle" }))
                    }
                  >
                    {s.shapeCircle}
                  </SegmentedButton>
                  <SegmentedButton
                    active={habitConfig.checkShape === "square"}
                    onClick={() =>
                      onChangeHabitConfig((prev) => ({ ...prev, checkShape: "square" }))
                    }
                  >
                    {s.shapeSquare}
                  </SegmentedButton>
                  <SegmentedButton
                    active={habitConfig.checkShape === "star"}
                    onClick={() =>
                      onChangeHabitConfig((prev) => ({ ...prev, checkShape: "star" }))
                    }
                  >
                    {s.shapeStar}
                  </SegmentedButton>
                </div>
              </div>

              <ToggleRow
                label={s.showGoalCol}
                checked={habitConfig.showStreakGoal}
                onChange={(val) =>
                  onChangeHabitConfig((prev) => ({ ...prev, showStreakGoal: val }))
                }
              />
            </>
          )}

          <ToggleRow
            label={s.showReflection}
            checked={habitConfig.showReflection}
            onChange={(val) =>
              onChangeHabitConfig((prev) => ({ ...prev, showReflection: val }))
            }
          />
        </div>
      )}

      <div className="h-px bg-stone-200/80" />

      {/* Content Utility Actions */}
      <div className="grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={onFillSamples}
          className="inline-flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-lg border border-stone-200 bg-white text-xs font-medium text-stone-700 hover:bg-stone-50 hover:text-stone-950 transition-colors cursor-pointer"
        >
          <Sparkles className="w-3.5 h-3.5" />
          {s.fillSamples}
        </button>
        <button
          type="button"
          onClick={onClearText}
          className="inline-flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-lg border border-stone-200 bg-white text-xs font-medium text-stone-700 hover:bg-stone-50 hover:text-stone-950 transition-colors cursor-pointer"
        >
          <Eraser className="w-3.5 h-3.5" />
          {s.clearAllText}
        </button>
      </div>

      <button
        type="button"
        onClick={onResetDefaults}
        className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-stone-500 hover:text-stone-800 hover:bg-stone-100 transition-colors cursor-pointer"
      >
        <RotateCcw className="w-3.5 h-3.5" />
        {s.resetDefaults}
      </button>
    </aside>
  );
}
