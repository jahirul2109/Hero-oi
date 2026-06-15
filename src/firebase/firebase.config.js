// Import the functions you need from the SDKs you need
import { getAuth } from "firebase/auth";
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBQ6DtDPppu5T_LQAWaPYxkyeziaEtB0J0",
  authDomain: "hero-ui-io.firebaseapp.com",
  projectId: "hero-ui-io",
  storageBucket: "hero-ui-io.firebasestorage.app",
  messagingSenderId: "748014968626",
  appId: "1:748014968626:web:f4fa593b49065a5ef3c12b"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth (app)
export {auth}