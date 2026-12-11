import { useState } from "react";
import { htmlCssImage, javascriptImage } from "../assets/images";
import { useToast } from "./Toast";

const articles = [
  {
    image: javascriptImage,
    alt: "JavaScript article",
    title: "How I Started Learning JavaScript",
    excerpt: "My journey from zero to building real projects with JavaScript.",
    url: "https://mohamedcoding.blogspot.com/2026/07/homework_0800651697.html"
  },
  {
    image: htmlCssImage,
    alt: "HTML and CSS article",
    title: "HTML & CSS Basics for Beginners",
    excerpt: "A simple guide to understanding the basics of HTML and CSS.",
    url: "https://mohamedcoding.blogspot.com/2026/08/doctype-html-html-lang-en-head-meta_01264652640.html"
  }
];

export function BlogArticleGrid() {
  return (
    <div className="blog-grid">
      {articles.map((article) => (
        <article className="blog-card" key={article.title}>
          <img src={article.image} alt={article.alt} />
          <div>
            <h3>{article.title}</h3>
            <p>{article.excerpt}</p>
            <a href={article.url} target="_blank" rel="noopener noreferrer" className="read-more">Read More ↗</a>
          </div>
        </article>
      ))}
    </div>
  );
}

export function BlogSubscribeForm({ idPrefix }) {
  const showToast = useToast();
  const [email, setEmail] = useState("");

  const subscribe = (event) => {
    event.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      showToast("Please enter a valid email address.", true);
      return;
    }
    showToast("Thanks! You are subscribed successfully.");
    setEmail("");
  };

  return (
    <div className="subscribe-box">
      <div>
        <strong>✉ Stay Updated</strong>
        <p>Subscribe to get the latest articles and tutorials delivered to your inbox.</p>
      </div>
      <form onSubmit={subscribe}>
        <label className="visually-hidden" htmlFor={idPrefix}>Your email address</label>
        <input id={idPrefix} type="email" placeholder="Your email address" value={email} onChange={(event) => setEmail(event.target.value)} required />
        <button className="mini-btn" type="submit">Subscribe</button>
      </form>
    </div>
  );
}
