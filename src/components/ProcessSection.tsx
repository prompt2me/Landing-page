import { useState } from 'react';
import { PROCESS_STEPS } from '../data/landingContent';
import { RevealSection } from './RevealSection';

export function ProcessSection() {
  const [selectedStep, setSelectedStep] = useState<string>(PROCESS_STEPS[0].stepNumber);

  return (
    <RevealSection
      id="process"
      ariaLabelledBy="process-heading"
      className="mx-auto max-w-6xl px-4 py-16 md:px-8 md:py-24"
    >
      <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="max-w-[680px]">
          <p className="caption-3 text-neutral-500">Three step workflow</p>
          <h2 id="process-heading" className="heading-2 mt-2 text-neutral-950">
            From unsorted camera cards to a live pitch deck in 14 days
          </h2>
        </div>

        <p className="body-6 max-w-sm text-neutral-600">
          Minimal creator time required. You share existing trip folders and we handle curation,
          copywriting, rate structure, and mobile deployment.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {PROCESS_STEPS.map((step) => {
          const isSelected = step.stepNumber === selectedStep;
          return (
            <button
              key={step.stepNumber}
              type="button"
              onClick={() => setSelectedStep(step.stepNumber)}
              aria-pressed={isSelected}
              className={`flex flex-col justify-between gap-6 rounded-3xl border p-6 text-left transition-all duration-300 ease-weighted active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 ${
                isSelected
                  ? 'border-neutral-950 bg-neutral-950 text-white'
                  : 'border-neutral-200 bg-neutral-50 text-neutral-950 hover:bg-neutral-100'
              }`}
            >
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between gap-4">
                  <span
                    className={`font-mono text-xs font-medium tabular-nums ${
                      isSelected ? 'text-neutral-300' : 'text-neutral-500'
                    }`}
                  >
                    Step {step.stepNumber}
                  </span>
                  <span
                    className={`caption-4 tabular-nums ${
                      isSelected ? 'text-neutral-300' : 'text-neutral-500'
                    }`}
                  >
                    {step.timeline}
                  </span>
                </div>

                <h3 className={`heading-5 ${isSelected ? 'text-white' : 'text-neutral-950'}`}>
                  {step.title}
                </h3>

                <p className={`body-6 ${isSelected ? 'text-neutral-300' : 'text-neutral-600'}`}>
                  {step.description}
                </p>
              </div>

              <div className="flex flex-col gap-3">
                <div
                  className={`rounded-lg border p-3 ${
                    isSelected
                      ? 'border-neutral-800 bg-neutral-900'
                      : 'border-neutral-200 bg-white'
                  }`}
                >
                  <p
                    className={`caption-5 ${
                      isSelected ? 'text-neutral-400' : 'text-neutral-500'
                    }`}
                  >
                    You provide
                  </p>
                  <p
                    className={`body-5 mt-1 ${
                      isSelected ? 'text-neutral-100' : 'text-neutral-950'
                    }`}
                  >
                    {step.creatorInput}
                  </p>
                </div>

                <div
                  className={`rounded-lg border p-3 ${
                    isSelected
                      ? 'border-neutral-800 bg-neutral-900'
                      : 'border-neutral-200 bg-white'
                  }`}
                >
                  <p
                    className={`caption-5 ${
                      isSelected ? 'text-neutral-400' : 'text-neutral-500'
                    }`}
                  >
                    We deliver
                  </p>
                  <p
                    className={`body-5 mt-1 ${
                      isSelected ? 'text-neutral-100' : 'text-neutral-950'
                    }`}
                  >
                    {step.agencyOutput}
                  </p>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </RevealSection>
  );
}
