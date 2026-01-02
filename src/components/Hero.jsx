import React, { useState, useEffect } from 'react';
import { ArrowDown, PlayButton, SuitSilhouette } from './Icons';

const Hero = () => {
  const [loaded, setLoaded] = useState(false);
  
  useEffect(() => {
    setTimeout(() => setLoaded(true), 100);
  }, []);

  const badges = [
    'Black-Owned',
    'Immigrant-Owned', 
    'Non-Profit Backed',
  ];

  return (
    <section className="hero" id="hero">
      {/* Background Video/Image Effect */}
      <div className="hero-bg">
        <img 
          src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1920&q=80" 
          alt="Luxury tailoring"
          style={{ filter: 'grayscale(30%)' }}
        />
      </div>
      
      {/* Gradient Overlay */}
      <div className="hero-overlay" />
      
      {/* Pattern Overlay */}
      <div className="hero-pattern" />
      
      {/* Decorative Suit Silhouette */}
      <SuitSilhouette 
        className="suit-silhouette"
        color="var(--color-cream)"
        style={{
          position: 'absolute',
          right: '-100px',
          bottom: '-50px',
          width: '600px',
          height: '900px',
          opacity: 0.03,
        }}
      />

      {/* Main Content */}
      <div className="hero-content">
        <div style={{ maxWidth: '800px' }}>
          {/* Badges */}
          <div 
            style={{
              display: 'flex',
              gap: '12px',
              marginBottom: '32px',
              flexWrap: 'wrap',
              opacity: loaded ? 1 : 0,
              transform: loaded ? 'translateY(0)' : 'translateY(20px)',
              transition: 'all 0.8s var(--ease-out-expo) 0.2s',
            }}
          >
            {badges.map((badge, i) => (
              <span
                key={badge}
                style={{
                  padding: '6px 16px',
                  background: 'rgba(201, 169, 98, 0.15)',
                  border: '1px solid rgba(201, 169, 98, 0.3)',
                  color: 'var(--color-gold)',
                  fontSize: '0.625rem',
                  fontWeight: 600,
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                }}
              >
                {badge}
              </span>
            ))}
          </div>

          {/* Main Headline */}
          <h1 
            className="display-xl"
            style={{
              color: 'var(--color-cream)',
              marginBottom: '24px',
              opacity: loaded ? 1 : 0,
              transform: loaded ? 'translateY(0)' : 'translateY(40px)',
              transition: 'all 1s var(--ease-out-expo) 0.3s',
            }}
          >
            <span style={{ display: 'block' }}>3 Decades of</span>
            <span style={{ 
              display: 'block',
              background: 'linear-gradient(135deg, var(--color-gold), var(--color-champagne))',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}>
              Milan Fashion
            </span>
            <span style={{ display: 'block', fontSize: '0.6em', fontWeight: 300, marginTop: '8px' }}>
              Distilled Into a Single Fit
            </span>
          </h1>

          {/* Subheadline */}
          <p 
            className="body-lg"
            style={{
              color: 'rgba(245, 243, 240, 0.8)',
              maxWidth: '550px',
              marginBottom: '40px',
              opacity: loaded ? 1 : 0,
              transform: loaded ? 'translateY(0)' : 'translateY(30px)',
              transition: 'all 1s var(--ease-out-expo) 0.5s',
            }}
          >
            Nigerian artistry meets Italian mastery. Bespoke suits starting at{' '}
            <span style={{ color: 'var(--color-gold)', fontWeight: 600 }}>$250</span>{' '}
            with financing. Ready in 3 days.
          </p>

          {/* CTA Buttons */}
          <div 
            style={{
              display: 'flex',
              gap: '16px',
              flexWrap: 'wrap',
              alignItems: 'center',
              opacity: loaded ? 1 : 0,
              transform: loaded ? 'translateY(0)' : 'translateY(30px)',
              transition: 'all 1s var(--ease-out-expo) 0.6s',
            }}
          >
            <a href="#booking" className="btn btn-gold">
              Book Consultation
            </a>
            <a href="#quiz" className="btn btn-secondary" style={{ 
              borderColor: 'var(--color-cream)', 
              color: 'var(--color-cream)' 
            }}>
              Take Style Quiz
            </a>
          </div>

          {/* Trust Indicators */}
          <div 
            style={{
              display: 'flex',
              gap: '40px',
              marginTop: '64px',
              paddingTop: '32px',
              borderTop: '1px solid rgba(245, 243, 240, 0.1)',
              opacity: loaded ? 1 : 0,
              transition: 'all 1s var(--ease-out-expo) 0.8s',
            }}
          >
            <div>
              <div style={{ 
                fontFamily: 'var(--font-display)', 
                fontSize: '2.5rem', 
                fontWeight: 300,
                color: 'var(--color-gold)',
              }}>36+</div>
              <div style={{ 
                fontSize: '0.625rem', 
                letterSpacing: '0.1em', 
                textTransform: 'uppercase',
                color: 'rgba(245, 243, 240, 0.6)',
              }}>Years Experience</div>
            </div>
            <div>
              <div style={{ 
                fontFamily: 'var(--font-display)', 
                fontSize: '2.5rem', 
                fontWeight: 300,
                color: 'var(--color-gold)',
              }}>5★</div>
              <div style={{ 
                fontSize: '0.625rem', 
                letterSpacing: '0.1em', 
                textTransform: 'uppercase',
                color: 'rgba(245, 243, 240, 0.6)',
              }}>Google Rating</div>
            </div>
            <div>
              <div style={{ 
                fontFamily: 'var(--font-display)', 
                fontSize: '2.5rem', 
                fontWeight: 300,
                color: 'var(--color-gold)',
              }}>3</div>
              <div style={{ 
                fontSize: '0.625rem', 
                letterSpacing: '0.1em', 
                textTransform: 'uppercase',
                color: 'rgba(245, 243, 240, 0.6)',
              }}>Day Turnaround</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div 
        style={{
          position: 'absolute',
          bottom: '40px',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '8px',
          color: 'var(--color-cream)',
          opacity: loaded ? 0.6 : 0,
          transition: 'all 1s var(--ease-out-expo) 1s',
          animation: 'float 2s ease-in-out infinite',
        }}
      >
        <span style={{ fontSize: '0.625rem', letterSpacing: '0.15em', textTransform: 'uppercase' }}>
          Scroll
        </span>
        <ArrowDown size={20} />
      </div>

      {/* Quick Order Badge */}
      <div 
        style={{
          position: 'absolute',
          top: '120px',
          right: '40px',
          background: 'var(--color-gold)',
          color: 'var(--color-forest)',
          padding: '16px 24px',
          transform: loaded ? 'rotate(3deg) scale(1)' : 'rotate(3deg) scale(0.8)',
          opacity: loaded ? 1 : 0,
          transition: 'all 0.8s var(--ease-out-expo) 0.9s',
          boxShadow: 'var(--shadow-lg)',
        }}
      >
        <div style={{ fontSize: '0.5rem', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '4px' }}>
          Pre-Order Online
        </div>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 500 }}>
          3 Clicks!
        </div>
      </div>
    </section>
  );
};

export default Hero;
