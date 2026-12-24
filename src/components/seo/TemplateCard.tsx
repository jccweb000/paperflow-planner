import React from "react";
import Link from "next/link";
import { ArrowUpRight, CalendarClock, CheckSquare } from "lucide-react";
import { DICTIONARIES, Locale } from "@/lib/i18n";
import { THEME_PALETTES, TemplateDefinition } from "@/lib/templates/types";

export function TemplateCard({
  locale,
  template,
}: {
  locale: Locale;
  template: TemplateDefinition;
}) {
  const dict = DICTIONARIES[locale];
  const copy = template.locales[locale];
  const theme = THEME_PALETTES[template.defaultTheme];

  return (
    <Link
      href={`/${locale}/${template.engine}/${template.slug}`}
      className="group rounded-xl border border-stone-200/90 bg-white p-5 hover:border-stone-400 hover:shadow-md transition-all flex flex-col justify-between"
    >
      <div>
        <div className="flex items-center justify-between gap-2 mb-3">
          <span
            className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold"
            style={{ backgroundColor: theme.soft, color: theme.accent }}
          >
            {template.engine === "daily-planner" ? (
              <CalendarClock className="w-3 h-3" />
            ) : (
              <CheckSquare className="w-3 h-3" />
            )}
            {copy.badge}
          </span>

          <span
            className="w-3 h-3 rounded-full shrink-0 border border-black/10"
            style={{ backgroundColor: theme.accent }}
          />
        </div>

        <h3 className="text-base font-semibold text-stone-900 group-hover:text-stone-700 transition-colors mb-1.5">
          {copy.cardTitle}
        </h3>
        <p className="text-xs leading-relaxed text-stone-600">{copy.cardSummary}</p>
      </div>

      <div className="mt-4 pt-3 border-t border-stone-100 flex items-center justify-between text-xs font-medium text-stone-800">
        <span>{dict.seo.openTemplate}</span>
        <ArrowUpRight className="w-4 h-4 text-stone-400 group-hover:text-stone-900 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
      </div>
    </Link>
  );
}
