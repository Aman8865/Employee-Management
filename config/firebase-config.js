// // Import the functions you need from the SDKs you need
// import { initializeApp } from "firebase/app";
// // TODO: Add SDKs for Firebase products that you want to use
// // https://firebase.google.com/docs/web/setup#available-libraries

// // Your web app's Firebase configuration
// const firebaseConfig = {
//   apiKey: "AIzaSyAL7g8SQNhdP5z__CyBByUonmQbl-WM3zY",
//   authDomain: "emsproject-13.firebaseapp.com",
//   projectId: "emsproject-13",
//   storageBucket: "emsproject-13.firebasestorage.app",
//   messagingSenderId: "771059372096",
//   appId: "1:771059372096:web:a9d8fc57792ad0b2ed8fa5"
// };

// // Initialize Firebase
// export const app = initializeApp(firebaseConfig);


// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
   apiKey: "AIzaSyAL7g8SQNhdP5z__CyBByUonmQbl-WM3zY",
  authDomain: "emsproject-13.firebaseapp.com",
  projectId: "emsproject-13",
  storageBucket: "emsproject-13.firebasestorage.app",
  messagingSenderId: "771059372096",
  appId: "1:771059372096:web:a9d8fc57792ad0b2ed8fa5"
    
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);

// we are connecting our application to database
export const db = getFirestore(app)