import { forwardRef } from 'react';

interface HoleDotProps {
  id: string;
}

/** Small dot representing a punched hole */
export const HoleDot = forwardRef<HTMLDivElement, HoleDotProps>(({ id }, ref) => {
  return (
    <div
      ref={ref}
      data-material={id}
      className="anim-target absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
      style={{
        width: '12px',
        height: '12px',
        background: 'radial-gradient(circle, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.4) 100%)',
        boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.5), 0 1px 2px rgba(0,0,0,0.2)',
        opacity: 0,
        // Initial position will be set by GSAP via x and y transforms
      }}
    />
  );
});

HoleDot.displayName = 'HoleDot';
