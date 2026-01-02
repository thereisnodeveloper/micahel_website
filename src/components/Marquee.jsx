import React from 'react';
import { LapelPin } from './Icons';

const Marquee = () => {
  const items = [
    'Tessitura Monti Fabrics',
    'Made in North Carolina',
    '36+ Years Experience',
    'Black-Owned',
    'Immigrant-Owned',
    'Non-Profit Backed',
    '5-Star Rated',
    '3-Day Turnaround',
    'Financing Available',
  ];

  return (
    <div style={{
      background: 'var(--color-forest)',
      padding: '16px 0',
      overflow: 'hidden',
      borderTop: '1px solid rgba(201, 169, 98, 0.2)',
      borderBottom: '1px solid rgba(201, 169, 98, 0.2)',
    }}>
      <div className="marquee">
        <div className="marquee-inner">
          {[...items, ...items].map((item, i) => (
            <span key={i} style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '12px',
              padding: '0 40px',
              fontFamily: 'var(--font-body)',
              fontSize: '0.75rem',
              fontWeight: 600,
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              color: 'var(--color-cream)',
              whiteSpace: 'nowrap',
            }}>
              <LapelPin size={12} color="var(--color-gold)" />
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Marquee;
