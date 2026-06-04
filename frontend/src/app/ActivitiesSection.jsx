"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';

const ActivityCarousel = ({ title, mainImgUrl, sideImg1, sideImg2 }) => {
  const images = [sideImg1, mainImgUrl, sideImg2].filter(Boolean);
  const [activeIndex, setActiveIndex] = useState(images.length > 1 ? 1 : 0);

  useEffect(() => {
    if (images.length <= 1) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % images.length);
    }, 2500);
    return () => clearInterval(interval);
  }, [images.length]);

  if (images.length === 0) return null;
  if (images.length === 1) {
    return (
      <div className="image-gallery-container">
        <div className="main-image-featured" style={{ margin: '0 auto' }}>
          <Image src={images[0]} alt={title} fill style={{ objectFit: 'cover' }} unoptimized />
        </div>
      </div>
    );
  }

  const prevIndex = (activeIndex - 1 + images.length) % images.length;
  const nextIndex = (activeIndex + 1) % images.length;

  return (
    <div className="image-gallery-container">
      {images.length >= 3 && (
        <div className="side-image-preview left" onClick={() => setActiveIndex(prevIndex)} style={{ cursor: 'pointer' }}>
          <Image src={images[prevIndex]} alt={`${title} prev`} fill style={{ objectFit: 'cover' }} unoptimized />
        </div>
      )}
      
      <div className="main-image-featured">
        <Image src={images[activeIndex]} alt={`${title} main`} fill style={{ objectFit: 'cover' }} unoptimized />
      </div>

      {images.length >= 3 && (
        <div className="side-image-preview right" onClick={() => setActiveIndex(nextIndex)} style={{ cursor: 'pointer' }}>
          <Image src={images[nextIndex]} alt={`${title} next`} fill style={{ objectFit: 'cover' }} unoptimized />
        </div>
      )}
      
      <div style={{ position: 'absolute', bottom: '-40px', left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: '8px', zIndex: 10 }}>
        {images.map((_, i) => (
          <div key={i} onClick={() => setActiveIndex(i)} style={{ width: '8px', height: '8px', borderRadius: '50%', background: i === activeIndex ? '#5D765D' : '#ccc', cursor: 'pointer', transition: 'background 0.3s ease' }} />
        ))}
      </div>
    </div>
  );
};

const ActivitiesSection = ({ cmsData }) => {
  const [activeFilter, setActiveFilter] = useState('All');

  if (!cmsData) return null;

  const activities = cmsData.activities ? cmsData.activities.map(item => {
    let title = item.title;
    let subtitle = item.subtitle;
    let description = item.description || "";
    let seasonOverride = null;

    // Check if the user uploaded the entire content block into the description field in Wagtail Admin
    if (description.includes('\n')) {
      const lines = description.split('\n').map(l => l.trim()).filter(Boolean);
      if (lines.length >= 4 && (lines[0].toLowerCase().includes('events') || lines[0].toLowerCase().includes('living') || lines[0].toLowerCase().includes('autumn') || lines[0].toLowerCase().includes('spring') || lines[0].toLowerCase().includes('summer'))) {
        seasonOverride = lines[0]; // e.g. "Spring Events"
        title = lines[1];          // e.g. "Cannes Film Festival"
        subtitle = lines[2];       // e.g. "May"
        description = lines.slice(3).join('\n'); // actual description
      }
    }

    // Explicit fallback for Perfect For tags if Cannes/Polo is empty or has old values
    let stats = [item.stat_1_text, item.stat_2_text, item.stat_3_text].filter(Boolean);
    let highlights = [];
    const isSummer = title.toLowerCase().includes('summer') || description.toLowerCase().includes('grimaud');
    const isSailing = title.toLowerCase().includes('sailing');
    let sailingSubtitle = null;

    if (isSummer) {
      highlights = [...stats];
      stats = ["Families", "Experiencing the full Riviera lifestyle", "Long Stays"];
    } else if (isSailing) {
      highlights = [
        "Local markets in Cogolin and Port Grimaud",
        "Vineyard visits and wine tasting",
        "Coastal walks and beach days",
        "Sailing and water activities"
      ];
      sailingSubtitle = "This is where slower living meets understated luxury.";
      stats = [];
    } else if (title.toLowerCase().includes('cannes') && (stats.length === 0 || stats.includes('Film') || stats.includes('May'))) {
      stats = ["Glamour", "Space", "Calm"];
    } else if (title.toLowerCase().includes('polo') && (stats.length === 0 || stats.includes('Sport') || stats.includes('Polo') || stats.includes('Summer'))) {
      stats = ["Couples", "Long lunches that turn into evenings", "Social Groups"];
    }

    return {
      id: item.id,
      title: title,
      subtitle: subtitle,
      description: description,
      seasonOverride: seasonOverride,
      slug: title.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, ''),
      mainImage: item.main_image?.url || item.main_image?.meta?.download_url,
      sideImage1: item.side_image_1?.url || item.side_image_1?.meta?.download_url,
      sideImage2: item.side_image_2?.url || item.side_image_2?.meta?.download_url,
      stats: stats,
      highlights: highlights,
      isSummer: isSummer,
      isSailing: isSailing,
      sailingSubtitle: sailingSubtitle
    };
  }) : [];

  // Helper functions for dynamic tags and notes
  const getSeasonLabel = (activity) => {
    if (activity.seasonOverride) return activity.seasonOverride;
    const title = activity.title || '';
    const subtitle = activity.subtitle || '';
    const combined = `${title} ${subtitle}`.toLowerCase();
    if (combined.includes('voiles') || combined.includes('september') || combined.includes('october') || combined.includes('november') || combined.includes('autumn')) {
      return 'Autumn Events';
    }
    if (combined.includes('cannes') || combined.includes('may') || combined.includes('april') || combined.includes('march') || combined.includes('spring')) {
      return 'Spring Events';
    }
    if (combined.includes('polo') || combined.includes('june') || combined.includes('july') || combined.includes('august') || combined.includes('summer')) {
      return 'Summer Events';
    }
    return 'Seasonal Events';
  };

  const getFooterNote = (title = '') => {
    const tLower = title.toLowerCase();
    if (tLower.includes('cannes')) {
      return "Stay outside the intensity, while remaining within reach";
    }
    if (tLower.includes('polo')) {
      return "Stay just 15 minutes away from the club and return to complete privacy";
    }
    return "Stay just 15 minutes away and return to complete privacy after the buzz of the harbour";
  };

  const filters = ['All', 'Spring Events', 'Summer Events', 'Autumn Events'];

  const filteredActivities = activities.filter(activity => {
    if (activeFilter === 'All') return true;
    const label = getSeasonLabel(activity);
    return label === activeFilter;
  });

  const getFullUrl = (url) => {
    if (!url) return null;
    return url.startsWith('http') ? url : `${process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000'}${url}`;
  };

  const heroImageUrl = cmsData.hero_image?.url || cmsData.hero_image?.meta?.download_url;
  const fullHeroUrl = getFullUrl(heroImageUrl);

  return (
    <section className="activities-section" id="activities-section" style={{ backgroundColor: '#fff', overflowX: 'hidden' }}>
      <style dangerouslySetInnerHTML={{ __html: `
        .activities-container {
          max-width: 1440px;
          margin: 0 auto;
          padding: 112px 40px;
        }
        .activities-hero {
          display: flex;
          gap: 112px;
          align-items: center;
          margin-bottom: 112px;
        }
        .hero-text {
          flex: 1;
          max-width: 540px;
          text-align: left;
        }
        .hero-title {
          font-family: 'Abyssinica SIL', serif;
          font-size: 56px;
          font-weight: 400;
          line-height: 1.15;
          margin-bottom: 32px;
          color: #1a1a1a;
        }
        .hero-desc {
          font-family: 'Noto Sans', sans-serif;
          font-size: 16px;
          line-height: 1.8;
          color: #4A4A4A;
          margin-bottom: 40px;
          max-width: 480px;
        }
        .hero-buttons {
          display: flex;
          gap: 16px;
        }
        .btn-book {
          padding: 14px 36px;
          background: #5D765D;
          border: 1px solid #5D765D;
          border-radius: 8px;
          color: #fff;
          font-family: 'Noto Sans', sans-serif;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.2s ease;
          text-decoration: none;
          display: inline-block;
        }
        .btn-book:hover {
          background: #4A5F4A;
          border-color: #4A5F4A;
        }
        .btn-inquire {
          padding: 14px 36px;
          border: 1px solid #5D765D;
          background: transparent;
          border-radius: 8px;
          color: #5D765D;
          font-family: 'Noto Sans', sans-serif;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.2s ease;
          text-decoration: none;
          display: inline-block;
        }
        .btn-inquire:hover {
          background: rgba(93, 118, 93, 0.05);
        }
        .hero-image-wrapper {
          flex: 1.2;
          max-width: 640px;
          height: 440px;
          position: relative;
          border-radius: 24px;
          overflow: hidden;
          box-shadow: 0 16px 32px rgba(0,0,0,0.06);
        }
        .intro-section {
          background-color: #DEE3DE;
          padding: 96px 80px;
          margin-bottom: 0;
          width: 100vw;
          margin-left: calc(-50vw + 50%);
        }
        .intro-container {
          max-width: 1440px;
          margin: 0 auto;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 96px;
          text-align: left;
        }
        .intro-left {
          flex: 1.2;
          max-width: 600px;
        }
        .intro-heading {
          font-family: 'Abyssinica SIL', serif;
          font-size: 48px;
          font-weight: 400;
          line-height: 1.15;
          color: #1a1a1a;
          margin-bottom: 24px;
        }
        .intro-subheading {
          font-family: 'Noto Sans', sans-serif;
          font-size: 20px;
          font-weight: 400;
          color: #4A4A4A;
          line-height: 1.4;
          margin: 0;
          max-width: 480px;
        }
        .intro-right {
          flex: 1;
          max-width: 540px;
          font-family: 'Noto Sans', sans-serif;
          font-size: 16px;
          line-height: 1.8;
          color: #4A4A4A;
          text-align: left;
        }
        .intro-right p {
          margin-bottom: 24px;
        }
        .intro-right p:last-child {
          margin-bottom: 0;
        }
        .filter-nav {
          display: flex;
          gap: 16px;
          padding: 80px 40px 40px;
          margin-bottom: 0;
          flex-wrap: wrap;
          justify-content: center;
        }
        .filter-btn {
          padding: 12px 24px;
          border: 1px solid #5D765D;
          background: #fff;
          border-radius: 8px;
          color: #5D765D;
          font-family: 'Noto Sans', sans-serif;
          font-weight: 500;
          font-size: 15px;
          cursor: pointer;
          transition: all 0.2s ease;
        }
        .filter-btn.active {
          background: #5D765D;
          color: #fff;
        }
        
        /* Editorial Detailed Layout */
        .editorial-activities-list {
          display: flex;
          flex-direction: column;
          gap: 120px;
          margin-top: 80px;
        }
        .activity-detail-block {
          position: relative;
          padding: 0 0 100px;
          border-bottom: 1px solid #EFEFEF;
        }
        .activity-detail-block:last-child {
          border-bottom: none;
        }
        .detail-top-label {
          font-family: 'Noto Sans', sans-serif;
          font-size: 13px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: #5D765D;
          margin-bottom: 20px;
          display: block;
          text-align: center;
        }
        .detail-title {
          font-family: 'Abyssinica SIL', serif;
          font-size: 48px;
          font-weight: 400;
          color: #1a1a1a;
          margin-bottom: 24px;
          text-align: center;
        }

        .detail-subtitle {
          font-family: 'Noto Sans', sans-serif;
          font-size: 18px;
          font-weight: 600;
          color: #1a1a1a;
          margin-bottom: 56px;
          display: block;
          text-align: center;
        }
        .image-gallery-container {
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 -40px 64px;
          position: relative;
          z-index: 1;
        }
        .side-image-preview {
          flex: 0 0 200px;
          height: 320px;
          position: relative;
          border-radius: 16px;
          overflow: hidden;
          opacity: 0.8;
          z-index: 1;
          transition: all 0.3s ease;
        }
        .side-image-preview.left {
          margin-right: -40px;
        }
        .side-image-preview.right {
          margin-left: -40px;
        }
        .main-image-featured {
          flex: 0 0 560px;
          height: 380px;
          position: relative;
          border-radius: 20px;
          overflow: hidden;
          z-index: 2;
          box-shadow: 0 20px 40px rgba(0,0,0,0.1);
          transition: all 0.3s ease;
        }
        .detail-description {
          max-width: 800px;
          margin: 0 auto 48px;
          font-family: 'Noto Sans', sans-serif;
          font-size: 16px;
          line-height: 1.8;
          color: #4A4A4A;
          text-align: center;
        }
        .detail-buttons {
          display: flex;
          justify-content: center;
          gap: 16px;
          margin-bottom: 80px;
        }
        .highlights-title {
          font-family: 'Noto Sans', sans-serif;
          font-size: 16px;
          font-weight: 500;
          color: #4A4A4A;
          margin-bottom: 24px;
          text-align: center;
        }
        .highlights-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
          max-width: 960px;
          margin: 0 auto 48px;
        }
        .highlights-grid.four-cols {
          grid-template-columns: repeat(4, 1fr);
          max-width: 1100px;
        }
        .highlight-card {
          background: #fff;
          border: 1px solid #E5E7EB;
          border-radius: 16px;
          padding: 32px 24px;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          box-shadow: 0 4px 12px rgba(0,0,0,0.02);
          transition: all 0.3s ease;
        }
        .highlight-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 12px 24px rgba(0,0,0,0.06);
          border-color: #5D765D;
        }
        .highlight-card-icon {
          margin-bottom: 20px;
          color: #1a1a1a;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .highlight-card-text {
          font-family: 'Noto Sans', sans-serif;
          font-size: 15px;
          line-height: 1.6;
          color: #1a1a1a;
          font-weight: 500;
        }
        .section-divider {
          max-width: 800px;
          margin: 0 auto 64px;
          text-align: center;
        }
        .perfect-for-title {
          font-family: 'Abyssinica SIL', serif;
          font-size: 36px;
          font-weight: 400;
          margin-bottom: 24px;
          color: #1a1a1a;
        }
        .perfect-for-list {
          display: flex;
          justify-content: center;
          gap: 40px;
          align-items: center;
          flex-wrap: wrap;
        }
        .perfect-for-item {
          font-family: 'Noto Sans', sans-serif;
          font-size: 18px;
          color: #1a1a1a;
          font-weight: 500;
        }
        .booking-insight-title {
          font-family: 'Abyssinica SIL', serif;
          font-size: 36px;
          font-weight: 400;
          margin-bottom: 16px;
          color: #1a1a1a;
        }
        .booking-insight-text {
          font-family: 'Noto Sans', sans-serif;
          font-size: 16px;
          font-style: italic;
          color: #1a1a1a;
          opacity: 0.8;
          margin-bottom: 40px;
        }
        .footer-note {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 16px;
          font-family: 'Noto Sans', sans-serif;
          font-size: 16px;
          color: #1a1a1a;
          opacity: 0.9;
          max-width: 680px;
          margin: 0 auto;
        }
        @media (max-width: 1024px) {
          .activities-hero {
            flex-direction: column;
            gap: 56px;
            text-align: center;
          }
          .hero-text {
            max-width: 100%;
          }
          .hero-image-wrapper {
            max-width: 100%;
            width: 100%;
            height: 380px;
          }
          .intro-container {
            flex-direction: column;
            gap: 40px;
          }
          .intro-left, .intro-right {
            max-width: 100%;
          }
          .detail-title { font-size: 42px; }
          .main-image-featured { height: 400px; flex: 1; }
          .side-image-preview { display: none; }
          .image-gallery-container { padding: 0; margin: 0 0 40px; }
          .highlights-grid {
            grid-template-columns: 1fr;
            gap: 16px;
            padding: 0 20px;
          }
        }
      `}} />

      <div className="activities-container">
        {/* Section 1: Hero */}
        <div className="activities-hero" data-reveal>
          <div className="hero-text">
            <span style={{ 
              fontFamily: "'Noto Sans', sans-serif", 
              fontSize: '13px', 
              fontWeight: '700', 
              textTransform: 'uppercase', 
              letterSpacing: '0.12em', 
              color: '#1a1a1a',
              display: 'block',
              marginBottom: '24px'
            }}>
              Riviera Guide
            </span>
            <h1 className="hero-title">{cmsData.hero_title || "Plan Your Stay Around the Riviera Calendar"}</h1>
            <p className="hero-desc">
              {cmsData.hero_description || "The villa offers a rare balance, close to the energy of Saint-Tropez, yet set within complete privacy and calm..."}
            </p>
            <div className="hero-buttons">
              <Link href="/book-your-stay#booking" className="btn-book">Book your stay</Link>
              <Link href="/#queries" className="btn-inquire">Inquire</Link>
            </div>
          </div>
          <div className="hero-image-wrapper">
            {fullHeroUrl ? (
              <Image 
                src={fullHeroUrl} 
                alt="Activities Hero" 
                fill 
                style={{ objectFit: 'cover' }}
                unoptimized
              />
            ) : (
              <Image 
                src="/images/front.png" 
                alt="Activities Hero" 
                fill 
                style={{ objectFit: 'cover' }}
                unoptimized
              />
            )}
          </div>
        </div>

        {/* Section 2: Sage Grey Intro Block */}
        <div className="intro-section" data-reveal>
          <div className="intro-container">
            <div className="intro-left">
              <h2 className="intro-heading">{cmsData.intro_heading || "What's happening in Saint-Tropez & the Riviera"}</h2>
              <p className="intro-subheading">Your guide to unforgettable moments near the villa</p>
            </div>
            <div className="intro-right">
              {cmsData.intro_description ? (
                cmsData.intro_description.split('\n').filter(Boolean).map((para, i) => (
                  <p key={i}>{para}</p>
                ))
              ) : (
                <>
                  <p>Set just minutes from Saint-Tropez, you are perfectly placed to experience some of the most iconic events on the Côte d'Azur. From world-class sailing regattas to elegant polo matches and vibrant summer festivals, this is a destination that comes alive throughout the year.</p>
                  <p>Whether you are planning a long summer stay or a quieter escape in autumn, timing your visit around these events adds something truly special to your experience.</p>
                </>
              )}
            </div>
          </div>
        </div>


        {/* Section 3: Scrollable Editorial Listing of Activities */}
        <div className="editorial-activities-list">
          {filteredActivities.map((activity, idx) => {
            const mainImgUrl = getFullUrl(activity.mainImage);
            const sideImg1 = getFullUrl(activity.sideImage1);
            const sideImg2 = getFullUrl(activity.sideImage2);

            return (
              <div 
                key={idx} 
                className="activity-detail-block"
                data-reveal
                style={{ position: 'relative' }}
              >
                {/* Decorative Sage Triangles in corners */}
                <div style={{ position: 'absolute', top: 0, right: 0, zIndex: 0 }}>
                  <svg width="120" height="120" viewBox="0 0 120 120" fill="none">
                    <path d="M0 0H120V120L60 60L0 0Z" fill="#DEE3DE"/>
                  </svg>
                </div>
                <div style={{ position: 'absolute', bottom: 0, left: 0, zIndex: 0 }}>
                  <svg width="120" height="120" viewBox="0 0 120 120" fill="none">
                    <path d="M120 120H0V0L60 60L120 120Z" fill="#DEE3DE"/>
                  </svg>
                </div>

                <div style={{ position: 'relative', zIndex: 1 }}>
                  <header>
                    <span className="detail-top-label">{getSeasonLabel(activity)}</span>
                    <h2 className="detail-title">{activity.title}</h2>
                    <span className="detail-subtitle">{activity.subtitle}</span>
                  </header>

                  <ActivityCarousel 
                    title={activity.title} 
                    mainImgUrl={mainImgUrl} 
                    sideImg1={sideImg1} 
                    sideImg2={sideImg2} 
                  />

                  {/* Description Paragraph */}
                  <div className="detail-description">
                    <p>{activity.description}</p>
                  </div>
                  {/* Highlights Grid (For Summer & Sailing activities) */}
                  {(activity.isSummer || activity.isSailing) && activity.highlights && activity.highlights.length > 0 && (
                    <div style={{ margin: '0 auto 48px', maxWidth: activity.isSailing ? '1100px' : '960px' }}>
                      <h4 className="highlights-title">Highlights include:</h4>
                      <div className={`highlights-grid ${activity.isSailing ? 'four-cols' : ''}`}>
                        {activity.highlights.map((highlight, idx) => {
                          // Select icon based on activity type and index
                          let icon = null;
                          if (activity.isSailing) {
                    if (idx === 0) {
                      icon = (
                        <svg xmlns="http://www.w3.org/2000/svg" width="29" height="35" viewBox="0 0 29 35" fill="none">
                          <path d="M25.5 9.5H3.1C2.67565 9.5 2.26869 9.66857 1.96863 9.96863C1.66857 10.2687 1.5 10.6757 1.5 11.1V31.9C1.5 32.3243 1.66857 32.7313 1.96863 33.0314C2.26869 33.3314 2.67565 33.5 3.1 33.5H25.5C25.9243 33.5 26.3313 33.3314 26.6314 33.0314C26.9314 32.7313 27.1 32.3243 27.1 31.9V11.1C27.1 10.6757 26.9314 10.2687 26.6314 9.96863C26.3313 9.66857 25.9243 9.5 25.5 9.5Z" stroke="#5D765D" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                          <path d="M8.69922 12.7V7.1C8.69922 6.3646 8.84407 5.6364 9.12549 4.95697C9.40692 4.27755 9.81941 3.66021 10.3394 3.1402C10.8594 2.62019 11.4768 2.2077 12.1562 1.92627C12.8356 1.64485 13.5638 1.5 14.2992 1.5C15.0346 1.5 15.7628 1.64485 16.4422 1.92627C17.1217 2.2077 17.739 2.62019 18.259 3.1402C18.779 3.66021 19.1915 4.27755 19.4729 4.95697C19.7544 5.6364 19.8992 6.3646 19.8992 7.1V12.7" stroke="#5D765D" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      );
                    } else if (idx === 1) {
                      icon = (
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="32" viewBox="0 0 18 32" fill="none">
                          <path d="M1.125 0C0.826632 0 0.540484 0.120408 0.329506 0.334735C0.118527 0.549062 5.30748e-07 0.839753 5.30748e-07 1.14286V12.5714C-0.000752096 14.7989 0.798964 16.95 2.24898 18.6208C3.69899 20.2917 5.69956 21.3673 7.875 21.6457V29.7143H4.5C4.20163 29.7143 3.91548 29.8347 3.70451 30.049C3.49353 30.2633 3.375 30.554 3.375 30.8571C3.375 31.1602 3.49353 31.4509 3.70451 31.6653C3.91548 31.8796 4.20163 32 4.5 32H13.5C13.7984 32 14.0845 31.8796 14.2955 31.6653C14.5065 31.4509 14.625 31.1602 14.625 30.8571C14.625 30.554 14.5065 30.2633 14.2955 30.049C14.0845 29.8347 13.7984 29.7143 13.5 29.7143H10.125V21.6457C12.3004 21.6457 14.301 20.2917 15.751 18.6208C17.201 16.95 18.0008 14.7989 18 12.5714V1.14286C18 0.839753 17.8815 0.549062 17.6705 0.334735C17.4595 0.120408 17.1734 0 16.875 0H1.125ZM2.25 6.85714V2.28571H15.75V6.85714H2.25ZM15.1493 12.1211C15.0052 13.4405 14.4537 14.6796 13.5738 15.661C12.6938 16.6423 11.5307 17.3155 10.251 17.584C9.9586 17.6452 9.65423 17.5859 9.40485 17.4192C9.15548 17.2525 8.98152 16.9919 8.92125 16.6949C8.86098 16.3978 8.91933 16.0886 9.08348 15.8353C9.24762 15.5819 9.5041 15.4052 9.7965 15.344C10.6104 15.1731 11.3502 14.745 11.9099 14.1209C12.4697 13.4968 12.8207 12.7088 12.9128 11.8697C12.929 11.7205 12.974 11.5761 13.0452 11.4446C13.1164 11.313 13.2125 11.1971 13.3278 11.1033C13.4431 11.0094 13.5755 10.9396 13.7174 10.8978C13.8593 10.856 14.0079 10.8429 14.1548 10.8594C14.3016 10.8759 14.4438 10.9217 14.5733 10.994C14.7027 11.0664 14.8169 11.1639 14.9092 11.281C15.0016 11.3982 15.0703 11.5327 15.1115 11.6768C15.1527 11.821 15.1655 11.972 15.1493 12.1211Z" fill="#5D765D"/>
                        </svg>
                      );
                    } else if (idx === 2) {
                      icon = (
                        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32" fill="none">
                          <path d="M11.8634 5.31928C13.2607 2.87585 15.5621 1.09287 18.2614 0.362577C20.9608 -0.367719 23.8369 0.0144924 26.2572 1.42513C28.6774 2.83576 30.4434 5.15927 31.1668 7.88451C31.8902 10.6097 31.5116 13.5135 30.1143 15.9569L29.7241 16.6409C29.6472 16.7753 29.5447 16.8931 29.4227 16.9876C29.3006 17.0821 29.1613 17.1514 29.0127 17.1915C28.8641 17.2316 28.7092 17.2417 28.5567 17.2213C28.4042 17.2009 28.2572 17.1504 28.1241 17.0727L21.0092 12.9248L17.305 19.4697C20.2786 19.8243 22.9089 21.3766 24.8648 23.5892C24.0494 23.7228 23.3197 24.1773 22.8355 24.8531C21.017 22.9494 18.6006 21.7548 16 21.7548C13.3994 21.7548 10.983 22.9494 9.16293 24.8531C8.67914 24.1777 7.95007 23.7232 7.13522 23.5892C9.07083 21.3986 11.6667 19.8574 14.6014 19.4807L18.9815 11.7428L11.9024 7.61701C11.7691 7.53946 11.6523 7.43615 11.5585 7.31298C11.4648 7.1898 11.396 7.04919 11.3562 6.89917C11.3163 6.74914 11.3061 6.59266 11.3262 6.43866C11.3463 6.28466 11.3962 6.13617 11.4732 6.00167L11.8634 5.31928ZM14.0956 6.16556L17.1645 7.95426C17.998 6.66356 18.841 5.60138 19.8853 4.64163C20.762 3.8488 21.7171 3.14908 22.7356 2.5535C21.1025 2.19417 19.3995 2.3476 17.8552 2.99322C16.3109 3.63884 14.999 4.74578 14.0956 6.16556ZM23.1649 11.4513C24.0297 9.88006 24.4449 8.63034 24.5947 7.42474C24.7149 6.44766 24.6681 5.44693 24.4948 4.2571C23.2179 4.98203 22.2626 5.65496 21.4603 6.39092C20.6283 7.15526 19.929 8.01572 19.1953 9.13779L23.1649 11.4513ZM25.1926 12.6332L28.274 14.4298C29.0536 12.9038 29.3437 11.1707 29.104 9.47079C28.8643 7.77086 28.1067 6.18834 26.9362 4.94263C27.0311 5.86559 27.0248 6.7963 26.9175 7.71787C26.7208 9.30957 26.1744 10.8587 25.1926 12.6348M7.74868 26.3408C7.67061 26.0949 7.5149 25.8815 7.30538 25.7334C7.09586 25.5853 6.84405 25.5105 6.58845 25.5205C6.33286 25.5305 6.08754 25.6247 5.89001 25.7888C5.69248 25.9529 5.55361 26.1778 5.49463 26.429C5.16683 27.8332 4.54712 28.5786 3.86966 29.0041C3.15161 29.4549 2.23063 29.6361 1.17073 29.6361C0.860234 29.6361 0.562454 29.7606 0.342899 29.9823C0.123345 30.2039 0 30.5046 0 30.818C0 31.1315 0.123345 31.4322 0.342899 31.6538C0.562454 31.8755 0.860234 32 1.17073 32C2.45385 32 3.87122 31.7873 5.10595 31.0119C5.76663 30.5967 6.33183 30.0438 6.76371 29.3902C9.18634 32.3309 13.6476 32.3168 16 29.3445C18.3945 32.3688 22.9713 32.3309 25.3612 29.2342C26.6849 30.9804 28.7485 32 30.8293 32C31.1398 32 31.4375 31.8755 31.6571 31.6538C31.8767 31.4322 32 31.1315 32 30.818C32 30.5046 31.8767 30.2039 31.6571 29.9823C31.4375 29.7606 31.1398 29.6361 30.8293 29.6361C28.9826 29.6361 27.1079 28.3801 26.4835 26.3518C26.4096 26.1121 26.2619 25.9023 26.062 25.7529C25.862 25.6036 25.6201 25.5224 25.3714 25.5212C25.1227 25.5199 24.88 25.5987 24.6786 25.7461C24.4772 25.8935 24.3276 26.1018 24.2513 26.3408C23.0275 30.1861 18.304 30.1215 17.1099 26.5047C17.0318 26.2699 16.8827 26.0659 16.6835 25.9213C16.4844 25.7767 16.2453 25.6989 16 25.6989C15.7547 25.6989 15.5156 25.7767 15.3165 25.9213C15.1173 26.0659 14.9682 26.2699 14.8901 26.5047C13.696 30.1215 8.97249 30.1845 7.74868 26.3408Z" fill="#5D765D"/>
                        </svg>
                      );
                    } else if (idx === 3) {
                      icon = (
                        <svg xmlns="http://www.w3.org/2000/svg" width="34" height="35" viewBox="0 0 34 35" fill="none">
                          <path d="M12.4474 23.3947H5.71053L12.4474 15.8158M12.4474 23.3947V1.5C20.8634 1.5 29.2895 12.4541 29.2895 23.3947H12.4474ZM12.4474 23.3947V28.4474M23.9429 33.1438L31.8158 28.4474H1.5L3.18421 33.5H22.6486C23.1043 33.5002 23.5515 33.3771 23.9429 33.1438Z" stroke="#5D765D" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                          <path d="M20.8691 15.8157H30.9744" stroke="#5D765D" strokeWidth="2.5" strokeLinecap="round"/>
                        </svg>
                      );
                    }
                          } else {
                            if (idx === 0) {
                              // Music note icon
                              icon = (
                                <svg xmlns="http://www.w3.org/2000/svg" width="28" height="32" viewBox="0 0 28 32" fill="none">
                                  <path d="M27.9875 21.3515V1.78342C27.9863 1.51621 27.9259 1.25272 27.8106 1.01251C27.6954 0.772293 27.5284 0.561527 27.322 0.395863C27.1185 0.228684 26.8807 0.109945 26.6262 0.0483753C26.3716 -0.013194 26.1066 -0.0160282 25.8508 0.0400807L10.088 3.59791C9.6989 3.68704 9.35139 3.90842 9.10297 4.22543C8.85456 4.54244 8.72013 4.93608 8.72192 5.34124V20.1774C7.52629 19.6041 6.17986 19.44 4.88463 19.7097C3.5894 19.9795 2.41521 20.6686 1.5382 21.6735C0.661194 22.6785 0.128663 23.9452 0.0204951 25.2837C-0.0876726 26.6221 0.234356 27.9601 0.93827 29.0969C1.64218 30.2337 2.69003 31.108 3.92461 31.5887C5.15919 32.0694 6.51394 32.1305 7.78562 31.7629C9.0573 31.3953 10.1773 30.6188 10.9777 29.5498C11.7781 28.4809 12.2157 27.1772 12.2248 25.8343C12.2429 25.5262 12.2429 25.2173 12.2248 24.9093V6.76437L24.4847 4.00706V16.6195C23.2884 16.0459 21.9411 15.8819 20.6453 16.1523C19.3494 16.4227 18.1748 17.1127 17.298 18.1189C16.4212 19.1251 15.8895 20.3931 15.7826 21.7324C15.6758 23.0717 15.9997 24.4101 16.7056 25.5465C17.4115 26.6829 18.4613 27.556 19.6974 28.0347C20.9336 28.5135 22.2892 28.5719 23.5609 28.2014C24.8325 27.8308 25.9514 27.0512 26.7496 25.9796C27.5478 24.9081 27.9822 23.6024 27.9875 22.2587C28.0042 21.9565 28.0042 21.6536 27.9875 21.3515Z" fill="#5D765D"/>
                                </svg>
                              );
                            } else if (idx === 1) {
                              // Firework/burst icon
                              icon = (
                                <svg xmlns="http://www.w3.org/2000/svg" width="36" height="32" viewBox="0 0 36 32" fill="none">
                                  <path d="M20.9846 23.2524C20.5954 22.2068 21.8778 21.4028 22.6373 22.1171L22.7419 22.231L27.6282 28.2009C27.8334 28.4541 27.9832 28.7479 28.0679 29.0633C28.1527 29.3786 28.1704 29.7084 28.1199 30.0311C28.0695 30.3539 27.9519 30.6623 27.7751 30.9362C27.5982 31.2101 27.3659 31.4435 27.0934 31.621C26.8209 31.7985 26.5142 31.9162 26.1935 31.9664C25.8727 32.0166 25.545 31.9982 25.2318 31.9123C24.9186 31.8265 24.6269 31.6752 24.3757 31.4683C24.1245 31.2613 23.9195 31.0034 23.774 30.7114L23.6814 30.494L20.9846 23.2524ZM22.0853 17.2377L22.231 17.2825L29.4284 19.9966C29.732 20.1118 30.0081 20.2901 30.2387 20.5199C30.4693 20.7497 30.6492 21.0258 30.7666 21.3302C30.8841 21.6346 30.9364 21.9606 30.9203 22.2867C30.9042 22.6129 30.82 22.932 30.6731 23.2232C30.5263 23.5144 30.3201 23.7712 30.068 23.9768C29.8159 24.1825 29.5236 24.3323 29.2101 24.4166C28.8966 24.501 28.5689 24.5178 28.2485 24.4662C27.9281 24.4145 27.6221 24.2955 27.3504 24.1169L27.1498 23.9668L21.2177 19.0511C20.3605 18.3437 21.072 17.0013 22.0853 17.2394V17.2377ZM36 16.0023C36 17.3636 34.8513 18.4161 33.5311 18.3212L33.31 18.2953L25.7302 17.0237C24.6467 16.8426 24.5867 15.3535 25.5485 15.0257L25.7302 14.9808L33.31 13.7092C33.6411 13.6535 33.9803 13.6712 34.3039 13.7609C34.6275 13.8506 34.9278 14.0102 35.1839 14.2287C35.44 14.4471 35.6456 14.7191 35.7866 15.0257C35.9275 15.3323 36.0004 15.6662 36 16.004V16.0023ZM30.6165 8.66932C31.2903 9.84259 30.8223 11.3282 29.6427 11.9131L29.4267 12.008L22.2293 14.722C21.192 15.1137 20.3948 13.8231 21.1029 13.0587L21.2143 12.9535L27.1481 8.03609C27.4071 7.8215 27.7095 7.66627 28.0342 7.58122C28.3589 7.49616 28.6981 7.48333 29.0282 7.54359C29.3583 7.60386 29.6714 7.73579 29.9457 7.9302C30.22 8.12461 30.4489 8.37683 30.6165 8.66932ZM26.999 0.313184C28.1614 0.989543 28.4957 2.501 27.7756 3.60181L27.6265 3.80368L22.7419 9.77358C22.039 10.6363 20.7051 9.92024 20.9417 8.90052L20.9846 8.75386L23.6814 1.50889C23.7991 1.19277 23.9838 0.906247 24.2226 0.669234C24.4614 0.43222 24.7487 0.250411 25.0645 0.13645C25.3802 0.0224885 25.7168 -0.0208888 26.0509 0.00933437C26.385 0.0395575 26.7085 0.142655 26.999 0.311459V0.313184ZM13.254 22.231C13.9569 21.3683 15.2908 22.0843 15.0542 23.104L15.0113 23.2507L12.3144 30.4957C12.2 30.8013 12.0228 31.0791 11.7945 31.3112C11.5661 31.5432 11.2918 31.7243 10.9893 31.8425C10.6868 31.9606 10.3629 32.0133 10.0388 31.9971C9.71469 31.9809 9.39762 31.8962 9.10825 31.7484C8.81888 31.6006 8.56371 31.393 8.35938 31.1393C8.15505 30.8856 8.00613 30.5915 7.92235 30.276C7.83856 29.9605 7.82178 29.6307 7.87311 29.3083C7.92444 28.9858 8.04271 28.6779 8.22023 28.4045L8.36767 28.2026L13.254 22.231ZM14.8913 18.9458L14.7781 19.0511L8.84601 23.9685C8.59446 24.175 8.30247 24.3258 7.9891 24.411C7.67573 24.4963 7.34802 24.5141 7.02735 24.4633C6.70667 24.4126 6.40023 24.2943 6.12803 24.1163C5.85583 23.9383 5.62397 23.7046 5.44758 23.4303C5.2712 23.156 5.15424 22.8475 5.10436 22.5246C5.05447 22.2018 5.07276 21.8721 5.15805 21.5569C5.24334 21.2416 5.3937 20.9481 5.59933 20.6953C5.80496 20.4425 6.06124 20.2362 6.35144 20.0898L6.56747 19.9966L13.7649 17.2825C14.8021 16.8909 15.5994 18.1815 14.8913 18.9458ZM2.46471 13.6833L2.68588 13.7092L10.2656 14.9808C11.3492 15.1637 11.4092 16.651 10.4473 16.9789L10.2656 17.0237L2.68588 18.2953C2.36457 18.3488 2.03566 18.3332 1.72075 18.2497C1.40584 18.1661 1.11205 18.0165 0.858657 17.8106C0.605269 17.6047 0.398014 17.3472 0.2505 17.055C0.102985 16.7629 0.0185465 16.4426 0.00272656 16.1152C-0.0130934 15.7879 0.0400631 15.4608 0.158707 15.1556C0.27735 14.8504 0.458798 14.5739 0.691138 14.3442C0.923478 14.1146 1.20146 13.937 1.50683 13.8231C1.81219 13.7092 2.13805 13.6615 2.46299 13.6833H2.46471ZM8.64542 7.88771L8.84601 8.03782L14.7781 12.9535C15.6354 13.6609 14.9239 15.0033 13.9106 14.7652L13.7649 14.722L6.56747 12.008C6.26382 11.8928 5.98771 11.7145 5.75712 11.4847C5.52654 11.2549 5.34666 10.9788 5.22922 10.6744C5.11178 10.3699 5.05941 10.044 5.07552 9.71786C5.09163 9.39169 5.17586 9.0726 5.32273 8.78139C5.46959 8.49018 5.67579 8.23338 5.92788 8.02775C6.17997 7.82211 6.4723 7.67225 6.7858 7.58793C7.0993 7.50361 7.42693 7.48673 7.74735 7.53838C8.06777 7.59003 8.37378 7.70906 8.64542 7.88771ZM12.2218 1.29321L12.3144 1.51061L15.0113 8.75386C15.4005 9.79946 14.118 10.6 13.3585 9.88745L13.254 9.7753L8.36767 3.80368C8.16249 3.55052 8.01265 3.25667 7.92792 2.94131C7.84319 2.62594 7.82548 2.29614 7.87594 1.97342C7.9264 1.65071 8.0439 1.34232 8.22077 1.06838C8.39765 0.794441 8.62992 0.561106 8.90244 0.383596C9.17496 0.206086 9.4816 0.0883892 9.80237 0.0381836C10.1231 -0.0120219 10.4508 0.00639159 10.764 0.0922231C11.0773 0.178055 11.369 0.329376 11.6202 0.536315C11.8713 0.743254 12.0764 1.00116 12.2218 1.29321ZM17.9979 1.33635C16.5715 1.33635 15.4845 2.62523 15.7194 4.04351L16.983 11.6715C17.175 12.8258 18.8209 12.8258 19.0129 11.6715L20.2765 4.04351C20.3318 3.71045 20.3143 3.36926 20.2252 3.04368C20.1362 2.71811 19.9777 2.41598 19.7608 2.15831C19.544 1.90064 19.2739 1.69363 18.9695 1.55168C18.665 1.40972 18.3335 1.33624 17.9979 1.33635ZM19.0129 20.3331C18.8209 19.1788 17.175 19.1788 16.983 20.3331L15.7194 27.9611C15.6648 28.2938 15.6828 28.6345 15.7722 28.9595C15.8615 29.2846 16.0201 29.5861 16.2369 29.8433C16.4537 30.1005 16.7235 30.3071 17.0276 30.4488C17.3317 30.5905 17.6628 30.6639 17.9979 30.6639C18.333 30.6639 18.6641 30.5905 18.9682 30.4488C19.2723 30.3071 19.5421 30.1005 19.7589 29.8433C19.9757 30.5905 19.9757 30.5905" fill="#5D765D"/>
                                </svg>
                              );
                            } else {
                              // Microphone icon
                              icon = (
                                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32" fill="none">
                                  <path fillRule="evenodd" clipRule="evenodd" d="M28.9689 3.0311C27.4303 1.49285 25.4461 0.478481 23.2982 0.132068C21.1503 -0.214345 18.9478 0.124809 17.0036 1.10136C15.0594 2.07791 13.4723 3.64221 12.4678 5.57209C11.4632 7.50196 11.0923 9.69929 11.4076 11.852L11.4606 12.2105L0.999191 24.3399C0.320716 25.1264 -0.0352363 26.1403 0.00275607 27.1783C0.0407484 28.2163 0.469874 29.2016 1.20403 29.9364L2.06179 30.796C2.79658 31.5301 3.78182 31.9593 4.81983 31.9972C5.85783 32.0352 6.87181 31.6793 7.6583 31.0008L19.7895 20.5394L20.148 20.5906C22.3007 20.9059 24.498 20.5349 26.4279 19.5304C28.3578 18.5258 29.9221 16.9387 30.8986 14.9945C31.8752 13.0504 32.2143 10.8479 31.8679 8.69997C31.5215 6.55205 30.5072 4.56972 28.9689 3.0311ZM16.2707 4.96793C17.1755 4.06294 18.294 3.40081 19.5226 3.0428C20.7513 2.68479 22.0503 2.64248 23.2997 2.91977C24.549 3.19707 25.7082 3.78501 26.67 4.6292C27.6318 5.47339 28.3651 6.54654 28.8021 7.74935C29.2391 8.95216 29.3656 10.2458 29.17 11.5104C28.9743 12.7751 28.4628 13.97 27.6828 14.9846C26.9029 15.9991 25.8796 16.8006 24.7076 17.3147C23.5357 17.8288 22.253 18.039 20.9783 17.9258L14.0705 11.018C13.9714 9.90994 14.1172 8.79364 14.4974 7.74815C14.8776 6.70265 15.483 5.75351 16.2707 4.96793ZM3.07502 26.1322L13.3682 14.2003L17.8015 18.6318L5.86778 28.925C5.60569 29.1512 5.26775 29.27 4.92175 29.2574C4.57574 29.2449 4.24729 29.1019 4.00228 28.8573L3.14269 27.9995C2.89806 27.7545 2.75512 27.4261 2.74257 27.0801C2.73002 26.7341 2.84878 26.3943 3.07502 26.1322Z" fill="#5D765D"/>
                                </svg>
                              );
                            }
                          }

                          return (
                            <div key={idx} className="highlight-card">
                              <div className="highlight-card-icon">
                                {icon}
                              </div>
                              <p className="highlight-card-text">{highlight}</p>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Booking / Inquiry Buttons */}
                  <div className="detail-buttons">
                    <Link href="/book-your-stay#booking" className="btn-book" style={{ padding: '16px 44px' }}>Book your stay</Link>
                    <Link href="/#queries" className="btn-inquire" style={{ padding: '16px 44px' }}>Inquire</Link>
                  </div>

                  {/* Perfect For Section */}
                  {activity.stats && activity.stats.length > 0 && (
                    <div className="section-divider">
                      <h3 className="perfect-for-title">Perfect For</h3>
                      <div className="perfect-for-list">
                        {activity.stats.map((stat, i) => (
                           <React.Fragment key={i}>
                             <span className="perfect-for-item">{stat}</span>
                             {i < activity.stats.length - 1 && (
                               <div style={{ width: '1px', height: '24px', background: '#D1D1D1' }} />
                             )}
                           </React.Fragment>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Booking Insight & Stay Advice Section */}
                  <div className="section-divider" style={{ marginBottom: 0 }}>
                    {!activity.title.toLowerCase().includes('cannes') && !activity.title.toLowerCase().includes('polo') && !activity.isSummer && !activity.isSailing && (
                      <>
                        <h3 className="booking-insight-title">Booking Insight</h3>
                        <p className="booking-insight-text">
                          This period books early and commands premium rates
                        </p>
                      </>
                    )}
                    {!activity.title.toLowerCase().includes('polo') && !activity.isSummer && !activity.isSailing && (
                      <div className="footer-note" style={{ marginTop: activity.title.toLowerCase().includes('cannes') ? '40px' : '0' }}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" style={{ minWidth: '24px', flexShrink: 0 }}>
                          <path d="M12 24C10.54 23.82 9.09 23.425 7.65 22.815C6.21 22.205 4.925 21.33 3.795 20.19C2.665 19.05 1.75 17.61 1.05 15.87C0.35 14.13 0 12.04 0 9.6V8.4H1.2C2.22 8.4 3.27 8.53 4.35 8.79C5.43 9.05 6.44 9.44 7.38 9.96C7.62 8.24 8.165 6.475 9.015 4.665C9.865 2.855 10.86 1.3 12 0C13.14 1.3 14.135 2.855 14.985 4.665C15.835 6.475 16.38 8.24 16.62 9.96C17.56 9.44 18.57 9.05 19.65 8.79C20.73 8.53 21.78 8.4 22.8 8.4H24V9.6C24 12.04 23.65 14.13 22.95 15.87C22.25 17.61 21.335 19.05 20.205 20.19C19.075 21.33 17.795 22.205 16.365 22.815C14.935 23.425 13.48 23.82 12 24ZM11.94 21.54C11.72 18.22 10.735 15.71 8.985 14.01C7.235 12.31 5.06 11.26 2.46 10.86C2.68 14.28 3.695 16.83 5.505 18.51C7.315 20.19 9.46 21.2 11.94 21.54ZM12 13.92C12.3 13.48 12.665 13.025 13.095 12.555C13.525 12.085 13.94 11.68 14.34 11.34C14.3 10.2 14.075 9.01 13.665 7.77C13.255 6.53 12.7 5.32 12 4.14C11.3 5.32 10.745 6.53 10.335 7.77C9.925 9.01 9.7 10.2 9.66 11.34C10.06 11.68 10.48 12.085 10.92 12.555C11.36 13.025 11.72 13.48 12 13.92ZM14.34 21C15.08 20.76 15.85 20.41 16.65 19.95C17.45 19.49 18.195 18.865 18.885 18.075C19.575 17.285 20.165 16.3 20.655 15.12C21.145 13.94 21.44 12.52 21.54 10.86C19.66 11.14 18.01 11.765 16.59 12.735C15.17 13.705 14.08 14.94 13.32 16.44C13.56 17.08 13.765 17.78 13.935 18.54C14.105 19.3 14.24 20.12 14.34 21Z" fill="#5D765D" />
                        </svg>
                        <span>{getFooterNote(activity.title)}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ActivitiesSection;
