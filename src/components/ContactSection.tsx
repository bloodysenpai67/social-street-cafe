import { motion } from 'framer-motion';
import { ArrowUpRight, MapPin, Phone, QrCode, Sparkles } from 'lucide-react';
import { CAFE_INFO } from '../data/cafeData';

export function ContactSection() {
  return (
    <section
      id="contact"
      tabIndex={-1}
      className="py-20 sm:py-24 bg-[#FAF6F0] text-[#1F140E]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Contact Intro */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5"
          >
            <p className="text-xs uppercase tracking-[0.22em] font-semibold text-[#B86B2B] mb-3">
              Verified Details
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#1F140E] leading-[1.1]">
              Connect With Social Street Cafe
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#634F43] leading-relaxed">
              Only publicly listed café details are displayed here. Any unverified channels—such as WhatsApp or Instagram—are intentionally omitted until confirmed directly by the business.
            </p>
          </motion.div>

          {/* Verified Contact Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45 }}
              className="rounded-2xl bg-[#F2EADF]/80 border border-[#E2D5C5] p-6 flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-[#FAF6F0] border border-[#E2D5C5] flex items-center justify-center text-[#B86B2B]">
                  <Phone className="w-4 h-4" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-xs uppercase tracking-[0.18em] text-[#634F43] font-semibold">
                  Public Directory Phone
                </h3>
                <p className="mt-2 font-display text-2xl font-semibold text-[#1F140E]">
                  {CAFE_INFO.verifiedPhoneDisplay}
                </p>
              </div>
              <a
                href={CAFE_INFO.verifiedPhoneHref}
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#B86B2B] hover:text-[#1F140E] transition-colors"
              >
                <span>Call Listed Number</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: 0.06 }}
              className="rounded-2xl bg-[#F2EADF]/80 border border-[#E2D5C5] p-6 flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-[#FAF6F0] border border-[#E2D5C5] flex items-center justify-center text-[#B86B2B]">
                  <QrCode className="w-4 h-4" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-xs uppercase tracking-[0.18em] text-[#634F43] font-semibold">
                  Official Digital Menu
                </h3>
                <p className="mt-2 font-display text-xl font-semibold text-[#1F140E]">
                  Live Menu on QRMenu
                </p>
              </div>
              <a
                href={CAFE_INFO.digitalMenuUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#B86B2B] hover:text-[#1F140E] transition-colors"
              >
                <span>Open QRMenu</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: 0.12 }}
              className="sm:col-span-2 rounded-2xl bg-[#1C130E] text-[#FAF6F0] p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5 border border-[#3D291E]"
            >
              <div className="flex items-start gap-4">
                <div className="shrink-0 w-10 h-10 rounded-xl bg-[#291B14] border border-white/10 flex items-center justify-center text-[#E7A36B]">
                  <Sparkles className="w-4 h-4" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-[#E7A36B] font-semibold">
                    Concept Presentation Note
                  </p>
                  <p className="mt-1.5 text-sm text-[#D7C4B2] leading-relaxed max-w-xl">
                    This digital experience is an unofficial design proposal crafted by{' '}
                    <span className="text-[#FAF6F0] font-medium">{CAFE_INFO.studioName}</span> for
                    Social Street Cafe. It has not been commissioned or endorsed by the café.
                  </p>
                </div>
              </div>

              <a
                href={CAFE_INFO.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-xs sm:text-sm font-medium text-[#FAF6F0] hover:bg-white/10 transition-colors"
              >
                <MapPin className="w-3.5 h-3.5 text-[#E7A36B]" aria-hidden="true" />
                <span>Tribeni Location</span>
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
