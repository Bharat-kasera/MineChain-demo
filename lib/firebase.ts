import { initializeApp, getApps } from 'firebase/app';
import { getDatabase } from 'firebase/database';

const firebaseConfig = {
  apiKey: "AIzaSyAgACH1Gycijk74XuIDXUsQrO8XTl5NL5o",
  authDomain: "minechain-de54e.firebaseapp.com",
  databaseURL: "https://minechain-de54e-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "minechain-de54e",
  storageBucket: "minechain-de54e.firebasestorage.app",
  messagingSenderId: "630791859754",
  appId: "1:630791859754:web:3a51730c7d63396276dd53",
  measurementId: "G-VK554N1L3S"
};

// Initialize Firebase
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];
const database = getDatabase(app);

export { app, database };

