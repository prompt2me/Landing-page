import { useState, type FormEvent } from 'react';
import { ArrowRight, CalendarBlank, CheckCircle, WarningCircle } from '@phosphor-icons/react';
import { REVIEW_SLOTS } from '../data/landingContent';
import { RevealSection } from './RevealSection';

interface FormErrors {
  fullName?: string;
  email?: string;
  portfolioUrl?: string;
  slot?: string;
}

interface ConfirmedBooking {
  fullName: string;
  email: string;
  portfolioUrl: string;
  slotLabel: string;
  niche: string;
}

export function FinalCtaBookingSection() {
  const [selectedSlotId, setSelectedSlotId] = useState<string>(REVIEW_SLOTS[0].id);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [portfolioUrl, setPortfolioUrl] = useState('');
  const [niche, setNiche] = useState('Hospitality and boutique stays');
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'loading' | 'confirmed'>('idle');
  const [confirmedBooking, setConfirmedBooking] = useState<ConfirmedBooking | null>(null);

  const selectedSlot =
    REVIEW_SLOTS.find((slot) => slot.id === selectedSlotId) ?? REVIEW_SLOTS[0];

  const validateForm = (): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!fullName.trim() || fullName.trim().length < 2) {
      nextErrors.fullName = 'Enter your full name so we can personalize your review notes.';
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim()) {
      nextErrors.email = 'Enter an email address for your calendar invite.';
    } else if (!emailPattern.test(email.trim())) {
      nextErrors.email = 'Enter a valid email address such as maya@domain.com.';
    }

    const urlValue = portfolioUrl.trim();
    if (!urlValue) {
      nextErrors.portfolioUrl =
        'Paste your current site, Drive folder, or Instagram handle so we can audit it beforehand.';
    } else if (urlValue.length < 3 || /\s/.test(urlValue)) {
      nextErrors.portfolioUrl =
        'Enter a valid URL or handle without spaces (for example https://domain.com or @handle).';
    }

    if (!selectedSlotId) {
      nextErrors.slot = 'Select a 25 minute review window.';
    }

    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateForm();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setStatus('loading');

    window.setTimeout(() => {
      setConfirmedBooking({
        fullName: fullName.trim(),
        email: email.trim(),
        portfolioUrl: portfolioUrl.trim(),
        slotLabel: `${selectedSlot.dayLabel} at ${selectedSlot.timeLabel}`,
        niche,
      });
      setStatus('confirmed');
    }, 650);
  };

  const handleReset = () => {
    setStatus('idle');
    setConfirmedBooking(null);
    setErrors({});
  };

  return (
    <RevealSection
      id="book-review"
      ariaLabelledBy="final-cta-heading"
      className="mx-auto max-w-6xl px-4 pt-16 pb-24 md:px-8"
    >
      <div className="grid grid-cols-1 gap-8 rounded-3xl border border-neutral-950 bg-neutral-950 p-6 text-white md:p-10 lg:grid-cols-12">
        {/* Left: Final CTA Promise */}
        <div className="flex flex-col justify-between gap-8 lg:col-span-5">
          <div className="flex flex-col gap-4">
            <p className="caption-3 text-neutral-400">Free 25 minute portfolio review</p>
            <h2 id="final-cta-heading" className="heading-2 text-white">
              Leave with a clear rebuild plan for your next brand pitch
            </h2>
            <p className="body-3 text-neutral-300">
              Share your current links and pick a slot. An editorial director reviews your archives
              before the call and walks through exact fixes live on screen.
            </p>
          </div>

          <div className="rounded-lg border border-neutral-800 bg-neutral-900 p-4">
            <p className="caption-4 text-neutral-400">Included in every free session</p>
            <ul className="mt-3 flex flex-col gap-2 body-6 text-neutral-200">
              <li>1. Line by line audit of your existing gallery or Drive links</li>
              <li>2. Recommended rate sheet structure for your follower tier</li>
              <li>3. Custom three step curation map built from past trips</li>
            </ul>
          </div>
        </div>

        {/* Right: Validated Booking Form / Skeleton Loader / Confirmed State */}
        <div className="lg:col-span-7">
          {status === 'loading' && (
            <div
              role="status"
              aria-label="Reserving your portfolio review slot"
              className="flex h-full flex-col justify-between gap-6 rounded-lg border border-neutral-800 bg-neutral-900 p-6"
            >
              <div className="flex flex-col gap-4">
                <div className="h-4 w-36 rounded bg-neutral-800 animate-pulse" />
                <div className="h-8 w-3/4 rounded bg-neutral-800 animate-pulse" />
                <div className="h-4 w-full rounded bg-neutral-800 animate-pulse" />
                <div className="h-4 w-5/6 rounded bg-neutral-800 animate-pulse" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="h-16 rounded-lg bg-neutral-800 animate-pulse" />
                <div className="h-16 rounded-lg bg-neutral-800 animate-pulse" />
              </div>
            </div>
          )}

          {status === 'confirmed' && confirmedBooking && (
            <div
              role="status"
              className="flex h-full flex-col justify-between gap-6 rounded-lg border border-neutral-700 bg-neutral-900 p-6"
            >
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-2 text-white">
                  <CheckCircle size={20} weight="bold" aria-hidden="true" />
                  <span className="caption-3 text-neutral-300">Reservation confirmed</span>
                </div>

                <h3 className="heading-4 text-white">
                  Review reserved for {confirmedBooking.fullName} on {confirmedBooking.slotLabel}.
                </h3>

                <p className="body-6 text-neutral-300">
                  Calendar invitation and pre call checklist sent to {confirmedBooking.email}. Our
                  editorial team will inspect {confirmedBooking.portfolioUrl} ahead of your session.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-lg border border-neutral-800 bg-neutral-950 p-3">
                  <p className="caption-5 text-neutral-400">Primary focus</p>
                  <p className="body-5 mt-1 text-white">{confirmedBooking.niche}</p>
                </div>
                <div className="rounded-lg border border-neutral-800 bg-neutral-950 p-3">
                  <p className="caption-5 text-neutral-400">Submitted link</p>
                  <p className="body-5 mt-1 truncate text-white">{confirmedBooking.portfolioUrl}</p>
                </div>
              </div>

              <div>
                <button
                  type="button"
                  onClick={handleReset}
                  className="rounded-lg border border-neutral-700 bg-neutral-950 px-3 py-2 text-white button-sm transition-colors duration-300 ease-weighted hover:bg-neutral-800 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  Change slot or details
                </button>
              </div>
            </div>
          )}

          {status === 'idle' && (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="flex flex-col gap-4 rounded-lg border border-neutral-800 bg-white p-6 text-neutral-950"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="title-4 text-neutral-950">Select a 25 minute window</span>
                  <span className="inline-flex items-center gap-2 caption-4 text-neutral-500">
                    <CalendarBlank size={14} weight="bold" aria-hidden="true" />
                    <span>Next week</span>
                  </span>
                </div>

                <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {REVIEW_SLOTS.map((slot) => {
                    const isSelected = slot.id === selectedSlotId;
                    return (
                      <button
                        key={slot.id}
                        type="button"
                        onClick={() => setSelectedSlotId(slot.id)}
                        aria-pressed={isSelected}
                        className={`flex items-center justify-between gap-2 rounded-lg border px-3 py-2 text-left transition-all duration-200 ease-weighted active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 ${
                          isSelected
                            ? 'border-neutral-950 bg-neutral-950 text-white'
                            : 'border-neutral-200 bg-neutral-50 text-neutral-950 hover:bg-neutral-100'
                        }`}
                      >
                        <span className="body-5 whitespace-nowrap">
                          {slot.dayLabel} · {slot.timeLabel}
                        </span>
                        <span
                          className={`caption-5 tabular-nums whitespace-nowrap ${
                            isSelected ? 'text-neutral-300' : 'text-neutral-500'
                          }`}
                        >
                          {slot.spotsLeft} left
                        </span>
                      </button>
                    );
                  })}
                </div>
                {errors.slot && (
                  <p role="alert" className="mt-2 flex items-center gap-2 caption-2 text-red-700">
                    <WarningCircle size={14} weight="bold" aria-hidden="true" />
                    <span>{errors.slot}</span>
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <label htmlFor="review-full-name" className="title-4 text-neutral-950">
                    Full name
                  </label>
                  <input
                    id="review-full-name"
                    name="fullName"
                    type="text"
                    autoComplete="name"
                    placeholder="Maya Lin"
                    value={fullName}
                    onChange={(event) => {
                      setFullName(event.target.value);
                      if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
                    }}
                    aria-invalid={Boolean(errors.fullName)}
                    className={`rounded-lg border px-3 py-2 body-6 text-neutral-950 placeholder:text-neutral-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 ${
                      errors.fullName ? 'border-red-600 bg-red-50' : 'border-neutral-300 bg-white'
                    }`}
                  />
                  {errors.fullName && (
                    <p role="alert" className="flex items-start gap-2 caption-4 text-red-700">
                      <WarningCircle size={14} weight="bold" className="mt-0.5 shrink-0" aria-hidden="true" />
                      <span>{errors.fullName}</span>
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="review-email" className="title-4 text-neutral-950">
                    Email address
                  </label>
                  <input
                    id="review-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="maya@fieldnote.co"
                    value={email}
                    onChange={(event) => {
                      setEmail(event.target.value);
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    aria-invalid={Boolean(errors.email)}
                    className={`rounded-lg border px-3 py-2 body-6 text-neutral-950 placeholder:text-neutral-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 ${
                      errors.email ? 'border-red-600 bg-red-50' : 'border-neutral-300 bg-white'
                    }`}
                  />
                  {errors.email && (
                    <p role="alert" className="flex items-start gap-2 caption-4 text-red-700">
                      <WarningCircle size={14} weight="bold" className="mt-0.5 shrink-0" aria-hidden="true" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <label htmlFor="review-portfolio-url" className="title-4 text-neutral-950">
                    Current portfolio, Drive, or handle
                  </label>
                  <input
                    id="review-portfolio-url"
                    name="portfolioUrl"
                    type="text"
                    placeholder="https://mayalin.studio or @mayalin"
                    value={portfolioUrl}
                    onChange={(event) => {
                      setPortfolioUrl(event.target.value);
                      if (errors.portfolioUrl) {
                        setErrors((prev) => ({ ...prev, portfolioUrl: undefined }));
                      }
                    }}
                    aria-invalid={Boolean(errors.portfolioUrl)}
                    className={`rounded-lg border px-3 py-2 body-6 text-neutral-950 placeholder:text-neutral-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 ${
                      errors.portfolioUrl ? 'border-red-600 bg-red-50' : 'border-neutral-300 bg-white'
                    }`}
                  />
                  {errors.portfolioUrl && (
                    <p role="alert" className="flex items-start gap-2 caption-4 text-red-700">
                      <WarningCircle size={14} weight="bold" className="mt-0.5 shrink-0" aria-hidden="true" />
                      <span>{errors.portfolioUrl}</span>
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="review-niche" className="title-4 text-neutral-950">
                    Primary brand targets
                  </label>
                  <select
                    id="review-niche"
                    name="niche"
                    value={niche}
                    onChange={(event) => setNiche(event.target.value)}
                    className="rounded-lg border border-neutral-300 bg-white px-3 py-2 body-6 text-neutral-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950"
                  >
                    <option value="Hospitality and boutique stays">
                      Hospitality and boutique stays
                    </option>
                    <option value="Outdoor gear and technical apparel">
                      Outdoor gear and technical apparel
                    </option>
                    <option value="Tourism boards and regional rail">
                      Tourism boards and regional rail
                    </option>
                    <option value="Luggage and camera hardware">
                      Luggage and camera hardware
                    </option>
                  </select>
                </div>
              </div>

              <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-neutral-950 px-3 py-2 text-white button-md transition-all duration-300 ease-weighted hover:bg-neutral-800 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 focus-visible:ring-offset-2"
                >
                  <span>Book a free portfolio review</span>
                  <ArrowRight size={16} weight="bold" aria-hidden="true" />
                </button>
                <span className="caption-4 text-neutral-500">
                  Zero cost · No card required
                </span>
              </div>
            </form>
          )}
        </div>
      </div>
    </RevealSection>
  );
}
