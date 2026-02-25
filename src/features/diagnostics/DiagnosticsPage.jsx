import React, { useMemo, useState } from "react";
import { useActiveOrg } from "../../shared/tenant/useActiveOrg";
import { dbGetOrgs } from "../../infra/localDb/storage";

export default function DiagnosticsPage() {
  const { orgId, setOrgId, clearOrgId } = useActiveOrg();
  const orgs = dbGetOrgs();
  const [input, setInput] = useState(orgId ?? "");

  const normalized = useMemo(() => input.trim() || null, [input]);

  return (
    <section className="rounded-xl border p-4">
      <h2 className="text-base font-medium">Diagnóstico</h2>
      <p className="mt-1 text-sm text-neutral-600">
        Elige un tenant (org_id). Todo el server state se scopia por org_id (tenant-first).
      </p>

      <div className="mt-4 grid gap-2">
        <div className="text-sm font-medium">Orgs disponibles</div>
        <div className="flex flex-wrap gap-2">
          {orgs.map((o) => (
            <button
              key={o.id}
              type="button"
              className="rounded-md border px-3 py-2 text-sm"
              onClick={() => {
                setOrgId(o.id);
                setInput(o.id);
              }}
            >
              {o.name} <span className="text-neutral-500">({o.id})</span>
            </button>
          ))}
        </div>

        <label className="mt-4 text-sm font-medium" htmlFor="org">
          org_id activo (persistente)
        </label>
        <input
          id="org"
          className="h-10 rounded-md border px-3 text-sm"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="org_acme"
        />

        <div className="flex flex-wrap gap-2">
          <button className="rounded-md border px-3 py-2 text-sm" type="button" onClick={() => setOrgId(normalized)}>
            Guardar org_id
          </button>
          <button
            className="rounded-md border px-3 py-2 text-sm"
            type="button"
            onClick={() => {
              clearOrgId();
              setInput("");
            }}
          >
            Limpiar
          </button>
          <span className="self-center text-sm text-neutral-600">
            Actual: <code>{orgId ?? "(none)"}</code>
          </span>
        </div>
      </div>
    </section>
  );
}
