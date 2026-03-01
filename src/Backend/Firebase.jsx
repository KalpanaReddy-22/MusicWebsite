// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// !import all the services that you want
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyD7x_XpKR3vSREcjMW44Yk3LvUf8PJfDn0",
  authDomain: "majorproject186-c6395.firebaseapp.com",
  projectId: "majorproject186-c6395",
  storageBucket: "majorproject186-c6395.firebasestorage.app",
  messagingSenderId: "987057652777",
  appId: "1:987057652777:web:a4582bae0ef544a18c0838"
};

// Initialize Firebase
const firebaseApp = initializeApp(firebaseConfig);

export let __AUTH = getAuth(firebaseApp)
export let __DB = getFirestore(firebaseApp)