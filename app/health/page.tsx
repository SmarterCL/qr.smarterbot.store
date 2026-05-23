const items = [
  ['frontend', 'healthy'],
  ['api', 'healthy'],
  ['waha', 'healthy'],
  ['chatwoot', 'pending'],
  ['n8n', 'pending'],
];

export default function HealthPage() {
  return (
    <main className="section">
      <div className="shell">
        <span className="eyebrow">Health contract</span>
        <h1 className="section-title">Dependencias observables del onboarding QR</h1>
        <div className="journey-grid">
          {items.map(([service, status]) => (
            <article key={service} className="timeline-item">
              <div className="timeline-item__step">{service}</div>
              <h3>{status}</h3>
              <p>Esta vista debe conectarse luego al health API real del stack `smarteros-v1`.</p>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
