# qr.smarterbot.store

Web onboarding para conectar WhatsApp a SmarterOS.

## Rol del producto

- autenticar usuario
- crear o cargar tenant
- pedir sesión a WAHA vía backend
- mostrar QR en vivo
- reflejar estado de conexión
- desbloquear CRM/dashboard cuando WAHA emite `CONNECTED`

## Importante

La web no abre la cámara para autenticar WhatsApp.

La cámara que escanea el QR es la de la app oficial de WhatsApp del usuario.

## Variables

Revisar `.env.example`.

## Desarrollo

```bash
pnpm install
pnpm dev
```
