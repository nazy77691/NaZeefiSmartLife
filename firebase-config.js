// firebase-config.js

const firebaseConfig = {
  apiKey: "AIzaSyDN_vCQU60fErrKLNdLrIe_ACpQiUAdYic",
  authDomain: "smart-life-3fc7a.firebaseapp.com",
  projectId: "smart-life-3fc7a",
  storageBucket: "smart-life-3fc7a.firebasestorage.app",
  messagingSenderId: "828658338256",
  appId: "1:828658338256:web:5d1a7ed6e0513e277551d5",
  measurementId: "G-GE99DQ9HEX"
};

// Initialize Firebase (idan kana son amfani da services kamar Analytics ko Firestore)
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export default app;