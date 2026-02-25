# Sesión 3 - Validación

1) URL state:
- Cambia filtros (from/to/status/room) y verifica que cambie la URL.
- Copia el link y ábrelo en otra pestaña: debe conservar filtros.
- Usa back/forward: debe restaurar filtros.

2) Forms:
- dirty/touched/submitting visibles
- errores por campo (title vacío, room vacío)
- end_at < start_at => error
- duración < 5 min => error (dominio)

3) DB as arbiter:
- crea un booking y luego intenta crear otro solapado en la misma sala => 409
