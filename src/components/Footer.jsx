import { navLinks, personalInfo } from '../data/portfolioData';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-inner">
          <a href="#home" className="footer-logo">
            {personalInfo.name[0]}
          </a>

          <div className="footer-links">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </div>

          <span className="footer-copy">
            &copy; {new Date().getFullYear()} {personalInfo.name} {personalInfo.lastName}
          </span>
        </div>
      </div>
    </footer>
  );
}
