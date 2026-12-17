import type { ProFeature } from '../ui/ProTeaser';
import { getDb } from './firebase';

export interface WaitlistEntry { email: string; feature: ProFeature; source: string }
interface Deps { write?: (e: WaitlistEntry) => Promise<void>; source?: string }

const SOURCE_KEY = 'witness.source';

export function isValidEmail(email: string): boolean {
  return email.length < 254 && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

/** utm_source from the landing URL, remembered for the session; 'direct' otherwise. */
export function landingSource(search: string = typeof location !== 'undefined' ? location.search : ''): string {
  const fromUrl = new URLSearchParams(search).get('utm_source');
  try {
    if (fromUrl) sessionStorage.setItem(SOURCE_KEY, fromUrl.slice(0, 64));
    return sessionStorage.getItem(SOURCE_KEY) ?? 'direct';
  } catch {
    return fromUrl?.slice(0, 64) ?? 'direct';
  }
}

async function firestoreWrite(e: WaitlistEntry): Promise<void> {
  const [db, { addDoc, collection, serverTimestamp }] = await Promise.all([getDb(), import('firebase/firestore')]);
  await addDoc(collection(db, 'waitlist'), { ...e, createdAt: serverTimestamp() });
}

export async function joinWaitlist(email: string, feature: ProFeature, deps: Deps = {}): Promise<'ok' | 'invalid' | 'error'> {
  const clean = email.trim().toLowerCase();
  if (!isValidEmail(clean)) return 'invalid';
  try {
    await (deps.write ?? firestoreWrite)({ email: clean, feature, source: deps.source ?? landingSource() });
    return 'ok';
  } catch {
    return 'error';
  }
}
