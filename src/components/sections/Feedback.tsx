"use client";

import { useState } from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { FaStar } from "react-icons/fa6";

import { DEFAULT_FEEDBACK_ITEMS, FeedbackCardItem } from "@/data/feedback";
import { AppImage } from "../ui/AppImage";

function FiveStars() {
  return (
    <div
      aria-label="5 out of 5 stars"
      className="flex items-center gap-0.5 text-[var(--page-accent)]"
    >
      {Array.from({ length: 5 }).map((_, index) => (
        <FaStar key={index} aria-hidden="true" />
      ))}
    </div>
  );
}

export function Feedbacks() {
  const t = useTranslations("Feedbacks");
  const [selectedItem, setSelectedItem] = useState<FeedbackCardItem | null>(null);

  return (
    <section
      id="feedbacks"
      aria-labelledby="feedbacks-heading"
      className="w-full border-t border-[var(--page-border)] bg-[var(--page-surface)] py-[var(--section-padding-y)] px-[var(--page-gutter)]"
    >
      <div className="mx-auto max-w-[var(--container-width)]">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="mb-2 block font-[family-name:var(--font-sans)] text-xs font-semibold tracking-[0.06em] text-[var(--page-muted)] sm:text-sm">
              {t("eyebrow")}
            </span>

            <h2
              id="feedbacks-heading"
              className="font-[family-name:var(--font-sans)] text-[clamp(1.85rem,3.8vw,2.75rem)] font-bold leading-[1.12] tracking-[-0.02em] text-[var(--page-foreground)]"
            >
              {t("titleStart")}{" "}
              <span className="font-[family-name:var(--font-italic)] text-[clamp(2.25rem,4.6vw,3.35rem)] font-bold text-[var(--page-accent)]">
                {t("titleItalic")}
              </span>
            </h2>
          </div>

          <Link
            href="#contact"
            className="inline-flex items-center gap-1.5 self-start font-[family-name:var(--font-sans)] text-xs font-semibold text-[var(--page-foreground)] transition-colors hover:text-[var(--page-accent)] sm:self-auto sm:text-sm"
          >
            <span>{t("actionLabel")}</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="mt-8 flex snap-x snap-mandatory gap-3.5 overflow-x-auto pb-3 scroll-smooth touch-pan-x [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mt-10 md:grid md:grid-cols-2 md:gap-4 md:overflow-visible lg:grid-cols-3 lg:gap-5">
          {DEFAULT_FEEDBACK_ITEMS.map((item) => (
            <article
              key={item.id}
              className={`flex w-[82vw] max-w-[330px] shrink-0 snap-start flex-col justify-between gap-3 rounded-2xl border px-4 py-3.5 transition-transform duration-200 hover:-translate-y-0.5 sm:px-5 sm:py-4 md:w-auto md:max-w-none md:shrink ${
                item.tintClass ??
                "bg-[var(--page-background)] border-[var(--page-border)]"
              }`}
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <FiveStars />
                </div>

                {item.imageSrc && (
                  <button
                    type="button"
                    onClick={() => setSelectedItem(item)}
                    className="group relative block aspect-[16/9] w-full cursor-pointer overflow-hidden rounded-xl border border-[var(--page-border)] bg-black/5 text-left"
                  >
                    <AppImage
                      src={item.imageSrc}
                      alt={item.imageAlt ?? t("screenshotAlt")}
                      fill
                      sizes="(max-width: 768px) 82vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>

      {selectedItem?.imageSrc && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedItem.handle}
          onClick={() => setSelectedItem(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-md overflow-hidden rounded-2xl border border-[var(--page-border)] bg-[var(--page-background)] p-3 shadow-xl"
          >
            <div className="mb-2.5 flex items-center justify-between px-1">
              <span className="text-xs font-semibold text-[var(--page-foreground)]">
                {selectedItem.handle}
              </span>
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label={t("closeLabel")}
                className="cursor-pointer rounded-full border border-[var(--page-border)] px-2.5 py-1 text-xs font-semibold text-[var(--page-foreground)] hover:bg-[var(--page-surface)]"
              >
                ✕
              </button>
            </div>

            <div className="relative aspect-[9/16] max-h-[78vh] w-full overflow-hidden rounded-xl bg-black">
              <AppImage
                src={selectedItem.imageSrc}
                alt={selectedItem.imageAlt ?? t("screenshotAlt")}
                fill
                sizes="(max-width: 640px) 95vw, 420px"
                className="object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}