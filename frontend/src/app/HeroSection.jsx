import Image from 'next/image';

export default function HeroSection({ title, description, finePrint, imageUrl }) {
  return (
    <section className="hero-section">
      <div className="hero-content">
        <div className="hero-left">
          <h1 className="hero-title">{title}</h1>
        </div>

        <div className="hero-right">
          <p className="hero-description">{description}</p>

          <div className="hero-buttons">
            <a href="/#queries" className="btn-primary">Check availability</a>
            <a href="/#explore-villa" className="btn-secondary">Explore the villa</a>
          </div>

          <p className="hero-fine-print">{finePrint}</p>

          <div className="hero-image-wrapper">
            {imageUrl && (
              <Image
                src={imageUrl}
                alt="Villa hero image"
                className="hero-img"
                fill
                style={{ objectFit: 'cover' }}
                priority
                unoptimized
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
