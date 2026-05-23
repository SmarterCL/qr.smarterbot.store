import Link from 'next/link';
import { ArrowRight, CheckCircle2, QrCode, Smartphone, Workflow } from 'lucide-react';

const capabilities = [
  {
    icon: <QrCode size={24} />,
    title: 'Renderiza el QR de WAHA',
    description:
      'La web no abre la cámara ni autentica WhatsApp. Consume la sesión expuesta por la API y muestra el QR.',
  },
  {
    icon: <Smartphone size={24} />,
    title: 'Pensado para APK y web',
    description:
      'El mismo contrato sirve para web onboarding y para una pantalla equivalente dentro de la app Android.',
  },
  {
    icon: <Workflow size={24} />,
    title: 'Desbloquea CRM y automatizaciones',
    description:
      'Cuando WAHA emite CONNECTED, el backend habilita inbox, métricas y workflows del tenant.',
  },
];

const flow = [
  'Login Google',
  'Crear tenant',
  'Solicitar sesión WAHA',
  'Mostrar QR en vivo',
  'Escaneo con WhatsApp oficial',
  'CONNECTED + activación de CRM',
];

export default function HomePage() {
  return (
    <main>
      <section className="hero">
        <div className="shell hero__grid">
          <div>
            <span className="eyebrow">qr.smarterbot.store · Onboarding WAHA</span>
            <h1>Conecta WhatsApp sin exponer la infraestructura.</h1>
            <p>
              QR SmarterOS es la capa de onboarding. El usuario inicia sesión, crea su workspace y
              ve el QR generado por WAHA para enlazar su número de WhatsApp al CRM comercial.
            </p>
            <div className="hero-actions">
              <Link href="/connect" className="button button--primary">
                Ir a conectar
                <ArrowRight size={16} />
              </Link>
              <Link href="https://smarterbot.store" className="button button--secondary">
                Ver sitio principal
              </Link>
            </div>
            <div className="proof-list">
              {flow.map((item) => (
                <div key={item} className="proof-item">
                  <CheckCircle2 size={18} color="#0e8f55" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="panel">
            <div className="window-top">
              <span />
              <span />
              <span />
            </div>
            <div className="qr-frame">
              <div className="qr-code" />
              <div className="qr-badge">Esperando sesión WAHA del tenant</div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <h2 className="section-title">Qué hace este producto y qué no hace</h2>
          <p className="section-copy">
            La pantalla QR no reemplaza a WhatsApp. Su trabajo es pedir una sesión al backend,
            mostrar el estado y visualizar el QR que luego el cliente escanea desde la app oficial
            de WhatsApp.
          </p>
          <div className="section-grid">
            {capabilities.map((item) => (
              <article key={item.title} className="card">
                {item.icon}
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
