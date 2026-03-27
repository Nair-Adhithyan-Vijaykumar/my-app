export default function Footer() {
  return (
    <footer style={{ background: '#07070f', borderTop: '1px solid #1c1c35', padding: '28px 24px' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
        <span style={{ fontFamily: 'Courier New,monospace', fontSize: 12, color: '#32324a' }}>
          <span style={{ color: '#7c6cfc' }}>~/</span>adhithyan — built with Next.js & Tailwind
        </span>
        <span style={{ fontFamily: 'Courier New,monospace', fontSize: 11, color: '#32324a' }}>
          © {new Date().getFullYear()} · <span style={{ color: '#3de097' }}>Depth over Speed</span>
        </span>
      </div>
    </footer>
  );
}