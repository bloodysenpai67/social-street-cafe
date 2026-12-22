import { MotionConfig } from 'framer-motion';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { ExperienceSection } from './components/ExperienceSection';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { LocationSection } from './components/LocationSection';
import { MenuSection } from './components/MenuSection';
import { Navbar } from './components/Navbar';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-dvh flex flex-col bg-[#FAF6F0] text-[#1F140E]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-[#1C130E] focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-[#FAF6F0]"
        >
          Skip to main content
        </a>

        <Navbar />

        <main id="main-content" className="flex-1">
          <HeroSection />
          <MenuSection />
          <AboutSection />
          <GallerySection />
          <ExperienceSection />
          <LocationSection />
          <ContactSection />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
