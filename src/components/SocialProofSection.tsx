import { PARTNER_BRANDS, TESTIMONIALS } from '../data/landingContent';
import { RevealSection } from './RevealSection';

export function SocialProofSection() {
  return (
    <RevealSection
      id="proof"
      ariaLabelledBy="proof-heading"
      className="mx-auto max-w-6xl px-4 py-16 md:px-8 md:py-24"
    >
      <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="max-w-[680px]">
          <p className="caption-3 text-neutral-500">Creator proof</p>
          <h2 id="proof-heading" className="heading-2 mt-2 text-neutral-950">
            Campaigns booked after switching from folders to editorial decks
          </h2>
        </div>

        <p className="caption-2 text-neutral-600 tabular-nums">
          Verified creator case outcomes · Q2 to Q4 2026
        </p>
      </div>

      {/* Partner roster strip without pill enclosures */}
      <div className="mb-8 rounded-2xl border border-neutral-200 bg-neutral-50 px-6 py-4">
        <p className="caption-4 text-neutral-500">
          Selected brands partnering with Waymark Folio creators
        </p>
        <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2 text-neutral-950">
          {PARTNER_BRANDS.map((brand, index) => (
            <span key={brand} className="inline-flex items-center gap-4 title-3">
              <span>{brand}</span>
              {index < PARTNER_BRANDS.length - 1 && (
                <span aria-hidden="true" className="text-neutral-300">
                  ·
                </span>
              )}
            </span>
          ))}
        </div>
      </div>

      {/* 3 creator case cards */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {TESTIMONIALS.map((item) => (
          <article
            key={item.id}
            className="flex flex-col justify-between gap-6 rounded-3xl border border-neutral-200 bg-neutral-50 p-6"
          >
            <div className="flex flex-col gap-4">
              <div className="flex items-baseline justify-between gap-2">
                <span className="caption-4 text-neutral-600">{item.partnerBrand}</span>
                <span className="font-mono text-xs text-neutral-500 tabular-nums">{item.date}</span>
              </div>

              <div className="rounded-lg border border-neutral-200 bg-white p-4">
                <p className="body-4 text-neutral-950 tabular-nums">{item.outcomeMetric}</p>
              </div>

              <blockquote className="body-6 text-neutral-700">“{item.quote}”</blockquote>

              <div className="flex flex-col gap-2">
                <p className="caption-2 text-neutral-600">{item.beforeState}</p>
                <p className="caption-2 text-neutral-950">{item.changeMade}</p>
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <p className="body-4 text-neutral-950">{item.name}</p>
              <p className="caption-2 text-neutral-600">
                {item.role} · {item.baseCity}
              </p>
            </div>
          </article>
        ))}
      </div>
    </RevealSection>
  );
}
