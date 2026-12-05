import { ArrowLeft } from '@phosphor-icons/react';

interface NotFoundViewProps {
  onReturnHome: () => void;
}

export function NotFoundView({ onReturnHome }: NotFoundViewProps) {
  return (
    <main className="mx-auto flex min-h-dvh max-w-3xl flex-col justify-center px-6 py-24">
      <p className="font-mono text-xs font-medium text-neutral-500 tabular-nums">Error 404</p>
      <h1 className="heading-2 mt-3 text-neutral-950">
        This coordinate is not on the map
      </h1>
      <p className="body-3 mt-4 max-w-[680px] text-neutral-600">
        The page you requested has moved or does not exist. Return to the main Waymark Folio
        overview to inspect sample creator portfolios or book a free review.
      </p>
      <div className="mt-8">
        <button
          type="button"
          onClick={onReturnHome}
          className="inline-flex items-center gap-2 rounded-lg bg-neutral-950 px-3 py-2 text-white button-md transition-all duration-300 ease-weighted hover:bg-neutral-800 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 focus-visible:ring-offset-2"
        >
          <ArrowLeft size={16} weight="bold" aria-hidden="true" />
          <span>Back to Waymark Folio</span>
        </button>
      </div>
    </main>
  );
}
