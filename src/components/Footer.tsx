import { Link } from 'react-router-dom';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { PORTFOLIO } from '../data/portfolio';
import './Footer.css';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div>
            <p className="footer__statement">
              Let’s build something <em>enduring</em> together.
            </p>
            <Link to="/contact" className="btn btn--primary">
              Start a conversation
              <ArrowUpRight size={16} strokeWidth={1.75} />
            </Link>
          </div>

          <div>
            <h3 className="footer__col-title">Navigation</h3>
            <ul className="footer__list">
              <li><Link className="footer__link" to="/">Home</Link></li>
              <li><Link className="footer__link" to="/work">Selected Work</Link></li>
              <li><Link className="footer__link" to="/about">About Studio</Link></li>
              <li><Link className="footer__link" to="/journal">Journal</Link></li>
              <li><Link className="footer__link" to="/contact">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="footer__col-title">Connect</h3>
            <ul className="footer__list">
              {PORTFOLIO.socials.map((social) => (
                <li key={social.label}>
                  <a
                    className="footer__link"
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {social.label}
                    <ArrowUpRight size={13} strokeWidth={1.6} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="footer__col-title">Studio</h3>
            <ul className="footer__list">
              <li className="footer__link">{PORTFOLIO.brand.location}</li>
              <li>
                <a className="footer__link" href={`mailto:${PORTFOLIO.brand.email}`}>
                  {PORTFOLIO.brand.email}
                </a>
              </li>
              <li className="footer__link muted">{PORTFOLIO.brand.availability}</li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <span>
            © {PORTFOLIO.brand.copyrightYear} {PORTFOLIO.brand.name} — MIT Open Source Template
          </span>
          <button type="button" className="footer__top-btn" onClick={scrollToTop}>
            Back to top
            <ArrowUp size={13} strokeWidth={1.6} />
          </button>
        </div>
      </div>
    </footer>
  );
}
