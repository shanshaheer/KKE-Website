import { Navbar } from "../components/layout/Navbar";
import { Footer } from "../components/layout/Footer";
import { WhatsAppButton } from "../components/layout/WhatsAppButton";
import { BackToTop } from "../components/layout/BackToTop";
import { LoadingScreen } from "../components/layout/LoadingScreen";
import { Hero } from "../components/sections/Hero";
import { About } from "../components/sections/About";
import { Businesses } from "../components/sections/Businesses";
import { WhyChooseUs } from "../components/sections/WhyChooseUs";
import { Gallery } from "../components/sections/Gallery";
import { GlobalPresence } from "../components/sections/GlobalPresence";
import { Stats } from "../components/sections/Stats";
import { Testimonials } from "../components/sections/Testimonials";
import { Contact } from "../components/sections/Contact";

export function HomePage() {
  return (
    <>
      <LoadingScreen />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Businesses />
        <WhyChooseUs />
        <Gallery />
        <GlobalPresence />
        <Stats />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
      <BackToTop />
    </>
  );
}
