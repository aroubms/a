import { cn } from "@/lib/utils";

/**
 * Concept-accurate SVG monograms for the two logo case studies.
 * (The source portfolio ships these as vector marks, so they are
 *  reconstructed here as crisp, scalable SVG rather than raster crops.)
 */

type MonoProps = { className?: string; solid?: boolean };

// DDA — letter "D" built from a data-wave / binary rhythm.
export function MonogramDDA({ className, solid }: MonoProps) {
  const bars = [10, 22, 40, 58, 46, 30, 18];
  const paint = solid ? "currentColor" : "url(#dda-g)";
  return (
    <svg viewBox="0 0 200 200" className={cn("h-full w-full", className)} role="img" aria-label="شعار أكاديمية التطوير الرقمية">
      {!solid && (
        <defs>
          <linearGradient id="dda-g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#37d6c3" />
            <stop offset="100%" stopColor="#4a7dff" />
          </linearGradient>
        </defs>
      )}
      {/* D bowl */}
      <path d="M52 40 h44 a60 60 0 0 1 0 120 h-44 z" fill="none" stroke={paint} strokeWidth="10" strokeLinejoin="round" />
      {/* data-wave bars inside the stem */}
      <g fill={paint}>
        {bars.map((h, i) => (
          <rect key={i} x={64 + i * 11} y={100 - h / 2} width="6" height={h} rx="3" opacity={0.55 + (i % 3) * 0.15} />
        ))}
      </g>
    </svg>
  );
}

// Moneer — letter "M" implying mentor + mentee / guidance upward.
export function MonogramMoneer({ className, solid }: MonoProps) {
  const paint = solid ? "currentColor" : "url(#mnr-g)";
  return (
    <svg viewBox="0 0 200 200" className={cn("h-full w-full", className)} role="img" aria-label="شعار تطبيق منير">
      {!solid && (
        <defs>
          <linearGradient id="mnr-g" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" stopColor="#18b6a4" />
            <stop offset="55%" stopColor="#37d6c3" />
            <stop offset="100%" stopColor="#3ddc84" />
          </linearGradient>
        </defs>
      )}
      <path d="M44 158 V60 l28 46 28-58 28 58 28-46 v98" fill="none" stroke={paint} strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
      {/* guidance dot / growth spark */}
      <circle cx="100" cy="44" r="9" fill={paint} />
    </svg>
  );
}

export function MonogramFor({ id, className, solid }: { id: string; className?: string; solid?: boolean }) {
  if (id === "monogram:moneer") return <MonogramMoneer className={className} solid={solid} />;
  return <MonogramDDA className={className} solid={solid} />;
}
