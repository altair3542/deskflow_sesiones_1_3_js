export function assertBookingTimeWindow({ start_at, end_at }) {
  const s = new Date(start_at).getTime();
  const e = new Date(end_at).getTime();

  if (!Number.isFinite(s) || !Number.isFinite(e)) throw new Error("Fechas inválidas.");
  if (s >= e) throw new Error("end_at debe ser mayor que start_at.");
  if (e - s < 5 * 60 * 1000) throw new Error("Duración mínima: 5 minutos.");
}

export function assertStatus(status) {
  const allowed = new Set(["pending", "confirmed", "cancelled"]);
  if (!allowed.has(status)) throw new Error("Status inválido.");
}

export function assertTitle(title) {
  const t = String(title ?? "").trim();
  if (!t) throw new Error("Título requerido.");
  if (t.length > 80) throw new Error("Máximo 80 caracteres.");
}
