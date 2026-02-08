import { gsap } from '../../lib/gsap-setup';
import type { AnimationPhase, ResponsiveConfig } from '@wen/shared';
import { SIGNATURE_COUNT, SHEETS_PER_SIGNATURE } from '@wen/shared';
import { EASINGS, addSettle } from '../utils/easing';
import { SIGS } from '../../config/layout.constants';

/**
 * Phase 3 (35-50%): Signatures align — stop-motion.
 *
 * Signatures fan out in discrete jumps to show their spines.
 */
export class PunchingPhase implements AnimationPhase {
  id = 'punching';
  name = 'Alineación de Pliegos';
  weight = 0.15;

  build(
    timeline: unknown,
    elements: Record<string, HTMLElement | SVGElement>,
    config: ResponsiveConfig,
  ): void {
    const tl = timeline as gsap.core.Timeline;
    const s = config.scale;

    // ── Signatures fan out in 6 frames each ───────────
    for (let sig = 0; sig < SIGNATURE_COUNT; sig++) {
      const sheetEls: (HTMLElement | SVGElement)[] = [];
      for (let sh = 0; sh < SHEETS_PER_SIGNATURE; sh++) {
        const el = elements[`sheet-${sig}-${sh}`];
        if (el) sheetEls.push(el);
      }
      if (sheetEls.length === 0) continue;

      tl.to(sheetEls, {
        x: (sig - 2) * SIGS.ALIGNED_DX * s,
        y: (sig - 2) * SIGS.FOLDED_SPACING_Y * s + (sig - 2) * SIGS.ALIGNED_DY * s,
        rotation: 0,
        duration: 0.2,
        ease: EASINGS.move,
      }, sig * 0.05);

      if (sheetEls[0]) {
        addSettle(tl, sheetEls[0], sig % 2 === 0 ? 1 : -1);
      }
    }
  }
}
