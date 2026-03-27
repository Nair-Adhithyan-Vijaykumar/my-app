'use client';
import { useState, useEffect } from 'react';

const LINES = ['Building with Intent.', 'Depth over Speed.', 'Systems Thinker.', 'Deliberate Builder.'];

export default function Hero() {
  const [idx, setIdx]       = useState(0);
  const [text, setText]     = useState('');
  const [typing, setTyping] = useState(true);

  useEffect(() => {
    const full = LINES[idx];
    let i = typing ? 0 : full.length;
    const speed = typing ? 65 : 35;
    const timer = setInterval(() => {
      if (typing) {
        setText(full.slice(0, i + 1));
        i++;
        if (i === full.length) { clearInterval(timer); setTimeout(() => setTyping(false), 2000); }
      } else {
        setText(full.slice(0, i - 1));
        i--;
        if (i === 0) { clearInterval(timer); setIdx(p => (p + 1) % LINES.length); setTyping(true); }
      }
    }, speed);
    return () => clearInterval(timer);
  }, [idx, typing]);

  const termLines = [
    { p: '$', cmd: ' while true; do',       c: '#64648a' },
    { p: ' ',  cmd: '  learn --deep',        c: '#3de097' },
    { p: ' ',  cmd: '  build --with-purpose',c: '#7c6cfc' },
    { p: ' ',  cmd: '  break --intentionally',c: '#fc6c8f' },
    { p: ' ',  cmd: '  improve --systematically',c: '#7c6cfc' },
    { p: ' ',  cmd: '  commit && repeat',    c: '#64648a' },
    { p: '$',  cmd: ' done',                 c: '#64648a' },
  ];

  return (
    <section style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      paddingTop: 80,
      position: 'relative',
      background: 'radial-gradient(ellipse 70% 60% at 50% 50%, rgba(124,108,252,0.07) 0%, transparent 70%)',
      overflow: 'hidden',
    }}>
      {/* Grid bg */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        backgroundImage: 'linear-gradient(#1c1c35 1px,transparent 1px),linear-gradient(90deg,#1c1c35 1px,transparent 1px)',
        backgroundSize: '60px 60px', opacity: 0.35,
      }} />

      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 24px', width: '100%', position: 'relative', zIndex: 1 }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))', gap: 60, alignItems: 'center' }}>

          {/* Left */}
          <div style={{ animation: 'fadeUp 0.8s ease both' }}>
            <div style={{ fontFamily: 'Courier New,monospace', fontSize: 12, letterSpacing: '0.2em', color: '#7c6cfc', marginBottom: 20, opacity: 0.8 }}>
              &gt; Hello, world — I&apos;m
            </div>

            <h1 style={{ fontSize: 'clamp(3.2rem,7vw,6rem)', fontWeight: 800, lineHeight: 1.0, letterSpacing: '-0.03em', marginBottom: 16 }}>
              Adhithyan
              <br />
              <span style={{ WebkitTextStroke: '1.5px #7c6cfc', color: 'transparent' }}>Nair</span>
            </h1>

            <div style={{ fontFamily: 'Courier New,monospace', fontSize: 'clamp(0.8rem,1.8vw,1rem)', color: '#64648a', minHeight: '1.6em', marginBottom: 28 }}>
              <span style={{ color: '#3de097' }}># </span>
              {text}
              <span style={{ animation: 'blink 1s step-end infinite', color: '#7c6cfc' }}>|</span>
            </div>

            <p style={{ color: '#64648a', lineHeight: 1.85, fontSize: '0.95rem', maxWidth: 460, marginBottom: 40 }}>
              B.Tech IT student who believes in understanding systems from the ground up — not just shipping
              features, but grasping <em style={{ color: '#e2e2f0', fontStyle: 'normal' }}>why things work</em>,
              how they fail, and what makes them scale.
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14 }}>
              {[
                { label: 'View Projects →', href: '#projects', primary: true  },
                { label: 'Contact me',      href: '#contact',  primary: false },
              ].map((b, i) => (
                <a key={i} href={b.href}
                  style={{
                    fontFamily: 'Courier New,monospace', fontSize: 13, letterSpacing: '0.04em',
                    padding: '12px 28px', borderRadius: 2, textDecoration: 'none', transition: 'all 0.25s',
                    background: b.primary ? '#7c6cfc' : 'transparent',
                    color:      b.primary ? '#fff'    : '#64648a',
                    border: b.primary ? 'none' : '1px solid #1c1c35',
                    boxShadow: b.primary ? '0 0 28px rgba(124,108,252,0.35)' : 'none',
                  }}
                  onMouseEnter={e => { const el = e.currentTarget as HTMLAnchorElement; el.style.transform = 'translateY(-3px)'; if (!b.primary) { el.style.borderColor = '#7c6cfc'; el.style.color = '#7c6cfc'; } else { el.style.boxShadow = '0 8px 32px rgba(124,108,252,0.5)'; } }}
                  onMouseLeave={e => { const el = e.currentTarget as HTMLAnchorElement; el.style.transform = 'translateY(0)'; if (!b.primary) { el.style.borderColor = '#1c1c35'; el.style.color = '#64648a'; } else { el.style.boxShadow = '0 0 28px rgba(124,108,252,0.35)'; } }}>
                  {b.label}
                </a>
              ))}
            </div>
          </div>

          {/* Right — terminal */}
          <div style={{ animation: 'fadeUp 0.8s 0.3s ease both, float 4s 1s ease-in-out infinite' }}>
            <div style={{
              background: '#0c0c1a',
              border: '1px solid #1c1c35',
              borderRadius: 6,
              overflow: 'hidden',
              boxShadow: '0 24px 80px rgba(0,0,0,0.6), 0 0 0 1px rgba(124,108,252,0.1)',
              position: 'relative',
            }}>
              {/* Corner decorations */}
              {[['top:0;left:0;borderTop:2px solid #7c6cfc;borderLeft:2px solid #7c6cfc','12px 0 0 12px'],
                ['bottom:0;right:0;borderBottom:2px solid #7c6cfc;borderRight:2px solid #7c6cfc','0 12px 12px 0']
              ].map(([s, rad], i) => (
                <span key={i} style={{ position: 'absolute', width: 14, height: 14, ...Object.fromEntries((s as string).split(';').map(p => p.split(':'))) }} />
              ))}

              {/* Title bar */}
              <div style={{ padding: '12px 18px', borderBottom: '1px solid #1c1c35', display: 'flex', alignItems: 'center', gap: 8, background: '#10101f' }}>
                {['#ff5f57','#febc2e','#28c840'].map((c, i) => (
                  <div key={i} style={{ width: 11, height: 11, borderRadius: '50%', background: c }} />
                ))}
                <span style={{ marginLeft: 10, fontFamily: 'Courier New,monospace', fontSize: 11, color: '#32324a' }}>~/adhithyan/workflow.sh</span>
              </div>

              {/* Terminal body */}
              <div style={{ padding: '20px 22px', fontFamily: 'Courier New,monospace', fontSize: 13, lineHeight: 2.1 }}>
                {termLines.map((l, i) => (
                  <div key={i} style={{ display: 'flex', gap: 8 }}>
                    <span style={{ color: '#7c6cfc', opacity: 0.5 }}>{l.p}</span>
                    <span style={{ color: l.c }}>{l.cmd}</span>
                  </div>
                ))}
                <div style={{ marginTop: 8, display: 'flex', gap: 8, color: '#64648a' }}>
                  <span style={{ color: '#7c6cfc', opacity: 0.5 }}>$</span>
                  <span style={{ animation: 'blink 1s step-end infinite', color: '#7c6cfc' }}>█</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll cue */}
        <div style={{ position: 'absolute', bottom: 32, left: '50%', transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, animation: 'fadeUp 1s 1.2s ease both' }}>
          <span style={{ fontFamily: 'Courier New,monospace', fontSize: 10, letterSpacing: '0.25em', color: '#32324a' }}>SCROLL</span>
          <div style={{ width: 1, height: 40, background: 'linear-gradient(to bottom, #7c6cfc, transparent)' }} />
        </div>
      </div>
    </section>
  );
}