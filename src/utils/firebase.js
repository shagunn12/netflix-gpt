// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: "AIzaSyD8__JgGGjvF21AmSXQCMndpYry76b33_A",
    authDomain: "netflixgpt-5b4c1.firebaseapp.com",
    projectId: "netflixgpt-5b4c1",
    storageBucket: "netflixgpt-5b4c1.firebasestorage.app",
    messagingSenderId: "793652737517",
    appId: "1:793652737517:web:5354318cbd79f1c40123e4",
    measurementId: "G-4HHQ11QKR8"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth();