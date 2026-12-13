import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import campusCourtyard from '../../assets/campus_pics/4.jpg';
import { pastEvents } from '../../data/eventArchive.js';
import './HeroSection.css';

const HeroWaveCanvas = lazy(() => import('./HeroWaveCanvas.jsx'));

function shouldEnableWebGL() {
  if (typeof window === 'undefined') return false;
  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const saveData = Boolean(navigator.connection?.saveData);
  return !reducedMotion && !saveData;
}

const proofPoints = [
  { value: `${pastEvents.length} Event Recaps`, label: 'Lectures, strategy & ideation' },
  { value: 'Technical Hackathon', label: '48 hours to build a prototype' },
  { value: 'SURGE Engine', label: 'Mentors, MVPs & investor access' },
];

export default function HeroSection() {
  const heroRef = useRef(null);
  const [enableCanvas, setEnableCanvas] = useState(shouldEnableWebGL);
  const [canvasReady, setCanvasReady] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    const connection = navigator.connection;

    function syncMotionPreference() {
      const allowed = shouldEnableWebGL();
      setEnableCanvas(allowed);
      if (!allowed) setCanvasReady(false);
    }

    reducedMotion?.addEventListener?.('change', syncMotionPreference);
    connection?.addEventListener?.('change', syncMotionPreference);
    return () => {
      reducedMotion?.removeEventListener?.('change', syncMotionPreference);
      connection?.removeEventListener?.('change', syncMotionPreference);
    };
  }, []);

  const handleReady = useCallback(() => setCanvasReady(true), []);
  const handleFallback = useCallback(() => {
    setEnableCanvas(false);
    setCanvasReady(false);
  }, []);

  return (
    <section
      ref={heroRef}
      className={`home-hero${canvasReady ? ' home-hero--webgl-ready' : ''}`}
      aria-labelledby="home-title"
    >
      <div className="home-hero__backdrop" aria-hidden="true">
        <svg className="home-hero__static-waves" viewBox="0 0 1440 820" preserveAspectRatio="xMidYMid slice" fill="none">
          <defs>
            <radialGradient id="hero-glow" cx="76%" cy="42%" r="52%">
              <stop offset="0%" stopColor="#2448c7" stopOpacity="0.34" />
              <stop offset="55%" stopColor="#142868" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#070b14" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="hero-brass-glow" cx="78%" cy="54%" r="36%">
              <stop offset="0%" stopColor="#c9a45c" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#070b14" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="hero-silk-cobalt" x1="0%" y1="50%" x2="100%" y2="50%">
              <stop offset="0%" stopColor="#8caaf6" stopOpacity="0" />
              <stop offset="45%" stopColor="#8caaf6" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#8caaf6" stopOpacity="0.06" />
            </linearGradient>
            <linearGradient id="hero-silk-brass" x1="15%" y1="50%" x2="100%" y2="50%">
              <stop offset="0%" stopColor="#c9a45c" stopOpacity="0" />
              <stop offset="55%" stopColor="#c9a45c" stopOpacity="0.24" />
              <stop offset="100%" stopColor="#dec185" stopOpacity="0.08" />
            </linearGradient>
          </defs>
          <rect width="1440" height="820" fill="url(#hero-glow)" />
          <rect width="1440" height="820" fill="url(#hero-brass-glow)" />
          <path d="M-40 580 C 260 500, 500 660, 810 535 C 1070 430, 1255 520, 1480 445" stroke="url(#hero-silk-cobalt)" strokeWidth="1.25" />
          <path d="M-40 622 C 280 542, 520 692, 835 570 C 1090 470, 1265 552, 1480 482" stroke="url(#hero-silk-cobalt)" strokeWidth="1.2" />
          <path d="M-40 664 C 300 586, 545 724, 860 606 C 1110 510, 1280 584, 1480 520" stroke="url(#hero-silk-brass)" strokeWidth="1.35" />
          <path d="M-40 706 C 325 632, 570 755, 890 644 C 1135 552, 1295 616, 1480 560" stroke="url(#hero-silk-cobalt)" strokeWidth="1.1" />
          <path d="M-40 748 C 350 678, 595 785, 920 684 C 1160 595, 1310 650, 1480 600" stroke="url(#hero-silk-cobalt)" strokeOpacity="0.7" strokeWidth="1" />
        </svg>
      </div>

      {enableCanvas && (
        <Suspense fallback={null}>
          <HeroWaveCanvas hostRef={heroRef} onReady={handleReady} onFallback={handleFallback} />
        </Suspense>
      )}

      <div className="home-hero__vignette" aria-hidden="true" />

      <div className="container home-hero__inner">
        <div className="home-hero__copy">
          <h1 id="home-title" className="home-hero__title">
            <span>Build, pitch and</span>{' '}<span>meet founders.</span>
          </h1>
          <p className="home-hero__intro">
            Explore IIT Palakkad’s student entrepreneurship events, from founder lectures to hands-on challenges.
          </p>
          <div className="home-hero__actions">
            <Link className="button button--primary" to="/events">
              Explore events <span aria-hidden="true">→</span>
            </Link>
            <Link className="button home-hero__team" to="/team">
              Meet the team
            </Link>
          </div>
          <dl className="home-hero__proof">
            {proofPoints.map(({ value, label }) => (
              <div key={value} className="home-hero__proof-item">
                <dt>{value}</dt>
                <dd>{label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <aside className="home-hero__anchor" aria-label="IIT Palakkad campus and SURGE hub">
          <p className="home-hero__anchor-label">Campus &amp; Incubator</p>
          <div className="home-hero__anchor-frame">
            <img
              src={campusCourtyard}
              alt="IIT Palakkad campus courtyard and central monument beneath open clouds"
              width="640"
              height="380"
              decoding="async"
            />
          </div>
          <div className="home-hero__anchor-meta">
            <span>Nila &amp; Sahyadri Campuses</span>
            <Link className="text-link home-hero__anchor-link" to="/about">
              SURGE hub <span aria-hidden="true">→</span>
            </Link>
          </div>
        </aside>
      </div>
    </section>
  );
}
