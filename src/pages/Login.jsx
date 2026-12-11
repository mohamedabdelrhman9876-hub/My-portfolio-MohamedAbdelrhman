import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup
} from "firebase/auth";
import { auth } from "../firebase/firebase";
import AuthCard from "../components/AuthCard";
import { useToast } from "../components/Toast";
import usePageTitle from "../hooks/usePageTitle";
import { checkFirebase, emailPattern, firebaseMessage, googleProvider, rememberOwner } from "../auth/helpers";

export default function Login() {
  usePageTitle("Login");
  const showToast = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const [values, setValues] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const change = (event) => {
    setValues((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const login = async (event) => {
    event.preventDefault();
    const email = values.email.trim();
    const nextErrors = {};
    if (!email) nextErrors.email = "Please enter your email address.";
    else if (!emailPattern.test(email)) nextErrors.email = "Please enter a valid email address.";
    if (!values.password) nextErrors.password = "Please enter your password.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length || !checkFirebase(showToast)) return;

    setSubmitting(true);
    try {
      const credential = await signInWithEmailAndPassword(auth, email, values.password);
      rememberOwner(credential.user.uid);
      navigate(location.state?.from?.pathname || "/dashboard", { replace: true });
    } catch (error) {
      console.error("Firebase login failed:", error);
      showToast(firebaseMessage(error, "Login failed. Please check your email and password."), true);
    } finally {
      setSubmitting(false);
    }
  };

  const googleLogin = async () => {
    if (!checkFirebase(showToast)) return;
    try {
      const result = await signInWithPopup(auth, googleProvider);
      rememberOwner(result.user.uid);
      navigate("/dashboard", { replace: true });
    } catch (error) {
      console.error("Google login failed:", error);
      showToast(firebaseMessage(error, "Unable to sign in with Google right now."), true);
    }
  };

  const resetPassword = async (event) => {
    event.preventDefault();
    const email = values.email.trim();
    if (!email || !emailPattern.test(email)) {
      setErrors((current) => ({ ...current, email: "Enter a valid email address first." }));
      showToast("Enter your email first to reset the password.", true);
      return;
    }
    if (!checkFirebase(showToast)) return;
    try {
      await sendPasswordResetEmail(auth, email);
      showToast("Password reset email sent successfully.");
    } catch (error) {
      console.error("Password reset failed:", error);
      showToast(firebaseMessage(error, "Failed to send reset email."), true);
    }
  };

  return (
    <AuthCard>
      <p className="small-title">Welcome Back!</p>
      <h2>Login to your account</h2>
      <p>Continue your journey</p>
      <form onSubmit={login} noValidate>
        <label htmlFor="loginEmail">✉ Email address
          <input id="loginEmail" name="email" type="email" placeholder="Enter your email" value={values.email} onChange={change} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "loginEmailError" : undefined} />
          <small className="error" id="loginEmailError">{errors.email}</small>
        </label>
        <label htmlFor="loginPassword">🔒 Password
          <input id="loginPassword" name="password" type="password" placeholder="Enter your password" value={values.password} onChange={change} aria-invalid={Boolean(errors.password)} aria-describedby={errors.password ? "loginPasswordError" : undefined} />
          <small className="error" id="loginPasswordError">{errors.password}</small>
        </label>
        <div className="auth-options">
          <a href="#" onClick={resetPassword} aria-label="Forgot password?"><i className="fas fa-question-circle"></i></a>
        </div>
        <button type="button" className="btn btn-outline full" onClick={googleLogin}>Continue with Google</button>
        <button className="btn btn-primary full" type="submit" disabled={submitting}>{submitting ? "Logging in..." : "Login →"}</button>
      </form>
      <p>Don't have an account? <Link to="/register" aria-label="Sign up">Sign up</Link></p>
    </AuthCard>
  );
}
