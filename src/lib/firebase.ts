import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDOL887dC3uEpzO0udShVLgfjNdDhW6jSo",
  authDomain: "megaofertas-d544c.firebaseapp.com",
  projectId: "megaofertas-d544c",
  storageBucket: "megaofertas-d544c.firebasestorage.app",
  messagingSenderId: "556542614788",
  appId: "1:556542614788:web:3a0c09a3ab4a76bb6cc451",
  measurementId: "G-W2QTDQNYJC"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);