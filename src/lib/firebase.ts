// Import the functions you need from the SDKs you need
import { initializeApp, getApps, getApp } from "firebase/app";
import { getDatabase } from "firebase/database";

// Your web app's Firebase configuration
const firebaseConfig = {
  "projectId": "studio-1342299517-5c822",
  "appId": "1:239763677963:web:1589ebd7c4215840faf80e",
  "storageBucket": "studio-1342299517-5c822.firebasestorage.app",
  "apiKey": "AIzaSyBie1-svAHOItwVIOUd38-_owibCaoC0Zs",
  "authDomain": "studio-1342299517-5c822.firebaseapp.com",
  "measurementId": "",
  "messagingSenderId": "239763677963",
  "databaseURL": "https://studio-1342299517-5c822-default-rtdb.asia-southeast1.firebasedatabase.app"
};


// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const db = getDatabase(app);

export { app, db };
