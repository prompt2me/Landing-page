import { useEffect, useState } from 'react';
import { BenefitsSection } from './components/BenefitsSection';
import { CookieNotice } from './components/CookieNotice';
import { FaqSection } from './components/FaqSection';
import { FinalCtaBookingSection } from './components/FinalCtaBookingSection';
import { FloatingNav } from './components/FloatingNav';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { LegalModal, type LegalDocType } from './components/LegalModal';
import { NotFoundView } from './components/NotFoundView';
import { ProblemSolutionSection } from './components/ProblemSolutionSection';
import { ProcessSection } from './components/ProcessSection';
import { RiskReversalSection } from './components/RiskReversalSection';
import { SocialProofSection } from './components/SocialProofSection';
import { TaglineRevealSection } from './components/TaglineRevealSection';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('top');
  const [legalDoc, setLegalDoc] = useState<LegalDocType>(null);
  const [isNotFound, setIsNotFound] = useState<boolean>(() => {
    const path = window.location.pathname;
    return path !== '/' && path !== '/index.html';
  });

  useEffect(() => {
    if (isNotFound) return;

    const sectionIds = ['top', 'benefits', 'process', 'proof', 'faq', 'book-review'];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      {
        rootMargin: '-30% 0px -55% 0px',
        threshold: 0,
      }
    );

    for (const id of sectionIds) {
      const element = document.getElementById(id);
      if (element) {
        observer.observe(element);
      }
    }

    return () => observer.disconnect();
  }, [isNotFound]);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleBookClick = () => {
    scrollToSection('book-review');
    window.setTimeout(() => {
      const nameInput = document.getElementById('review-full-name');
      if (nameInput) {
        nameInput.focus({ preventScroll: true });
      }
    }, 450);
  };

  const handleReturnHome = () => {
    window.history.pushState({}, '', '/');
    setIsNotFound(false);
  };

  if (isNotFound) {
    return <NotFoundView onReturnHome={handleReturnHome} />;
  }

  return (
    <div className="min-h-dvh bg-white text-neutral-950">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-neutral-950 focus:px-4 focus:py-2 focus:text-white button-sm"
      >
        Skip to main content
      </a>

      <FloatingNav
        activeSection={activeSection}
        onBookClick={handleBookClick}
        onNavigateSection={scrollToSection}
      />

      <main id="main-content">
        <HeroSection onBookClick={handleBookClick} />
        <ProblemSolutionSection />
        <BenefitsSection />
        <TaglineRevealSection />
        <ProcessSection />
        <SocialProofSection />
        <FaqSection />
        <RiskReversalSection />
        <FinalCtaBookingSection />
      </main>

      <Footer
        onOpenLegal={(doc) => setLegalDoc(doc)}
        onNavigateSection={scrollToSection}
      />

      <LegalModal docType={legalDoc} onClose={() => setLegalDoc(null)} />
      <CookieNotice />
    </div>
  );
}
