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
    
  // Ensure we have at least 8 images by padding with defaults if necessary
  const paddedImages = [...resolvedImages];
  while (paddedImages.length < 8) {
      paddedImages.push(defaultImages[paddedImages.length % 8]);
  }
  
  const row1Images = paddedImages.slice(0, 4);
  const row2Images = paddedImages.slice(4, 8);

  return (
    <section className="hc-section" id="gallery">
      {/* -- Top Block (text + triangle) -- */}
      <div className="hc-top-block">
        <div className="hc-top-inner">
          <div className="hc-text-col">
            <span className="hc-label" data-reveal>{label || "Home Comforts"}</span>
            <h2 className="hc-heading" data-reveal>{topHeading || "Everything you need, without compromise"}</h2>
            {topDescription && (
              <p className="hc-description" data-reveal>{topDescription}</p>
            )}
          </div>

        </div>
      </div>

      {/* -- Photo Marquee Grid -- */}
      <div className="hc-photo-marquee-container">
        {/* Top Row: Scrolls Left */}
        <div className="hc-marquee-row hc-scroll-left">
          <div className="hc-marquee-track">
            {/* Render twice for seamless loop */}
            {[...row1Images, ...row1Images].map((src, idx) => (
              <div key={`row1-${idx}`} className="hc-photo-cell">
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
        </div>
        
        {/* Bottom Row: Scrolls Right */}
        <div className="hc-marquee-row hc-scroll-right">
          <div className="hc-marquee-track right-track">
            {/* Render twice for seamless loop */}
            {[...row2Images, ...row2Images].map((src, idx) => (
              <div key={`row2-${idx}`} className="hc-photo-cell">
                <Image 
                  src={src} 
                  alt={`Villa Comfort ${idx + 5}`} 
                  fill 
                  style={{ objectFit: 'cover' }} 
                  unoptimized 
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* -- Bottom Block (triangle left + text right) -- */}
      <div className="hc-bottom-block">
        <div className="hc-bottom-inner">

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
