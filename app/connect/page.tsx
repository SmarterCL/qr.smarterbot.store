'use client';

import Link from 'next/link';
import { useMemo } from 'react';
import { CheckCircle2, Clock3, QrCode, RefreshCw, Smartphone, Unplug } from 'lucide-react';

const sessionLogs = [
  ['Tenant', 'workspace-smarter-demo'],
  ['Estado actual', 'QR_READY'],
  ['Último heartbeat', 'hace 8 segundos'],
  ['Webhook WAHA', 'esperando CONNECTED'],
];

export default function ConnectPage() {
  const qrEndpoint = useMemo(() => {
    const apiBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL ?? 'https://api.smarterbot.cl';
    return `${apiBaseUrl}/api/v1/waha/qr/{tenant_id}`;
  }, []);

  return (
    <main className="connect-layout">
      <div className="shell connect-grid">
        <section className="panel">
          <span className="eyebrow">Estado de conexión</span>
          <h1 className="section-title">QR listo para enlazar WhatsApp</h1>
          <p className="section-copy">
            Esta vista representa la pantalla que consumirán tanto la web como la APK. El QR viene
            desde WAHA vía backend, nunca desde el frontend directo.
          </p>

          <div className="connect-meta">
            <div className="meta-box">
              <span className="status-pill status-pill--ok">
                <QrCode size={16} />
                QR_READY
              </span>
              <strong>Session `tenant_id` creada</strong>
            </div>
            <div className="meta-box">
              <span className="status-pill status-pill--warn">
                <Clock3 size={16} />
                SCANNING pendiente
              </span>
              <strong>A la espera del escaneo desde WhatsApp</strong>
            </div>
            <div className="meta-box">
              <span className="status-pill status-pill--muted">
                <Smartphone size={16} />
                Número conectado
              </span>
              <strong>Sin número enlazado aún</strong>
            </div>
            <div className="meta-box">
              <span className="status-pill status-pill--muted">
                <CheckCircle2 size={16} />
                API endpoint
              </span>
              <strong>{qrEndpoint}</strong>
            </div>
          </div>

          <div className="connect-actions">
            <button className="button button--primary" type="button">
              <RefreshCw size={16} />
              Reconectar
            </button>
            <button className="button button--secondary" type="button">
              <Unplug size={16} />
              Desconectar sesión
            </button>
            <Link href="/dashboard" className="button button--secondary">
              Ver dashboard
            </Link>
          </div>

          <div className="connect-logs">
            {sessionLogs.map(([label, value]) => (
              <div key={label} className="log-line">
                <span>{label}</span>
                <strong>{value}</strong>
              </div>
            ))}
          </div>
        </section>

        <aside className="panel">
          <div className="window-top">
            <span />
            <span />
            <span />
          </div>
          <div className="qr-frame">
            <div className="qr-code" />
            <div className="qr-badge">Escanéalo con la app oficial de WhatsApp</div>
          </div>
        </aside>
      </div>
    </main>
  );
}
