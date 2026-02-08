import { gsap } from '../../lib/gsap-setup';
import type { AnimationPhase, ResponsiveConfig } from '@wen/shared';
import { EASINGS, addSettle } from '../utils/easing';

/**
 * Phase 7 (95-100%): Final presentation — stop-motion.
 *
 * Book opens in 8 choppy frames. Background and CTA pop in
 * with discrete step transitions.
 */
export class PresentationPhase implements AnimationPhase {
  id = 'presentation';
  name = 'Presentación Final';
  weight = 0.05;

  build(
    timeline: unknown,
    elements: Record<string, HTMLElement | SVGElement>,
    config: ResponsiveConfig,
  ): void {
    const tl = timeline as gsap.core.Timeline;
    const { scale, isMobile } = config;

    const assembledBook = elements['assembled-book'];
    const bgOverlay = elements['bg-overlay'];
    const ctaSection = elements['cta-section'];
    const finalBrand = elements['final-brand'];
    const brandText = elements['brand-text'];

    // On mobile, push the book higher to leave room for text + CTA
    const bookFinalY = isMobile ? -100 : -30 * scale;

    // ── 1. Book opens in 8 choppy frames ──────────────────
    if (assembledBook) {
      tl.to(assembledBook, {
        rotationY: -30,
        y: bookFinalY,
        scale: isMobile ? 1.0 : 1.1,
        duration: 0.3,
        ease: EASINGS.reveal,
      }, 0);
      addSettle(tl, assembledBook, 0.5);
    }

    // ── 2. Brand text moves up between book and CTA ────────
    if (brandText) {
      tl.to(brandText, {
        y: isMobile ? '15vh' : '23vh',
        // scale: isMobile ? 0.85 : 0.9,
        duration: 0.2,
        ease: EASINGS.place,
      }, 0);
    }

    // ── 3. Background — 4-frame fade ──────────────────────
    if (bgOverlay) {
      tl.to(bgOverlay, {
        opacity: 1,
        duration: 0.2,
        ease: EASINGS.fade,
      }, '<');
    }

    // ── 4. CTA — 3-frame pop in ───────────────────────────
    if (ctaSection) {
      tl.fromTo(ctaSection,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.15, ease: EASINGS.place },
        '>-0.05',
      );
    }

    // ── 5. Final branding — 3-frame pop ───────────────────
    if (finalBrand) {
      tl.fromTo(finalBrand,
        { opacity: 0, y: 15 },
        { opacity: 1, y: 0, duration: 0.15, ease: EASINGS.place },
        '<0.05',
      );
    }
  }
}
