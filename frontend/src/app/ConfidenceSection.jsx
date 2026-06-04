import Image from 'next/image';

const DEFAULT_ITEMS = [
  { text: "Choose your dates and book the villa", imagePath: "/images/b1.jpg" },
  { text: "Direct communication with owners", imagePath: "/images/b2.jpg" },
  { text: "Trusted by guests returning each year", imagePath: "/images/b3.jpg" }
];

export default function ConfidenceSection({ label, heading, description, items }) {
  const displayItems = (items && items.length > 0) ? items : DEFAULT_ITEMS;

  return (
    <section className="confidence-section">

      
      <div className="conf-inner">
        {label && <span className="conf-label">{label}</span>}
        <h2 className="conf-heading">{heading || "Book With Confidence"}</h2>
        {description && <p className="conf-description">{description}</p>}
        
        <div className="conf-grid">
          {displayItems.map((item, i) => {
            const defaultImages = ["/images/b1.jpg", "/images/b2.jpg", "/images/b3.jpg"];
            const fallbackImg = item.imagePath || defaultImages[i % defaultImages.length];
            const imgUrl = item.image?.url 
              ? (item.image.url.startsWith('http') ? item.image.url : `${process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000'}${item.image.url}`)
              : fallbackImg;

            return (
              <div key={i} className="conf-card">
                <div className="conf-image-wrap">
                  {imgUrl ? (
                    <Image src={imgUrl} alt={item.text} fill style={{ objectFit: 'cover' }} unoptimized />
                  ) : (
                    <div className="conf-placeholder" />
                  )}
                  {/* Dark gradient overlay for text readability */}
                  <div className="conf-overlay" />
                </div>
                <p className="conf-text">{item.text}</p>
              </div>
            );
          })}
        </div>

        <div className="conf-buttons">
          <a href="/#queries" className="conf-btn-primary">Check availability</a>
          <a href="#explore-villa" className="conf-btn-outline">Explore the villa</a>
        </div>
      </div>
      

    </section>
  );
}
