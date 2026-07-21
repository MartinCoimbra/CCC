# CCC — App Centro Cristiano del Cordón

Monorepo con la app de miembros, el panel de administración y el backend. Piloto: módulo OTW (Jóvenes).

## Estructura

- `apps/mobile` — App de miembros (React Native + Expo + NativeWind). Se publica en App Store y Google Play.
- `apps/admin` — Panel de administración web para Marketing/Admin (Next.js + Tailwind).
- `apps/api` — Backend (NestJS).
- `packages/shared` — Tipos y DTOs compartidos entre `admin` y `api`.

## Desarrollo

```bash
npm install          # instala todo el monorepo desde la raíz

npm run dev:mobile   # levanta Expo (apps/mobile)
npm run dev:admin    # levanta Next.js en modo dev (apps/admin)
npm run dev:api      # levanta NestJS en modo watch (apps/api)
```
