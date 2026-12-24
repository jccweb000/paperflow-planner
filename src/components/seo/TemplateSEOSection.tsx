import React from "react";
import Link from "next/link";
import { CheckCircle2, ChevronDown, Printer } from "lucide-react";
import { DICTIONARIES, Locale } from "@/lib/i18n";
import { getRelatedTemplates } from "@/lib/templates/registry";
import { THEME_PALETTES, TemplateDefinition } from "@/lib/templates/types";
import { TemplateCard } from "./TemplateCard";

export function TemplateSEOSection({
  locale,
  template,
}: {
  locale: Locale;
  template: TemplateDefinition;
}) {
  const dict = DICTIONARIES[locale];
  const copy = template.locales[locale];
  const theme = THEME_PALETTES[template.defaultTheme];
  const related = getRelatedTemplates(template);

  return (
    <section className="no-print mt-12 space-y-12">
      {/* Editorial Guide + Print Tips */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <article className="lg:col-span-7 rounded-2xl border border-stone-200 bg-white p-6 sm:p-8 space-y-5">
          <span
            className="inline-block px-2.5 py-1 rounded-md text-[11px] font-semibold tracking-wider uppercase"
            style={{ backgroundColor: theme.soft, color: theme.accent }}
          >
            {dict.seo.howToUseBadge}
          </span>

          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-stone-900">
            {copy.guideTitle}
          </h2>

          <div className="space-y-3.5 text-sm leading-relaxed text-stone-600">
            {copy.guideParagraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          <div className="pt-2 space-y-3">
            <h3 className="text-sm font-semibold text-stone-900">
              {dict.seo.tipsTitle}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {copy.tips.map((tip, idx) => (
                <div
                  key={idx}
                  className="rounded-xl bg-[#FAF9F6] border border-stone-200/80 p-4 space-y-1.5"
                >
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-stone-900">
                    <CheckCircle2
                      className="w-3.5 h-3.5 shrink-0"
                      style={{ color: theme.accent }}
                    />
                    <span>{tip.title}</span>
                  </div>
                  <p className="text-xs leading-relaxed text-stone-600">{tip.body}</p>
                </div>
              ))}
            </div>
          </div>
        </article>

        {/* Right Column: Print & Tablet Setup + FAQ Accordion */}
        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-2xl border border-stone-200 bg-white p-6 space-y-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-stone-900">
              <Printer className="w-4 h-4 text-stone-700" />
              <h3>{dict.seo.printTipsTitle}</h3>
            </div>
            <ul className="space-y-2.5 text-xs leading-relaxed text-stone-600">
              {dict.seo.printTipsItems.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="w-4 h-4 rounded-full bg-stone-100 text-stone-700 font-semibold text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-stone-200 bg-white p-6 space-y-3">
            <h2 className="text-base font-bold text-stone-900">{dict.seo.faqTitle}</h2>
            <div className="divide-y divide-stone-100">
              {copy.faqs.map((faq, idx) => (
                <details key={idx} className="group py-3 first:pt-1 last:pb-0" open={idx === 0}>
                  <summary className="flex items-center justify-between gap-3 cursor-pointer list-none text-xs sm:text-sm font-medium text-stone-900">
                    <span>{faq.question}</span>
                    <ChevronDown className="w-4 h-4 text-stone-400 shrink-0 group-open:rotate-180 transition-transform" />
                  </summary>
                  <p className="mt-2 text-xs leading-relaxed text-stone-600">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Internal Linking Matrix */}
      <div className="space-y-5">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-lg sm:text-xl font-bold tracking-tight text-stone-900">
            {dict.seo.relatedTitle}
          </h2>
          <Link
            href={`/${locale}/${template.engine}`}
            className="text-xs font-medium text-stone-600 hover:text-stone-950 underline"
          >
            {dict.nav.allTemplates}
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {related.map((rel) => (
            <TemplateCard key={rel.slug} locale={locale} template={rel} />
          ))}
        </div>
      </div>
    </section>
  );
}
