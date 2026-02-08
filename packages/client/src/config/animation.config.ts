import type { ResponsiveConfig } from '@wen/shared';

export function getResponsiveConfig(): ResponsiveConfig {
  const w = window.innerWidth;
  const h = window.innerHeight;

  const isMobile = w < 768;
  const isTablet = w >= 768 && w < 1024;
  const isDesktop = w >= 1024;

  // Scale factor: 1 for desktop (1440px reference), proportional for smaller
  const scale = Math.min(w / 1440, 1);

  return {
    viewportWidth: w,
    viewportHeight: h,
    scale,
    isMobile,
    isTablet,
    isDesktop,
    centerX: w / 2,
    centerY: h / 2,
  };
}

/** Positions relative to viewport center, scaled by config.scale */
export function vw(percent: number, config: ResponsiveConfig): number {
  return (percent / 100) * config.viewportWidth;
}

export function vh(percent: number, config: ResponsiveConfig): number {
  return (percent / 100) * config.viewportHeight;
}
