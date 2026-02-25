# ADR-0002: Query keys tenant-first + invalidación selectiva

- Todas las query keys empiezan con ["org", orgId, ...]
- Mutaciones invalidan scope específico (no invalidate global)
- Retry/backoff solo para errores transitorios
