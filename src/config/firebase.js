import { getApps, initializeApp } from 'firebase/app'
import { initializeAppCheck, ReCaptchaV3Provider } from 'firebase/app-check'
import { connectFirestoreEmulator, getFirestore } from 'firebase/firestore/lite'

function configureFirestore() {
  const env = import.meta.env
  const emulator = env.DEV && env.VITE_FIRESTORE_EMULATOR === 'true'
  const config = emulator ? { projectId: 'demo-portfolio' } : {
    apiKey: env.VITE_FIREBASE_API_KEY?.trim(),
    projectId: env.VITE_FIREBASE_PROJECT_ID?.trim(),
    appId: env.VITE_FIREBASE_APP_ID?.trim(),
  }
  if (!emulator && !Object.values(config).every(Boolean)) return null

  const existing = getApps().find(app => app.name === 'portfolio-reviews')
  if (existing) return getFirestore(existing)

  const app = initializeApp(config, 'portfolio-reviews')
  const siteKey = env.VITE_FIREBASE_APPCHECK_SITE_KEY?.trim()
  if (siteKey && !emulator) {
    initializeAppCheck(app, {
      provider: new ReCaptchaV3Provider(siteKey),
      isTokenAutoRefreshEnabled: true,
    })
  }
  const db = getFirestore(app)
  if (emulator) connectFirestoreEmulator(db, '127.0.0.1', 8080)
  return db
}

export const firestore = configureFirestore()
