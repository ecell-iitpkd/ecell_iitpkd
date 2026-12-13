import { useState } from 'react';
import PhotoFrame from '../shared/PhotoFrame.jsx';
import './EventGallery.css';

export default function EventGallery({ photos, ratio = '4 / 3', loading = 'eager' }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activePhoto = photos[activeIndex];

  function move(change) {
    setActiveIndex((index) => (index + change + photos.length) % photos.length);
  }

  function handleArrowKey(event) {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    move(event.key === 'ArrowLeft' ? -1 : 1);
  }

  return (
    <section className="event-gallery" aria-label="Event photos" aria-roledescription="carousel">
      <figure>
        <PhotoFrame
          src={activePhoto.src}
          alt={activePhoto.alt}
          ratio={ratio}
          loading={loading}
        />
        <figcaption className="event-gallery__caption" aria-live="polite" aria-atomic="true">
          <span className="event-gallery__count">{activeIndex + 1} of {photos.length}</span>{' '}
          {activePhoto.caption}
        </figcaption>
      </figure>
      {photos.length > 1 && (
        <div className="event-gallery__controls" onKeyDown={handleArrowKey}>
          <div className="event-gallery__arrows">
            <button className="button" type="button" onClick={() => move(-1)} aria-label="Previous photo">
              <span aria-hidden="true">←</span> Previous
            </button>
            <button className="button" type="button" onClick={() => move(1)} aria-label="Next photo">
              Next <span aria-hidden="true">→</span>
            </button>
          </div>
          <ul className="event-gallery__thumbnails" role="list">
            {photos.map((photo, index) => (
              <li key={photo.src}>
                <button
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Show photo ${index + 1}`}
                  aria-current={index === activeIndex ? 'true' : undefined}
                >
                  <img src={photo.src} alt="" width="56" height="44" loading="lazy" decoding="async" />
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
