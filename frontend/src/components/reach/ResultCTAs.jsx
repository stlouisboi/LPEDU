import { Link } from '../../compat/Link';

const actions = {
  GO: { href: '/products/new-entrant-packet', label: 'View the New Entrant Packet' },
  WAIT: { href: '/knowledge-center/new-entrant-safety-audit-checklist', label: 'Review the free audit checklist' },
  'NO-GO': { href: '/knowledge-center', label: 'Start with the free guides' },
};

export default function ResultCTAs({ result }) {
  const action = actions[result];
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center' }}>
      <Link to={action.href} data-testid="reach-next-step" style={{ display: 'inline-flex', alignItems: 'center', minHeight: 48, background: '#C8A96E', color: '#1C2B3A', padding: '.65rem 1rem', fontWeight: 700 }}>
        {action.label} →
      </Link>
      <button type="button" onClick={() => window.location.reload()} style={{ minHeight: 48, padding: '.65rem 1rem', border: '1px solid #C8A96E', color: '#FAF8F4', background: 'transparent' }}>Retake the check</button>
    </div>
  );
}
