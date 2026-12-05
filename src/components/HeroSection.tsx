import { useState } from 'react';
import { ArrowRight, Check } from '@phosphor-icons/react';
import { PORTFOLIO_SPREADS } from '../data/landingContent';
import { EditorialPlateArtwork } from './EditorialPlateArtwork';

interface HeroSectionProps {
  onBookClick: () => void;
}

export function HeroSection({ onBookClick }: HeroSectionProps) {
  const [selectedSpreadId, setSelectedSpreadId] = useState<string>(PORTFOLIO_SPREADS[0].id);
  const [previewTab, setPreviewTab] = useState<'spread' | 'rates'>('spread');

  const activeSpread =
    PORTFOLIO_SPREADS.find((item) => item.id === selectedSpreadId) ?? PORTFOLIO_SPREADS[0];

  return (
    <section
      id="top"
      className="relative min-h-[750px] w-full overflow-hidden bg-white pt-24 pb-16 md:pt-24 md:pb-24"
    >
      {/* Full-bleed background illustration adapted from vertical 9:16 artwork (768x1376) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <img
          src="/assets/aistudio/Gemini_Generated_Image_6p69x6p69x6p69x6_3f621272.jpeg"
          alt=""
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-[50%_35%] opacity-30"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 md:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Left Column: Core Conversion Argument */}
          <div className="flex flex-col justify-between gap-8 lg:col-span-6">
            <div className="flex flex-col gap-6">
              <p className="caption-3 text-neutral-800">
                Editorial portfolio agency for travel creators
              </p>

              <h1 className="heading-1 max-w-[680px] bg-gradient-to-r from-black to-[#666666] bg-clip-text text-transparent">
                Turn raw trip archives into
                <br />
                portfolios brands book
              </h1>

              <p className="body-3 max-w-[680px] text-neutral-800">
                Waymark Folio curates your past expeditions, field photography, and audience metrics
                into a finished editorial portfolio and licensing rate card built to close paid
                hospitality and outdoor campaigns.
              </p>

              <div className="flex flex-col items-start gap-3">
                <button
                  type="button"
                  onClick={onBookClick}
                  className="inline-flex items-center gap-2 rounded-lg bg-neutral-950 px-3 py-2 text-white button-md transition-all duration-300 ease-weighted hover:bg-neutral-800 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 focus-visible:ring-offset-2"
                >
                  <span>Book a free portfolio review</span>
                  <ArrowRight size={16} weight="bold" aria-hidden="true" />
                </button>

                <p className="caption-2 text-neutral-800 tabular-nums">
                  Trusted by 143 travel creators across 38 countries · 3.4x average brand reply rate
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-neutral-200 bg-white/90 p-4 backdrop-blur-sm">
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <p className="heading-5 text-neutral-950 tabular-nums">14 days</p>
                  <p className="caption-4 text-neutral-600">Archive to live deck</p>
                </div>
                <div>
                  <p className="heading-5 text-neutral-950 tabular-nums">$4,850</p>
                  <p className="caption-4 text-neutral-600">Median campaign fee</p>
                </div>
                <div>
                  <p className="heading-5 text-neutral-950 tabular-nums">64.2%</p>
                  <p className="caption-4 text-neutral-600">Mobile buyer opens</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Sample Portfolio Deliverable */}
          <div className="lg:col-span-6">
            <div className="flex h-full flex-col justify-between gap-4 rounded-3xl border border-neutral-200 bg-neutral-50/95 p-4 backdrop-blur-sm">
            {/* Switcher controls */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div
                role="tablist"
                aria-label="Sample creator portfolios"
                className="flex flex-wrap items-center gap-1 rounded-lg border border-neutral-200 bg-white p-1"
              >
                {PORTFOLIO_SPREADS.map((spread) => {
                  const isActive = spread.id === activeSpread.id;
                  const shortLabel =
                    spread.id === 'patagonia'
                      ? 'Patagonia'
                      : spread.id === 'kyoto'
                        ? 'Kyoto'
                        : 'Faroe Islands';
                  return (
                    <button
                      key={spread.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedSpreadId(spread.id)}
                      className={`rounded px-3 py-1 button-xsm transition-colors duration-200 ease-weighted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 ${
                        isActive
                          ? 'bg-neutral-950 text-white'
                          : 'text-neutral-600 hover:bg-neutral-100 hover:text-neutral-950'
                      }`}
                    >
                      {shortLabel}
                    </button>
                  );
                })}
              </div>

              <div
                role="tablist"
                aria-label="Portfolio view mode"
                className="flex items-center gap-1 rounded-lg border border-neutral-200 bg-white p-1"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={previewTab === 'spread'}
                  onClick={() => setPreviewTab('spread')}
                  className={`rounded px-3 py-1 button-xsm transition-colors duration-200 ease-weighted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 ${
                    previewTab === 'spread'
                      ? 'bg-neutral-950 text-white'
                      : 'text-neutral-600 hover:bg-neutral-100 hover:text-neutral-950'
                  }`}
                >
                  Spread
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={previewTab === 'rates'}
                  onClick={() => setPreviewTab('rates')}
                  className={`rounded px-3 py-1 button-xsm transition-colors duration-200 ease-weighted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 ${
                    previewTab === 'rates'
                      ? 'bg-neutral-950 text-white'
                      : 'text-neutral-600 hover:bg-neutral-100 hover:text-neutral-950'
                  }`}
                >
                  Rate card
                </button>
              </div>
            </div>

            {previewTab === 'spread' ? (
              <div className="flex flex-col gap-4">
                <EditorialPlateArtwork
                  spreadId={activeSpread.id}
                  caption={activeSpread.plateCaption}
                  coordinates={activeSpread.coordinates}
                  exifNote={activeSpread.exifNote}
                />

                <div className="rounded-lg border border-neutral-200 bg-white p-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <h2 className="title-2 text-neutral-950">{activeSpread.destination}</h2>
                      <p className="caption-2 text-neutral-600">
                        {activeSpread.creatorName} · {activeSpread.creatorRole}
                      </p>
                    </div>
                    <span className="font-mono text-xs font-medium text-neutral-950 tabular-nums">
                      {activeSpread.dealValue}
                    </span>
                  </div>

                  <p className="body-6 mt-3 text-neutral-600">{activeSpread.summary}</p>

                  <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    <div className="rounded-md border border-neutral-200 bg-neutral-50 p-3">
                      <p className="caption-4 text-neutral-500">Partner outcome</p>
                      <p className="body-4 mt-1 text-neutral-950 tabular-nums">
                        {activeSpread.partnerBrand} · {activeSpread.replyRate}
                      </p>
                    </div>
                    <div className="rounded-md border border-neutral-200 bg-neutral-50 p-3">
                      <p className="caption-4 text-neutral-500">Published</p>
                      <p className="body-4 mt-1 text-neutral-950 tabular-nums">
                        {activeSpread.dateLabel}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex flex-1 flex-col justify-between gap-4 rounded-lg border border-neutral-200 bg-white p-4">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <p className="caption-4 text-neutral-500">Commercial licensing sheet</p>
                      <h2 className="title-2 mt-1 text-neutral-950">
                        {activeSpread.creatorName} · {activeSpread.partnerBrand}
                      </h2>
                    </div>
                    <span className="font-mono text-xs font-medium text-neutral-950 tabular-nums">
                      {activeSpread.dealValue}
                    </span>
                  </div>

                  <div className="mt-4 flex flex-col gap-3">
                    {activeSpread.deliverables.map((deliverable) => (
                      <div
                        key={deliverable}
                        className="flex items-start gap-3 rounded-md border border-neutral-200 bg-neutral-50 p-3"
                      >
                        <Check
                          size={16}
                          weight="bold"
                          className="mt-0.5 shrink-0 text-neutral-950"
                          aria-hidden="true"
                        />
                        <span className="body-5 text-neutral-950">{deliverable}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-md border border-neutral-200 bg-neutral-50 p-3">
                  <p className="caption-4 text-neutral-500">Approved usage rights</p>
                  <p className="body-5 mt-1 text-neutral-950">{activeSpread.usageTerms}</p>
                </div>
              </div>
            )}
          </div>
        </div>
        </div>
      </div>
    </section>
  );
}
