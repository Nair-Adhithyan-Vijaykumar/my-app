'use client';
import { useState, useEffect } from 'react';

const NAV = [
  { label: 'About',    href: '#about'    },
  { label: 'Skills',   href: '#skills'   },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact',  href: '#contact'  },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen]         = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  const base: React.CSSProperties = {
    position:   'fixed',
    top: 0, left: 0, right: 0,
    zIndex:     1000,
    transition: 'all 0.4s ease',
    background: scrolled ? 'rgba(7,7,15,0.95)' : 'transparent',
    backdropFilter: scrolled ? 'blur(16px)' : 'none',
    borderBottom: scrolled ? '1px solid #1c1c35' : '1px solid transparent',
  };

  return (
    <nav style={base}>
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 24px', height: 68, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>

        {/* Logo */}
        <a href="#" style={{ fontFamily: 'Courier New, monospace', fontSize: 14, color: '#7c6cfc', textDecoration: 'none', letterSpacing: '0.05em' }}>
          <span style={{ color: '#64648a' }}>~/</span>adhithyan
          <span style={{ animation: 'blink 1s step-end infinite', color: '#fc6c8f' }}>_</span>
        </a>

        {/* Desktop */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 36 }} className="hidden-mobile">
          {NAV.map((n, i) => (
            <a key={i} href={n.href} style={{ fontFamily: 'Courier New, monospace', fontSize: 13, color: '#64648a', textDecoration: 'none', transition: 'color 0.2s' }}
              onMouseEnter={e => (e.currentTarget.style.color = '#e2e2f0')}
              onMouseLeave={e => (e.currentTarget.style.color = '#64648a')}>
              <span style={{ color: '#7c6cfc', opacity: 0.7 }}>0{i + 1}. </span>{n.label}
            </a>
          ))}
          <a href="mailto:adhithyanvijaykumar@gmail.com"
            style={{ fontFamily: 'Courier New, monospace', fontSize: 12, color: '#7c6cfc', border: '1px solid #7c6cfc', padding: '8px 18px', borderRadius: 2, textDecoration: 'none', transition: 'all 0.2s' }}
            onMouseEnter={e => { const el = e.currentTarget as HTMLAnchorElement; el.style.background = 'rgba(124,108,252,0.12)'; el.style.transform = 'translateY(-1px)'; }}
            onMouseLeave={e => { const el = e.currentTarget as HTMLAnchorElement; el.style.background = 'transparent'; el.style.transform = 'translateY(0)'; }}>
            Hire me
          </a>
        </div>

        {/* Hamburger */}
        <button onClick={() => setOpen(!open)}
          style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', flexDirection: 'column', gap: 5, padding: 4 }}
          className="show-mobile">
          {[0,1,2].map(i => (
            <span key={i} style={{ display: 'block', width: 22, height: 1.5, background: '#7c6cfc', transition: 'all 0.3s',
              transform: open && i===0 ? 'rotate(45deg) translateY(6.5px)' : open && i===1 ? 'scaleX(0)' : open && i===2 ? 'rotate(-45deg) translateY(-6.5px)' : 'none' }} />
          ))}
        </button>
      </div>

      {/* Mobile menu */}
      <div style={{ maxHeight: open ? 260 : 0, overflow: 'hidden', transition: 'max-height 0.35s ease', background: 'rgba(7,7,15,0.98)', borderTop: open ? '1px solid #1c1c35' : 'none' }}>
        <div style={{ padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: 20 }}>
          {NAV.map((n, i) => (
            <a key={i} href={n.href} onClick={() => setOpen(false)}
              style={{ fontFamily: 'Courier New, monospace', fontSize: 14, color: '#64648a', textDecoration: 'none' }}>
              <span style={{ color: '#7c6cfc' }}>0{i+1}. </span>{n.label}
            </a>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) { .hidden-mobile { display: none !important; } }
        @media (min-width: 769px) { .show-mobile  { display: none !important; } }
      `}</style>
    </nav>
  );
}