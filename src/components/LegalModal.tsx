import { useEffect } from 'react';
import { X } from '@phosphor-icons/react';

export type LegalDocType = 'privacy' | 'terms' | null;

interface LegalModalProps {
  docType: LegalDocType;
  onClose: () => void;
}

export function LegalModal({ docType, onClose }: LegalModalProps) {
  useEffect(() => {
    if (!docType) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [docType, onClose]);

  if (!docType) return null;

  const isPrivacy = docType === 'privacy';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-neutral-950/60 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-3xl border border-neutral-200 bg-white p-6 text-neutral-950"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="caption-4 text-neutral-500">Waymark Folio legal</p>
            <h2 id="legal-modal-title" className="heading-5 mt-1 text-neutral-950">
              {isPrivacy ? 'Privacy Policy' : 'Terms of Service'}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close legal dialog"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-neutral-200 bg-neutral-50 text-neutral-950 transition-colors duration-200 ease-weighted hover:bg-neutral-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950"
          >
            <X size={16} weight="bold" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-6 flex flex-col gap-4 body-6 text-neutral-700">
          {isPrivacy ? (
            <>
              <p>
                Waymark Folio collects only the contact details and portfolio links you voluntarily
                submit when requesting a free 25 minute portfolio review.
              </p>
              <p>
                Your submitted trip archives, Lightroom previews, and audience screenshots remain
                confidential and are reviewed solely by our editorial directors to prepare your
                audit or commissioned build. We never sell creator data or publish private metrics
                without written sign off.
              </p>
              <p>
                You may request deletion of your booking record or uploaded links at any time by
                emailing hello@waymarkfolio.com.
              </p>
            </>
          ) : (
            <>
              <p>
                The 25 minute portfolio review is complimentary and carries zero obligation to
                purchase a commissioned portfolio build.
              </p>
              <p>
                Commissioned builds operate on a transparent flat project fee with two revision
                rounds included within 14 days of launch. Creators retain 100 percent copyright
                ownership of photography, video, custom domain, and brand partnership revenue.
              </p>
              <p>
                If an initial production draft misses the agreed creative brief, you may request a
                full refund within 14 days of delivery.
              </p>
            </>
          )}
        </div>

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-neutral-950 px-3 py-2 text-white button-sm transition-colors duration-200 ease-weighted hover:bg-neutral-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950"
          >
            Close document
          </button>
        </div>
      </div>
    </div>
  );
}
