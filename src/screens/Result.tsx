import type { CaseFile } from '../cases/types';

export function Result({ c }: { c: CaseFile }) {
  return <div>{c.title}</div>;
}
