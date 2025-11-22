import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyA_4xSTJ9AqtxvwqXdLBEUQBmKEVJ3sN7w",
  authDomain: "realtimechat-54e03.firebaseapp.com",
  projectId: "realtimechat-54e03",
  storageBucket: "realtimechat-54e03.firebasestorage.app",
  messagingSenderId: "663510842506",
  appId: "1:663510842506:web:cba1c2c52002ac37d50173",
  measurementId: "G-MKRJBJ74RB"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();
export const db = getFirestore(app);
