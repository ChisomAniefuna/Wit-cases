import { t } from '../i18n';
/** What the game says about cases not written yet, given how many exist. Release plan: 3 by 30 Dec, 4 and 5 in January. */
export function upcomingNote(caseCount: number): string {
  if (caseCount >= 5) return t('upcoming.all');
  if (caseCount >= 3) return t('upcoming.three');
  return t('upcoming.early');
}
