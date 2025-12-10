// src/firebase.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyC0oC8te1gfmJQb80BCb1KTbpYQkE32efw",
  authDomain: "id-generator-with-qr.firebaseapp.com",
  projectId: "id-generator-with-qr",
  storageBucket: "id-generator-with-qr.appspot.com", // ✅ fix: wrong domain earlier
  messagingSenderId: "665827761025",
  appId: "1:665827761025:web:182bb3f26a70d7ea392680",
  measurementId: "G-VJDHJRN41G",
};

export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
