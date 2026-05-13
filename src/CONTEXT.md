# src/ — Source Code Root

> All package source code lives here. Each subdirectory is an independent module with strict import boundaries.

## Module Boundaries

```
types/       → LAYER 0 — imports nothing from src/
taxonomy/    → LAYER 1 — imports only from types/
rid/         → LAYER 1 — imports only from types/
validation/  → LAYER 2 — imports from types/, taxonomy/, rid/
index.ts     → BARREL  — re-exports only, contains no logic
```

**No circular imports. No upward imports. No same-layer cross-imports.**

## index.ts (Barrel File)

- Re-exports the public API from all modules
- Contains zero logic, zero data, zero functions
- Every public export from the package must pass through this file
- Use `export { ... } from './module'` syntax exclusively
- Group re-exports by module with a comment header

## When Working in src/

1. Read the CONTEXT.md in the specific subdirectory you're working in
2. Only import from modules at a lower layer number
3. Run `npx tsc --noEmit` after changes to catch import violations
4. If you need a new type, add it to `types/index.ts` first
