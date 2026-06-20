import { useEffect, useCallback } from 'react';

export default function Lightbox({ items, currentIndex, onClose, onPrev, onNext }) {
  const handleKeyDown = useCallback(
    (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    },
    [onClose, onPrev, onNext]
  );

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [handleKeyDown]);

  if (currentIndex === null || !items[currentIndex]) return null;

  const item = items[currentIndex];

  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label="Image preview">
      <button type="button" className="lightbox__backdrop" onClick={onClose} aria-label="Close lightbox" />
      <div className="lightbox__content">
        <button type="button" className="lightbox__close" onClick={onClose} aria-label="Close">
          &times;
        </button>
        {items.length > 1 && (
          <>
            <button type="button" className="lightbox__nav lightbox__nav--prev" onClick={onPrev} aria-label="Previous">
              &#8249;
            </button>
            <button type="button" className="lightbox__nav lightbox__nav--next" onClick={onNext} aria-label="Next">
              &#8250;
            </button>
          </>
        )}
        <img src={item.imageUrl} alt={item.title} className="lightbox__image" />
        <div className="lightbox__info">
          <h3>{item.title}</h3>
          <p>{item.description}</p>
          <span className="lightbox__meta">
            {item.category} &middot; {item.date}
          </span>
        </div>
      </div>
    </div>
  );
}
