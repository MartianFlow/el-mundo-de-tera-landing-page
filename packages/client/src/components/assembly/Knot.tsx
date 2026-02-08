import { forwardRef } from 'react';

interface KnotProps {
  className?: string;
}

/** Thread knot SVG — appears at binding completion */
export const Knot = forwardRef<SVGSVGElement, KnotProps>(({ className = '' }, ref) => {
  return (
    <svg
      ref={ref}
      data-material="knot"
      className={`anim-target absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 ${className}`}
      width="40"
      height="40"
      viewBox="0 0 40 40"
      fill="none"
      style={{ opacity: 0, transform: 'scale(0)' }}
    >
      <circle cx="20" cy="20" r="10" stroke="#c0392b" strokeWidth="4" fill="none" />
      <path d="M14 20 Q20 12, 26 20 Q20 28, 14 20" stroke="#c0392b" strokeWidth="3" fill="none" />
    </svg>
  );
});

Knot.displayName = 'Knot';
