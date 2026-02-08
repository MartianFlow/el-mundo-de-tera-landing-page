import { gsap } from '../../lib/gsap-setup';
import type { AnimationPhase, ResponsiveConfig } from '@wen/shared';
import { EASINGS } from '../utils/easing';

/**
 * Phase 4 (50-70%): Stitch pattern draws itself — stop-motion.
 *
 * The stitch path is revealed in 16 discrete steps (like someone
 * drew a bit of thread between each photo frame). The knot pops
 * in at the end in a single frame.
 */
export class StitchingPhase implements AnimationPhase {
  id = 'stitching';
  name = 'Costura';
  weight = 0.2;

  build(
    timeline: unknown,
    elements: Record<string, HTMLElement | SVGElement>,
    config: ResponsiveConfig,
  ): void {
    const tl = timeline as gsap.core.Timeline;

    const stitchPath = elements['stitch-path'] as SVGPathElement | undefined;
    const stitchShadow = elements['stitch-shadow'] as SVGPathElement | undefined;
    const knotEl = elements['knot'];

    // ── 1. Set up stroke dash for progressive draw ────────
    let pathLength = 1000;
    if (stitchPath) {
      pathLength = stitchPath.getTotalLength?.() || 1000;
      gsap.set(stitchPath, {
        strokeDasharray: pathLength,
        strokeDashoffset: pathLength,
        opacity: 1,
      });
    }
    if (stitchShadow) {
      const shadowLen = stitchShadow.getTotalLength?.() || pathLength;
      gsap.set(stitchShadow, {
        strokeDasharray: shadowLen,
        strokeDashoffset: shadowLen,
        opacity: 0.5,
      });
    }

    // ── 2. Draw in 16 discrete steps ──────────────────────
    if (stitchPath) {
      tl.to(stitchPath, {
        strokeDashoffset: 0,
        duration: 0.8,
        ease: EASINGS.draw,
      });
    }
    if (stitchShadow) {
      tl.to(stitchShadow, {
        strokeDashoffset: 0,
        duration: 0.8,
        ease: EASINGS.draw,
      }, '<');
    }

    // ── 3. Knot pops in — 1 frame ────────────────────────
    if (knotEl) {
      tl.fromTo(knotEl,
        { scale: 0, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.06, ease: EASINGS.pop },
      );
    }
  }
}
