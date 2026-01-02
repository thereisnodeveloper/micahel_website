import React, { useState } from 'react';
import { SuitButton, ArrowRight } from './Icons';

const Collections = () => {
  const [activeCategory, setActiveCategory] = useState('suits');

  const categories = [
    { id: 'suits', name: 'Bespoke Suits' },
    { id: 'shirts', name: 'Custom Shirts' },
    { id: 'accessories', name: 'Accessories' },
    { id: 'women', name: "Women's Line" },
  ];

  const products = {
    suits: [
      { name: 'The Executive', price: 'From $1,200', image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=500', tag: 'Bestseller' },
      { name: 'The Maverick', price: 'From $1,800', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500', tag: 'Premium' },
      { name: 'The Statement', price: 'From $2,200', image: 'https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?w=500', tag: 'Loud' },
      { name: 'The Classic', price: 'From $800', image: 'https://images.unsplash.com/photo-1598808503746-f34c53b9323e?w=500', tag: 'Entry' },
    ],
    shirts: [
      { name: 'Signature Dress Shirt', price: 'From $280', image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=500', tag: 'Signature' },
      { name: 'Italian Cotton Casual', price: 'From $220', image: 'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=500', tag: 'Popular' },
      { name: 'French Cuff Formal', price: 'From $350', image: 'https://images.unsplash.com/photo-1620012253295-c15cc3e65df4?w=500', tag: 'Formal' },
      { name: 'Linen Summer', price: 'From $200', image: 'https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=500', tag: 'Seasonal' },
    ],
    accessories: [
      { name: 'Silk Bow Tie', price: '$85', image: 'https://images.unsplash.com/photo-1598560917505-59a3ad559071?w=500', tag: 'Handmade' },
      { name: 'Pocket Square Set', price: '$120', image: 'https://images.unsplash.com/photo-1598211686290-a8ef209d87c5?w=500', tag: 'Set of 3' },
      { name: 'Italian Leather Belt', price: '$180', image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500', tag: 'Premium' },
      { name: 'Cufflinks Collection', price: '$95', image: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=500', tag: 'Sterling' },
    ],
    women: [
      { name: 'Power Blazer', price: 'From $800', image: 'https://images.unsplash.com/photo-1591369822096-ffd140ec948f?w=500', tag: 'New' },
      { name: 'Tailored Pantsuit', price: 'From $1,400', image: 'https://images.unsplash.com/photo-1594938328870-9623159c8c99?w=500', tag: 'Bestseller' },
      { name: 'Cocktail Dress', price: 'From $600', image: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=500', tag: 'Evening' },
      { name: 'Corporate Skirt Set', price: 'From $700', image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=500', tag: 'Business' },
    ],
  };

  return (
    <section id="collections" className="section section-pearl">
      <div className="container">
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <span className="label" style={{ color: 'var(--color-gold)', marginBottom: '16px', display: 'block' }}>
            Artisan Fabric • Made in NC
          </span>
          <h2 className="display-md" style={{ color: 'var(--color-forest)', marginBottom: '16px' }}>
            Our Collections
          </h2>
          <p className="body-lg text-muted" style={{ maxWidth: '600px', margin: '0 auto' }}>
            Total fashion transformation from head to toe. Every piece crafted in-house 
            with premium Tessitura Monti Italian fabrics.
          </p>
        </div>

        {/* Category Tabs */}
        <div style={{ 
          display: 'flex', 
          justifyContent: 'center', 
          gap: '8px', 
          marginBottom: '48px',
          flexWrap: 'wrap',
        }}>
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              style={{
                padding: '12px 28px',
                background: activeCategory === cat.id ? 'var(--color-forest)' : 'transparent',
                color: activeCategory === cat.id ? 'var(--color-cream)' : 'var(--color-forest)',
                border: `2px solid ${activeCategory === cat.id ? 'var(--color-forest)' : 'var(--color-pearl)'}`,
                fontSize: '0.75rem',
                fontWeight: 600,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                cursor: 'pointer',
                transition: 'all 0.3s var(--ease-out-expo)',
              }}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div 
          style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(4, 1fr)', 
            gap: '24px',
          }}
          key={activeCategory}
        >
          {products[activeCategory].map((product, i) => (
            <div 
              key={product.name}
              className="card"
              style={{
                animation: `fadeInUp 0.6s var(--ease-out-expo) ${i * 0.1}s both`,
              }}
            >
              {/* Image */}
              <div style={{
                position: 'relative',
                paddingTop: '130%',
                overflow: 'hidden',
              }}>
                <img 
                  src={product.image}
                  alt={product.name}
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'transform 0.6s var(--ease-out-expo)',
                  }}
                />
                {/* Tag */}
                <span style={{
                  position: 'absolute',
                  top: '16px',
                  left: '16px',
                  padding: '4px 12px',
                  background: 'var(--color-forest)',
                  color: 'var(--color-gold)',
                  fontSize: '0.5rem',
                  fontWeight: 700,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                }}>
                  {product.tag}
                </span>
                {/* Hover Overlay */}
                <div style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(180deg, transparent 50%, rgba(27,39,31,0.9) 100%)',
                  opacity: 0,
                  transition: 'opacity 0.3s ease',
                  display: 'flex',
                  alignItems: 'flex-end',
                  padding: '24px',
                }}
                className="card-overlay"
                >
                  <button className="btn btn-gold" style={{ width: '100%', padding: '12px' }}>
                    Quick View
                  </button>
                </div>
              </div>
              {/* Info */}
              <div style={{ padding: '20px' }}>
                <h4 style={{ 
                  fontFamily: 'var(--font-display)', 
                  fontSize: '1.125rem',
                  color: 'var(--color-forest)',
                  marginBottom: '8px',
                }}>
                  {product.name}
                </h4>
                <div style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'space-between',
                }}>
                  <span style={{ 
                    color: 'var(--color-gold)', 
                    fontWeight: 600,
                  }}>
                    {product.price}
                  </span>
                  <SuitButton size={14} color="var(--color-gold)" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Women's Line Banner */}
        {activeCategory !== 'women' && (
          <div style={{
            marginTop: '64px',
            padding: '48px',
            background: 'linear-gradient(135deg, var(--color-forest) 0%, var(--color-forest-light) 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '32px',
          }}>
            <div>
              <span className="label" style={{ color: 'var(--color-gold)', marginBottom: '8px', display: 'block' }}>
                Ladies Welcome, Too
              </span>
              <h3 className="heading-lg" style={{ color: 'var(--color-cream)' }}>
                Explore Our Women's Line
              </h3>
            </div>
            <button 
              onClick={() => setActiveCategory('women')}
              className="btn btn-gold"
            >
              View Collection <ArrowRight size={16} />
            </button>
          </div>
        )}
      </div>

      <style>{`
        .card:hover .card-overlay { opacity: 1 !important; }
        .card:hover img { transform: scale(1.05); }
        @media (max-width: 1024px) {
          #collections .container > div:nth-child(3) {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (max-width: 640px) {
          #collections .container > div:nth-child(3) {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
};

export default Collections;
