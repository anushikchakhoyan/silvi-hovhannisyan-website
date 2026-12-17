"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";
import { AppImage } from "../ui/AppImage";

export function About() {
  const t = useTranslations("About");

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="w-full border-t border-[var(--page-border)] bg-[var(--page-background)] py-[var(--section-padding-y)] px-[var(--page-gutter)]"
    >
      <div className="mx-auto grid max-w-[var(--container-width)] grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
        {/* Ձախ մաս՝ Մեր մասին վերնագիր և նկարագրություն */}
        <div className="lg:col-span-6">
          <h2
            id="about-heading"
            className="font-[family-name:var(--font-sans)] text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.15] tracking-[-0.02em] text-[var(--page-foreground)]"
          >
            {t("title")}
          </h2>

          <div className="mt-6 max-w-[54ch] space-y-4 font-[family-name:var(--font-sans)] text-[var(--text-body)] leading-[1.75] text-[var(--page-muted)]">
            <p>{t("p1")}</p>
            <p>{t("p2")}</p>
            <p>{t("p3")}</p>
            <p className="font-medium text-[var(--page-foreground)]">{t("p4")}</p>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <Link
              href="#canvas-sizes"
              className="inline-flex items-center justify-center rounded-full bg-[var(--page-accent)] px-6 py-3 text-[var(--text-small)] font-semibold tracking-[0.04em] text-white transition-colors hover:bg-[var(--page-accent-hover)]"
            >
              {t("ctaLabel")}
            </Link>
          </div>
        </div>

        {/* Աջ մաս՝ կտավի նախադիտման (Preview) քարտ */}
        <div className="lg:col-span-6">
          <figure className="overflow-hidden rounded-2xl border border-[var(--page-border)] bg-[var(--page-surface)] p-4 sm:p-5 shadow-xs">
            <div className="overflow-hidden rounded-xl border border-[var(--page-border)] bg-[var(--page-background)]">
              <AppImage
                src="/assets/images/about-cover.PNG"
                alt={t("previewImageAlt")}
                width={1200}
                height={700}
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="h-full max-h-[500px] w-full object-cover object-top"
              />
            </div>

            <figcaption className="mt-4 flex items-center justify-between gap-4 border-t border-[var(--page-border)] pt-3.5 text-[var(--text-small)]">
              <span className="font-medium text-[var(--page-foreground)]">
                {t("previewCaption")}
              </span>
              <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[var(--page-accent)]" />
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}