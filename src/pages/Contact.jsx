import { useState } from "react";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db, isFirebaseConfigured } from "../firebase/firebase";
import { useToast } from "../components/Toast";
import usePageTitle from "../hooks/usePageTitle";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Contact() {
  usePageTitle("Contact");
  const showToast = useToast();
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);

  const sendMessage = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const values = {
      name: String(data.get("name") || "").trim(),
      email: String(data.get("email") || "").trim(),
      subject: String(data.get("subject") || "").trim(),
      message: String(data.get("message") || "").trim()
    };
    const nextErrors = {};

    if (values.name.length < 2 || values.name.length > 120) nextErrors.name = "Name must be between 2 and 120 characters.";
    if (values.email.length < 5 || values.email.length > 200 || !emailPattern.test(values.email)) nextErrors.email = "Please enter a valid email address.";
    if (values.subject.length < 2 || values.subject.length > 200) nextErrors.subject = "Subject must be between 2 and 200 characters.";
    if (values.message.length < 10 || values.message.length > 5000) nextErrors.message = "Message must be between 10 and 5000 characters.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    if (!isFirebaseConfigured()) {
      showToast("Firebase is not configured. Please check the project settings.", true);
      return;
    }

    setSending(true);
    try {
      await addDoc(collection(db, "messages"), {
        ...values,
        read: false,
        createdAt: serverTimestamp()
      });
      form.reset();
      setErrors({});
      showToast("Message sent successfully!");
    } catch (error) {
      console.error("Firestore send failed:", error);
      showToast("Unable to send right now. Please try again later.", true);
    } finally {
      setSending(false);
    }
  };

  const field = (name, label, type, placeholder) => (
    <label htmlFor={`contact${name}`} key={name}>{label}
      {type === "textarea" ? (
        <textarea id={`contact${name}`} name={name.toLowerCase()} rows="5" placeholder={placeholder} aria-invalid={Boolean(errors[name.toLowerCase()])} aria-describedby={errors[name.toLowerCase()] ? `contact${name}Error` : undefined} />
      ) : (
        <input id={`contact${name}`} name={name.toLowerCase()} type={type} placeholder={placeholder} aria-invalid={Boolean(errors[name.toLowerCase()])} aria-describedby={errors[name.toLowerCase()] ? `contact${name}Error` : undefined} />
      )}
      <small className="error" id={`contact${name}Error`}>{errors[name.toLowerCase()]}</small>
    </label>
  );

  return (
    <section className="page section">
      <div className="contact-layout">
        <div className="contact-info">
          <p className="small-title">Get In Touch</p>
          <h2>contact me</h2>
          <a href="mailto:mohamedabdelrhman9876@amail.com">✉ mohamedabdelrhman9876@amail.com</a>
          <a href="tel:+250795969567">☎ +250 795969567</a>
          <a href="/dashboard" aria-label="Location">⌖ Rwanda</a>
          <p className="contact-note">Messages sent here are securely stored in Cloud Firestore and delivered directly to the dashboard inbox.</p>
        </div>
        <form className="contact-form" onSubmit={sendMessage} noValidate>
          {field("Name", "Name", "text", "Your name")}
          {field("Email", "Email", "email", "Your email")}
          {field("Subject", "Subject", "text", "Subject")}
          {field("Message", "Message", "textarea", "Your message")}
          <button className="btn btn-primary" type="submit" disabled={sending}>
            {sending ? <><i className="fas fa-spinner fa-spin"></i> Sending...</> : "Send message ↗"}
          </button>
        </form>
      </div>
    </section>
  );
}
