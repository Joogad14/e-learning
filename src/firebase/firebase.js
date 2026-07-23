import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBSRlqje9rqA6Y1psXezx8VtRsjmMpM1a0",
  authDomain: "jmedusphere.firebaseapp.com",
  projectId: "jmedusphere",
  storageBucket: "jmedusphere.firebasestorage.app",
  messagingSenderId: "835008009877",
  appId: "1:835008009877:web:0bc41712437584df85ed9c",
  measurementId: "G-8LF04LR0NZ",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;