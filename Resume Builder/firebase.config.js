  // Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.8.0/firebase-app.js";
  import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.8.0/firebase-analytics.js";
 
  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries


  // Your web app's Firebase configuration
  // For Firebase JS SDK v7.20.0 and later, measurementId is optional
  const firebaseConfig = {
    apiKey: "AIzaSyBCxtVtgdWyeiWnXcHXq8j6yPii1SJmfR0",
    authDomain: "femhack-2026.firebaseapp.com",
    projectId: "femhack-2026",
    storageBucket: "femhack-2026.firebasestorage.app",
    messagingSenderId: "491385686245",
    appId: "1:491385686245:web:ed9c1d3bf242c275352c0c",
    measurementId: "G-CMZBFKSS7K"
  };


  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const analytics = getAnalytics(app)