import { useCallback, useState } from 'react';
import PageHero from '../components/PageHero';
import MotionReveal from '../components/MotionReveal';
import Lightbox from '../components/Lightbox';
import { useContent } from '../lib/content';

function GalleryVisual() {
  return (
    <div className="phero-visual phero-visual--gallery">
      <div className="phero-visual__glow" aria-hidden="true" />
      <div className="phero-collage__item phero-collage__item--a">
        <img src="/images/gallery-03.png" alt="FutureMend Initiative community photograph" loading="eager" />
      </div>
      <div className="phero-collage__item phero-collage__item--b">
        <img src="/images/student.png" alt="Students at a FutureMend Initiative outreach" loading="eager" />
      </div>
      <div className="phero-collage__item phero-collage__item--c">
        <img src="/images/gallery-11.png" alt="FutureMend Initiative outreach photograph" loading="eager" />
      </div>
      <span className="phero-dot phero-dot--a" aria-hidden="true" />
    </div>
  );
}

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
      <PageHero
        id="gallery"
        eyebrow="Gallery"
        title="Moments from the"
        titleAccent="Community."
        lead={gallery.note}
        buttonLabel="Browse Photos"
        buttonHref="#gallery-grid"
        onButtonClick={(e) => { e.preventDefault(); document.getElementById('gallery-grid')?.scrollIntoView({ behavior: 'smooth' }); }}
        visual={<GalleryVisual />}
      />

      <section className="section" id="gallery-grid" aria-labelledby="gallery-heading">
        <div className="container">
          <h2 id="gallery-heading" className="sr-only" style={{ position: 'absolute', left: '-9999px' }}>
            Photo gallery
          </h2>

          {photos.length === 0 ? (
            <div className="card card--plain card--accent" style={{ maxWidth: '48ch' }}>
              <div className="card__meta">Gallery</div>
              <h3>Photos coming soon</h3>
              <p>Official photographs will appear here once added.</p>
            </div>
          ) : (
            <div className="gallery">
              {photos.map((photo, index) => (
                <MotionReveal key={photo.id} delay={(index % 4) * 0.06} y={24}>
                  <button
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
                </MotionReveal>
              ))}
            </div>
          )}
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
