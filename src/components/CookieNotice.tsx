import { useEffect, useState } from 'react';

const STORAGE_KEY = 'waymark_cookie_consent_v1';

export function CookieNotice() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (!saved) {
        setVisible(true);
      }
    } catch {
      setVisible(false);
    }
  }, []);

  const handleChoice = (choice: 'accepted' | 'essential') => {
    try {
      window.localStorage.setItem(STORAGE_KEY, choice);
    } catch {
      // Ignore storage failures in restricted contexts
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <aside
      aria-label="Cookie preferences"
      className="fixed right-4 bottom-4 left-4 z-30 mx-auto flex max-w-xl items-center justify-between gap-4 rounded-2xl border border-neutral-200 bg-white/95 px-4 py-3 backdrop-blur-md md:left-auto"
    >
      <p className="caption-4 text-neutral-700">
        We use essential cookies to keep booking state reliable.
      </p>
      <div className="flex items-center gap-2 shrink-0">
        <button
          type="button"
          onClick={() => handleChoice('essential')}
          className="rounded-lg border border-neutral-200 bg-neutral-50 px-3 py-2 text-neutral-950 button-xsm transition-colors duration-200 ease-weighted hover:bg-neutral-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950"
        >
          Essential only
        </button>
        <button
          type="button"
          onClick={() => handleChoice('accepted')}
          className="rounded-lg bg-neutral-950 px-3 py-2 text-white button-xsm transition-colors duration-200 ease-weighted hover:bg-neutral-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950"
        >
          Accept
        </button>
      </div>
    </aside>
  );
}
