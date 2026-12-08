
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
      className="inline-flex items-center rounded-full border border-border/70 bg-background/70 p-1 backdrop-blur-sm"
      aria-label="Language selector"
    >
      {(["en", "hy"] as const).map((lang) => {
        const isActive = locale === lang;

        return (
          <button
            key={lang}
            type="button"
            onClick={() => switchLocale(lang)}
            aria-current={isActive ? "true" : undefined}
            className={`
              min-w-10 rounded-full px-3 py-1.5
              text-[11px] font-semibold tracking-[0.12em]
              transition-all duration-300 ease-out
              ${
                isActive
                  ? "bg-foreground text-background shadow-sm"
                  : "text-muted hover:text-foreground"
              }
            `}
          >
            {lang.toUpperCase()}
          </button>
        );
      })}
    </div>
  );
}
