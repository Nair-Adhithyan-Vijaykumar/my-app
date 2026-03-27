'use client';

const STATS = [
  { v: '3+', l: 'Years Learning' },
  { v: '∞',  l: 'LeetCode Grind' },
  { v: '0',  l: 'Shortcuts Taken' },
];

const CARDS = [
  { icon: '◈', title: 'Deconstruct First',    desc: 'Understand the WHY before writing line one.' },
  { icon: '◈', title: 'Build with Clarity',   desc: 'Purpose-driven code, not cargo-cult patterns.' },
  { icon: '◈', title: 'Refine Relentlessly',  desc: 'Every commit is a chance to make it better.' },
];

export default function About() {
  return (
    <section id="about" style={{ background: '#0c0c1a', padding: '120px 0', position: 'relative' }}>
      <span style={{ position: 'absolute', top: 40, right: 24, fontFamily: 'Courier New,monospace', fontSize: 11, color: '#32324a', letterSpacing: '0.2em' }}>[ 002 / ABOUT ]</span>

      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 24px' }}>
        {/* Header */}
        <div style={{ marginBottom: 64 }}>
          <div style={{ fontFamily: 'Courier New,monospace', fontSize: 11, letterSpacing: '0.22em', color: '#7c6cfc', textTransform: 'uppercase', marginBottom: 14 }}>About me</div>
          <h2 style={{ fontSize: 'clamp(2rem,4vw,3.2rem)', fontWeight: 800, letterSpacing: '-0.025em', lineHeight: 1.15 }}>
            The person behind<br /><span style={{ color: '#7c6cfc' }}>the commits.</span>
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))', gap: 56, alignItems: 'start' }}>
          {/* Left */}
          <div>
            <div style={{ color: '#64648a', lineHeight: 1.9, fontSize: '0.93rem', display: 'flex', flexDirection: 'column', gap: 20, marginBottom: 40 }}>
              <p>I&apos;m a <strong style={{ color: '#e2e2f0', fontWeight: 600 }}>B.Tech IT student</strong> who believes in understanding systems from the ground up — not just shipping features, but truly grasping why things work, how they fail, and what makes them scale.</p>
              <p>My learning philosophy: <span style={{ fontFamily: 'Courier New,monospace', fontSize: '0.82em', color: '#7c6cfc' }}>Deconstruct first. Build with clarity. Refine relentlessly.</span></p>
              <p>I don&apos;t chase shortcuts. I&apos;m building <strong style={{ color: '#e2e2f0', fontWeight: 600 }}>long-term technical depth</strong> — one concept, one system, one commit at a time.</p>
            </div>

            {/* Stats */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 12 }}>
              {STATS.map((s, i) => (
                <div key={i} style={{ background: '#10101f', border: '1px solid #1c1c35', borderRadius: 4, padding: '20px 12px', textAlign: 'center', transition: 'border-color 0.2s' }}
                  onMouseEnter={e => (e.currentTarget.style.borderColor = '#7c6cfc')}
                  onMouseLeave={e => (e.currentTarget.style.borderColor = '#1c1c35')}>
                  <div style={{ fontFamily: 'Courier New,monospace', fontSize: '1.9rem', fontWeight: 700, color: '#7c6cfc', lineHeight: 1, marginBottom: 6 }}>{s.v}</div>
                  <div style={{ fontSize: '0.68rem', color: '#64648a', letterSpacing: '0.08em' }}>{s.l}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {CARDS.map((c, i) => (
              <div key={i} style={{ background: '#10101f', border: '1px solid #1c1c35', borderRadius: 4, padding: '22px 24px', display: 'flex', gap: 18, transition: 'all 0.25s', cursor: 'default' }}
                onMouseEnter={e => { const el = e.currentTarget as HTMLDivElement; el.style.borderColor = '#7c6cfc'; el.style.transform = 'translateX(5px)'; }}
                onMouseLeave={e => { const el = e.currentTarget as HTMLDivElement; el.style.borderColor = '#1c1c35'; el.style.transform = 'translateX(0)'; }}>
                <span style={{ color: '#7c6cfc', fontSize: '1.1rem', marginTop: 1, flexShrink: 0 }}>{c.icon}</span>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.9rem', marginBottom: 5 }}>{c.title}</div>
                  <div style={{ color: '#64648a', fontSize: '0.83rem', lineHeight: 1.6 }}>{c.desc}</div>
                </div>
              </div>
            ))}

            {/* Quote */}
            <div style={{ background: '#10101f', border: '1px solid #1c1c35', borderLeft: '3px solid #7c6cfc', borderRadius: '0 4px 4px 0', padding: '22px 24px', marginTop: 4 }}>
              <p style={{ fontFamily: 'Courier New,monospace', fontSize: '0.78rem', color: '#64648a', lineHeight: 1.75, fontStyle: 'italic' }}>
                &ldquo;First, solve the problem. Then, write the code.&rdquo;
              </p>
              <p style={{ fontFamily: 'Courier New,monospace', fontSize: '0.7rem', color: '#7c6cfc', marginTop: 10 }}>— John Johnson</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}