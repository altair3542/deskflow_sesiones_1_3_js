import React, { useMemo } from "react";
import { useActiveOrg } from "../../../shared/tenant/useActiveOrg";
import { useBookingsFilters } from "./useBookingsFilters";
import { useRoomsQuery } from "../hooks/useRoomsQuery";
import { useBookingsQuery } from "../hooks/useBookingsQuery";
import { useCreateBookingMutation } from "../hooks/useCreateBookingMutation";
import { normalizeError, isConflictError, isValidationError, isForbiddenError } from "../../../shared/errors";
import TenantRequired from "./TenantRequired";
import BookingForm from "../forms/BookingForm";

export default function BookingsPage() {
  const { orgId } = useActiveOrg();
  const { filters, ui, setFrom, setTo, setStatus, setRoom } = useBookingsFilters();

  const roomsQ = useRoomsQuery();
  const bookingsQ = useBookingsQuery(filters);
  const createM = useCreateBookingMutation(filters);

  const rooms = roomsQ.data ?? [];
  const err = bookingsQ.error ? normalizeError(bookingsQ.error) : null;

  const errorLabel = (() => {
    if (!err) return null;
    if (isForbiddenError(err)) return "403: No autorizado (cross-tenant)";
    if (isConflictError(err)) return "409: Conflicto (solape)";
    if (isValidationError(err)) return "422: Datos inválidos";
    return `Error (${err.status ?? "?"}): ${err.message}`;
  })();

  const initialValues = useMemo(() => {
    const defaultRoom = ui.room || rooms[0]?.id || "";
    return {
      title: "Reserva demo",
      room_id: defaultRoom,
      status: ui.status || "pending",
      start_at: ui.from,
      end_at: ui.to,
    };
  }, [ui, rooms]);

  if (!orgId) return <TenantRequired />;

  return (
    <section className="grid gap-4 lg:grid-cols-2">
      <div className="rounded-xl border p-4">
        <h2 className="text-base font-medium">Reservas (URL filters + server state)</h2>
        <p className="mt-1 text-sm text-neutral-600">
          Cambia filtros: se reflejan en la URL. Comparte el link y usa back/forward.
        </p>

        <div className="mt-4 grid gap-3">
          <div>
            <label className="text-sm font-medium" htmlFor="from">from (ISO)</label>
            <input id="from" className="mt-1 h-10 w-full rounded-md border px-3 text-sm" value={ui.from} onChange={(e) => setFrom(e.target.value)} />
          </div>

          <div>
            <label className="text-sm font-medium" htmlFor="to">to (ISO)</label>
            <input id="to" className="mt-1 h-10 w-full rounded-md border px-3 text-sm" value={ui.to} onChange={(e) => setTo(e.target.value)} />
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            <div>
              <label className="text-sm font-medium" htmlFor="status">status</label>
              <select id="status" className="mt-1 h-10 w-full rounded-md border px-3 text-sm" value={ui.status} onChange={(e) => setStatus(e.target.value)}>
                <option value="">(any)</option>
                <option value="pending">pending</option>
                <option value="confirmed">confirmed</option>
                <option value="cancelled">cancelled</option>
              </select>
            </div>

            <div>
              <label className="text-sm font-medium" htmlFor="room">room</label>
              <select id="room" className="mt-1 h-10 w-full rounded-md border px-3 text-sm" value={ui.room} onChange={(e) => setRoom(e.target.value)}>
                <option value="">(any)</option>
                {rooms.map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}
              </select>
            </div>
          </div>

          <div className="rounded-md bg-neutral-50 p-3 text-sm">
            <div><b>tenant:</b> <code>{orgId}</code></div>
            <div><b>status:</b> {bookingsQ.isFetching ? "fetching" : bookingsQ.isLoading ? "loading" : "idle"}</div>
            {errorLabel ? <div className="mt-1"><b>error:</b> {errorLabel}</div> : null}
            <div className="mt-1"><b>count:</b> {Array.isArray(bookingsQ.data) ? bookingsQ.data.length : 0}</div>
          </div>
        </div>

        <ul className="mt-4 space-y-2">
          {(bookingsQ.data ?? []).map((b) => (
            <li key={b.id} className="rounded-md border p-2 text-sm">
              <div className="flex items-center justify-between">
                <span className="font-medium">{b.title} {b._optimistic ? "(optimistic)" : ""}</span>
                <span className="text-neutral-600">{b.status}</span>
              </div>
              <div className="mt-1 text-neutral-700">{b.start_at} → {b.end_at}</div>
              <div className="mt-1 text-neutral-600">room: <code>{b.room_id}</code></div>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <BookingForm
          rooms={rooms}
          initialValues={initialValues}
          onSubmit={async (values) => {
            await createM.mutateAsync({ payload: values });
          }}
        />
      </div>
    </section>
  );
}
