import Image from 'next/image';

export default function PlatformBookingSection({
  heading = "Want to Book through another platform?",
  description = "You can find us on other trusted platforms for your convenience.",
  btn1Text = "Book on Airbnb",
  btn1Url = "https://www.airbnb.co.in/rooms/1660873017752952178?unique_share_id=e24ea51a-3da9-4928-9b82-be17f9762382&viralityEntryPoint=1&s=76",
  btn2Text = "Book on Booking.com",
  btn2Url = "https://www.booking.com/hotel/fr/villa-des-vignes-cogolin.en-gb.html",
  image = null
}) {
  return (
    <section className="pbp-section">
      <div className="pbp-inner">
        <div className="pbp-content-col">
          <h2 className="pbp-heading">{heading}</h2>
          <p className="pbp-description">{description}</p>

          <div className="pbp-buttons">
            <a href={btn1Url} className="pbp-btn-primary" target="_blank" rel="noopener noreferrer">
              {btn1Text}
            </a>
            <a href={btn2Url} className="pbp-btn-secondary" target="_blank" rel="noopener noreferrer">
              {btn2Text}
            </a>
          </div>
        </div>

        <div className="pbp-image-wrapper">
          {image ? (
            <Image
              src={image}
              alt="Platform booking"
              fill
              style={{ objectFit: 'cover' }}
              className="pbp-image"
              unoptimized
            />
          ) : (
            <Image
              src="/images/bigpic.png"
              alt="Maison Tropez Sunset"
              fill
              style={{ objectFit: 'cover' }}
              className="pbp-image"
              unoptimized
            />
          )}
        </div>
      </div>
    </section>
  );
}
