import React, { useState } from 'react';
import { ArrowRight, Check, SuitButton } from './Icons';

const QuickOrder = () => {
  const [step, setStep] = useState(1);
  const [selections, setSelections] = useState({
    style: null,
    fabric: null,
    timeline: null,
  });
  const [showFinancing, setShowFinancing] = useState(false);

  const options = {
    style: [
      { id: 'classic', name: 'Classic Two-Button', price: 800, image: '👔' },
      { id: 'slim', name: 'Modern Slim', price: 950, image: '🎯' },
      { id: 'double', name: 'Double-Breasted', price: 1100, image: '✨' },
      { id: 'tuxedo', name: 'Tuxedo', price: 1400, image: '🎩' },
    ],
    fabric: [
      { id: 'standard', name: 'Premium Wool', price: 0, desc: 'Italian wool blend' },
      { id: 'monti', name: 'Tessitura Monti', price: 400, desc: 'Exclusive Egyptian cotton' },
      { id: 'linen', name: 'Summer Linen', price: 200, desc: 'Breathable luxury' },
      { id: 'cashmere', name: 'Cashmere Blend', price: 600, desc: 'Ultimate softness' },
    ],
    timeline: [
      { id: 'standard', name: '2 Weeks', price: 0 },
      { id: 'rush', name: '1 Week', price: 150 },
      { id: 'express', name: '3 Days', price: 300 },
    ],
  };

  const getTotal = () => {
    let total = 0;
    if (selections.style) total += options.style.find(s => s.id === selections.style)?.price || 0;
    if (selections.fabric) total += options.fabric.find(f => f.id === selections.fabric)?.price || 0;
    if (selections.timeline) total += options.timeline.find(t => t.id === selections.timeline)?.price || 0;
    return total;
  };

  const getMonthlyPayment = (months) => {
    return Math.ceil(getTotal() / months);
  };

  const handleSelect = (category, id) => {
    setSelections(prev => ({ ...prev, [category]: id }));
    if (step < 3) {
      setTimeout(() => setStep(step + 1), 200);
    }
  };

  const renderStep = () => {
    const stepData = {
      1: { category: 'style', title: 'Choose Your Style', items: options.style },
      2: { category: 'fabric', title: 'Select Fabric', items: options.fabric },
      3: { category: 'timeline', title: 'Delivery Timeline', items: options.timeline },
    };
    const { category, title, items } = stepData[step];

    return (
      <div key={step} style={{ animation: 'fadeInUp 0.4s var(--ease-out-expo)' }}>
        <h3 style={{
          fontFamily: 'var(--font-display)',
          fontSize: '1.5rem',
          color: 'var(--color-forest)',
          marginBottom: '24px',
          textAlign: 'center',
        }}>
          {title}
        </h3>
        <div style={{
          display: 'grid',
          gridTemplateColumns: step === 1 ? 'repeat(4, 1fr)' : 'repeat(3, 1fr)',
          gap: '16px',
        }}>
          {items.map(item => (
            <button
              key={item.id}
              onClick={() => handleSelect(category, item.id)}
              style={{
                padding: '24px 16px',
                background: selections[category] === item.id 
                  ? 'linear-gradient(135deg, rgba(201, 169, 98, 0.1), transparent)' 
                  : 'var(--color-ivory)',
                border: `2px solid ${selections[category] === item.id ? 'var(--color-gold)' : 'var(--color-pearl)'}`,
                cursor: 'pointer',
                textAlign: 'center',
                transition: 'all 0.3s var(--ease-out-expo)',
              }}
            >
              {item.image && <div style={{ fontSize: '2rem', marginBottom: '12px' }}>{item.image}</div>}
              <div style={{ fontWeight: 600, color: 'var(--color-forest)', marginBottom: '4px' }}>{item.name}</div>
              {item.desc && <div style={{ fontSize: '0.75rem', color: 'var(--color-slate)', marginBottom: '8px' }}>{item.desc}</div>}
              <div style={{ color: 'var(--color-gold)', fontWeight: 600 }}>
                {item.price === 0 ? 'Included' : `+$${item.price}`}
              </div>
            </button>
          ))}
        </div>
      </div>
    );
  };

  return (
    <section id="quickorder" className="section section-pearl">
      <div className="container" style={{ maxWidth: '1000px' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <span className="label" style={{ color: 'var(--color-gold)', marginBottom: '16px', display: 'block' }}>
            Pre-Order Online
          </span>
          <h2 className="display-md" style={{ color: 'var(--color-forest)', marginBottom: '16px' }}>
            3-Click Ordering
          </h2>
          <p className="body-lg text-muted">
            Start your custom suit journey online. Final fitting in-studio.
          </p>
        </div>

        {/* Progress */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginBottom: '48px' }}>
          {[1, 2, 3].map(s => (
            <button
              key={s}
              onClick={() => s <= Math.max(step, Object.values(selections).filter(Boolean).length + 1) && setStep(s)}
              style={{
                width: '120px',
                height: '4px',
                background: s <= step ? 'var(--color-gold)' : 'var(--color-pearl)',
                border: 'none',
                cursor: 'pointer',
                transition: 'background 0.3s ease',
              }}
            />
          ))}
        </div>

        {/* Step Content */}
        {renderStep()}

        {/* Summary */}
        {(selections.style || selections.fabric || selections.timeline) && (
          <div style={{
            marginTop: '48px',
            padding: '32px',
            background: 'var(--color-forest)',
            color: 'var(--color-cream)',
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '24px' }}>
              <div>
                <div className="label" style={{ color: 'var(--color-gold)', marginBottom: '8px' }}>
                  Your Selection
                </div>
                <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
                  {selections.style && (
                    <span>{options.style.find(s => s.id === selections.style)?.name}</span>
                  )}
                  {selections.fabric && (
                    <span>• {options.fabric.find(f => f.id === selections.fabric)?.name}</span>
                  )}
                  {selections.timeline && (
                    <span>• {options.timeline.find(t => t.id === selections.timeline)?.name}</span>
                  )}
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div className="label" style={{ color: 'var(--color-gold)', marginBottom: '4px' }}>
                  Estimated Total
                </div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '2rem' }}>
                  ${getTotal().toLocaleString()}
                </div>
                <button
                  onClick={() => setShowFinancing(!showFinancing)}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'var(--color-gold)',
                    fontSize: '0.75rem',
                    cursor: 'pointer',
                    textDecoration: 'underline',
                  }}
                >
                  {showFinancing ? 'Hide' : 'View'} financing options
                </button>
              </div>
            </div>

            {/* Financing Options */}
            {showFinancing && getTotal() > 0 && (
              <div style={{
                marginTop: '24px',
                paddingTop: '24px',
                borderTop: '1px solid rgba(245, 243, 240, 0.1)',
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: '16px',
              }}>
                {[3, 6, 12].map(months => (
                  <div key={months} style={{
                    padding: '16px',
                    background: 'rgba(201, 169, 98, 0.1)',
                    textAlign: 'center',
                  }}>
                    <div style={{ fontSize: '0.625rem', letterSpacing: '0.15em', color: 'var(--color-gold)', marginBottom: '4px' }}>
                      {months} MONTHS
                    </div>
                    <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem' }}>
                      ${getMonthlyPayment(months)}/mo
                    </div>
                    <div style={{ fontSize: '0.75rem', opacity: 0.6 }}>0% APR</div>
                  </div>
                ))}
              </div>
            )}

            {/* CTA */}
            {selections.style && selections.fabric && selections.timeline && (
              <a 
                href="#booking" 
                className="btn btn-gold" 
                style={{ width: '100%', marginTop: '24px', justifyContent: 'center' }}
              >
                Book Fitting Appointment <ArrowRight size={16} />
              </a>
            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default QuickOrder;
