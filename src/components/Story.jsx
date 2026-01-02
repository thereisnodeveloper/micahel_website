import React, { useState, useEffect, useRef } from 'react';
import { SuitButton, LapelPin } from './Icons';

const Story = () => {
  const [activeChapter, setActiveChapter] = useState(0);
  const sectionRef = useRef(null);

  const chapters = [
    {
      year: '1989',
      location: 'Nigeria',
      title: 'The Beginning',
      description: 'At 14, Michael began his apprenticeship with master tailor Felix in the markets of Abia State. Nigerian tailors are renowned for intricate pattern work and weaving skills.',
      image: 'https://images.unsplash.com/photo-1590735213920-68192a487bc2?w=600',
    },
    {
      year: '2001',
      location: 'Italy',
      title: 'Milan Mastery',
      description: 'Living in Sicily, Naples, Venice, and Padua, Michael worked in prestigious Italian fashion houses, absorbing their techniques while developing his unique fusion style.',
      image: 'https://images.unsplash.com/photo-1534274867514-d5b47ef89ed7?w=600',
    },
    {
      year: '2009',
      location: 'America',
      title: 'The Journey West',
      description: 'With his American-born wife, Michael arrived during the economic crash. Through persistence, he built a reputation across Michigan, Ohio, Arizona, Florida, Virginia, and North Carolina.',
      image: 'https://images.unsplash.com/photo-1485871981521-5b1fd3805eee?w=600',
    },
    {
      year: '2018',
      location: 'Cary, NC',
      title: 'The Studio',
      description: 'Michael opened his custom design studio in Cary, partnering with Tessitura Monti for exclusive Italian fabrics. Every piece is crafted entirely in-house.',
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600',
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveChapter(prev => (prev + 1) % chapters.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="story" className="section section-dark" ref={sectionRef}>
      <div className="container">
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: '1fr 1fr', 
          gap: '80px',
          alignItems: 'center',
        }}>
          {/* Left: Timeline */}
          <div>
            <span className="label" style={{ color: 'var(--color-gold)', marginBottom: '16px', display: 'block' }}>
              Our Story
            </span>
            <h2 className="display-md" style={{ color: 'var(--color-cream)', marginBottom: '48px' }}>
              36 Years of <br />Mastery
            </h2>

            {/* Timeline */}
            <div style={{ position: 'relative' }}>
              {/* Vertical Line */}
              <div style={{
                position: 'absolute',
                left: '15px',
                top: 0,
                bottom: 0,
                width: '2px',
                background: 'rgba(201, 169, 98, 0.2)',
              }} />

              {chapters.map((chapter, i) => (
                <div
                  key={chapter.year}
                  onClick={() => setActiveChapter(i)}
                  style={{
                    position: 'relative',
                    paddingLeft: '48px',
                    paddingBottom: i === chapters.length - 1 ? 0 : '32px',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                  }}
                >
                  {/* Dot */}
                  <div style={{
                    position: 'absolute',
                    left: '8px',
                    top: '4px',
                    width: '16px',
                    height: '16px',
                    borderRadius: '50%',
                    background: activeChapter === i ? 'var(--color-gold)' : 'var(--color-forest-light)',
                    border: `2px solid ${activeChapter === i ? 'var(--color-gold)' : 'rgba(201, 169, 98, 0.3)'}`,
                    transition: 'all 0.3s ease',
                  }} />

                  {/* Content */}
                  <div style={{
                    opacity: activeChapter === i ? 1 : 0.5,
                    transition: 'opacity 0.3s ease',
                  }}>
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      marginBottom: '8px',
                    }}>
                      <span style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: '1.5rem',
                        color: 'var(--color-gold)',
                      }}>
                        {chapter.year}
                      </span>
                      <span style={{
                        fontSize: '0.625rem',
                        letterSpacing: '0.15em',
                        textTransform: 'uppercase',
                        color: 'rgba(245, 243, 240, 0.6)',
                      }}>
                        {chapter.location}
                      </span>
                    </div>
                    <h4 style={{
                      fontSize: '1.125rem',
                      fontWeight: 600,
                      color: 'var(--color-cream)',
                      marginBottom: '8px',
                    }}>
                      {chapter.title}
                    </h4>
                    {activeChapter === i && (
                      <p style={{
                        fontSize: '0.9375rem',
                        color: 'rgba(245, 243, 240, 0.7)',
                        lineHeight: 1.7,
                        animation: 'fadeIn 0.3s ease',
                      }}>
                        {chapter.description}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Fabric Partnership */}
            <div style={{
              marginTop: '48px',
              padding: '24px',
              background: 'rgba(201, 169, 98, 0.1)',
              border: '1px solid rgba(201, 169, 98, 0.2)',
            }}>
              <div className="label" style={{ color: 'var(--color-gold)', marginBottom: '12px' }}>
                Exclusive Partnership
              </div>
              <p style={{ 
                color: 'var(--color-cream)', 
                fontSize: '0.9375rem',
                lineHeight: 1.7,
              }}>
                <strong>Tessitura Monti Spa</strong> — One of the world's most exclusive fabric mills. 
                Michael is one of the few individual tailors globally with direct sourcing access, 
                alongside brands like Salvatore Ferragamo, Neiman Marcus, and Brooks Brothers.
              </p>
            </div>
          </div>

          {/* Right: Image */}
          <div style={{ position: 'relative' }}>
            <div style={{
              position: 'relative',
              overflow: 'hidden',
              aspectRatio: '4/5',
            }}>
              {chapters.map((chapter, i) => (
                <img
                  key={chapter.year}
                  src={chapter.image}
                  alt={chapter.title}
                  style={{
                    position: 'absolute',
                    inset: 0,
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    opacity: activeChapter === i ? 1 : 0,
                    transition: 'opacity 0.6s ease',
                  }}
                />
              ))}
              
              {/* Overlay Pattern */}
              <div style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(180deg, transparent 70%, rgba(27, 39, 31, 0.8) 100%)',
              }} />
            </div>

            {/* Decorative Frame */}
            <div style={{
              position: 'absolute',
              top: '20px',
              left: '20px',
              right: '-20px',
              bottom: '-20px',
              border: '2px solid var(--color-gold)',
              opacity: 0.3,
              pointerEvents: 'none',
            }} />

            {/* Chapter Indicator */}
            <div style={{
              position: 'absolute',
              bottom: '32px',
              left: '32px',
              display: 'flex',
              gap: '8px',
            }}>
              {chapters.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveChapter(i)}
                  style={{
                    width: activeChapter === i ? '32px' : '8px',
                    height: '8px',
                    background: activeChapter === i ? 'var(--color-gold)' : 'rgba(255,255,255,0.4)',
                    border: 'none',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          #story .container > div {
            grid-template-columns: 1fr !important;
            gap: 48px !important;
          }
        }
      `}</style>
    </section>
  );
};

export default Story;
