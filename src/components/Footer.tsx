import { NAV_LINKS } from '../data/landingContent';
import type { LegalDocType } from './LegalModal';

interface FooterProps {
  onOpenLegal: (doc: LegalDocType) => void;
  onNavigateSection: (id: string) => void;
}

export function Footer({ onOpenLegal, onNavigateSection }: FooterProps) {
  return (
    <footer className="mx-auto max-w-6xl px-4 pt-8 pb-16 md:px-8">
      <div className="flex flex-col justify-between gap-8 rounded-3xl border border-neutral-200 bg-neutral-50 p-6 md:flex-row md:items-center">
        <div className="flex flex-col gap-2">
          <span className="title-3 font-semibold text-neutral-950">Waymark Folio</span>
          <p className="caption-2 text-neutral-600">
            Editorial travel creator portfolios and brand rate architecture · hello@waymarkfolio.com
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6">
          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-4">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={(event) => {
                  event.preventDefault();
                  onNavigateSection(link.id);
                }}
                className="caption-1 text-neutral-600 transition-colors duration-200 ease-weighted hover:text-neutral-950 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 rounded-sm"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="caption-1 text-neutral-600 transition-colors duration-200 ease-weighted hover:text-neutral-950 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 rounded-sm"
            >
              Privacy policy
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="caption-1 text-neutral-600 transition-colors duration-200 ease-weighted hover:text-neutral-950 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 rounded-sm"
            >
              Terms
            </button>
          </div>
        </div>
      </div>

      <p className="caption-5 mt-4 px-2 text-neutral-500">
        Copyright 2026 Waymark Folio. All rights reserved.
      </p>
    </footer>
  );
}
