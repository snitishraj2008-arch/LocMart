import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";
import { initializeFirestore } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyC2dTczKlbaLf0bhbVYA-0utRJElOU_xGw",
  authDomain: "locmart-7632c.firebaseapp.com",
  projectId: "locmart-7632c",
  storageBucket: "locmart-7632c.firebasestorage.app",
  messagingSenderId: "108883055137",
  appId: "1:108883055137:web:ab310e2e56684b59974960"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = initializeFirestore(app, {
  experimentalForceLongPolling: true
});