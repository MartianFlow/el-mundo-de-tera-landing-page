import { ARTIST_INFO } from '@wen/shared';

export function Hero() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-6 text-center bg-warm-100">
      {/* Logo de polilla */}
      <div className="mb-8">
        <img
          src="/logo.svg"
          alt="Logo El Mundo de Tera"
          width="500"
          height="500"
          className="drop-shadow-lg"
        />
      </div>

      <h1 className="font-special text-5xl md:text-7xl lg:text-8xl font-bold text-warm-800 tracking-tight leading-tight">
        {ARTIST_INFO.brand}
      </h1>
      <p className="mt-4 font-body text-lg md:text-xl text-warm-600 max-w-lg">
        {ARTIST_INFO.tagline}
      </p>
      <div className="mt-12 animate-bounce">
        <svg
          className="w-6 h-6 text-warm-400 mx-auto"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 14l-7 7m0 0l-7-7m7 7V3"
          />
        </svg>
        <p className="font-body text-xs text-warm-400 mt-2 tracking-widest uppercase">
          Baja para descubrir
        </p>
      </div>
    </section>
  );
}
