import { forwardRef } from 'react';
import { SIGNATURE_COUNT } from '@wen/shared';
import { STITCH } from '../../config/layout.constants';

interface StitchPatternProps {
  className?: string;
}

/**
 * SVG coptic stitch pattern — drawn progressively via strokeDashoffset.
 *
 * The viewBox is centred at (0,0) so SVG coordinates match GSAP offset space.
 * The path traces chain stitches connecting 5 signature positions at each
 * of 5 sewing-station Y levels, alternating direction per row.
 */
export const StitchPattern = forwardRef<SVGSVGElement, StitchPatternProps>(
  ({ className = '' }, ref) => {
    const { SIG_X, HOLE_Y, CHAIN_AMPLITUDE, VIEW_HALF_W, VIEW_HALF_H } = STITCH;

    const vw = VIEW_HALF_W * 2;
    const vh = VIEW_HALF_H * 2;

    // Build the stitch path in centred coordinate space
    let d = '';
    let first = true;

    for (let row = 0; row < HOLE_Y.length; row++) {
      const y = HOLE_Y[row];
      const goingRight = row % 2 === 0;
      const order = goingRight
        ? [...Array(SIGNATURE_COUNT)].map((_, i) => i)
        : [...Array(SIGNATURE_COUNT)].map((_, i) => SIGNATURE_COUNT - 1 - i);

      for (let j = 0; j < order.length; j++) {
        const sigIdx = order[j];
        const x = SIG_X[sigIdx];

        if (first) {
          d += `M${x},${y}`;
          first = false;
        } else if (j === 0) {
          // Vertical drop from previous row's last point to this row
          d += ` L${x},${y}`;
        } else {
          // Chain stitch curve between consecutive signatures in this row
          const prevX = SIG_X[order[j - 1]];
          const midX = (prevX + x) / 2;
          const cpY = y - CHAIN_AMPLITUDE; // loop arches upward
          d += ` Q${midX},${cpY} ${x},${y}`;
        }
      }
    }

    return (
      <svg
        ref={ref}
        className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 ${className}`}
        width={vw}
        height={vh}
        viewBox={`${-VIEW_HALF_W} ${-VIEW_HALF_H} ${vw} ${vh}`}
        fill="none"
        style={{ pointerEvents: 'none' }}
      >
        {/* Shadow for depth */}
        <path
          d={d}
          stroke="rgba(0,0,0,0.12)"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
          opacity="0"
          data-material="stitch-shadow"
        />
        {/* Main stitch path — animated via strokeDashoffset */}
        <path
          data-material="stitch-path"
          d={d}
          stroke="#c0392b"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
          opacity="0"
        />
      </svg>
    );
  },
);

StitchPattern.displayName = 'StitchPattern';
