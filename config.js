import { initializeApp, getApps } from 'firebase/app'

/**
 * Firebase configuration.
 *
 * Copy `.env.example` to `.env.local` (or `.env`) and fill in the values from
 * your Firebase project console (Project settings → General → Your apps → SDK
 * setup). When the config is missing or incomplete, the app runs in OFFLINE MODE:
 * it uses the local fallback data in src/data and the admin dashboard is disabled.
 */
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID,
  // Comma-separated list of owner UIDs / emails allowed into /admin.
  adminEmails: import.meta.env.VITE_ADMIN_EMAILS,
}

function isConfigured(config) {
  return Boolean(config.apiKey && config.projectId && config.appId)
}

export const isFirebaseConfigured = isConfigured(firebaseConfig)

export const adminEmails = String(firebaseConfig.adminEmails ?? '')
  .split(',')
  .map((e) => e.trim().toLowerCase())
  .filter(Boolean)

/** Lazily create a single Firebase app instance (or `null` when unconfigured). */
let cachedApp = null
export function getFirebaseApp() {
  if (!isFirebaseConfigured) return null
  if (!cachedApp) {
    cachedApp = getApps().length ? getApps()[0] : initializeApp(firebaseConfig)
  }
  return cachedApp
}

export default firebaseConfig