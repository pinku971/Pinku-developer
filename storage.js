import { getStorage, ref, uploadBytes, getDownloadURL, deleteObject } from 'firebase/storage'
import { getFirebaseApp } from './config'

const app = getFirebaseApp()

/** Firebase Storage instance, or `null` when Firebase is not configured. */
export const storage = app ? getStorage(app) : null

/**
 * Upload a File to Storage at `path` and return its public download URL.
 * Throws a readable error when Firebase is not configured.
 */
export async function uploadFile(file, path) {
  if (!storage) throw new Error('Firebase Storage is not configured. Add your keys to .env.local.')
  const storageRef = ref(storage, path)
  await uploadBytes(storageRef, file)
  return getDownloadURL(storageRef)
}

/** Upload a project thumbnail / gallery image. */
export function uploadProjectImage(file, projectId) {
  const ext = file.name?.split('.').pop() || 'jpg'
  const safeId = `${projectId}-${Date.now()}`
  return uploadFile(file, `projects/${safeId}.${ext}`)
}

/** Upload the resume PDF. */
export function uploadResume(file) {
  return uploadFile(file, `resume/resume.pdf`)
}

/** Remove a file from Storage by its path. */
export async function removeFile(path) {
  if (!storage) return
  await deleteObject(ref(storage, path))
}