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

export default function HomePage() {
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