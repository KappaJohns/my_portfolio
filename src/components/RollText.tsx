import type { ReactNode } from 'react';

interface RollTextProps {
  children: ReactNode;
}

export function RollText({ children }: RollTextProps) {
  return (
    <span className="roll-viewport">
      <span className="roll-track">
        <span>{children}</span>
        <span aria-hidden="true">{children}</span>
      </span>
    </span>
  );
}
