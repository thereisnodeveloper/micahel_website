import React, { useState, useEffect } from 'react';
import { MenuIcon, CloseIcon } from './Icons';

const Navigation = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Collections', href: '#collections' },
    { name: 'Style Quiz', href: '#quiz' },
    { name: 'Our Story', href: '#story' },
    { name: '360° View', href: '#viewer' },
    { name: 'Occasions', href: '#occasions' },
    { name: 'Book Now', href: '#booking', highlight: true },
  ];

  return (
    <>
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="navbar-inner">
          {/* Logo */}
          <a href="#" style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
            <span style={{
              fontFamily: 'var(--font-display)',
              fontSize: scrolled ? '1.25rem' : '1.5rem',
              fontWeight: 300,
              letterSpacing: '0.3em',
              color: 'var(--color-cream)',
              transition: 'font-size 0.4s var(--ease-out-expo)',
            }}>
              MICHAEL IJI
            </span>
            <span style={{
              fontSize: '0.5rem',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: 'var(--color-gold)',
              opacity: scrolled ? 0 : 1,
              transition: 'opacity 0.3s ease',
            }}>
              Custom Design & Tailoring
            </span>
          </a>

          {/* Desktop Navigation */}
          <ul className="nav-links">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a 
                  href={link.href}
                  className="nav-link"
                  style={link.highlight ? {
                    background: 'var(--color-gold)',
                    color: 'var(--color-forest)',
                    padding: '8px 16px',
                    opacity: 1,
                  } : {}}
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            style={{
              display: 'none',
              background: 'none',
              border: 'none',
              color: 'var(--color-cream)',
              padding: '8px',
            }}
            className="mobile-menu-btn"
          >
            {mobileOpen ? <CloseIcon size={24} /> : <MenuIcon size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'var(--color-forest)',
        zIndex: 999,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '32px',
        transform: mobileOpen ? 'translateX(0)' : 'translateX(100%)',
        transition: 'transform 0.4s var(--ease-out-expo)',
      }}>
        <button
          onClick={() => setMobileOpen(false)}
          style={{
            position: 'absolute',
            top: '24px',
            right: '24px',
            background: 'none',
            border: 'none',
            color: 'var(--color-cream)',
          }}
        >
          <CloseIcon size={32} />
        </button>
        {navLinks.map((link, i) => (
          <a
            key={link.name}
            href={link.href}
            onClick={() => setMobileOpen(false)}
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '2rem',
              color: link.highlight ? 'var(--color-gold)' : 'var(--color-cream)',
              opacity: 0,
              animation: mobileOpen ? `fadeInUp 0.6s var(--ease-out-expo) ${i * 0.1}s forwards` : 'none',
            }}
          >
            {link.name}
          </a>
        ))}
      </div>

      <style>{`
        @media (max-width: 1024px) {
          .nav-links { display: none !important; }
          .mobile-menu-btn { display: block !important; }
        }
      `}</style>
    </>
  );
};

export default Navigation;
