import BookingSection from '../BookingSection';
import StepsSection from '../StepsSection';
import WhyBookDirectly from '../WhyBookDirectly';

import PlatformBookingSection from '../PlatformBookingSection';
import GetInTouchFormSection from '../GetInTouchFormSection';
import ScrollReveal from '../ScrollReveal';
import Image from 'next/image';

async function getBookingPageData() {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000'}/api/v2/pages/?type=home.BookYourStayPage&fields=*`,
      { cache: 'no-store' }
    );
    if (!res.ok) return null;
    const data = await res.json();
    return data.items?.[0] ?? null;
  } catch (error) {
    console.error('Failed to fetch booking page data:', error);
    return null;
  }
}

export const metadata = {
  title: 'Book Your Stay | Maison Tropez',
  description: 'Plan and secure your private getaway at Maison Tropez.',
};

export default async function BookYourStayPage() {
  const page = await getBookingPageData();

  if (!page) {
    return (
      <div style={{ padding: '120px 20px', textAlign: 'center', fontFamily: 'Outfit, sans-serif' }}>
        <h2>Unable to load page content</h2>
        <p>Please ensure Wagtail is running and migrations are successfully applied.</p>
      </div>
    );
  }

  const getMediaUrl = (objOrStr) => {
    if (!objOrStr) return null;
    const url = typeof objOrStr === 'string' ? objOrStr : objOrStr.url;
    if (!url) return null;
    if (url.startsWith('http')) return url;
    return `${process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000'}${url}`;
  };

  return (
    <main className="book-your-stay-page">
      <ScrollReveal />

      {/* Hero Section */}
      <section className="booking-hero-new">
        <div className="booking-hero-inner">
          <div className="booking-hero-left">
            <span className="booking-hero-label">{page.book_label || "Planning & Booking"}</span>
            <h1 className="booking-hero-heading">{page.book_heading || "Check availability and plan your stay"}</h1>
            <p className="booking-hero-desc">
              {page.book_description || "Choose your dates, check availability instantly, and book directly with us for the best experience and rates."}
            </p>
          </div>
          <div className="booking-hero-right">
            <div className="cal-hero__laptop-frame">
              <img 
                src={getMediaUrl(page.hero_image) || "https://nnewsite.dancesing.online/images/calendar-macbook.avif"} 
                alt="Maison Tropez platform on MacBook" 
                loading="lazy" 
                className="cal-hero__laptop-img"
              />
              <video 
                src={getMediaUrl(page.hero_video_url) || "https://nnewsite.dancesing.online/video/Calendar-Display-View-May-8-12-13-30.mp4"} 
                autoPlay 
                loop 
                muted 
                playsInline 
                preload="auto" 
                aria-hidden="true" 
                className="cal-hero__laptop-video"
              ></video>
              <div className="cal-hero__brand-chip">
                <span aria-hidden="true" className="cal-hero__brand-dot"></span>Maison Tropez
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Booking Widget / Calendar */}
      <BookingSection
        label={page.book_label}
        heading={page.book_heading}
        description={page.book_description}
      />

      {/* What Happens Next Steps */}
      <StepsSection
        heading={page.whn_heading}
        steps={page.whn_steps}
      />

      {/* Why Book Direct */}
      <WhyBookDirectly
        heading={page.why_heading}
        image={getImageUrl(page.why_image)}
        btn1Text={page.why_btn1_text}
        btn2Text={page.why_btn2_text}
        benefits={page.why_benefits}
      />


      {/* Prefer to Book via a Platform */}
      <PlatformBookingSection
        heading={page.pbp_heading}
        description={page.pbp_description}
        btn1Text={page.pbp_btn1_text}
        btn1Url={page.pbp_btn1_url}
        btn2Text={page.pbp_btn2_text}
        btn2Url={page.pbp_btn2_url}
        image={getImageUrl(page.pbp_image)}
      />

      {/* Get in Touch Section */}
      <div id="location">
        <GetInTouchFormSection image={page.git_image} />
      </div>
    </main>
  );
}
