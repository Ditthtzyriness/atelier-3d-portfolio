import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { PORTFOLIO } from '../data/portfolio';
import { useTheme } from '../context/ThemeContext';
import { EDITORIAL_EASE } from './MotionPrimitives';
import './Navbar.css';

const NAV_ITEMS = [
  { label: 'Work', to: '/work' },
  { label: 'About', to: '/about' },
  { label: 'Journal', to: '/journal' },
  { label: 'Contact', to: '/contact' },
];

function useLiveClock(timezone: string) {
  const [time, setTime] = useState('');

  useEffect(() => {
    const update = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-GB', {
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
          timeZone: timezone,
        }).format(new Date());
        setTime(formatted);
      } catch {
        setTime('--:--');
      }
    };
    update();
    const timer = window.setInterval(update, 30000);
    return () => window.clearInterval(timer);
  }, [timezone]);

  return time;
}

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const clock = useLiveClock(PORTFOLIO.brand.timezone);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <>
      <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
        <div className="container navbar__inner">
          <Link to="/" className="navbar__brand" aria-label={`${PORTFOLIO.brand.name} home`}>
            <span className="navbar__mark" aria-hidden="true">
              {PORTFOLIO.brand.monogram}
            </span>
            <span>{PORTFOLIO.brand.name}</span>
          </Link>

          <nav className="navbar__nav" aria-label="Primary">
            {NAV_ITEMS.map((item) => {
              const isActive =
                location.pathname === item.to ||
                (item.to === '/work' && location.pathname.startsWith('/work/'));
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={`navbar__link ${isActive ? 'navbar__link--active' : ''}`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      className="navbar__link-underline"
                      transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                    />
                  )}
                </NavLink>
              );
            })}
          </nav>

          <div className="navbar__actions">
            {clock && (
              <span className="navbar__clock" aria-label="Studio local time">
                JKT {clock}
              </span>
            )}
            <button
              type="button"
              id="theme-toggle-btn"
              className="navbar__theme-btn"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              title={`Switch to ${theme === 'dark' ? 'Studio Paper light' : 'Obsidian dark'} theme`}
            >
              {theme === 'dark' ? <Sun size={16} strokeWidth={1.6} /> : <Moon size={16} strokeWidth={1.6} />}
            </button>
            <button
              type="button"
              id="mobile-menu-open-btn"
              className="navbar__menu-btn"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
            >
              <Menu size={18} strokeWidth={1.6} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-drawer"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.32, ease: EDITORIAL_EASE }}
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
          >
            <div className="mobile-drawer__top">
              <Link to="/" className="navbar__brand" onClick={() => setMenuOpen(false)}>
                <span className="navbar__mark">{PORTFOLIO.brand.monogram}</span>
                <span>{PORTFOLIO.brand.name}</span>
              </Link>
              <button
                type="button"
                className="navbar__theme-btn"
                onClick={() => setMenuOpen(false)}
                aria-label="Close navigation menu"
              >
                <X size={18} strokeWidth={1.6} />
              </button>
            </div>

            <nav className="mobile-drawer__links" aria-label="Mobile navigation">
              {[{ label: 'Home', to: '/' }, ...NAV_ITEMS].map((item, idx) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="mobile-drawer__link"
                  onClick={() => setMenuOpen(false)}
                >
                  <span className="mobile-drawer__idx">0{idx + 1}</span>
                  <span>{item.label}</span>
                </Link>
              ))}
            </nav>

            <div className="mobile-drawer__footer">
              <span>{PORTFOLIO.brand.location}</span>
              <span>{PORTFOLIO.brand.email}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
