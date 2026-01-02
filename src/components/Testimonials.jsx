import React, { useState, useEffect } from 'react';
import { Star, ArrowRight } from './Icons';

const Testimonials = () => {
  const [active, setActive] = useState(0);

  const testimonials = [
    {
      name: 'James Richardson',
      title: 'CEO, Tech Startup',
      quote: 'Michael transformed my entire professional image. The attention to detail and personal service is unlike anything I\'ve experienced. Three years later, I won\'t go anywhere else.',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
    },
    {
      name: 'Marcus Thompson',
      title: 'Professional Athlete',
      quote: 'When you need to make a statement on and off the court, Michael delivers. The bold designs get me noticed, and the fit is always perfect.',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150',
    },
    {
      name: 'Sarah Chen',
      title: 'Executive Director',
      quote: 'Finally, a tailor who understands women\'s professional wear. My custom pantsuit commands respect in every boardroom. The quality is exceptional.',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
    },
    {
      name: 'David & Michelle',
      title: 'Wedding Clients',
      quote: 'Michael made our wedding party look incredible. From the groom to the groomsmen, every suit was perfectly coordinated. The 3-day alterations saved us!',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=150',
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActive(prev => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="section section-cream">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <span className="label" style={{ color: 'var(--color-gold)', marginBottom: '16px', display: 'block' }}>
            Client Stories
          </span>
          <h2 className="display-md" style={{ color: 'var(--color-forest)' }}>
            5-Star Experience
          </h2>
        </div>

        {/* Main Testimonial */}
        <div style={{
          maxWidth: '800px',
          margin: '0 auto',
          textAlign: 'center',
        }}>
          {testimonials.map((t, i) => (
            <div
              key={t.name}
              style={{
                display: active === i ? 'block' : 'none',
                animation: active === i ? 'fadeIn 0.5s ease' : 'none',
              }}
            >
              {/* Rating */}
              <div style={{ display: 'flex', justifyContent: 'center', gap: '4px', marginBottom: '24px' }}>
                {[...Array(t.rating)].map((_, j) => (
                  <Star key={j} size={20} filled color="var(--color-gold)" />
                ))}
              </div>

              {/* Quote */}
              <blockquote style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(1.25rem, 3vw, 1.75rem)',
                fontStyle: 'italic',
                color: 'var(--color-forest)',
                lineHeight: 1.6,
                marginBottom: '32px',
                position: 'relative',
              }}>
                <span style={{
                  position: 'absolute',
                  top: '-20px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  fontFamily: 'var(--font-display)',
                  fontSize: '4rem',
                  color: 'var(--color-gold)',
                  opacity: 0.3,
                  lineHeight: 1,
                }}>"</span>
                {t.quote}
              </blockquote>

              {/* Author */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '16px' }}>
                <img
                  src={t.image}
                  alt={t.name}
                  style={{
                    width: '56px',
                    height: '56px',
                    borderRadius: '50%',
                    objectFit: 'cover',
                    border: '2px solid var(--color-gold)',
                  }}
                />
                <div style={{ textAlign: 'left' }}>
                  <div style={{ fontWeight: 600, color: 'var(--color-forest)' }}>{t.name}</div>
                  <div style={{ fontSize: '0.875rem', color: 'var(--color-slate)' }}>{t.title}</div>
                </div>
              </div>
            </div>
          ))}

          {/* Dots */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginTop: '40px' }}>
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                style={{
                  width: active === i ? '24px' : '8px',
                  height: '8px',
                  background: active === i ? 'var(--color-gold)' : 'var(--color-pearl)',
                  border: 'none',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                }}
              />
            ))}
          </div>
        </div>

        {/* Google Reviews Badge */}
        <div style={{
          marginTop: '64px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '24px',
          padding: '24px',
          background: 'var(--color-ivory)',
        }}>
          <div style={{ display: 'flex', gap: '4px' }}>
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={24} filled color="var(--color-gold)" />
            ))}
          </div>
          <div>
            <strong>5.0</strong> rating on Google & Facebook
          </div>
          <a 
            href="https://www.google.com/search?q=michael+iji+custom+design+cary" 
            target="_blank"
            rel="noopener noreferrer"
            style={{
              color: 'var(--color-forest)',
              fontWeight: 600,
              fontSize: '0.875rem',
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
            }}
          >
            Read Reviews <ArrowRight size={14} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
