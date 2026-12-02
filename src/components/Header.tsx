import { useEffect, useState } from 'react';
import { Calendar, Menu, X } from 'lucide-react';
import { NAV_ITEMS, type PageId } from '../data/companyData';
import { BrandLogo } from './BrandLogo';

interface HeaderProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  onOpenSchedule: () => void;
}

export function Header({ activePage, onNavigate, onOpenSchedule }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handlePageClick = (page: PageId) => {
    setMobileOpen(false);
    onNavigate(page);
  };

  const handleScheduleClick = () => {
    setMobileOpen(false);
    onOpenSchedule();
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full bg-[#114A43] text-white border-b transition-shadow duration-200 ${
        scrolled ? 'border-white/15 shadow-sm' : 'border-white/10'
      }`}
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-12">
        <div className="flex h-[72px] lg:h-[82px] items-center justify-between gap-8">
          {/* Zone 1: Official MAPA TERRA Logo blended seamlessly into brand header */}
          <button
            type="button"
            onClick={() => handlePageClick('inicio')}
            aria-label="Ir para a página inicial da MAPA TERRA"
            className="text-left cursor-pointer shrink-0 py-1"
          >
            <BrandLogo size="header" />
          </button>

          {/* Zone 2: Clean single-line navigation links */}
          <nav
            aria-label="Navegação principal"
            className="hidden lg:flex items-center gap-8 text-sm font-medium text-white/85"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activePage === item.page;
              return (
                <button
                  key={item.page}
                  type="button"
                  onClick={() => handlePageClick(item.page)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative py-1.5 whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                    isActive
                      ? 'text-white font-semibold after:w-full'
                      : 'hover:text-white after:w-0 hover:after:w-full'
                  } after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:bg-white after:transition-[width] after:duration-200`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Primary CTA + Mobile menu toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={handleScheduleClick}
              className="hidden sm:inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#114A43] bg-white hover:bg-[#EEF2F0] rounded-[4px] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Calendar className="h-4 w-4" aria-hidden="true" />
              <span>Solicitar orçamento</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
              className="inline-flex lg:hidden items-center justify-center h-11 w-11 rounded-[4px] border border-white/25 text-white hover:bg-white/10 transition-colors duration-150 cursor-pointer"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="lg:hidden border-t border-white/15 bg-[#0E3F39] px-5 py-5 sm:px-8"
        >
          <nav aria-label="Menu mobile" className="flex flex-col space-y-1.5">
            {NAV_ITEMS.map((item) => {
              const isActive = activePage === item.page;
              return (
                <button
                  key={item.page}
                  type="button"
                  onClick={() => handlePageClick(item.page)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex items-center h-11 px-3.5 text-left text-base rounded-[4px] transition-colors duration-150 cursor-pointer ${
                    isActive
                      ? 'bg-white/15 text-white font-semibold'
                      : 'font-medium text-white/85 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <div className="pt-4 mt-2 border-t border-white/15">
              <button
                type="button"
                onClick={handleScheduleClick}
                className="flex items-center justify-center gap-2 h-11 w-full px-5 text-sm font-semibold text-[#114A43] bg-white hover:bg-[#EEF2F0] rounded-[4px] transition-colors duration-150 cursor-pointer"
              >
                <Calendar className="h-4 w-4" aria-hidden="true" />
                <span>Solicitar orçamento</span>
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
