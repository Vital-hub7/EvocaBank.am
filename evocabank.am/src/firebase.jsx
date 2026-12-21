import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCM-JDrTP4izN8bzWgkZBzfXqJ4yPC6Z5E",
  authDomain: "evocabank-bea62.firebaseapp.com",
  projectId: "evocabank-bea62",
  storageBucket: "evocabank-bea62.firebasestorage.app",
  messagingSenderId: "164320487294",
  appId: "1:164320487294:web:462cbdee38443fe651352f"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);

export default app;