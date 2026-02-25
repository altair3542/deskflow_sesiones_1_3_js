import { useQuery } from "@tanstack/react-query";
import { qk } from "../../../shared/queryKeys";
import { getActiveOrgId } from "../../../shared/tenant/activeOrg";
import { listBookings } from "../api/bookingsApi";

export function useBookingsQuery(filters) {
  const orgId = getActiveOrgId();
  return useQuery({
    queryKey: orgId ? qk.bookingsList(orgId, filters) : ["org", "__none__", "bookings", "list", filters],
    queryFn: () => listBookings({ orgId, filters }),
    enabled: !!orgId,
    staleTime: 10_000,
    initialData: [],
  });
}
