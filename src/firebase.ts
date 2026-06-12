// src/firebase.ts

import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyC484hzkscr-CsPCTihUjszWsVPNAXUVd0",
  authDomain: "digisaloon-86247.firebaseapp.com",
  projectId: "digisaloon-86247",
  storageBucket: "digisaloon-86247.firebasestorage.app",
  messagingSenderId: "45835310581",
  appId: "1:45835310581:web:b0cab133f9c19ea0303cbc",
  measurementId: "G-EG5XN4FGQT"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);

if (typeof window !== "undefined") {
  getAnalytics(app);
}