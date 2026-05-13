# tests/ — Test Suite

> Mirrors `src/` structure exactly. Every source file gets a corresponding `.test.ts` file.

## Structure

```
tests/
├── taxonomy/
│   ├── domains.test.ts
│   ├── functions.test.ts
│   ├── sensitivity.test.ts
│   └── lifecycle.test.ts
├── rid/
│   ├── generator.test.ts
│   ├── parser.test.ts
│   └── composer.test.ts
└── validation/
    ├── classification.test.ts
    ├── sensitivity.test.ts
    ├── lifecycle.test.ts
    └── rid.test.ts
```

## Test Strategy

- **Framework:** Vitest (`describe`, `it`, `expect`)
- **Imports:** Import from source files directly (`../src/taxonomy/domains`), not from the barrel
- **No mocks:** This is a pure data/validation library — everything is deterministic except RID generation (seed or test the contract, not the value)

## What Every Test File Must Cover

### Taxonomy tests
- Verify data array lengths (e.g., exactly 10 domains, exactly 100 subdomains)
- Verify every single code/name/definition matches the canonical brief
- Verify lookup functions return correct objects for valid codes
- Verify lookup functions return `undefined` for invalid codes
- Verify sub-domain to domain mapping (each sub-domain's `domainCode` matches its parent)

### RID tests
- Generator: produces 4-char uppercase alphanumeric strings
- Generator: respects exclusion set (never returns an excluded RID)
- Generator: default RID (`0000`) is valid
- Parser: correctly decomposes valid reference strings
- Parser: throws on malformed input (wrong length, invalid chars, missing parts)
- Composer: produces valid reference strings from valid parts
- Composer: round-trips with parser (`parse(compose(x)) === x`)

### Validation tests
- Every `isValid*` function returns `true` for all valid values
- Every `isValid*` function returns `false` for edge cases: wrong type, out of range, null, undefined, empty string
- Lifecycle: test every valid transition returns `true`, every invalid transition returns `false`
- Sensitivity: test all 6 labels valid, test scope dimension rules (max 3, etc.)

## When Writing Tests

1. Write tests immediately after implementing the corresponding source file
2. Run `npx vitest run` to verify
3. Aim for 100% coverage — this package is small enough that there's no excuse
