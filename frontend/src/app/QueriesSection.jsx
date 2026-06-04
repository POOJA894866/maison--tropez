"use client";

import React, { useState } from 'react';
import Image from 'next/image';

export default function QueriesSection({ 
  heading = "Have an Queries?", 
  subheading = "Complete this form and ask your queries.",
  noteText = "We respond within 48 hours",
  buttonText = "Submit Query \u2192",
  image = null
}) {
  const [formData, setFormData] = useState({ name: '', phone: '', email: '', message: '' });
  const [status, setStatus] = useState(null); // null, 'submitting', 'success', 'error'

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('submitting');
    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';
      const response = await fetch(`${apiUrl}/api/submit-query/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', phone: '', email: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch (error) {
      setStatus('error');
    }
  };

  return (
    <section id="queries" className="queries-section">
      <div className="queries-inner">
        
        {/* Left Side: Image */}
        <div className="queries-image-col">
          <div className="queries-image-wrapper">
            {image ? (
              <Image 
                src={image} 
                alt={heading} 
                fill 
                style={{ objectFit: 'cover' }} 
                unoptimized
              />
            ) : (
              <Image 
                src="/images/Surroundings2.jpg" 
                alt="Maison Tropez Exterior" 
                fill 
                style={{ objectFit: 'cover' }} 
                unoptimized
              />
            )}
          </div>
        </div>

        {/* Right Side: Form Card */}
        <div className="queries-form-col">
          <div className="queries-form-card">
            <h2 className="queries-heading">{heading}</h2>
            <p className="queries-subheading">{subheading}</p>
            
            {status === 'success' ? (
              <div className="queries-success-message" style={{ padding: '2rem 0', color: '#3A4D39' }}>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Thank you!</h3>
                <p>Your query has been submitted successfully. We will get back to you shortly.</p>
                <button 
                  onClick={() => setStatus(null)} 
                  style={{ marginTop: '1.5rem', background: '#3A4D39', color: '#fff', border: 'none', padding: '0.75rem 1.5rem', borderRadius: '4px', cursor: 'pointer' }}
                >
                  Send another query
                </button>
              </div>
            ) : (
              <form className="queries-form" onSubmit={handleSubmit}>
                <div className="queries-form-row">
                  <input 
                    type="text" name="name" value={formData.name} onChange={handleChange} 
                    placeholder="Full Name" className="queries-input" required 
                  />
                  <input 
                    type="tel" name="phone" value={formData.phone} onChange={handleChange} 
                    placeholder="Phone" className="queries-input" required 
                  />
                </div>
                <input 
                  type="email" name="email" value={formData.email} onChange={handleChange} 
                  placeholder="Email address" className="queries-input" required 
                />
                <textarea 
                  name="message" value={formData.message} onChange={handleChange}
                  placeholder="Tell us about your organisation and how we can help..." 
                  className="queries-textarea" 
                  rows="3"
                  required
                ></textarea>
                
                <div className="queries-note">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="queries-clock-icon">
                    <circle cx="12" cy="12" r="10"></circle>
                    <polyline points="12 6 12 12 16 14"></polyline>
                  </svg>
                  <span>{noteText}</span>
                </div>
                
                {status === 'error' && (
                  <p style={{ color: 'red', fontSize: '0.9rem', marginBottom: '1rem' }}>
                    There was an error submitting your query. Please try again.
                  </p>
                )}
                
                <button type="submit" className="queries-submit-btn" disabled={status === 'submitting'} style={{ opacity: status === 'submitting' ? 0.7 : 1 }}>
                  {status === 'submitting' ? 'Submitting...' : buttonText}
                </button>
              </form>
            )}
          </div>
        </div>

      </div>
    </section>
  );
}
