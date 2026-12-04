/**
 * Firebase (Firestore) – stores appointment requests and contact enquiries.
 *
 * Values come from VITE_FIREBASE_* environment variables (see .env.example).
 * Firebase web config is public by design; access is controlled by the
 * Firestore security rules in /firestore.rules (create-only, no public reads).
 *
 * The SDK is loaded lazily on the first form submission, so it adds nothing
 * to page-load size. Uses the lightweight Firestore Lite (REST) build.
 */
const env = import.meta.env || {};

export const firebaseConfig = {
  apiKey: env.VITE_FIREBASE_API_KEY,
  authDomain: env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: env.VITE_FIREBASE_APP_ID,
  measurementId: env.VITE_FIREBASE_MEASUREMENT_ID,
};

export const firebaseEnabled = () => Boolean(firebaseConfig.apiKey && firebaseConfig.projectId && firebaseConfig.appId);

let dbPromise;
async function getDb() {
  if (!dbPromise) {
    dbPromise = Promise.all([import('firebase/app'), import('firebase/firestore/lite')]).then(([{ initializeApp, getApps }, { getFirestore }]) => {
      const app = getApps()[0] || initializeApp(firebaseConfig);
      return getFirestore(app);
    });
  }
  return dbPromise;
}

/** Adds a document; resolves only after Firestore has stored it. */
export async function addRecord(collectionName, data) {
  const db = await getDb();
  const { collection, addDoc, serverTimestamp } = await import('firebase/firestore/lite');
  const ref = await addDoc(collection(db, collectionName), { ...data, status: 'new', source: 'website', createdAt: serverTimestamp() });
  return { id: ref.id };
}
