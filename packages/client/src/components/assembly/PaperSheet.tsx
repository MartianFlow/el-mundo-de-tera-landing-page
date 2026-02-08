import { forwardRef } from 'react';

interface PaperSheetProps {
  id: string;
  className?: string;
}

export const PaperSheet = forwardRef<HTMLDivElement, PaperSheetProps>(({ id, className = '' }, ref) => {
  return (
    <div
      ref={ref}
      data-material={id}
      className={`anim-target absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 ${className}`}
      style={{
        width: '250px',
        height: '330px',
        background: 'linear-gradient(135deg, #f5f0e8 0%, #ede5d5 100%)',
        borderRadius: '4px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
        border: '1px solid rgba(0,0,0,0.08)',
      }}
    >
      {/* Subtle paper texture lines */}
      <div className="absolute inset-2 opacity-20">
        {Array.from({ length: 8 }, (_, i) => (
          <div
            key={i}
            className="w-full border-b border-warm-300"
            style={{ height: '16px' }}
          />
        ))}
      </div>
    </div>
  );
});

PaperSheet.displayName = 'PaperSheet';
