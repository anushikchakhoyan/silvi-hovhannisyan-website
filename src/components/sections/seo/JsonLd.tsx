export function KtavJsonLd({ locale }: { locale: string }) {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://ktav.studio";

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ArtGallery",
    name: "Ktav",
    url: `${siteUrl}/${locale}`,
    description:
      "Bespoke art and fine canvas printing studio offering curated proportions, client reviews, and direct chat support.",
    inLanguage: locale,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}