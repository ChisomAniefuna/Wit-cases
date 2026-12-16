import type { ProFeature } from '../ui/ProTeaser';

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
  const env = import.meta.env;
  if (!env.VITE_FIREBASE_API_KEY || !env.VITE_FIREBASE_PROJECT_ID) throw new Error('Firebase is not configured');
  const [{ initializeApp, getApps }, { getFirestore, addDoc, collection, serverTimestamp }] = await Promise.all([
    import('firebase/app'),
    import('firebase/firestore'),
  ]);
  const app = getApps()[0] ?? initializeApp({
    apiKey: env.VITE_FIREBASE_API_KEY,
    authDomain: env.VITE_FIREBASE_AUTH_DOMAIN,
    projectId: env.VITE_FIREBASE_PROJECT_ID,
    appId: env.VITE_FIREBASE_APP_ID,
  });
  await addDoc(collection(getFirestore(app), 'waitlist'), { ...e, createdAt: serverTimestamp() });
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
