import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  createUserWithEmailAndPassword,
  signInWithPopup,
  updateProfile
} from "firebase/auth";
import { auth } from "../firebase/firebase";
import AuthCard from "../components/AuthCard";
import { useToast } from "../components/Toast";
import usePageTitle from "../hooks/usePageTitle";
import { checkFirebase, emailPattern, firebaseMessage, googleProvider, rememberOwner } from "../auth/helpers";

export default function Register() {
  usePageTitle("Register");
  const showToast = useToast();
  const navigate = useNavigate();
  const [values, setValues] = useState({ name: "", email: "", password: "", confirm: "" });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const change = (event) => {
    setValues((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const register = async (event) => {
    event.preventDefault();
    const name = values.name.trim();
    const email = values.email.trim();
    const nextErrors = {};
    if (!name) nextErrors.name = "Please enter your full name.";
    if (!email) nextErrors.email = "Please enter your email address.";
    else if (!emailPattern.test(email)) nextErrors.email = "Please enter a valid email address.";
    if (!values.password) nextErrors.password = "Please enter a password.";
    else if (values.password.length < 6) nextErrors.password = "Password must be at least 6 characters long.";
    if (!values.confirm) nextErrors.confirm = "Please confirm your password.";
    else if (values.password !== values.confirm) nextErrors.confirm = "Passwords do not match.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length || !checkFirebase(showToast)) return;

    setSubmitting(true);
    try {
      const credential = await createUserWithEmailAndPassword(auth, email, values.password);
      await updateProfile(credential.user, { displayName: name });
      rememberOwner(credential.user.uid, true);
      navigate("/dashboard", { replace: true });
    } catch (error) {
      console.error("Firebase signup failed:", error);
      showToast(firebaseMessage(error, "Signup failed. Please try again."), true);
    } finally {
      setSubmitting(false);
    }
  };

  const googleRegister = async () => {
    if (!checkFirebase(showToast)) return;
    try {
      const result = await signInWithPopup(auth, googleProvider);
      rememberOwner(result.user.uid);
      navigate("/dashboard", { replace: true });
    } catch (error) {
      console.error("Google signup failed:", error);
      showToast(firebaseMessage(error, "Unable to sign in with Google right now."), true);
    }
  };

  return (
    <AuthCard>
      <p className="small-title">Join Us</p>
      <h2>Create Your Account</h2>
      <p>Join our community and start your journey today</p>
      <form onSubmit={register} noValidate>
        <label htmlFor="signupName">👤 Full name
          <input id="signupName" name="name" type="text" placeholder="Enter your name" value={values.name} onChange={change} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "signupNameError" : undefined} />
          <small className="error" id="signupNameError">{errors.name}</small>
        </label>
        <label htmlFor="signupEmail">✉ Email address
          <input id="signupEmail" name="email" type="email" placeholder="Enter your email" value={values.email} onChange={change} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "signupEmailError" : undefined} />
          <small className="error" id="signupEmailError">{errors.email}</small>
        </label>
        <label htmlFor="signupPassword">🔒 Password
          <input id="signupPassword" name="password" type="password" placeholder="Create a password" value={values.password} onChange={change} aria-invalid={Boolean(errors.password)} aria-describedby={errors.password ? "signupPasswordError" : undefined} />
          <small className="error" id="signupPasswordError">{errors.password}</small>
        </label>
        <label htmlFor="signupConfirm">🔒 Confirm password
          <input id="signupConfirm" name="confirm" type="password" placeholder="Confirm your password" value={values.confirm} onChange={change} aria-invalid={Boolean(errors.confirm)} aria-describedby={errors.confirm ? "signupConfirmError" : undefined} />
          <small className="error" id="signupConfirmError">{errors.confirm}</small>
        </label>
        <button type="button" className="btn btn-outline full" onClick={googleRegister}>Sign up with Google</button>
        <button className="btn btn-primary full" type="submit" disabled={submitting}>{submitting ? "Creating account..." : "Create Account"}</button>
      </form>
      <p>Already have an account? <Link to="/login" aria-label="Login">Login</Link></p>
    </AuthCard>
  );
}
