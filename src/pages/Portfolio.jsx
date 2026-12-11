import { calculatorImage, orderListImage, trainingImage, travelImage } from "../assets/images";
import SectionHeading from "../components/SectionHeading";
import usePageTitle from "../hooks/usePageTitle";

const projects = [
  {
    image: calculatorImage,
    alt: "Calculator project",
    title: "A Calculator",
    description: "A responsive calculator built with HTML, CSS and JavaScript.",
    url: "https://mohamedabdelrhman9876-hub.github.io/calculator/"
  },
  {
    image: orderListImage,
    alt: "Online order list project",
    title: "Online Order List",
    description: "A small online order interface with a clean and responsive layout.",
    url: "https://mohamedabdelrhman9876-hub.github.io/product-list-with-cart-main/"
  },
  {
    image: travelImage,
    alt: "Travel landing page project",
    title: "Travel Landing Page",
    description: "A modern landing page concept focused on visual presentation.",
    url: "https://www.figma.com/design/enPdy93JWT0ECHrujAKhAi/Untitled?node-id=0-1&t=ZxIAYJf5D1jVyYxO-1"
  },
  {
    image: trainingImage,
    alt: "Digital tech training project",
    title: "Digital Tech Training",
    description: "A promotional interface for a digital technology training idea.",
    url: "https://www.figma.com/design/DcRr90MGQBacQb7iFH07PT/Untitled?t=ZxIAYJf5D1jVyYxO-1"
  }
];

export default function Portfolio() {
  usePageTitle("Projects");
  return (
    <section className="page section projects-section">
      <SectionHeading eyebrow="My Work" title="projects" />
      <div className="projects-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.title}>
            <a href={project.url} target="_blank" rel="noopener noreferrer" aria-label={project.alt} className="project-image-link">
              <img src={project.image} alt={project.alt} />
            </a>
            <div className="project-content">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="card-actions">
                <a href={project.url} target="_blank" rel="noopener noreferrer" className="mini-btn" aria-label={`${project.title} live demo`}><i className="fas fa-external-link-alt"></i> Live Demo</a>
                <a href={project.url} target="_blank" rel="noopener noreferrer" className="mini-btn dark" aria-label={`${project.title} link`}><i className="fab fa-github"></i></a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
