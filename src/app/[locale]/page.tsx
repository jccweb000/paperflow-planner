import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { TemplateCard } from "@/components/seo/TemplateCard";
import { PlannerWorkspace } from "@/components/studio/PlannerWorkspace";
import { DICTIONARIES, isValidLocale, LOCALES } from "@/lib/i18n";
import { buildHomeJsonLd, buildHomeMetadata } from "@/lib/seo";
import { getTemplateBySlugOnly, getTemplatesByCategory } from "@/lib/templates/registry";

export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};
  return buildHomeMetadata(locale);
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) {
    notFound();
  }

  const dict = DICTIONARIES[locale];
  const flagshipTemplate = getTemplateBySlugOnly("30-minute-time-blocking")!;
  const dailyTemplates = getTemplatesByCategory("daily-planner");
  const habitTemplates = getTemplatesByCategory("habit-tracker");
  const jsonLd = buildHomeJsonLd(locale);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="print-reset-wrapper max-w-[1360px] mx-auto px-4 sm:px-6 pt-8 pb-10 space-y-14">
        {/* Compact Hero */}
        <section className="no-print flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-2.5">
            <span className="inline-block text-[11px] font-semibold tracking-widest uppercase text-stone-500">
              {dict.home.heroEyebrow}
            </span>
            <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-stone-950">
              {dict.home.heroTitle}
            </h1>
            <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
              {dict.home.heroSubtitle}
            </p>
          </div>

          <a
            href="#template-gallery"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-stone-300 bg-white text-xs sm:text-sm font-medium text-stone-800 hover:border-stone-500 transition-colors shrink-0 self-start md:self-end"
          >
            <span>{dict.home.exploreAll}</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </section>

        {/* Live Studio Above the Fold */}
        <PlannerWorkspace
          key={`${locale}-${flagshipTemplate.slug}`}
          locale={locale}
          template={flagshipTemplate}
        />

        {/* Template Gallery (14 pSEO Templates) */}
        <section id="template-gallery" className="no-print space-y-12 pt-4">
          {/* Daily Planners */}
          <div className="space-y-5">
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-stone-200 pb-3">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-stone-900">
                  {dict.home.dailySectionTitle}
                </h2>
                <p className="text-xs sm:text-sm text-stone-600 mt-1">
                  {dict.home.dailySectionDesc}
                </p>
              </div>
              <Link
                href={`/${locale}/daily-planner`}
                className="inline-flex items-center gap-1 text-xs font-semibold text-stone-800 hover:underline"
              >
                <span>{dict.nav.dailyPlanners}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {dailyTemplates.map((tpl) => (
                <TemplateCard key={tpl.slug} locale={locale} template={tpl} />
              ))}
            </div>
          </div>

          {/* Habit Trackers */}
          <div className="space-y-5">
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-stone-200 pb-3">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-stone-900">
                  {dict.home.habitSectionTitle}
                </h2>
                <p className="text-xs sm:text-sm text-stone-600 mt-1">
                  {dict.home.habitSectionDesc}
                </p>
              </div>
              <Link
                href={`/${locale}/habit-tracker`}
                className="inline-flex items-center gap-1 text-xs font-semibold text-stone-800 hover:underline"
              >
                <span>{dict.nav.habitTrackers}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {habitTemplates.map((tpl) => (
                <TemplateCard key={tpl.slug} locale={locale} template={tpl} />
              ))}
            </div>
          </div>
        </section>

        {/* Stationery Value Props */}
        <section className="no-print rounded-2xl border border-stone-200 bg-white p-6 sm:p-10 space-y-6">
          <h2 className="text-lg sm:text-xl font-bold tracking-tight text-stone-900">
            {dict.home.whyTitle}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {dict.home.features.map((feat, idx) => (
              <div key={idx} className="space-y-2">
                <div className="flex items-center gap-2 text-sm font-semibold text-stone-900">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                  <h3>{feat.title}</h3>
                </div>
                <p className="text-xs sm:text-sm leading-relaxed text-stone-600">
                  {feat.desc}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
