type P = { className?: string };
const s = { fill: "none", stroke: "currentColor", strokeWidth: 2.5, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

export function SketchFrame({ className }: P) {
  return (
    <svg viewBox="0 0 400 300" preserveAspectRatio="none" className={className} aria-hidden>
      <path d="M10 12 Q195 3 388 10 Q396 140 389 287 Q200 298 11 289 Q3 140 10 12Z" {...s} strokeWidth={1.8} vectorEffect="non-scaling-stroke" />
      <path d="M19 6 Q212 12 393 18 M395 28 Q387 164 395 278 M382 295 Q196 289 21 296 M5 278 Q12 150 5 25" {...s} strokeWidth={0.8} opacity={0.45} vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

export function MapArrow({ className }: P) {
  return (
    <svg viewBox="0 0 100 60" className={className} aria-hidden>
      <path d="M5 40 C23 4 58 5 88 32" {...s} />
      <path d="M73 32 L90 35 L88 17" {...s} />
    </svg>
  );
}

export function LoopArrow({ className }: P) {
  return (
    <svg viewBox="0 0 800 100" preserveAspectRatio="none" className={className} aria-hidden>
      <path d="M745 8 C798 88 440 90 110 72 C62 70 42 56 43 16" {...s} strokeDasharray="8 8" vectorEffect="non-scaling-stroke" />
      <path d="M30 30 L43 13 L56 31" {...s} vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

export function Underline({ className }: P) {
  return (
    <svg viewBox="0 0 300 20" preserveAspectRatio="none" className={className} aria-hidden>
      <path d="M4 14 C 60 6, 140 4, 296 9" {...s} strokeWidth={6} />
      <path d="M30 17 C 100 12, 200 11, 280 14" {...s} strokeWidth={3} opacity={0.7} />
    </svg>
  );
}

export function CurvyArrow({ className }: P) {
  return (
    <svg viewBox="0 0 120 60" className={className} aria-hidden>
      <path d="M115 40 C 90 55, 50 50, 12 18" {...s} />
      <path d="M10 34 L 11 16 L 28 14" {...s} />
    </svg>
  );
}

export function Megaphone({ className }: P) {
  return (
    <svg viewBox="0 0 160 160" className={className} aria-hidden>
      <path d="M30 70 L 95 38 L 98 122 L 32 96 Z" {...s} />
      <path d="M30 70 C 18 72, 18 94, 32 96" {...s} />
      <path d="M44 100 L 54 132 L 70 128 L 62 104" {...s} />
      <path d="M112 62 C 122 70, 122 88, 112 96" {...s} />
      <path d="M124 50 C 142 64, 142 96, 124 110" {...s} />
      <circle cx="72" cy="66" r="4" fill="currentColor" />
      <circle cx="72" cy="86" r="4" fill="currentColor" />
      <path d="M64 96 C 70 102, 78 100, 82 94" {...s} />
    </svg>
  );
}

export function Phone({ className }: P) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden>
      <path d="M30 22 C 38 20, 44 22, 48 36 C 50 44, 42 48, 44 54 C 50 66, 58 74, 68 78 C 74 80, 78 72, 86 74 C 98 78, 100 84, 98 92 C 94 104, 80 106, 66 100 C 44 90, 28 72, 22 50 C 18 36, 22 24, 30 22 Z" {...s} />
      <path d="M72 22 C 86 24, 96 34, 98 48" {...s} />
      <path d="M72 36 C 80 38, 84 42, 86 50" {...s} />
    </svg>
  );
}

export function Sparkle({ className }: P) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden>
      <path d="M20 4 C 21 14, 26 19, 36 20 C 26 21, 21 26, 20 36 C 19 26, 14 21, 4 20 C 14 19, 19 14, 20 4 Z" {...s} />
    </svg>
  );
}
