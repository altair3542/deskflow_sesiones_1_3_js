# DeskFlow (JS) — Proyecto reformulado (Sesiones 1–3)

## Cómo correr
```bash
npm install
npm run dev
```

## Qué vas a ver
- `/` Diagnóstico: selecciona el org_id (tenant) (persistente).
- `/bookings` Reservas: filtros en URL + lista + formulario.

## Por qué este proyecto es más entendible
No depende de Supabase aún: trae una “DB local” (localStorage) que simula:
- multi-tenant estricto (sin cross-tenant),
- conflicto 409 por solape,
- validación 422,
- idempotencia por request_id.
