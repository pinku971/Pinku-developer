import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
} from 'firebase/auth'
import { getFirebaseApp, isFirebaseConfigured, adminEmails } from './config'

const app = getFirebaseApp()

/** Firebase Auth instance, or `null` when Firebase is not configured. */
export const auth = app ? getAuth(app) : null

const googleProvider = new GoogleAuthProvider()

/** True when the given user is allowed into the owner dashboard. */
export function isOwner(user) {
  if (!user) return false
  const email = (user.email ?? '').toLowerCase()
  // If no admin list is configured, fall back to the first authenticated user
  // being treated as the owner (convenient for single-owner local setups).
  if (adminEmails.length === 0) return true
  return adminEmails.includes(email)
}

/** Sign in with Google. Resolves to the user or throws a readable error. */
export async function signInWithGoogle() {
  if (!auth) throw new Error('Firebase is not configured. Add your keys to .env.local.')
  const result = await signInWithPopup(auth, googleProvider)
  return result.user
}

/** Email/password sign in. */
export async function signInWithEmail(email, password) {
  if (!auth) throw new Error('Firebase is not configured. Add your keys to .env.local.')
  const result = await signInWithEmailAndPassword(auth, email, password)
  return result.user
}

/** Create a new email/password account (owner setup helper). */
export async function registerWithEmail(email, password) {
  if (!auth) throw new Error('Firebase is not configured. Add your keys to .env.local.')
  const result = await createUserWithEmailAndPassword(auth, email, password)
  return result.user
}

/** Sign the current user out. */
export async function logout() {
  if (!auth) return
  await signOut(auth)
}

/** Subscribe to auth state changes. Returns an unsubscribe function. */
export function subscribeToAuth(callback) {
  if (!auth) {
    callback(null)
    return () => {}
  }
  return onAuthStateChanged(auth, callback)
}

export { isFirebaseConfigured }