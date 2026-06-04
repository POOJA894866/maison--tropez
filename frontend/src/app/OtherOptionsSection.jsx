import Image from 'next/image';

export default function OtherOptionsSection({
  label,
  heading,
  description,
  buttonText,
  buttonUrl,
  image
}) {
  const imgUrl = image?.url
    ? (image.url.startsWith('http') ? image.url : `${process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000'}${image.url}`)
    : "/images/scoot.png"; // Fallback image

  return (
    <section className="oor-section" style={{ background: '#fff', padding: '120px 0' }}>
      <div className="oor-inner" style={{ 
        maxWidth: '1400px', 
        margin: '0 auto', 
        display: 'flex', 
        gap: '100px', 
        alignItems: 'center',
        padding: '0 24px'
      }}>

        {/* Left: Content */}
        <div className="oor-content-col" style={{ flex: '1', textAlign: 'left' }}>
          <h2 className="oor-heading" style={{ 
            fontFamily: "'Abyssinica SIL', serif", 
            fontSize: '64px', 
            lineHeight: '1.15',
            fontWeight: '400', 
            marginBottom: '40px',
            color: '#050506',
            maxWidth: '600px'
          }}>
            {heading || "Plan Your Stay Around the Riviera Calendar"}
          </h2>
          <p className="oor-description" style={{ 
            fontFamily: "'Noto Sans', sans-serif",
            fontSize: '18px', 
            opacity: '0.8', 
            maxWidth: '480px', 
            marginBottom: '56px',
            lineHeight: '1.7',
            color: '#111'
          }}>
            {description || "The villa offers a rare balance, close to the energy of Saint-Tropez, yet set within complete privacy and calm."}
          </p>
          
          <div className="oor-buttons" style={{ display: 'flex', gap: '20px' }}>
            <a href={buttonUrl || "/book-your-stay#booking"} style={{ 
              background: '#6B8067', 
              color: '#fff', 
              padding: '18px 40px', 
              borderRadius: '8px', 
              border: 'none', 
              fontSize: '16px', 
              fontWeight: '600',
              textDecoration: 'none',
              cursor: 'pointer',
              display: 'inline-block'
            }}>{buttonText || "Book your stay"}</a>
            
            <a href="/#queries" style={{ 
              background: 'transparent', 
              color: '#6B8067', 
              padding: '18px 40px', 
              borderRadius: '8px', 
              border: '1px solid #6B8067', 
              fontSize: '16px', 
              fontWeight: '600',
              textDecoration: 'none',
              cursor: 'pointer',
              display: 'inline-block'
            }}>Inquire</a>
          </div>
        </div>

        {/* Right: Image */}
        <div className="oor-image-col" style={{ flex: '1.2' }}>
          <div className="oor-image-wrap" style={{ 
            position: 'relative', 
            aspectRatio: '1.4 / 1', 
            borderRadius: '24px', 
            overflow: 'hidden',
            boxShadow: '0 4px 24px rgba(0, 0, 0, 0.06)'
          }}>
            {imgUrl ? (
              <Image
                src={imgUrl}
                alt={heading || "Riviera Calendar"}
                fill
                style={{ objectFit: 'cover' }}
                unoptimized
              />
            ) : (
              <div className="oor-placeholder" style={{ width: '100%', height: '100%', background: '#f5f5f5' }} />
            )}
          </div>
        </div>

      </div>
    </section>
  );
}
