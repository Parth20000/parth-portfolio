import { useEffect, useState } from "react";
import { portfolioData } from "../data/portfolioData";

function Navbar() {
  const [activeId, setActiveId] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      // If scrolled to the very bottom, highlight the last nav item (Contact)
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 20
      ) {
        const lastItem = portfolioData.navLinks[portfolioData.navLinks.length - 1];
        setActiveId(lastItem.id);
        return;
      }

      const scrollPos = window.scrollY + 150;

      for (const item of portfolioData.navLinks) {
        const section = document.getElementById(item.id);
        if (section) {
          const top = section.offsetTop;
          const height = section.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveId(item.id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (e, id) => {
    e.preventDefault();
    setActiveId(id);
    const target = document.getElementById(id);
    if (target) {
      window.scrollTo({
        top: target.offsetTop - 80,
        behavior: "smooth",
      });
    }
  };

  return (
    <header className="header-list">
      <div className="div-list">
        <ul className="ul-list">
          {portfolioData.navLinks.map((item) => (
            <li
              key={item.id}
              className={activeId === item.id ? "active" : ""}
            >
              <a
                href={`#${item.id}`}
                onClick={(e) => handleNavClick(e, item.id)}
                aria-label={item.label}
              >
                <i className={item.icon}></i>
                <span className="nav-label">{item.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}

export default Navbar;