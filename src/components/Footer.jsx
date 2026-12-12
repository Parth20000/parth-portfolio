import { portfolioData } from "../data/portfolioData";

function Footer() {
  const { footer, navLinks, contact } = portfolioData;

  return (
    <footer className="footer">
      <div className="footer-container">
        <h2 className="footer-logo">{footer.logo}</h2>

        <ul className="footer-links">
          {navLinks.map((item) => (
            <li key={item.id}>
              <a href={`#${item.id}`}>{item.label}</a>
            </li>
          ))}
        </ul>

        <div className="footer-social">
          {contact.socials.map((social) => (
            <a
              key={social.name}
              href={social.url}
              target="_blank"
              rel="noreferrer"
              aria-label={social.name}
            >
              <i className={social.icon}></i>
            </a>
          ))}
        </div>

        <p className="footer-copy">{footer.copyright}</p>
      </div>
    </footer>
  );
}

export default Footer;