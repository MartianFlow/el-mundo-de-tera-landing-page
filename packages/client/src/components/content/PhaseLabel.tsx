import { PHASE_CAPTIONS } from '@wen/shared';

interface PhaseLabelProps {
  currentPhase: number;
  progress: number;
}

export function PhaseLabel({ currentPhase, progress }: PhaseLabelProps) {
  const caption = PHASE_CAPTIONS[currentPhase];
  if (!caption) return null;

  // Fade based on how centered we are in the phase
  const isVisible = progress > 0.01 && progress < 0.99;

  return (
    <div
      className={`absolute top-4 left-4 right-4 md:top-auto md:left-auto md:right-8 md:bottom-8 z-40 md:max-w-xs p-4 md:p-6 bg-warm-100/95 backdrop-blur-sm rounded-xl border border-warm-400 shadow-xl transition-all duration-500 transform ${
        isVisible ? 'translate-y-0 opacity-100' : '-translate-y-4 md:translate-y-4 opacity-0'
      }`}
    >
      <div className="flex items-center gap-3 mb-1 md:mb-2">
        <span className="text-[10px] md:text-xs font-bold font-body text-warm-400 uppercase tracking-widest">
          Fase {currentPhase + 1}
        </span>
        <div className="h-px flex-1 bg-warm-200" />
      </div>
      <h2 className="font-display text-lg md:text-2xl font-bold text-warm-800 mb-1 md:mb-2 leading-tight">
        {caption.title}
      </h2>
      <p className="font-body text-xs md:text-sm text-warm-600 leading-relaxed">
        {caption.description}
      </p>
    </div>
  );
}
