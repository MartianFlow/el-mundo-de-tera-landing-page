import { gsap } from '../../lib/gsap-setup';
import type { AnimationPhase, ResponsiveConfig } from '@wen/shared';
import { SIGNATURE_COUNT, SHEETS_PER_SIGNATURE } from '@wen/shared';
import { EASINGS, addSettle } from '../utils/easing';
import { SIGS } from '../../config/layout.constants';

/**
 * Phase 1 (5-20%): Sheets gather into signatures — stop-motion.
 *
 * Each sheet hops into its pile in discrete jumps.
 * Tools vanish in a quick 2-frame fade.
 */
export class FoldingPhase implements AnimationPhase {
  id = 'folding';
  name = 'Plegado de Pliegos';
  weight = 0.15;

  build(
    timeline: unknown,
    elements: Record<string, HTMLElement | SVGElement>,
    config: ResponsiveConfig,
  ): void {
    const tl = timeline as gsap.core.Timeline;
    const s = config.scale;

    // ── 1. Sheets hop into piles ──────────────────────────
    for (let sig = 0; sig < SIGNATURE_COUNT; sig++) {
      const sheetEls: (HTMLElement | SVGElement)[] = [];
      for (let sh = 0; sh < SHEETS_PER_SIGNATURE; sh++) {
        const el = elements[`sheet-${sig}-${sh}`];
        if (el) sheetEls.push(el);
      }
      if (sheetEls.length === 0) continue;

      const stackY = (sig - 2) * SIGS.FOLDED_SPACING_Y * s;

      // Move in 6 discrete frames
      tl.to(sheetEls, {
        x: 0,
        y: stackY,
        rotation: 0,
        opacity: 1,
        scale: 1,
        duration: 0.25,
        ease: EASINGS.move,
        stagger: 0.04,
      }, sig * 0.08);

      // Landing wobble on the first sheet of each pile
      if (sheetEls[0]) {
        addSettle(tl, sheetEls[0], 1.5);
      }
    }

  }
}
