import React, { useState, useRef } from 'react';
import { Rotate360, PlayButton, ArrowRight } from './Icons';

const VirtualTour = () => {
  const [rotation, setRotation] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const hotspots = [
    { x: 20, y: 50, label: 'Fabric Wall', desc: 'Tessitura Monti collection' },
    { x: 50, y: 60, label: 'Fitting Area', desc: 'Three-way mirrors' },
    { x: 75, y: 40, label: 'Workstation', desc: 'Where the magic happens' },
    { x: 35, y: 30, label: 'Display', desc: 'Signature pieces' },
  ];

  const handleMouseDown = (e) => {
    setIsDragging(true);
    setStartX(e.clientX);
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    const deltaX = e.clientX - startX;
    setRotation(prev => prev + deltaX * 0.3);
    setStartX(e.clientX);
  };

  const handleMouseUp = () => setIsDragging(false);

  return (
    <section id="virtualtour" className="section section-pearl">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <span className="label" style={{ color: 'var(--color-gold)', marginBottom: '16px', display: 'block' }}>
            Step Inside
          </span>
          <h2 className="display-md" style={{ color: 'var(--color-forest)', marginBottom: '16px' }}>
            Virtual Studio Tour
          </h2>
          <p className="body-lg text-muted" style={{ maxWidth: '600px', margin: '0 auto' }}>
            Explore our Cary, NC studio from anywhere. Drag to look around.
          </p>
        </div>

        {/* 360 Viewer */}
        <div
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          style={{
            position: 'relative',
            width: '100%',
            height: '500px',
            borderRadius: '8px',
            overflow: 'hidden',
            cursor: isDragging ? 'grabbing' : 'grab',
            background: `linear-gradient(${rotation}deg, 
              var(--color-forest-light), 
              var(--color-forest), 
              var(--color-forest-deep), 
              var(--color-forest-light)
            )`,
          }}
        >
          {/* Simulated panorama with gradients and hotspots */}
          <div style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: `url("https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1920")`,
            backgroundSize: 'cover',
            backgroundPosition: `${rotation % 360}% center`,
            filter: 'brightness(0.7)',
          }} />

          {/* Grid overlay for tailor shop feel */}
          <div style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: `
              linear-gradient(rgba(201, 169, 98, 0.03) 1px, transparent 1px),
              linear-gradient(90deg, rgba(201, 169, 98, 0.03) 1px, transparent 1px)
            `,
            backgroundSize: '40px 40px',
          }} />

          {/* Hotspots */}
          {hotspots.map((spot, i) => (
            <div
              key={spot.label}
              style={{
                position: 'absolute',
                left: `${(spot.x + rotation * 0.1) % 100}%`,
                top: `${spot.y}%`,
                transform: 'translate(-50%, -50%)',
                zIndex: 10,
              }}
            >
              <div style={{
                width: '20px',
                height: '20px',
                borderRadius: '50%',
                background: 'var(--color-gold)',
                boxShadow: '0 0 20px rgba(201, 169, 98, 0.5)',
                cursor: 'pointer',
                animation: 'pulse 2s ease-in-out infinite',
                animationDelay: `${i * 0.3}s`,
              }} />
              <div style={{
                position: 'absolute',
                top: '100%',
                left: '50%',
                transform: 'translateX(-50%)',
                marginTop: '8px',
                padding: '8px 12px',
                background: 'rgba(27, 39, 31, 0.9)',
                color: 'var(--color-cream)',
                whiteSpace: 'nowrap',
                borderRadius: '4px',
                fontSize: '0.75rem',
                opacity: 0,
                transition: 'opacity 0.3s ease',
              }} className="hotspot-label">
                <div style={{ fontWeight: 600 }}>{spot.label}</div>
                <div style={{ fontSize: '0.625rem', color: 'var(--color-gold)' }}>{spot.desc}</div>
              </div>
            </div>
          ))}

          {/* Controls */}
          <div style={{
            position: 'absolute',
            bottom: '24px',
            left: '50%',
            transform: 'translateX(-50%)',
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
            padding: '12px 24px',
            background: 'rgba(27, 39, 31, 0.9)',
            borderRadius: '40px',
          }}>
            <Rotate360 size={20} color="var(--color-gold)" />
            <span style={{ fontSize: '0.75rem', color: 'var(--color-cream)' }}>
              Drag to explore • Click hotspots for details
            </span>
          </div>

          {/* Compass */}
          <div style={{
            position: 'absolute',
            top: '24px',
            right: '24px',
            width: '48px',
            height: '48px',
            borderRadius: '50%',
            background: 'rgba(27, 39, 31, 0.9)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            <div style={{
              transform: `rotate(${rotation}deg)`,
              transition: 'transform 0.1s ease',
              color: 'var(--color-gold)',
              fontWeight: 600,
              fontSize: '0.75rem',
            }}>
              N
            </div>
          </div>
        </div>

        {/* CTA */}
        <div style={{ textAlign: 'center', marginTop: '32px' }}>
          <a href="#booking" className="btn btn-primary">
            Visit In Person <ArrowRight size={16} />
          </a>
        </div>
      </div>

      <style>{`
        .hotspot-label { pointer-events: none; }
        div:hover > .hotspot-label { opacity: 1 !important; }
      `}</style>
    </section>
  );
};

export default VirtualTour;
