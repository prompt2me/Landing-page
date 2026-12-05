interface EditorialPlateArtworkProps {
  spreadId: string;
  caption: string;
  coordinates: string;
  exifNote: string;
}

export function EditorialPlateArtwork({
  spreadId,
  caption,
  coordinates,
  exifNote,
}: EditorialPlateArtworkProps) {
  return (
    <figure className="relative overflow-hidden rounded-lg border border-neutral-200 bg-neutral-950 text-white">
      <div className="relative aspect-[16/10] w-full overflow-hidden">
        {spreadId === 'patagonia' && (
          <svg
            viewBox="0 0 640 400"
            role="img"
            aria-label="Editorial mountain ridge monochrome plate for Torres del Paine"
            className="h-full w-full object-cover"
          >
            <rect width="640" height="400" fill="#181818" />
            <path
              d="M0 320 L110 215 L175 245 L270 118 L345 198 L430 96 L525 220 L640 165 L640 400 L0 400 Z"
              fill="#272727"
            />
            <path
              d="M0 348 L95 270 L205 296 L295 190 L385 256 L495 178 L640 264 L640 400 L0 400 Z"
              fill="#1F1F1F"
            />
            <path
              d="M0 366 L150 320 L275 342 L410 286 L555 322 L640 296 L640 400 L0 400 Z"
              fill="#0F0F0F"
            />
            <circle cx="508" cy="84" r="24" fill="#F4F4F5" fillOpacity="0.9" />
            <line x1="213" y1="0" x2="213" y2="400" stroke="#FFFFFF" strokeOpacity="0.08" strokeWidth="1" />
            <line x1="426" y1="0" x2="426" y2="400" stroke="#FFFFFF" strokeOpacity="0.08" strokeWidth="1" />
            <line x1="0" y1="133" x2="640" y2="133" stroke="#FFFFFF" strokeOpacity="0.08" strokeWidth="1" />
            <line x1="0" y1="266" x2="640" y2="266" stroke="#FFFFFF" strokeOpacity="0.08" strokeWidth="1" />
          </svg>
        )}

        {spreadId === 'kyoto' && (
          <svg
            viewBox="0 0 640 400"
            role="img"
            aria-label="Architectural courtyard timber and stone study for Kyoto Ryokan"
            className="h-full w-full object-cover"
          >
            <rect width="640" height="400" fill="#1F1F1F" />
            <rect x="64" y="56" width="512" height="288" fill="#181818" stroke="#3F3F46" strokeWidth="1.5" />
            <rect x="112" y="96" width="176" height="248" fill="#272727" />
            <rect x="316" y="96" width="212" height="176" fill="#313131" />
            <rect x="348" y="124" width="148" height="120" fill="#E4E4E7" fillOpacity="0.9" />
            <line x1="422" y1="124" x2="422" y2="244" stroke="#272727" strokeWidth="2" />
            <line x1="348" y1="184" x2="496" y2="184" stroke="#272727" strokeWidth="2" />
            <path d="M64 344 L576 344" stroke="#71717A" strokeWidth="1" />
            <circle cx="200" cy="220" r="36" fill="none" stroke="#FFFFFF" strokeOpacity="0.14" strokeWidth="1" />
          </svg>
        )}

        {spreadId === 'faroe' && (
          <svg
            viewBox="0 0 640 400"
            role="img"
            aria-label="Coastal basalt cliffs and sea horizon plate for Faroe Islands"
            className="h-full w-full object-cover"
          >
            <rect width="640" height="400" fill="#181818" />
            <path d="M0 248 L640 248 L640 400 L0 400 Z" fill="#131209" />
            <path
              d="M72 248 L128 112 L192 128 L244 248 Z"
              fill="#272727"
            />
            <path
              d="M368 248 L412 88 L466 102 L536 248 Z"
              fill="#313131"
            />
            <path d="M0 278 Q 160 264 320 278 T 640 278" fill="none" stroke="#FFFFFF" strokeOpacity="0.16" strokeWidth="1.5" />
            <path d="M0 314 Q 160 300 320 314 T 640 314" fill="none" stroke="#FFFFFF" strokeOpacity="0.12" strokeWidth="1.5" />
            <path d="M0 350 Q 160 338 320 350 T 640 350" fill="none" stroke="#FFFFFF" strokeOpacity="0.08" strokeWidth="1.5" />
            <line x1="320" y1="24" x2="320" y2="376" stroke="#FFFFFF" strokeOpacity="0.06" strokeWidth="1" />
          </svg>
        )}

        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-wrap items-center justify-between gap-2 bg-neutral-950/90 px-4 py-2">
          <span className="caption-4 text-neutral-100">{caption}</span>
          <span className="font-mono text-xs text-neutral-400 tabular-nums">{coordinates}</span>
        </div>
      </div>

      <figcaption className="flex items-center justify-between gap-4 bg-neutral-900 px-4 py-2">
        <span className="font-mono text-xs text-neutral-300 tabular-nums">{exifNote}</span>
        <span className="caption-5 text-neutral-400">Editorial plate preview</span>
      </figcaption>
    </figure>
  );
}
