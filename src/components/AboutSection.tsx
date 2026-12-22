import { motion } from 'framer-motion';
import { Coffee, Sparkles, Users } from 'lucide-react';
import { AMBIENCE_IMAGE } from '../data/cafeData';
import { PictureImage } from './PictureImage';

export function AboutSection() {
  return (
    <section
      id="about"
      tabIndex={-1}
      className="py-20 sm:py-24 lg:py-28 bg-[#F2EADF] text-[#1F140E] border-y border-[#E2D5C5]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Editorial Interior Photograph */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 relative"
          >
            <div className="relative rounded-3xl overflow-hidden aspect-[4/3] bg-[#291B14] shadow-[0_24px_50px_rgba(28,19,14,0.14)]">
              <PictureImage
                asset={AMBIENCE_IMAGE}
                sizes="(max-width: 1024px) 100vw, 50vw"
                lazy
                className="w-full h-full object-cover"
              />
            </div>

            <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-5 sm:right-6 rounded-2xl bg-[#1C130E] text-[#FAF6F0] px-5 py-4 shadow-xl border border-white/10 max-w-xs">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#E7A36B] font-medium">
                Triveni Road · Tribeni
              </p>
              <p className="mt-1 font-display text-lg font-medium leading-snug">
                A welcoming table for unhurried evenings.
              </p>
            </div>
          </motion.div>

          {/* Editorial Copy */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-6 lg:pl-4"
          >
            <p className="text-xs uppercase tracking-[0.22em] font-semibold text-[#B86B2B] mb-3">
              The Space &amp; Spirit
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#1F140E] leading-[1.08]">
              MORE THAN JUST A CAFE.
            </h2>

            <div className="mt-6 space-y-4 text-base sm:text-lg text-[#4D3B31] leading-relaxed">
              <p>
                Set along Triveni Road opposite Dakate Kalimandir, Social Street Cafe is designed around one simple idea: great food tastes even better when shared with the people you love spending time with.
              </p>
              <p>
                Whether you are dropping by for a quick bite, splitting a warm pizza across the table, or catching up over cold coffee and thick shakes, every visit is meant to feel relaxed, vibrant, and effortless.
              </p>
            </div>

            {/* Subtle Value Highlights */}
            <dl className="mt-9 pt-8 border-t border-[#D8C8B4] grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div>
                <dt className="flex items-center gap-2 text-sm font-semibold text-[#1F140E]">
                  <Coffee className="w-4 h-4 text-[#B86B2B]" aria-hidden="true" />
                  <span>Crave-Worthy Plates</span>
                </dt>
                <dd className="mt-1.5 text-sm text-[#634F43] leading-relaxed">
                  Comfort favourites from burgers and rolls to pasta and shakes.
                </dd>
              </div>
              <div>
                <dt className="flex items-center gap-2 text-sm font-semibold text-[#1F140E]">
                  <Users className="w-4 h-4 text-[#B86B2B]" aria-hidden="true" />
                  <span>Built for Friends</span>
                </dt>
                <dd className="mt-1.5 text-sm text-[#634F43] leading-relaxed">
                  A laid-back neighbourhood spot made for easy catch-ups.
                </dd>
              </div>
              <div>
                <dt className="flex items-center gap-2 text-sm font-semibold text-[#1F140E]">
                  <Sparkles className="w-4 h-4 text-[#B86B2B]" aria-hidden="true" />
                  <span>Warm Atmosphere</span>
                </dt>
                <dd className="mt-1.5 text-sm text-[#634F43] leading-relaxed">
                  Inviting textures, golden lighting, and good energy.
                </dd>
              </div>
            </dl>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
