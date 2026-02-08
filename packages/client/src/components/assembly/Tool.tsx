import { forwardRef } from 'react';

interface ToolProps {
  id: string;
  variant: 'bonefolder' | 'awl';
  className?: string;
}

/** Bookbinding tools: bone folder and awl */
export const Tool = forwardRef<SVGSVGElement, ToolProps>(({ id, variant, className = '' }, ref) => {
  if (variant === 'bonefolder') {
    return (
      <svg
        ref={ref}
        data-material={id}
        className={`anim-target absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 ${className}`}
        width="200"
        height="40"
        viewBox="0 0 200 40"
        fill="none"
      >
        {/* Bone folder — elongated smooth shape */}
        <path
          d="M10 20 Q10 6, 30 6 L170 6 Q190 6, 194 20 Q190 34, 170 34 L30 34 Q10 34, 10 20Z"
          fill="#f5ebe0"
          stroke="#d4b896"
          strokeWidth="2"
        />
        {/* Highlight */}
        <path d="M30 12 L160 12" stroke="rgba(255,255,255,0.7)" strokeWidth="3" strokeLinecap="round" />
        {/* Tip */}
        <ellipse cx="190" cy="20" rx="6" ry="10" fill="#ede5d5" stroke="#d4b896" strokeWidth="1" />
      </svg>
    );
  }

  // Awl
  return (
    <svg
      ref={ref}
      data-material={id}
      className={`anim-target absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 ${className}`}
      width="40"
      height="160"
      viewBox="0 0 40 160"
      fill="none"
    >
      {/* Handle */}
      <rect x="10" y="0" width="20" height="70" rx="6" fill="#6d4730" stroke="#4a3020" strokeWidth="1" />
      {/* Handle rings */}
      <line x1="10" y1="16" x2="30" y2="16" stroke="#4a3020" strokeWidth="1" />
      <line x1="10" y1="32" x2="30" y2="32" stroke="#4a3020" strokeWidth="1" />
      <line x1="10" y1="48" x2="30" y2="48" stroke="#4a3020" strokeWidth="1" />
      {/* Metal shaft */}
      <path d="M16 70 L20 156 L24 70Z" fill="#b0b0b0" stroke="#888" strokeWidth="1" />
      {/* Highlight */}
      <line x1="20" y1="76" x2="20" y2="140" stroke="rgba(255,255,255,0.5)" strokeWidth="2" />
    </svg>
  );
});

Tool.displayName = 'Tool';
