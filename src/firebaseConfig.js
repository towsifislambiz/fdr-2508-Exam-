import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth"; 

const firebaseConfig = {
  apiKey: "AIzaSyCDkzNV0BX-w5QFsywQKcTTLznQmdeekdU",
  authDomain: "exam-8c182.firebaseapp.com",
  projectId: "exam-8c182",
  storageBucket: "exam-8c182.firebasestorage.app",
  messagingSenderId: "231997900849",
  appId: "1:231997900849:web:d24fc740a4572aedb52d10"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Auth Export
export const auth = getAuth(app);