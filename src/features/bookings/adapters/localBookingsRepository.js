import { createBookingsRepository } from "../ports/bookingsRepository";
import { localBookingsDriver } from "./localBookingsDriver";

export const bookingsRepository = createBookingsRepository({ driver: localBookingsDriver });
