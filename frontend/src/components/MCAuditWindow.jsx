const official = 'https://www.fmcsa.dot.gov/safety/new-entrant-safety-assurance-program';

export default function MCAuditWindow() {
  return (
    <section aria-labelledby="new-entrant-timing" style={{ background: '#F5F2EC', color: '#1C2B3A', padding: '1.5rem', border: '1px solid #DAD6CE', maxWidth: 1100, margin: '1.5rem auto' }}>
      <h2 id="new-entrant-timing" style={{ fontSize: '1.5rem', fontWeight: 700 }}>When should you prepare for your safety audit?</h2>
      <p style={{ margin: '.75rem 0', lineHeight: 1.65 }}>FMCSA describes an 18-month New Entrant monitoring period and a safety audit within 12 months after beginning operations. Those are different timelines. Don’t wait for an estimated date to organize your records.</p>
      <p style={{ margin: '.75rem 0', lineHeight: 1.65 }}>Follow the dates and instructions in any agency notice. This page does not calculate your personal deadline.</p>
      <a style={{ textDecoration: 'underline' }} href={official}>Read FMCSA’s New Entrant program guidance →</a>
    </section>
  );
}
