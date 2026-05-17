import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__inner">
          {/* Brand + tagline */}
          <div className="footer__left">
            <Link to="/" className="footer__brand">
              Iqbal<span>.dev</span>
            </Link>
            <p className="footer__line">
              Karachi, Pakistan<br />
            </p>
          </div>

          {/* Quick links */}
          <nav className="footer__nav" aria-label="Footer navigation">
            <span className="footer__col-label">Pages</span>
            {['About', 'Skills', 'Projects', 'Education', 'Experience', 'Contact'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="footer__link"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector(`#${item.toLowerCase()}`)?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                {item}
              </a>
            ))}
          </nav>

          {/* Socials */}
          <div className="footer__socials">
            <span className="footer__col-label">Reach me</span>
            <a href="https://github.com/its-iqbal" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href="https://www.linkedin.com/in/muhammad-iqbal-84679a34b/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href="mailto:imiqbal7070@gmail.com">Email</a>
          </div>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container">
          <span>© {year} Muhammad Iqbal</span>
          <span>Karachi, Pakistan</span>
        </div>
      </div>
    </footer>
  );
}
