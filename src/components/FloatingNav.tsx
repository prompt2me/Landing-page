import { useEffect, useState } from 'react';
import { NAV_LINKS } from '../data/landingContent';

interface FloatingNavProps {
  activeSection: string;
  onBookClick: () => void;
  onNavigateSection: (id: string) => void;
}

export function FloatingNav({
  activeSection,
  onBookClick,
  onNavigateSection,
}: FloatingNavProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const handleLinkClick = (id: string) => {
    setMobileMenuOpen(false);
    onNavigateSection(id);
  };

  return (
    <>
      <header className="fixed top-4 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none">
        <div className="pointer-events-auto flex items-center justify-between gap-8 rounded-2xl border border-neutral-200 bg-white/85 px-4 py-2 backdrop-blur-md">
          {/* Zone 1: Single text element wordmark */}
          <a
            href="#top"
            onClick={(event) => {
              event.preventDefault();
              setMobileMenuOpen(false);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            aria-current={activeSection === 'top' ? 'page' : undefined}
            className="title-4 font-semibold tracking-tight text-neutral-950 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 rounded-sm"
          >
            Waymark Folio
          </a>

          {/* Zone 2: 4 single-line nav links (desktop) */}
          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-6">
            {NAV_LINKS.map((link) => {
              const isCurrent = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(event) => {
                    event.preventDefault();
                    handleLinkClick(link.id);
                  }}
                  aria-current={isCurrent ? 'location' : undefined}
                  className={`title-4 whitespace-nowrap shrink-0 transition-colors duration-300 ease-weighted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 rounded-sm ${
                    isCurrent
                      ? 'text-neutral-950 underline underline-offset-4 decoration-neutral-950'
                      : 'text-neutral-600 hover:text-neutral-950'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action (desktop) + animated menu toggle (mobile) */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onBookClick}
              className="hidden md:inline-flex items-center justify-center rounded-lg bg-neutral-950 px-3 py-2 text-white button-sm transition-all duration-300 ease-weighted hover:bg-neutral-800 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 focus-visible:ring-offset-2"
            >
              Book a free portfolio review
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-panel"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="md:hidden relative flex h-9 w-9 items-center justify-center rounded-lg border border-neutral-200 bg-white text-neutral-950 transition-colors duration-300 ease-weighted hover:bg-neutral-100 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950"
            >
              <span className="sr-only">{mobileMenuOpen ? 'Close menu' : 'Open menu'}</span>
              <span
                aria-hidden="true"
                className={`absolute h-0.5 w-4 bg-neutral-950 transition-transform duration-500 ease-weighted ${
                  mobileMenuOpen ? 'translate-y-0 rotate-45' : '-translate-y-1 rotate-0'
                }`}
              />
              <span
                aria-hidden="true"
                className={`absolute h-0.5 w-4 bg-neutral-950 transition-opacity duration-300 ease-weighted ${
                  mobileMenuOpen ? 'opacity-0' : 'opacity-100'
                }`}
              />
              <span
                aria-hidden="true"
                className={`absolute h-0.5 w-4 bg-neutral-950 transition-transform duration-500 ease-weighted ${
                  mobileMenuOpen ? 'translate-y-0 -rotate-45' : 'translate-y-1 rotate-0'
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Full height mobile navigation panel */}
      <div
        id="mobile-navigation-panel"
        aria-hidden={!mobileMenuOpen}
        className={`fixed inset-0 z-40 h-dvh bg-white/95 backdrop-blur-xl md:hidden transition-opacity duration-500 ease-weighted ${
          mobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="flex h-full flex-col justify-between px-6 pt-24 pb-10">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-6">
            {NAV_LINKS.map((link, index) => {
              const delayClasses = ['delay-0', 'delay-75', 'delay-150', 'delay-200'];
              const delayClass = delayClasses[index] ?? 'delay-200';
              return (
                <a
                  key={link.id}
                  href={link.href}
                  tabIndex={mobileMenuOpen ? 0 : -1}
                  onClick={(event) => {
                    event.preventDefault();
                    handleLinkClick(link.id);
                  }}
                  className={`heading-3 text-neutral-950 transition-all duration-500 ease-weighted ${delayClass} ${
                    mobileMenuOpen ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          <div
            className={`flex flex-col gap-4 transition-all duration-500 ease-weighted delay-300 ${
              mobileMenuOpen ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
            }`}
          >
            <button
              type="button"
              tabIndex={mobileMenuOpen ? 0 : -1}
              onClick={() => {
                setMobileMenuOpen(false);
                onBookClick();
              }}
              className="w-full rounded-lg bg-neutral-950 px-3 py-2 text-white button-md transition-all duration-300 ease-weighted hover:bg-neutral-800 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950"
            >
              Book a free portfolio review
            </button>
            <p className="caption-2 text-neutral-600">
              25 minute editorial teardown · Zero obligation
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
