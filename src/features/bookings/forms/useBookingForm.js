import { useMemo, useState } from "react";
import { validateBookingUI } from "./bookingFormSchema";
import { assertBookingTimeWindow, assertStatus, assertTitle } from "../../../domain/bookings/invariants";

export function useBookingForm({ initialValues, onSubmit }) {
  const [values, setValues] = useState(initialValues);
  const [touched, setTouched] = useState({});
  const [fieldErrors, setFieldErrors] = useState({});
  const [formError, setFormError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const dirty = useMemo(() => {
    const keys = Object.keys(initialValues);
    return keys.some((k) => (values[k] ?? "") !== (initialValues[k] ?? ""));
  }, [values, initialValues]);

  function setField(name, value) {
    setValues((v) => ({ ...v, [name]: value }));
  }

  function touch(name) {
    setTouched((t) => ({ ...t, [name]: true }));
  }

  function validateAll(nextValues) {
    const ui = validateBookingUI(nextValues);
    if (!ui.ok) {
      setFieldErrors(ui.fieldErrors);
      setFormError(ui.formError);
      return { ok: false };
    }

    try {
      // dominio
      assertTitle(ui.data.title);
      assertStatus(ui.data.status);
      assertBookingTimeWindow(ui.data);
    } catch (err) {
      setFieldErrors({});
      setFormError(err?.message ?? "Error de dominio");
      return { ok: false };
    }

    setFieldErrors({});
    setFormError(null);
    return { ok: true, data: ui.data };
  }

  async function submit(e) {
    e?.preventDefault?.();
    setIsSubmitting(true);

    const res = validateAll(values);
    if (!res.ok) {
      setIsSubmitting(false);
      return;
    }

    try {
      await onSubmit(res.data);
      // reset
      setValues(initialValues);
      setTouched({});
      setFieldErrors({});
      setFormError(null);
    } catch (err) {
      setFormError(err?.message ?? "Error al enviar");
    } finally {
      setIsSubmitting(false);
    }
  }

  return {
    values,
    touched,
    dirty,
    isSubmitting,
    fieldErrors,
    formError,
    setField,
    touch,
    submit,
  };
}
