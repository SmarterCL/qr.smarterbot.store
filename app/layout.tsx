import type { Metadata } from 'next';
import Link from 'next/link';
import { Activity, ArrowRight, QrCode, ShieldCheck } from 'lucide-react';
import './globals.css';

export const metadata: Metadata = {
  title: 'QR SmarterOS',
  description: 'Onboarding QR para conectar WhatsApp con SmarterOS.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>
        <header className="site-header">
          <div className="shell site-header__row">
            <Link href="/" className="brand">
              <span className="brand__mark">
                <QrCode size={18} />
              </span>
              <span>QR SmarterOS</span>
            </Link>
            <nav className="nav-links">
              <Link href="/connect" className="nav-link">
                Conectar
              </Link>
              <Link href="/dashboard" className="nav-link">
                Estado
              </Link>
              <Link href="/health" className="nav-link">
                Health
              </Link>
            </nav>
            <div className="actions">
              <Link href="https://smarterbot.store" className="ghost-link">
                Volver al sitio
              </Link>
              <Link href="/connect" className="button button--primary">
                Abrir QR
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </header>
        {children}
        <footer className="site-footer">
          <div className="shell site-footer__row">
            <div className="site-footer__copy">
              QR onboarding para WAHA. El QR lo muestra SmarterOS y lo escanea la app oficial de
              WhatsApp.
            </div>
            <div className="actions">
              <span className="hero-note">
                <ShieldCheck size={16} />
                Flujo multi-tenant listo para APK y web
              </span>
              <span className="hero-note">
                <Activity size={16} />
                Backend compartido con `api.smarterbot.cl`
              </span>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
