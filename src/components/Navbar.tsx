"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Globe } from "lucide-react";
import { DICTIONARIES, Locale, SITE_NAME, STUDIO_NAME } from "@/lib/i18n";

export function Navbar({ locale }: { locale: Locale }) {
  const dict = DICTIONARIES[locale];
  const pathname = usePathname() || `/${locale}`;
  const targetLocale: Locale = locale === "en" ? "zh" : "en";

  // Swap leading /{locale} prefix cleanly while keeping category/slug intact
  const switchedPath = pathname.replace(/^\/(en|zh)(?=\/|$)/, `/${targetLocale}`);
  const finalSwitchHref =
    switchedPath === pathname ? `/${targetLocale}` : switchedPath;

  return (
    <header className="no-print sticky top-0 z-40 border-b border-stone-200/80 bg-[#FAF9F6]/90 backdrop-blur-md">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
        <div className="flex items-center gap-6">
          <Link
            href={`/${locale}`}
            className="flex items-center gap-2.5 text-stone-900 hover:opacity-85 transition-opacity"
          >
            <span className="w-7 h-7 rounded-lg bg-stone-900 text-white flex items-center justify-center text-xs font-bold tracking-tight">
              PF
            </span>
            <div className="flex items-baseline gap-2">
              <span className="font-semibold tracking-tight text-base">
                {SITE_NAME}
              </span>
              <span className="text-[11px] font-medium text-stone-400">
                by {STUDIO_NAME}
              </span>
              <span className="hidden lg:inline text-xs text-stone-500">
                · {dict.brandTagline}
              </span>
            </div>
          </Link>

          <nav className="hidden sm:flex items-center gap-1">
            <Link
              href={`/${locale}`}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                pathname === `/${locale}`
                  ? "bg-stone-900/5 text-stone-950"
                  : "text-stone-600 hover:text-stone-900 hover:bg-stone-100"
              }`}
            >
              {dict.nav.home}
            </Link>
            <Link
              href={`/${locale}/daily-planner`}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                pathname.includes("/daily-planner")
                  ? "bg-stone-900/5 text-stone-950"
                  : "text-stone-600 hover:text-stone-900 hover:bg-stone-100"
              }`}
            >
              {dict.nav.dailyPlanners}
            </Link>
            <Link
              href={`/${locale}/habit-tracker`}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                pathname.includes("/habit-tracker")
                  ? "bg-stone-900/5 text-stone-950"
                  : "text-stone-600 hover:text-stone-900 hover:bg-stone-100"
              }`}
            >
              {dict.nav.habitTrackers}
            </Link>
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href={finalSwitchHref}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-stone-200 bg-white text-xs font-medium text-stone-700 hover:border-stone-400 hover:text-stone-950 transition-colors"
            hrefLang={targetLocale}
          >
            <Globe className="w-3.5 h-3.5 text-stone-500" />
            <span>{dict.nav.switchLang}</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
