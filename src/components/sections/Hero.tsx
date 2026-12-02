import Image from "next/image";

type HeroProps = {
  title?: string;
  imageSrc?: string;
  imageAlt?: string;
};

export function Hero({
  title = "BESPOKE ART",
  imageSrc = "/images/hero-cover.avif",
  imageAlt = "Framed canvas artworks arranged on a gallery wall",
}: HeroProps) {
  return (
    <section
      aria-label="Hero"
      className="relative w-full min-h-[calc(100svh-var(--header-height))] overflow-hidden bg-[var(--page-foreground)]"
    >
      <div className="relative min-h-[calc(100svh-var(--header-height))] w-full">
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[var(--hero-overlay-red)] mix-blend-multiply"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-black/15"
        />
        <div className="relative z-10 mx-auto flex min-h-[calc(100svh-var(--header-height))] max-w-[var(--container-width)] flex-col items-center justify-center px-[var(--page-gutter)] text-center">
          <h1 className="max-w-[14ch] font-[family-name:var(--font-serif)] text-[var(--text-hero)] leading-[1.02] tracking-[0.04em] uppercase text-white drop-shadow-sm">
            {title}
          </h1>
        </div>
      </div>
    </section>
  );
}