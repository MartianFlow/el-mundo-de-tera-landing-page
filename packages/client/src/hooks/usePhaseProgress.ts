import { useMemo } from 'react';
import { PHASE_CONFIGS } from '@wen/shared';

/**
 * Given global scroll progress (0-1), returns the local progress
 * within a specific phase (0-1) and whether it's active.
 */
export function usePhaseProgress(phaseId: string, globalProgress: number) {
  return useMemo(() => {
    const phase = PHASE_CONFIGS.find((p) => p.id === phaseId);
    if (!phase) return { localProgress: 0, isActive: false, isPast: false };

    const isActive = globalProgress >= phase.startProgress && globalProgress <= phase.endProgress;
    const isPast = globalProgress > phase.endProgress;

    let localProgress = 0;
    if (isActive) {
      localProgress =
        (globalProgress - phase.startProgress) / (phase.endProgress - phase.startProgress);
    } else if (isPast) {
      localProgress = 1;
    }

    return { localProgress, isActive, isPast };
  }, [phaseId, globalProgress]);
}
