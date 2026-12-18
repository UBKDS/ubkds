# src/taxonomy/: Canonical Data and Lookups

> **Layer 1.** Imports only from `types/`. Does NOT import from `rid/` or `validation/`.

## What Lives Here

### domains.ts
- `domains`: Frozen array of all 10 `UBKDSDomain` objects
- `subdomains`: Frozen array of all 100 `UBKDSSubdomain` objects (10 per domain)
- `getDomain(code: number): UBKDSDomain | undefined`
- `getSubdomain(code: number): UBKDSSubdomain | undefined`
- `getSubdomainsForDomain(domainCode: number): readonly UBKDSSubdomain[]`

### functions.ts
- `functions`: Frozen array of all 10 `UBKDSFunction` objects (subcodes .0 through .9)
- `getFunction(code: number): UBKDSFunction | undefined`

### sensitivity.ts
- `sensitivityLabels`: Frozen array of all 6 `SensitivityLabel` objects
- `getSensitivityLabel(label: string): SensitivityLabel | undefined`

### lifecycle.ts
- `lifecycleStates`: Frozen array of all 4 `LifecycleStateDefinition` objects (each with its display `label`)
- `lifecycleTransitions`: Map of valid transitions (`Record<LifecycleState, readonly LifecycleState[]>`)
- `lifecycleVersioning`: version and review-cycle result of each publish
- `LIFECYCLE_RULES`, `REVIEW_OUTCOMES`

### sensitivity.ts (also)
- `SENSITIVITY_RULES`: the 5 core rules of the Sensitivity plane

### stewardship.ts
- `stewardshipRoles`, `STEWARDSHIP_PRINCIPLE`: System Steward, Author, Contributor, View Audience; every role is a steward (reference definitions; no enforcement)

### filing.ts
- `filingRules`: the five filing questions (step, question, rule), in order
- `FILING_PRINCIPLE`: anything secondary goes into a knowledge set, never a second code
- `filingExamples`: worked examples (the site carries the rules only; the package carries these)
- `SHARED_REFERENCE_RULE`, `UNIQUE_TITLE_RULE`, `sharedReferenceChecks`: a reference groups like items and is not unique to one item; titles are unique within a reference; the System Steward's check when a new item lands on a reference that already holds items

### model.ts
- `planes`: Domain, Sensitivity, Lifecycle, in order; they govern meaning, access and change (the Domain plane includes the function)

## Data Accuracy

All data in this module MUST match the canonical source exactly. When implementing:
1. Cross-reference every domain code, name, and definition against `UBKDS_NPM_PACKAGE_PROJECT_BRIEF.md` section 3.1
2. Cross-reference sensitivity labels against section 3.2
3. Cross-reference lifecycle states and transitions against section 3.3
4. Include both valid AND invalid transitions in lifecycle.ts so validation/ can use them

## Patterns

- Data arrays use `as const` satisfies `readonly T[]` for type safety + const narrowing
- Lookup functions iterate the array (dataset is small: max 100 items, no need for Maps)
- Return `undefined` for not-found, never throw
- All arrays are frozen (`Object.freeze`) at export

## What Does NOT Live Here

- No validation logic (that goes in `validation/`)
- No RID operations (that goes in `rid/`)
- No types/interfaces (those are in `types/`)
