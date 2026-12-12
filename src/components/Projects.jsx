import { portfolioData } from "../data/portfolioData";

function Projects() {
  const { projectsSection } = portfolioData;

  return (
    <section className="project" id="project">
      <p className="section-label">{projectsSection.label}</p>
      <h1>{projectsSection.title}</h1>
      <hr />
      <div className="info-pro">
        <p>{projectsSection.subtitle}</p>
      </div>

      <div className="projects-container">
        {projectsSection.items.map((item, index) => (
          <div className="project-card" key={index}>
            <img src={item.image} alt={item.title} />
            <h3>{item.title}</h3>
            <p>{item.description}</p>

            <div className="skills">
              {item.tags.map((tag) => (
                <span className="skill-tag" key={tag}>
                  {tag}
                </span>
              ))}
            </div>

            <div className="btns">
              <a
                href={item.githubUrl}
                className="btn"
                target="_blank"
                rel="noreferrer"
              >
                <i className="fab fa-github"></i> GitHub
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;