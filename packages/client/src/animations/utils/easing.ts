/**
 * Stop-motion easing presets.
 *
 * GSAP `steps(N)` divides a tween into N discrete jumps,
 * giving the choppy, hand-crafted feel of stop-motion animation.
 * Fewer steps = more pronounced effect.
 */
export const EASINGS = {
  /** Main movement: 6 discrete frames */
  move: 'steps(6)',
  /** Quick placement: 3 frames */
  place: 'steps(3)',
  /** Single-frame pop (appear/disappear) */
  pop: 'steps(1)',
  /** 2-frame snap */
  snap: 'steps(2)',
  /** Stitch path drawing: more frames for legible stroke reveal */
  draw: 'steps(16)',
  /** Fade transitions: 4 discrete opacity levels */
  fade: 'steps(4)',
  /** Post-landing wobble: 2 frames */
  settle: 'steps(2)',
  /** 3D rotations */
  rotate3d: 'steps(5)',
  /** Final book reveal */
  reveal: 'steps(8)',
} as const;

/**
 * Adds a stop-motion "thud" after a piece lands:
 * slight rotation overshoot → correct → tiny scale bounce.
 * Call after the main movement tween.
 */
export function addSettle(
  tl: gsap.core.Timeline,
  el: HTMLElement | SVGElement,
  jitter = 2,
): void {
  tl.to(el, {
    rotation: `+=${jitter}`,
    scale: 1.03,
    duration: 0.04,
    ease: EASINGS.snap,
  });
  tl.to(el, {
    rotation: `-=${jitter}`,
    scale: 1,
    duration: 0.04,
    ease: EASINGS.pop,
  });
}
