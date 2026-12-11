import { GoogleAuthProvider } from "firebase/auth";
import { getOwnerUid, isFirebaseConfigured } from "../firebase/firebase";

export const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: "select_account" });

export function firebaseMessage(error, fallback) {
  const messages = {
    "auth/email-already-in-use": "An account already exists with this email address.",
    "auth/invalid-credential": "The email or password is incorrect.",
    "auth/invalid-email": "Please enter a valid email address.",
    "auth/weak-password": "Choose a stronger password with at least 6 characters.",
    "auth/popup-closed-by-user": "Google sign in was cancelled.",
    "auth/popup-blocked": "Your browser blocked the sign-in popup. Please allow popups and try again.",
    "auth/too-many-requests": "Too many attempts. Please wait a moment and try again."
  };
  return messages[error?.code] || error?.message || fallback;
}

export function checkFirebase(showToast) {
  if (!isFirebaseConfigured()) {
    showToast("Firebase is not configured. Please check the project settings.", true);
    return false;
  }
  return true;
}

export function rememberOwner(uid, always = false) {
  const ownerUid = getOwnerUid();
  if (always || ownerUid === "YOUR_OWNER_UID" || ownerUid === "DEMO_OWNER_UID") {
    localStorage.setItem("portfolioOwnerUid", uid);
  }
}
