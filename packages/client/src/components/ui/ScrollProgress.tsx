interface ScrollProgressProps {
  progress: number;
}

export function ScrollProgress({ progress }: ScrollProgressProps) {
  return (
    <div className="absolute right-4 top-1/2 -translate-y-1/2 z-50 pointer-events-none">
      {/* Vertical progress bar */}
      <div className="w-1 h-32 bg-warm-200 rounded-full overflow-hidden">
        <div
          className="w-full bg-leather rounded-full transition-[height] duration-100"
          style={{ height: `${progress * 100}%` }}
        />
      </div>
      {/* Progress percentage */}
      <p className="font-body text-[10px] text-warm-400 text-center mt-1">
        {Math.round(progress * 100)}%
      </p>
    </div>
  );
}
