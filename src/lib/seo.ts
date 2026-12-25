import type { Metadata } from "next";
import { BRAND_FULL_NAME, DICTIONARIES, Locale, STUDIO_NAME } from "./i18n";
import { EngineType, TemplateDefinition } from "./templates/types";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://planner.kintocraft.com"
).replace(/\/+$/, "");

const DEFAULT_OG_IMAGE = {
  url: `${SITE_URL}/opengraph-image.png`,
  width: 1200,
  height: 630,
  alt: `${BRAND_FULL_NAME} — Free Printable Daily Planners & Habit Trackers`,
};

export function buildAlternates(locale: Locale, pathWithoutLocale: string): Metadata["alternates"] {
  const normalizedPath = pathWithoutLocale.startsWith("/")
    ? pathWithoutLocale
    : pathWithoutLocale
      ? `/${pathWithoutLocale}`
      : "";

  return {
    canonical: `${SITE_URL}/${locale}${normalizedPath}`,
    languages: {
      en: `${SITE_URL}/en${normalizedPath}`,
      zh: `${SITE_URL}/zh${normalizedPath}`,
      "x-default": `${SITE_URL}/en${normalizedPath}`,
    },
  };
}

export function buildHomeMetadata(locale: Locale): Metadata {
  const dict = DICTIONARIES[locale];
  const title =
    locale === "en"
      ? `${BRAND_FULL_NAME} — Free Printable Daily Planners & Habit Trackers (PDF, A4 & US Letter)`
      : `${BRAND_FULL_NAME} — 免费在线定制可打印每日日程表与习惯打卡表 (PDF, A4/Letter)`;
  const description = dict.home.heroSubtitle;

  return {
    title,
    description,
    alternates: buildAlternates(locale, ""),
    openGraph: {
      title,
      description,
      url: `${SITE_URL}/${locale}`,
      siteName: BRAND_FULL_NAME,
      locale: locale === "zh" ? "zh_CN" : "en_US",
      type: "website",
      images: [DEFAULT_OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [DEFAULT_OG_IMAGE.url],
    },
  };
}

export function buildCategoryMetadata(locale: Locale, category: EngineType): Metadata {
  const dict = DICTIONARIES[locale];
  const isDaily = category === "daily-planner";
  const title = isDaily
    ? `${dict.seo.dailyCategoryTitle} | ${BRAND_FULL_NAME}`
    : `${dict.seo.habitCategoryTitle} | ${BRAND_FULL_NAME}`;
  const description = isDaily ? dict.seo.dailyCategoryDesc : dict.seo.habitCategoryDesc;

  return {
    title,
    description,
    alternates: buildAlternates(locale, `/${category}`),
    openGraph: {
      title,
      description,
      url: `${SITE_URL}/${locale}/${category}`,
      siteName: BRAND_FULL_NAME,
      locale: locale === "zh" ? "zh_CN" : "en_US",
      type: "website",
      images: [DEFAULT_OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [DEFAULT_OG_IMAGE.url],
    },
  };
}

export function buildTemplateMetadata(locale: Locale, template: TemplateDefinition): Metadata {
  const copy = template.locales[locale];
  const title = copy.metaTitle.includes(STUDIO_NAME)
    ? copy.metaTitle
    : `${copy.metaTitle} | ${STUDIO_NAME}`;

  return {
    title,
    description: copy.metaDescription,
    alternates: buildAlternates(locale, `/${template.engine}/${template.slug}`),
    openGraph: {
      title,
      description: copy.metaDescription,
      url: `${SITE_URL}/${locale}/${template.engine}/${template.slug}`,
      siteName: BRAND_FULL_NAME,
      locale: locale === "zh" ? "zh_CN" : "en_US",
      type: "article",
      images: [DEFAULT_OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: copy.metaDescription,
      images: [DEFAULT_OG_IMAGE.url],
    },
  };
}

export function buildHomeJsonLd(locale: Locale) {
  const dict = DICTIONARIES[locale];
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        name: BRAND_FULL_NAME,
        alternateName: ["KintoCraft Planner", STUDIO_NAME],
        url: `${SITE_URL}/${locale}`,
        inLanguage: locale === "zh" ? "zh-CN" : "en-US",
      },
      {
        "@type": "WebApplication",
        name: BRAND_FULL_NAME,
        url: `${SITE_URL}/${locale}`,
        applicationCategory: "ProductivityApplication",
        operatingSystem: "All",
        inLanguage: locale === "zh" ? "zh-CN" : "en-US",
        description: dict.home.heroSubtitle,
        publisher: {
          "@type": "Organization",
          name: STUDIO_NAME,
          url: "https://kintocraft.com",
        },
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
        },
      },
    ],
  };
}

export function buildTemplateJsonLd(locale: Locale, template: TemplateDefinition) {
  const dict = DICTIONARIES[locale];
  const copy = template.locales[locale];
  const categoryName =
    template.engine === "daily-planner"
      ? dict.nav.dailyPlanners
      : dict.nav.habitTrackers;

  const pageUrl = `${SITE_URL}/${locale}/${template.engine}/${template.slug}`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        name: copy.h1,
        url: pageUrl,
        applicationCategory: "ProductivityApplication",
        operatingSystem: "All",
        inLanguage: locale === "zh" ? "zh-CN" : "en-US",
        description: copy.metaDescription,
        publisher: {
          "@type": "Organization",
          name: STUDIO_NAME,
          url: "https://kintocraft.com",
        },
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: dict.seo.homeBreadcrumb,
            item: `${SITE_URL}/${locale}`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: categoryName,
            item: `${SITE_URL}/${locale}/${template.engine}`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: copy.cardTitle,
            item: pageUrl,
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: copy.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };
}
