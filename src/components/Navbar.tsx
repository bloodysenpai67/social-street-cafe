import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { CAFE_INFO } from '../data/cafeData';

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'menu', label: 'Our Menu' },
  { id: 'about', label: 'About' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'find-us', label: 'Find Us' },
] as const;

export function Navbar() {
  const [activeId, setActiveId] = useState<string>('home');
  const [scrolled, setScrolled] = useState<boolean>(false);
  const [drawerOpen, setDrawerOpen] = useState<boolean>(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const openBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_LINKS.map((link) => document.getElementById(link.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const openDrawer = () => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (!dialog.open) {
      dialog.showModal();
    }
    setDrawerOpen(true);
  };

  const closeDrawer = () => {
    const dialog = dialogRef.current;
    if (dialog && dialog.open) {
      dialog.close();
    }
    setDrawerOpen(false);
    openBtnRef.current?.focus();
  };

  const handleNavClick = (id: string) => {
    setActiveId(id);
    if (drawerOpen) {
      closeDrawer();
    }
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      {/* Subtle Unofficial Concept Banner */}
      <div className="bg-[#1C130E] text-[#E9DDD0] border-b border-white/10 text-[11px] sm:text-xs tracking-[0.14em] uppercase py-2 px-4 text-center">
        <span className="text-[#E7A36B] font-medium">Concept Demo</span>
        <span className="mx-2 text-white/30" aria-hidden="true">
          ·
        </span>
        <span>Unofficial Digital Experience Proposal by {CAFE_INFO.studioName}</span>
      </div>

      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-[#FAF6F0]/95 backdrop-blur-md border-b border-[#E2D5C5] shadow-[0_6px_24px_rgba(28,19,14,0.06)]'
            : 'bg-[#FAF6F0]/90 backdrop-blur-sm border-b border-[#E2D5C5]/70'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 h-18 sm:h-20 flex items-center justify-between gap-4">
          {/* Wordmark */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('home');
            }}
            className="group flex flex-col leading-none focus-visible:rounded-sm"
          >
            <span className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-[#1F140E] group-hover:text-[#B86B2B] transition-colors">
              Social Street Cafe
            </span>
            <span className="text-[10px] tracking-[0.22em] uppercase text-[#634F43] mt-1 font-medium">
              Tribeni · Hooghly
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Primary" className="hidden lg:flex items-center gap-8">
            <ul className="flex items-center gap-7">
              {NAV_LINKS.map((link) => {
                const isActive = activeId === link.id;
                return (
                  <li key={link.id}>
                    <a
                      href={`#${link.id}`}
                      aria-current={isActive ? 'true' : undefined}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(link.id);
                      }}
                      className={`relative py-2 text-sm font-medium tracking-wide transition-colors ${
                        isActive
                          ? 'text-[#B86B2B]'
                          : 'text-[#3D291E] hover:text-[#B86B2B]'
                      }`}
                    >
                      {link.label}
                      <span
                        aria-hidden="true"
                        className={`absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full bg-[#D96B27] transition-transform duration-300 origin-left ${
                          isActive ? 'scale-x-100' : 'scale-x-0'
                        }`}
                      />
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Desktop CTA & Mobile Trigger */}
          <div className="flex items-center gap-3">
            <a
              href="#menu"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('menu');
              }}
              className="hidden sm:inline-flex items-center gap-2 rounded-full bg-[#1C130E] text-[#FAF6F0] px-5 py-2.5 text-sm font-medium tracking-wide hover:bg-[#B86B2B] transition-colors duration-200 shadow-sm"
            >
              <span>Explore Menu</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>

            <button
              ref={openBtnRef}
              type="button"
              onClick={openDrawer}
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              aria-controls="mobile-nav-drawer"
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-[#E2D5C5] bg-[#FAF6F0] text-[#1F140E] hover:border-[#B86B2B] hover:text-[#B86B2B] transition-colors"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Accessible Native Modal Navigation Drawer */}
      <dialog
        ref={dialogRef}
        id="mobile-nav-drawer"
        aria-label="Mobile navigation"
        onClose={() => setDrawerOpen(false)}
        onClick={(e) => {
          if (e.target === dialogRef.current) {
            closeDrawer();
          }
        }}
        className="editorial-dialog fixed inset-0 m-0 ml-auto h-dvh max-h-none w-full max-w-xs sm:max-w-sm bg-[#1C130E] text-[#FAF6F0] p-0 border-l border-white/10 shadow-2xl"
      >
        <div className="flex flex-col h-full justify-between p-6 sm:p-8">
          <div>
            <div className="flex items-center justify-between pb-6 border-b border-white/10">
              <div>
                <p className="font-display text-xl font-semibold text-[#FAF6F0]">
                  Social Street Cafe
                </p>
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#D7C4B2] mt-1">
                  Triveni Road, Tribeni
                </p>
              </div>
              <button
                type="button"
                onClick={closeDrawer}
                aria-label="Close navigation menu"
                autoFocus
                className="w-11 h-11 rounded-full border border-white/15 flex items-center justify-center text-[#FAF6F0] hover:bg-white/10 transition-colors"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile Primary" className="mt-8">
              <ul className="space-y-2">
                {NAV_LINKS.map((link, idx) => {
                  const isActive = activeId === link.id;
                  return (
                    <li key={link.id}>
                      <a
                        href={`#${link.id}`}
                        aria-current={isActive ? 'true' : undefined}
                        onClick={(e) => {
                          e.preventDefault();
                          handleNavClick(link.id);
                        }}
                        className={`flex items-baseline justify-between py-3.5 px-3 rounded-xl transition-colors ${
                          isActive
                            ? 'bg-white/10 text-[#E7A36B]'
                            : 'text-[#FAF6F0] hover:bg-white/5'
                        }`}
                      >
                        <span className="font-display text-2xl font-medium">{link.label}</span>
                        <span className="text-xs tracking-widest text-[#B89F8D]">
                          0{idx + 1}
                        </span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>

          <div className="pt-6 border-t border-white/10 space-y-4">
            <a
              href={CAFE_INFO.digitalMenuUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#D96B27] text-[#FAF6F0] px-5 py-3.5 text-sm font-semibold tracking-wide hover:bg-[#B86B2B] transition-colors"
            >
              <span>View Digital Menu</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <p className="text-xs text-[#B89F8D] leading-relaxed">
              Unofficial concept presentation by {CAFE_INFO.studioName}.
            </p>
          </div>
        </div>
      </dialog>
    </>
  );
}
