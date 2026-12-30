import { useCallback, useState } from 'react';
import PageHeader from '../components/PageHeader';
import Lightbox from '../components/Lightbox';
import { useContent } from '../lib/content';

export default function Gallery() {
  const gallery = useContent('gallery');
  const [active, setActive] = useState(null);
  const photos = gallery.photos;

  const close = useCallback(() => setActive(null), []);
  const prev = useCallback(
    () => setActive((i) => (i === null ? null : (i - 1 + photos.length) % photos.length)),
    [photos.length]
  );
  const next = useCallback(
    () => setActive((i) => (i === null ? null : (i + 1) % photos.length)),
    [photos.length]
  );

  return (
    <>
      <PageHeader
        eyebrow="Gallery"
        title="Moments from the Community"
        lead="Photographs from the public Instagram feed of @futuremend_initiative."
      />

      <section className="section" aria-labelledby="gallery-heading">
        <div className="container">
          <div className="section-head">
            <h2 id="gallery-heading" className="sr-only" style={{ position: 'absolute', left: '-9999px' }}>
              Photo gallery
            </h2>
            <p className="lead">{gallery.note}</p>
          </div>

          {photos.length === 0 ? (
            <div className="card card--plain card--accent" style={{ maxWidth: '48ch' }}>
              <div className="card__meta">Gallery</div>
              <h3>Photos coming soon</h3>
              <p>Official photographs will appear here once added.</p>
            </div>
          ) : (
            <div className="gallery">
              {photos.map((photo, index) => (
                <button
                  key={photo.id}
                  type="button"
                  className="gallery__item"
                  onClick={() => setActive(index)}
                  aria-label={`Open photo ${index + 1} of ${photos.length}${photo.caption ? `: ${photo.caption}` : ''}`}
                >
                  <img src={photo.src} alt={photo.alt} loading="lazy" />
                  <div className="gallery__info">
                    <span className="gallery__date">{photo.category || 'Photo'}</span>
                    {photo.caption && <span>{photo.caption}</span>}
                  </div>
                </button>
              ))}
            </div>
          )}

          <p className="note" style={{ marginTop: '1.5rem' }}>
            To add photos and captions, place images in <code>client/public/images/</code> and edit{' '}
            <code>server/content/gallery.json</code>.
          </p>
        </div>
      </section>

      {active !== null && photos[active] && (
        <Lightbox
          photo={photos[active]}
          index={active}
          total={photos.length}
          onClose={close}
          onPrev={prev}
          onNext={next}
        />
      )}
    </>
  );
}
