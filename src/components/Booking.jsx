import React, { useState } from 'react';
import { LocationPin, Clock, Phone, Email, Calendar, Check, ArrowRight } from './Icons';

const Booking = () => {
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', service: '', date: '', message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const services = [
    'Bespoke Suit Consultation',
    'Custom Shirt Fitting',
    'Wedding Party Package',
    'Alterations',
    'Style Consultation',
    'Corporate Wardrobe',
  ];

  return (
    <section id="booking" className="section section-dark">
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px' }}>
          
          {/* Left: Info */}
          <div>
            <span className="label" style={{ color: 'var(--color-gold)', marginBottom: '16px', display: 'block' }}>
              Book Your Consultation
            </span>
            <h2 className="display-md" style={{ color: 'var(--color-cream)', marginBottom: '32px' }}>
              Visit Our Studio
            </h2>

            {/* Contact Info */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', marginBottom: '48px' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
                <LocationPin size={24} color="var(--color-gold)" />
                <div>
                  <div style={{ fontWeight: 600, color: 'var(--color-cream)', marginBottom: '4px' }}>
                    Michael Iji Custom Design & Tailoring Studio
                  </div>
                  <div style={{ color: 'rgba(245, 243, 240, 0.7)' }}>
                    1371 Southeast Maynard<br />Cary, North Carolina 27511
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <Clock size={24} color="var(--color-gold)" />
                <div>
                  <div style={{ fontWeight: 600, color: 'var(--color-cream)', marginBottom: '4px' }}>Hours</div>
                  <div style={{ color: 'rgba(245, 243, 240, 0.7)' }}>
                    Monday - Friday: 10:00 AM - 6:30 PM
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <Phone size={24} color="var(--color-gold)" />
                <a href="tel:+19196945440" style={{ color: 'var(--color-cream)', fontWeight: 600 }}>
                  (919) 694-5440
                </a>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <Email size={24} color="var(--color-gold)" />
                <a href="mailto:fashion@michaeliji.com" style={{ color: 'var(--color-cream)', fontWeight: 600 }}>
                  fashion@michaeliji.com
                </a>
              </div>
            </div>

            {/* Value Props */}
            <div style={{ 
              padding: '24px', 
              background: 'rgba(201, 169, 98, 0.1)',
              border: '1px solid rgba(201, 169, 98, 0.2)',
            }}>
              <div className="label" style={{ color: 'var(--color-gold)', marginBottom: '16px' }}>
                What to Expect
              </div>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {[
                  'Expert fashion consulting',
                  'Precise measurements taken',
                  'Fabric selection from Tessitura Monti',
                  'Style recommendations',
                  'Financing options available',
                ].map(item => (
                  <li key={item} style={{ display: 'flex', alignItems: 'center', gap: '12px', color: 'var(--color-cream)' }}>
                    <Check size={16} color="var(--color-gold)" /> {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Non-profit Badge */}
            <div style={{ marginTop: '32px', display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{
                padding: '8px 16px',
                background: 'var(--color-gold)',
                color: 'var(--color-forest)',
                fontSize: '0.625rem',
                fontWeight: 700,
                letterSpacing: '0.1em',
              }}>
                NON-PROFIT BACKED
              </div>
              <span style={{ fontSize: '0.875rem', color: 'rgba(245, 243, 240, 0.7)' }}>
                Proceeds support neighborhood humanitarian relief
              </span>
            </div>
          </div>

          {/* Right: Form */}
          <div>
            {!submitted ? (
              <form onSubmit={handleSubmit} style={{
                background: 'var(--color-ivory)',
                padding: '48px',
              }}>
                <h3 style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.5rem',
                  color: 'var(--color-forest)',
                  marginBottom: '32px',
                }}>
                  Request Appointment
                </h3>

                <div style={{ display: 'grid', gap: '20px' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                    <input
                      type="text"
                      placeholder="Full Name *"
                      required
                      value={formData.name}
                      onChange={e => setFormData({...formData, name: e.target.value})}
                      className="input"
                    />
                    <input
                      type="email"
                      placeholder="Email *"
                      required
                      value={formData.email}
                      onChange={e => setFormData({...formData, email: e.target.value})}
                      className="input"
                    />
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                    <input
                      type="tel"
                      placeholder="Phone"
                      value={formData.phone}
                      onChange={e => setFormData({...formData, phone: e.target.value})}
                      className="input"
                    />
                    <select
                      value={formData.service}
                      onChange={e => setFormData({...formData, service: e.target.value})}
                      className="input"
                      style={{ cursor: 'pointer' }}
                    >
                      <option value="">Select Service</option>
                      {services.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>

                  <input
                    type="date"
                    value={formData.date}
                    onChange={e => setFormData({...formData, date: e.target.value})}
                    className="input"
                  />

                  <textarea
                    placeholder="Tell us about your needs..."
                    rows={4}
                    value={formData.message}
                    onChange={e => setFormData({...formData, message: e.target.value})}
                    className="input"
                    style={{ resize: 'vertical' }}
                  />

                  <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                    Request Appointment <ArrowRight size={16} />
                  </button>
                </div>

                <p style={{ marginTop: '16px', fontSize: '0.75rem', color: 'var(--color-slate)', textAlign: 'center' }}>
                  Or call us directly: <a href="tel:+19196945440" style={{ color: 'var(--color-forest)', fontWeight: 600 }}>(919) 694-5440</a>
                </p>
              </form>
            ) : (
              <div style={{
                background: 'var(--color-ivory)',
                padding: '64px 48px',
                textAlign: 'center',
                animation: 'fadeInUp 0.5s ease',
              }}>
                <div style={{
                  width: '64px',
                  height: '64px',
                  borderRadius: '50%',
                  background: 'var(--color-gold)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 24px',
                }}>
                  <Check size={32} color="var(--color-forest)" />
                </div>
                <h3 style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.75rem',
                  color: 'var(--color-forest)',
                  marginBottom: '16px',
                }}>
                  Request Received!
                </h3>
                <p style={{ color: 'var(--color-slate)', marginBottom: '24px' }}>
                  We'll contact you within 24 hours to confirm your appointment.
                </p>
                <button 
                  onClick={() => setSubmitted(false)}
                  className="btn btn-secondary"
                >
                  Book Another
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          #booking .container > div {
            grid-template-columns: 1fr !important;
            gap: 48px !important;
          }
        }
      `}</style>
    </section>
  );
};

export default Booking;
