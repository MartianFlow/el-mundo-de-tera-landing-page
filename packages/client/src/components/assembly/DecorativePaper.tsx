import { forwardRef } from 'react';

interface DecorativePaperProps {
  id: string;
  className?: string;
}

export const DecorativePaper = forwardRef<HTMLDivElement, DecorativePaperProps>(
  ({ id, className = '' }, ref) => {
    return (
      <div
        ref={ref}
        data-material={id}
        className={`anim-target absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 ${className}`}
        style={{
          width: '260px',
          height: '340px',
          borderRadius: '6px',
          overflow: 'hidden',
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
        }}
      >
        {/* Decorative pattern placeholder */}
        <div
          className="absolute inset-0"
          style={{
            background: `
              repeating-linear-gradient(
                45deg,
                transparent,
                transparent 15px,
                rgba(192, 57, 43, 0.12) 15px,
                rgba(192, 57, 43, 0.12) 30px
              ),
              linear-gradient(135deg, #f0e6d6 0%, #e8d5b7 100%)
            `,
          }}
        />
        {/* Floral dots pattern overlay */}
        <svg className="absolute inset-0 w-full h-full opacity-20" viewBox="0 0 260 340">
          {Array.from({ length: 16 }, (_, i) => (
            <circle
              key={i}
              cx={40 + (i % 4) * 60}
              cy={40 + Math.floor(i / 4) * 85}
              r="6"
              fill="#8b5e3c"
            />
          ))}
        </svg>
      </div>
    );
  },
);

DecorativePaper.displayName = 'DecorativePaper';
