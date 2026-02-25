import React from "react";
import { useBookingForm } from "./useBookingForm";

export default function BookingForm({ initialValues, onSubmit, rooms }) {
  const f = useBookingForm({ initialValues, onSubmit });
  const errId = (name) => `${name}-error`;

  return (
    <form onSubmit={f.submit} className="rounded-xl border p-4">
      <div className="flex items-center justify-between">
        <h3 className="text-base font-medium">Crear reserva</h3>
        <span className="text-xs text-neutral-500">{f.dirty ? "dirty" : "clean"}</span>
      </div>

      {f.formError ? (
        <div className="mt-3 rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-800">
          {f.formError}
        </div>
      ) : null}

      <div className="mt-4 grid gap-3">
        <div>
          <label className="text-sm font-medium" htmlFor="title">Título</label>
          <input
            id="title"
            className="mt-1 h-10 w-full rounded-md border px-3 text-sm"
            value={f.values.title}
            onChange={(e) => f.setField("title", e.target.value)}
            onBlur={() => f.touch("title")}
            aria-invalid={!!f.fieldErrors.title}
            aria-describedby={f.fieldErrors.title ? errId("title") : undefined}
          />
          {f.fieldErrors.title ? <p id={errId("title")} className="mt-1 text-xs text-red-700">{f.fieldErrors.title}</p> : null}
        </div>

        <div className="grid gap-3 md:grid-cols-2">
          <div>
            <label className="text-sm font-medium" htmlFor="room_id">Sala</label>
            <select
              id="room_id"
              className="mt-1 h-10 w-full rounded-md border px-3 text-sm"
              value={f.values.room_id}
              onChange={(e) => f.setField("room_id", e.target.value)}
              onBlur={() => f.touch("room_id")}
              aria-invalid={!!f.fieldErrors.room_id}
              aria-describedby={f.fieldErrors.room_id ? errId("room_id") : undefined}
            >
              <option value="">(selecciona)</option>
              {rooms.map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}
            </select>
            {f.fieldErrors.room_id ? <p id={errId("room_id")} className="mt-1 text-xs text-red-700">{f.fieldErrors.room_id}</p> : null}
          </div>

          <div>
            <label className="text-sm font-medium" htmlFor="status">Status</label>
            <select
              id="status"
              className="mt-1 h-10 w-full rounded-md border px-3 text-sm"
              value={f.values.status}
              onChange={(e) => f.setField("status", e.target.value)}
              onBlur={() => f.touch("status")}
            >
              <option value="pending">pending</option>
              <option value="confirmed">confirmed</option>
              <option value="cancelled">cancelled</option>
            </select>
          </div>
        </div>

        <div className="grid gap-3 md:grid-cols-2">
          <div>
            <label className="text-sm font-medium" htmlFor="start_at">Start (ISO)</label>
            <input
              id="start_at"
              className="mt-1 h-10 w-full rounded-md border px-3 text-sm"
              value={f.values.start_at}
              onChange={(e) => f.setField("start_at", e.target.value)}
              onBlur={() => f.touch("start_at")}
              aria-invalid={!!f.fieldErrors.start_at}
              aria-describedby={f.fieldErrors.start_at ? errId("start_at") : undefined}
            />
            {f.fieldErrors.start_at ? <p id={errId("start_at")} className="mt-1 text-xs text-red-700">{f.fieldErrors.start_at}</p> : null}
          </div>

          <div>
            <label className="text-sm font-medium" htmlFor="end_at">End (ISO)</label>
            <input
              id="end_at"
              className="mt-1 h-10 w-full rounded-md border px-3 text-sm"
              value={f.values.end_at}
              onChange={(e) => f.setField("end_at", e.target.value)}
              onBlur={() => f.touch("end_at")}
              aria-invalid={!!f.fieldErrors.end_at}
              aria-describedby={f.fieldErrors.end_at ? errId("end_at") : undefined}
            />
            {f.fieldErrors.end_at ? <p id={errId("end_at")} className="mt-1 text-xs text-red-700">{f.fieldErrors.end_at}</p> : null}
          </div>
        </div>

        <button className="rounded-md border px-3 py-2 text-sm disabled:opacity-50" disabled={f.isSubmitting} type="submit">
          {f.isSubmitting ? "Enviando..." : "Crear"}
        </button>

        <p className="text-xs text-neutral-500">
          UI valida con Zod. Dominio valida invariantes. DB (Local DB) impone conflicto 409 por solape.
        </p>
      </div>
    </form>
  );
}
