# Coding Conventions

> Standards for all code in this package. Follow these without exception.

## TypeScript

- **Strict mode:** All strict flags enabled (`strict: true` in tsconfig)
- **Target:** ES2020+
- **No `any`:** Use `unknown` when the type is genuinely unknown; prefer narrowing
- **No default exports:** Named exports only, everywhere
- **No classes:** Use plain objects, functions, and `as const` assertions
- **No enums:** Use string literal union types (e.g., `type LifecycleState = 'draft' | 'revision-minor' | ...`)
- **Readonly by default:** Use `readonly` on interface properties, `as const` on data arrays

## Naming

- **Files:** kebab-case (already defined in brief: `domains.ts`, `generator.ts`, etc.)
- **Types/Interfaces:** PascalCase, prefixed with `UBKDS` for domain types (e.g., `UBKDSDomain`)
- **Constants:** UPPER_SNAKE_CASE (e.g., `UBKDS_VERSION`, `DEFAULT_RID`)
- **Functions:** camelCase, verb-first (e.g., `getDomain`, `isValidRID`, `generateRID`, `parseReference`)
- **Data arrays:** camelCase plural nouns (e.g., `domains`, `subdomains`, `sensitivityLabels`)

## Function Signatures

- **Lookup functions:** `getX(code) → T | undefined`. Return undefined for not found, never throw
- **Validation functions:** `isValidX(input) → boolean`. Pure functions, no side effects
- **Parse functions:** `parseReference(ref) → UBKDSReference`. Throw on invalid input with descriptive message
- **Compose functions:** `composeReference(parts) → string`. Throw on invalid parts with descriptive message
- **Generator functions:** `generateRID(existingRIDs?) → string`. Accept optional exclusion set

## Data Modeling

- All taxonomy data stored as `as const` frozen arrays of typed objects
- Data arrays are the single source of truth: lookup functions query them, validation functions check against them
- No separate Maps or indexes at module level. Keep it simple; the dataset is small (max 100 items)

## Error Handling

- Lookup functions: return `undefined` (consumer decides how to handle missing)
- Validation functions: return `false` (never throw)
- Parse/compose: throw `Error` with clear message including the invalid input
- Generator: throw only if exhaustion (all possible RIDs in exclusion set, which is effectively impossible)

## Testing

- **Framework:** Vitest
- **File naming:** `[module].test.ts` mirroring `src/` structure
- **Coverage target:** 100% for all validation and RID functions; 100% for taxonomy data accuracy
- **Test categories per module:**
  - Happy path (valid inputs)
  - Boundary cases (edge values)
  - Invalid inputs (wrong types, out-of-range, malformed strings)
  - For taxonomy: verify every single data point against the brief

## Imports

- Relative imports only within `src/`
- Import from the nearest module, not from the barrel (`index.ts`)
- Types imported with `import type { ... }` when used only in type positions

## Dependencies

- **Zero runtime dependencies.** No exceptions.
- **Dev dependencies only:** typescript, vitest, eslint, prettier, and their plugins
