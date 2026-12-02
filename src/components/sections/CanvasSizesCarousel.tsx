"use client";

import { CanvasSizeItem, DEFAULT_CANVAS_SIZES } from "@/data/canvas";
import { useRef, useState } from "react";

type CanvasSizesCarouselProps = {
  items?: CanvasSizeItem[];
};

export function CanvasSizesCarousel({
  items = DEFAULT_CANVAS_SIZES,
}: CanvasSizesCarouselProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollToSlide = (index: number) => {
    const clampedIndex = Math.max(0, Math.min(index, items.length - 1));
    setActiveIndex(clampedIndex);

    const track = trackRef.current;
    if (!track) return;

    const slideEl = track.children[clampedIndex] as HTMLElement | undefined;
    if (slideEl) {
      slideEl.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "start",
      });
    }
  };

  const handleScroll = () => {
    const track = trackRef.current;
    if (!track) return;

    const slideWidth = track.clientWidth;
    if (slideWidth <= 0) return;

    const nextIndex = Math.round(track.scrollLeft / slideWidth);
    if (nextIndex !== activeIndex && nextIndex >= 0 && nextIndex < items.length) {
      setActiveIndex(nextIndex);
    }
  };

  return (
    <section
      id="canvas-sizes"
      aria-labelledby="canvas-sizes-heading"
      className="w-full border-t border-[var(--page-border)] bg-[var(--page-surface)] py-[var(--section-padding-y)] px-[var(--page-gutter)]"
    >
      <div className="mx-auto max-w-[var(--container-width)]">
        {/* Վերնագիր և կառավարման կոճակներ */}
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <span className="mb-2 block font-[family-name:var(--font-sans)] text-[var(--text-nav)] font-semibold tracking-[0.2em] uppercase text-[var(--page-accent)]">
              Proportions &amp; Scale
            </span>
            <h2
              id="canvas-sizes-heading"
              className="font-[family-name:var(--font-sans)] text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.12] tracking-[-0.02em] text-[var(--page-foreground)]"
            >
              Canvas{" "}
              <span className="font-[family-name:var(--font-italic)] text-[clamp(2.45rem,4.8vw,3.9rem)] font-bold text-[var(--page-accent)]">
                sizes
              </span>{" "}
              in proportion.
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => scrollToSlide(activeIndex - 1)}
              disabled={activeIndex === 0}
              aria-label="Previous canvas size"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--page-border)] bg-[var(--page-background)] text-[var(--page-foreground)] transition-colors hover:border-[var(--page-accent)] hover:text-[var(--page-accent)] disabled:cursor-not-allowed disabled:opacity-40"
            >
              ←
            </button>
            <button
              type="button"
              onClick={() => scrollToSlide(activeIndex + 1)}
              disabled={activeIndex === items.length - 1}
              aria-label="Next canvas size"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--page-border)] bg-[var(--page-background)] text-[var(--page-foreground)] transition-colors hover:border-[var(--page-accent)] hover:text-[var(--page-accent)] disabled:cursor-not-allowed disabled:opacity-40"
            >
              →
            </button>
          </div>
        </div>

        {/* Կարուսել-սլայդեր (մոբայլում սահուն swipe + snap) */}
        <div
          ref={trackRef}
          onScroll={handleScroll}
          role="region"
          aria-roledescription="carousel"
          aria-label="Canvas sizes slider"
          className="mt-10 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 scroll-smooth touch-pan-x [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:grid md:grid-cols-2 md:overflow-visible xl:grid-cols-4"
        >
          {items.map((item, idx) => {
            const isCurrent = idx === activeIndex;
            return (
              <article
                key={item.id}
                className="flex w-[84vw] max-w-[340px] shrink-0 snap-start flex-col justify-between rounded-2xl border border-[var(--page-border)] bg-[var(--page-background)] p-6 transition-colors hover:border-[var(--page-accent)]/60 md:w-auto md:max-w-none md:shrink"
              >
                {/* Հետաքրքիր կտավի չափսի placeholder շրջանակ */}
                <div className="flex min-h-[220px] items-center justify-center rounded-xl border border-dashed border-[var(--page-border)] bg-[var(--page-surface)] p-5">
                  <div
                    className={`${item.ratioClass} relative flex flex-col items-center justify-center rounded-md border-2 border-[var(--page-accent)] bg-[var(--page-accent-soft)] p-3 text-center shadow-xs`}
                  >
                    <span className="font-[family-name:var(--font-sans)] text-[11px] font-bold tracking-[0.12em] uppercase text-[var(--page-accent)]">
                      {item.dimensions.split("·")[0].trim()}
                    </span>
                    <span className="mt-1 text-[10px] font-medium text-[var(--page-muted)]">
                      {item.label}
                    </span>
                  </div>
                </div>

                {/* Նկարագրություն */}
                <div className="mt-5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-[var(--text-h3)] font-bold text-[var(--page-foreground)]">
                      {item.label}
                    </h3>
                    {isCurrent && (
                      <span className="rounded-full bg-[var(--page-accent-soft)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--page-accent)]">
                        Active
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-[var(--text-small)] font-semibold text-[var(--page-accent)]">
                    {item.dimensions}
                  </p>
                  <p className="mt-2.5 text-[var(--text-small)] leading-[1.6] text-[var(--page-muted)]">
                    {item.placementHint}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        {/* Կետիկային ինդիկատորներ (հատկապես հարմար mobile-ի համար) */}
        <div className="mt-6 flex items-center justify-center gap-2.5 md:hidden">
          {items.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollToSlide(idx)}
              aria-label={`Go to ${item.label}`}
              className={`h-2.5 rounded-full transition-all ${
                idx === activeIndex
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