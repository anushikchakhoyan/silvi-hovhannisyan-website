import Footer from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Header } from "@/components/layout/Header";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { EditorialBanner } from "@/components/sections/EditorialBanner";
import { CanvasSizesCarousel } from "@/components/sections/CanvasSizesCarousel";
import { Feedbacks } from "@/components/sections/Feedback";

export default function HomePage() {
  return (
    <>
      <Hero title="BESPOKE ART" />
      <Header />
      <main>
        <EditorialBanner />
        <About />
        <CanvasSizesCarousel />
        <Feedbacks />
        <Contact
          telegramUsername="your_telegram_username"
          whatsappPhone="374XXXXXXXX"
        />
      </main>
      <Footer />
    </>
  );
}