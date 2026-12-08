
import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  "https://anushikchakhoyan.github.io"
).replace(/\/$/, "");

const BASE_PATH = (
  process.env.NEXT_PUBLIC_BASE_PATH ??
  "/silvi-hovhannisyan-website"
).replace(/\/$/, "");

const SITE_BASE_URL = `${SITE_URL}${BASE_PATH}`;

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [""];

  return pages.flatMap((page) =>
    routing.locales.map((locale) => {
      const pagePath = page ? `/${page}` : "";
      const url = `${SITE_BASE_URL}/${locale}${pagePath}/`;

      return {
        url,
        lastModified: new Date(),
        changeFrequency: "weekly" as const,
        priority: 1,
        alternates: {
          languages: {
            en: `${SITE_BASE_URL}/en${pagePath}/`,
            hy: `${SITE_BASE_URL}/hy${pagePath}/`,
          },
        },
      };
    })
  );
}
