import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GALLERY_PHOTOS, RESTAURANT_INFO } from '../data/restaurantData';

export function GallerySection() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length,
        );
      }
      if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % GALLERY_PHOTOS.length,
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selectedIndex]);

  const activePhoto = selectedIndex !== null ? GALLERY_PHOTOS[selectedIndex] : null;

  return (
    <section id="gallery" className="section-pad">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">معرض المأكولات والتحضير</span>
          <h2 className="section-title">لقطات من تفاصيل النكهة والتقديم</h2>
          <p className="section-lead">
            مجموعة صور فوتوغرافية تبرز قرمشة الفلافل، شوي سيخ الشاورما، وأطباق
            المشاركة الطازجة. اضغط على أي صورة لعرضها بحجم أكبر.
          </p>
        </div>

        <div className="gallery-grid">
          {GALLERY_PHOTOS.map((photo, index) => (
            <button
              key={photo.id}
              type="button"
              className="gallery-tile"
              onClick={() => setSelectedIndex(index)}
              aria-label={`عرض صورة: ${photo.titleAr}`}
            >
              <div className="gallery-tile-media">
                <img src={photo.image} alt={photo.imageAlt} loading="lazy" />
              </div>
              <div className="gallery-tile-info">
                <span className="gallery-tile-tag">{photo.tagAr}</span>
                <h3 className="gallery-tile-title">{photo.titleAr}</h3>
                <p className="gallery-tile-caption">{photo.captionAr}</p>
              </div>
            </button>
          ))}
        </div>

        <div className="gallery-disclaimer" role="note">
          {RESTAURANT_INFO.photoDisclaimerAr}
        </div>
      </div>

      {activePhoto && selectedIndex !== null && (
        <div
          className="overlay-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.titleAr}
          onClick={() => setSelectedIndex(null)}
        >
          <div className="lightbox-card" onClick={(e) => e.stopPropagation()}>
            <div className="lightbox-stage">
              <img src={activePhoto.image} alt={activePhoto.imageAlt} />
              <button
                type="button"
                className="modal-close-btn"
                aria-label="إغلاق المعرض"
                onClick={() => setSelectedIndex(null)}
              >
                <X size={18} />
              </button>

              <button
                type="button"
                className="lightbox-nav-btn lightbox-nav-prev"
                aria-label="الصورة السابقة"
                onClick={() =>
                  setSelectedIndex(
                    (selectedIndex - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length,
                  )
                }
              >
                <ChevronRight size={20} />
              </button>

              <button
                type="button"
                className="lightbox-nav-btn lightbox-nav-next"
                aria-label="الصورة التالية"
                onClick={() =>
                  setSelectedIndex((selectedIndex + 1) % GALLERY_PHOTOS.length)
                }
              >
                <ChevronLeft size={20} />
              </button>
            </div>

            <div className="lightbox-caption">
              <div>
                <strong style={{ display: 'block', color: 'var(--ink-heading)' }}>
                  {activePhoto.titleAr}
                </strong>
                <span style={{ fontSize: '0.88rem', color: 'var(--ink-muted)' }}>
                  {activePhoto.captionAr}
                </span>
              </div>
              <span className="demo-chip">{activePhoto.sourceNoteAr}</span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
