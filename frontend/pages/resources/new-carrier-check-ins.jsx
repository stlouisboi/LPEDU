import Head from 'next/head';
import Link from 'next/link';
import SiteHeader from '../../src/components/home/SiteHeader';
import SiteFooter from '../../src/components/home/SiteFooter';

const reviews = [
  {
    title: 'Day 30: Find your records',
    items: [
      'Pick one record that applies to your operation: a driver file, a vehicle maintenance record, or an hours-of-service record.',
      'Write down where you keep it and who is responsible for it.',
      'If it is missing or out of date, name the next action and set a target date.',
    ],
  },
  {
    title: 'Day 60: See what changed',
    items: [
      'Return to the action you wrote down at Day 30. Check that it was completed and record what shows that.',
      'Pick another applicable record and check whether you could find it when needed.',
      'Write down what still needs work, who will handle it, and when you will check again.',
    ],
  },
];

export default function CarrierCheckIns() {
  return (
    <div style={{ background: '#FAF8F4', color: '#1C2B3A' }}>
      <Head>
        <title>Free Day 30 and Day 60 Carrier Check-Ins | LaunchPath</title>
        <meta name="description" content="Two self-guided check-ins to help new motor carriers find their records, address one gap, and check their progress." />
      </Head>
      <SiteHeader />
      <main style={{ maxWidth: 740, padding: '3rem 1.25rem', margin: 'auto', lineHeight: 1.65 }}>
        <h1 style={{ fontFamily: 'Newsreader, Georgia, serif', fontSize: 'clamp(2rem, 6vw, 3.5rem)', lineHeight: 1.1 }}>Your first two carrier check-ins</h1>
        <p style={{ marginTop: '1rem' }}>Use a notebook or a file you control. You don’t need an account and you don’t send LaunchPath any records. If you’re already operating, start today rather than waiting for a milestone.</p>
        {reviews.map(({title, items}) => (
          <section key={title} style={{ marginTop: '2rem', borderTop: '1px solid #DAD6CE', paddingTop: '1.3rem' }}>
            <h2 style={{ fontSize: '1.4rem', fontWeight: 700 }}>{title}</h2>
            <ol style={{ listStyleType: 'decimal', paddingLeft: '1.4rem', marginTop: '.65rem' }}>
              {items.map(item => <li key={item} style={{ marginBottom: '.45rem' }}>{item}</li>)}
            </ol>
          </section>
        ))}
        <p style={{ margin: '2rem 0 1rem' }}><strong>These are planning milestones, not FMCSA deadlines.</strong> Follow any instructions or deadlines sent to your operation.</p>
        <p><Link style={{ textDecoration: 'underline' }} href="/products/new-entrant-packet">See the New Entrant Packet</Link> · <Link style={{ textDecoration: 'underline' }} href="/knowledge-center">Browse free guides</Link></p>
      </main>
      <SiteFooter />
    </div>
  );
}
