import { useState } from "react";
import { portfolioData } from "../data/portfolioData";

function Navbar() {
  const [activeId, setActiveId] = useState("home");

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
              <i className={item.icon}></i>
              <a
                href={`#${item.id}`}
                onClick={(e) => handleNavClick(e, item.id)}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}

export default Navbar;