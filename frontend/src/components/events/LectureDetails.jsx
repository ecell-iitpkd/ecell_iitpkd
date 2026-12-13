export function LecturePoster({ poster, title }) {
  return (
    <figure className="lecture-poster">
      <a href={poster} target="_blank" rel="noreferrer" aria-label="View the full-size lecture poster (opens in a new tab)">
        <img src={poster} alt={`Event poster for ${title}`} width="1024" height="1536" fetchPriority="high" />
        <span aria-hidden="true">View full-size poster ↗</span>
      </a>
    </figure>
  );
}

export function LectureDetails({ speaker, topics, series }) {
  return (
    <div className="lecture-details event-detail__more">
      <section className="lecture-details__panel" aria-labelledby="speaker-heading">
        <p className="section-kicker">Guest speaker</p>
        <div className="lecture-details__speaker">
          <img src={speaker.portrait} alt={speaker.name} width="245" height="276" loading="lazy" />
          <div>
            <h2 id="speaker-heading">{speaker.name}</h2>
            <p>{speaker.role}</p>
          </div>
        </div>
        <p>{speaker.bio}</p>
        <p>{speaker.education}</p>
      </section>
      <section className="lecture-details__panel" aria-labelledby="lecture-topics-heading">
        <h2 id="lecture-topics-heading">What the lecture covered</h2>
        <ul className="lecture-details__list">
          {topics.map((topic) => <li key={topic}>{topic}</li>)}
        </ul>
        <h3>Entrepreneurship Lecture Series</h3>
        <ol className="lecture-details__list">
          {series.map((part, index) => (
            <li key={part} aria-current={index === 0 ? 'step' : undefined}>{part}</li>
          ))}
        </ol>
      </section>
    </div>
  );
}
