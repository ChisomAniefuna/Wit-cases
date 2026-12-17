import type { CaseFile } from './types';
import { case1 } from './case-1';
import { case2 } from './case-2';
import { case3 } from './case-3';
import { case4 } from './case-4';
import { case5 } from './case-5';

export const CASES: CaseFile[] = [case1, case2, case3, case4, case5].sort((a, b) => a.number - b.number);

export function getCase(id: string): CaseFile | undefined {
  return CASES.find((c) => c.id === id);
}
