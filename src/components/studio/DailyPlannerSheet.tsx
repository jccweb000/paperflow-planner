"use client";

import React from "react";
import { DICTIONARIES, Locale } from "@/lib/i18n";
import {
  DailyPlannerConfig,
  FontStyle,
  PAPER_DIMENSIONS,
  PaperSize,
  THEME_PALETTES,
  ThemeKey,
} from "@/lib/templates/types";

export interface DailySheetState {
  title: string;
  dateText: string;
  focusText: string;
  activeWeekday: number | null;
  priorities: string[];
  todos: { text: string; done: boolean }[];
  slotTexts: Record<string, string>;
  notesText: string;
  waterCount: number;
  moodIndex: number | null;
  rewardText: string;
}

interface DailyPlannerSheetProps {
  locale: Locale;
  paper: PaperSize;
  themeKey: ThemeKey;
  fontStyle: FontStyle;
  config: DailyPlannerConfig;
  state: DailySheetState;
  isExporting: boolean;
  onChangeState: (updater: (prev: DailySheetState) => DailySheetState) => void;
}

interface TimeSlotItem {
  key: string;
  label: string;
  isHour: boolean;
  hour24: number;
}

function generateTimeSlots(
  startHour: number,
  endHour: number,
  intervalMinutes: 15 | 30 | 60,
  use24Hour: boolean
): TimeSlotItem[] {
  const slots: TimeSlotItem[] = [];
  const startMin = startHour * 60;
  const endMin = endHour * 60;

  for (let m = startMin; m <= endMin; m += intervalMinutes) {
    const h24 = Math.floor(m / 60);
    const min = m % 60;
    const key = `${String(h24).padStart(2, "0")}:${String(min).padStart(2, "0")}`;
    const isHour = min === 0;

    let label = "";
    if (use24Hour) {
      label = isHour ? `${String(h24).padStart(2, "0")}:00` : `:${String(min).padStart(2, "0")}`;
    } else {
      const suffix = h24 >= 12 ? "p" : "a";
      const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
      label = isHour ? `${h12}${suffix}` : `:${String(min).padStart(2, "0")}`;
    }

    slots.push({ key, label, isHour, hour24: h24 });
  }

  return slots;
}

function getZoneAccent(hour24: number): { color: string; bg: string } {
  if (hour24 < 12) {
    return { color: "#D97706", bg: "#FFFBEB" }; // Morning warm amber
  }
  if (hour24 < 18) {
    return { color: "#0D9488", bg: "#F0FDFA" }; // Afternoon calm teal
  }
  return { color: "#6366F1", bg: "#EEF2FF" }; // Evening soft indigo
}

export function DailyPlannerSheet({
  locale,
  paper,
  themeKey,
  fontStyle,
  config,
  state,
  isExporting,
  onChangeState,
}: DailyPlannerSheetProps) {
  const dict = DICTIONARIES[locale];
  const dim = PAPER_DIMENSIONS[paper];
  const theme = THEME_PALETTES[themeKey];

  const fontClass =
    fontStyle === "serif"
      ? "font-sheet-serif"
      : fontStyle === "mono"
        ? "font-sheet-mono"
        : "font-sheet-sans";

  const slots = React.useMemo(
    () =>
      generateTimeSlots(
        config.startHour,
        config.endHour,
        config.intervalMinutes,
        config.use24Hour
      ),
    [config.startHour, config.endHour, config.intervalMinutes, config.use24Hour]
  );

  const isSplitTimeline = slots.length > 30;
  const splitIndex = Math.ceil(slots.length / 2);
  const leftColumnSlots = isSplitTimeline ? slots.slice(0, splitIndex) : slots;
  const rightColumnSlots = isSplitTimeline ? slots.slice(splitIndex) : [];

  const renderSlotList = (items: TimeSlotItem[]) => (
    <div className="flex flex-col flex-1 min-h-0">
      {items.map((slot) => {
        const zone = config.adhdMode ? getZoneAccent(slot.hour24) : null;
        return (
          <div
            key={slot.key}
            className="flex items-center flex-1 min-h-0 relative"
            style={{
              borderBottom: slot.isHour
                ? `1px solid ${theme.border}`
                : `1px dashed ${theme.border}99`,
              backgroundColor:
                config.adhdMode && slot.isHour && zone ? `${zone.bg}88` : "transparent",
            }}
          >
            {config.adhdMode && zone && (
              <span
                className="w-[3px] self-stretch shrink-0 mr-1.5 rounded-full"
                style={{ backgroundColor: zone.color, opacity: slot.isHour ? 0.85 : 0.35 }}
              />
            )}
            <span
              className={`shrink-0 select-none tabular-nums pr-1.5 ${
                isSplitTimeline ? "w-[36px] text-[9.5px]" : "w-[44px] text-[10.5px]"
              } ${slot.isHour ? "font-semibold" : "font-normal"}`}
              style={{
                color: slot.isHour ? theme.accent : theme.muted,
                opacity: slot.isHour ? 1 : 0.72,
              }}
            >
              {slot.label}
            </span>
            <input
              type="text"
              value={state.slotTexts[slot.key] ?? ""}
              placeholder={slot.isHour ? dict.paper.slotPlaceholder : ""}
              onChange={(e) => {
                const val = e.target.value;
                onChangeState((prev) => ({
                  ...prev,
                  slotTexts: { ...prev.slotTexts, [slot.key]: val },
                }));
              }}
              aria-label={`Time slot ${slot.key}`}
              className={`w-full bg-transparent outline-none border-none text-stone-800 placeholder:text-stone-300/80 leading-none py-0.5 ${
                isSplitTimeline ? "text-[10.5px]" : "text-[11.5px]"
              }`}
            />
          </div>
        );
      })}
    </div>
  );

  return (
    <div
      id="printable-sheet"
      data-exporting={isExporting ? "true" : "false"}
      className={`bg-white text-stone-900 flex flex-col overflow-hidden select-none ${fontClass}`}
      style={{
        width: `${dim.widthPx}px`,
        height: `${dim.heightPx}px`,
        padding: "32px 36px 26px 36px",
      }}
    >
      {/* Top Sheet Header */}
      <header
        className="pb-3 mb-3 shrink-0"
        style={{ borderBottom: `1.5px solid ${theme.accent}` }}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            <input
              type="text"
              value={state.title}
              onChange={(e) =>
                onChangeState((prev) => ({ ...prev, title: e.target.value }))
              }
              aria-label="Planner title"
              className="w-full bg-transparent outline-none font-bold tracking-tight text-[24px] leading-tight"
              style={{ color: theme.accent }}
            />
          </div>

          <div className="flex items-center gap-3 shrink-0 pt-1">
            {/* Weekday quick pills */}
            <div className="flex items-center gap-1">
              {dict.paper.weekdaysShort.map((dayLabel, idx) => {
                const isActive = state.activeWeekday === idx;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() =>
                      onChangeState((prev) => ({
                        ...prev,
                        activeWeekday: prev.activeWeekday === idx ? null : idx,
                      }))
                    }
                    className="w-5 h-5 rounded-full text-[9.5px] font-semibold flex items-center justify-center transition-colors cursor-pointer"
                    style={{
                      backgroundColor: isActive ? theme.accent : "transparent",
                      color: isActive ? "#ffffff" : theme.muted,
                      border: `1px solid ${isActive ? theme.accent : theme.border}`,
                    }}
                  >
                    {dayLabel}
                  </button>
                );
              })}
            </div>

            {/* Editable Date */}
            <div
              className="flex items-center gap-1.5 px-2.5 py-1 rounded-md"
              style={{
                backgroundColor: theme.soft,
                border: `1px solid ${theme.border}`,
              }}
            >
              <span
                className="text-[9.5px] font-bold tracking-wider uppercase"
                style={{ color: theme.accent }}
              >
                {dict.paper.dateLabel}
              </span>
              <input
                type="text"
                value={state.dateText}
                placeholder={dict.paper.datePlaceholder}
                onChange={(e) =>
                  onChangeState((prev) => ({ ...prev, dateText: e.target.value }))
                }
                aria-label="Date"
                className="w-[108px] bg-transparent outline-none text-[11px] font-medium text-stone-800 placeholder:text-stone-400"
              />
            </div>
          </div>
        </div>

        {/* Intention / Focus Banner */}
        <div
          className="mt-2.5 flex items-center gap-2 px-2.5 py-1.5 rounded-md"
          style={{
            backgroundColor: theme.soft,
            borderLeft: `3px solid ${theme.accent}`,
          }}
        >
          <span
            className="text-[9.5px] font-bold tracking-wider uppercase shrink-0"
            style={{ color: theme.accent }}
          >
            {dict.paper.focusLabel}
          </span>
          <input
            type="text"
            value={state.focusText}
            placeholder={dict.paper.focusPlaceholder}
            onChange={(e) =>
              onChangeState((prev) => ({ ...prev, focusText: e.target.value }))
            }
            aria-label="Daily intention"
            className="w-full bg-transparent outline-none text-[11.5px] text-stone-800 placeholder:text-stone-400"
          />
        </div>
      </header>

      {/* Main Content Split */}
      <div className="flex-1 min-h-0 flex gap-5">
        {/* Left: Time Schedule */}
        <section
          className={`flex flex-col min-h-0 ${
            isSplitTimeline ? "w-[61%]" : "w-[55%]"
          }`}
        >
          <div className="flex items-center justify-between mb-1.5 shrink-0">
            <h2
              className="text-[10.5px] font-bold tracking-widest uppercase"
              style={{ color: theme.accent }}
            >
              {dict.paper.scheduleTitle}
            </h2>
            {config.adhdMode && (
              <div className="flex items-center gap-2 text-[9px] text-stone-500">
                <span className="inline-flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                  {dict.paper.morningBlock}
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-teal-600" />
                  {dict.paper.afternoonBlock}
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                  {dict.paper.eveningBlock}
                </span>
              </div>
            )}
          </div>

          <div
            className="flex-1 min-h-0 rounded-lg px-2.5 py-1.5 flex flex-col"
            style={{ border: `1px solid ${theme.border}` }}
          >
            {isSplitTimeline ? (
              <div className="grid grid-cols-2 gap-x-3.5 flex-1 min-h-0">
                {renderSlotList(leftColumnSlots)}
                {renderSlotList(rightColumnSlots)}
              </div>
            ) : (
              renderSlotList(leftColumnSlots)
            )}
          </div>
        </section>

        {/* Right: Modular Priorities, Checklist, Notes, Wellness */}
        <section
          className={`flex flex-col gap-3 min-h-0 ${
            isSplitTimeline ? "w-[39%]" : "w-[45%]"
          }`}
        >
          {/* Top 3 Priorities */}
          {config.showPriorities && (
            <div
              className="rounded-lg p-2.5 shrink-0"
              style={{
                backgroundColor: theme.soft,
                border: `1px solid ${theme.border}`,
              }}
            >
              <h2
                className="text-[10.5px] font-bold tracking-widest uppercase mb-1.5"
                style={{ color: theme.accent }}
              >
                {dict.paper.prioritiesTitle}
              </h2>
              <div className="space-y-1.5">
                {[0, 1, 2].map((idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-2 bg-white/85 rounded px-2 py-1"
                    style={{ border: `1px solid ${theme.border}` }}
                  >
                    <span
                      className="w-4 h-4 rounded-full text-[9.5px] font-bold flex items-center justify-center shrink-0 text-white"
                      style={{ backgroundColor: theme.accent }}
                    >
                      {idx + 1}
                    </span>
                    <input
                      type="text"
                      value={state.priorities[idx] ?? ""}
                      placeholder={dict.paper.priorityPlaceholder}
                      onChange={(e) => {
                        const val = e.target.value;
                        onChangeState((prev) => {
                          const next = [...prev.priorities];
                          next[idx] = val;
                          return { ...prev, priorities: next };
                        });
                      }}
                      aria-label={`Priority ${idx + 1}`}
                      className="w-full bg-transparent outline-none text-[11px] font-medium text-stone-800 placeholder:text-stone-300"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Action Checklist */}
          {config.showTodos && (
            <div
              className="rounded-lg p-2.5 shrink-0"
              style={{ border: `1px solid ${theme.border}` }}
            >
              <h2
                className="text-[10.5px] font-bold tracking-widest uppercase mb-1.5"
                style={{ color: theme.accent }}
              >
                {dict.paper.todosTitle}
              </h2>
              <div className="space-y-1">
                {state.todos.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-2 py-0.5"
                    style={{ borderBottom: `1px solid ${theme.border}80` }}
                  >
                    <button
                      type="button"
                      onClick={() =>
                        onChangeState((prev) => ({
                          ...prev,
                          todos: prev.todos.map((t, i) =>
                            i === idx ? { ...t, done: !t.done } : t
                          ),
                        }))
                      }
                      aria-label={`Toggle task ${idx + 1}`}
                      className="w-3.5 h-3.5 rounded-[3px] shrink-0 flex items-center justify-center cursor-pointer transition-colors"
                      style={{
                        border: `1.25px solid ${theme.accent}`,
                        backgroundColor: item.done ? theme.accent : "transparent",
                      }}
                    >
                      {item.done && (
                        <svg viewBox="0 0 12 12" className="w-2.5 h-2.5 text-white">
                          <path
                            d="M2.5 6.2L5 8.7L9.5 3.5"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      )}
                    </button>
                    <input
                      type="text"
                      value={item.text}
                      placeholder={dict.paper.todoPlaceholder}
                      onChange={(e) => {
                        const val = e.target.value;
                        onChangeState((prev) => ({
                          ...prev,
                          todos: prev.todos.map((t, i) =>
                            i === idx ? { ...t, text: val } : t
                          ),
                        }));
                      }}
                      aria-label={`Todo item ${idx + 1}`}
                      className={`w-full bg-transparent outline-none text-[11px] placeholder:text-stone-300 ${
                        item.done ? "line-through text-stone-400" : "text-stone-800"
                      }`}
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Notes & Brain Dump */}
          <div
            className="flex-1 min-h-[120px] rounded-lg p-2.5 flex flex-col relative overflow-hidden"
            style={{ border: `1px solid ${theme.border}` }}
          >
            <h2
              className="text-[10.5px] font-bold tracking-widest uppercase mb-1.5 shrink-0 relative z-10"
              style={{ color: theme.accent }}
            >
              {dict.paper.notesTitle}
            </h2>

            <div className="relative flex-1 min-h-0">
              {/* Crisp SVG Dot Grid or Ruled Lines */}
              {config.notesStyle === "dot" && (
                <svg
                  className="absolute inset-0 w-full h-full pointer-events-none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <defs>
                    <pattern
                      id={`dot-pattern-${themeKey}`}
                      width="14"
                      height="14"
                      patternUnits="userSpaceOnUse"
                    >
                      <circle cx="2" cy="2" r="0.85" fill={theme.border} />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill={`url(#dot-pattern-${themeKey})`} />
                </svg>
              )}

              {config.notesStyle === "lined" && (
                <svg
                  className="absolute inset-0 w-full h-full pointer-events-none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <defs>
                    <pattern
                      id={`line-pattern-${themeKey}`}
                      width="100%"
                      height="22"
                      patternUnits="userSpaceOnUse"
                    >
                      <line
                        x1="0"
                        y1="21.5"
                        x2="100%"
                        y2="21.5"
                        stroke={theme.border}
                        strokeWidth="0.85"
                      />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill={`url(#line-pattern-${themeKey})`} />
                </svg>
              )}

              <textarea
                value={state.notesText}
                placeholder={dict.paper.notesPlaceholder}
                onChange={(e) =>
                  onChangeState((prev) => ({ ...prev, notesText: e.target.value }))
                }
                aria-label="Notes and brain dump"
                className="relative z-10 w-full h-full bg-transparent outline-none resize-none text-[11px] leading-[22px] text-stone-800 placeholder:text-stone-300"
              />
            </div>
          </div>

          {/* ADHD Reward Callout or Wellness Bar */}
          {config.adhdMode ? (
            <div
              className="rounded-lg p-2.5 shrink-0"
              style={{
                backgroundColor: theme.soft,
                border: `1px solid ${theme.border}`,
              }}
            >
              <div className="flex items-center justify-between mb-1">
                <span
                  className="text-[10px] font-bold tracking-widest uppercase"
                  style={{ color: theme.accent }}
                >
                  ★ {dict.paper.rewardTitle}
                </span>
                {config.showWellnessBar && (
                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: 6 }).map((_, idx) => {
                      const filled = idx < state.waterCount;
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() =>
                            onChangeState((prev) => ({
                              ...prev,
                              waterCount: prev.waterCount === idx + 1 ? idx : idx + 1,
                            }))
                          }
                          aria-label={`Water cup ${idx + 1}`}
                          className="cursor-pointer p-0.5"
                        >
                          <svg viewBox="0 0 16 20" className="w-2.5 h-3">
                            <path
                              d="M8 1.5C8 1.5 2.5 8.2 2.5 12.5C2.5 15.8 5 18.5 8 18.5C11 18.5 13.5 15.8 13.5 12.5C13.5 8.2 8 1.5 8 1.5Z"
                              fill={filled ? theme.accent : "none"}
                              stroke={theme.accent}
                              strokeWidth="1.4"
                            />
                          </svg>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
              <input
                type="text"
                value={state.rewardText}
                placeholder={dict.paper.rewardPlaceholder}
                onChange={(e) =>
                  onChangeState((prev) => ({ ...prev, rewardText: e.target.value }))
                }
                aria-label="Reward"
                className="w-full bg-white/80 rounded px-2 py-1 outline-none text-[11px] text-stone-800 placeholder:text-stone-300"
                style={{ border: `1px solid ${theme.border}` }}
              />
            </div>
          ) : (
            config.showWellnessBar && (
              <div
                className="rounded-lg px-3 py-2 flex items-center justify-between shrink-0"
                style={{
                  backgroundColor: theme.soft,
                  border: `1px solid ${theme.border}`,
                }}
              >
                {/* Hydration Drops */}
                <div className="flex items-center gap-1.5">
                  <span
                    className="text-[9.5px] font-bold tracking-wider uppercase mr-0.5"
                    style={{ color: theme.accent }}
                  >
                    {dict.paper.hydrationLabel}
                  </span>
                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: 8 }).map((_, idx) => {
                      const filled = idx < state.waterCount;
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() =>
                            onChangeState((prev) => ({
                              ...prev,
                              waterCount: prev.waterCount === idx + 1 ? idx : idx + 1,
                            }))
                          }
                          aria-label={`Water glass ${idx + 1}`}
                          className="cursor-pointer"
                        >
                          <svg viewBox="0 0 16 20" className="w-2.5 h-3.5">
                            <path
                              d="M8 1.5C8 1.5 2.5 8.2 2.5 12.5C2.5 15.8 5 18.5 8 18.5C11 18.5 13.5 15.8 13.5 12.5C13.5 8.2 8 1.5 8 1.5Z"
                              fill={filled ? theme.accent : "none"}
                              stroke={theme.accent}
                              strokeWidth="1.4"
                            />
                          </svg>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Energy / Mood Dots */}
                <div className="flex items-center gap-1.5">
                  <span
                    className="text-[9.5px] font-bold tracking-wider uppercase"
                    style={{ color: theme.accent }}
                  >
                    {dict.paper.moodLabel}
                  </span>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((lvl) => {
                      const selected = state.moodIndex === lvl;
                      return (
                        <button
                          key={lvl}
                          type="button"
                          onClick={() =>
                            onChangeState((prev) => ({
                              ...prev,
                              moodIndex: prev.moodIndex === lvl ? null : lvl,
                            }))
                          }
                          aria-label={`Energy level ${lvl}`}
                          className="w-3.5 h-3.5 rounded-full text-[8px] font-bold flex items-center justify-center cursor-pointer transition-colors"
                          style={{
                            border: `1px solid ${theme.accent}`,
                            backgroundColor: selected ? theme.accent : "transparent",
                            color: selected ? "#ffffff" : theme.accent,
                          }}
                        >
                          {lvl}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )
          )}
        </section>
      </div>

      {/* Subtle Stationery Footer */}
      <footer className="pt-2 mt-2 flex items-center justify-between text-[8.5px] tracking-wider uppercase text-stone-400 shrink-0">
        <span>PAPERFLOW STUDIO</span>
        <span>
          {paper === "a4" ? "A4 · 210×297MM" : "US LETTER · 8.5×11 IN"}
        </span>
      </footer>
    </div>
  );
}
