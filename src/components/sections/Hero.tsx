import { useTranslations } from "next-intl";
import { AppImage } from "../ui/AppImage";

export function Hero() {
  const t = useTranslations("Hero");

  return (
    <section
      aria-label="Hero"
      className="relative w-full min-h-[65svh] sm:min-h-[72svh] lg:min-h-[calc(100svh-var(--header-height))] overflow-hidden bg-[var(--page-foreground)]"
    >
      <div className="relative min-h-[65svh] sm:min-h-[72svh] lg:min-h-[calc(100svh-var(--header-height))] w-full">
        <AppImage
          src="/assets/images/hero-cover.PNG"
          alt={t("imageAlt")}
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
      </div>
    </section>
  );
}