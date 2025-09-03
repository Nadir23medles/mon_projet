// Import the functions you need from the SDKs you need
import { initializeApp, getApp, getApps } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  projectId: "dermochic",
  appId: "1:1053508110908:web:0eb7ec7ea1da75c3bf9139",
  storageBucket: "dermochic.firebasestorage.app",
  apiKey: "AIzaSyAlnnxgBtKH_gB-YEtyrbh6CKtfb0TW1ww",
  authDomain: "dermochic.firebaseapp.com",
  measurementId: "",
  messagingSenderId: "1053508110908"
};


// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
const db = getFirestore(app);

export { app, auth, db };
