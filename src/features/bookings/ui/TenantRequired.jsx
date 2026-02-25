import React, { useState } from "react";
import { useActiveOrg } from "../../../shared/tenant/useActiveOrg";
import { dbGetOrgs } from "../../../infra/localDb/storage";

export default function TenantRequired() {
  const { orgId, setOrgId } = useActiveOrg();
  const orgs = dbGetOrgs();
  const [value, setValue] = useState(orgId ?? "");

  return (
    <div className="rounded-xl border p-4">
      <h2 className="text-base font-medium">Tenant requerido</h2>
      <p className="mt-1 text-sm text-neutral-600">
        Selecciona un org_id antes de ver reservas (evita leaks cross-tenant).
      </p>

      <div className="mt-3 flex flex-wrap gap-2">
        {orgs.map((o) => (
          <button key={o.id} type="button" className="rounded-md border px-3 py-2 text-sm" onClick={() => setOrgId(o.id)}>
            {o.name}
          </button>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <label className="sr-only" htmlFor="org">org_id</label>
        <input id="org" className="h-10 w-64 rounded-md border px-3 text-sm" value={value} onChange={(e) => setValue(e.target.value)} />
        <button className="rounded-md border px-3 py-2 text-sm" type="button" onClick={() => setOrgId(value)}>
          Guardar org_id
        </button>
      </div>
    </div>
  );
}
