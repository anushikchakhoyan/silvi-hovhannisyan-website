import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["en", "hy"],
  defaultLocale: "hy",
  localePrefix: "always",
  localeDetection: false,
});