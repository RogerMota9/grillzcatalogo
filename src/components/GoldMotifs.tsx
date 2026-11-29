export function GoldDiamondMandala({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {Array.from({ length: 12 }).map((_, i) => {
        const angle = (i * 30 * Math.PI) / 180;
        const x1 = 32 + Math.cos(angle) * 11;
        const y1 = 32 + Math.sin(angle) * 11;
        const x2 = 32 + Math.cos(angle) * 26;
        const y2 = 32 + Math.sin(angle) * 26;
        return (
          <line
            key={i}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke="#E5C36B"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        );
      })}
      <circle cx="32" cy="32" r="5" fill="#E5C36B" />
    </svg>
  );
}

export function GoldSunriseFan({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 64"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {Array.from({ length: 11 }).map((_, i) => {
        const angle = (-180 + i * 18) * (Math.PI / 180);
        const x1 = 60 + Math.cos(angle) * 14;
        const y1 = 58 + Math.sin(angle) * 14;
        const x2 = 60 + Math.cos(angle) * 52;
        const y2 = 58 + Math.sin(angle) * 52;
        return (
          <line
            key={i}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke="#E5C36B"
            strokeWidth="2"
            strokeLinecap="round"
          />
        );
      })}
      <path
        d="M46 58a14 14 0 0 1 28 0"
        fill="#E5C36B"
      />
    </svg>
  );
}

export function GoldInterlockingRings({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 140 36"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <circle cx="24" cy="18" r="14" stroke="currentColor" strokeWidth="1.25" />
      <circle cx="44" cy="18" r="14" stroke="currentColor" strokeWidth="1.25" />
      <circle cx="64" cy="18" r="14" stroke="currentColor" strokeWidth="1.25" />
      <line x1="2" y1="18" x2="134" y2="18" stroke="currentColor" strokeWidth="1.25" />
      <path
        d="M126 12l8 6-8 6"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function GoldWaveContour({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 400 220"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M-20 40C70 10 140 90 230 50C310 15 360 70 420 35"
        stroke="#141414"
        strokeOpacity="0.1"
        strokeWidth="1.5"
      />
      <path
        d="M-20 85C75 50 155 135 245 95C325 55 370 110 420 80"
        stroke="#141414"
        strokeOpacity="0.1"
        strokeWidth="1.5"
      />
      <path
        d="M-20 135C80 95 160 180 250 140C330 105 375 155 420 125"
        stroke="#141414"
        strokeOpacity="0.1"
        strokeWidth="1.5"
      />
      <path
        d="M-20 185C85 145 165 220 260 180C340 145 385 190 420 165"
        stroke="#141414"
        strokeOpacity="0.1"
        strokeWidth="1.5"
      />
    </svg>
  );
}
