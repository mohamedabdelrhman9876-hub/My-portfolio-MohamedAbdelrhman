import { Link } from "react-router-dom";
import { heroImage } from "../assets/images";
import usePageTitle from "../hooks/usePageTitle";

export default function Home() {
  usePageTitle("Portfolio");
  return (
    <section className="page hero">
      <div className="hero-grid"></div>
      <div className="hero-inner">
        <div className="hero-text">
          <p className="small-title">Hello,</p>
          <h1>Mohamed Abdelrhman</h1>
          <h2>And I'm a <span>Frontend Developer</span></h2>
          <p className="description">
            I build modern and responsive websites using HTML, CSS and JavaScript.
            I turn ideas into beautiful and functional web experiences.
          </p>
          <div className="hero-buttons">
            <Link to="/portfolio" className="btn btn-primary">View Projects</Link>
            <Link to="/contact" className="btn btn-outline">Contact Me</Link>
          </div>
          <div className="social-links">
            <a href="https://github.com/mohamedabdelrhman9876-hub" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><i className="fab fa-github"></i></a>
            <a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><i className="fab fa-linkedin-in"></i></a>
            <a href="https://x.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter / X"><i className="fab fa-x-twitter"></i></a>
            <a href="https://www.facebook.com/share/1JM7uPxY1c/" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><i className="fab fa-facebook-f"></i></a>
          </div>
        </div>
        <div className="hero-image-wrap">
          <div className="image-frame"></div>
          <img src={heroImage} alt="Mohamed Abdelrhman profile photo" className="hero-image" />
        </div>
      </div>
    </section>
  );
}
