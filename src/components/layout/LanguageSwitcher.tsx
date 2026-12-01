
"use client";

import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";

export default function LanguageSwitcher() {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  const switchLocale = (nextLocale: "en" | "hy") => {
    if (nextLocale === locale) return;

    router.replace(pathname, { locale: nextLocale });
  };

  return (
    <div className="flex items-center gap-2 text-sm font-medium">
      <button
        type="button"
        onClick={() => switchLocale("en")}
        className={locale === "en" ? "text-foreground" : "text-muted hover:text-foreground"}
      >
        EN
      </button>

      <span className="text-border">/</span>

      <button
        type="button"
        onClick={() => switchLocale("hy")}
        className={locale === "hy" ? "text-foreground" : "text-muted hover:text-foreground"}
      >
        HY
      </button>
    </div>
  );
}
