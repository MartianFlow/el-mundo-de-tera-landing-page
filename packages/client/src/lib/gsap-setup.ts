import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Default GSAP settings for performance
gsap.defaults({
  ease: 'power2.inOut',
  duration: 1,
});

// Force 3D transforms for GPU acceleration
gsap.config({
  force3D: true,
});

export { gsap, ScrollTrigger };
