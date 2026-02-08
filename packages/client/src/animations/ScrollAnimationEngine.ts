import { gsap, ScrollTrigger } from '../lib/gsap-setup';
import type { AnimationPhase, ResponsiveConfig } from '@wen/shared';
import { getResponsiveConfig } from '../config/animation.config';

export type ScrollCallback = (progress: number, phaseIndex: number) => void;

export class ScrollAnimationEngine {
  private timeline: gsap.core.Timeline | null = null;
  private scrollTrigger: ScrollTrigger | null = null;
  private phases: AnimationPhase[] = [];
  private trigger: HTMLElement | null = null;
  private elements: Record<string, HTMLElement | SVGElement> = {};
  private listeners: ScrollCallback[] = [];
  private config: ResponsiveConfig;

  constructor() {
    this.config = getResponsiveConfig();
  }

  registerPhases(phases: AnimationPhase[]): void {
    this.phases = phases;
  }

  registerElements(elements: Record<string, HTMLElement | SVGElement>): void {
    this.elements = elements;
  }

  onProgress(callback: ScrollCallback): () => void {
    this.listeners.push(callback);
    return () => {
      this.listeners = this.listeners.filter((l) => l !== callback);
    };
  }

  /**
   * @param trigger The tall outer <section> (scroll track)
   */
  init(trigger: HTMLElement): void {
    this.trigger = trigger;
    this.config = getResponsiveConfig();
    this.buildTimeline();
    this.setupResizeHandler();
  }

  private buildTimeline(): void {
    if (!this.trigger) return;

    // Kill previous
    this.timeline?.kill();
    this.scrollTrigger?.kill();

    // Master timeline
    this.timeline = gsap.timeline({ paused: true });

    // Build each phase sequentially
    for (const phase of this.phases) {
      const phaseTimeline = gsap.timeline();
      phase.build(phaseTimeline, this.elements, this.config);

      // Add each phase timeline at the end of the previous one
      this.timeline.add(phaseTimeline, '>');
    }

    // ScrollTrigger scrubs the timeline as the user scrolls through
    // the tall <section>. No pin — CSS sticky handles the fixed positioning.
    this.scrollTrigger = ScrollTrigger.create({
      trigger: this.trigger,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 1,
      animation: this.timeline,
      onUpdate: (self) => {
        const progress = self.progress;
        const phaseIndex = this.getPhaseIndex(progress);
        for (const listener of this.listeners) {
          listener(progress, phaseIndex);
        }
      },
    });
  }

  private getPhaseIndex(progress: number): number {
    const totalWeight = this.phases.reduce((sum, p) => sum + p.weight, 0);
    let accumulated = 0;
    for (let i = 0; i < this.phases.length; i++) {
      accumulated += this.phases[i].weight / totalWeight;
      if (progress <= accumulated) return i;
    }
    return this.phases.length - 1;
  }

  private setupResizeHandler(): void {
    // Store current breakpoint to avoid unnecessary rebuilds
    let currentBreakpoint = this.getCurrentBreakpoint();

    const mm = ScrollTrigger.matchMedia({
      '(min-width: 1024px)': () => {
        const newBreakpoint = 'desktop';
        if (currentBreakpoint !== newBreakpoint) {
          currentBreakpoint = newBreakpoint;
          this.config = getResponsiveConfig();
          this.rebuildTimeline();
        }
      },
      '(min-width: 768px) and (max-width: 1023px)': () => {
        const newBreakpoint = 'tablet';
        if (currentBreakpoint !== newBreakpoint) {
          currentBreakpoint = newBreakpoint;
          this.config = getResponsiveConfig();
          this.rebuildTimeline();
        }
      },
      '(max-width: 767px)': () => {
        const newBreakpoint = 'mobile';
        if (currentBreakpoint !== newBreakpoint) {
          currentBreakpoint = newBreakpoint;
          this.config = getResponsiveConfig();
          this.rebuildTimeline();
        }
      },
    });
  }

  private getCurrentBreakpoint(): string {
    const width = window.innerWidth;
    if (width >= 1024) return 'desktop';
    if (width >= 768) return 'tablet';
    return 'mobile';
  }

  private rebuildTimeline(): void {
    // Rebuild with new responsive config
    if (this.trigger) {
      this.buildTimeline();
    }
  }

  destroy(): void {
    this.timeline?.kill();
    this.scrollTrigger?.kill();
    this.listeners = [];
    ScrollTrigger.getAll().forEach((st) => st.kill());
  }
}
