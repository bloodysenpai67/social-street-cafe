import { ArrowUpRight, MapPin } from 'lucide-react';
import { CAFE_INFO } from '../data/cafeData';

const CURRENT_YEAR = new Date().getFullYear();

const FOOTER_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'menu', label: 'Our Menu' },
  { id: 'about', label: 'About' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'find-us', label: 'Find Us' },
] as const;

export function Footer() {
  const scrollTo = (id: string) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="bg-[#1C130E] text-[#FAF6F0] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <p className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#FAF6F0]">
              Social Street Cafe
            </p>
            <p className="mt-3 text-sm sm:text-base text-[#D7C4B2] leading-relaxed max-w-sm">
              Where delicious flavours meet unforgettable moments. Good food, great mood, and a warm social space in Tribeni, Hooghly.
            </p>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3">
            <h2 className="text-xs uppercase tracking-[0.2em] font-semibold text-[#E7A36B]">
              Explore
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#D7C4B2]">
              {FOOTER_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(link.id);
                    }}
                    className="hover:text-[#FAF6F0] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={CAFE_INFO.digitalMenuUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#E7A36B] hover:text-[#FAF6F0] transition-colors"
                >
                  <span>Digital Menu</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>

          {/* Location Column */}
          <div className="md:col-span-4">
            <h2 className="text-xs uppercase tracking-[0.2em] font-semibold text-[#E7A36B]">
              Location
            </h2>
            <address className="mt-4 not-italic text-sm text-[#D7C4B2] leading-relaxed space-y-1">
              {CAFE_INFO.addressLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
            <a
              href={CAFE_INFO.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] font-semibold text-[#E7A36B] hover:text-[#FAF6F0] transition-colors"
            >
              <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Google Maps Directions</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Bottom Legal & Studio Credit */}
        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#B89F8D]">
          <p>
            © {CURRENT_YEAR} Social Street Cafe · Unofficial Concept Presentation.
          </p>
          <p className="text-[#E9DDD0] font-medium">
            Website concept by {CAFE_INFO.studioName}.
          </p>
        </div>
      </div>
    </footer>
  );
}
