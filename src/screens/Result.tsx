import type { CaseFile } from '../cases/types';

export function Result({ c }: { c: CaseFile; cases: CaseFile[]; today: string }) {
  return <div data-testid="result-screen">{c.title}</div>;
}
