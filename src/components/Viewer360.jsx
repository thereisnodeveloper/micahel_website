import React, { useState, useRef, useEffect } from 'react';
import { Rotate360, ArrowRight } from './Icons';

const Viewer360 = () => {
  const [rotation, setRotation] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [selectedStyle, setSelectedStyle] = useState('classic');
  const containerRef = useRef(null);

  const styles = [
    { id: 'classic', name: 'Classic Navy', color: '#1a2744' },
    { id: 'charcoal', name: 'Charcoal', color: '#3a3a3a' },
    { id: 'burgundy', name: 'Burgundy', color: '#722f37' },
    { id: 'forest', name: 'Forest Green', color: '#1b271f' },
  ];

  // Generate view angles (simulated)
  const getViewImage = () => {
    const angle = Math.floor(((rotation % 360) + 360) % 360 / 45) * 45;
    return `https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&q=80`;
  };

  const handleMouseDown = (e) => {
    setIsDragging(true);
    setStartX(e.clientX);
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    const deltaX = e.clientX - startX;
    setRotation(rotation + deltaX * 0.5);
    setStartX(e.clientX);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleTouchStart = (e) => {
    setIsDragging(true);
    setStartX(e.touches[0].clientX);
  };

  const handleTouchMove = (e) => {
    if (!isDragging) return;
    const deltaX = e.touches[0].clientX - startX;
    setRotation(rotation + deltaX * 0.5);
    setStartX(e.touches[0].clientX);
  };

  useEffect(() => {
    // Auto-rotate when not interacting
    if (!isDragging) {
      const interval = setInterval(() => {
        setRotation(r => r + 0.3);
      }, 50);
      return () => clearInterval(interval);
    }
  }, [isDragging]);

  return (
    <section id="viewer" className="section section-dark">
      <div className="container">
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: '1fr 1fr', 
          gap: '64px',
          alignItems: 'center',
        }}>
          
          {/* Left: Info */}
          <div>
            <span className="label" style={{ color: 'var(--color-gold)', marginBottom: '16px', display: 'block' }}>
              Interactive Experience
            </span>
            <h2 className="display-md" style={{ color: 'var(--color-cream)', marginBottom: '24px' }}>
              360° Virtual Fitting
            </h2>
            <p className="body-lg" style={{ color: 'rgba(245, 243, 240, 0.7)', marginBottom: '40px' }}>
              Explore every detail of our craftsmanship. Drag to rotate and see the precision 
              of Italian tailoring from every angle.
            </p>

            {/* Style Selector */}
            <div style={{ marginBottom: '40px' }}>
              <div className="label" style={{ color: 'var(--color-gold)', marginBottom: '16px' }}>
                Select Style
              </div>
              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                {styles.map(style => (
                  <button
                    key={style.id}
                    onClick={() => setSelectedStyle(style.id)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      padding: '12px 20px',
                      background: selectedStyle === style.id ? 'rgba(201, 169, 98, 0.2)' : 'transparent',
                      border: `2px solid ${selectedStyle === style.id ? 'var(--color-gold)' : 'rgba(245, 243, 240, 0.2)'}`,
                      color: 'var(--color-cream)',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease',
                    }}
                  >
                    <span style={{
                      width: '20px',
                      height: '20px',
                      borderRadius: '50%',
                      background: style.color,
                      border: '2px solid rgba(255,255,255,0.2)',
                    }} />
                    <span style={{ fontSize: '0.875rem' }}>{style.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Features */}
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(2, 1fr)', 
              gap: '24px',
              marginBottom: '40px',
            }}>
              {[
                { label: 'Lapel Style', value: 'Notch or Peak' },
                { label: 'Button Style', value: 'Two-Button Classic' },
                { label: 'Vent Style', value: 'Double Vent' },
                { label: 'Fabric', value: 'Tessitura Monti' },
              ].map(feature => (
                <div key={feature.label}>
                  <div style={{ fontSize: '0.625rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--color-gold)', marginBottom: '4px' }}>
                    {feature.label}
                  </div>
                  <div style={{ color: 'var(--color-cream)' }}>{feature.value}</div>
                </div>
              ))}
            </div>

            <a href="#booking" className="btn btn-gold">
              Schedule Fitting <ArrowRight size={16} />
            </a>
          </div>

          {/* Right: 360 Viewer */}
          <div
            ref={containerRef}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleMouseUp}
            className="viewer-360"
            style={{
              position: 'relative',
              background: 'linear-gradient(180deg, rgba(0,0,0,0.3), transparent)',
              borderRadius: '8px',
              overflow: 'hidden',
              cursor: isDragging ? 'grabbing' : 'grab',
            }}
          >
            {/* Mannequin/Suit Display */}
            <div style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transform: `perspective(1000px) rotateY(${rotation}deg)`,
              transition: isDragging ? 'none' : 'transform 0.1s ease-out',
            }}>
              <img 
                src={getViewImage()}
                alt="360 suit view"
                style={{
                  maxHeight: '90%',
                  objectFit: 'contain',
                  filter: `hue-rotate(${selectedStyle === 'burgundy' ? '330deg' : selectedStyle === 'forest' ? '90deg' : '0deg'})`,
                }}
                draggable="false"
              />
            </div>

            {/* Rotation Indicator */}
            <div style={{
              position: 'absolute',
              bottom: '24px',
              left: '50%',
              transform: 'translateX(-50%)',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '8px 16px',
              background: 'rgba(27, 39, 31, 0.9)',
              borderRadius: '20px',
            }}>
              <Rotate360 size={16} color="var(--color-gold)" />
              <span style={{ fontSize: '0.75rem', color: 'var(--color-cream)' }}>
                Drag to rotate
              </span>
            </div>

            {/* Angle Indicator */}
            <div style={{
              position: 'absolute',
              top: '24px',
              right: '24px',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.75rem',
              color: 'var(--color-gold)',
              background: 'rgba(27, 39, 31, 0.9)',
              padding: '4px 12px',
              borderRadius: '4px',
            }}>
              {Math.floor(((rotation % 360) + 360) % 360)}°
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          #viewer .container > div {
            grid-template-columns: 1fr !important;
          }
          .viewer-360 {
            aspect-ratio: 1 !important;
            min-height: 400px;
          }
        }
      `}</style>
    </section>
  );
};

export default Viewer360;
