import { getAnalytics, isSupported } from "firebase/analytics";
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBR-JTMjrf66e9vcemzdd38b5X-EzN4uZE",
  authDomain: "portfolio-39211.firebaseapp.com",
  projectId: "portfolio-39211",
  storageBucket: "portfolio-39211.firebasestorage.app",
  messagingSenderId: "14539122818",
  appId: "1:14539122818:web:fc6b4ff1439259de362c9b",
  measurementId: "G-X3D098DF36"
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const OWNER_UID = "YOUR_OWNER_UID";

export const analyticsReady = isSupported().then((supported) => {
  if (supported) return getAnalytics(app);
  return null;
});

export function isFirebaseConfigured() {
  return Boolean(
    firebaseConfig.apiKey &&
    firebaseConfig.authDomain &&
    firebaseConfig.projectId &&
    firebaseConfig.appId &&
    firebaseConfig.apiKey !== "YOUR_API_KEY"
  );
}

export function getOwnerUid() {
  try {
    return localStorage.getItem("portfolioOwnerUid") || OWNER_UID;
  } catch {
    return OWNER_UID;
  }
}
