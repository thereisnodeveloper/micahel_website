import React from 'react';
import { ArrowRight, Calendar, Check } from './Icons';

const Occasions = () => {
  const occasions = [
    {
      id: 'business',
      title: 'Interviews & Business',
      subtitle: 'Command Every Room',
      image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=600',
      features: ['Interview-ready in 3 days', 'Boardroom presence', 'Financing available'],
      cta: 'Build Your Career Wardrobe',
    },
    {
      id: 'wedding',
      title: 'Weddings',
      subtitle: 'Your Perfect Day',
      image: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=600',
      features: ['Groom & groomsmen packages', 'Color coordination', 'Rush alterations'],
      cta: 'Plan Your Wedding Look',
    },
    {
      id: 'performance',
      title: 'Artists & Athletes',
      subtitle: 'LOUD Suits That Speak',
      image: 'https://images.unsplash.com/photo-1551836022-4c4c79ecde51?w=600',
      features: ['Stage-ready designs', 'Camera-friendly colors', 'Bold statement pieces'],
      cta: 'Make Your Statement',
    },
    {
      id: 'kids',
      title: "Kids' Suits",
      subtitle: 'Little Gentlemen',
      image: 'https://images.unsplash.com/photo-1503919545889-aef636e10ad4?w=600',
      features: ['Ring bearer specials', 'Growth-friendly fits', 'Photo-ready quality'],
      cta: 'Dress Your Little One',
    },
  ];

  return (
    <section id="occasions" className="section section-cream">
      <div className="container">
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '64px' }}>
          <span className="label" style={{ color: 'var(--color-gold)', marginBottom: '16px', display: 'block' }}>
            Suits for Every Moment
          </span>
          <h2 className="display-md" style={{ color: 'var(--color-forest)', marginBottom: '16px' }}>
            Suits for ALL Occasions
          </h2>
          <p className="body-lg text-muted" style={{ maxWidth: '600px', margin: '0 auto' }}>
            From your first interview to your wedding day, we've got you covered.
          </p>
        </div>

        {/* Occasions Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: '24px',
        }}>
          {occasions.map((occasion, i) => (
            <div
              key={occasion.id}
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                background: 'var(--color-ivory)',
                overflow: 'hidden',
                transition: 'all 0.5s var(--ease-out-expo)',
              }}
              className="occasion-card"
            >
              {/* Image */}
              <div style={{
                position: 'relative',
                minHeight: '300px',
                order: i % 2 === 1 ? 2 : 1,
              }}>
                <img
                  src={occasion.image}
                  alt={occasion.title}
                  style={{
                    position: 'absolute',
                    inset: 0,
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'transform 0.6s var(--ease-out-expo)',
                  }}
                />
              </div>

              {/* Content */}
              <div style={{
                padding: '40px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                order: i % 2 === 1 ? 1 : 2,
              }}>
                <span style={{
                  fontSize: '0.625rem',
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  color: 'var(--color-gold)',
                  marginBottom: '8px',
                }}>
                  {occasion.subtitle}
                </span>
                <h3 style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.75rem',
                  color: 'var(--color-forest)',
                  marginBottom: '20px',
                }}>
                  {occasion.title}
                </h3>

                {/* Features */}
                <ul style={{ 
                  listStyle: 'none', 
                  marginBottom: '24px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '12px',
                }}>
                  {occasion.features.map(feature => (
                    <li 
                      key={feature}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                        fontSize: '0.9375rem',
                        color: 'var(--color-slate)',
                      }}
                    >
                      <Check size={16} color="var(--color-gold)" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <a 
                  href="#booking" 
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    color: 'var(--color-forest)',
                    fontWeight: 600,
                    fontSize: '0.875rem',
                    textDecoration: 'none',
                    transition: 'color 0.3s ease',
                  }}
                  className="occasion-link"
                >
                  {occasion.cta} <ArrowRight size={16} />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Worn By Section */}
        <div style={{
          marginTop: '80px',
          textAlign: 'center',
        }}>
          <span className="label" style={{ color: 'var(--color-gold)', marginBottom: '24px', display: 'block' }}>
            Worn By
          </span>
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '64px',
            flexWrap: 'wrap',
            opacity: 0.6,
          }}>
            {['CEOs', 'Athletes', 'Artists', 'Executives', 'Entrepreneurs'].map(type => (
              <span 
                key={type}
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.5rem',
                  fontWeight: 300,
                  color: 'var(--color-forest)',
                }}
              >
                {type}
              </span>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .occasion-card:hover img { transform: scale(1.05); }
        .occasion-link:hover { color: var(--color-gold) !important; }
        @media (max-width: 1024px) {
          #occasions .container > div:nth-child(2) {
            grid-template-columns: 1fr !important;
          }
          .occasion-card {
            grid-template-columns: 1fr !important;
          }
          .occasion-card > div:first-child {
            order: 1 !important;
            min-height: 250px !important;
          }
          .occasion-card > div:last-child {
            order: 2 !important;
          }
        }
      `}</style>
    </section>
  );
};

export default Occasions;
