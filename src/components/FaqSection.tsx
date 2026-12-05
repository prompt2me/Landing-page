import { useState } from 'react';
import { Plus } from '@phosphor-icons/react';
import { FAQS } from '../data/landingContent';
import { RevealSection } from './RevealSection';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <RevealSection
      id="faq"
      ariaLabelledBy="faq-heading"
      className="mx-auto max-w-6xl px-4 py-16 md:px-8 md:py-24"
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="max-w-[680px]">
            <p className="caption-3 text-neutral-500">Questions answered</p>
            <h2 id="faq-heading" className="heading-3 mt-2 text-neutral-950">
              Everything creators ask before booking a review
            </h2>
            <p className="body-6 mt-4 text-neutral-600">
              Straight answers on follower thresholds, timeline, ownership, and what happens on
              your free 25 minute call.
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-3 lg:col-span-8">
          {FAQS.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className="rounded-2xl border border-neutral-200 bg-neutral-50 transition-colors duration-300 ease-weighted hover:bg-neutral-100"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`${faq.id}-answer`}
                  onClick={() => toggleItem(faq.id)}
                  className="flex w-full items-center justify-between gap-4 p-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 rounded-2xl"
                >
                  <span className="title-3 text-neutral-950">{faq.question}</span>
                  <span
                    aria-hidden="true"
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-neutral-200 bg-white text-neutral-950 transition-transform duration-300 ease-weighted ${
                      isOpen ? 'rotate-45' : 'rotate-0'
                    }`}
                  >
                    <Plus size={16} weight="bold" />
                  </span>
                </button>

                {isOpen && (
                  <div id={`${faq.id}-answer`} className="px-4 pb-4">
                    <p className="body-6 text-neutral-600">{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </RevealSection>
  );
}
