import { motion } from 'framer-motion';
import { EXPERIENCE_PILLARS, MEETUP_IMAGE } from '../data/cafeData';
import { PictureImage } from './PictureImage';

export function ExperienceSection() {
  return (
    <section
      id="experience"
      tabIndex={-1}
      className="py-20 sm:py-24 lg:py-28 bg-[#1C130E] text-[#FAF6F0] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end pb-12 border-b border-white/12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7"
          >
            <p className="text-xs uppercase tracking-[0.22em] font-semibold text-[#E7A36B] mb-3">
              The Social Street Experience
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight leading-[1.06] text-[#FAF6F0]">
              MAKE EVERY MEETUP A LITTLE MORE SPECIAL.
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="lg:col-span-5 text-sm sm:text-base text-[#D7C4B2] leading-relaxed"
          >
            Good food sets the table, great company brings the laughter, and warm café lighting turns an ordinary evening in Tribeni into a memory worth repeating.
          </motion.p>
        </div>

        {/* Full-bleed Framed Lifestyle Visual */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="mt-10 sm:mt-12 relative rounded-3xl overflow-hidden aspect-[16/9] lg:aspect-[21/9] bg-[#291B14] border border-white/10"
        >
          <PictureImage
            asset={MEETUP_IMAGE}
            sizes="100vw"
            lazy
            className="w-full h-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#1C130E]/75 via-transparent to-transparent"
          />
        </motion.div>

        {/* Three Hospitality Pillars */}
        <div className="mt-10 sm:mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {EXPERIENCE_PILLARS.map((pillar, idx) => (
            <motion.article
              key={pillar.number}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="rounded-2xl bg-[#291B14] border border-white/10 p-6 sm:p-7 hover:border-[#E7A36B]/45 transition-colors"
            >
              <span className="font-display text-sm tracking-[0.2em] text-[#E7A36B]">
                {pillar.number}
              </span>
              <h3 className="mt-3 font-display text-xl sm:text-2xl font-semibold text-[#FAF6F0]">
                {pillar.title}
              </h3>
              <p className="mt-2.5 text-sm text-[#D7C4B2] leading-relaxed">
                {pillar.description}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
