import type { ReactNode } from 'react';

interface ScrollContainerProps {
  children: ReactNode;
}

export function ScrollContainer({ children }: ScrollContainerProps) {
  return (
    <div className="relative w-full" data-lenis-prevent={false}>
      {children}
    </div>
  );
}
