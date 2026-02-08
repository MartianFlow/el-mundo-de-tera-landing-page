import { forwardRef } from 'react';

interface ThreadProps {
  id: string;
  className?: string;
}

/** 
 * Waxed thread — rendered as a coiled/wavy SVG when scattered.
 * Has multiple paths for layered visual effect and animation potential.
 */
export const Thread = forwardRef<SVGSVGElement, ThreadProps>(({ id, className = '' }, ref) => {
  return (
    <svg
      ref={ref}
      data-material={id}
      className={`anim-target absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 ${className}`}
      width="180"
      height="100"
      viewBox="0 0 180 100"
      fill="none"
    >
      {/* Shadow for depth */}
      <path
        d="M15 55 C35 25, 55 85, 75 50 C95 15, 115 85, 135 50 C155 20, 165 55, 170 50"
        stroke="rgba(0,0,0,0.2)"
        strokeWidth="8"
        strokeLinecap="round"
        fill="none"
      />
      
      {/* Main thread body - deep red waxed linen */}
      <path
        data-thread-main="true"
        d="M10 50 C30 20, 50 80, 70 45 C90 10, 110 80, 130 45 C150 15, 160 50, 165 45"
        stroke="#a02818"
        strokeWidth="6"
        strokeLinecap="round"
        fill="none"
      />
      
      {/* Thread highlight - wax sheen */}
      <path
        d="M10 50 C30 20, 50 80, 70 45 C90 10, 110 80, 130 45 C150 15, 160 50, 165 45"
        stroke="rgba(255,200,180,0.5)"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
        strokeDasharray="6 10"
      />
      
      {/* Thread texture - subtle fiber lines */}
      <path
        d="M12 48 C32 18, 52 78, 72 43"
        stroke="rgba(255,255,255,0.25)"
        strokeWidth="1"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M92 12 C112 78, 132 43, 152 17"
        stroke="rgba(255,255,255,0.25)"
        strokeWidth="1"
        strokeLinecap="round"
        fill="none"
      />
      
      {/* Thread end with slight fray */}
      <circle cx="10" cy="50" r="4" fill="#a02818" />
      <circle cx="165" cy="45" r="3" fill="#8b2010" />
    </svg>
  );
});

Thread.displayName = 'Thread';
