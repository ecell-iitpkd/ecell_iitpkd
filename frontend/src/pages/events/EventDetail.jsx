import { Link, useParams, useSearchParams } from 'react-router-dom';
import EventGallery from '../../components/events/EventGallery.jsx';
import { LectureDetails, LecturePoster } from '../../components/events/LectureDetails.jsx';
import PhotoFrame from '../../components/shared/PhotoFrame.jsx';
import {
  editionLabels,
  eventPath,
  formatEventDate,
  formatEventDay,
  formatEventTime,
  getProgrammeEditions,
  getProgrammeGraphic,
  programmes,
} from '../../data/events.js';
import './EventDetail.css';

const detailImageSizes = '(min-width: 1376px) 615px, (min-width: 960px) 47vw, 90vw';

function EventFacts({ event, format }) {
  const { startsAt, endsAt, venue, eligibility, status, registrationDeadline, registrationOpen, registrationUrl } = event;
  const sameDay = startsAt && endsAt && formatEventDay(startsAt) === formatEventDay(endsAt);

  return (
    <section className="event-facts" aria-labelledby="event-facts-heading">
      <h2 id="event-facts-heading">Event details</h2>
      <dl>
        {sameDay ? (
          <>
            <div>
              <dt>Date</dt>
              <dd><time dateTime={startsAt}>{formatEventDay(startsAt)}</time></dd>
            </div>
            <div>
              <dt>Time</dt>
              <dd>
                <time dateTime={startsAt}>{formatEventTime(startsAt)}</time>
                {' – '}
                <time dateTime={endsAt}>{formatEventTime(endsAt)}</time> IST
              </dd>
            </div>
          </>
        ) : startsAt && (
          <div>
            <dt>Starts</dt>
            <dd><time dateTime={startsAt}>{formatEventDate(startsAt)}</time></dd>
          </div>
        )}
        {endsAt && !sameDay && (
          <div>
            <dt>Ends</dt>
            <dd><time dateTime={endsAt}>{formatEventDate(endsAt)}</time></dd>
          </div>
        )}
        {venue && <div><dt>Venue</dt><dd>{venue}</dd></div>}
        {eligibility && <div><dt>Audience</dt><dd>{eligibility}</dd></div>}
        {format && <div><dt>Format</dt><dd>{format}</dd></div>}
        {registrationDeadline && (
          <div>
            <dt>Registration deadline</dt>
            <dd><time dateTime={registrationDeadline}>{formatEventDate(registrationDeadline)}</time></dd>
          </div>
        )}
      </dl>
      {registrationOpen && (
        <a className="button button--primary" href={registrationUrl}>Register for this event</a>
      )}
      {!registrationOpen && status && status !== 'past' && (
        <p>{registrationUrl ? 'Registration is closed.' : 'Registration information has yet to be announced.'}</p>
      )}
    </section>
  );
}

export default function EventDetail() {
  const { slug } = useParams();
  const [searchParams] = useSearchParams();
  const programme = programmes.find((item) => item.slug === slug);
  const editions = programme ? getProgrammeEditions(programme) : [];
  const editionSlug = searchParams.get('edition');
  const edition = editionSlug === null ? undefined : editions.find((item) => item.slug === editionSlug);

  if (!programme || (editionSlug !== null && !edition)) {
    return (
      <section className="container event-detail">
        <div className="page-heading">
          <h1>{programme ? 'Event edition not found' : 'Programme not found'}</h1>
          <p>Browse the catalogue to find E-Cell programmes and announced events.</p>
        </div>
        <Link className="text-link event-detail__back" to="/events"><span aria-hidden="true">←</span> Back to events</Link>
      </section>
    );
  }

  const event = edition ?? programme;
  const title = edition?.title ?? programme.title;
  const format = edition?.format ?? programme.format;
  const { gallery, lecture, status } = event;
  const photo = edition?.photo ?? programme.photo;
  const programmeIndex = programmes.findIndex((item) => item.slug === programme.slug);
  const graphicMeta = getProgrammeGraphic(programme, programmeIndex, format);
  const backPath = status ? `/events?view=${status === 'past' ? 'past' : 'upcoming'}` : '/events';
  const sortedEditions = editions.sort((first, second) => {
    if (first.status === 'past' && second.status === 'past') return second.startTime - first.startTime;
    if (first.status === 'past') return 1;
    if (second.status === 'past') return -1;
    return first.startTime - second.startTime;
  });

  return (
    <article className="container event-detail">
      <Link className="text-link event-detail__back" to={backPath}><span aria-hidden="true">←</span> Back to events</Link>

      <div className={lecture ? 'event-detail__layout event-detail__layout--lecture' : 'event-detail__layout'}>
        <div className="event-detail__body">
          <header className="page-heading event-detail__heading">
            {lecture && <p className="event-detail__status">{lecture.seriesLabel}</p>}
            {!lecture && status && (
              <p className="event-detail__status">
                {editionLabels[status]}{format && ` · ${format}`}
              </p>
            )}
            <h1>{title}</h1>
            {lecture && <p className="event-detail__subtitle">{lecture.subtitle}</p>}
            <p>{edition?.description ?? programme.description}</p>
          </header>

          {!edition && event.recap && <p className="event-detail__recap">{event.recap}</p>}
          {(edition || event.startsAt || event.venue || event.eligibility) && (
            <EventFacts event={event} format={lecture ? undefined : format} />
          )}
          {!status && (
            <div className="event-detail__availability">
              {programme.format && <p className="event-detail__format">{programme.format}</p>}
              {editions.length === 0 && (
                <>
                  <p>Dates and registration details will appear when an edition is announced.</p>
                  <div className="event-detail__highlights">
                    <p className="event-detail__highlights-label">
                      Want to collaborate, sponsor, or participate?
                    </p>
                    <div className="event-detail__highlights-actions">
                      <Link className="text-link" to="/contact">
                        Get in touch <span aria-hidden="true">→</span>
                      </Link>
                      <Link className="text-link" to="/events">
                        Back to all programmes
                      </Link>
                    </div>
                  </div>
                </>
              )}
            </div>
          )}
        </div>

        {lecture ? (
          <LecturePoster poster={lecture.poster} title={title} />
        ) : gallery?.length ? (
          <EventGallery key={eventPath(programme, edition)} photos={gallery} />
        ) : photo?.src ? (
          <figure className="event-detail__photo">
            <PhotoFrame
              src={photo.src}
              srcSet={photo.srcSet}
              sizes={detailImageSizes}
              alt={photo.alt}
              placeholder={photo.placeholder ?? programme.photo?.placeholder}
              ratio="16 / 10"
              loading="eager"
            />
            {photo.caption && <figcaption>{photo.caption}</figcaption>}
          </figure>
        ) : (
          <div className="event-detail__graphic" aria-hidden="true">
            <span className="event-detail__graphic-kicker">{graphicMeta.kicker}</span>
            <div className="event-detail__graphic-footer">
              <p className="event-detail__graphic-title">{edition?.title ?? programme.title}</p>
              <div className="event-detail__graphic-badges">
                <span className="event-detail__graphic-tag">{graphicMeta.tag}</span>
                {programme.format && (
                  <span className="event-detail__graphic-tag">{programme.format}</span>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      {lecture && (
        <>
          <LectureDetails {...lecture} />
          <section className="event-detail__more event-detail__lecture-gallery" aria-labelledby="lecture-gallery-heading">
            <h2 id="lecture-gallery-heading">Event photos</h2>
            <EventGallery key={eventPath(programme, edition)} photos={gallery} ratio="16 / 10" loading="lazy" />
          </section>
        </>
      )}

      {!edition && sortedEditions.length > 0 && (
        <section className="event-detail__more" aria-labelledby="editions-heading">
          <h2 id="editions-heading">Event editions</h2>
          <ul className="event-detail__editions">
            {sortedEditions.map((item) => (
              <li key={item.slug}>
                <Link className="text-link" to={eventPath(programme, item)}>
                  {item.title ?? programme.title} <span aria-hidden="true">→</span>
                </Link>
                <time dateTime={item.startsAt}>{formatEventDate(item.startsAt)}</time>
                <span>{editionLabels[item.status]}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {edition?.recap && (
        <section className="event-detail__more" aria-labelledby="recap-heading">
          <h2 id="recap-heading">Event recap</h2>
          <p>{edition.recap}</p>
        </section>
      )}
      {edition?.results && (
        <section className="event-detail__more" aria-labelledby="results-heading">
          <h2 id="results-heading">Event results</h2>
          <p>{edition.results}</p>
        </section>
      )}
    </article>
  );
}
