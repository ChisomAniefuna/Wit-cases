import type { CaseFile } from './types';
import { fixtureCase } from '../../tests/fixtures/fixtureCase';

// Until real cases land, only tests see the fixture.
const registered: CaseFile[] = import.meta.env?.MODE === 'test' ? [fixtureCase] : [];

export const CASES: CaseFile[] = [...registered].sort((a, b) => a.number - b.number);

export function getCase(id: string): CaseFile | undefined {
  return CASES.find((c) => c.id === id);
}
