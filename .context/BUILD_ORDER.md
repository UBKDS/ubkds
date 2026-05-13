# Build Order

> Implementation sequence. Each phase depends on the one before it. Do not skip ahead.

## Phase 1: Project Scaffold

**Goal:** Working TypeScript project with tooling configured.

Create:
- `package.json` — name, version 1.1.0, dual ESM/CJS exports map, scripts (build, test, lint)
- `tsconfig.json` — strict mode, ES2020 target, declaration files, source maps
- `tsconfig.build.json` — extends base, excludes tests
- `vitest.config.ts` — basic config
- `.eslintrc.json` — TypeScript ESLint with strict rules
- `.prettierrc` — consistent formatting
- `.gitignore` — node_modules, dist, coverage

**Verify:** `npm install` succeeds, `npx tsc --noEmit` passes on an empty project.

---

## Phase 2: Types (src/types/)

**Goal:** Every TypeScript interface, type, enum, and constant the package needs.

**Read first:** `src/types/CONTEXT.md`

Create `src/types/index.ts` with:
- All interfaces: `UBKDSDomain`, `UBKDSSubdomain`, `UBKDSFunction`, `SensitivityLabel`, `LifecycleStateDefinition`, `UBKDSReference`
- All type unions: `SensitivityTier`, `LifecycleState`, `ReviewCadence`
- All constants: `UBKDS_VERSION`, `DEFAULT_RID`, `RID_CHARSET`, `RID_LENGTH`, `MAX_SCOPE_DIMENSIONS`, `VALID_REVIEW_CADENCES`

**Verify:** `npx tsc --noEmit` passes. No runtime code yet — just type definitions and constants.

---

## Phase 3: Taxonomy Data + Lookups (src/taxonomy/)

**Goal:** All canonical UBKDS data as typed, frozen arrays with lookup functions.

**Read first:** `src/taxonomy/CONTEXT.md`
**Cross-reference:** `UBKDS_NPM_PACKAGE_PROJECT_BRIEF.md` sections 3.1–3.3 for canonical data.

Build files in this order:
1. `domains.ts` — 10 primary domains, 100 sub-domains, lookup functions
2. `functions.ts` — 10 functional subcodes, lookup function
3. `sensitivity.ts` — 6 labels, 3 tiers, lookup function
4. `lifecycle.ts` — 4 states, transition map, valid/invalid transitions

Write tests after each file: `tests/taxonomy/*.test.ts`

**Verify:** All taxonomy tests pass. Lookup functions return correct data.

---

## Phase 4: RID Engine (src/rid/)

**Goal:** Generate, parse, and compose UBKDS reference strings.

**Read first:** `src/rid/CONTEXT.md`

Build files in this order:
1. `generator.ts` — random RID generation with exclusion set
2. `parser.ts` — parse full reference string → components
3. `composer.ts` — compose components → full reference string

Write tests after each file: `tests/rid/*.test.ts`

**Verify:** All RID tests pass. Generator produces valid random RIDs. Parser round-trips with composer.

---

## Phase 5: Validation (src/validation/)

**Goal:** Boolean validation functions for every layer of the standard.

**Read first:** `src/validation/CONTEXT.md`

Build files in this order:
1. `classification.ts` — `isValidDomain`, `isValidSubdomain`, `isValidFunction`, `isValidReference`
2. `sensitivity.ts` — `isValidSensitivityLabel`, scope dimension validation
3. `lifecycle.ts` — `isValidLifecycleTransition`
4. `rid.ts` — `isValidRID`

Write tests after each file: `tests/validation/*.test.ts`

**Verify:** All validation tests pass, including edge cases and invalid inputs.

---

## Phase 6: Barrel + Integration

**Goal:** Public API surface complete and verified.

1. Create `src/index.ts` — re-export everything from taxonomy, rid, validation, types
2. Write integration tests that import from the barrel and verify the full API surface
3. Verify tree-shaking works (no side effects in modules)

**Verify:** `import { domains, generateRID, isValidReference, UBKDSDomain } from './src'` works.

---

## Phase 7: Build + Publish Prep

**Goal:** Package is publishable to npm.

1. Configure dual ESM/CJS output in tsconfig.build.json
2. Build and verify `dist/` output contains `.js`, `.d.ts`, `.js.map` files
3. Write `README.md` — install, quick start, full API reference, link to ubkds.org
4. Create `CHANGELOG.md` with initial entry
5. Verify `npm pack` produces a clean tarball
6. Run `npm publish --dry-run` to check everything

**Verify:** Package installs and imports correctly in a fresh test project.
