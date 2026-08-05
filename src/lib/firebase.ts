import { initializeApp, getApps } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBwOAZy0koMQbZtx_CT71YcyBaPqIXNf2g",
  authDomain: "sb0-clean.firebaseapp.com",
  projectId: "sb0-clean",
  storageBucket: "sb0-clean.firebasestorage.app",
  messagingSenderId: "739288601992",
  appId: "1:739288601992:web:94b3c463e4e48189bd963d",
};

// Initialize Firebase (prevent double-init in dev)
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];

export const db = getFirestore(app);
export const auth = getAuth(app);
export default app;
