import React from 'react';
import { BowTie, ArrowRight } from './Icons';

const Accessories = () => {
  const accessories = [
    { name: 'Silk Bow Ties', desc: 'Single & double bows', price: 'From $85', image: 'https://images.unsplash.com/photo-1598560917505-59a3ad559071?w=400' },
    { name: 'Neckties', desc: 'Italian silk, custom patterns', price: 'From $95', image: 'https://images.unsplash.com/photo-1589756823695-278bc923f962?w=400' },
    { name: 'Pocket Squares', desc: 'Coordinated sets', price: 'From $45', image: 'https://images.unsplash.com/photo-1598211686290-a8ef209d87c5?w=400' },
    { name: 'Cummerbunds', desc: 'Formal occasions', price: 'From $120', image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=400' },
  ];

  return (
    <section id="accessories" className="section section-dark">
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '64px', alignItems: 'center' }}>
          
          {/* Left: Title */}
          <div>
            <span className="label" style={{ color: 'var(--color-gold)', marginBottom: '16px', display: 'block' }}>
              Finishing Touches
            </span>
            <h2 className="display-md" style={{ color: 'var(--color-cream)', marginBottom: '24px' }}>
              Custom Accessories
            </h2>
            <p style={{ color: 'rgba(245, 243, 240, 0.7)', marginBottom: '32px', lineHeight: 1.7 }}>
              Every detail matters. Our handcrafted accessories complete your look with the same 
              attention to quality as our suits.
            </p>
            <a href="#collections" className="btn btn-gold">
              View All <ArrowRight size={16} />
            </a>
          </div>

          {/* Right: Accessory Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px' }}>
            {accessories.map((item, i) => (
              <div 
                key={item.name}
                style={{
                  position: 'relative',
                  paddingTop: '140%',
                  overflow: 'hidden',
                  cursor: 'pointer',
                }}
                className="accessory-card"
              >
                <img 
                  src={item.image}
                  alt={item.name}
                  style={{
                    position: 'absolute',
                    inset: 0,
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'transform 0.6s var(--ease-out-expo)',
                  }}
                />
                <div style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(180deg, transparent 40%, rgba(27, 39, 31, 0.95) 100%)',
                }} />
                <div style={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  right: 0,
                  padding: '16px',
                }}>
                  <div style={{ fontWeight: 600, color: 'var(--color-cream)', marginBottom: '4px' }}>{item.name}</div>
                  <div style={{ fontSize: '0.75rem', color: 'rgba(245,243,240,0.6)', marginBottom: '8px' }}>{item.desc}</div>
                  <div style={{ color: 'var(--color-gold)', fontWeight: 600, fontSize: '0.875rem' }}>{item.price}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .accessory-card:hover img { transform: scale(1.1); }
        @media (max-width: 1024px) {
          #accessories .container > div {
            grid-template-columns: 1fr !important;
          }
          #accessories .container > div > div:last-child {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
      `}</style>
    </section>
  );
};

export default Accessories;
