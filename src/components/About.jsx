import { portfolioData } from "../data/portfolioData";
import HangingIdCard from "./HangingIdCard";

function About() {
  const { about } = portfolioData;
  const repeatedSkills = [...about.skillsMarquee, ...about.skillsMarquee];

  return (
    <section className="about" id="about">
      <p className="section-label">{about.label}</p>
      <div className="title">
        <h1>{about.headingLine1}</h1>
        <h1>{about.headingLine2}</h1>
      </div>
      <div className="hrrr">
        <hr />
      </div>

      <div className="about-container">
        <div className="info-about">
          <div className="about-info">
            {about.paragraphs.map((text, index) => (
              <p key={index}>{text}</p>
            ))}
          </div>
        </div>

        <HangingIdCard image={about.image} alt="About me" />
      </div>

      <div className="skills-slider">
        <div className="skills-track">
          {repeatedSkills.map((skill, index) => (
            <div
              className="skill-marquee-item"
              key={`${skill.name}-${index}`}
              title={skill.name}
            >
              <i className={skill.icon}></i>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default About;