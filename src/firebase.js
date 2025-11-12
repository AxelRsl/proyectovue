import { initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCHXdUwEcnGeRMl169rV_r5Ob53cGr-cbE",
  authDomain: "proyectovue-tareas.firebaseapp.com",
  projectId: "proyectovue-tareas",
  storageBucket: "proyectovue-tareas.firebasestorage.app",
  messagingSenderId: "697301834702",
  appId: "1:697301834702:web:e829231821e33256de299f"
}

// Initialize Firebase
const app = initializeApp(firebaseConfig)

// Inicializar Firestore
const db = getFirestore(app)

export { db }
