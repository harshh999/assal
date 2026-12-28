import { BackToTop } from "@/components/BackToTop";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { HeritageSection } from "@/components/HeritageSection";
import { Hero } from "@/components/Hero";
import { MenuExperience } from "@/components/MenuExperience";
import { Navbar } from "@/components/Navbar";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <MenuExperience />
        <HeritageSection />
        <ContactSection />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
