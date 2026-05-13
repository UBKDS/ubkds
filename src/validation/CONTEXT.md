# src/validation/ — Validation Functions

> **Layer 2.** May import from `types/`, `taxonomy/`, and `rid/`. This is the only module that can import across Layer 1 boundaries.

## What Lives Here

### classification.ts
- `isValidDomain(code: unknown): boolean` — checks if code exists in `domains` array
- `isValidSubdomain(code: unknown): boolean` — checks if code exists in `subdomains` array
- `isValidFunction(code: unknown): boolean` — checks if code exists in `functions` array
- `isValidReference(ref: unknown): boolean` — validates a full reference string ("520.2.0A01") structurally AND semantically (subdomain exists, function exists, RID format valid)

### sensitivity.ts
- `isValidSensitivityLabel(label: unknown): boolean` — checks if label matches one of the 6 canonical labels
- `isValidScopeDimensions(dimensions: unknown): boolean` — validates scope dimension count (max 3) and structure

### lifecycle.ts
- `isValidLifecycleTransition(from: unknown, to: unknown): boolean` — checks if the transition is in the valid transitions map

### rid.ts
- `isValidRID(rid: unknown): boolean` — checks format only (4 chars, each A-Z or 0-9)

## Validation Patterns

- **All validators accept `unknown`.** They perform their own type narrowing internally. This makes them safe to use with unvalidated user input.
- **All validators return `boolean`.** They never throw, never return error objects, never log.
- **All validators are pure functions.** No side effects, no state, fully deterministic.
- **`isValidReference` is the composite validator.** It uses `parseReference` from `rid/` internally, catches parse errors, and additionally checks that the subdomain and function codes exist in the taxonomy.

## What Does NOT Live Here

- No data arrays or lookup functions (those are in `taxonomy/`)
- No RID generation, parsing, or composition (those are in `rid/`)
- No error messages for consumers — validators only return true/false; the consuming application decides what message to show
