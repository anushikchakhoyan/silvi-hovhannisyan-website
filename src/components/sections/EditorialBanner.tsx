type EditorialBannerProps = {
  eyebrow?: string;
  titleStart?: string;
  titleItalic?: string;
  titleEnd?: string;
  description?: string;
};

export function EditorialBanner({
  eyebrow = "crafted to last",
  titleStart = "Art that feels",
  titleItalic = "personal",
  titleEnd = "on every wall.",
  description = "Thoughtful compositions, custom canvas proportions, and archival print quality made for living spaces.",
}: EditorialBannerProps) {
  return (
    <section
      aria-label="Editorial statement"
      className="w-full bg-[var(--page-background)] py-[var(--banner-padding-y)] px-[var(--page-gutter)]"
    >
      <div className="mx-auto flex max-w-[780px] flex-col items-center text-center">
        <span className="mb-3 font-[family-name:var(--font-sans)] text-[var(--text-nav)] font-semibold tracking-[0.2em] uppercase text-[var(--page-accent)]">
          {eyebrow}
        </span>

        <h2 className="font-[family-name:var(--font-sans)] text-[clamp(2.2rem,5.2vw,4rem)] font-bold leading-[1.1] tracking-[-0.02em] text-[var(--page-foreground)]">
          {titleStart}{" "}
          <span className="relative inline-block font-[family-name:var(--font-italic)] text-[clamp(2.85rem,6.8vw,5.25rem)] font-bold leading-[0.9] text-[var(--page-accent)]">
            {titleItalic}
            <svg
              aria-hidden="true"
              viewBox="0 0 180 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="pointer-events-none absolute -bottom-2 left-[-6%] h-auto w-[112%] overflow-visible"
            >
              <path
                d="M4 7C58 4 118 3.5 175 6.5"
                stroke="var(--page-accent)"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              <path
                d="M14 14.5C68 12 124 11.5 172 14"
                stroke="var(--page-accent)"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </span>{" "}
          {titleEnd}
        </h2>

        <p className="mt-8 max-w-[460px] font-[family-name:var(--font-sans)] text-[clamp(0.9375rem,1.35vw,1.0625rem)] leading-[1.65] text-[var(--page-muted)]">
          {description}
        </p>
      </div>
    </section>
  );
}