import { gsap } from '../../lib/gsap-setup';
import type { AnimationPhase, ResponsiveConfig } from '@wen/shared';
import { EASINGS, addSettle } from '../utils/easing';

/**
 * Phase 6 (85-95%): Crossfade to assembled book — stop-motion.
 *
 * Individual parts disappear in a 4-frame fade. The assembled book
 * pops in and does a choppy 5-frame 3D rotation to show the spine.
 */
export class CompletionPhase implements AnimationPhase {
  id = 'completion';
  name = 'Completar Encuadernación';
  weight = 0.1;

  build(
    timeline: unknown,
    elements: Record<string, HTMLElement | SVGElement>,
    config: ResponsiveConfig,
  ): void {
    const tl = timeline as gsap.core.Timeline;

    const assembledBook = elements['assembled-book'];
    const brandText = elements['brand-text'];
    const brandY = config.isMobile ? '22vh' : '25vh';

    // ── 1. Parts disappear — 4-frame fade ─────────────────
    const partsToHide = Object.keys(elements).filter(
      (k) =>
        k.startsWith('sheet-') ||
        k.startsWith('cover-') ||
        k.startsWith('decorative-'),
    );

    partsToHide.forEach((id) => {
      const el = elements[id];
      if (el) {
        tl.to(el, { opacity: 0, duration: 0.15, ease: EASINGS.fade }, 0);
      }
    });

    // ── 2. Assembled book pops in (moved up on mobile) ────
    if (assembledBook) {
      const bookY = config.isMobile ? -60 : 0;

      tl.fromTo(assembledBook,
        { opacity: 0, scale: 0.85, y: bookY },
        {
          opacity: 1, scale: 1, y: bookY,
          duration: 0.15,
          ease: EASINGS.place,
        },
        0.15,
      );
      addSettle(tl, assembledBook, 1);

      // ── 3. Choppy 3D rotation to show spine ────────────
      tl.to(assembledBook, {
        rotationY: -15,
        duration: 0.2,
        ease: EASINGS.rotate3d,
      });
      tl.to(assembledBook, {
        rotationY: 0,
        duration: 0.15,
        ease: EASINGS.rotate3d,
      });
    }

    // ── 4. Continue moving brand text down ────────────────
    if (brandText) {
      tl.to(brandText, {
        y: brandY,
        duration: 0.4,
        ease: 'power2.inOut',
      }, 0);
    }
  }
}
