import { forwardRef } from 'react';

interface NeedleProps {
  id: string;
  className?: string;
}

/** Curved bookbinding needle */
export const Needle = forwardRef<SVGSVGElement, NeedleProps>(({ id, className = '' }, ref) => {
  return (
    <svg
      ref={ref}
      data-material={id}
      className={`anim-target absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 ${className}`}
      width="120"
      height="60"
      viewBox="0 0 120 60"
      fill="none"
    >
      {/* Needle body — curved */}
      <path
        d="M10 50 Q60 -10 110 30"
        stroke="#b0b0b0"
        strokeWidth="4"
        strokeLinecap="round"
        fill="none"
      />
      {/* Metallic highlight */}
      <path
        d="M16 48 Q60 -4 106 28"
        stroke="rgba(255,255,255,0.6)"
        strokeWidth="1.5"
        strokeLinecap="round"
        fill="none"
      />
      {/* Eye of the needle */}
      <ellipse cx="14" cy="50" rx="5" ry="7" stroke="#888" strokeWidth="2.5" fill="none" />
      {/* Sharp tip */}
      <circle cx="110" cy="30" r="2" fill="#999" />
    </svg>
  );
});

Needle.displayName = 'Needle';
