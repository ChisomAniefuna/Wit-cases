import type { ReactNode } from 'react';
import type { ItemId } from '../cases/types';

interface Props {
  id: ItemId;
  picking: boolean;
  onPick(id: ItemId): void;
  onOpen?: () => void;
  className?: string;
  label?: string;
  children: ReactNode;
}

/** Wraps any piece of evidence. In picking mode it is highlighted and tapping it picks it. */
export function EvidenceItem({ id, picking, onPick, onOpen, className = '', label, children }: Props) {
  const interactive = picking || !!onOpen;
  if (!interactive) return <div className={`evidence ${className}`} data-item={id}>{children}</div>;
  return (
    <button
      type="button"
      className={`evidence ${className}`}
      data-item={id}
      aria-label={label}
      onClick={() => (picking ? onPick(id) : onOpen?.())}
    >
      {children}
    </button>
  );
}
