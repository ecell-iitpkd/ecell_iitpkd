import { Link } from 'react-router-dom';
import EventCard from '../../components/events/EventCard.jsx';
import HeroSection from '../../components/hero/HeroSection.jsx';
import useReveal from '../../components/shared/useReveal.js';
import UserCard from '../../components/team/UserCard.jsx';
import { leadership } from '../../components/team/teamGroups.js';
import { pastEvents } from '../../data/eventArchive.js';
import {
  eventPath,
  formatEventDate,
  getEventEditions,
} from '../../data/events.js';
import About from '../about/About.jsx';
import './Home.css';

function Home() {
  const upcomingEditions = getEventEditions().upcoming;
  const nextEdition = upcomingEditions[0];
  const featured = pastEvents
    .filter(programme => programme.slug !== nextEdition?.programme.slug)
    .map(programme => ({ programme }));
  if (nextEdition) featured.unshift(nextEdition);

  const eventsReveal = useReveal();
  const teamReveal = useReveal();

  return (
    <>
      {upcomingEditions.length > 0 && nextEdition && (
        <div className="home-announcement" role="region" aria-label="Upcoming event announcement">
          <div className="container home-announcement__inner">
            <span className="home-announcement__badge">Upcoming</span>
            <p className="home-announcement__text">
              <strong>{nextEdition.edition.title ?? nextEdition.programme.title}</strong>
              {' · '}
              <time dateTime={nextEdition.edition.startsAt}>
                {formatEventDate(nextEdition.edition.startsAt)}
              </time>
            </p>
            <Link className="text-link home-announcement__link" to={eventPath(nextEdition.programme, nextEdition.edition)}>
              View details <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      )}

      <HeroSection />

      <section className="home-band home-events" aria-labelledby="home-events-heading">
        <div
          ref={eventsReveal.ref}
          data-revealed={String(eventsReveal.revealed)}
          className="container reveal"
        >
          <div className="section-heading">
            <div>
              <p className="section-kicker">Events &amp; Programmes</p>
              <h2 id="home-events-heading">Highlights from our events</h2>
            </div>
            <Link className="text-link" to="/events">
              Browse all events <span aria-hidden="true">→</span>
            </Link>
          </div>
          <div className="home-events__grid">
            {featured.slice(0, 3).map(({ programme, edition }, index) => (
              <EventCard key={programme.slug} programme={programme} edition={edition} index={index} />
            ))}
          </div>
        </div>
      </section>

      <About />

      <section className="home-band home-team" aria-labelledby="home-team-heading">
        <div
          ref={teamReveal.ref}
          data-revealed={String(teamReveal.revealed)}
          className="container reveal"
        >
          <div className="section-heading">
            <div>
              <p className="section-kicker">Leadership</p>
              <h2 id="home-team-heading">Meet the team</h2>
            </div>
            <Link className="text-link" to="/team">View the full team <span aria-hidden="true">→</span></Link>
          </div>
          <div className="home-team__grid">
            {leadership.map(member => <UserCard key={member.name} {...member} />)}
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
