function stableObject(obj) {
  if (!obj || typeof obj !== "object") return obj;
  const keys = Object.keys(obj).sort();
  const out = {};
  for (const k of keys) out[k] = obj[k];
  return out;
}

export const qk = {
  orgRoot: (orgId) => ["org", orgId],

  roomsList: (orgId) => ["org", orgId, "rooms", "list"],

  bookingsScope: (orgId) => ["org", orgId, "bookings"],
  bookingsList: (orgId, filters = {}) => ["org", orgId, "bookings", "list", stableObject(filters)],
};
