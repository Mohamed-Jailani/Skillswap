import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDNkReP3ctl0zp8oIzj4pt3UU8fe7ysBU8",
  authDomain: "skillswap-c9411.firebaseapp.com",
  projectId: "skillswap-c9411",
  storageBucket: "skillswap-c9411.firebasestorage.app",
  messagingSenderId: "510456463306",
  appId: "1:510456463306:web:6b4b6db0bb7f2e0ea69933"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const storage = getStorage(app);
export const db = getFirestore(app);