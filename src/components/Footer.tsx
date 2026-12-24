import React from "react";
import Link from "next/link";
import { DICTIONARIES, Locale, SITE_NAME, STUDIO_NAME } from "@/lib/i18n";
import { getTemplatesByCategory } from "@/lib/templates/registry";

export function Footer({ locale }: { locale: Locale }) {
  const dict = DICTIONARIES[locale];
  const dailyTemplates = getTemplatesByCategory("daily-planner");
  const habitTemplates = getTemplatesByCategory("habit-tracker");

  return (
    <footer className="no-print border-t border-stone-200 bg-white mt-16">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-4 space-y-3">
            <Link
              href={`/${locale}`}
              className="inline-flex items-center gap-2 text-stone-900 font-semibold"
            >
              <span className="w-6 h-6 rounded-md bg-stone-900 text-white flex items-center justify-center text-[11px] font-bold">
                PF
              </span>
              <span>{SITE_NAME}</span>
              <span className="text-xs font-normal text-stone-400">by {STUDIO_NAME}</span>
            </Link>
            <p className="text-xs leading-relaxed text-stone-500 max-w-sm">
              {dict.footer.description}
            </p>
            <div className="flex items-center gap-3 pt-1 text-xs">
              <Link
                href="/en"
                className={`hover:underline ${
                  locale === "en" ? "font-semibold text-stone-900" : "text-stone-500"
                }`}
              >
                English
              </Link>
              <span className="text-stone-300">/</span>
              <Link
                href="/zh"
                className={`hover:underline ${
                  locale === "zh" ? "font-semibold text-stone-900" : "text-stone-500"
                }`}
              >
                简体中文
              </Link>
            </div>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-stone-900 mb-3">
              <Link href={`/${locale}/daily-planner`} className="hover:underline">
                {dict.footer.dailyHeading}
              </Link>
            </h3>
            <ul className="space-y-2">
              {dailyTemplates.map((tpl) => (
                <li key={tpl.slug}>
                  <Link
                    href={`/${locale}/daily-planner/${tpl.slug}`}
                    className="text-xs text-stone-600 hover:text-stone-950 hover:underline transition-colors"
                  >
                    {tpl.locales[locale].cardTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-stone-900 mb-3">
              <Link href={`/${locale}/habit-tracker`} className="hover:underline">
                {dict.footer.habitHeading}
              </Link>
            </h3>
            <ul className="space-y-2">
              {habitTemplates.map((tpl) => (
                <li key={tpl.slug}>
                  <Link
                    href={`/${locale}/habit-tracker/${tpl.slug}`}
                    className="text-xs text-stone-600 hover:text-stone-950 hover:underline transition-colors"
                  >
                    {tpl.locales[locale].cardTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-stone-100 flex flex-wrap items-center justify-between gap-4 text-xs text-stone-400">
          <span>{dict.footer.copyright}</span>
          <span>A4 · US Letter · GoodNotes Ready</span>
        </div>
      </div>
    </footer>
  );
}
