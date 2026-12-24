import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { TemplateCard } from "@/components/seo/TemplateCard";
import { PlannerWorkspace } from "@/components/studio/PlannerWorkspace";
import { DICTIONARIES, isValidLocale, LOCALES } from "@/lib/i18n";
import { buildCategoryMetadata } from "@/lib/seo";
import { getTemplatesByCategory } from "@/lib/templates/registry";
import { EngineType } from "@/lib/templates/types";

export const dynamicParams = false;

const CATEGORIES: readonly EngineType[] = ["daily-planner", "habit-tracker"] as const;

function isValidCategory(value: string): value is EngineType {
  return value === "daily-planner" || value === "habit-tracker";
}

export function generateStaticParams() {
  return LOCALES.flatMap((locale) =>
    CATEGORIES.map((category) => ({ locale, category }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; category: string }>;
}) {
  const { locale, category } = await params;
  if (!isValidLocale(locale) || !isValidCategory(category)) return {};
  return buildCategoryMetadata(locale, category);
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ locale: string; category: string }>;
}) {
  const { locale, category } = await params;

  if (!isValidLocale(locale) || !isValidCategory(category)) {
    notFound();
  }

  const dict = DICTIONARIES[locale];
  const templates = getTemplatesByCategory(category);
  const featuredTemplate = templates[0];
  const isDaily = category === "daily-planner";

  const title = isDaily ? dict.seo.dailyCategoryTitle : dict.seo.habitCategoryTitle;
  const description = isDaily ? dict.seo.dailyCategoryDesc : dict.seo.habitCategoryDesc;

  return (
    <div className="max-w-[1360px] mx-auto px-4 sm:px-6 pt-7 pb-10 space-y-10">
      {/* Breadcrumb & Category Intro */}
      <header className="no-print space-y-3">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-stone-500">
          <Link href={`/${locale}`} className="hover:text-stone-900">
            {dict.seo.homeBreadcrumb}
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="font-medium text-stone-900">
            {isDaily ? dict.nav.dailyPlanners : dict.nav.habitTrackers}
          </span>
        </nav>

        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-stone-950">
          {title}
        </h1>
        <p className="text-sm sm:text-base text-stone-600 max-w-3xl leading-relaxed">
          {description}
        </p>
      </header>

      {/* Template Grid */}
      <section className="no-print grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {templates.map((tpl) => (
          <TemplateCard key={tpl.slug} locale={locale} template={tpl} />
        ))}
      </section>

      {/* Interactive Preview of Lead Category Template */}
      {featuredTemplate && (
        <section className="space-y-4">
          <h2 className="no-print text-lg font-bold tracking-tight text-stone-900">
            {featuredTemplate.locales[locale].h1}
          </h2>
          <PlannerWorkspace
            key={`${locale}-${featuredTemplate.slug}`}
            locale={locale}
            template={featuredTemplate}
          />
        </section>
      )}
    </div>
  );
}
