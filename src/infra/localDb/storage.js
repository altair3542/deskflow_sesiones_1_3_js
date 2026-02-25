import { AppError } from "../../shared/errors";

const KEY = "deskflow.db.v1";

function nowIso() {
  return new Date().toISOString();
}

function uuid() {
  return globalThis.crypto?.randomUUID?.() ?? `id_${Date.now()}_${Math.random().toString(16).slice(2)}`;
}

function read() {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function write(db) {
  localStorage.setItem(KEY, JSON.stringify(db));
}

function seedIfEmpty(db) {
  if (db) return db;

  const orgs = [
    { id: "org_acme", name: "Acme Inc." },
    { id: "org_zen", name: "Zen Labs" },
  ];

  const roomsByOrg = {
    org_acme: [
      { id: "room_alpha", name: "Sala Alpha" },
      { id: "room_beta", name: "Sala Beta" },
    ],
    org_zen: [
      { id: "room_gamma", name: "Sala Gamma" },
      { id: "room_delta", name: "Sala Delta" },
    ],
  };

  const db0 = {
    orgs,
    roomsByOrg,
    bookingsByOrg: { org_acme: [], org_zen: [] },
    requestIndexByOrg: { org_acme: {}, org_zen: {} }, // request_id -> booking_id
  };

  write(db0);
  return db0;
}

function requireOrg(db, orgId) {
  const ok = db.orgs.some((o) => o.id === orgId);
  if (!ok) throw new AppError({ status: 403, message: "Tenant inválido o no autorizado." });
}

function overlaps(aStart, aEnd, bStart, bEnd) {
  return aStart < bEnd && aEnd > bStart;
}

export function dbGetOrgs() {
  const db = seedIfEmpty(read());
  return db.orgs;
}

export function dbGetRooms(orgId) {
  const db = seedIfEmpty(read());
  requireOrg(db, orgId);
  return db.roomsByOrg[orgId] ?? [];
}

export function dbListBookings(orgId, { from, to, status, room } = {}) {
  const db = seedIfEmpty(read());
  requireOrg(db, orgId);

  const rows = db.bookingsByOrg[orgId] ?? [];
  const f = from ? new Date(from).getTime() : null;
  const t = to ? new Date(to).getTime() : null;

  return rows.filter((b) => {
    const s = new Date(b.start_at).getTime();
    const e = new Date(b.end_at).getTime();

    if (f != null && e < f) return false;
    if (t != null && s > t) return false;
    if (status && b.status !== status) return false;
    if (room && b.room_id !== room) return false;
    return true;
  });
}

export function dbCreateBooking(orgId, { payload, requestId }) {
  const db = seedIfEmpty(read());
  requireOrg(db, orgId);

  // idempotencia
  if (requestId) {
    const existingId = db.requestIndexByOrg?.[orgId]?.[requestId];
    if (existingId) {
      const found = (db.bookingsByOrg[orgId] ?? []).find((b) => b.id === existingId);
      if (found) return found;
    }
  }

  const rooms = db.roomsByOrg[orgId] ?? [];
  if (!rooms.some((r) => r.id === payload.room_id)) {
    throw new AppError({ status: 422, message: "room_id inválido para este tenant." });
  }

  const s = new Date(payload.start_at).getTime();
  const e = new Date(payload.end_at).getTime();
  if (!Number.isFinite(s) || !Number.isFinite(e)) throw new AppError({ status: 422, message: "Fechas inválidas." });

  const current = db.bookingsByOrg[orgId] ?? [];
  for (const b of current) {
    if (b.room_id !== payload.room_id) continue;
    if (b.status === "cancelled") continue;
    const bs = new Date(b.start_at).getTime();
    const be = new Date(b.end_at).getTime();
    if (overlaps(s, e, bs, be)) {
      throw new AppError({ status: 409, message: "Conflicto: la sala ya está reservada en ese rango." });
    }
  }

  const row = {
    id: uuid(),
    org_id: orgId,
    title: payload.title,
    room_id: payload.room_id,
    status: payload.status,
    start_at: payload.start_at,
    end_at: payload.end_at,
    created_at: nowIso(),
    request_id: requestId ?? null,
  };

  db.bookingsByOrg[orgId] = [row, ...current];
  if (requestId) db.requestIndexByOrg[orgId][requestId] = row.id;

  write(db);
  return row;
}
