import type { PhaseConfig } from '../types/animation.types.js';

export const SCROLL_HEIGHT_VH = 2000;

export const PHASE_CONFIGS: PhaseConfig[] = [
  { id: 'scattered', name: 'Materiales Dispersos', startProgress: 0, endProgress: 0.05, weight: 0.05 },
  { id: 'folding', name: 'Plegado de Pliegos', startProgress: 0.05, endProgress: 0.2, weight: 0.15 },
  { id: 'covers', name: 'Preparación de Tapas', startProgress: 0.2, endProgress: 0.4, weight: 0.2 },
  { id: 'punching', name: 'Alineación de Pliegos', startProgress: 0.4, endProgress: 0.55, weight: 0.15 },
  { id: 'building', name: 'Construcción del Bloque', startProgress: 0.55, endProgress: 0.75, weight: 0.2 },
  { id: 'completion', name: 'Completar Encuadernación', startProgress: 0.75, endProgress: 0.9, weight: 0.15 },
  { id: 'presentation', name: 'Presentación Final', startProgress: 0.9, endProgress: 1, weight: 0.1 },
];

export const SIGNATURE_COUNT = 5;
export const HOLES_PER_SIGNATURE = 5;
export const SHEETS_PER_SIGNATURE = 4;
