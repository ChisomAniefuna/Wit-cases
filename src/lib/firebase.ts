import type { Firestore } from 'firebase/firestore';

/** The shared Firestore handle, loaded only when something needs it. Throws if Firebase is not configured. */
export async function getDb(): Promise<Firestore> {
  const env = import.meta.env;
  if (!env.VITE_FIREBASE_API_KEY || !env.VITE_FIREBASE_PROJECT_ID) throw new Error('Firebase is not configured');
  const [{ initializeApp, getApps }, { getFirestore }] = await Promise.all([import('firebase/app'), import('firebase/firestore')]);
  const app = getApps()[0] ?? initializeApp({
    apiKey: env.VITE_FIREBASE_API_KEY,
    authDomain: env.VITE_FIREBASE_AUTH_DOMAIN,
    projectId: env.VITE_FIREBASE_PROJECT_ID,
    appId: env.VITE_FIREBASE_APP_ID,
  });
  return getFirestore(app);
}
