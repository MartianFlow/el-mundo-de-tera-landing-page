export { ScatteredPhase } from './ScatteredPhase';
export { FoldingPhase } from './FoldingPhase';
export { CoverPhase } from './CoverPhase';
export { PunchingPhase } from './PunchingPhase';
export { BuildingPhase } from './BuildingPhase';
export { CompletionPhase } from './CompletionPhase';
export { PresentationPhase } from './PresentationPhase';

import type { AnimationPhase } from '@wen/shared';
import { ScatteredPhase } from './ScatteredPhase';
import { FoldingPhase } from './FoldingPhase';
import { CoverPhase } from './CoverPhase';
import { PunchingPhase } from './PunchingPhase';
import { BuildingPhase } from './BuildingPhase';
import { CompletionPhase } from './CompletionPhase';
import { PresentationPhase } from './PresentationPhase';

/** Factory: creates all phases in order */
export function createAllPhases(): AnimationPhase[] {
  return [
    new ScatteredPhase(),
    new FoldingPhase(),
    new CoverPhase(),
    new PunchingPhase(),
    new BuildingPhase(),
    new CompletionPhase(),
    new PresentationPhase(),
  ];
}
