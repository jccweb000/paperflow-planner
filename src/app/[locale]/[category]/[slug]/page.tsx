import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { TemplateSEOSection } from "@/components/seo/TemplateSEOSection";
import { PlannerWorkspace } from "@/components/studio/PlannerWorkspace";
import { DICTIONARIES, isValidLocale, LOCALES } from "@/lib/i18n";
import { buildTemplateJsonLd, buildTemplateMetadata } from "@/lib/seo";
import { getAllTemplates, getTemplateBySlug } from "@/lib/templates/registry";
import { THEME_PALETTES } from "@/lib/templates/types";

export const dynamicParams = false;

export function generateStaticParams() {
  const templates = getAllTemplates();
  return LOCALES.flatMap((locale) =>
    templates.map((tpl) => ({
      locale,
      category: tpl.engine,
      slug: tpl.slug,
    }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; category: string; slug: string }>;
}) {
  const { locale, category, slug } = await params;
  if (!isValidLocale(locale)) return {};
  const template = getTemplateBySlug(category, slug);
  if (!template) return {};
  return buildTemplateMetadata(locale, template);
}

export default async function TemplateLandingPage({
  params,
}: {
  params: Promise<{ locale: string; category: string; slug: string }>;
}) {
  const { locale, category, slug } = await params;

  if (!isValidLocale(locale)) {
    notFound();
  }

  const template = getTemplateBySlug(category, slug);
  if (!template) {
    notFound();
  }

  const dict = DICTIONARIES[locale];
  const copy = template.locales[locale];
  const theme = THEME_PALETTES[template.defaultTheme];
  const jsonLd = buildTemplateJsonLd(locale, template);
  const categoryName =
    template.engine === "daily-planner"
      ? dict.nav.dailyPlanners
      : dict.nav.habitTrackers;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="print-reset-wrapper max-w-[1360px] mx-auto px-4 sm:px-6 pt-6 pb-10">
        {/* Compact Breadcrumb + H1 Header so Workspace Stays Above the Fold */}
        <header className="no-print mb-6 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-1.5 text-xs text-stone-500"
            >
              <Link href={`/${locale}`} className="hover:text-stone-900">
                {dict.seo.homeBreadcrumb}
              </Link>
              <ChevronRight className="w-3.5 h-3.5" />
              <Link
                href={`/${locale}/${template.engine}`}
                className="hover:text-stone-900"
              >
                {categoryName}
              </Link>
              <ChevronRight className="w-3.5 h-3.5" />
              <span className="font-medium text-stone-900">{copy.cardTitle}</span>
            </nav>

            <span
              className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold"
              style={{ backgroundColor: theme.soft, color: theme.accent }}
            >
              {copy.badge}
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-stone-950">
            {copy.h1}
          </h1>
          <p className="text-sm text-stone-600 max-w-3xl leading-relaxed">
            {copy.subtitle}
          </p>
        </header>

        {/* Interactive Customizer & Sheet Studio */}
        <PlannerWorkspace
          key={`${locale}-${template.slug}`}
          locale={locale}
          template={template}
        />

        {/* Editorial SEO Guide, Print Tips, FAQ & Internal Links */}
        <TemplateSEOSection locale={locale} template={template} />
      </div>
    </>
  );
}
