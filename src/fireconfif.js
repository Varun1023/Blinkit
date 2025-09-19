
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyCygEN_ZnVsrT4FYi91X0XlB8VO9KDg1bo",
  authDomain: "blinkit-e166a.firebaseapp.com",
  projectId: "blinkit-e166a",
  storageBucket: "blinkit-e166a.firebasestorage.app",
  messagingSenderId: "106544361934",
  appId: "1:106544361934:web:53d4707e517e4c2a753b9f",
  measurementId: "G-9QZFNXHCJZ"
};


export const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);