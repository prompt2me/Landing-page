import { ShieldCheck } from '@phosphor-icons/react';
import { RISK_REVERSAL_GUARANTEES } from '../data/landingContent';
import { RevealSection } from './RevealSection';

export function RiskReversalSection() {
  return (
    <RevealSection
      id="guarantee"
      ariaLabelledBy="guarantee-heading"
      className="mx-auto max-w-6xl px-4 py-16 md:px-8 md:py-24"
    >
      <div className="rounded-3xl border border-neutral-200 bg-neutral-50 p-6 md:p-10">
        <div className="mb-8 flex flex-col gap-3 max-w-[680px]">
          <div className="flex items-center gap-2 text-neutral-950">
            <ShieldCheck size={18} weight="bold" aria-hidden="true" />
            <span className="caption-3 text-neutral-600">Risk reversal and terms</span>
          </div>
          <h2 id="guarantee-heading" className="heading-3 text-neutral-950">
            Keep every partnership dollar and review your deck risk free
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {RISK_REVERSAL_GUARANTEES.map((item) => (
            <article
              key={item.title}
              className="flex flex-col gap-2 rounded-lg border border-neutral-200 bg-white p-4"
            >
              <h3 className="title-3 text-neutral-950">{item.title}</h3>
              <p className="body-6 text-neutral-600">{item.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </RevealSection>
  );
}
