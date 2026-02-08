export interface PhaseConfig {
  id: string;
  name: string;
  startProgress: number;
  endProgress: number;
  weight: number;
}

/**
 * AnimationPhase interface - the `timeline` parameter uses `unknown` here
 * to avoid coupling the shared package to gsap. The client package casts
 * it to `gsap.core.Timeline` at the boundary.
 */
export interface AnimationPhase {
  id: string;
  name: string;
  weight: number;
  build(
    timeline: unknown,
    elements: Record<string, HTMLElement | SVGElement>,
    config: ResponsiveConfig,
  ): void;
}

export interface ResponsiveConfig {
  viewportWidth: number;
  viewportHeight: number;
  scale: number;
  isMobile: boolean;
  isTablet: boolean;
  isDesktop: boolean;
  centerX: number;
  centerY: number;
}

export interface ScrollState {
  progress: number;
  currentPhase: number;
  phaseName: string;
  direction: 'up' | 'down';
}
