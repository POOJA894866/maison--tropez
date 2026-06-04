import './globals.css';
import Image from 'next/image';
import Link from 'next/link';

import Footer from './Footer';

export const metadata = {
  title: 'Maison Tropez',
  description: 'A private villa near Saint Tropez',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Abyssinica+SIL&family=Noto+Sans:ital,wght@0,100..900;1,100..900&family=Outfit:wght@100..900&display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Lora:ital,wght@0,400;0,500;1,400&display=swap" rel="stylesheet" />
      </head>
      <body suppressHydrationWarning={true} className="noto-sans-regular">
        <header className="main-header abyssinica-sil-regular">
          <div className="header-container">
            <div className="logo">
              <Link href="/" style={{ display: 'flex', alignItems: 'center' }}>
                <Image
                  src="/images/logog.png"
                  alt="Maison Tropez Brand"
                  width={172}
                  height={32}
                  style={{ objectFit: 'contain', height: '32px', width: 'auto', filter: 'brightness(0) invert(1)' }}
                  priority
                />
              </Link>
            </div>
            <nav className="main-nav">
              <ul>
                <li><Link href="/explore-villa">Explore Villa</Link></li>
                <li><Link href="/activities">Activities</Link></li>
                <li><Link href="/surroundings">Surroundings</Link></li>
                <li><Link href="/property-details">Property Details</Link></li>
                <li><Link href="/book-your-stay" className="btn-primary-scd">Book your Stay</Link></li>
              </ul>
            </nav>
          </div>
        </header>
        {children}
        <Footer />
      </body>
    </html>
  );
}
