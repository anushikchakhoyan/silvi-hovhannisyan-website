import Link from "next/link";
import { DEFAULT_FEEDBACK_ITEMS, FeedbackCardItem } from "@/data/feedback";

type FeedbacksProps = {
  eyebrow?: string;
  titleStart?: string;
  titleItalic?: string;
  titleEnd?: string;
  actionLabel?: string;
  actionHref?: string;
  items?: FeedbackCardItem[];
};

function FiveStars() {
  return (
    <div
      aria-label="5 out of 5 stars"
      className="flex items-center gap-0.5 text-[var(--page-accent)]"
    >
      {Array.from({ length: 5 }).map((_, index) => (
        <span
          key={index}
          aria-hidden="true"
          className="text-xs leading-none sm:text-sm"
        >
          ★
        </span>
      ))}
    </div>
  );
}

export function Feedbacks({
  eyebrow = "12K+ Happy Prints",
  titleStart = "Client",
  titleItalic = "Experiences",
  titleEnd = "",
  actionLabel = "Start a Chat",
  actionHref = "#contact",
  items = DEFAULT_FEEDBACK_ITEMS,
}: FeedbacksProps) {
  return (
    <section
      id="feedbacks"
      aria-labelledby="feedbacks-heading"
      className="w-full border-t border-[var(--page-border)] bg-[var(--page-surface)] py-[var(--section-padding-y)] px-[var(--page-gutter)]"
    >
      <div className="mx-auto max-w-[var(--container-width)]">
        {/* Վերին տող՝ ինչպես օրինակի պատկերում */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="mb-2 block font-[family-name:var(--font-sans)] text-xs font-semibold tracking-[0.06em] text-[var(--page-muted)] sm:text-sm">
              {eyebrow}
            </span>

            <h2
              id="feedbacks-heading"
              className="font-[family-name:var(--font-sans)] text-[clamp(1.85rem,3.8vw,2.75rem)] font-bold leading-[1.12] tracking-[-0.02em] text-[var(--page-foreground)]"
            >
              {titleStart}{" "}
              <span className="font-[family-name:var(--font-italic)] text-[clamp(2.25rem,4.6vw,3.35rem)] font-bold text-[var(--page-accent)]">
                {titleItalic}
              </span>
              {titleEnd ? ` ${titleEnd}` : ""}
            </h2>
          </div>

          <Link
            href={actionHref}
            className="inline-flex items-center gap-1.5 self-start font-[family-name:var(--font-sans)] text-xs font-semibold text-[var(--page-foreground)] transition-colors hover:text-[var(--page-accent)] sm:self-auto sm:text-sm"
          >
            <span>{actionLabel}</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>

        {/* Քարտեր․ Mobile-ում սահուն horizontal swipe/scroll + compact ռիթմ, Desktop-ում 3-սյունակ */}
        <div className="mt-8 flex snap-x snap-mandatory gap-3.5 overflow-x-auto pb-3 scroll-smooth touch-pan-x [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mt-10 md:grid md:grid-cols-2 md:gap-4 md:overflow-visible lg:grid-cols-3 lg:gap-5">
          {items.map((item) => (
            <article
              key={item.id}
              className={`flex w-[82vw] max-w-[330px] shrink-0 snap-start flex-col justify-between gap-2.5 rounded-2xl border px-4 py-3.5 transition-transform duration-200 hover:-translate-y-0.5 sm:px-5 sm:py-4 md:w-auto md:max-w-none md:shrink ${
                item.tintClass ?? "bg-[var(--page-background)] border-[var(--page-border)]"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <FiveStars />
                <span className="text-[11px] font-semibold text-[var(--page-muted)]">
                  {item.handle}
                </span>
              </div>

              <p className="font-[family-name:var(--font-sans)] text-xs leading-[1.55] font-medium text-[var(--page-foreground)] sm:text-sm">
                “{item.quote}” -{" "}
                <span className="font-semibold text-[var(--page-foreground)]">
                  {item.handle}
                </span>
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}