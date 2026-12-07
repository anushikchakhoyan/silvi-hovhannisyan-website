import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";

export const dynamic = "force-static";

const SITE_URL = "https://anushikchakhoyan.github.io/silvi-hovhannisyan-website/";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [""];

  return pages.flatMap((page) =>
    routing.locales.map((locale) => ({
      url: `${SITE_URL}/${locale}${page}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 1,
      alternates: {
        languages: {
          en: `${SITE_URL}/en${page}`,
          hy: `${SITE_URL}/hy${page}`,
        },
      },
    }))
  );
}