import { useEffect, useState } from "react";
import { portfolioData } from "../data/portfolioData";

function LoadingScreen() {
  const [fading, setFading] = useState(false);
  const [done, setDone] = useState(false);

  const title = portfolioData.loading?.title || "MY PROFILE";
  const credit = portfolioData.loading?.credit || "Designed by Prathamesh";

  useEffect(() => {
    const fadeTimer = setTimeout(() => setFading(true), 1600);
    const removeTimer = setTimeout(() => setDone(true), 2000);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
    };
  }, []);

  if (done) return null;

  return (
    <div className={`loading-screen ${fading ? "fade-out" : ""}`}>
      <div className="loading-content">
        <i className="fa-solid fa-laptop-code loading-main-icon"></i>
        <h1 className="loading-title">{title}</h1>

        <div className="loading-sub-icons">
          <i className="fa-brands fa-github"></i>
          <i className="fa-solid fa-code"></i>
          <i className="fa-solid fa-user"></i>
        </div>

        <p className="loading-credit">{credit}</p>
      </div>
    </div>
  );
}

export default LoadingScreen;