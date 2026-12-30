import { useEffect, useRef } from 'react';
import Placeholder from './Placeholder';

export default function Lightbox({ photo, index, total, onClose, onPrev, onNext }) {
  const closeRef = useRef(null);

  useEffect(() => {
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus?.();
    };
  }, [onClose, onPrev, onNext]);

  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={`Gallery photo ${index + 1} of ${total}`} onClick={onClose}>
      <div className="lightbox__panel" onClick={(e) => e.stopPropagation()}>
        <button ref={closeRef} type="button" className="lightbox__close" aria-label="Close photo viewer" onClick={onClose}>
          ×
        </button>
        <img src={photo.src} alt={photo.alt} />
        <div className="lightbox__bar">
          <div>
            <div className="gallery__date">
              {photo.date} · {photo.type} · {index + 1} of {total}
            </div>
            <p style={{ margin: '0.35rem 0 0' }}>
              {photo.caption === '[TO BE CONFIRMED]' ? <Placeholder /> : photo.caption}
            </p>
          </div>
          <div style={{ display: 'flex', gap: '0.5rem', flexShrink: 0 }}>
            <button type="button" className="btn btn--outline" onClick={onPrev} aria-label="Previous photo">
              ←
            </button>
            <button type="button" className="btn btn--outline" onClick={onNext} aria-label="Next photo">
              →
            </button>
          </div>
        </div>
        {photo.postUrl && (
          <p style={{ marginTop: '0.75rem', fontSize: '0.88rem' }}>
            <a href={photo.postUrl} target="_blank" rel="noopener noreferrer">
              View original on Instagram ↗
            </a>
          </p>
        )}
      </div>
    </div>
  );
}
