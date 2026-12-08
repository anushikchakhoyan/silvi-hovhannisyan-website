import Link from "next/link";
import { AppImage } from "../ui/AppImage";

type AboutSectionProps = {
  eyebrow?: string;
  titleStart?: string;
  titleItalic?: string;
  titleEnd?: string;
  description?: string;
  deliveryNote?: string;
  previewImageSrc?: string;
  previewImageAlt?: string;
  previewCaption?: string;
  ctaLabel?: string;
  ctaHref?: string;
};

function DeliveryIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-4 w-4 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M10 17h4V5H2v12h3" />
      <path d="M20 17h2v-3.34a4 4 0 0 0-1.17-2.83L19 9h-5v8h1" />
      <circle cx="7.5" cy="17.5" r="2.5" />
      <circle cx="17.5" cy="17.5" r="2.5" />
    </svg>
  );
}

export function About({
  eyebrow = "About Ktav",
  titleStart = "Crafted for spaces that",
  titleItalic = "breathe",
  titleEnd = "character.",
  description = "We create bespoke art prints and fine canvas works tailored to real interiors. Every proportion, edge, and tone is calibrated so your walls feel intentional rather than crowded.",
  deliveryNote = "Free protective packing and delivery included.",
  previewImageSrc = "/images/about-preview.avif",
  previewImageAlt = "Framed canvas preview in a warm sunlit room",
  previewCaption = "Studio Preview · Archival Cotton Canvas",
  ctaLabel = "Explore Canvas Sizes",
  ctaHref = "#canvas-sizes",
}: AboutSectionProps) {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="w-full border-t border-[var(--page-border)] bg-[var(--page-background)] py-[var(--section-padding-y)] px-[var(--page-gutter)]"
    >
      <div className="mx-auto grid max-w-[var(--container-width)] grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
        {/* Ձախ մաս՝ տեքստային բովանդակություն */}
        <div className="lg:col-span-6">
          <span className="mb-3 block font-[family-name:var(--font-sans)] text-[var(--text-nav)] font-semibold tracking-[0.2em] uppercase text-[var(--page-accent)]">
            {eyebrow}
          </span>

          <h2
            id="about-heading"
            className="font-[family-name:var(--font-sans)] text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.12] tracking-[-0.02em] text-[var(--page-foreground)]"
          >
            {titleStart}{" "}
            <span className="font-[family-name:var(--font-italic)] text-[clamp(2.45rem,4.8vw,3.9rem)] font-bold text-[var(--page-accent)]">
              {titleItalic}
            </span>{" "}
            {titleEnd}
          </h2>

          <p className="mt-6 max-w-[52ch] font-[family-name:var(--font-sans)] text-[var(--text-body)] leading-[1.7] text-[var(--page-muted)]">
            {description}
          </p>

          {/* Առաքման իկոնկայով նշում՝ նկարագրության տակ */}
          <div className="mt-4 inline-flex items-center gap-2.5 rounded-full border border-[var(--page-border)] bg-[var(--page-surface)] px-3.5 py-2 font-[family-name:var(--font-sans)] text-xs font-semibold text-[var(--page-foreground)] sm:text-sm">
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[var(--page-accent-soft)] text-[var(--page-accent)]">
              <DeliveryIcon />
            </span>
            <span>{deliveryNote}</span>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <Link
              href={ctaHref}
              className="inline-flex items-center justify-center rounded-full bg-[var(--page-accent)] px-6 py-3 text-[var(--text-small)] font-semibold tracking-[0.04em] text-white transition-colors hover:bg-[var(--page-accent-hover)]"
            >
              {ctaLabel}
            </Link>
          </div>
        </div>

        {/* Աջ մաս՝ կտավի նախադիտման (Preview) քարտ */}
        <div className="lg:col-span-6">
          <figure className="overflow-hidden rounded-2xl border border-[var(--page-border)] bg-[var(--page-surface)] p-4 sm:p-6 shadow-xs">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[var(--page-accent-soft)]">
              <AppImage
                src={previewImageSrc}
                alt={previewImageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center"
              />
            </div>

            <figcaption className="mt-4 flex items-center justify-between gap-4 border-t border-[var(--page-border)] pt-3.5 text-[var(--text-small)]">
              <span className="font-medium text-[var(--page-foreground)]">
                {previewCaption}
              </span>
              <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[var(--page-accent)]" />
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}