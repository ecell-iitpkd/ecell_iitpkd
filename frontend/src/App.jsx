import { lazy, Suspense, useLayoutEffect, useRef } from 'react';
import { Link, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Navbar from './components/layout/Navbar.jsx';
import Footer from './components/layout/Footer.jsx';
import Home from './pages/home/Home.jsx';
import About from './pages/about/About.jsx';

const AllEvents = lazy(() => import('./pages/events/AllEvents.jsx'));
const EventDetail = lazy(() => import('./pages/events/EventDetail.jsx'));
const Team = lazy(() => import('./pages/team/Team.jsx'));
const Contacts = lazy(() => import('./pages/contact/Contacts.jsx'));

const siteName = 'E-Cell IIT Palakkad';
const pageNames = { '/': '', '/about': 'About', '/events': 'Events', '/team': 'Team', '/contact': 'Contact' };

function EventsAlias() {
  const { search, hash } = useLocation();
  return <Navigate to={{ pathname: '/events', search, hash }} replace />;
}

function NotFound() {
  return (
    <section className="container not-found">
      <h1>Page not found</h1>
      <p>Choose one of these pages to continue exploring E-Cell.</p>
      <div className="not-found__actions">
        <Link className="button button--primary" to="/">Back to home</Link>
        <Link className="text-link" to="/events">Explore events</Link>
      </div>
    </section>
  );
}

function App() {
  const { pathname, hash, key } = useLocation();
  const main = useRef(null);
  const previous = useRef(null);

  useLayoutEffect(() => {
    const route = pathname.toLowerCase().replace(/\/$/, '') || '/';
    if (route === '/allevents') return;

    const name = pageNames[route] ?? (route.startsWith('/events/') ? 'Events' : 'Page not found');
    document.title = name ? `${name} | ${siteName}` : siteName;

    if (route === '/' && hash === '#about') {
      const about = document.getElementById('about');
      about?.focus({ preventScroll: true });
      about?.scrollIntoView();
    } else if (previous.current?.route !== route || previous.current?.hash !== hash) {
      window.scrollTo(0, 0);
      if (previous.current) main.current?.focus({ preventScroll: true });
    }

    previous.current = { route, hash };
  }, [pathname, hash, key]);

  function skipToContent(event) {
    event.preventDefault();
    main.current?.focus({ preventScroll: true });
    main.current?.scrollIntoView();
  }

  return (
    <>
      <a className="skip-link button button--primary" href="#main-content" onClick={skipToContent}>Skip to content</a>
      <Navbar />
      <main id="main-content" className="site-main" ref={main} tabIndex={-1}>
        <Suspense fallback={<p className="container page-loading" role="status">Loading page…</p>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About standalone />} />
            <Route path="/events" element={<AllEvents />} />
            <Route path="/events/:slug" element={<EventDetail />} />
            <Route path="/allevents" element={<EventsAlias />} />
            <Route path="/team" element={<Team />} />
            <Route path="/contact" element={<Contacts />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </>
  );
}

export default App;
