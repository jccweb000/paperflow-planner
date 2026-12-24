import type { MetadataRoute } from "next";
import { LOCALES } from "@/lib/i18n";
import { SITE_URL } from "@/lib/seo";
import { getAllTemplates } from "@/lib/templates/registry";

export default function sitemap(): MetadataRoute.Sitemap {
  const templates = getAllTemplates();
  const categories = ["daily-planner", "habit-tracker"] as const;
  const now = new Date();

  const entries: MetadataRoute.Sitemap = [];

  for (const locale of LOCALES) {
    entries.push({
      url: `${SITE_URL}/${locale}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1.0,
      alternates: {
        languages: {
          en: `${SITE_URL}/en`,
          zh: `${SITE_URL}/zh`,
        },
      },
    });

    for (const category of categories) {
      entries.push({
        url: `${SITE_URL}/${locale}/${category}`,
        lastModified: now,
        changeFrequency: "weekly",
        priority: 0.9,
        alternates: {
          languages: {
            en: `${SITE_URL}/en/${category}`,
            zh: `${SITE_URL}/zh/${category}`,
          },
        },
      });
    }

    for (const tpl of templates) {
      entries.push({
        url: `${SITE_URL}/${locale}/${tpl.engine}/${tpl.slug}`,
        lastModified: now,
        changeFrequency: "monthly",
        priority: 0.85,
        alternates: {
          languages: {
            en: `${SITE_URL}/en/${tpl.engine}/${tpl.slug}`,
            zh: `${SITE_URL}/zh/${tpl.engine}/${tpl.slug}`,
          },
        },
      });
    }
  }

  return entries;
}
