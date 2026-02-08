import { forwardRef } from 'react';

interface AssembledBookProps {
  className?: string;
}

/** The final assembled book — becomes visible during completion phase */
export const AssembledBook = forwardRef<HTMLDivElement, AssembledBookProps>(
  ({ className = '' }, ref) => {
    return (
      <div
        ref={ref}
        data-material="assembled-book"
        className={`anim-target absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[180px] h-[235px] md:w-[260px] md:h-[340px] ${className}`}
        style={{
          perspective: '1200px',
          transformStyle: 'preserve-3d',
          opacity: 0,
        }}
      >
        {/* Front cover */}
        <div
          className="absolute inset-0 rounded-md"
          style={{
            background: 'linear-gradient(135deg, #8b5e3c 0%, #6d4730 100%)',
            boxShadow: '0 8px 32px rgba(0,0,0,0.45)',
            backfaceVisibility: 'hidden',
          }}
        >
          {/* Decorative pattern on cover */}
          <div
            className="absolute inset-2 rounded-sm opacity-30"
            style={{
              background: `repeating-linear-gradient(
                45deg,
                transparent,
                transparent 8px,
                rgba(255,255,255,0.1) 8px,
                rgba(255,255,255,0.1) 16px
              )`,
            }}
          />
        </div>

        {/* Spine with coptic stitch visible */}
        <div
          className="absolute top-0 h-full"
          style={{
            width: '20px',
            left: '-10px',
            background: 'linear-gradient(90deg, #4a3020, #6d4730)',
            borderRadius: '2px 0 0 2px',
            transformOrigin: 'right center',
            transform: 'rotateY(-90deg)',
          }}
        >
          {/* Stitch marks on spine */}
          {Array.from({ length: 5 }, (_, i) => (
            <div
              key={i}
              className="absolute w-full flex justify-center"
              style={{ top: `${15 + i * 18}%` }}
            >
              <div className="w-1.5 h-1.5 rounded-full bg-red-700 opacity-80" />
            </div>
          ))}
        </div>

        {/* Pages edge */}
        <div
          className="absolute top-1 bottom-1"
          style={{
            width: '18px',
            right: '-9px',
            background: 'linear-gradient(90deg, #f5f0e8, #ede5d5)',
            borderRadius: '0 1px 1px 0',
          }}
        />
      </div>
    );
  },
);

AssembledBook.displayName = 'AssembledBook';
