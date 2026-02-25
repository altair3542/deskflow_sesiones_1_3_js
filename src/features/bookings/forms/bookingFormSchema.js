import { z } from "zod";

export const BookingFormSchema = z
  .object({
    title: z.string().min(1, "Título requerido").max(80, "Máximo 80 caracteres"),
    room_id: z.string().min(1, "room_id requerido"),
    status: z.enum(["pending", "confirmed", "cancelled"]),
    start_at: z.string().min(1, "start_at requerido"),
    end_at: z.string().min(1, "end_at requerido"),
  })
  .superRefine((val, ctx) => {
    const s = new Date(val.start_at).getTime();
    const e = new Date(val.end_at).getTime();
    if (!Number.isFinite(s) || !Number.isFinite(e)) return;
    if (s >= e) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "end_at debe ser mayor que start_at",
        path: ["end_at"],
      });
    }
  });

export function validateBookingUI(values) {
  const res = BookingFormSchema.safeParse(values);
  if (res.success) return { ok: true, data: res.data, fieldErrors: {}, formError: null };

  const fieldErrors = {};
  for (const issue of res.error.issues) {
    const key = issue.path?.[0] ?? "_form";
    if (!fieldErrors[key]) fieldErrors[key] = issue.message;
  }
  return { ok: false, data: null, fieldErrors, formError: fieldErrors._form ?? null };
}
