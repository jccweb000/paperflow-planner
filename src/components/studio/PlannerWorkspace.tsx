"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { SlidersHorizontal, X } from "lucide-react";
import { DICTIONARIES, Locale } from "@/lib/i18n";
import { getAllTemplates } from "@/lib/templates/registry";
import {
  DailyPlannerConfig,
  FontStyle,
  HabitTrackerConfig,
  PAPER_DIMENSIONS,
  PaperSize,
  TemplateDefinition,
  ThemeKey,
} from "@/lib/templates/types";
import { ControlSidebar } from "./ControlSidebar";
import { DailyPlannerSheet, DailySheetState } from "./DailyPlannerSheet";
import { ExportActions } from "./ExportActions";
import { HabitSheetState, HabitTrackerSheet } from "./HabitTrackerSheet";

interface PlannerWorkspaceProps {
  locale: Locale;
  template: TemplateDefinition;
  enableTemplateSwitcher?: boolean;
}

function createInitialDailyState(
  locale: Locale,
  template: TemplateDefinition,
  withSamples: boolean
): DailySheetState {
  const copy = template.locales[locale];
  const cfg = template.dailyDefaults;

  if (!withSamples || !cfg) {
    return {
      title: copy.sheetDefaultTitle,
      dateText: "",
      focusText: "",
      activeWeekday: null,
      priorities: ["", "", ""],
      todos: Array.from({ length: 6 }, () => ({ text: "", done: false })),
      slotTexts: {},
      notesText: "",
      waterCount: 0,
      moodIndex: null,
      rewardText: "",
    };
  }

  return {
    title: copy.sheetDefaultTitle,
    dateText: "",
    focusText: "",
    activeWeekday: null,
    priorities: [
      cfg.samplePriorities?.[locale]?.[0] ?? "",
      cfg.samplePriorities?.[locale]?.[1] ?? "",
      cfg.samplePriorities?.[locale]?.[2] ?? "",
    ],
    todos: Array.from({ length: 6 }, (_, i) => ({
      text: cfg.sampleTodos?.[locale]?.[i] ?? "",
      done: false,
    })),
    slotTexts: { ...(cfg.sampleSlots?.[locale] ?? {}) },
    notesText: "",
    waterCount: 0,
    moodIndex: null,
    rewardText: "",
  };
}

function createInitialHabitState(
  locale: Locale,
  template: TemplateDefinition,
  withSamples: boolean
): HabitSheetState {
  const copy = template.locales[locale];
  const cfg = template.habitDefaults;
  const presetHabits = cfg?.presetHabits[locale] ?? [];
  const presetGoals = cfg?.presetGoals ?? [];
  const presetRules = cfg?.presetRules?.[locale] ?? [];

  return {
    title: copy.sheetDefaultTitle,
    periodText: "",
    habits: Array.from({ length: 14 }, (_, i) =>
      withSamples ? presetHabits[i] ?? "" : ""
    ),
    goals: Array.from({ length: 14 }, (_, i) =>
      withSamples ? presetGoals[i] ?? "" : ""
    ),
    checkedCells: {},
    rules: Array.from({ length: 5 }, (_, i) =>
      withSamples ? presetRules[i] ?? "" : ""
    ),
    commitmentText: "",
    reflectionLeft: "",
    reflectionRight: "",
  };
}

export function PlannerWorkspace({
  locale,
  template,
  enableTemplateSwitcher = true,
}: PlannerWorkspaceProps) {
  const dict = DICTIONARIES[locale];
  const router = useRouter();
  const allTemplates = React.useMemo(() => getAllTemplates(), []);

  const [paper, setPaper] = useState<PaperSize>(template.defaultPaper);
  const [themeKey, setThemeKey] = useState<ThemeKey>(template.defaultTheme);
  const [fontStyle, setFontStyle] = useState<FontStyle>(template.defaultFont);

  const [dailyConfig, setDailyConfig] = useState<DailyPlannerConfig>(
    () =>
      template.dailyDefaults ?? {
        startHour: 6,
        endHour: 22,
        intervalMinutes: 30,
        use24Hour: true,
        showPriorities: true,
        showTodos: true,
        notesStyle: "dot",
        showWellnessBar: true,
        adhdMode: false,
      }
  );

  const [habitConfig, setHabitConfig] = useState<HabitTrackerConfig>(
    () =>
      template.habitDefaults ?? {
        layoutMode: "30-day",
        habitCount: 10,
        checkShape: "circle",
        showStreakGoal: true,
        showReflection: true,
        presetHabits: { en: [], zh: [] },
      }
  );

  // Habit trackers start prefilled with helpful preset rows when provided;
  // Daily planners start clean & ready to write or print blank (users can click "Fill Examples")
  const [dailyState, setDailyState] = useState<DailySheetState>(() =>
    createInitialDailyState(locale, template, false)
  );
  const [habitState, setHabitState] = useState<HabitSheetState>(() =>
    createInitialHabitState(locale, template, true)
  );

  const [isExporting, setIsExporting] = useState(false);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  // Responsive paper stage scaling
  const stageContainerRef = useRef<HTMLDivElement | null>(null);
  const [scale, setScale] = useState(0.88);
  const dim = PAPER_DIMENSIONS[paper];

  useEffect(() => {
    const el = stageContainerRef.current;
    if (!el) return;

    const updateScale = () => {
      const availableWidth = el.clientWidth - 32;
      const computed = Math.min(0.95, Math.max(0.32, availableWidth / dim.widthPx));
      setScale(computed);
    };

    updateScale();
    const observer = new ResizeObserver(updateScale);
    observer.observe(el);
    return () => observer.disconnect();
  }, [dim.widthPx]);

  const handleFillSamples = () => {
    if (template.engine === "daily-planner") {
      setDailyState(createInitialDailyState(locale, template, true));
    } else {
      setHabitState(createInitialHabitState(locale, template, true));
    }
  };

  const handleClearText = () => {
    if (template.engine === "daily-planner") {
      setDailyState((prev) => ({
        ...createInitialDailyState(locale, template, false),
        title: prev.title,
      }));
    } else {
      setHabitState((prev) => ({
        ...createInitialHabitState(locale, template, false),
        title: prev.title,
      }));
    }
  };

  const handleResetDefaults = () => {
    setPaper(template.defaultPaper);
    setThemeKey(template.defaultTheme);
    setFontStyle(template.defaultFont);
    if (template.engine === "daily-planner" && template.dailyDefaults) {
      setDailyConfig(template.dailyDefaults);
      setDailyState(createInitialDailyState(locale, template, false));
    }
    if (template.engine === "habit-tracker" && template.habitDefaults) {
      setHabitConfig(template.habitDefaults);
      setHabitState(createInitialHabitState(locale, template, true));
    }
  };

  const sidebarContent = (
    <ControlSidebar
      locale={locale}
      engine={template.engine}
      paper={paper}
      themeKey={themeKey}
      fontStyle={fontStyle}
      dailyConfig={dailyConfig}
      habitConfig={habitConfig}
      onChangePaper={setPaper}
      onChangeTheme={setThemeKey}
      onChangeFont={setFontStyle}
      onChangeDailyConfig={setDailyConfig}
      onChangeHabitConfig={setHabitConfig}
      onFillSamples={handleFillSamples}
      onClearText={handleClearText}
      onResetDefaults={handleResetDefaults}
    />
  );

  return (
    <div className="rounded-2xl border border-stone-200/90 bg-white shadow-sm overflow-hidden print-only-container">
      {/* Studio Toolbar */}
      <div className="no-print border-b border-stone-200/80 bg-white/95 px-4 sm:px-5 py-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 flex-wrap">
          <button
            type="button"
            onClick={() => setMobileDrawerOpen(true)}
            className="lg:hidden inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-stone-300 bg-stone-50 text-xs font-medium text-stone-800 cursor-pointer"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            {dict.studio.mobileCustomize}
          </button>

          {enableTemplateSwitcher && (
            <div className="flex items-center gap-2">
              <span className="hidden sm:inline text-xs font-medium text-stone-500">
                {dict.studio.templateSwitcher}:
              </span>
              <div className="relative">
                <select
                  aria-label={dict.studio.templateSwitcher}
                  value={`${template.engine}/${template.slug}`}
                  onChange={(e) => {
                    router.push(`/${locale}/${e.target.value}`);
                  }}
                  className="rounded-lg border border-stone-200 bg-stone-50 px-3 py-1.5 text-xs font-medium text-stone-800 outline-none focus:border-stone-900 max-w-[230px]"
                >
                  {allTemplates.map((t) => (
                    <option key={t.slug} value={`${t.engine}/${t.slug}`}>
                      {t.locales[locale].cardTitle}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          )}

          <span className="hidden xl:inline-block text-xs text-stone-500 pl-2 border-l border-stone-200">
            {dict.studio.tipBanner}
          </span>
        </div>

        <ExportActions
          locale={locale}
          slug={template.slug}
          paper={paper}
          onExportStateChange={setIsExporting}
        />
      </div>

      {/* Main Studio Body */}
      <div className="flex min-h-[680px] print-studio-body">
        {/* Desktop Sidebar */}
        <div className="no-print hidden lg:block w-[290px] xl:w-[310px] shrink-0 border-r border-stone-200/80 bg-[#FCFBF9] p-5">
          {sidebarContent}
        </div>

        {/* Mobile Drawer Overlay */}
        {mobileDrawerOpen && (
          <div className="no-print fixed inset-0 z-50 lg:hidden flex">
            <div
              className="fixed inset-0 bg-stone-950/40 backdrop-blur-xs"
              onClick={() => setMobileDrawerOpen(false)}
            />
            <div className="relative w-[300px] max-w-[85vw] bg-white h-full overflow-y-auto p-5 shadow-xl z-10">
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-stone-200">
                <span className="text-sm font-semibold text-stone-900">
                  {dict.studio.customizeTitle}
                </span>
                <button
                  type="button"
                  onClick={() => setMobileDrawerOpen(false)}
                  className="p-1 rounded-md text-stone-500 hover:bg-stone-100 cursor-pointer"
                  aria-label={dict.studio.closePanel}
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              {sidebarContent}
            </div>
          </div>
        )}

        {/* Paper Desk Preview Stage */}
        <div
          ref={stageContainerRef}
          className="flex-1 desk-surface p-4 sm:p-6 lg:p-8 flex flex-col items-center justify-start overflow-hidden print-only-container"
        >
          {/* Tip pill on smaller viewports */}
          <p className="no-print xl:hidden text-[11.5px] text-stone-600 bg-white/80 backdrop-blur-xs px-3 py-1.5 rounded-full border border-stone-200/70 mb-4 text-center max-w-xl">
            {dict.studio.tipBanner}
          </p>

          {/* Scale wrapper keeps layout box equal to scaled paper size */}
          <div
            id="printable-sheet-stage"
            style={{
              width: `${Math.round(dim.widthPx * scale)}px`,
              height: `${Math.round(dim.heightPx * scale)}px`,
            }}
            className="relative shrink-0"
          >
            <div
              id="printable-sheet-scaler"
              style={{
                width: `${dim.widthPx}px`,
                height: `${dim.heightPx}px`,
                transform: `scale(${scale})`,
                transformOrigin: "top left",
              }}
              className="paper-shadow rounded-[2px] overflow-hidden"
            >
              {template.engine === "daily-planner" ? (
                <DailyPlannerSheet
                  locale={locale}
                  paper={paper}
                  themeKey={themeKey}
                  fontStyle={fontStyle}
                  config={dailyConfig}
                  state={dailyState}
                  isExporting={isExporting}
                  onChangeState={setDailyState}
                />
              ) : (
                <HabitTrackerSheet
                  locale={locale}
                  paper={paper}
                  themeKey={themeKey}
                  fontStyle={fontStyle}
                  config={habitConfig}
                  state={habitState}
                  isExporting={isExporting}
                  onChangeState={setHabitState}
                />
              )}
            </div>
          </div>

          {/* Quick Category Pills below sheet */}
          <div className="no-print mt-5 flex flex-wrap items-center justify-center gap-2 text-xs text-stone-500">
            <span>{Math.round(scale * 100)}% Preview</span>
            <span>·</span>
            <Link
              href={`/${locale}/${template.engine}`}
              className="underline decoration-stone-300 hover:text-stone-900"
            >
              {template.engine === "daily-planner"
                ? dict.nav.dailyPlanners
                : dict.nav.habitTrackers}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
