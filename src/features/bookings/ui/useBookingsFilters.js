import { useEffect, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { z } from "zod";

const Schema = z.object({
  from: z.string().min(1),
  to: z.string().min(1),
  status: z.string().optional(),
  room: z.string().optional(),
});

/**
 * Estado navegable: filtros viven en URL.
 */
export function useBookingsFilters() {
  const [sp, setSp] = useSearchParams();

  const defaults = useMemo(() => {
    const now = new Date();
    const in1h = new Date(Date.now() + 60 * 60 * 1000);
    return { from: now.toISOString(), to: in1h.toISOString(), status: "", room: "" };
  }, []);

  // asegurar from/to
  useEffect(() => {
    const hasFrom = sp.get("from");
    const hasTo = sp.get("to");
    if (hasFrom && hasTo) return;

    const next = new URLSearchParams(sp);
    if (!hasFrom) next.set("from", defaults.from);
    if (!hasTo) next.set("to", defaults.to);
    setSp(next, { replace: true });
  }, [sp, setSp, defaults]);

  const parsed = useMemo(() => {
    const raw = {
      from: sp.get("from") || defaults.from,
      to: sp.get("to") || defaults.to,
      status: sp.get("status") || undefined,
      room: sp.get("room") || undefined,
    };
    const res = Schema.safeParse(raw);
    if (!res.success) {
      return { filters: { from: defaults.from, to: defaults.to }, ui: { ...defaults } };
    }
    const v = res.data;
    return {
      filters: { from: v.from, to: v.to, status: v.status, room: v.room },
      ui: { from: v.from, to: v.to, status: v.status ?? "", room: v.room ?? "" },
    };
  }, [sp, defaults]);

  function setParam(key, value) {
    const next = new URLSearchParams(sp);
    const v = String(value ?? "").trim();
    if (!v) next.delete(key);
    else next.set(key, v);
    setSp(next, { replace: false });
  }

  return {
    filters: parsed.filters,
    ui: parsed.ui,
    setFrom: (v) => setParam("from", v),
    setTo: (v) => setParam("to", v),
    setStatus: (v) => setParam("status", v),
    setRoom: (v) => setParam("room", v),
  };
}
