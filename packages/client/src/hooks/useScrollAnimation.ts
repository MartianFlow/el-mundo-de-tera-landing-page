import { useEffect, useRef, useState, useCallback } from 'react';
import { ScrollAnimationEngine } from '../animations/ScrollAnimationEngine';
import { createAllPhases } from '../animations/phases';

interface UseScrollAnimationReturn {
  sectionRef: React.RefObject<HTMLElement | null>;
  containerRef: React.RefObject<HTMLDivElement | null>;
  progress: number;
  currentPhase: number;
  registerElement: (id: string, el: HTMLElement | SVGElement | null) => void;
}

export function useScrollAnimation(): UseScrollAnimationReturn {
  const sectionRef = useRef<HTMLElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const engineRef = useRef<ScrollAnimationEngine | null>(null);
  const elementsRef = useRef<Record<string, HTMLElement | SVGElement>>({});
  const [progress, setProgress] = useState(0);
  const [currentPhase, setCurrentPhase] = useState(0);

  const registerElement = useCallback((id: string, el: HTMLElement | SVGElement | null) => {
    if (el) {
      elementsRef.current[id] = el;
    } else {
      delete elementsRef.current[id];
    }
  }, []);

  useEffect(() => {
    if (!sectionRef.current || !containerRef.current) return;

    const engine = new ScrollAnimationEngine();
    engineRef.current = engine;

    const phases = createAllPhases();
    engine.registerPhases(phases);
    engine.registerElements(elementsRef.current);

    // Small delay to let elements mount and Lenis initialize
    const timer = setTimeout(() => {
      if (sectionRef.current) {
        engine.init(sectionRef.current);

        engine.onProgress((p, phaseIdx) => {
          setProgress(p);
          setCurrentPhase(phaseIdx);
        });
      }
    }, 100);

    return () => {
      clearTimeout(timer);
      if (engineRef.current) {
        engineRef.current.destroy();
        engineRef.current = null;
      }
    };
  }, []);

  return { sectionRef, containerRef, progress, currentPhase, registerElement };
}
