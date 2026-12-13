import { Link } from 'react-router-dom';
import ecellLogo from '../../assets/branding/ecell-logo.png';
import instagram from '../../assets/icons/instagram.svg';
import linkedin from '../../assets/icons/linkedin.svg';
import x from '../../assets/icons/x.svg';
import youtube from '../../assets/icons/youtube.svg';
import { pastEvents } from '../../data/eventArchive.js';
import { eventPath } from '../../data/events.js';
import { campusAddress, contactEmail } from '../../pages/contact/contactDetails.js';
import './Footer.css';

const socialLinks = [
  { label: 'Instagram', icon: instagram, url: 'https://www.instagram.com/ecell_iitpkd' },
  { label: 'LinkedIn', icon: linkedin, url: 'https://www.linkedin.com/company/ecell-iitpkd/' },
  { label: 'X', icon: x, url: 'https://x.com/E_Cell_IITPKD' },
  { label: 'YouTube', icon: youtube, url: 'https://www.youtube.com/channel/UCMBYD5neK0bhsYHuios9KPw' },
];

const exploreLinks = [
  { label: 'Home', to: '/' },
  { label: 'About & SURGE', to: '/about' },
  { label: 'Events', to: '/events' },
  { label: 'Team', to: '/team' },
  { label: 'Contact', to: '/contact' },
];

const eventLinks = [
  ...pastEvents.map((event) => ({ label: event.title, to: eventPath(event) })),
  { label: 'All events', to: '/events' },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__cta">
          <div>
            <p className="section-kicker">Build with E-Cell</p>
            <p className="site-footer__cta-title">Have an early idea or want to partner on an event?</p>
          </div>
          <div className="site-footer__cta-actions">
            <Link className="button button--primary" to="/contact">Get in touch <span aria-hidden="true">→</span></Link>
            <Link className="button" to="/events">Browse programmes</Link>
          </div>
        </div>

        <div className="site-footer__grid">
          <div className="site-footer__about">
            <Link to="/" className="site-footer__brand">
              <img src={ecellLogo} alt="" width="40" height="40" />
              <span>E-Cell IIT Palakkad</span>
            </Link>
            <p className="site-footer__summary">
              Fostering student entrepreneurship at IIT Palakkad through SURGE, founder lectures, and hands-on challenges.
            </p>
            <ul className="site-footer__social" aria-label="Social media">
              {socialLinks.map(({ label, icon, url }) => (
                <li key={label}>
                  <a href={url} aria-label={label} target="_blank" rel="noopener noreferrer">
                    <img src={icon} alt="" width="18" height="18" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Footer navigation">
            <h2 className="site-footer__heading">Explore</h2>
            <ul className="site-footer__links">
              {exploreLinks.map(({ label, to }) => (
                <li key={label}><Link to={to}>{label}</Link></li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Event links">
            <h2 className="site-footer__heading">Events</h2>
            <ul className="site-footer__links">
              {eventLinks.map(({ label, to }) => (
                <li key={label}><Link to={to}>{label}</Link></li>
              ))}
            </ul>
          </nav>

          <section aria-labelledby="footer-contact-heading" className="site-footer__contact">
            <h2 className="site-footer__heading" id="footer-contact-heading">Campus &amp; Inbox</h2>
            <address>
              {campusAddress.map(line => <span key={line}>{line}</span>)}
              <a className="site-footer__mail" href={`mailto:${contactEmail}`}>{contactEmail}</a>
            </address>
          </section>
        </div>

        <div className="site-footer__bottom">
          <p>© {new Date().getFullYear()} Entrepreneurship Cell, IIT Palakkad</p>
          <p>Nila &amp; Sahyadri Campuses · Kerala</p>
        </div>
      </div>
    </footer>
  );
}
