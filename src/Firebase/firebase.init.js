// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyA_gIqk4AjvkajnIjlZIGl7Miy_kznTpfU",
  authDomain: "coffee-server-app-e8ea7.firebaseapp.com",
  projectId: "coffee-server-app-e8ea7",
  storageBucket: "coffee-server-app-e8ea7.firebasestorage.app",
  messagingSenderId: "242847226884",
  appId: "1:242847226884:web:994e5450071bceda906951",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);
