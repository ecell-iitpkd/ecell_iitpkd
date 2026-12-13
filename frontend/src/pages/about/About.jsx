import { Link } from 'react-router-dom';
import campusPhoto from '../../assets/campus_pics/6.jpeg';
import PhotoFrame from '../../components/shared/PhotoFrame.jsx';
import useReveal from '../../components/shared/useReveal.js';
import './About.css';

const surgeSupport = [
  { title: 'Build a Team', description: 'Coders, designers & operators.' },
  { title: 'Get Mentorship', description: 'Faculty, alumni & founders.' },
  { title: 'Develop an MVP', description: 'Shape ideas into prototypes.' },
  { title: 'Pitch Investors', description: 'Direct incubation & showcase.' },
];

export default function About({ standalone = false }) {
  const { ref: revealRef, revealed } = useReveal();

  return (
    <section
      id={standalone ? undefined : 'about'}
      tabIndex={standalone ? undefined : -1}
      className={`about${standalone ? ' about--page' : ''}`}
      aria-labelledby="about-heading"
    >
      {standalone && (
        <header className="container page-heading about__page-heading">
          <p className="section-kicker">Entrepreneurship Cell · IIT Palakkad</p>
          <h1 id="about-heading">About E-Cell &amp; SURGE</h1>
          <p>
            One powerful idea can change the world. Through SURGE, IIT Palakkad students turn early campus concepts into venture-ready startups.
          </p>
        </header>
      )}

      <div
        ref={standalone ? undefined : revealRef}
        data-revealed={standalone ? undefined : String(revealed)}
        className={`container about__layout${standalone ? '' : ' reveal'}`}
      >
        <div className="about__intro">
          {standalone ? (
            <>
              <p className="section-kicker">SURGE Engine</p>
              <h2>Startup Upscaling and Resource Growth Engine</h2>
              <p>
                <strong>SURGE</strong> is E-Cell IIT Palakkad’s structured launchpad for student builders. Whether you start with a lab thesis, a weekend prototype, or a market problem statement, SURGE helps you find complementary co-founders across engineering, design, and operations.
              </p>
              <p>
                Teams work alongside faculty advisors, alumni entrepreneurs, and incubation partners to validate products, ship minimum viable releases, and pitch directly at campus and national showcases.
              </p>
            </>
          ) : (
            <>
              <p className="section-kicker">About E-Cell · SURGE</p>
              <h2 id="about-heading">From dorm-room thesis to venture-ready MVP.</h2>
              <p>
                Through <strong>SURGE</strong> (Startup Upscaling and Resource Growth Engine), IIT Palakkad students connect with builders, mentors, and incubation networks to turn ideas into startups.
              </p>
            </>
          )}

          <ul className="about__bento" role="list">
            {surgeSupport.map(({ title, description }) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{description}</p>
              </li>
            ))}
          </ul>

          {standalone ? (
            <div className="about__actions">
              <Link className="button button--primary" to="/events">Explore events</Link>
              <Link className="text-link" to="/contact">Get in touch <span aria-hidden="true">→</span></Link>
            </div>
          ) : (
            <Link className="text-link" to="/about">More about E-Cell &amp; SURGE <span aria-hidden="true">→</span></Link>
          )}
        </div>

        <PhotoFrame
          src={campusPhoto}
          alt="Dr. A. P. J. Abdul Kalam Block at IIT Palakkad at sunset"
          ratio="16 / 10"
          loading={standalone ? 'eager' : 'lazy'}
        />
      </div>

      {standalone && (
        <section className="container about__vision" aria-labelledby="about-vision-heading">
          <div>
            <p className="section-kicker">Vision &amp; Purpose</p>
            <h2 id="about-vision-heading">Our Vision</h2>
          </div>
          <p>
            The Entrepreneurship Cell of IIT Palakkad envisions building a thriving entrepreneurial ecosystem within the institute. We aspire to empower students to think beyond the ordinary, challenge the status quo, and turn their ideas into ventures that create meaningful impact.
          </p>
        </section>
      )}
    </section>
  );
}
