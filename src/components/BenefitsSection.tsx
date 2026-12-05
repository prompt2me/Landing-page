import { BENEFITS } from '../data/landingContent';
import { RevealSection } from './RevealSection';

export function BenefitsSection() {
  return (
    <RevealSection
      id="benefits"
      ariaLabelledBy="benefits-heading"
      className="mx-auto max-w-6xl px-4 py-16 md:px-8 md:py-24"
    >
      <div className="mb-10 max-w-[680px]">
        <p className="caption-3 text-neutral-500">Creator outcomes</p>
        <h2 id="benefits-heading" className="heading-2 mt-2 text-neutral-950">
          Built to turn past trips into paid partnership briefs
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {BENEFITS.map((benefit) => {
          const spanClass = benefit.span === 'wide' ? 'lg:col-span-2' : 'lg:col-span-1';
          return (
            <article
              key={benefit.id}
              className={`${spanClass} flex flex-col justify-between gap-6 rounded-3xl border border-neutral-200 bg-neutral-50 p-6 transition-colors duration-300 ease-weighted hover:bg-neutral-100`}
            >
              <div className="flex flex-col gap-3">
                <span className="font-mono text-xs font-medium text-neutral-500 tabular-nums">
                  {benefit.index}
                </span>
                <h3 className="heading-5 text-neutral-950">{benefit.title}</h3>
                <p className="body-3 text-neutral-600">{benefit.detail}</p>
              </div>

              <div className="rounded-lg border border-neutral-200 bg-white px-4 py-3">
                <p className="caption-1 text-neutral-950 tabular-nums">{benefit.metric}</p>
              </div>
            </article>
          );
        })}
      </div>
    </RevealSection>
  );
}
