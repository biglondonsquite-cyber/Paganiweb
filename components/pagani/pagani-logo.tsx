export function PaganiLogo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 24"
      className={className}
      role="img"
      aria-label="Pagani"
      fill="none"
    >
      <ellipse cx="100" cy="12" rx="98.5" ry="10.5" stroke="currentColor" strokeWidth="1.6" />
      <text
        x="100"
        y="16.5"
        textAnchor="middle"
        fill="currentColor"
        fontSize="13"
        fontWeight="500"
        letterSpacing="7"
        fontFamily="var(--font-sans-brand), Arial, sans-serif"
      >
        PAGANI
      </text>
    </svg>
  )
}

export function PaganiEmblem({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 64" className={className} role="img" aria-label="Pagani Automobili emblem">
      <defs>
        <linearGradient id="emblem-silver" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f2f2f2" />
          <stop offset="0.45" stopColor="#a9a9ad" />
          <stop offset="0.55" stopColor="#8b8b90" />
          <stop offset="1" stopColor="#d9d9dc" />
        </linearGradient>
        <linearGradient id="emblem-inner" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c7c8cc" />
          <stop offset="1" stopColor="#7c7d82" />
        </linearGradient>
      </defs>
      <ellipse cx="60" cy="32" rx="58" ry="30" fill="url(#emblem-silver)" />
      <ellipse cx="60" cy="32" rx="53" ry="26" fill="url(#emblem-inner)" stroke="#e8e8ea" strokeWidth="0.8" />
      <path d="M22 22 L30 10 L33 11 L27 22 Z" fill="#2f5fb3" />
      <text x="34" y="20" fontSize="9" fill="#f4f4f4" fontStyle="italic" fontFamily="Georgia, serif">
        HZ
      </text>
      <rect x="14" y="27" width="92" height="11" rx="1" fill="#55565b" opacity="0.55" />
      <text
        x="60"
        y="36"
        textAnchor="middle"
        fontSize="9"
        fontWeight="500"
        letterSpacing="4"
        fill="#f6f6f6"
        fontFamily="var(--font-sans-brand), Arial, sans-serif"
      >
        PAGANI
      </text>
      <text
        x="60"
        y="48"
        textAnchor="middle"
        fontSize="4.5"
        letterSpacing="1.5"
        fill="#3d3e42"
        fontFamily="var(--font-sans-brand), Arial, sans-serif"
      >
        AUTOMOBILI MODENA
      </text>
    </svg>
  )
}
