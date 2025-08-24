// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore"
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBkjkT4PUgPuYL0FQbl9NKJGEznpySewnQ",
  authDomain: "buybusy-ii-fe821.firebaseapp.com",
  projectId: "buybusy-ii-fe821",
  storageBucket: "buybusy-ii-fe821.firebasestorage.app",
  messagingSenderId: "486808442675",
  appId: "1:486808442675:web:46641b2469e2a6e00bd046"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
