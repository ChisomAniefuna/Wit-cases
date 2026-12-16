import type { CaseFile } from '../cases/types';

export function CaseScreen({ c }: { c: CaseFile }) {
  return <div data-testid="case-screen">{c.title}</div>;
}
