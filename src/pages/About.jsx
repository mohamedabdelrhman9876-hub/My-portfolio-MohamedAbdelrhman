import { Link } from "react-router-dom";
import { aboutImage } from "../assets/images";
import usePageTitle from "../hooks/usePageTitle";

export default function About() {
  usePageTitle("About");
  return (
    <section className="page section">
      <div className="about-top">
        <div className="about-photo">
          <img src={aboutImage} alt="Mohamed Abdelrhman" />
        </div>
        <div className="about-content">
          <p className="small-title">About Me</p>
          <h2>Who I Am</h2>
          <p>
            I'm Mohamed Abdelrhman, a passionate Frontend Developer with a strong
            interest in building modern, user-friendly and responsive websites.
            I enjoy turning ideas into real projects and continuously learning
            new technologies to improve my skills.
          </p>
          <div className="quick-icons">
            <Link to="/contact" aria-label="Contact">✉</Link>
            <Link to="/portfolio" aria-label="Projects">▣</Link>
          </div>
        </div>
      </div>
      <div className="skills-area">
        <h2>What I Know</h2>
        <div className="skills-grid">
          <div className="skill-card"><div className="skill-icon html-icon"><i className="fa-brands fa-html5" style={{ color: "rgb(194, 1, 37)" }}></i></div><strong>HTML</strong></div>
          <div className="skill-card"><div className="skill-icon css-icon"><i className="fa-brands fa-css3-alt" style={{ color: "rgb(41, 128, 185)" }}></i></div><strong>CSS</strong></div>
          <div className="skill-card"><div className="skill-icon js-icon"><i className="fa-brands fa-js" style={{ color: "rgb(121, 113, 70)" }}></i></div><strong>JavaScript</strong></div>
          <div className="skill-card"><div className="skill-icon git-icon"><i className="fa-brands fa-git" style={{ color: "rgb(225, 100, 80)" }}></i></div><strong>Git</strong></div>
          <div className="skill-card"><div className="skill-icon github-icon"><i className="fa-brands fa-github" style={{ color: "rgb(208, 5, 5)" }}></i></div><strong>GitHub</strong></div>
          <div className="skill-card"><div className="skill-icon design-icon"><i className="fa-brands fa-paint-brush" style={{ color: "rgb(128, 128, 128)" }}></i></div><strong>Design</strong></div>
        </div>
      </div>
    </section>
  );
}
