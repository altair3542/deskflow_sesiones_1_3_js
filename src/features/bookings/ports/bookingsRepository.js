/**
 * Port/Contrato: BookingsRepository
 * Permite cambiar de Local DB a Supabase sin romper la feature.
 */
export function createBookingsRepository({ driver }) {
  if (!driver) throw new Error("driver requerido");

  return {
    list: (args) => driver.list(args),
    create: (args) => driver.create(args),
  };
}
