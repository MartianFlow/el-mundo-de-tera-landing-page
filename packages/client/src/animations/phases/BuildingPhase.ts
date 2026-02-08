import { gsap } from '../../lib/gsap-setup';
import type { AnimationPhase, ResponsiveConfig } from '@wen/shared';
import { SIGNATURE_COUNT, SHEETS_PER_SIGNATURE } from '@wen/shared';
import { EASINGS, addSettle } from '../utils/easing';
import { SIGS, ASSEMBLY } from '../../config/layout.constants';

/**
 * Phase 5 (70-85%): Build the book block — stop-motion.
 *
 * Signatures compress in discrete jumps. Covers close in from
 * the sides. Holes vanish in a 2-frame fade. Each landing has a small wobble.
 */
export class BuildingPhase implements AnimationPhase {
  id = 'building';
  name = 'Construcción del Bloque';
  weight = 0.15;

  build(
    timeline: unknown,
    elements: Record<string, HTMLElement | SVGElement>,
    config: ResponsiveConfig,
  ): void {
    const tl = timeline as gsap.core.Timeline;
    const s = config.scale;

    // Reset all sheets to consistent state before animating
    const allSheets: (HTMLElement | SVGElement)[] = [];
    for (let sig = 0; sig < SIGNATURE_COUNT; sig++) {
      for (let sh = 0; sh < SHEETS_PER_SIGNATURE; sh++) {
        const el = elements[`sheet-${sig}-${sh}`];
        if (el) allSheets.push(el);
      }
    }
    if (allSheets.length > 0) {
      tl.set(allSheets, {
        opacity: 1,
        scale: 1,
      });
    }

    // ── 1. Signatures compress in 6 frames each ──────────
    for (let sig = 0; sig < SIGNATURE_COUNT; sig++) {
      const sheetEls: (HTMLElement | SVGElement)[] = [];
      for (let sh = 0; sh < SHEETS_PER_SIGNATURE; sh++) {
        const el = elements[`sheet-${sig}-${sh}`];
        if (el) sheetEls.push(el);
      }
      if (sheetEls.length === 0) continue;

      tl.to(sheetEls, {
        x: (sig - 2) * SIGS.BLOCK_DX * s,
        y: (sig - 2) * SIGS.BLOCK_DY * s,
        rotation: 0,
        opacity: 1,
        scale: 1,
        duration: 0.25,
        ease: EASINGS.move,
      }, sig * 0.05);

      if (sheetEls[0]) {
        addSettle(tl, sheetEls[0], 0.8);
      }
    }

    // ── 2. Covers close in — 6-frame hop ─────────────────
    const coverFront = elements['cover-front'];
    const coverBack = elements['cover-back'];
    const decoFront = elements['decorative-front'];
    const decoBack = elements['decorative-back'];

    if (coverFront) {
      tl.to(coverFront, {
        x: ASSEMBLY.COVER_FINAL_FRONT_X * s, y: 0,
        opacity: 1,
        scale: 1,
        duration: 0.25, ease: EASINGS.move,
      }, 0.1);
      addSettle(tl, coverFront, 1.5);
    }
    if (coverBack) {
      tl.to(coverBack, {
        x: ASSEMBLY.COVER_FINAL_BACK_X * s, y: 0,
        opacity: 1,
        scale: 1,
        duration: 0.25, ease: EASINGS.move,
      }, 0.15);
      addSettle(tl, coverBack, -1.5);
    }

    // Decorative paper follows
    if (decoFront) {
      tl.to(decoFront, {
        x: ASSEMBLY.COVER_FINAL_FRONT_X * s,
        opacity: 1,
        scale: 1,
        duration: 0.25, ease: EASINGS.move,
      }, 0.1);
    }
    if (decoBack) {
      tl.to(decoBack, {
        x: ASSEMBLY.COVER_FINAL_BACK_X * s,
        opacity: 1,
        scale: 1,
        duration: 0.25, ease: EASINGS.move,
      }, 0.15);
    }
  }
}
