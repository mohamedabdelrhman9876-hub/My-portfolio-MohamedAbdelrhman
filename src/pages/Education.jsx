import usePageTitle from "../hooks/usePageTitle";
import SectionHeading from "../components/SectionHeading";

export default function Education() {
  usePageTitle("Education");
  return (
    <section className="page section education-section">
      <SectionHeading
        eyebrow="Learning Journey"
        title="Education & Learning Path"
        description="My continuous learning journey in frontend development and web technologies."
      />
      <div className="education-timeline">
        <article className="education-card">
          <div className="edu-icon"><i className="fas fa-graduation-cap"></i></div>
          <div className="edu-content">
            <span className="edu-date">Present / Ongoing</span>
            <h3>Frontend Development Learning Path</h3>
            <h4>Self-Taught &amp; Practice</h4>
            <p>Currently learning and practicing HTML, CSS, JavaScript (building fundamental concepts), along with Git, GitHub, and basic Design principles by building small personal projects.</p>
            <div className="edu-tags">
              {["HTML", "CSS", "JavaScript", "Git", "GitHub", "Design"].map((tag) => <span key={tag}>{tag}</span>)}
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
