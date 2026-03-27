'use client';

const LINKS = [
  { label: 'Email',    value: 'adhithyanvijaykumar@gmail.com',  href: 'mailto:adhithyanvijaykumar@gmail.com', icon: '✉', color: '#fc6c8f' },
  { label: 'GitHub',   value: 'Nair-Adhithyan-Vijaykumar',       href: 'https://github.com/Nair-Adhithyan-Vijaykumar', icon: '⌥', color: '#e2e2f0' },
  { label: 'LinkedIn', value: 'adhithyan-nair',                  href: 'https://www.linkedin.com/in/adhithyan-nair', icon: '◈', color: '#0a66c2' },
  { label: 'LeetCode', value: 'Adhithyan__009',                  href: 'https://leetcode.com/Adhithyan__009', icon: '⬡', color: '#ffa116' },
];

export default function Contact() {
  return (
    <section id="contact" style={{ padding: '120px 0', position: 'relative', background: '#07070f' }}>
      <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(#1c1c35 1px,transparent 1px),linear-gradient(90deg,#1c1c35 1px,transparent 1px)', backgroundSize: '60px 60px', opacity: 0.2, pointerEvents: 'none' }} />
      <span style={{ position: 'absolute', top: 40, right: 24, fontFamily: 'Courier New,monospace', fontSize: 11, color: '#32324a', letterSpacing: '0.2em', zIndex: 1 }}>[ 005 / CONTACT ]</span>

      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 24px', position: 'relative', zIndex: 1 }}>
        {/* Header */}
        <div style={{ maxWidth: 560, marginBottom: 64 }}>
          <div style={{ fontFamily: 'Courier New,monospace', fontSize: 11, letterSpacing: '0.22em', color: '#7c6cfc', textTransform: 'uppercase', marginBottom: 14 }}>Get in touch</div>
          <h2 style={{ fontSize: 'clamp(2rem,4vw,3.2rem)', fontWeight: 800, letterSpacing: '-0.025em', lineHeight: 1.15, marginBottom: 20 }}>
            Let&apos;s build something<br /><span style={{ color: '#7c6cfc' }}>worthwhile.</span>
          </h2>
          <p style={{ color: '#64648a', lineHeight: 1.85, fontSize: '0.93rem' }}>
            Whether you want to discuss a concept, collaborate on a project, or just talk tech — I&apos;m open to it.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: 48, alignItems: 'start' }}>
          {/* Links */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {LINKS.map((l, i) => (
              <a key={i} href={l.href} target={l.href.startsWith('mailto') ? undefined : '_blank'} rel="noreferrer"
                style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '18px 20px', background: '#10101f', border: '1px solid #1c1c35', borderRadius: 4, textDecoration: 'none', transition: 'all 0.25s' }}
                onMouseEnter={e => { const el = e.currentTarget as HTMLAnchorElement; el.style.borderColor = l.color; el.style.transform = 'translateX(6px)'; el.style.boxShadow = `0 0 24px ${l.color}18`; }}
                onMouseLeave={e => { const el = e.currentTarget as HTMLAnchorElement; el.style.borderColor = '#1c1c35'; el.style.transform = 'translateX(0)'; el.style.boxShadow = 'none'; }}>
                <span style={{ color: l.color, fontSize: '1.1rem', width: 24, textAlign: 'center', flexShrink: 0 }}>{l.icon}</span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontFamily: 'Courier New,monospace', fontSize: 10, color: '#32324a', letterSpacing: '0.15em', marginBottom: 4 }}>{l.label}</div>
                  <div style={{ fontSize: '0.85rem', color: '#e2e2f0', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{l.value}</div>
                </div>
                <span style={{ color: '#32324a', flexShrink: 0 }}>↗</span>
              </a>
            ))}
          </div>

          {/* Availability card */}
          <div style={{ background: '#10101f', border: '1px solid #1c1c35', borderRadius: 4, padding: '32px 28px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 28, paddingBottom: 22, borderBottom: '1px solid #1c1c35' }}>
              <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#3de097', animation: 'pulse-dot 2s ease-in-out infinite' }} />
              <span style={{ fontFamily: 'Courier New,monospace', fontSize: 12, color: '#3de097', letterSpacing: '0.1em' }}>Currently available</span>
            </div>

            <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: 14 }}>Open to opportunities</h3>
            <p style={{ color: '#64648a', fontSize: '0.86rem', lineHeight: 1.8, marginBottom: 28 }}>
              Internships, collaborations, open-source contributions, and interesting conversations about systems, code, or ideas.
            </p>

            <a href="mailto:adhithyanvijaykumar@gmail.com"
              style={{ display: 'inline-block', fontFamily: 'Courier New,monospace', fontSize: 12, letterSpacing: '0.04em', padding: '13px 28px', background: '#7c6cfc', color: '#fff', borderRadius: 2, textDecoration: 'none', transition: 'all 0.25s', boxShadow: '0 0 24px rgba(124,108,252,0.3)' }}
              onMouseEnter={e => { const el = e.currentTarget as HTMLAnchorElement; el.style.transform = 'translateY(-2px)'; el.style.boxShadow = '0 10px 32px rgba(124,108,252,0.5)'; }}
              onMouseLeave={e => { const el = e.currentTarget as HTMLAnchorElement; el.style.transform = 'translateY(0)'; el.style.boxShadow = '0 0 24px rgba(124,108,252,0.3)'; }}>
              Send a message →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}