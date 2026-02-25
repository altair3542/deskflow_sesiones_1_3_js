import { useSyncExternalStore } from "react";
import { getActiveOrgId, setActiveOrgId, clearActiveOrgId, subscribeActiveOrg } from "./activeOrg";

export function useActiveOrg() {
  const orgId = useSyncExternalStore(subscribeActiveOrg, getActiveOrgId, getActiveOrgId);
  return { orgId, setOrgId: setActiveOrgId, clearOrgId: clearActiveOrgId };
}
