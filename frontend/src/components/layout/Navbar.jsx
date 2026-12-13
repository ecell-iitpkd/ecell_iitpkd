import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import ecellLogo from '../../assets/branding/ecell-logo.png';
import './Navbar.css';

const navLinks = [
  { to: '/events', label: 'Events' },
  { to: '/team', label: 'Team' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const { pathname, hash, key } = useLocation();
  const [openAt, setOpenAt] = useState(null);
  const toggle = useRef(null);
  const menuOpen = openAt !== null && openAt === key;

  useEffect(() => {
    if (openAt !== null && openAt !== key) setOpenAt(null);
  }, [key, openAt]);

  useEffect(() => {
    if (!menuOpen) return;

    function dismissMenu(event) {
      if (event.key !== 'Escape') return;
      event.preventDefault();
      setOpenAt(null);
      toggle.current?.focus();
    }

    document.addEventListener('keydown', dismissMenu);
    return () => document.removeEventListener('keydown', dismissMenu);
  }, [menuOpen]);

  function selectLink() {
    if (!menuOpen) return;
    setOpenAt(null);
    toggle.current?.focus({ preventScroll: true });
  }

  return (
    <>
      <header className="site-header">
        <div className="container site-header__inner">
          <Link to="/" className="site-header__brand" onClick={selectLink}>
            <img src={ecellLogo} alt="" width="38" height="38" />
            <span>E-Cell IIT Palakkad</span>
          </Link>
          <button
            type="button"
            ref={toggle}
            className="site-header__toggle"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-controls="site-navigation"
            aria-expanded={menuOpen}
            onClick={() => setOpenAt(menuOpen ? null : key)}
          >
            <span className="site-header__menu-icon" aria-hidden="true"><span /></span>
          </button>
          <nav id="site-navigation" className="site-header__nav" aria-label="Main navigation" data-open={menuOpen}>
            <ul>
              <li>
                <Link to="/#about" aria-current={pathname === '/' && hash === '#about' ? 'location' : undefined} onClick={selectLink}>About</Link>
              </li>
              {navLinks.map(({ to, label }) => (
                <li key={to}><NavLink to={to} onClick={selectLink}>{label}</NavLink></li>
              ))}
              <li className="site-header__pill-item">
                <NavLink to="/about" className="site-header__pill" onClick={selectLink}>SURGE Engine</NavLink>
              </li>
            </ul>
          </nav>
        </div>
      </header>
      {menuOpen && (
        <div className="site-header__backdrop" aria-hidden="true" onClick={selectLink} />
      )}
    </>
  );
}
