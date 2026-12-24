"use client";

import React from "react";
import { DICTIONARIES, Locale } from "@/lib/i18n";
import {
  FontStyle,
  HabitTrackerConfig,
  PAPER_DIMENSIONS,
  PaperSize,
  THEME_PALETTES,
  ThemeKey,
} from "@/lib/templates/types";

export interface HabitSheetState {
  title: string;
  periodText: string;
  habits: string[];
  goals: string[];
  checkedCells: Record<string, boolean>; // key: `${row}-${col}` or `day-${n}`
  rules: string[];
  commitmentText: string;
  reflectionLeft: string;
  reflectionRight: string;
}

interface HabitTrackerSheetProps {
  locale: Locale;
  paper: PaperSize;
  themeKey: ThemeKey;
  fontStyle: FontStyle;
  config: HabitTrackerConfig;
  state: HabitSheetState;
  isExporting: boolean;
  onChangeState: (updater: (prev: HabitSheetState) => HabitSheetState) => void;
}

function ShapeMark({
  shape,
  checked,
  color,
  size = 12,
}: {
  shape: "circle" | "square" | "star";
  checked: boolean;
  color: string;
  size?: number;
}) {
  if (shape === "star") {
    return (
      <svg
        viewBox="0 0 24 24"
        style={{ width: size, height: size }}
        className="block"
      >
        <polygon
          points="12,2.5 14.9,8.6 21.6,9.5 16.7,14.1 17.9,20.8 12,17.6 6.1,20.8 7.3,14.1 2.4,9.5 9.1,8.6"
          fill={checked ? color : "none"}
          stroke={color}
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (shape === "square") {
    return (
      <svg
        viewBox="0 0 20 20"
        style={{ width: size, height: size }}
        className="block"
      >
        <rect
          x="2.5"
          y="2.5"
          width="15"
          height="15"
          rx="3"
          fill={checked ? color : "none"}
          stroke={color}
          strokeWidth="1.6"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 20 20"
      style={{ width: size, height: size }}
      className="block"
    >
      <circle
        cx="10"
        cy="10"
        r="7.5"
        fill={checked ? color : "none"}
        stroke={color}
        strokeWidth="1.6"
      />
    </svg>
  );
}

export function HabitTrackerSheet({
  locale,
  paper,
  themeKey,
  fontStyle,
  config,
  state,
  isExporting,
  onChangeState,
}: HabitTrackerSheetProps) {
  const dict = DICTIONARIES[locale];
  const dim = PAPER_DIMENSIONS[paper];
  const theme = THEME_PALETTES[themeKey];

  const fontClass =
    fontStyle === "serif"
      ? "font-sheet-serif"
      : fontStyle === "mono"
        ? "font-sheet-mono"
        : "font-sheet-sans";

  const toggleCell = (key: string) => {
    onChangeState((prev) => ({
      ...prev,
      checkedCells: {
        ...prev.checkedCells,
        [key]: !prev.checkedCells[key],
      },
    }));
  };

  const rows = Array.from({ length: config.habitCount }, (_, idx) => idx);

  return (
    <div
      id="printable-sheet"
      data-exporting={isExporting ? "true" : "false"}
      className={`bg-white text-stone-900 flex flex-col overflow-hidden select-none ${fontClass}`}
      style={{
        width: `${dim.widthPx}px`,
        height: `${dim.heightPx}px`,
        padding: "32px 34px 24px 34px",
      }}
    >
      {/* Top Header */}
      <header
        className="pb-3 mb-3.5 shrink-0 flex items-end justify-between gap-4"
        style={{ borderBottom: `1.5px solid ${theme.accent}` }}
      >
        <div className="flex-1 min-w-0">
          <input
            type="text"
            value={state.title}
            onChange={(e) =>
              onChangeState((prev) => ({ ...prev, title: e.target.value }))
            }
            aria-label="Habit tracker title"
            className="w-full bg-transparent outline-none font-bold tracking-tight text-[24px] leading-tight"
            style={{ color: theme.accent }}
          />
        </div>

        <div
          className="flex items-center gap-2 px-3 py-1.5 rounded-md shrink-0"
          style={{
            backgroundColor: theme.soft,
            border: `1px solid ${theme.border}`,
          }}
        >
          <span
            className="text-[9.5px] font-bold uppercase tracking-wider"
            style={{ color: theme.accent }}
          >
            {dict.paper.dateLabel}
          </span>
          <input
            type="text"
            value={state.periodText}
            placeholder={dict.paper.monthPlaceholder}
            onChange={(e) =>
              onChangeState((prev) => ({ ...prev, periodText: e.target.value }))
            }
            aria-label="Month or period"
            className="w-[130px] bg-transparent outline-none text-[11.5px] font-medium text-stone-800 placeholder:text-stone-400"
          />
        </div>
      </header>

      {/* LAYOUT 1: 30-DAY MATRIX */}
      {config.layoutMode === "30-day" && (
        <div className="flex-1 min-h-0 flex flex-col">
          {/* Matrix Header */}
          <div
            className="grid items-center pb-1.5 mb-1 shrink-0"
            style={{
              gridTemplateColumns: config.showStreakGoal
                ? "190px repeat(30, minmax(0, 1fr)) 40px"
                : "205px repeat(30, minmax(0, 1fr))",
              borderBottom: `1px solid ${theme.accent}`,
            }}
          >
            <div
              className="text-[9.5px] font-bold tracking-wider uppercase pr-2"
              style={{ color: theme.accent }}
            >
              {dict.paper.habitColumnLabel}
            </div>
            {Array.from({ length: 30 }, (_, d) => (
              <div
                key={d}
                className="text-center text-[8.5px] font-semibold tabular-nums"
                style={{
                  color: (d + 1) % 5 === 0 ? theme.accent : theme.muted,
                }}
              >
                {d + 1}
              </div>
            ))}
            {config.showStreakGoal && (
              <div
                className="text-center text-[8.5px] font-bold tracking-wider uppercase pl-1"
                style={{ color: theme.accent }}
              >
                {dict.paper.goalColumnLabel}
              </div>
            )}
          </div>

          {/* Matrix Rows */}
          <div className="flex-1 min-h-0 flex flex-col">
            {rows.map((rowIdx) => (
              <div
                key={rowIdx}
                className="grid items-center flex-1 min-h-0"
                style={{
                  gridTemplateColumns: config.showStreakGoal
                    ? "190px repeat(30, minmax(0, 1fr)) 40px"
                    : "205px repeat(30, minmax(0, 1fr))",
                  borderBottom: `1px solid ${theme.border}`,
                  backgroundColor: rowIdx % 2 === 1 ? `${theme.soft}66` : "transparent",
                }}
              >
                <div className="pr-2 flex items-center gap-1.5 min-w-0">
                  <span
                    className="text-[9px] font-semibold tabular-nums shrink-0"
                    style={{ color: theme.muted }}
                  >
                    {String(rowIdx + 1).padStart(2, "0")}
                  </span>
                  <input
                    type="text"
                    value={state.habits[rowIdx] ?? ""}
                    placeholder={dict.paper.habitPlaceholder}
                    onChange={(e) => {
                      const val = e.target.value;
                      onChangeState((prev) => {
                        const next = [...prev.habits];
                        next[rowIdx] = val;
                        return { ...prev, habits: next };
                      });
                    }}
                    aria-label={`Habit ${rowIdx + 1}`}
                    className="w-full bg-transparent outline-none text-[11px] font-medium text-stone-800 placeholder:text-stone-300 truncate"
                  />
                </div>

                {Array.from({ length: 30 }, (_, dayIdx) => {
                  const key = `30-${rowIdx}-${dayIdx}`;
                  const checked = Boolean(state.checkedCells[key]);
                  return (
                    <button
                      key={dayIdx}
                      type="button"
                      onClick={() => toggleCell(key)}
                      aria-label={`Row ${rowIdx + 1} Day ${dayIdx + 1}`}
                      className="h-full flex items-center justify-center cursor-pointer"
                      style={{
                        borderLeft:
                          dayIdx % 5 === 0
                            ? `1px solid ${theme.border}`
                            : `0.5px solid ${theme.border}55`,
                      }}
                    >
                      <ShapeMark
                        shape={config.checkShape}
                        checked={checked}
                        color={theme.accent}
                        size={config.habitCount > 11 ? 11 : 13}
                      />
                    </button>
                  );
                })}

                {config.showStreakGoal && (
                  <div
                    className="pl-1 flex items-center justify-center h-full"
                    style={{ borderLeft: `1px solid ${theme.border}` }}
                  >
                    <input
                      type="text"
                      value={state.goals[rowIdx] ?? ""}
                      placeholder="/30"
                      onChange={(e) => {
                        const val = e.target.value;
                        onChangeState((prev) => {
                          const next = [...prev.goals];
                          next[rowIdx] = val;
                          return { ...prev, goals: next };
                        });
                      }}
                      aria-label={`Goal for habit ${rowIdx + 1}`}
                      className="w-full text-center bg-transparent outline-none text-[10px] font-semibold tabular-nums text-stone-700 placeholder:text-stone-300"
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* LAYOUT 2: WEEKLY ROUTINE / CHORE / KIDS STAR CHART */}
      {config.layoutMode === "weekly" && (
        <div className="flex-1 min-h-0 flex flex-col">
          <div
            className="grid items-center pb-2 mb-1 shrink-0"
            style={{
              gridTemplateColumns: config.showStreakGoal
                ? "250px repeat(7, minmax(0, 1fr)) 54px"
                : "270px repeat(7, minmax(0, 1fr))",
              borderBottom: `1.5px solid ${theme.accent}`,
            }}
          >
            <div
              className="text-[10px] font-bold tracking-wider uppercase pr-3"
              style={{ color: theme.accent }}
            >
              {dict.paper.habitColumnLabel}
            </div>
            {dict.paper.weekdaysFull.map((day, idx) => (
              <div
                key={idx}
                className="text-center text-[10.5px] font-bold uppercase tracking-wider"
                style={{ color: theme.accent }}
              >
                {day}
              </div>
            ))}
            {config.showStreakGoal && (
              <div
                className="text-center text-[10px] font-bold uppercase tracking-wider"
                style={{ color: theme.accent }}
              >
                {dict.paper.goalColumnLabel}
              </div>
            )}
          </div>

          <div className="flex-1 min-h-0 flex flex-col">
            {rows.map((rowIdx) => (
              <div
                key={rowIdx}
                className="grid items-center flex-1 min-h-0"
                style={{
                  gridTemplateColumns: config.showStreakGoal
                    ? "250px repeat(7, minmax(0, 1fr)) 54px"
                    : "270px repeat(7, minmax(0, 1fr))",
                  borderBottom: `1px solid ${theme.border}`,
                  backgroundColor: rowIdx % 2 === 1 ? `${theme.soft}66` : "transparent",
                }}
              >
                <div className="pr-3 flex items-center gap-2 min-w-0">
                  <span
                    className="w-5 h-5 rounded-full text-[9.5px] font-bold flex items-center justify-center shrink-0"
                    style={{ backgroundColor: theme.soft, color: theme.accent }}
                  >
                    {rowIdx + 1}
                  </span>
                  <input
                    type="text"
                    value={state.habits[rowIdx] ?? ""}
                    placeholder={dict.paper.habitPlaceholder}
                    onChange={(e) => {
                      const val = e.target.value;
                      onChangeState((prev) => {
                        const next = [...prev.habits];
                        next[rowIdx] = val;
                        return { ...prev, habits: next };
                      });
                    }}
                    aria-label={`Weekly habit ${rowIdx + 1}`}
                    className="w-full bg-transparent outline-none text-[12px] font-medium text-stone-800 placeholder:text-stone-300"
                  />
                </div>

                {Array.from({ length: 7 }, (_, dayIdx) => {
                  const key = `w-${rowIdx}-${dayIdx}`;
                  const checked = Boolean(state.checkedCells[key]);
                  return (
                    <button
                      key={dayIdx}
                      type="button"
                      onClick={() => toggleCell(key)}
                      aria-label={`Weekly Row ${rowIdx + 1} Day ${dayIdx + 1}`}
                      className="h-full flex items-center justify-center cursor-pointer"
                      style={{ borderLeft: `1px solid ${theme.border}` }}
                    >
                      <ShapeMark
                        shape={config.checkShape}
                        checked={checked}
                        color={theme.accent}
                        size={config.habitCount > 10 ? 18 : 22}
                      />
                    </button>
                  );
                })}

                {config.showStreakGoal && (
                  <div
                    className="h-full flex items-center justify-center px-1"
                    style={{ borderLeft: `1px solid ${theme.border}` }}
                  >
                    <input
                      type="text"
                      value={state.goals[rowIdx] ?? ""}
                      placeholder="/7"
                      onChange={(e) => {
                        const val = e.target.value;
                        onChangeState((prev) => {
                          const next = [...prev.goals];
                          next[rowIdx] = val;
                          return { ...prev, goals: next };
                        });
                      }}
                      aria-label={`Weekly goal ${rowIdx + 1}`}
                      className="w-full text-center bg-transparent outline-none text-[11px] font-semibold text-stone-700 placeholder:text-stone-300"
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* LAYOUT 3: 75 HARD CHALLENGE */}
      {config.layoutMode === "75-hard" && (
        <div className="flex-1 min-h-0 flex flex-col gap-3.5">
          {/* 5 Editable Daily Core Rules */}
          <div
            className="rounded-lg p-3 shrink-0"
            style={{
              backgroundColor: theme.soft,
              border: `1px solid ${theme.border}`,
            }}
          >
            <div className="flex items-center justify-between mb-2">
              <h2
                className="text-[10.5px] font-bold tracking-widest uppercase"
                style={{ color: theme.accent }}
              >
                {dict.paper.coreRulesTitle}
              </h2>
              <span className="text-[9.5px] font-semibold" style={{ color: theme.muted }}>
                75 CONSECUTIVE DAYS
              </span>
            </div>
            <div className="grid grid-cols-1 gap-1.5">
              {Array.from({ length: 5 }, (_, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-2 bg-white/90 rounded px-2.5 py-1"
                  style={{ border: `1px solid ${theme.border}` }}
                >
                  <span
                    className="w-4 h-4 rounded text-[9.5px] font-bold flex items-center justify-center shrink-0 text-white"
                    style={{ backgroundColor: theme.accent }}
                  >
                    {idx + 1}
                  </span>
                  <input
                    type="text"
                    value={state.rules[idx] ?? ""}
                    placeholder={dict.paper.rulePlaceholder}
                    onChange={(e) => {
                      const val = e.target.value;
                      onChangeState((prev) => {
                        const next = [...prev.rules];
                        next[idx] = val;
                        return { ...prev, rules: next };
                      });
                    }}
                    aria-label={`Core rule ${idx + 1}`}
                    className="w-full bg-transparent outline-none text-[11px] font-medium text-stone-800 placeholder:text-stone-300"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* 75 Days Grid (15 cols x 5 rows) */}
          <div
            className="flex-1 min-h-0 grid grid-cols-10 gap-1.5"
            style={{ gridTemplateRows: "repeat(8, minmax(0, 1fr))" }}
          >
            {Array.from({ length: 75 }, (_, idx) => {
              const dayNum = idx + 1;
              const key = `75-${dayNum}`;
              const checked = Boolean(state.checkedCells[key]);
              const isMilestone = dayNum === 25 || dayNum === 50 || dayNum === 75;

              return (
                <button
                  key={dayNum}
                  type="button"
                  onClick={() => toggleCell(key)}
                  className="rounded-md flex flex-col items-center justify-center gap-1 cursor-pointer transition-colors relative"
                  style={{
                    border: `${isMilestone ? "1.5px" : "1px"} solid ${
                      checked || isMilestone ? theme.accent : theme.border
                    }`,
                    backgroundColor: checked
                      ? theme.accent
                      : isMilestone
                        ? theme.soft
                        : "#ffffff",
                    color: checked ? "#ffffff" : theme.accent,
                  }}
                >
                  <span className="text-[10.5px] font-bold tabular-nums leading-none">
                    {dayNum}
                  </span>
                  <span
                    className="text-[7.5px] uppercase tracking-wider leading-none"
                    style={{ opacity: checked ? 0.85 : 0.6 }}
                  >
                    {locale === "zh" ? `第${dayNum}天` : `DAY`}
                  </span>
                </button>
              );
            })}
            {/* Fill remaining 5 cells of 10x8 grid with Finish Milestone Banner */}
            <div
              className="col-span-5 rounded-md flex items-center justify-center px-3 text-center"
              style={{
                backgroundColor: theme.soft,
                border: `1px dashed ${theme.accent}`,
              }}
            >
              <span
                className="text-[10.5px] font-bold tracking-wider uppercase"
                style={{ color: theme.accent }}
              >
                {locale === "zh"
                  ? "★ 完成第 75 天 — 彻底重塑自律习惯"
                  : "★ DAY 75 FINISH — ZERO EXCUSES"}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* LAYOUT 4: 100-DAY GOAL CHALLENGE */}
      {config.layoutMode === "100-day" && (
        <div className="flex-1 min-h-0 flex flex-col gap-3.5">
          {/* Commitment Banner */}
          <div
            className="rounded-lg px-3.5 py-2.5 shrink-0 flex items-center gap-3"
            style={{
              backgroundColor: theme.soft,
              borderLeft: `4px solid ${theme.accent}`,
              borderTop: `1px solid ${theme.border}`,
              borderRight: `1px solid ${theme.border}`,
              borderBottom: `1px solid ${theme.border}`,
            }}
          >
            <span
              className="text-[10px] font-bold tracking-widest uppercase shrink-0"
              style={{ color: theme.accent }}
            >
              {dict.paper.commitmentLabel}
            </span>
            <input
              type="text"
              value={state.commitmentText}
              placeholder={dict.paper.commitmentPlaceholder}
              onChange={(e) =>
                onChangeState((prev) => ({ ...prev, commitmentText: e.target.value }))
              }
              aria-label="100 day commitment"
              className="w-full bg-transparent outline-none text-[12px] font-medium text-stone-800 placeholder:text-stone-400"
            />
          </div>

          {/* 10x10 Architectural Grid */}
          <div
            className="flex-1 min-h-0 grid grid-cols-10 gap-1.5"
            style={{ gridTemplateRows: "repeat(10, minmax(0, 1fr))" }}
          >
            {Array.from({ length: 100 }, (_, idx) => {
              const dayNum = idx + 1;
              const key = `100-${dayNum}`;
              const checked = Boolean(state.checkedCells[key]);
              const isMilestone =
                dayNum === 25 || dayNum === 50 || dayNum === 75 || dayNum === 100;

              return (
                <button
                  key={dayNum}
                  type="button"
                  onClick={() => toggleCell(key)}
                  className="rounded-md flex flex-col items-center justify-center cursor-pointer transition-colors relative"
                  style={{
                    border: `${isMilestone ? "1.5px" : "1px"} solid ${
                      checked || isMilestone ? theme.accent : theme.border
                    }`,
                    backgroundColor: checked
                      ? theme.accent
                      : isMilestone
                        ? theme.soft
                        : "#ffffff",
                    color: checked ? "#ffffff" : isMilestone ? theme.accent : "#57534E",
                  }}
                >
                  <span className="text-[12px] font-bold tabular-nums leading-none">
                    {String(dayNum).padStart(2, "0")}
                  </span>
                  {isMilestone && (
                    <span className="text-[7px] font-bold uppercase tracking-wider mt-0.5 opacity-80">
                      {dayNum}%
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Optional Reflection Footer */}
      {config.showReflection && (
        <section
          className="mt-3 pt-2.5 shrink-0"
          style={{ borderTop: `1px solid ${theme.border}` }}
        >
          <div className="grid grid-cols-2 gap-3">
            <div
              className="rounded-md p-2"
              style={{
                backgroundColor: theme.soft,
                border: `1px solid ${theme.border}`,
              }}
            >
              <div
                className="text-[9px] font-bold tracking-widest uppercase mb-1"
                style={{ color: theme.accent }}
              >
                {config.layoutMode === "weekly"
                  ? dict.paper.weekGoalLabel
                  : dict.paper.reflectionLeftLabel}
              </div>
              <textarea
                rows={2}
                value={state.reflectionLeft}
                placeholder={
                  config.layoutMode === "weekly"
                    ? dict.paper.weekGoalPlaceholder
                    : dict.paper.reflectionPlaceholder
                }
                onChange={(e) =>
                  onChangeState((prev) => ({ ...prev, reflectionLeft: e.target.value }))
                }
                aria-label="Reflection left"
                className="w-full bg-transparent outline-none resize-none text-[10.5px] leading-snug text-stone-800 placeholder:text-stone-400"
              />
            </div>

            <div
              className="rounded-md p-2"
              style={{
                backgroundColor: theme.soft,
                border: `1px solid ${theme.border}`,
              }}
            >
              <div
                className="text-[9px] font-bold tracking-widest uppercase mb-1"
                style={{ color: theme.accent }}
              >
                {dict.paper.reflectionRightLabel}
              </div>
              <textarea
                rows={2}
                value={state.reflectionRight}
                placeholder={dict.paper.reflectionPlaceholder}
                onChange={(e) =>
                  onChangeState((prev) => ({ ...prev, reflectionRight: e.target.value }))
                }
                aria-label="Reflection right"
                className="w-full bg-transparent outline-none resize-none text-[10.5px] leading-snug text-stone-800 placeholder:text-stone-400"
              />
            </div>
          </div>
        </section>
      )}

      {/* Subtle Footer */}
      <footer className="pt-2 mt-1.5 flex items-center justify-between text-[8.5px] tracking-wider uppercase text-stone-400 shrink-0">
        <span>PAPERFLOW STUDIO</span>
        <span>
          {paper === "a4" ? "A4 · 210×297MM" : "US LETTER · 8.5×11 IN"}
        </span>
      </footer>
    </div>
  );
}
