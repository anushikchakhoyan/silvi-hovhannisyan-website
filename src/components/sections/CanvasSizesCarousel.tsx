"use client";

import { CanvasSizeItem, DEFAULT_CANVAS_SIZES } from "@/data/canvas";
import { useTranslations } from "next-intl";
import { useCallback, useEffect, useRef, useState } from "react";

type CanvasSizesCarouselProps = {
  items?: CanvasSizeItem[];
};

export function CanvasSizesCarousel({
  items = DEFAULT_CANVAS_SIZES,
}: CanvasSizesCarouselProps) {
  const t = useTranslations("CanvasSizes");
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [currentPage, setCurrentPage] = useState(0);
  const [perPage, setPerPage] = useState(1);

  useEffect(() => {
    const updatePerPage = () => {
      if (window.innerWidth >= 1280) {
        setPerPage(4);
      } else if (window.innerWidth >= 768) {
        setPerPage(2);
      } else {
        setPerPage(1);
      }
    };

    updatePerPage();
    window.addEventListener("resize", updatePerPage);
    return () => window.removeEventListener("resize", updatePerPage);
  }, []);

  const totalPages = Math.max(1, Math.ceil(items.length / perPage));

  const scrollToPage = useCallback(
    (pageIndex: number) => {
      const clampedPage = Math.max(0, Math.min(pageIndex, totalPages - 1));
      setCurrentPage(clampedPage);

      const track = trackRef.current;
      if (!track) return;

      const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
      const targetLeft = Math.min(maxScroll, clampedPage * track.clientWidth);

      track.scrollTo({
        left: targetLeft,
        behavior: "smooth",
      });
    },
    [totalPages]
  );

  const handleScroll = () => {
    const track = trackRef.current;
    if (!track) return;

    const pageWidth = track.clientWidth;
    if (pageWidth <= 0) return;

    const maxScroll = Math.max(1, track.scrollWidth - pageWidth);
    const currentScroll = track.scrollLeft;

    if (currentScroll >= maxScroll - 4) {
      setCurrentPage(totalPages - 1);
      return;
    }

    const detectedPage = Math.min(
      totalPages - 1,
      Math.max(0, Math.round(currentScroll / pageWidth))
    );

    if (detectedPage !== currentPage) {
      setCurrentPage(detectedPage);
    }
  };

  return (
    <section
      id="canvas-sizes"
      aria-labelledby="canvas-sizes-heading"
      className="w-full border-t border-[var(--page-border)] bg-[var(--page-surface)] py-[var(--section-padding-y)] px-[var(--page-gutter)]"
    >
      <div className="mx-auto max-w-[var(--container-width)]">
        {/* Վերնագիր և էջ առ էջ կառավարման կոճակներ */}
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <span className="mb-2 block font-[family-name:var(--font-sans)] text-[var(--text-nav)] font-semibold tracking-[0.2em] uppercase text-[var(--page-accent)]">
              {t("eyebrow")}
            </span>
            <h2
              id="canvas-sizes-heading"
              className="font-[family-name:var(--font-sans)] text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.12] tracking-[-0.02em] text-[var(--page-foreground)]"
            >
              {t("titleStart")}{" "}
              <span className="font-[family-name:var(--font-italic)] text-[clamp(2.45rem,4.8vw,3.9rem)] font-bold text-[var(--page-accent)]">
                {t("titleItalic")}
              </span>{" "}
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => scrollToPage(currentPage - 1)}
              disabled={currentPage === 0}
              aria-label="Previous canvas sizes page"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--page-border)] bg-[var(--page-background)] text-[var(--page-foreground)] transition-colors hover:border-[var(--page-accent)] hover:text-[var(--page-accent)] disabled:cursor-not-allowed disabled:opacity-40"
            >
              ←
            </button>
            <button
              type="button"
              onClick={() => scrollToPage(currentPage + 1)}
              disabled={currentPage >= totalPages - 1}
              aria-label="Next canvas sizes page"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--page-border)] bg-[var(--page-background)] text-[var(--page-foreground)] transition-colors hover:border-[var(--page-accent)] hover:text-[var(--page-accent)] disabled:cursor-not-allowed disabled:opacity-40"
            >
              →
            </button>
          </div>
        </div>

        {/* Կարուսել-սլայդեր (էջ առ էջ սահում) */}
        <div
          ref={trackRef}
          onScroll={handleScroll}
          role="region"
          aria-roledescription="carousel"
          aria-label="Canvas sizes slider"
          className="mt-10 flex items-stretch snap-x snap-mandatory gap-6 overflow-x-auto pt-1 pb-5 scroll-smooth touch-pan-x [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {items.map((item) => (
            <article
              key={item.id}
              className="flex h-auto w-full shrink-0 snap-start flex-col rounded-2xl border border-[var(--page-border)] bg-[var(--page-background)] p-6 transition-colors hover:border-[var(--page-accent)]/60 md:w-[calc((100%-1.5rem)/2)] xl:w-[calc((100%-4.5rem)/4)]"
            >
              {/* Չափսերի համամասնական preview շրջանակ */}
              <div className="relative flex h-[205px] w-full shrink-0 items-center justify-center overflow-hidden rounded-xl border border-dashed border-[var(--page-border)] bg-[var(--page-surface)] p-4">
                {/* Չափսային չափիչ գծեր՝ եզրերին */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-2.5 left-3 font-[family-name:var(--font-sans)] text-[10px] font-semibold tracking-[0.14em] uppercase text-[var(--page-muted)]/70"
                >
                  Scale
                </span>
                {/* Կտավի համամասնական ուղղանկյուն */}
                <div
                  className={`${item.ratioClass} relative flex max-h-full max-w-full flex-col items-center justify-center rounded-md border-2 border-[var(--page-accent)] bg-[var(--page-accent-soft)]/80 px-3 py-2 text-center shadow-xs transition-transform duration-300 hover:scale-[1.03]`}
                >
                  {/* Ներքին նուրբ շրջանակ (passe-partout/canvas edge feel) */}
                  <div className="pointer-events-none absolute inset-1 rounded-[3px] border border-[var(--page-accent)]/25" />
                  <span className="relative z-10 font-[family-name:var(--font-sans)] text-xs font-extrabold tracking-[0.06em] text-[var(--page-accent)]">
                    {item.dimensions}
                  </span>
                </div>
              </div>

              {/* Չափսի վերնագիր*/}
              <div className="mt-3 flex min-h-[32px] items-center justify-between gap-2">
                <h3 className="font-[family-name:var(--font-sans)] text-lg font-bold tracking-[-0.01em] text-[var(--page-foreground)]">
                  {item.dimensions}
                </h3>
              </div>

              {/* Տեղադրման խորհուրդ */}
              <p className="mt-2 flex-1 font-[family-name:var(--font-sans)] text-xs leading-[1.65] text-[var(--page-muted)] sm:text-sm">
                {item.placementHint}
              </p>

              {/* Գների բլոկ */}
              <div className="mt-0.5 rounded-xl border border-[var(--page-accent)]/25 bg-[var(--page-accent-soft)]/50 p-3.5">
                <div className="flex items-center justify-between gap-3 py-1">
                  <span className="font-[family-name:var(--font-sans)] text-xs font-semibold text-[var(--page-foreground)]/80">
                    {t("syntheticPriceLabel")}
                  </span>
                  <span className="font-[family-name:var(--font-sans)] text-sm font-extrabold text-[var(--page-foreground)] sm:text-[15px]">
                    {item.syntheticPrice ?? "—"}
                  </span>
                </div>

                <div className="my-1.5 border-t border-[var(--page-border)]" />

                <div className="flex items-center justify-between gap-3 py-1">
                  <span className="font-[family-name:var(--font-sans)] text-xs font-semibold text-[var(--page-foreground)]/80">
                    {t("cottonPriceLabel")}
                  </span>
                  <span className="font-[family-name:var(--font-sans)] text-base font-extrabold text-[var(--page-accent)] sm:text-[17px]">
                    {item.cottonPrice ?? "—"}
                  </span>
                </div>
              </div>

            </article>
          ))}
        </div>

        {/* Էջերի կետիկային ինդիկատորներ */}
        <div className="mt-6 flex items-center justify-center gap-2.5">
          {Array.from({ length: totalPages }).map((_, pageIdx) => (
            <button
              key={pageIdx}
              type="button"
              onClick={() => scrollToPage(pageIdx)}
              aria-label={`Go to page ${pageIdx + 1}`}
              className={`h-2.5 rounded-full transition-all ${pageIdx === currentPage
                  ? "w-7 bg-[var(--page-accent)]"
                  : "w-2.5 bg-[var(--page-border)]"
                }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}