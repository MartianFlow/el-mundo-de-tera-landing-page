/**
 * Shared spatial constants for coordinating animations across phases.
 *
 * COORDINATE SYSTEM:
 * - (0, 0) = viewport center (all elements start here via CSS transform)
 * - GSAP x/y are pixel offsets from center
 * - x positive = right, y positive = down
 * - All values are at scale=1 (1440px reference viewport)
 * - Phases multiply position values by config.scale for responsive
 *
 * ELEMENT SIZES are in CSS px and do NOT scale — only positions scale.
 */

// ─── COVERS ───────────────────────────────────────────────
export const COVER = {
  WIDTH: 260,
  HEIGHT: 340,
  /** Final assembled position: front cover left of center */
  FRONT_X: -140,
  /** Final assembled position: back cover right of center */
  BACK_X: 140,
} as const;

// ─── SIGNATURES ───────────────────────────────────────────
export const SIGS = {
  /** After FoldingPhase: centered at x=0, spaced vertically */
  FOLDED_SPACING_Y: 55,
  /** After alignment: slightly fanned to show spines */
  ALIGNED_DX: 4,
  ALIGNED_DY: 3,
  /** Final compressed block */
  BLOCK_DX: 2,
  BLOCK_DY: 1,
} as const;

// ─── STITCH PATTERN (unused — StitchingPhase not yet wired) ──
export const STITCH = {
  /** X positions of each signature for the stitch path (centred coords) */
  SIG_X: [-80, -40, 0, 40, 80],
  /** Y positions of each sewing station */
  HOLE_Y: [-120, -60, 0, 60, 120],
  /** How far the chain stitch loops arch */
  CHAIN_AMPLITUDE: 20,
  VIEW_HALF_W: 200,
  VIEW_HALF_H: 200,
} as const;

// ─── ASSEMBLY FINAL POSITIONS ─────────────────────────────
/** Where things end up when fully assembled (before crossfade to assembled-book) */
export const ASSEMBLY = {
  /** All signatures converge to center */
  BLOCK_X: 0,
  BLOCK_Y: 0,
  /** Covers close in tight */
  COVER_FINAL_FRONT_X: -20,
  COVER_FINAL_BACK_X: 20,
} as const;
