'use client';

const PROJECTS = [
  {
    id: '01', accent: '#7c6cfc', status: 'Active',
    title: 'DSA Tracker',
    desc:  'A personal system to track LeetCode progress, categorize problems by pattern, and measure consistency — built to reinforce deep understanding, not just completion.',
    tags: ['Python', 'MongoDB', 'Automation'],
    link: 'https://github.com/Nair-Adhithyan-Vijaykumar',
  },
  {
    id: '02', accent: '#3de097', status: 'Built',
    title: 'System Monitor CLI',
    desc:  'A lightweight command-line tool to monitor system resources in real-time — CPU, memory, disk — with configurable alerts and log output.',
    tags: ['Python', 'Linux', 'CLI'],
    link: 'https://github.com/Nair-Adhithyan-Vijaykumar',
  },
  {
    id: '03', accent: '#fc6c8f', status: 'Built',
    title: 'Django REST API',
    desc:  'A scalable RESTful API backend with JWT authentication, role-based access control, and MySQL integration — architected with clean separation of concerns.',
    tags: ['Django', 'MySQL', 'REST', 'JWT'],
    link: 'https://github.com/Nair-Adhithyan-Vijaykumar',
  },
  {
    id: '04', accent: '#f7df1e', status: 'Ongoing',
    title: 'Automation Scripts',
    desc:  'A collection of purposeful automation tools — file organizers, data processors, and task schedulers — that solve real, recurring problems.',
    tags: ['Python', 'Shell', 'Automation'],
    link: 'https://github.com/Nair-Adhithyan-Vijaykumar',
  },
];

export default function Projects() {
  return (
    <section id="projects" style={{ background: '#0c0c1a', padding: '120px 0', position: 'relative' }}>
      <span style={{ position: 'absolute', top: 40, right: 24, fontFamily: 'Courier New,monospace', fontSize: 11, color: '#32324a', letterSpacing: '0.2em' }}>[ 004 / PROJECTS ]</span>

      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 24px' }}>
        {/* Header */}
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', justifyContent: 'space-between', gap: 16, marginBottom: 56 }}>
          <div>
            <div style={{ fontFamily: 'Courier New,monospace', fontSize: 11, letterSpacing: '0.22em', color: '#7c6cfc', textTransform: 'uppercase', marginBottom: 14 }}>Projects</div>
            <h2 style={{ fontSize: 'clamp(2rem,4vw,3.2rem)', fontWeight: 800, letterSpacing: '-0.025em', lineHeight: 1.15 }}>
              Things I&apos;ve <span style={{ color: '#7c6cfc' }}>built.</span>
            </h2>
          </div>
          <a href="https://github.com/Nair-Adhithyan-Vijaykumar" target="_blank" rel="noreferrer"
            style={{ fontFamily: 'Courier New,monospace', fontSize: 12, color: '#7c6cfc', textDecoration: 'underline', textUnderlineOffset: 4 }}>
            View all on GitHub →
          </a>
        </div>

        {/* Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))', gap: 20 }}>
          {PROJECTS.map(p => (
            <div key={p.id}
              style={{ background: '#10101f', border: '1px solid #1c1c35', borderRadius: 4, padding: '28px 26px', display: 'flex', flexDirection: 'column', transition: 'all 0.3s', cursor: 'default', position: 'relative', overflow: 'hidden' }}
              onMouseEnter={e => { const el = e.currentTarget as HTMLDivElement; el.style.borderColor = p.accent; el.style.transform = 'translateY(-5px)'; el.style.boxShadow = `0 16px 48px ${p.accent}15`; }}
              onMouseLeave={e => { const el = e.currentTarget as HTMLDivElement; el.style.borderColor = '#1c1c35'; el.style.transform = 'translateY(0)'; el.style.boxShadow = 'none'; }}>

              {/* Top accent line on hover is handled by border */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
                <div>
                  <span style={{ fontFamily: 'Courier New,monospace', fontSize: 10, color: p.accent, opacity: 0.6, display: 'block', marginBottom: 6 }}>{p.id}</span>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: 700 }}>{p.title}</h3>
                </div>
                <span style={{ fontFamily: 'Courier New,monospace', fontSize: 10, color: p.accent, border: `1px solid ${p.accent}40`, padding: '4px 8px', borderRadius: 2, flexShrink: 0 }}>{p.status}</span>
              </div>

              <p style={{ color: '#64648a', fontSize: '0.86rem', lineHeight: 1.8, flex: 1, marginBottom: 22 }}>{p.desc}</p>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {p.tags.map((t, i) => (
                    <span key={i} style={{ fontFamily: 'Courier New,monospace', fontSize: 10, padding: '3px 10px', border: '1px solid #1c1c35', borderRadius: 2, color: '#64648a', background: '#07070f' }}>{t}</span>
                  ))}
                </div>
                <a href={p.link} target="_blank" rel="noreferrer"
                  style={{ fontFamily: 'Courier New,monospace', fontSize: 11, color: p.accent, textDecoration: 'none', opacity: 0.7, transition: 'opacity 0.2s' }}
                  onMouseEnter={e => (e.currentTarget.style.opacity = '1')}
                  onMouseLeave={e => (e.currentTarget.style.opacity = '0.7')}>
                  GitHub ↗
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}