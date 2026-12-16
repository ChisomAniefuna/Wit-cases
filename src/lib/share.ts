import type { CaseFile } from '../cases/types';

export function shareUrl(c: CaseFile, origin: string = location.origin): string {
  return `${origin}/case/${c.id}?utm_source=share`;
}

export function shareText(c: CaseFile, score: number, url: string): string {
  return `I closed Case ${c.number}: ${c.title} on Witness with ${score}/1000. Can you beat it? ${url}`;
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
