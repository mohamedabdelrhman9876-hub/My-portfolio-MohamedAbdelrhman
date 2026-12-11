import usePageTitle from "../hooks/usePageTitle";
import SectionHeading from "../components/SectionHeading";

const skillGroups = [
  {
    title: "Frontend & Design",
    icon: "fas fa-code",
    skills: [
      ["fa-brands fa-html5", "rgb(194, 1, 37)", "HTML"],
      ["fa-brands fa-css3-alt", "rgb(41, 128, 185)", "CSS"],
      ["fa-brands fa-js", "rgb(247, 223, 30)", "JavaScript"],
      ["fas fa-paint-brush", "rgb(128, 128, 128)", "Design"]
    ]
  },
  {
    title: "Tools & Workflow",
    icon: "fas fa-toolbox",
    skills: [
      ["fas fa-code", null, "VS Code"],
      ["fa-brands fa-git", "rgb(225, 100, 80)", "Git"],
      ["fa-brands fa-github", "#fff", "GitHub"]
    ]
  }
];

export default function Skills() {
  usePageTitle("Skills");
  return (
    <section className="page section skills-page-section">
      <SectionHeading
        eyebrow="Expertise"
        title="My Skills"
        description="Core technologies and tools I use in my web development projects."
      />
      <div className="skills-category-container">
        {skillGroups.map((group) => (
          <section className="skill-category-box" key={group.title}>
            <h3><i className={group.icon}></i> {group.title}</h3>
            <div className="skills-grid-sub">
              {group.skills.map(([icon, color, label]) => (
                <div className="skill-pill" key={label}>
                  <i className={icon} style={color ? { color } : undefined}></i> {label}
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </section>
  );
}
