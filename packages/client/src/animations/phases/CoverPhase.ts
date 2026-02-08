import { gsap } from '../../lib/gsap-setup';
import type { AnimationPhase, ResponsiveConfig } from '@wen/shared';
import { EASINGS, addSettle } from '../utils/easing';
import { COVER } from '../../config/layout.constants';

/**
 * Phase 2 (20-35%): Covers slide in — stop-motion.
 *
 * Each cover hops into position in 6 frames, wobbles on landing.
 * Decorative paper unfolds over each cover in 3 discrete clip steps.
 */
export class CoverPhase implements AnimationPhase {
  id = 'covers';
  name = 'Preparación de Tapas';
  weight = 0.15;

  build(
    timeline: unknown,
    elements: Record<string, HTMLElement | SVGElement>,
    config: ResponsiveConfig,
  ): void {
    const tl = timeline as gsap.core.Timeline;
    const s = config.scale;

    const coverFront = elements['cover-front'];
    const coverBack = elements['cover-back'];
    const decoFront = elements['decorative-front'];
    const decoBack = elements['decorative-back'];
    const brandText = elements['brand-text'];

    const frontX = COVER.FRONT_X * s;
    const backX = COVER.BACK_X * s;

    // ── 1. Front cover hops into position ─────────────────
    if (coverFront) {
      tl.to(coverFront, {
        x: frontX, y: 0, rotation: 0,
        duration: 0.3, ease: EASINGS.move,
      });
      addSettle(tl, coverFront, 2);
    }

    // ── 2. Back cover hops into position ──────────────────
    if (coverBack) {
      tl.to(coverBack, {
        x: backX, y: 0, rotation: 0,
        duration: 0.3, ease: EASINGS.move,
      });
      addSettle(tl, coverBack, -2);
    }

    // ── 3. Decorative paper unfolds in 3 discrete steps ───
    if (decoFront) {
      tl.to(decoFront, {
        x: frontX, y: 0, rotation: 0, scale: 1, opacity: 0.9,
        duration: 0.15, ease: EASINGS.place,
      });
      tl.fromTo(decoFront,
        { clipPath: 'inset(50% 50% 50% 50%)' },
        { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.2, ease: EASINGS.place },
      );
    }
    if (decoBack) {
      tl.to(decoBack, {
        x: backX, y: 0, rotation: 0, scale: 1, opacity: 0.9,
        duration: 0.15, ease: EASINGS.place,
      }, '<');
      tl.fromTo(decoBack,
        { clipPath: 'inset(50% 50% 50% 50%)' },
        { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.2, ease: EASINGS.place },
        '<',
      );
    }

    // ── 4. Start moving brand text down ───────────────────
    if (brandText) {
      tl.to(brandText, {
        y: '15vh',
        duration: 0.6,
        ease: 'power2.out',
      }, 0);
    }
  }
}
