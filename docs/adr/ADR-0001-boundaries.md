# ADR-0001: Boundaries por capas

Decisión: separar `domain/`, `infra/`, `features/`, `app/`, `shared/`.
Motivo: evitar mezcla UI+data+dominio y mantener multi-tenant verificable.
