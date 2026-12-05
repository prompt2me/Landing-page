import { Check, X } from '@phosphor-icons/react';
import { PROBLEM_VS_SOLUTION } from '../data/landingContent';
import { RevealSection } from './RevealSection';

export function ProblemSolutionSection() {
  return (
    <RevealSection
      id="problem-solution"
      ariaLabelledBy="problem-solution-heading"
      className="mx-auto max-w-6xl px-4 py-16 md:px-8 md:py-24"
    >
      <div className="mb-10 max-w-[680px]">
        <p className="caption-3 text-neutral-500">The positioning gap</p>
        <h2 id="problem-solution-heading" className="heading-3 mt-2 text-neutral-950">
          Great fieldwork loses deals when buyers cannot evaluate it fast
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <article className="flex flex-col justify-between gap-6 rounded-3xl border border-neutral-200 bg-neutral-50 p-6">
          <div>
            <p className="caption-4 text-neutral-500">Current pitch links</p>
            <h3 className="heading-5 mt-2 text-neutral-950">
              {PROBLEM_VS_SOLUTION.problemTitle}
            </h3>
          </div>

          <ul className="flex flex-col gap-4">
            {PROBLEM_VS_SOLUTION.problemPoints.map((point) => (
              <li
                key={point}
                className="flex items-start gap-3 rounded-lg border border-neutral-200 bg-white p-4"
              >
                <X
                  size={18}
                  weight="bold"
                  className="mt-0.5 shrink-0 text-neutral-500"
                  aria-hidden="true"
                />
                <span className="body-6 text-neutral-700">{point}</span>
              </li>
            ))}
          </ul>
        </article>

        <article className="flex flex-col justify-between gap-6 rounded-3xl border border-neutral-950 bg-neutral-950 p-6 text-white">
          <div>
            <p className="caption-4 text-neutral-400">Waymark Folio architecture</p>
            <h3 className="heading-5 mt-2 text-white">
              {PROBLEM_VS_SOLUTION.solutionTitle}
            </h3>
          </div>

          <ul className="flex flex-col gap-4">
            {PROBLEM_VS_SOLUTION.solutionPoints.map((point) => (
              <li
                key={point}
                className="flex items-start gap-3 rounded-lg border border-neutral-800 bg-neutral-900 p-4"
              >
                <Check
                  size={18}
                  weight="bold"
                  className="mt-0.5 shrink-0 text-white"
                  aria-hidden="true"
                />
                <span className="body-6 text-neutral-200">{point}</span>
              </li>
            ))}
          </ul>
        </article>
      </div>
    </RevealSection>
  );
}
