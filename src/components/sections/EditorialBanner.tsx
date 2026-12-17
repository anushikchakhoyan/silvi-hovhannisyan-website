"use client";

import { useTranslations } from "next-intl";

export function EditorialBanner() {
  const t = useTranslations("EditorialBanner");

  return (
    <section
      aria-label="Editorial statement"
      className="w-full bg-[var(--page-background)] py-[var(--banner-padding-y)] px-[var(--page-gutter)]"
    >
      <div className="mx-auto flex max-w-[780px] flex-col items-center text-center">
        <span className="mb-3 font-[family-name:var(--font-sans)] text-[var(--text-nav)] font-semibold tracking-[0.2em] uppercase text-[var(--page-accent)]">
          {t("eyebrow")}
        </span>

        <h2 className="font-[family-name:var(--font-sans)] text-[clamp(1.75rem,3.8vw,3rem)] font-bold leading-[1.38] tracking-[-0.02em] text-[var(--page-foreground)] sm:leading-[1.22] lg:leading-[1.15]">
          {t("titleStart")}{" "}
          <span className="relative inline-block font-[family-name:var(--font-italic)] text-[clamp(2.25rem,5vw,3.85rem)] font-bold leading-[1.05] text-[var(--page-accent)] sm:leading-[0.98]">
            {t("titleItalic")}
            <svg
              aria-hidden="true"
              viewBox="0 0 180 12"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="pointer-events-none absolute -bottom-5 left-[-2%] h-auto w-[104%] overflow-visible"
            >
              <path
                d="M2 7C60 4 120 4 178 6.5"
                stroke="var(--page-accent)"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
            </svg>
          </span>{" "}
          {t("titleEnd")}
        </h2>

        <p className="mt-7 max-w-[500px] font-[family-name:var(--font-sans)] text-[clamp(0.9rem,1.25vw,1rem)] leading-[1.8] text-[var(--page-muted)] sm:leading-[1.65]">
          {t("description")}
        </p>
      </div>
    </section>
  );
}