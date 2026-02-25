import { dbGetRooms, dbListBookings, dbCreateBooking } from "../../../infra/localDb/storage";
import { normalizeError } from "../../../shared/errors";

/**
 * Driver local (simula DB).
 */
export const localBookingsDriver = {
  rooms: ({ orgId }) => {
    try { return dbGetRooms(orgId); } catch (e) { throw normalizeError(e); }
  },
  list: ({ orgId, filters }) => {
    try { return dbListBookings(orgId, filters); } catch (e) { throw normalizeError(e); }
  },
  create: ({ orgId, payload, requestId }) => {
    try { return dbCreateBooking(orgId, { payload, requestId }); } catch (e) { throw normalizeError(e); }
  },
};
