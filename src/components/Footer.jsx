import React from 'react';
import { Instagram, Facebook, YouTube, LinkedIn, LocationPin, Phone, Email, ArrowRight } from './Icons';

const Footer = () => {
  const links = {
    services: ['Bespoke Suits', 'Custom Shirts', 'Alterations', "Women's Line", 'Accessories'],
    company: ['Our Story', 'Tessitura Monti', 'Press', 'Gift Cards', 'Referral Program'],
    support: ['Book Appointment', 'FAQ', 'Sizing Guide', 'Care Instructions', 'Contact'],
  };

  const socials = [
    { icon: Instagram, href: 'https://www.instagram.com/michaelijifashion/', label: 'Instagram' },
    { icon: Facebook, href: 'https://www.facebook.com/michaelijifashion', label: 'Facebook' },
    { icon: YouTube, href: 'https://www.youtube.com/c/MichaelIji', label: 'YouTube' },
    { icon: LinkedIn, href: 'https://www.linkedin.com/in/michael-iji-b94228a2/', label: 'LinkedIn' },
  ];

  return (
    <footer style={{ background: 'var(--color-charcoal)', color: 'var(--color-cream)' }}>
      {/* Newsletter */}
      <div style={{
        padding: '64px 0',
        borderBottom: '1px solid rgba(245, 243, 240, 0.1)',
      }}>
        <div className="container">
          <div style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '32px',
          }}>
            <div>
              <h3 style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.5rem',
                marginBottom: '8px',
              }}>
                Stay in Style
              </h3>
              <p style={{ opacity: 0.6 }}>
                New arrivals, style tips, and exclusive offers.
              </p>
            </div>
            <form style={{ display: 'flex', gap: '12px' }} onSubmit={e => e.preventDefault()}>
              <input
                type="email"
                placeholder="Your email"
                className="input input-dark"
                style={{ minWidth: '280px' }}
              />
              <button type="submit" className="btn btn-gold">
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div style={{ padding: '64px 0' }}>
        <div className="container">
          <div style={{
            display: 'grid',
            gridTemplateColumns: '2fr 1fr 1fr 1fr',
            gap: '48px',
          }}>
            {/* Brand */}
            <div>
              <div style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.5rem',
                letterSpacing: '0.2em',
                marginBottom: '16px',
              }}>
                MICHAEL IJI
              </div>
              <p style={{ 
                fontSize: '0.9375rem', 
                opacity: 0.7, 
                lineHeight: 1.7,
                marginBottom: '24px',
                maxWidth: '300px',
              }}>
                3 decades of Milan fashion. Nigerian artistry meets Italian mastery. 
                Black-owned, non-profit backed bespoke tailoring in Cary, NC.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '24px' }}>
                <a href="https://maps.google.com" target="_blank" rel="noopener" style={{ 
                  display: 'flex', alignItems: 'center', gap: '8px', opacity: 0.7, fontSize: '0.875rem' 
                }}>
                  <LocationPin size={16} color="var(--color-gold)" />
                  1371 SE Maynard, Cary, NC 27511
                </a>
                <a href="tel:+19196945440" style={{ 
                  display: 'flex', alignItems: 'center', gap: '8px', opacity: 0.7, fontSize: '0.875rem' 
                }}>
                  <Phone size={16} color="var(--color-gold)" />
                  (919) 694-5440
                </a>
                <a href="mailto:fashion@michaeliji.com" style={{ 
                  display: 'flex', alignItems: 'center', gap: '8px', opacity: 0.7, fontSize: '0.875rem' 
                }}>
                  <Email size={16} color="var(--color-gold)" />
                  fashion@michaeliji.com
                </a>
              </div>

              {/* Social Icons */}
              <div style={{ display: 'flex', gap: '12px' }}>
                {socials.map(s => (
                  <a 
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    style={{
                      width: '40px',
                      height: '40px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      background: 'rgba(245, 243, 240, 0.1)',
                      transition: 'all 0.3s ease',
                    }}
                    onMouseEnter={e => e.currentTarget.style.background = 'var(--color-gold)'}
                    onMouseLeave={e => e.currentTarget.style.background = 'rgba(245, 243, 240, 0.1)'}
                  >
                    <s.icon size={18} color="var(--color-cream)" />
                  </a>
                ))}
              </div>
            </div>

            {/* Links */}
            {Object.entries(links).map(([title, items]) => (
              <div key={title}>
                <h4 style={{
                  fontSize: '0.6875rem',
                  fontWeight: 600,
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                  color: 'var(--color-gold)',
                  marginBottom: '24px',
                }}>
                  {title}
                </h4>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {items.map(item => (
                    <li key={item}>
                      <a 
                        href="#"
                        style={{ 
                          fontSize: '0.9375rem', 
                          opacity: 0.7,
                          transition: 'all 0.3s ease',
                        }}
                        onMouseEnter={e => e.currentTarget.style.opacity = 1}
                        onMouseLeave={e => e.currentTarget.style.opacity = 0.7}
                      >
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div style={{
        padding: '24px 0',
        borderTop: '1px solid rgba(245, 243, 240, 0.1)',
      }}>
        <div className="container">
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '16px',
            fontSize: '0.8125rem',
            opacity: 0.5,
          }}>
            <div>
              © 2025 Michael Iji Custom Design & Tailoring Studio. All rights reserved.
            </div>
            <div style={{ display: 'flex', gap: '24px' }}>
              <a href="#">Privacy Policy</a>
              <a href="#">Terms of Service</a>
              <a href="#">Accessibility</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
