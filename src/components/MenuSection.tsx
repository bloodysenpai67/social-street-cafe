import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, QrCode } from 'lucide-react';
import { CAFE_INFO, MENU_CATEGORIES } from '../data/cafeData';
import { PictureImage } from './PictureImage';

type FilterMode = 'all' | 'food' | 'beverages' | string;

export function MenuSection() {
  const [selectedFilter, setSelectedFilter] = useState<FilterMode>('all');

  const visibleCategories = MENU_CATEGORIES.filter((item) => {
    if (selectedFilter === 'all') return true;
    if (selectedFilter === 'food' || selectedFilter === 'beverages') {
      return item.group === selectedFilter;
    }
    return item.id === selectedFilter;
  });

  return (
    <section
      id="menu"
      tabIndex={-1}
      className="py-20 sm:py-24 lg:py-28 bg-[#FAF6F0] text-[#1F140E]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Editorial Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-[#E2D5C5]">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55 }}
            className="max-w-2xl"
          >
            <p className="text-xs uppercase tracking-[0.22em] font-semibold text-[#B86B2B] mb-3">
              Curated Categories
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#1F140E] leading-[1.08]">
              Crafted for Cravings &amp; Table Conversations
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="max-w-md"
          >
            <p className="text-sm sm:text-base text-[#634F43] leading-relaxed">
              Explore our eight signature food and beverage categories. Browse the full live dish list and current pricing directly on Social Street Cafe&apos;s official digital menu.
            </p>
          </motion.div>
        </div>

        {/* Interactive Category Navigation */}
        <div
          className="mt-8 flex flex-col gap-4"
          role="region"
          aria-label="Menu category navigation"
        >
          <div className="flex flex-wrap items-center gap-2">
            {[
              { id: 'all', label: 'All Categories (8)' },
              { id: 'food', label: 'Food Kitchen' },
              { id: 'beverages', label: 'Coolers & Shakes' },
            ].map((group) => {
              const active = selectedFilter === group.id;
              return (
                <button
                  key={group.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedFilter(group.id)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium tracking-wide transition-all duration-200 cursor-pointer ${
                    active
                      ? 'bg-[#1C130E] text-[#FAF6F0] shadow-xs'
                      : 'bg-[#F2EADF] text-[#3D291E] hover:bg-[#E7DAC8]'
                  }`}
                >
                  {group.label}
                </button>
              );
            })}

            <span className="hidden sm:inline-block mx-1 text-[#CBB8A4]" aria-hidden="true">
              |
            </span>

            {MENU_CATEGORIES.map((cat) => {
              const active = selectedFilter === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedFilter(active ? 'all' : cat.id)}
                  className={`px-3.5 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 border cursor-pointer ${
                    active
                      ? 'bg-[#D96B27] border-[#D96B27] text-[#FAF6F0]'
                      : 'bg-transparent border-[#E2D5C5] text-[#634F43] hover:border-[#B86B2B] hover:text-[#1F140E]'
                  }`}
                >
                  {cat.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Category Grid */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
          {visibleCategories.map((category, idx) => (
            <motion.article
              key={category.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.2) }}
              className="group flex flex-col rounded-2xl bg-[#F2EADF]/70 border border-[#E2D5C5] overflow-hidden hover:border-[#B86B2B]/60 hover:shadow-[0_18px_40px_rgba(28,19,14,0.08)] transition-all duration-300"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#291B14]">
                <PictureImage
                  asset={category.image}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  lazy
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#1C130E]/55 via-transparent to-transparent opacity-70"
                />
                <span className="absolute top-3.5 left-3.5 inline-flex items-center px-2.5 py-1 rounded-full bg-[#1C130E]/80 backdrop-blur-xs text-[11px] font-medium tracking-[0.14em] uppercase text-[#FAF6F0]">
                  {category.index} · {category.tagline}
                </span>
              </div>

              <div className="flex flex-col flex-1 justify-between p-5 sm:p-6">
                <div>
                  <h3 className="font-display text-2xl font-semibold text-[#1F140E] tracking-tight group-hover:text-[#B86B2B] transition-colors">
                    {category.name}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#634F43] leading-relaxed">
                    {category.description}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#E2D5C5]/80 flex items-center justify-between">
                  <span className="text-xs uppercase tracking-[0.14em] text-[#634F43] font-medium">
                    {category.group === 'food' ? 'Kitchen Selection' : 'Beverage Bar'}
                  </span>
                  <a
                    href={CAFE_INFO.digitalMenuUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${category.name} on the complete digital menu`}
                    className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-[#B86B2B] hover:text-[#1F140E] transition-colors"
                  >
                    <span>QRMenu</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Complete Digital Menu CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="mt-14 rounded-3xl bg-[#1C130E] text-[#FAF6F0] px-6 py-8 sm:px-10 sm:py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border border-[#3D291E]"
        >
          <div className="flex items-start gap-4 max-w-xl">
            <div className="hidden sm:flex shrink-0 w-12 h-12 rounded-2xl bg-[#291B14] border border-white/10 items-center justify-center text-[#E7A36B]">
              <QrCode className="w-6 h-6" aria-hidden="true" />
            </div>
            <div>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight">
                Ready to see every dish?
              </h3>
              <p className="mt-2 text-sm sm:text-base text-[#D7C4B2] leading-relaxed">
                Explore the live digital menu on QRMenu for the full selection and latest items served at Social Street Cafe.
              </p>
            </div>
          </div>

          <a
            href={CAFE_INFO.digitalMenuUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group shrink-0 inline-flex items-center gap-2.5 rounded-full bg-[#D96B27] text-[#FAF6F0] px-7 py-4 text-sm sm:text-base font-semibold tracking-wide hover:bg-[#B86B2B] transition-colors shadow-md"
          >
            <span>View Our Complete Digital Menu</span>
            <ArrowUpRight
              className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
