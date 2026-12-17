/** What the game says about cases not written yet, given how many exist. Release plan: 3 by 30 Dec, 4 and 5 in January. */
export function upcomingNote(caseCount: number): string {
  if (caseCount >= 5) return 'More cases are on the way.';
  if (caseCount >= 3) return 'Two more cases arrive in January: one about work, one about money.';
  return 'A New Year case arrives on 30 December, then two more in January.';
}
