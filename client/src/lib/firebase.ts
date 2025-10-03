import { initializeApp, getApps, type FirebaseApp } from "firebase/app";
import { getAuth, type Auth, browserSessionPersistence, setPersistence } from "firebase/auth";
import { getFirestore, type Firestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_GOOGLE_API_KEY || "",
  authDomain: "gcashtrack.firebaseapp.com",
  projectId: "gcashtrack",
  storageBucket: "gcashtrack.firebasestorage.app",
  messagingSenderId: "1089386131247",
  appId: "1:1089386131247:web:201d17e56cc3857e16fbda",
};

let app: FirebaseApp | undefined;
let auth: Auth;
let db: Firestore;

try {
  const existingApps = getApps();
  if (existingApps.length > 0) {
    app = existingApps[0];
  } else {
    app = initializeApp(firebaseConfig);
  }
  auth = getAuth(app);
  
  setPersistence(auth, browserSessionPersistence).catch((error) => {
    console.error("Error setting persistence:", error);
  });
  
  db = getFirestore(app);
} catch (error) {
  console.error("Firebase initialization error:", error);
  throw error;
}

export { auth, db };
