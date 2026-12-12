import { initializeApp } from 'firebase/app'
import { getFirestore, doc, setDoc, getDoc } from 'firebase/firestore'
import { config } from 'dotenv'
import { resolve } from 'path'

// Load .env.local from project root
config({ path: resolve(process.cwd(), '.env.local') })

// Firebase config from environment variables
const firebaseConfig = {
  apiKey: process.env.VITE_FIREBASE_API_KEY,
  authDomain: process.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: process.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.VITE_FIREBASE_APP_ID,
  measurementId: process.env.VITE_FIREBASE_MEASUREMENT_ID,
}

const adminEmails = (process.env.VITE_ADMIN_EMAILS || '')
  .split(',')
  .map((e) => e.trim().toLowerCase())
  .filter(Boolean)

async function setupFirestore() {
  console.log('🔧 Setting up Firestore...')
  console.log('Project ID:', firebaseConfig.projectId)
  console.log('Admin emails:', adminEmails)

  if (!firebaseConfig.apiKey || !firebaseConfig.projectId) {
    console.error('❌ Missing Firebase configuration. Check your .env.local file.')
    process.exit(1)
  }

  if (adminEmails.length === 0) {
    console.error('❌ No admin emails configured. Set VITE_ADMIN_EMAILS in .env.local')
    process.exit(1)
  }

  const app = initializeApp(firebaseConfig)
  const db = getFirestore(app)

  // Create or update config/admin document
  const adminRef = doc(db, 'config', 'admin')
  const adminSnap = await getDoc(adminRef)

  if (adminSnap.exists()) {
    console.log('📄 config/admin document already exists:', adminSnap.data())
    const currentEmails = adminSnap.data().emails || []
    const newEmails = [...new Set([...currentEmails, ...adminEmails])]
    if (JSON.stringify(currentEmails.sort()) !== JSON.stringify(newEmails.sort())) {
      await setDoc(adminRef, { emails: newEmails }, { merge: true })
      console.log('✅ Updated admin emails:', newEmails)
    } else {
      console.log('✅ Admin emails already up to date')
    }
  } else {
    await setDoc(adminRef, { emails: adminEmails })
    console.log('✅ Created config/admin document with emails:', adminEmails)
  }

  // Verify the document was created
  const verifySnap = await getDoc(adminRef)
  if (verifySnap.exists()) {
    console.log('✅ Verification successful. Firestore is ready!')
    console.log('Admin config:', verifySnap.data())
  } else {
    console.error('❌ Failed to verify config/admin document')
    process.exit(1)
  }
}

setupFirestore().catch((err) => {
  console.error('❌ Setup failed:', err)
  process.exit(1)
})