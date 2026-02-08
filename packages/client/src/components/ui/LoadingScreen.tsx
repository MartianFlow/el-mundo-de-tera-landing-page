interface LoadingScreenProps {
  progress: number;
  visible: boolean;
}

export function LoadingScreen({ progress, visible }: LoadingScreenProps) {
  if (!visible) return null;

  return (
    <div className="fixed inset-0 z-[100] bg-cream flex flex-col items-center justify-center transition-opacity duration-500">
      <h1 className="font-display text-3xl md:text-5xl font-bold text-warm-800 mb-8">
        El Mundo de Tera
      </h1>

      {/* Progress bar */}
      <div className="w-48 h-1 bg-warm-200 rounded-full overflow-hidden">
        <div
          className="h-full bg-leather rounded-full transition-[width] duration-300"
          style={{ width: `${progress * 100}%` }}
        />
      </div>

      <p className="font-body text-xs text-warm-400 mt-4 tracking-widest uppercase">
        Preparando materiales...
      </p>
    </div>
  );
}
