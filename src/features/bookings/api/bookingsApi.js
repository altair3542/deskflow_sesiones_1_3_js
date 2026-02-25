import { bookingsRepository } from "../adapters/localBookingsRepository";

/**
 * API de la feature (no infra directa).
 */
export async function listBookings({ orgId, filters }) {
  return bookingsRepository.list({ orgId, filters });
}

export async function createBooking({ orgId, payload, requestId }) {
  return bookingsRepository.create({ orgId, payload, requestId });
}

export async function listRooms({ orgId }) {
  return localRooms({ orgId });
}

// rooms are handled by driver directly (kept separate to avoid overengineering)
import { localBookingsDriver } from "../adapters/localBookingsDriver";
async function localRooms({ orgId }) {
  return localBookingsDriver.rooms({ orgId });
}
