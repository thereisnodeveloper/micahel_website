import React, { useState, useEffect } from 'react';
import { MeasuringTape, Scissors, ThreadNeedle, Hanger, Check, ArrowRight } from './Icons';

const Process = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveStep(prev => (prev + 1) % 4);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const steps = [
    {
      icon: MeasuringTape,
      title: 'Consultation',
      subtitle: '45-minute session',
      description: 'We discuss your style, occasion, and vision. Take 15+ precise measurements. Explore fabrics from Tessitura Monti.',
      details: ['Style preference discovery', 'Body measurements', 'Fabric selection', 'Design customization'],
    },
    {
      icon: Scissors,
      title: 'Crafting',
      subtitle: '7-14 days',
      description: 'Every piece is cut and sewn in-house in our Cary, NC studio. No outsourcing. Pure craftsmanship.',
      details: ['Pattern creation', 'Hand-cutting', 'Canvas construction', 'Detail work'],
    },
    {
      icon: ThreadNeedle,
      title: 'Fitting',
      subtitle: '1-2 sessions',
      description: 'Try on your garment for adjustments. We refine until it drapes perfectly on your body.',
      details: ['Silhouette review', 'Movement check', 'Final adjustments', 'Button/lining finalization'],
    },
    {
      icon: Hanger,
      title: 'Delivery',
      subtitle: 'Your moment',
      description: 'Pick up your finished piece or have it shipped. Step into your transformation.',
      details: ['Final pressing', 'Garment care guide', 'Warranty included', 'Alteration package'],
    },
  ];

  return (
    <section id="process" className="section section-cream" style={{ overflow: 'hidden' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '64px' }}>
          <span className="label" style={{ color: 'var(--color-gold)', marginBottom: '16px', display: 'block' }}>
            The Journey
          </span>
          <h2 className="display-md" style={{ color: 'var(--color-forest)', marginBottom: '16px' }}>
            How We Craft Your Perfect Fit
          </h2>
          <p className="body-lg text-muted" style={{ maxWidth: '600px', margin: '0 auto' }}>
            From first handshake to final fitting — experience the art of bespoke tailoring.
          </p>
        </div>

        {/* Interactive Steps */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '64px', alignItems: 'center' }}>
          
          {/* Left: Step List */}
          <div style={{ position: 'relative' }}>
            {/* Connecting Line */}
            <div style={{
              position: 'absolute',
              left: '32px',
              top: '48px',
              bottom: '48px',
              width: '2px',
              background: 'var(--color-ivory)',
            }}>
              <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: `${(activeStep / 3) * 100}%`,
                background: 'var(--color-gold)',
                transition: 'height 0.6s var(--ease-out-expo)',
              }} />
            </div>

            {steps.map((step, i) => (
              <button
                key={step.title}
                onClick={() => setActiveStep(i)}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '24px',
                  padding: '24px',
                  width: '100%',
                  textAlign: 'left',
                  background: activeStep === i ? 'var(--color-ivory)' : 'transparent',
                  border: 'none',
                  cursor: 'pointer',
                  position: 'relative',
                  transition: 'all 0.3s var(--ease-out-expo)',
                }}
              >
                {/* Step Number/Icon */}
                <div style={{
                  width: '64px',
                  height: '64px',
                  borderRadius: '50%',
                  background: activeStep === i ? 'var(--color-forest)' : 'var(--color-ivory)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  transition: 'all 0.3s ease',
                  position: 'relative',
                  zIndex: 1,
                }}>
                  {activeStep > i ? (
                    <Check size={24} color="var(--color-gold)" />
                  ) : (
                    <step.icon size={24} color={activeStep === i ? 'var(--color-gold)' : 'var(--color-slate)'} />
                  )}
                </div>

                <div style={{ flex: 1 }}>
                  <div style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: '12px',
                    marginBottom: '4px',
                  }}>
                    <span style={{
                      fontSize: '0.6875rem',
                      fontWeight: 600,
                      letterSpacing: '0.1em',
                      color: 'var(--color-gold)',
                    }}>
                      STEP {i + 1}
                    </span>
                    <span style={{
                      fontSize: '0.75rem',
                      color: 'var(--color-slate)',
                    }}>
                      {step.subtitle}
                    </span>
                  </div>
                  <h4 style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.25rem',
                    color: 'var(--color-forest)',
                    marginBottom: activeStep === i ? '8px' : 0,
                  }}>
                    {step.title}
                  </h4>
                  {activeStep === i && (
                    <p style={{
                      fontSize: '0.9375rem',
                      color: 'var(--color-slate)',
                      animation: 'fadeIn 0.3s ease',
                    }}>
                      {step.description}
                    </p>
                  )}
                </div>
              </button>
            ))}
          </div>

          {/* Right: Detail Card */}
          <div style={{
            background: 'var(--color-forest)',
            padding: '48px',
            position: 'relative',
            overflow: 'hidden',
            minHeight: '400px',
          }}>
            {/* Decorative elements */}
            <div style={{
              position: 'absolute',
              top: '-100px',
              right: '-100px',
              width: '300px',
              height: '300px',
              borderRadius: '50%',
              border: '1px solid rgba(201, 169, 98, 0.1)',
            }} />
            <div style={{
              position: 'absolute',
              bottom: '-50px',
              left: '-50px',
              width: '200px',
              height: '200px',
              borderRadius: '50%',
              border: '1px solid rgba(201, 169, 98, 0.1)',
            }} />

            <div style={{ position: 'relative', zIndex: 1 }}>
              {/* Step Icon Large */}
              <div style={{
                width: '80px',
                height: '80px',
                borderRadius: '50%',
                background: 'rgba(201, 169, 98, 0.1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '24px',
              }}>
                {React.createElement(steps[activeStep].icon, { size: 36, color: 'var(--color-gold)' })}
              </div>

              <span style={{
                fontSize: '0.6875rem',
                fontWeight: 600,
                letterSpacing: '0.15em',
                color: 'var(--color-gold)',
              }}>
                STEP {activeStep + 1} OF 4
              </span>

              <h3 style={{
                fontFamily: 'var(--font-display)',
                fontSize: '2rem',
                color: 'var(--color-cream)',
                margin: '8px 0 16px',
              }}>
                {steps[activeStep].title}
              </h3>

              <p style={{
                color: 'rgba(245, 243, 240, 0.7)',
                marginBottom: '32px',
                lineHeight: 1.7,
              }}>
                {steps[activeStep].description}
              </p>

              {/* Details List */}
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {steps[activeStep].details.map((detail, i) => (
                  <li 
                    key={detail}
                    style={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      gap: '12px',
                      animation: `fadeInUp 0.4s ease ${i * 0.1}s both`,
                    }}
                  >
                    <div style={{
                      width: '8px',
                      height: '8px',
                      borderRadius: '50%',
                      background: 'var(--color-gold)',
                    }} />
                    <span style={{ color: 'var(--color-cream)' }}>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Progress Bar */}
            <div style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              height: '4px',
              background: 'rgba(245, 243, 240, 0.1)',
            }}>
              <div style={{
                height: '100%',
                width: `${((activeStep + 1) / 4) * 100}%`,
                background: 'var(--color-gold)',
                transition: 'width 0.6s var(--ease-out-expo)',
              }} />
            </div>
          </div>
        </div>

        {/* CTA */}
        <div style={{ textAlign: 'center', marginTop: '48px' }}>
          <a href="#booking" className="btn btn-primary">
            Start Your Journey <ArrowRight size={16} />
          </a>
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          #process .container > div:nth-child(2) {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
};

export default Process;
