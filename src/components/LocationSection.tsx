import { motion } from 'framer-motion';
import { ArrowUpRight, Compass, MapPin, Navigation } from 'lucide-react';
import { CAFE_INFO } from '../data/cafeData';

export function LocationSection() {
  return (
    <section
      id="find-us"
      tabIndex={-1}
      className="py-20 sm:py-24 lg:py-28 bg-[#F2EADF] text-[#1F140E] border-b border-[#E2D5C5]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Address & Directions Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-6 flex flex-col justify-between rounded-3xl bg-[#FAF6F0] border border-[#E2D5C5] p-7 sm:p-10 shadow-[0_14px_34px_rgba(28,19,14,0.05)]"
          >
            <div>
              <p className="text-xs uppercase tracking-[0.22em] font-semibold text-[#B86B2B] mb-3">
                Visit the Café
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#1F140E] leading-[1.08]">
                Find Us on Triveni Road
              </h2>

              <div className="mt-7 pt-7 border-t border-[#E2D5C5] space-y-5">
                <div className="flex items-start gap-4">
                  <div className="shrink-0 w-11 h-11 rounded-2xl bg-[#F2EADF] border border-[#E2D5C5] flex items-center justify-center text-[#B86B2B]">
                    <MapPin className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-xs uppercase tracking-[0.18em] text-[#634F43] font-semibold">
                      Location Address
                    </h3>
                    <address className="mt-2 not-italic font-display text-xl sm:text-2xl text-[#1F140E] leading-snug">
                      {CAFE_INFO.addressLines.map((line) => (
                        <span key={line} className="block">
                          {line}
                        </span>
                      ))}
                    </address>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="shrink-0 w-11 h-11 rounded-2xl bg-[#F2EADF] border border-[#E2D5C5] flex items-center justify-center text-[#B86B2B]">
                    <Compass className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-xs uppercase tracking-[0.18em] text-[#634F43] font-semibold">
                      Landmark Cue
                    </h3>
                    <p className="mt-1.5 text-sm sm:text-base text-[#4D3B31] leading-relaxed">
                      Situated directly opposite Dakate Kalimandir on Triveni Road in Tribeni, Hooghly.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-9 pt-7 border-t border-[#E2D5C5] flex flex-wrap items-center gap-4">
              <a
                href={CAFE_INFO.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#1C130E] text-[#FAF6F0] px-7 py-4 text-sm sm:text-base font-semibold tracking-wide hover:bg-[#D96B27] transition-colors shadow-sm"
              >
                <Navigation className="w-4 h-4" aria-hidden="true" />
                <span>Get Directions on Google Maps</span>
                <ArrowUpRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </motion.div>

          {/* Architectural Wayfinding Visual (No Invented Coordinates) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="lg:col-span-6 relative rounded-3xl overflow-hidden bg-[#1C130E] text-[#FAF6F0] p-7 sm:p-10 flex flex-col justify-between border border-[#3D291E] min-h-[340px]"
          >
            {/* Subtle Architectural Street Lines SVG */}
            <svg
              aria-hidden="true"
              viewBox="0 0 600 420"
              className="absolute inset-0 w-full h-full opacity-20 pointer-events-none"
              preserveAspectRatio="xMidYMid slice"
            >
              <path
                d="M-20 280 C 140 240, 260 210, 620 140"
                stroke="#E7A36B"
                strokeWidth="3"
                fill="none"
              />
              <path
                d="M-20 296 C 140 256, 260 226, 620 156"
                stroke="#FAF6F0"
                strokeWidth="1"
                strokeDasharray="6 8"
                fill="none"
              />
              <path
                d="M190 -20 L 245 440 M 410 -20 L 355 440"
                stroke="#FAF6F0"
                strokeWidth="1.2"
                strokeOpacity="0.45"
                fill="none"
              />
              <circle cx="305" cy="202" r="64" stroke="#E7A36B" strokeOpacity="0.35" fill="none" />
              <circle cx="305" cy="202" r="108" stroke="#E7A36B" strokeOpacity="0.18" fill="none" />
            </svg>

            <div className="relative z-10 flex items-center justify-between gap-4">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#291B14] border border-white/15 px-3.5 py-1.5 text-xs uppercase tracking-[0.16em] text-[#E7A36B] font-medium">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Tribeni · Pin 712503</span>
              </span>
              <span className="text-xs uppercase tracking-[0.16em] text-[#D7C4B2]">
                Hooghly, West Bengal
              </span>
            </div>

            <div className="relative z-10 my-10 flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full bg-[#D96B27] text-[#FAF6F0] flex items-center justify-center shadow-[0_0_0_10px_rgba(217,107,39,0.2)]">
                <MapPin className="w-7 h-7" aria-hidden="true" />
              </div>
              <p className="mt-5 font-display text-2xl sm:text-3xl font-semibold text-[#FAF6F0]">
                Social Street Cafe
              </p>
              <p className="mt-1.5 text-sm text-[#D7C4B2]">
                Opposite Dakate Kalimandir · Triveni Road
              </p>
            </div>

            <div className="relative z-10 pt-5 border-t border-white/12 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#D7C4B2]">
              <span>Live turn-by-turn navigation opens in Google Maps</span>
              <a
                href={CAFE_INFO.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-semibold text-[#E7A36B] hover:text-[#FAF6F0] transition-colors"
              >
                <span>Open in Maps</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
