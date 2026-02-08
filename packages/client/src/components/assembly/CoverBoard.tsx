import { forwardRef } from 'react';

interface CoverBoardProps {
  id: string;
  variant: 'front' | 'back';
  className?: string;
}

export const CoverBoard = forwardRef<HTMLDivElement, CoverBoardProps>(
  ({ id, variant, className = '' }, ref) => {
    return (
      <div
        ref={ref}
        data-material={id}
        className={`anim-target absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 ${className}`}
        style={{
          width: '260px',
          height: '340px',
          background: variant === 'front'
            ? 'linear-gradient(135deg, #8b5e3c 0%, #6d4730 100%)'
            : 'linear-gradient(135deg, #a07553 0%, #8b5e3c 100%)',
          borderRadius: '6px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.25)',
        }}
      >
        {/* Spine edge indicator */}
        <div
          className="absolute top-0 h-full w-2"
          style={{
            [variant === 'front' ? 'right' : 'left']: 0,
            background: 'rgba(0,0,0,0.15)',
            borderRadius: variant === 'front' ? '0 3px 3px 0' : '3px 0 0 3px',
          }}
        />
      </div>
    );
  },
);

CoverBoard.displayName = 'CoverBoard';
