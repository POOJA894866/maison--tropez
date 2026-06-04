'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import HeroSection from './HeroSection';
import HomeComfortsGallery from './HomeComfortsGallery';
import ReviewsSection from './ReviewsSection';
import BookingSection from './BookingSection';
import StepsSection from './StepsSection';
import WhyBookDirectly from './WhyBookDirectly';
import ConfidenceSection from './ConfidenceSection';
import PlatformBookingSection from './PlatformBookingSection';
import GetInTouchSection from './GetInTouchSection';
import QueriesSection from './QueriesSection';
import OtherOptionsSection from './OtherOptionsSection';
import RetreatsGatheringsSection from './RetreatsGatheringsSection';
import ExploreVillaSection from './ExploreVillaSection';
import SurroundingsContent from './SurroundingsContent';
import ActivitiesSection from './ActivitiesSection';
import ActivityDetailContent from './ActivityDetailContent';
import PropertyDetailsPage from './property-details/page';

export default function HomeClientOrchestrator({
  page,
  villaData,
  surroundingsData,
  activitiesData,
}) {
  const [currentView, setCurrentView] = useState('home'); // 'home', 'explore', 'surroundings', 'activities', 'activities-detail', 'guide'
  const [selectedActivity, setSelectedActivity] = useState(null);

  const getImageUrl = (img) => {
    if (!img) return null;
    const url = img.url || img.meta?.download_url;
    if (!url) return null;
    return url.startsWith('http') ? url : `${process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000'}${url}`;
  };

  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash;
      if (hash === '#explore-villa') {
        setCurrentView('explore');
      } else if (hash === '#surroundings') {
        setCurrentView('surroundings');
      } else if (hash === '#activities' || hash === '#activities-section') {
        setCurrentView('activities');
      } else if (hash.startsWith('#activities/')) {
        const slug = hash.substring('#activities/'.length);
        const act = activitiesData?.activities?.find(a =>
          a.title.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, '') === slug
        );
        if (act) {
          setSelectedActivity(act);
          setCurrentView('activities-detail');
        } else {
          setCurrentView('activities');
        }
      } else if (hash === '#guide' || hash === '#guide-section') {
        setCurrentView('guide');
      } else {
        setCurrentView('home');
      }

      // Smooth scroll back to top of the new page view immediately
      window.scrollTo({ top: 0, behavior: 'instant' });
    };

    handleHash(); // initial check
    window.addEventListener('hashchange', handleHash);

    // Also listen to custom navigation events if needed
    return () => window.removeEventListener('hashchange', handleHash);
  }, [activitiesData]);

  // Map comforts images dynamically from the CMS
  const comfortsImages = page.home_comforts_images?.map(item => getImageUrl(item.image)).filter(Boolean) || [];

  // Map dynamic slideshow items for Retreats & Gatherings
  const baseRetreatsSlide = {
    imageUrl: getImageUrl(page.rg_image) || '/images/ret1.png',
    heading: page.rg_heading,
    description: page.rg_description,
    captionTitle: page.rg_image_caption_title || 'Yoga and wellness retreats',
    captionDesc: page.rg_image_caption_desc || 'The forest and silence create the perfect foundation for practice and restoration.'
  };

  const additionalRetreatsSlides = page.retreats_slides && page.retreats_slides.length > 0 
    ? page.retreats_slides.map(slide => ({
        imageUrl: getImageUrl(slide.image),
        heading: slide.heading,
        description: slide.description,
        captionTitle: slide.caption_title,
        captionDesc: slide.caption_desc
      }))
    : [
        {
          imageUrl: getImageUrl(page.ps_image_left) || '/images/dis1.png',
          heading: 'Inspiring Creative Escapes',
          description: 'Find inspiration within our serene gardens and softly lit interiors. Ideal for creative workshops, writing retreats, or immersive art sessions.',
          captionTitle: 'Creative Workshops',
          captionDesc: 'Artists and writers find space and quiet light to organize inspiring retreats.'
        },
        {
          imageUrl: getImageUrl(page.ps_image_right) || '/images/dis2.png',
          heading: 'Intimate Family Gatherings',
          description: 'Reconnect with your loved ones in private, elegant spaces. From sunlit brunches to alfresco dinners under the starlit sky.',
          captionTitle: 'Family Gatherings',
          captionDesc: 'Reconnect with loved ones in private spaces designed for slow summer days.'
        }
      ];

  const retreatsSlides = [baseRetreatsSlide, ...additionalRetreatsSlides].filter(s => s.imageUrl);

  return (
    <div className="view-transition-wrapper" style={{ minHeight: '80vh' }}>
      {/* ── View 1: Main Homepage ── */}
      {currentView === 'home' && (
        <div className="fade-in-view">
          <HeroSection
            title={page.hero_title}
            description={page.hero_description}
            finePrint={page.hero_fine_print}
            imageUrl={getImageUrl(page.hero_image)}
          />

          {/* Stats Section */}
          <div id="property-details-stats" className="stats-wrapper" style={{ backgroundColor: '#DEE3DE', width: '100%' }}>
            <div className="hero-stats" style={{ maxWidth: '1400px', margin: '0 auto' }}>
              <div className="stat-item"><span className="stat-number">100</span><span className="stat-desc">Square meters Villa</span></div>
              <div className="stat-divider"></div>
              <div className="stat-item"><span className="stat-number">5000</span><span className="stat-desc">m² of Parkland</span></div>
              <div className="stat-divider"></div>
              <div className="stat-item"><span className="stat-number">4</span><span className="stat-desc">Bedrooms</span></div>
              <div className="stat-divider"></div>
              <div className="stat-item"><span className="stat-number">8</span><span className="stat-desc">People's Stay</span></div>
              <div className="stat-divider"></div>
              <div className="stat-item"><span className="stat-number">∞</span><span className="stat-desc">Opportunities for Activities</span></div>
            </div>
          </div>

          {/* Private Setting Section */}
          {page.ps_heading && (
            <section className="private-setting-section">
              <div className="private-setting-inner">
                <div className="ps-left">
                  <span className="ps-label" data-reveal>{page.ps_label}</span>
                  <h2 className="ps-heading" data-reveal>{page.ps_heading}</h2>
                  {page.ps_image_left && (
                    <div className="ps-image-left" data-reveal>
                      <Image
                        src={getImageUrl(page.ps_image_left)}
                        alt={page.ps_heading}
                        fill
                        style={{ objectFit: 'cover' }}
                        unoptimized
                      />
                    </div>
                  )}
                </div>
                <div className="ps-right">
                  {page.ps_image_right && (
                    <div className="ps-image-right" data-reveal>
                      <Image
                        src={getImageUrl(page.ps_image_right)}
                        alt={page.ps_heading}
                        fill
                        style={{ objectFit: 'cover' }}
                        unoptimized
                      />
                    </div>
                  )}
                  <p className="ps-description" data-reveal>{page.ps_description}</p>
                  <a href="#explore-villa" className="ps-discover-btn" data-reveal>
                    Discover
                  </a>
                </div>
              </div>
            </section>
          )}

          {/* Rooms & Amenities Section (HOMEPAGE INTRODUCTION) */}
          {page.ra_heading && (
            <section className="ra-section">
              <div className="ra-inner" data-reveal>
                <div className="ra-image-col">
                  {page.ra_image ? (
                    <Image
                      src={getImageUrl(page.ra_image)}
                      alt={page.ra_heading}
                      fill
                      className="ra-img"
                      unoptimized
                    />
                  ) : (
                    <div className="ra-img-placeholder" />
                  )}
                </div>
                <div className="ra-content-col">
                  <span className="ra-label">{page.ra_label}</span>
                  <h2 className="ra-heading">{page.ra_heading}</h2>
                  <p className="ra-description">{page.ra_description}</p>
                  <div className="ra-features">
                    <div>
                      <h3 className="ra-feature-title">{page.ra_feature1_title}</h3>
                      <p className="ra-feature-desc">{page.ra_feature1_desc}</p>
                    </div>
                    <div>
                      <h3 className="ra-feature-title">{page.ra_feature2_title}</h3>
                      <p className="ra-feature-desc">{page.ra_feature2_desc}</p>
                    </div>
                  </div>
                  {page.ra_button_text && (
                    <a href="#explore-villa" className="ra-discover-btn">
                      {page.ra_button_text}
                    </a>
                  )}
                </div>
              </div>
            </section>
          )}

          {/* Retreats & Gatherings Section */}
          {page.rg_heading && retreatsSlides.length > 0 && (
            <RetreatsGatheringsSection
              slides={retreatsSlides}
              label={page.rg_label}
              heading={page.rg_heading}
              description={page.rg_description}
              button1Text={page.rg_button1_text || 'Inquire'}
            />
          )}

          {/* Home Comforts Section */}
          <HomeComfortsGallery
            cmsImages={comfortsImages}
            label={page.hc_label}
            topHeading={page.hc_top_heading}
            topDescription={page.hc_top_description}
            topButtonText={page.hc_top_button}
            bottomHeading={page.hc_bottom_heading}
            bottomDescription={page.hc_bottom_description}
          />

          {/* Essentials Section */}
          {page.olp_heading && (
            <section className="olp-section">
              <div className="olp-grid">
                <div className="olp-col">
                  <div>
                    <span className="olp-label">{page.olp_label || 'Essentials'}</span>
                    <h2 className="olp-heading">{page.olp_heading}</h2>
                    <div className="olp-description-wrapper">
                      {page.olp_description_1 && <p className="olp-description">{page.olp_description_1}</p>}
                      {page.olp_description_2 && <p className="olp-description">{page.olp_description_2}</p>}
                    </div>
                    {page.olp_button_text && (
                      <a href="#explore-villa" className="olp-btn">
                        {page.olp_button_text}
                      </a>
                    )}
                  </div>

                  {page.olp_outdoor_image && (
                    <div className="olp-card" data-reveal>
                      <div className="olp-image-wrapper">
                        <Image
                          src={getImageUrl(page.olp_outdoor_image)}
                          alt={page.olp_outdoor_title || 'Outdoor living'}
                          fill
                          style={{ objectFit: 'cover' }}
                          unoptimized
                        />
                      </div>
                      <h3 className="olp-card-title">{page.olp_outdoor_title || 'Outdoor living'}</h3>
                      {page.olp_outdoor_desc && <p className="olp-card-desc">{page.olp_outdoor_desc}</p>}
                    </div>
                  )}
                </div>

                <div className="olp-col">
                  {page.olp_pool_image && (
                    <div className="olp-card pool-card" data-reveal>
                      <div className="olp-image-wrapper">
                        <Image
                          src={getImageUrl(page.olp_pool_image)}
                          alt={page.olp_pool_title || 'Pool'}
                          fill
                          style={{ objectFit: 'cover' }}
                          unoptimized
                        />
                      </div>
                      <h3 className="olp-card-title">{page.olp_pool_title || 'Pool'}</h3>
                      {page.olp_pool_desc && <p className="olp-card-desc">{page.olp_pool_desc}</p>}
                    </div>
                  )}

                </div>
              </div>
            </section>
          )}

          {/* Surroundings Section */}
          {page.sur_heading && (
            <section className="sur-section" id="surroundings-intro">
              <div className="sur-inner">
                <div className="sur-images-col">
                  <div className="sur-inner-col">
                    {page.sur_image_left && (
                      <div className="sur-image-left-wrapper" data-reveal>
                        <Image
                          src={getImageUrl(page.sur_image_left)}
                          alt={page.sur_heading}
                          fill
                          style={{ objectFit: 'cover' }}
                          unoptimized
                        />
                      </div>
                    )}

                  </div>
                  <div className="sur-inner-col">
                    {page.sur_image_right && (
                      <div className="sur-image-right-wrapper" data-reveal>
                        <Image
                          src={getImageUrl(page.sur_image_right)}
                          alt={page.sur_heading}
                          fill
                          style={{ objectFit: 'cover' }}
                          unoptimized
                        />
                      </div>
                    )}
                  </div>
                </div>
                <div className="sur-content-col" data-reveal>
                  <span className="sur-label">{page.sur_label || 'Surroundings'}</span>
                  <h2 className="sur-heading">{page.sur_heading}</h2>
                  <p className="sur-description">{page.sur_description}</p>
                  {page.sur_button_text && (
                    <a href="#surroundings" className="sur-btn">
                      {page.sur_button_text}
                    </a>
                  )}
                </div>
              </div>
            </section>
          )}



          {/* Reviews Section */}
          <ReviewsSection />
          <ConfidenceSection 
            label={page.book_label}
            heading={page.bwc_heading} 
            description={page.book_description}
            items={page.bwc_items} 
          />

          <PlatformBookingSection
            heading={page.pbp_heading}
            description={page.pbp_description}
            btn1Text={page.pbp_btn1_text}
            btn1Url={page.pbp_btn1_url}
            btn2Text={page.pbp_btn2_text}
            btn2Url={page.pbp_btn2_url}
            image={getImageUrl(page.pbp_image)}
          />

          {/* Location & Options */}
          <div id="location">
            <GetInTouchSection
              label={page.git_label}
              heading={page.git_heading}
              subheading={page.git_subheading}
              email={page.git_email}
              phone={page.git_phone}
              location={page.git_location}
              mapUrl={page.git_map_url}
            />
          </div>

          {/* Queries Section */}
          <QueriesSection 
            heading={page.qs_heading}
            subheading={page.qs_subheading}
            noteText={page.qs_note_text}
            buttonText={page.qs_button_text}
            image={getImageUrl(page.qs_image)}
          />
        </div>
      )}

      {/* ── View 2: Detailed Explore Villa Page ── */}
      {currentView === 'explore' && villaData && (
        <div className="fade-in-view" style={{ paddingTop: '80px' }}>
          <ExploreVillaSection cmsData={villaData} />
        </div>
      )}

      {/* ── View 3: Detailed Surroundings Page ── */}
      {currentView === 'surroundings' && surroundingsData && (
        <div className="fade-in-view" style={{ paddingTop: '80px' }}>
          <SurroundingsContent cmsData={surroundingsData} />
        </div>
      )}

      {/* ── View 4: Detailed Activities Page ── */}
      {currentView === 'activities' && activitiesData && (
        <div className="fade-in-view" style={{ paddingTop: '80px' }}>
          <ActivitiesSection cmsData={activitiesData} />
        </div>
      )}

      {/* ── View 4.1: Detailed Activity View ── */}
      {currentView === 'activities-detail' && selectedActivity && (
        <div className="fade-in-view" style={{ paddingTop: '80px' }}>
          <ActivityDetailContent activity={selectedActivity} />
        </div>
      )}

      {/* ── View 5: Detailed Residence Guide (Property Details) ── */}
      {currentView === 'guide' && (
        <div className="fade-in-view" style={{ paddingTop: '80px' }}>
          <PropertyDetailsPage />
        </div>
      )}
    </div>
  );
}
