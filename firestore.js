import {
  getFirestore,
  collection,
  doc,
  getDocs,
  getDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  query,
  orderBy,
  onSnapshot,
  serverTimestamp,
} from 'firebase/firestore'
import { getFirebaseApp } from './config'
import { defaultProfile, defaultSkills } from '../data/profileData'
import { defaultProjects } from '../data/projectsData'

const app = getFirebaseApp()

/** Cloud Firestore instance, or `null` when Firebase is not configured. */
export const db = app ? getFirestore(app) : null

function requireDb() {
  if (!db) throw new Error('Firestore is not configured. Add your keys to .env.local.')
  return db
}

/* -------------------------------------------------------------------------- */
/* Public reads (with offline fallback so the UI always has content)           */
/* -------------------------------------------------------------------------- */

/** Fetch the single profile document, falling back to defaults. */
export async function fetchProfile() {
  if (!db) return defaultProfile
  const ref = doc(db, 'profile', 'main')
  const snap = await getDoc(ref)
  if (!snap.exists()) return defaultProfile
  return { id: snap.id, ...defaultProfile, ...snap.data() }
}

/** Fetch all skills, sorted by `order`. Falls back to defaults. */
export async function fetchSkills() {
  if (!db) return defaultSkills
  const snap = await getDocs(query(collection(db, 'skills'), orderBy('order', 'asc')))
  if (snap.empty) return defaultSkills
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }))
}

/** Fetch all projects, sorted by `order`. Falls back to defaults. */
export async function fetchProjects() {
  if (!db) return defaultProjects
  const snap = await getDocs(query(collection(db, 'projects'), orderBy('order', 'asc')))
  if (snap.empty) return defaultProjects
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }))
}

/** Fetch a single project by id. */
export async function fetchProjectById(id) {
  if (!db) return defaultProjects.find((p) => p.id === id) ?? null
  const ref = doc(db, 'projects', id)
  const snap = await getDoc(ref)
  if (!snap.exists()) return null
  return { id: snap.id, ...snap.data() }
}

/* -------------------------------------------------------------------------- */
/* Admin writes (owner only — enforced by Firestore security rules)           */
/* -------------------------------------------------------------------------- */

function withTimestamps(data) {
  return { ...data, updatedAt: serverTimestamp() }
}

/** Create a project. Returns the new document id. */
export async function createProject(data) {
  const db = requireDb()
  const ref = doc(collection(db, 'projects'))
  await setDoc(ref, {
    ...withTimestamps(data),
    createdAt: serverTimestamp(),
    order: data.order ?? 99,
  })
  return ref.id
}

/** Update an existing project. */
export async function updateProject(id, data) {
  const db = requireDb()
  await updateDoc(doc(db, 'projects', id), withTimestamps(data))
}

/** Delete a project. */
export async function deleteProject(id) {
  const db = requireDb()
  await deleteDoc(doc(db, 'projects', id))
}

/** Create a skill. */
export async function createSkill(data) {
  const db = requireDb()
  const ref = doc(collection(db, 'skills'))
  await setDoc(ref, { ...data, order: data.order ?? 99 })
  return ref.id
}

/** Update an existing skill. */
export async function updateSkill(id, data) {
  const db = requireDb()
  await updateDoc(doc(db, 'skills', id), data)
}

/** Delete a skill. */
export async function deleteSkill(id) {
  const db = requireDb()
  await deleteDoc(doc(db, 'skills', id))
}

/** Update the profile document (name, bio, socials, stats, etc.). */
export async function updateProfile(data) {
  const db = requireDb()
  await setDoc(doc(db, 'profile', 'main'), withTimestamps(data), { merge: true })
}

/* -------------------------------------------------------------------------- */
/* Contact messages                                                           */
/* -------------------------------------------------------------------------- */

/** Save a contact message. Public writes are allowed by security rules. */
export async function submitMessage(data) {
  const db = requireDb()
  const ref = doc(collection(db, 'messages'))
  try {
    await setDoc(ref, { ...data, read: false, createdAt: serverTimestamp() })
    console.log('submitMessage: Successfully saved message', ref.id)
    return ref.id
  } catch (err) {
    console.error('submitMessage: Error saving message:', err)
    throw err
  }
}

/** Subscribe to messages in real time (owner inbox). Returns unsubscribe. */
export function subscribeToMessages(callback, onError) {
  if (!db) {
    callback([])
    return () => {}
  }
  const q = query(collection(db, 'messages'), orderBy('createdAt', 'desc'))
  return onSnapshot(q, (snap) => callback(snap.docs.map((d) => ({ id: d.id, ...d.data() }))), onError)
}

/** Mark a message as read / unread. */
export async function setMessageRead(id, read) {
  const db = requireDb()
  await updateDoc(doc(db, 'messages', id), { read })
}

/** Delete a message. */
export async function deleteMessage(id) {
  const db = requireDb()
  await deleteDoc(doc(db, 'messages', id))
}