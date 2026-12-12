import { portfolioData } from "../data/portfolioData";

function Experience() {
  const { experienceSection } = portfolioData;

  return (
    <section className="experience" id="experience">
      <p className="section-label">{experienceSection.label}</p>
      <h1>{experienceSection.title}</h1>
      <hr />
      <p className="experience-subtitle">{experienceSection.subtitle}</p>

      <div className="timeline">
        {experienceSection.items.map((item, index) => (
          <div
            className={`timeline-item ${item.active ? "is-active" : ""}`}
            key={index}
          >
            <div className="timeline-date">{item.date}</div>

            <div className="timeline-marker">
              <span className="timeline-dot"></span>
              <span className="timeline-line"></span>
            </div>

            <div className="timeline-content">
              <h3>
                {item.title}
                {item.company ? (
                  <span className="timeline-company"> · {item.company}</span>
                ) : null}
              </h3>
              <p>{item.description}</p>

              <div className="timeline-tags">
                {item.tags.map((tag) => (
                  <span className="skill-tag" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Experience;