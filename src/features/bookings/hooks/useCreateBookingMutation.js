import { useMutation, useQueryClient } from "@tanstack/react-query";
import { qk } from "../../../shared/queryKeys";
import { getActiveOrgId } from "../../../shared/tenant/activeOrg";
import { createBooking } from "../api/bookingsApi";

function requestId() {
  return globalThis.crypto?.randomUUID?.() ?? `req_${Date.now()}_${Math.random().toString(16).slice(2)}`;
}

function requireOrgId() {
  const orgId = getActiveOrgId();
  if (!orgId) throw new Error("No hay org_id activo.");
  return orgId;
}

export function useCreateBookingMutation(activeFilters) {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: async ({ payload }) => {
      const orgId = requireOrgId();
      return createBooking({ orgId, payload, requestId: requestId() });
    },

    onMutate: async ({ payload }) => {
      const orgId = requireOrgId();
      const listKey = qk.bookingsList(orgId, activeFilters);

      await qc.cancelQueries({ queryKey: qk.bookingsScope(orgId) });

      const prev = qc.getQueryData(listKey);
      const temp = {
        ...payload,
        id: `temp_${requestId()}`,
        org_id: orgId,
        _optimistic: true,
        created_at: new Date().toISOString(),
      };

      qc.setQueryData(listKey, (old = []) => [temp, ...old]);
      return { orgId, listKey, prev, tempId: temp.id };
    },

    onError: (_err, _vars, ctx) => {
      if (!ctx) return;
      qc.setQueryData(ctx.listKey, ctx.prev);
    },

    onSuccess: (saved, _vars, ctx) => {
      if (!ctx) return;
      qc.setQueryData(ctx.listKey, (old = []) => old.map((b) => (b.id === ctx.tempId ? saved : b)));
    },

    onSettled: (_d, _e, _v, ctx) => {
      if (!ctx) return;
      qc.invalidateQueries({ queryKey: qk.bookingsScope(ctx.orgId) });
      qc.invalidateQueries({ queryKey: qk.roomsList(ctx.orgId) });
    },
  });
}
