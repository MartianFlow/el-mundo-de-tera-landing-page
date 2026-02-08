import { gsap } from '../../lib/gsap-setup';
import type { AnimationPhase, ResponsiveConfig } from '@wen/shared';
import { EASINGS } from '../utils/easing';
import { MATERIALS } from '../../config/materials.config';

/**
 * Phase 0 (0-5%): Materials scattered — stop-motion breathing.
 *
 * All pieces are placed at scattered positions. Instead of a smooth
 * breathing pulse, they do a choppy 2-frame scale pop (like someone
 * nudged the table between shots).
 */
export class ScatteredPhase implements AnimationPhase {
  id = 'scattered';
  name = 'Materiales Dispersos';
  weight = 0.05;

  build(
    timeline: unknown,
    elements: Record<string, HTMLElement | SVGElement>,
    config: ResponsiveConfig,
  ): void {
    const tl = timeline as gsap.core.Timeline;

    // Set initial scattered positions — MUST be on the timeline (tl.set)
    // so ScrollTrigger can restore them when scrubbing back to progress=0
    MATERIALS.forEach((mat) => {
      const el = elements[mat.id];
      if (!el) return;

      tl.set(el, {
        x: (mat.scatteredX / 100) * config.viewportWidth - config.centerX,
        y: (mat.scatteredY / 100) * config.viewportHeight - config.centerY,
        rotation: mat.scatteredRotation,
        opacity: 1,
        scale: 1,
      }, 0);
    });

    // Hide elements that appear later
    const assembledBook = elements['assembled-book'];
    if (assembledBook) tl.set(assembledBook, { opacity: 0, scale: 0 }, 0);

    // Stop-motion breathing: 2-frame scale bump per element
    const allEls = MATERIALS.map((m) => elements[m.id]).filter(Boolean);
    tl.to(allEls, {
      scale: 1.04,
      duration: 0.15,
      ease: EASINGS.snap,
      stagger: 0.03,
    });
    tl.to(allEls, {
      scale: 1,
      duration: 0.15,
      ease: EASINGS.pop,
      stagger: 0.03,
    });

    // Brand text — 3-frame fade in
    const brand = elements['brand-text'];
    if (brand) {
      tl.fromTo(
        brand,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.2, ease: EASINGS.place },
        0,
      );
    }
  }
}
