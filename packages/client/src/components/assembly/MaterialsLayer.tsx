import { useCallback } from 'react';
import { SIGNATURE_COUNT, SHEETS_PER_SIGNATURE } from '@wen/shared';
import { PaperSheet } from './PaperSheet';
import { CoverBoard } from './CoverBoard';
import { DecorativePaper } from './DecorativePaper';
import { AssembledBook } from './AssembledBook';

interface MaterialsLayerProps {
  registerElement: (id: string, el: HTMLElement | SVGElement | null) => void;
}

export function MaterialsLayer({ registerElement }: MaterialsLayerProps) {
  const ref = useCallback(
    (id: string) => (el: HTMLElement | SVGElement | null) => {
      registerElement(id, el);
    },
    [registerElement],
  );

  return (
    <div className="absolute inset-0 overflow-hidden" style={{ contain: 'layout style paint' }}>
      {/* Paper sheets (5 signatures × 4 sheets) */}
      {Array.from({ length: SIGNATURE_COUNT }, (_, sig) =>
        Array.from({ length: SHEETS_PER_SIGNATURE }, (_, sheet) => (
          <PaperSheet
            key={`sheet-${sig}-${sheet}`}
            id={`sheet-${sig}-${sheet}`}
            ref={ref(`sheet-${sig}-${sheet}`) as React.Ref<HTMLDivElement>}
          />
        )),
      )}

      {/* Cover boards */}
      <CoverBoard id="cover-front" variant="front" ref={ref('cover-front') as React.Ref<HTMLDivElement>} />
      <CoverBoard id="cover-back" variant="back" ref={ref('cover-back') as React.Ref<HTMLDivElement>} />

      {/* Decorative paper */}
      <DecorativePaper id="decorative-front" ref={ref('decorative-front') as React.Ref<HTMLDivElement>} />
      <DecorativePaper id="decorative-back" ref={ref('decorative-back') as React.Ref<HTMLDivElement>} />

      {/* Assembled book (hidden initially, revealed at completion) */}
      <AssembledBook ref={ref('assembled-book') as React.Ref<HTMLDivElement>} />
    </div>
  );
}
