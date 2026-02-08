import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import { MaterialsLayer } from './MaterialsLayer';
import { PhaseLabel } from '../content/PhaseLabel';
import { ScrollProgress } from '../ui/ScrollProgress';
import { SCROLL_HEIGHT_VH } from '@wen/shared';

/**
 * AssemblyStage — the animation section.
 *
 * Uses CSS `position: sticky` to keep the viewport-sized canvas fixed
 * while the user scrolls through the tall outer wrapper. ScrollTrigger
 * only handles the scrub (no pin), which avoids conflicts with Lenis.
 */
export function AssemblyStage() {
  const { sectionRef, containerRef, progress, currentPhase, registerElement } =
    useScrollAnimation();

  return (
    <section
      ref={sectionRef}
      style={{ height: `${SCROLL_HEIGHT_VH}vh` }}
    >
      <div
        ref={containerRef}
        className="sticky top-0 w-full h-screen overflow-hidden bg-grain"
        style={{ background: 'var(--color-cream)' }}
      >
        {/* Warm background overlay (animated at end) */}
        <div
          ref={(el) => { if (el) registerElement('bg-overlay', el); }}
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'linear-gradient(135deg, #f5ebe0 0%, #e8d5b7 50%, #d4b896 100%)',
            opacity: 0,
          }}
        />

        {/* Brand text (phase 0) */}
        <div
          ref={(el) => { if (el) registerElement('brand-text', el); }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 text-center pointer-events-none"
          style={{ opacity: 0 }}
        >
          <h1 className="font-display text-4xl md:text-6xl font-bold text-warm-800 tracking-tight">
            El Mundo de Tera
          </h1>
          <p 
            className="font-body text-sm md:text-base text-warm-600 mt-2 tracking-widest uppercase"
            style={{
              textShadow: '1px 1px 0 white, -1px -1px 0 white, 1px -1px 0 white, -1px 1px 0 white, 2px 2px 2px rgba(255,255,255,0.5)'
            }}
          >
            Libretas Artesanales
          </p>
        </div>

        {/* Materials layer — all SVGs and placeholders */}
        <MaterialsLayer registerElement={registerElement} />

        {/* Phase caption */}
        <PhaseLabel currentPhase={currentPhase} progress={progress} />

        {/* CTA section (revealed at end) */}
        <div
          ref={(el) => { if (el) registerElement('cta-section', el); }}
          className="absolute bottom-24 md:bottom-16 left-1/2 -translate-x-1/2 z-30 w-full px-6 text-center pointer-events-auto"
          style={{ opacity: 0 }}
        >
          <p className="font-display text-xl md:text-3xl text-warm-800 mb-4 md:mb-6">
            Tu próxima libreta te espera
          </p>
          <div className="flex gap-3 md:gap-4 justify-center flex-wrap">
            <a
              href="https://instagram.com/el_mundo_de_tera"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 md:px-6 md:py-3 bg-warm-800 text-cream rounded-full font-body text-sm font-medium hover:bg-warm-700 transition-colors"
            >
              Instagram
            </a>
            <a
              href="#contacto"
              className="px-5 py-2.5 md:px-6 md:py-3 border-2 border-warm-800 text-warm-800 rounded-full font-body text-sm font-medium hover:bg-warm-800 hover:text-cream transition-colors"
            >
              Contacto
            </a>
          </div>
        </div>

        {/* Final brand (revealed at end) */}
        <div
          ref={(el) => { if (el) registerElement('final-brand', el); }}
          className="absolute bottom-6 md:bottom-4 left-1/2 -translate-x-1/2 z-30 pointer-events-none"
          style={{ opacity: 0 }}
        >
          <p className="font-body text-[14px] md:text-xs text-warm-500 tracking-widest uppercase text-center">
            Hecha a mano, con amor, para ti
          </p>
        </div>

        {/* Scroll progress indicator */}
        <ScrollProgress progress={progress} />
      </div>
    </section>
  );
}
