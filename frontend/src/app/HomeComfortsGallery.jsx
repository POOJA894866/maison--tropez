'use client';

import Image from 'next/image';

const defaultImages = [
  '/images/dis1.png',
  '/images/dis2.png',
  '/images/dis3.jpg',
  '/images/dis4.png',
  '/images/dis5.png',
  '/images/dis6.png',
  '/images/dis7.png',
  '/images/dis8.png',
];

export default function HomeComfortsGallery({
  cmsImages,
  label,
  topHeading,
  topDescription,
  topButtonText,
  bottomHeading,
  bottomDescription,
}) {
  // If we have cmsImages, use them, otherwise fallback to local defaults
  const resolvedImages = cmsImages && cmsImages.length > 0 
    ? cmsImages 
    : defaultImages;

  return (
    <section className="hc-section" id="gallery">
      {/* ── Top Block (text + triangle) ── */}
      <div className="hc-top-block">
        <div className="hc-top-inner">
          <div className="hc-text-col">
            <span className="hc-label" data-reveal>{label || "Home Comforts"}</span>
            <h2 className="hc-heading" data-reveal>{topHeading || "Everything you need, without compromise"}</h2>
            {topDescription && (
              <p className="hc-description" data-reveal>{topDescription}</p>
            )}
            <a href="#explore-villa" className="hc-learn-btn" data-reveal>
              {topButtonText || "Learn more"}
            </a>
          </div>
          <div className="hc-triangle-top-right" data-reveal></div>
        </div>
      </div>

      {/* ── Photo Grid (4 columns × 2 rows = 8 cells) ── */}
      <div className="hc-photo-grid">
        {resolvedImages.slice(0, 8).map((src, idx) => (
          <div key={idx} className="hc-photo-cell" data-reveal>
            <Image 
              src={src} 
              alt={`Villa Comfort ${idx + 1}`} 
              fill 
              style={{ objectFit: 'cover' }} 
              unoptimized 
            />
          </div>
        ))}
      </div>

      {/* ── Bottom Block (triangle left + text right) ── */}
      <div className="hc-bottom-block">
        <div className="hc-bottom-inner">
          <div className="hc-triangle-bottom-left" data-reveal></div>
          <div className="hc-bottom-text">
            <h2 className="hc-bottom-heading" data-reveal>{bottomHeading || "Thoughtfully designed so you can switch off"}</h2>
            {bottomDescription && (
              <p className="hc-bottom-description" data-reveal>{bottomDescription}</p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
