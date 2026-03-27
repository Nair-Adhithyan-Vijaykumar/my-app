'use client';
import { useEffect, useRef, useState } from 'react';

const LANGS = [
  { name: 'Python',      pct: 85, color: '#7c6cfc' },
  { name: 'C / C++',    pct: 78, color: '#3de097' },
  { name: 'Java',       pct: 70, color: '#fc6c8f' },
  { name: 'JavaScript', pct: 74, color: '#f7df1e' },
  { name: 'HTML / CSS', pct: 82, color: '#e44d26' },
  { name: 'SQL',        pct: 68, color: '#00aff0' },
];

const TOOLS = [
  { l: 'Django',  c: '#3de097' }, { l: 'Node.js', c: '#3de097' },
  { l: 'MySQL',   c: '#00aff0' }, { l: 'MongoDB', c: '#3de097' },
  { l: 'Git',     c: '#fc6c8f' }, { l: 'GitHub',  c: '#e2e2f0' },
  { l: 'Linux',   c: '#fcc624' }, { l: 'VS Code', c: '#007acc' },
];

const FOCUS = ['DSA & Algorithms','System Design','Clean Code','Automation','Problem Solving','LeetCode'];

export default function Skills() {
  const ref = useRef<HTMLElement>(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setOn(true); }, { threshold: 0.15 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="skills" ref={ref} style={{ padding: '120px 0', position: 'relative', background: '#07070f' }}>
      {/* Grid overlay */}
      <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(#1c1c35 1px,transparent 1px),linear-gradient(90deg,#1c1c35 1px,transparent 1px)', backgroundSize: '60px 60px', opacity: 0.2, pointerEvents: 'none' }} />
      <span style={{ position: 'absolute', top: 40, right: 24, fontFamily: 'Courier New,monospace', fontSize: 11, color: '#32324a', letterSpacing: '0.2em', zIndex: 1 }}>[ 003 / SKILLS ]</span>

      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 24px', position: 'relative', zIndex: 1 }}>
        <div style={{ marginBottom: 64 }}>
          <div style={{ fontFamily: 'Courier New,monospace', fontSize: 11, letterSpacing: '0.22em', color: '#7c6cfc', textTransform: 'uppercase', marginBottom: 14 }}>Tech Stack</div>
          <h2 style={{ fontSize: 'clamp(2rem,4vw,3.2rem)', fontWeight: 800, letterSpacing: '-0.025em', lineHeight: 1.15 }}>
            Tools I build<br /><span style={{ color: '#7c6cfc' }}>systems with.</span>
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))', gap: 64 }}>
          {/* Bars */}
          <div>
            <div style={{ fontFamily: 'Courier New,monospace', fontSize: 10, letterSpacing: '0.18em', color: '#7c6cfc', textTransform: 'uppercase', marginBottom: 28 }}>Languages</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
              {LANGS.map((s, i) => (
                <div key={i}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 7 }}>
                    <span style={{ fontFamily: 'Courier New,monospace', fontSize: 12, color: '#e2e2f0' }}>{s.name}</span>
                    <span style={{ fontFamily: 'Courier New,monospace', fontSize: 12, color: '#64648a' }}>{s.pct}%</span>
                  </div>
                  <div style={{ height: 4, background: '#1c1c35', borderRadius: 2 }}>
                    <div style={{
                      height: '100%', borderRadius: 2,
                      width: on ? `${s.pct}%` : '0%',
                      background: s.color,
                      boxShadow: `0 0 10px ${s.color}60`,
                      transition: `width 1.1s ${0.08 * i}s cubic-bezier(0.4,0,0.2,1)`,
                    }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right */}
          <div>
            {/* Tools */}
            <div style={{ marginBottom: 36 }}>
              <div style={{ fontFamily: 'Courier New,monospace', fontSize: 10, letterSpacing: '0.18em', color: '#7c6cfc', textTransform: 'uppercase', marginBottom: 20 }}>Frameworks & Tools</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                {TOOLS.map((t, i) => (
                  <div key={i} style={{ fontFamily: 'Courier New,monospace', fontSize: 12, padding: '7px 14px', border: '1px solid #1c1c35', borderRadius: 2, color: t.c, background: '#10101f', transition: 'all 0.2s', cursor: 'default' }}
                    onMouseEnter={e => { const el = e.currentTarget as HTMLDivElement; el.style.borderColor = t.c; el.style.boxShadow = `0 0 14px ${t.c}30`; }}
                    onMouseLeave={e => { const el = e.currentTarget as HTMLDivElement; el.style.borderColor = '#1c1c35'; el.style.boxShadow = 'none'; }}>
                    {t.l}
                  </div>
                ))}
              </div>
            </div>

            {/* Focus */}
            <div>
              <div style={{ fontFamily: 'Courier New,monospace', fontSize: 10, letterSpacing: '0.18em', color: '#7c6cfc', textTransform: 'uppercase', marginBottom: 20 }}>Current Focus</div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                {FOCUS.map((f, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '12px 14px', border: '1px solid #1c1c35', borderRadius: 2, background: '#10101f', fontSize: '0.82rem', color: '#64648a', transition: 'all 0.2s', cursor: 'default' }}
                    onMouseEnter={e => { const el = e.currentTarget as HTMLDivElement; el.style.borderColor = '#7c6cfc'; el.style.color = '#e2e2f0'; }}
                    onMouseLeave={e => { const el = e.currentTarget as HTMLDivElement; el.style.borderColor = '#1c1c35'; el.style.color = '#64648a'; }}>
                    <span style={{ color: '#7c6cfc', fontSize: 10 }}>◈</span>{f}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}