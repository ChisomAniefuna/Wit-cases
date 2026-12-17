import type { CaseFile } from '../cases/types';
import { t } from '../i18n';

export function shareUrl(c: CaseFile, origin: string = location.origin): string {
  return `${origin}/case/${c.id}?utm_source=share`;
}

export function shareText(c: CaseFile, score: number, url: string): string {
  return t('share.text', { n: c.number, title: c.title, score, url });
}

export async function shareResult(c: CaseFile, score: number, url: string = shareUrl(c)): Promise<'shared' | 'copied' | 'failed'> {
  const text = shareText(c, score, url);
  try {
    if (typeof navigator.share === 'function') {
      await navigator.share({ title: 'Witness', text });
      return 'shared';
    }
    await navigator.clipboard.writeText(text);
    return 'copied';
  } catch {
    return 'failed';
  }
}
