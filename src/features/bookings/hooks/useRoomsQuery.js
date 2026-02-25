import { useQuery } from "@tanstack/react-query";
import { qk } from "../../../shared/queryKeys";
import { getActiveOrgId } from "../../../shared/tenant/activeOrg";
import { listRooms } from "../api/bookingsApi";

export function useRoomsQuery() {
  const orgId = getActiveOrgId();
  return useQuery({
    queryKey: orgId ? qk.roomsList(orgId) : ["org", "__none__", "rooms", "list"],
    queryFn: () => listRooms({ orgId }),
    enabled: !!orgId,
    staleTime: 60_000,
    initialData: [],
  });
}
