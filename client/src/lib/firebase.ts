import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDwYSVHBksbuwBLl3x3BVhxWc3zxANqcgk",
  authDomain: "gcashtrack.firebaseapp.com",
  projectId: "gcashtrack",
  storageBucket: "gcashtrack.firebasestorage.app",
  messagingSenderId: "1089386131247",
  appId: "1:1089386131247:web:201d17e56cc3857e16fbda",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
