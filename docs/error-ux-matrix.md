# Matriz Error -> UX (viva)

| Capa | Status | Ejemplo | UX |
|------|--------|---------|----|
| UI | - | campo vacío | error por campo |
| Dominio | - | duración < 5 min | mensaje general |
| DB | 409 | solape | UI "Conflicto" |
| DB | 422 | room inválido | UI "Datos inválidos" |
| DB | 403 | cross-tenant | UI "No autorizado" |
