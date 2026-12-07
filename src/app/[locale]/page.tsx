import Footer from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Header } from "@/components/layout/Header";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { EditorialBanner } from "@/components/sections/EditorialBanner";
import { CanvasSizesCarousel } from "@/components/sections/CanvasSizesCarousel";
import { Feedbacks } from "@/components/sections/Feedback";
import { FAQ } from "@/components/sections/FAQ";
import { Work } from "@/components/sections/Work";

import { setRequestLocale, getTranslations } from "next-intl/server";
import { routing } from "@/i18n/routing";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as "en" | "hy")) {
    return null;
  }

  // Must run before any next-intl translation functions
  setRequestLocale(locale);

  const t = await getTranslations("HomePage");

  return (
    <>
      <Hero title="BESPOKE ART" />
      <Header />
      <main>
        <EditorialBanner />
        <About />
        <Work />
        <CanvasSizesCarousel />
        <Feedbacks />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </>
  );
}