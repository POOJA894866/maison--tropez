'use client';
import Image from 'next/image';
import { useState } from 'react';

export default function Footer() {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    setEmail('');
  };

  return (
    <footer className="site-footer">

      {/* ── Newsletter Bar ── */}
      <div className="footer-newsletter">
        <div className="footer-newsletter-inner">
          <div className="footer-nl-left">
            <p className="footer-nl-heading">Stay informed</p>
            <p className="footer-nl-sub">Receive updates about seasonal retreats and cultural events</p>
          </div>
          <div className="footer-nl-right">
            <form className="footer-nl-form" onSubmit={handleSubscribe}>
              <input
                type="email"
                className="footer-nl-input"
                placeholder="Your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button type="submit" className="footer-nl-btn">Subscribe</button>
            </form>
            <p className="footer-nl-privacy">
              We respect your privacy and handle data responsibly.{' '}
              <a href="#">We respect your privacy and handle data responsibly</a>
            </p>
          </div>
        </div>
      </div>

      {/* ── Main Footer Body ── */}
      <div className="footer-body">
        <div className="footer-body-inner">

          <div className="footer-logo-col" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <a href="/" className="footer-logo-link">
              <Image
                src="/images/logog.png"
                alt="Maison Tropez Brand"
                width={172}
                height={32}
                style={{ objectFit: 'contain', height: '32px', width: 'auto', filter: 'brightness(0) invert(1)' }}
              />
            </a>
            <div style={{ marginTop: '16px', fontSize: '14px', opacity: 0.8, color: '#FFFFFF', fontFamily: "'Noto Sans', sans-serif", lineHeight: '1.6' }}>
              © 2026 Maison Tropez, France Retreat.<br />
              All rights reserved
            </div>
          </div>

          {/* Nav columns */}
          <nav className="footer-nav-cols">

            <div className="footer-nav-col">
              <h4 className="footer-nav-heading">Explore</h4>
              <ul>
                <li><a href="/explore-villa">The Villa</a></li>
                <li><a href="/explore-villa#accommodations">Accommodations</a></li>
                <li><a href="/explore-villa#amenities">Amenities</a></li>
                <li><a href="/explore-villa#availability">Availability</a></li>
                <li><a href="/explore-villa#gallery">Gallery</a></li>
              </ul>
            </div>

            <div className="footer-nav-col">
              <h4 className="footer-nav-heading">Discover</h4>
              <ul>
                <li><a href="/activities">Activities</a></li>
                <li><a href="/surroundings">Places to See</a></li>
                <li><a href="/surroundings#restaurants">Restaurants</a></li>
              </ul>
            </div>

            <div className="footer-nav-col">
              <h4 className="footer-nav-heading">Connect & Support</h4>
              <ul>
                <li><a href="/connect#contact">Contact us</a></li>
                <li><a href="/book-your-stay#booking">Book your stay</a></li>
                <li><a href="/support#faq">FAQ</a></li>
                <li><a href="/support#cancellation">Cancellation Policy</a></li>
                <li><a href="/support#privacy">Privacy Policy</a></li>
              </ul>
            </div>

          </nav>
        </div>
      </div>

      {/* ── Bottom Bar ── */}
      <div className="footer-bottom">
        <div className="footer-bottom-inner">
          <div className="footer-bottom-links">
            <a href="#">Terms of service</a>
            <a href="#">Cookie settings</a>
            <a href="#">Terms of Service</a>
            <a href="#">Cookies Settings</a>
          </div>
          <div className="footer-social">
            {/* Booking.com */}
            <a href="#" aria-label="Booking.com" className="footer-social-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M24 0H0V24H24V0ZM8.575 6.563H11.233C13.341 6.563 14.706 7.713 14.706 9.461C14.706 10.611 14.131 11.281 13.796 11.569L13.509 11.832L13.844 12.024C14.659 12.503 15.162 13.413 15.162 14.419C15.162 16.407 13.652 17.676 11.305 17.676H7.449V7.713C7.449 7.09 7.952 6.587 8.575 6.563ZM10.275 8.431C9.796 8.455 9.581 8.695 9.581 9.221V11.114H11.257C12.215 11.114 12.551 10.371 12.551 9.749C12.551 8.934 12.048 8.431 11.233 8.431H10.275ZM10.179 12.791C9.772 12.862 9.581 13.101 9.581 13.581V15.832H11.449C12.383 15.832 12.958 15.282 12.958 14.299C12.958 13.365 12.359 12.79 11.448 12.79L10.179 12.791ZM17.916 15.185C18.659 15.185 19.257 15.784 19.257 16.527C19.2571 16.7031 19.2225 16.8776 19.1552 17.0403C19.0878 17.2031 18.9891 17.351 18.8645 17.4755C18.74 17.6001 18.5921 17.6988 18.4293 17.7662C18.2666 17.8335 18.0921 17.8681 17.916 17.868C17.5615 17.8644 17.2225 17.7219 16.9718 17.4712C16.7211 17.2205 16.5786 16.8815 16.575 16.527C16.575 15.784 17.174 15.185 17.916 15.185Z" fill="currentColor"/>
              </svg>
            </a>
            {/* Airbnb */}
            <a href="#" aria-label="Airbnb" className="footer-social-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="19" height="20" viewBox="0 0 19 20" fill="none">
                <path d="M18.3197 14.214C18.2197 13.974 18.1187 13.714 18.0187 13.494C17.8587 13.134 17.6987 12.793 17.5587 12.473L17.5387 12.453C16.1366 9.40122 14.6612 6.38368 13.1137 3.403L13.0537 3.283C12.8894 2.97185 12.7294 2.65848 12.5737 2.343C12.3737 1.982 12.1737 1.602 11.8527 1.241C11.5509 0.854848 11.1652 0.542436 10.7247 0.327427C10.2843 0.112417 9.80076 0.000448024 9.31067 0C8.30967 0 7.40867 0.44 6.74767 1.201C6.44767 1.561 6.22767 1.941 6.02767 2.302C5.87033 2.618 5.71033 2.93167 5.54767 3.243L5.48767 3.363C3.94817 6.3477 2.47283 9.36506 1.06267 12.413L1.04267 12.453C0.902667 12.773 0.742667 13.113 0.581667 13.473C0.481667 13.693 0.381667 13.933 0.281667 14.193C0.0216667 14.934 -0.0583333 15.635 0.0416667 16.356C0.149208 17.0884 0.445725 17.7801 0.901996 18.363C1.35827 18.9458 1.95854 19.3998 2.64367 19.68C3.157 19.8957 3.70888 20.0046 4.26567 20C5.15372 19.9752 6.0213 19.7277 6.78867 19.28C7.60867 18.819 8.38967 18.158 9.27067 17.198C10.1507 18.158 10.9527 18.818 11.7527 19.279C12.5199 19.727 13.3875 19.9749 14.2757 20C14.8357 20 15.3967 19.9 15.8977 19.68C16.5833 19.4006 17.1841 18.9469 17.6405 18.3639C18.0969 17.7809 18.3931 17.0887 18.4997 16.356C18.6597 15.656 18.5797 14.956 18.3197 14.214ZM9.28967 15.255C8.20967 13.894 7.50867 12.613 7.26767 11.532C7.16767 11.072 7.14767 10.671 7.20767 10.311C7.24767 9.991 7.36767 9.71 7.52767 9.47C7.90867 8.93 8.54967 8.589 9.29067 8.589C10.0317 8.589 10.6917 8.909 11.0527 9.469C11.2127 9.709 11.3327 9.99 11.3727 10.311C11.4327 10.671 11.4127 11.091 11.3127 11.532C11.0717 12.592 10.3707 13.874 9.28967 15.255ZM17.2777 16.196C17.2052 16.7117 16.9988 17.1994 16.6791 17.6105C16.3594 18.0216 15.9376 18.3417 15.4557 18.539C14.9757 18.739 14.4557 18.799 13.9347 18.739C13.4347 18.679 12.9337 18.519 12.4137 18.219C11.6927 17.818 10.9717 17.198 10.1307 16.276C11.4517 14.655 12.2527 13.173 12.5537 11.852C12.6937 11.232 12.7137 10.671 12.6537 10.15C12.5737 9.65 12.3937 9.19 12.1137 8.789C11.4917 7.888 10.4507 7.367 9.28967 7.367C8.12867 7.367 7.08767 7.908 6.46767 8.789C6.18767 9.189 6.00767 9.649 5.92767 10.15C5.84137 10.7181 5.87544 11.2979 6.02767 11.852C6.32767 13.173 7.14767 14.675 8.44867 16.296C7.62867 17.217 6.88767 17.838 6.16667 18.238C5.64667 18.538 5.14667 18.699 4.64567 18.758C4.12962 18.8158 3.60726 18.7472 3.12367 18.558C2.64204 18.3607 2.22051 18.0406 1.90102 17.6297C1.58153 17.2188 1.37524 16.7314 1.30267 16.216C1.24267 15.716 1.28267 15.216 1.48267 14.655C1.54267 14.455 1.64267 14.255 1.74267 14.015C1.88267 13.694 2.04267 13.353 2.20267 13.013L2.22267 12.973C3.62202 9.94368 5.09074 6.94689 6.62767 3.985L6.68767 3.865C6.84767 3.565 7.00767 3.244 7.16767 2.943C7.32767 2.623 7.50767 2.323 7.72767 2.063C8.14867 1.583 8.70967 1.322 9.32967 1.322C9.94967 1.322 10.5117 1.582 10.9317 2.062C11.1517 2.323 11.3317 2.624 11.4917 2.943C11.6527 3.243 11.8127 3.564 11.9727 3.864L12.0327 3.984C13.551 6.95943 15.0129 9.9633 16.4177 12.994V13.014C16.5777 13.334 16.7177 13.694 16.8777 14.014C16.9777 14.254 17.0777 14.454 17.1377 14.655C17.2977 15.175 17.3577 15.675 17.2777 16.196Z" fill="currentColor"/>
              </svg>
            </a>
          </div>
        </div>
      </div>

    </footer>
  );
}
