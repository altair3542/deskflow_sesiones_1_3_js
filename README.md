# DeskFlow (JS) — Sesiones 1 a 3

Un proyecto reformulado para que **se entienda viendo cosas funcionar**.

## Qué es
App de **reservas de salas** para múltiples organizaciones (multi-tenant).

- Tenant: `org_id`
- Rooms: recursos reservables
- Bookings: reservas
- DB (por ahora): **Local DB** en `localStorage` (árbitro)

## Por qué funciona sin backend
La Local DB impone reglas “tipo DB”:
- bloquea cross-tenant (403),
- bloquea solapes (409),
- valida room_id (422),
- soporta idempotencia (request_id).

## Rutas
- `/` Diagnóstico (elige org)
- `/bookings` Reservas (filtros en URL + form)

## Setup
```bash
npm install
npm run dev
```
