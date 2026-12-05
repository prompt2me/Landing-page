import { useEffect, useRef, useState } from 'react';
import { TAGLINE_LINES } from '../data/landingContent';

export function TaglineRevealSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [revealedCount, setRevealedCount] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  const lineWords = TAGLINE_LINES.map((line) => line.split(' '));
  const totalWords = lineWords.reduce((sum, words) => sum + words.length, 0);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) {
      setReducedMotion(true);
      setRevealedCount(totalWords);
      return;
    }

    let isNearViewport = false;
    let rafId: number | null = null;

    const updateRevealProgress = () => {
      rafId = null;
      const node = sectionRef.current;
      if (!node) return;

      const rect = node.getBoundingClientRect();
      const viewportHeight = window.innerHeight || 800;

      // Trigger zone spans from 82% viewport down to 28% viewport
      const startY = viewportHeight * 0.84;
      const endY = viewportHeight * 0.28;
      const progress = Math.min(1, Math.max(0, (startY - rect.top) / (startY - endY)));
      const nextCount = Math.round(progress * totalWords);
      setRevealedCount((prev) => (nextCount > prev ? nextCount : nextCount));
    };

    const scheduleUpdate = () => {
      if (!isNearViewport || rafId !== null) return;
      rafId = window.requestAnimationFrame(updateRevealProgress);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          isNearViewport = entry.isIntersecting;
          if (isNearViewport) {
            scheduleUpdate();
          }
        }
      },
      { rootMargin: '120px 0px 120px 0px' }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });
    updateRevealProgress();

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [totalWords]);

  let runningWordIndex = 0;

  return (
    <section
      ref={sectionRef}
      aria-label="Core positioning statement"
      className="mx-auto max-w-6xl px-4 py-24 md:px-8"
    >
      <div className="rounded-3xl border border-neutral-200 bg-neutral-50 px-6 py-16 md:px-12 md:py-24">
        <p className="caption-3 mb-6 text-neutral-500">Editorial thesis</p>
        <h2 className="heading-2 max-w-[680px] text-neutral-950">
          {lineWords.map((words, lineIndex) => (
            <span key={TAGLINE_LINES[lineIndex]} className="block">
              {words.map((word, wordOffset) => {
                const currentIndex = runningWordIndex;
                runningWordIndex += 1;
                const isActive = reducedMotion || currentIndex < revealedCount;

                return (
                  <span
                    key={`${lineIndex}-${wordOffset}`}
                    className={`inline-block transition-opacity duration-500 ease-weighted ${
                      isActive ? 'opacity-100' : 'opacity-25'
                    }`}
                  >
                    {word}
                    {wordOffset < words.length - 1 ? '\u00A0' : ''}
                  </span>
                );
              })}
            </span>
          ))}
        </h2>
      </div>
    </section>
  );
}
