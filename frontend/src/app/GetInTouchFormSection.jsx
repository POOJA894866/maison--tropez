import Image from 'next/image';

export default function GetInTouchFormSection({ image }) {
  const imgUrl = image?.url 
    ? (image.url.startsWith('http') ? image.url : `${process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000'}${image.url}`)
    : "/images/dis2.png"; // Fallback image similar to reference

  return (
    <section className="git-form-section" style={{ background: '#fff', padding: '120px 24px' }}>
      <div className="git-form-inner" style={{
        maxWidth: '1200px',
        margin: '0 auto',
        display: 'flex',
        gap: '80px',
        alignItems: 'center'
      }}>
        {/* Left Image */}
        <div className="git-form-image" style={{ flex: '1', position: 'relative', aspectRatio: '1/1', borderRadius: '16px', overflow: 'hidden' }}>
          <Image
            src={imgUrl}
            alt="Maison Tropez View"
            fill
            style={{ objectFit: 'cover' }}
            unoptimized
          />
        </div>

        {/* Right Form */}
        <div className="git-form-content" style={{ flex: '1' }}>
          <h2 style={{ 
            fontFamily: "'Abyssinica SIL', serif", 
            fontSize: '56px', 
            color: '#050506',
            marginBottom: '16px',
            fontWeight: '400'
          }}>
            Get in touch
          </h2>
          <p style={{
            fontFamily: "'Noto Sans', sans-serif",
            fontSize: '18px',
            color: '#111',
            opacity: '0.8',
            marginBottom: '40px'
          }}>
            Complete this form and ask your queries.
          </p>

          <form style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div style={{ display: 'flex', gap: '20px' }}>
              <input type="text" placeholder="Full Name" style={{
                flex: '1',
                padding: '16px',
                borderRadius: '8px',
                border: '1px solid #E5E7EB',
                background: '#F9FAFB',
                fontSize: '15px',
                fontFamily: "'Noto Sans', sans-serif",
                outline: 'none'
              }} />
              <input type="text" placeholder="Phone" style={{
                flex: '1',
                padding: '16px',
                borderRadius: '8px',
                border: '1px solid #E5E7EB',
                background: '#F9FAFB',
                fontSize: '15px',
                fontFamily: "'Noto Sans', sans-serif",
                outline: 'none'
              }} />
            </div>
            
            <input type="email" placeholder="Email address" style={{
              width: '100%',
              padding: '16px',
              borderRadius: '8px',
              border: '1px solid #E5E7EB',
              background: '#F9FAFB',
              fontSize: '15px',
              fontFamily: "'Noto Sans', sans-serif",
              outline: 'none'
            }} />
            
            <textarea placeholder="Tell us about your organisation and how we can help..." style={{
              width: '100%',
              padding: '16px',
              borderRadius: '8px',
              border: '1px solid #E5E7EB',
              background: '#F9FAFB',
              fontSize: '15px',
              fontFamily: "'Noto Sans', sans-serif",
              minHeight: '120px',
              resize: 'vertical',
              outline: 'none'
            }} />

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#6B7280', fontSize: '14px', fontFamily: "'Noto Sans', sans-serif", marginTop: '8px', marginBottom: '8px' }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"></circle>
                <polyline points="12 6 12 12 16 14"></polyline>
              </svg>
              <span>We respond within 48 hours</span>
            </div>

            <button type="button" style={{
              background: '#6B8067',
              color: '#fff',
              padding: '18px 32px',
              borderRadius: '8px',
              border: 'none',
              fontSize: '16px',
              fontWeight: '600',
              fontFamily: "'Noto Sans', sans-serif",
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px'
            }}>
              Submit Query 
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
