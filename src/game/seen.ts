const SEEN_KEY = 'witness.seen.v1';

function readAll(): Record<string, number> {
  try {
    const v = JSON.parse(localStorage.getItem(SEEN_KEY) ?? '{}');
    return v && typeof v === 'object' ? v : {};
  } catch { return {}; }
}

/** How many chat nodes the player has already watched appear, per case. */
export function loadSeen(caseId: string): number {
  return Number(readAll()[caseId]) || 0;
}

export function saveSeen(caseId: string, n: number): void {
  try { localStorage.setItem(SEEN_KEY, JSON.stringify({ ...readAll(), [caseId]: n })); } catch { /* ignore */ }
}
