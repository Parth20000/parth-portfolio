import { useEffect, useState } from "react";
import { portfolioData } from "../data/portfolioData";

function Home() {
  const { hero, socials } = portfolioData;
  const words = hero.roles;

  const [wordIndex, setWordIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = words[wordIndex];
    let timeout;

    if (!isDeleting && charIndex < currentWord.length) {
      timeout = setTimeout(() => setCharIndex((prev) => prev + 1), 100);
    } else if (isDeleting && charIndex > 0) {
      timeout = setTimeout(() => setCharIndex((prev) => prev - 1), 50);
    } else if (!isDeleting && charIndex === currentWord.length) {
      timeout = setTimeout(() => setIsDeleting(true), 1000);
    } else {
      timeout = setTimeout(() => {
        setIsDeleting(false);
        setWordIndex((prev) => (prev + 1) % words.length);
      }, 400);
    }

    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, wordIndex, words]);

  const scrollToContact = () => {
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      window.scrollTo({ top: contactEl.offsetTop - 80, behavior: "smooth" });
    }
  };

  return (
    <section className="home" id="home">
      <p className="home-p">
        <span className="home-s">• </span>
        {hero.badge}
      </p>

      <div className="home-container">
        <div className="home-section">
          <div className="info-home">
            <h1>{hero.greeting}</h1>
            <h3>
              {words[wordIndex].substring(0, charIndex)}
              <span className="cursor">|</span>
            </h3>

            <p className="info-p">{hero.bio}</p>

            <div className="info-p2">
              <p>
                <i className="fa-solid fa-location-dot"></i> {hero.location}
              </p>
              <p>
                <i className="fa-solid fa-briefcase"></i> {hero.availability}
              </p>
            </div>

            <div className="btnn">
              <button className="btn-home1" onClick={scrollToContact}>
                <i className="fa-solid fa-arrow-right"></i> Hire Me
              </button>
              <a className="btn-home2" href={hero.cvLink} download>
                <i className="fa-solid fa-download"></i> Download CV
              </a>
            </div>

            <div className="hhr">
              <hr />
            </div>

            <div className="follow">
              <p className="followw">Follow me:</p>
              <ul>
                {socials.map((social) => (
                  <li key={social.name}>
                    <a
                      href={social.url}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={social.name}
                    >
                      <i className={social.icon}></i>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <img className="home-img" src={hero.image} alt={hero.greeting} />
      </div>
    </section>
  );
}

export default Home;