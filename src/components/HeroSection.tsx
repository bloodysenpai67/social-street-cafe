import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, MapPin } from 'lucide-react';
import { HERO_IMAGE } from '../data/cafeData';
import { PictureImage } from './PictureImage';

export function HeroSection() {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="home"
      tabIndex={-1}
      aria-label="Welcome to Social Street Cafe"
      className="relative w-full min-h-[600px] h-[calc(100svh-6.75rem)] max-h-[900px] overflow-hidden bg-[#1C130E] text-[#FAF6F0] flex items-end sm:items-center"
    >
      {/* Full-Bleed LCP Café Photography */}
      <div className="absolute inset-0">
        <PictureImage
          asset={HERO_IMAGE}
          sizes="100vw"
          priority="high"
          lazy={false}
          className="w-full h-full object-cover object-center scale-[1.01]"
        />
        {/* Warm Chocolate-Espresso Atmospheric Scrim */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#170F0A]/92 via-[#1C130E]/74 to-[#1C130E]/35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#170F0A]/90 via-transparent to-[#170F0A]/30"
        />
      </div>

      {/* Editorial Foreground Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pb-16 pt-12 sm:py-16">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2 text-xs sm:text-[13px] tracking-[0.18em] uppercase text-[#E7A36B] font-medium mb-4 sm:mb-5"
          >
            <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Triveni Road · Tribeni, Hooghly</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="font-display font-semibold tracking-[-0.02em] leading-[1.02] text-[#FAF6F0] text-[clamp(2.35rem,1.4rem+3.8vw,4.5rem)]"
          >
            GOOD FOOD.
            <br />
            GREAT MOOD.
            <br />
            <span className="italic font-normal text-[#E7A36B]">YOUR SOCIAL SPACE.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 sm:mt-6 text-base sm:text-lg lg:text-xl text-[#E9DDD0] leading-relaxed max-w-lg font-normal"
          >
            Where delicious flavours meet unforgettable moments.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 sm:mt-9 flex flex-wrap items-center gap-3.5 sm:gap-4"
          >
            <a
              href="#menu"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('menu');
              }}
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#D96B27] text-[#FAF6F0] px-6 sm:px-7 py-3.5 text-sm sm:text-base font-semibold tracking-wide hover:bg-[#B86B2B] transition-all duration-200 shadow-lg shadow-[#170F0A]/30"
            >
              <span>Explore Our Menu</span>
              <ArrowUpRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>

            <a
              href="#about"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('about');
              }}
              className="inline-flex items-center gap-2 rounded-full border border-[#FAF6F0]/35 bg-[#1C130E]/45 backdrop-blur-xs text-[#FAF6F0] px-6 sm:px-7 py-3.5 text-sm sm:text-base font-medium tracking-wide hover:bg-[#FAF6F0] hover:text-[#1C130E] transition-colors duration-200"
            >
              <span>Discover Our Space</span>
            </a>
          </motion.div>
        </div>
      </div>

      {/* Subtle Scroll Indicator */}
      <motion.a
        href="#menu"
        onClick={(e) => {
          e.preventDefault();
          scrollToSection('menu');
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.5 }}
        aria-label="Scroll to Featured Menu"
        className="hidden sm:flex items-center gap-2.5 absolute bottom-6 right-8 lg:right-12 z-10 text-xs uppercase tracking-[0.2em] text-[#E9DDD0]/85 hover:text-[#E7A36B] transition-colors"
      >
        <span>Scroll to explore</span>
        <motion.span
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-white/25"
        >
          <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
        </motion.span>
      </motion.a>
    </section>
  );
}
