/** Material definitions and their initial scattered positions */

export interface MaterialDef {
  id: string;
  type: 'sheet' | 'cover' | 'decorative';
  label: string;
  /** Initial scattered position as % of viewport */
  scatteredX: number;
  scatteredY: number;
  scatteredRotation: number;
  /** z-index order */
  zIndex: number;
}

export const MATERIALS: MaterialDef[] = [
  // Paper sheets (20 total = 5 signatures × 4 sheets)
  ...Array.from({ length: 5 }, (_, sigIdx) =>
    Array.from({ length: 4 }, (_, sheetIdx) => ({
      id: `sheet-${sigIdx}-${sheetIdx}`,
      type: 'sheet' as const,
      label: `Hoja ${sigIdx * 4 + sheetIdx + 1}`,
      scatteredX: 15 + Math.random() * 70,
      scatteredY: 10 + Math.random() * 80,
      scatteredRotation: -15 + Math.random() * 30,
      zIndex: 10 + sigIdx * 4 + sheetIdx,
    })),
  ).flat(),

  // Cover boards
  {
    id: 'cover-front',
    type: 'cover',
    label: 'Tapa frontal',
    scatteredX: 10,
    scatteredY: 20,
    scatteredRotation: -8,
    zIndex: 5,
  },
  {
    id: 'cover-back',
    type: 'cover',
    label: 'Tapa trasera',
    scatteredX: 75,
    scatteredY: 65,
    scatteredRotation: 12,
    zIndex: 4,
  },

  // Decorative paper
  {
    id: 'decorative-front',
    type: 'decorative',
    label: 'Papel decorativo frontal',
    scatteredX: 20,
    scatteredY: 70,
    scatteredRotation: 5,
    zIndex: 6,
  },
  {
    id: 'decorative-back',
    type: 'decorative',
    label: 'Papel decorativo trasero',
    scatteredX: 65,
    scatteredY: 15,
    scatteredRotation: -10,
    zIndex: 7,
  },

];
