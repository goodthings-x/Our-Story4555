import { initializeApp } from "firebase/app";
import { getAuth, setPersistence, browserLocalPersistence } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyAElzh58-y2L4kApvbPaN1BovDvDmXY7lY",
  authDomain: "our-story-app-3aa7e.firebaseapp.com",
  projectId: "our-story-app-3aa7e",
  storageBucket: "our-story-app-3aa7e.firebasestorage.app",
  messagingSenderId: "228719722186",
  appId: "1:228719722186:web:5cc567371256863366fe33"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
setPersistence(auth, browserLocalPersistence).catch(() => {});
export const db = getFirestore(app);
export const storage = getStorage(app);
