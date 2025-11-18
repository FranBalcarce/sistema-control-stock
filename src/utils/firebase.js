import { initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || 'AIzaSyDEWzGCfcgWmAr7Jje94C46rAo_-iB8b7Q',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || 'sistema-control-stock-7525c.firebaseapp.com',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || 'sistema-control-stock-7525c',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || 'sistema-control-stock-7525c.firebasestorage.app',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '1022401980892',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || '1:1022401980892:web:b96677def4e99c6dfe4719',
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || 'G-8HVKLY78B0'
}

const app = initializeApp(firebaseConfig)
export const db = getFirestore(app)


