import { Activity, MessageSquareShare, ShieldCheck, TimerReset } from 'lucide-react';
import type { ReactNode } from 'react';

const cards: Array<{ title: string; value: string; icon: ReactNode }> = [
  { title: 'Conversaciones activas', value: '12', icon: <MessageSquareShare size={20} /> },
  { title: 'Leads nuevos', value: '4', icon: <Activity size={20} /> },
  { title: 'SLA premium', value: '91%', icon: <ShieldCheck size={20} /> },
  { title: 'Última reconexión', value: 'hace 2 h', icon: <TimerReset size={20} /> },
];

export default function DashboardPage() {
  return (
    <main className="section">
      <div className="shell">
        <span className="eyebrow">Workspace preview</span>
        <h1 className="section-title">Dashboard comercial desbloqueado</h1>
        <p className="section-copy">
          Una vez que WAHA pasa a CONNECTED, este es el tipo de estado que el tenant debe poder ver
          desde la web o la APK.
        </p>

        <div className="state-grid">
          {cards.map((card) => (
            <article key={card.title} className="status-card">
              {card.icon}
              <h3>{card.title}</h3>
              <p>{card.value}</p>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
