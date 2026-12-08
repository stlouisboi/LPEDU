import { Link } from '../../compat/Link';
import AnnouncementBar from './AnnouncementBar';
import SiteHeader from './SiteHeader';
import SiteFooter from './SiteFooter';

const steps = [
  { title: 'Find your first gap', body: 'Answer a few questions about your operation and get an on-screen breakdown. No email required for your result.', href: '/reach-diagnostic', label: 'Take the free readiness check' },
  { title: 'Put your records in order', body: 'The New Entrant Compliance Packet includes a pre-launch checklist, an audit prep index, and a folder map you can use at your own pace.', href: '/products/new-entrant-packet', label: 'See what’s in the packet' },
  { title: 'Learn what applies to you', body: 'Use our free guides to look up a specific question before you buy anything. Start with the record or deadline you’re trying to understand.', href: '/knowledge-center', label: 'Browse the free guides' },
];

export default function SelfGuidedStart({ formerBriefing = false }) {
  return (
    <div className="lp-home" style={{ background: '#FAF8F4', color: '#1C2B3A' }}>
      <AnnouncementBar />
      <SiteHeader activePath={formerBriefing ? '/ground-0-briefing' : '/'} />
      <main id="main-content">
        <section className="lp-start-hero">
          <div className="lp-start-wrap">
            <p className="lp-start-kicker">For owner-operators and small motor carriers</p>
            <h1>{formerBriefing ? 'Start getting your carrier records in order.' : 'Know what to fix before your first safety audit.'}</h1>
            <p className="lp-start-lead">{formerBriefing
              ? 'If you came here for a Ground Zero briefing, new one-on-one bookings are paused. You can still use the free readiness check and work through the resources on your own.'
              : 'LaunchPath helps you find gaps, organize your records, and prepare for your New Entrant Safety Audit. Start free. Work at your own pace. No call required.'}</p>
            <div className="lp-start-actions">
              <Link to="/reach-diagnostic" className="lp-start-primary">Check My Compliance Readiness</Link>
              <Link to="/products/new-entrant-packet" className="lp-start-secondary">View the New Entrant Packet</Link>
            </div>
          </div>
        </section>
        <div className="lp-start-wrap lp-start-content">
          <section aria-labelledby="start-steps">
            <h2 id="start-steps">Three ways to get started</h2>
            <div className="lp-start-grid">
              {steps.map(({title, body, href, label}, i) => (
                <article key={href}>
                  <p className="lp-start-kicker">0{i + 1}</p>
                  <h3>{title}</h3>
                  <p>{body}</p>
                  <Link to={href}>{label} →</Link>
                </article>
              ))}
            </div>
          </section>
          <section className="lp-start-notes" aria-labelledby="start-expect">
            <h2 id="start-expect">What to expect</h2>
            <p>You keep your records. The self-guided resources don’t include personal file reviews, agency filings, or live calls. A LaunchPath assessment or credential is not an FMCSA approval or a guarantee of an audit outcome.</p>
            <p>Want a routine you can follow? <Link to="/resources/new-carrier-check-ins">Use the free Day 30 and Day 60 check-ins</Link>.</p>
            <p>Already have a LaunchPath account? <Link to="/portal">Go to the member portal</Link>.</p>
          </section>
        </div>
      </main>
      <SiteFooter />
      <style jsx global>{`
        .lp-start-hero {background:#1C2B3A;color:#FAF8F4;padding:clamp(3.5rem,9vw,7rem) 0;}
        .lp-start-wrap {width:min(1120px,calc(100% - 2.5rem));margin-inline:auto;}
        .lp-start-hero h1 {font-family:Newsreader,Georgia,serif;font-size:clamp(2.6rem,7vw,5.6rem);line-height:1;max-width:16ch;margin:.55rem 0 1.1rem;}
        .lp-start-kicker {font-size:.82rem;letter-spacing:.08em;text-transform:uppercase;font-weight:700;}
        .lp-start-hero .lp-start-kicker {color:#E3C48E;}
        .lp-start-lead {max-width:61ch;font-size:clamp(1rem,2vw,1.2rem);line-height:1.65;}
        .lp-start-actions {display:flex;flex-wrap:wrap;gap:.75rem;margin-top:1.6rem;}
        .lp-start-actions a {display:inline-flex;align-items:center;justify-content:center;min-height:48px;padding:.65rem 1rem;font-weight:700;text-align:center;text-decoration:none;}
        .lp-start-primary {background:#E3C48E;color:#1C2B3A;}
        .lp-start-secondary {border:1px solid #E3C48E;color:#FAF8F4;}
        .lp-start-actions a:focus-visible {outline:2px solid #fff;outline-offset:4px;}
        .lp-start-content {padding-block:clamp(2.5rem,6vw,4.5rem);}
        .lp-start-content h2 {font-family:Newsreader,Georgia,serif;font-size:clamp(1.85rem,4vw,2.7rem);margin:0 0 1rem;}
        .lp-start-grid {display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,270px),1fr));gap:1rem;}
        .lp-start-grid article {border:1px solid #DAD6CE;padding:1.3rem;display:flex;flex-direction:column;gap:.65rem;}
        .lp-start-grid h3 {font-size:1.15rem;font-weight:700;}
        .lp-start-grid p,.lp-start-notes p {line-height:1.65;}
        .lp-start-grid a,.lp-start-notes a {text-decoration:underline;text-underline-offset:3px;font-weight:700;}
        .lp-start-grid a {margin-top:auto;padding-block:.35rem;}
        .lp-start-notes {margin-top:2.5rem;max-width:68ch;}
        .lp-start-notes p+p {margin-top:.75rem;}
      `}</style>
    </div>
  );
}
