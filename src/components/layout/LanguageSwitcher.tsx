
"use client";

import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";

type Locale = "en" | "hy";

export default function LanguageSwitcher() {
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const router = useRouter();

  const switchLocale = (nextLocale: Locale) => {
    if (nextLocale === locale) return;

    router.replace(pathname, { locale: nextLocale });
  };

  return (
    <div
      className="flex items-center gap-2 text-sm font-medium tracking-wide"
      aria-label="Language selector"
    >
      <button
        type="button"
        onClick={() => switchLocale("en")}
        aria-current={locale === "en" ? "true" : undefined}
        className={`transition-colors duration-200 ${
          locale === "en"
            ? "text-foreground"
            : "text-muted hover:text-foreground"
        }`}
      >
        EN
      </button>

      <span aria-hidden="true" className="text-border">
        /
      </span>

      <button
        type="button"
        onClick={() => switchLocale("hy")}
        aria-current={locale === "hy" ? "true" : undefined}
        className={`transition-colors duration-200 ${
          locale === "hy"
            ? "text-foreground"
            : "text-muted hover:text-foreground"
        }`}
      >
        HY
      </button>
    </div>
  );
}
