import Lenis from 'lenis';
import { gsap, ScrollTrigger } from './gsap-setup';

let lenisInstance: Lenis | null = null;

export function createLenis(): Lenis {
  if (lenisInstance) return lenisInstance;

  lenisInstance = new Lenis({
    lerp: 0.1,
    smoothWheel: true,
    syncTouch: true,
    autoRaf: false, // We drive Lenis from GSAP's ticker for perfect sync
  });

  // Sync Lenis scroll position with ScrollTrigger on every scroll event
  lenisInstance.on('scroll', ScrollTrigger.update);

  // Single RAF loop: GSAP ticker drives Lenis, Lenis drives ScrollTrigger
  gsap.ticker.add((time) => {
    lenisInstance?.raf(time * 1000);
  });

  gsap.ticker.lagSmoothing(0);

  return lenisInstance;
}

export function getLenis(): Lenis | null {
  return lenisInstance;
}

export function destroyLenis(): void {
  if (lenisInstance) {
    lenisInstance.destroy();
    lenisInstance = null;
  }
}
