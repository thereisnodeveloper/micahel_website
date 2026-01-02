import React, { useState } from 'react';
import { SuitButton, Check, ArrowRight, Mannequin } from './Icons';

const Consulting = () => {
  const [activeService, setActiveService] = useState(0);

  const services = [
    {
      title: 'Personal Style Analysis',
      description: 'Discover colors, cuts, and styles that complement your body type, skin tone, and lifestyle.',
      features: ['Body type assessment', 'Color analysis', 'Lifestyle matching', 'Wardrobe planning'],
      icon: '🎯',
    },
    {
      title: 'Corporate Wardrobe Building',
      description: 'Build a versatile professional wardrobe that commands respect and makes dressing effortless.',
      features: ['Capsule wardrobe design', 'Mix-and-match coordination', 'Travel-ready options', 'Seasonal planning'],
      icon: '💼',
    },
    {
      title: 'Event Styling',
      description: 'Look your absolute best for weddings, galas, interviews, and special occasions.',
      features: ['Event-specific recommendations', 'Accessory coordination', 'Complete look planning', 'Emergency alterations'],
      icon: '✨',
    },
    {
      title: 'Image Transformation',
      description: 'Complete head-to-toe makeover for a new chapter in your life or career.',
      features: ['Full wardrobe audit', 'Before/after consultation', 'Shopping guidance', 'Ongoing support'],
      icon: '🦋',
    },
  ];

  return (
    <section id="consulting" className="section section-cream">
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', alignItems: 'center' }}>
          
          {/* Left: Content */}
          <div>
            <span className="label" style={{ color: 'var(--color-gold)', marginBottom: '16px', display: 'block' }}>
              Expert Fashion Consulting
            </span>
            <h2 className="display-md" style={{ color: 'var(--color-forest)', marginBottom: '24px' }}>
              Total Fashion Transformation
            </h2>
            <p className="body-lg text-muted" style={{ marginBottom: '40px' }}>
              More than tailoring — we're your personal style partners. From your first consultation 
              to every outfit decision, we guide your complete fashion journey.
            </p>

            {/* Service Tabs */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {services.map((service, i) => (
                <button
                  key={service.title}
                  onClick={() => setActiveService(i)}
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '16px',
                    padding: '20px 24px',
                    background: activeService === i ? 'var(--color-ivory)' : 'transparent',
                    border: `2px solid ${activeService === i ? 'var(--color-gold)' : 'transparent'}`,
                    textAlign: 'left',
                    cursor: 'pointer',
                    transition: 'all 0.3s var(--ease-out-expo)',
                  }}
                >
                  <span style={{ fontSize: '1.5rem' }}>{service.icon}</span>
                  <div>
                    <div style={{ 
                      fontWeight: 600, 
                      color: 'var(--color-forest)',
                      marginBottom: '4px',
                    }}>
                      {service.title}
                    </div>
                    {activeService === i && (
                      <div style={{
                        fontSize: '0.9375rem',
                        color: 'var(--color-slate)',
                        animation: 'fadeIn 0.3s ease',
                      }}>
                        {service.description}
                      </div>
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Right: Feature Detail */}
          <div style={{
            background: 'var(--color-forest)',
            padding: '48px',
            position: 'relative',
            overflow: 'hidden',
          }}>
            {/* Decorative Pattern */}
            <div style={{
              position: 'absolute',
              top: '-50px',
              right: '-50px',
              width: '200px',
              height: '200px',
              borderRadius: '50%',
              border: '2px solid rgba(201, 169, 98, 0.1)',
            }} />
            <div style={{
              position: 'absolute',
              bottom: '-30px',
              left: '-30px',
              width: '120px',
              height: '120px',
              borderRadius: '50%',
              border: '2px solid rgba(201, 169, 98, 0.1)',
            }} />

            <div style={{ position: 'relative', zIndex: 1 }}>
              <span style={{ fontSize: '3rem', marginBottom: '24px', display: 'block' }}>
                {services[activeService].icon}
              </span>
              <h3 style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.75rem',
                color: 'var(--color-cream)',
                marginBottom: '16px',
              }}>
                {services[activeService].title}
              </h3>
              <p style={{
                color: 'rgba(245, 243, 240, 0.7)',
                marginBottom: '32px',
                lineHeight: 1.7,
              }}>
                {services[activeService].description}
              </p>

              {/* Features */}
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '32px' }}>
                {services[activeService].features.map(feature => (
                  <li key={feature} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <SuitButton size={12} color="var(--color-gold)" />
                    <span style={{ color: 'var(--color-cream)' }}>{feature}</span>
                  </li>
                ))}
              </ul>

              <a href="#booking" className="btn btn-gold">
                Book Consultation <ArrowRight size={16} />
              </a>
            </div>
          </div>
        </div>

        {/* Head to Toe Banner */}
        <div style={{
          marginTop: '80px',
          padding: '40px',
          background: 'linear-gradient(90deg, var(--color-gold), var(--color-champagne))',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '32px',
        }}>
          <div>
            <h3 style={{
              fontFamily: 'var(--font-display)',
              fontSize: '1.75rem',
              color: 'var(--color-forest)',
              marginBottom: '8px',
            }}>
              Head to Toe Transformation
            </h3>
            <p style={{ color: 'var(--color-forest-light)' }}>
              Suits, shirts, accessories, shoes guidance — we dress you completely.
            </p>
          </div>
          <a href="#booking" className="btn btn-primary">
            Start Your Journey
          </a>
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          #consulting .container > div:first-child {
            grid-template-columns: 1fr !important;
            gap: 48px !important;
          }
        }
      `}</style>
    </section>
  );
};

export default Consulting;
