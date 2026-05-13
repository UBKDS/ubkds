# ubkds

The **UBKDS v1.1** canonical registry as a zero-dependency npm package: taxonomy data, lookup helpers, RID generation/parsing, validation functions, and TypeScript types for the **Universal Business Knowledge Decimal System**.

> Canonical standard: [https://www.ubkds.org](https://www.ubkds.org)
> Package version `1.1.x` maps to UBKDS standard version **v1.1**.

> **Status:** Pre-release. Source code complete and tested (234 tests). The package is licensed under [CC-BY-ND-4.0](#license) and hosted privately while it stabilizes.

---

## Install

```bash
npm install ubkds
```

Works in Node 18+, modern browsers, ESM, and CommonJS. Zero runtime dependencies. Tree-shakable.

```ts
// ESM / TypeScript
import { generateRID, isValidReference, getSubdomain } from 'ubkds';

// CommonJS
const { generateRID, isValidReference, getSubdomain } = require('ubkds');
```

---

## Quick start

```ts
import {
  composeReference,
  generateRID,
  getSubdomain,
  isValidReference,
  parseReference,
} from 'ubkds';

// Generate a fresh RID for a new knowledge set
const rid = generateRID(); // "0A01"

// Build a full UBKDS reference
const ref = composeReference({
  subdomain: 520, // Process Design, Workflow Standards and Execution Frameworks
  function: 2, // Procedures and SOPs
  rid,
});
// → "520.2.0A01"

// Round-trip
parseReference(ref);
// → { subdomain: 520, function: 2, rid: "0A01" }

// Validate strings from external sources
isValidReference('520.2.0A01'); // true
isValidReference('521.2.0A01'); // false (521 not canonical)

// Lookup canonical metadata
getSubdomain(520)?.name;
// → "Process Design, Workflow Standards and Execution Frameworks"
```

---

## What's in the package

UBKDS separates three independent concerns. This package provides the canonical data and rules for all three.

| Layer              | Concern                     | Exports                                        |
| ------------------ | --------------------------- | ---------------------------------------------- |
| **Classification** | What the knowledge is about | `domains`, `subdomains`, `functions` + lookups |
| **Sensitivity**    | Who can access it           | `sensitivityLabels` + scope rules              |
| **Lifecycle**      | What stage it's in          | `lifecycleStates`, `lifecycleTransitions`      |

The **RID engine** (generation, parsing, composition) and **validators** for every layer are also exported.

---

## API reference

### Reference format

```
NNN.N.XXXX
 │  │  │
 │  │  └─ RID  (4 chars from [A-Z 0-9])
 │  └──── Functional subcode (0-9)
 └─────── Sub-domain (000-990, multiples of 10)
```

### Taxonomy data

| Export                 | Type                                                | Description                        |
| ---------------------- | --------------------------------------------------- | ---------------------------------- |
| `domains`              | `readonly UBKDSDomain[]`                            | 10 primary domains (`000`–`900`)   |
| `subdomains`           | `readonly UBKDSSubdomain[]`                         | 100 sub-domains, 10 per primary    |
| `functions`            | `readonly UBKDSFunction[]`                          | 10 functional subcodes (`.0`–`.9`) |
| `sensitivityLabels`    | `readonly SensitivityLabel[]`                       | 6 labels across 3 tiers            |
| `lifecycleStates`      | `readonly LifecycleStateDefinition[]`               | 4 states                           |
| `lifecycleTransitions` | `Record<LifecycleState, readonly LifecycleState[]>` | Map of valid transitions           |

All arrays are frozen at runtime and typed as `readonly`.

### Lookup functions

| Function                             | Returns                                                       |
| ------------------------------------ | ------------------------------------------------------------- |
| `getDomain(code)`                    | `UBKDSDomain \| undefined`                                    |
| `getSubdomain(code)`                 | `UBKDSSubdomain \| undefined`                                 |
| `getSubdomainsForDomain(domainCode)` | `readonly UBKDSSubdomain[]` (empty array if domain not found) |
| `getFunction(code)`                  | `UBKDSFunction \| undefined`                                  |
| `getSensitivityLabel(label)`         | `SensitivityLabel \| undefined`                               |

### RID engine

| Function                                          | Description                                                                                                                               |
| ------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `generateRID(existingRIDs?: ReadonlySet<string>)` | Random 4-char alphanumeric RID, never the reserved default `'0000'`. Pass an exclusion set to avoid collisions with RIDs you already use. |
| `parseReference(ref: string)`                     | Parses `"520.2.0A01"` → `{ subdomain, function, rid }`. Throws on malformed input.                                                        |
| `composeReference({ subdomain, function, rid })`  | Composes parts → reference string. Throws on structurally invalid parts.                                                                  |

**About `DEFAULT_RID` (`'0000'`):** the canonical default RID means _"no explicit named knowledge set — these artifacts share a natural relationship within their sub-domain by default."_ Any artifact in `500.2.0000` is implicitly grouped with every other `500.*.0000` artifact in the same sub-domain. A unique RID is only needed when you want to formally name a knowledge set or when a set spans sub-domains. `generateRID()` never returns `'0000'` — it's reserved.

### Validators

All validators accept `unknown`, return `boolean`, and never throw.

| Function                               | Description                                                              |
| -------------------------------------- | ------------------------------------------------------------------------ |
| `isValidDomain(code)`                  | `code` matches a canonical domain                                        |
| `isValidSubdomain(code)`               | `code` matches a canonical sub-domain                                    |
| `isValidFunction(code)`                | `code` is a canonical functional subcode (0–9)                           |
| `isValidRID(rid)`                      | 4-char string from `[A-Z 0-9]`                                           |
| `isValidReference(ref)`                | Structurally valid AND the subdomain + function exist in the taxonomy    |
| `isValidSensitivityLabel(label)`       | `label` matches one of the 6 canonical labels                            |
| `isValidScopeDimensions(dims)`         | Valid scope structure: 1–3 dimensions, each non-empty, all string values |
| `isValidLifecycleTransition(from, to)` | `from → to` is in the canonical transition map                           |

### Types

| Type                       | Shape                                                                                                 |
| -------------------------- | ----------------------------------------------------------------------------------------------------- |
| `UBKDSDomain`              | `{ code: number; name: string; definition: string }`                                                  |
| `UBKDSSubdomain`           | `{ code: number; domainCode: number; name: string; definition: string; examples: readonly string[] }` |
| `UBKDSFunction`            | `{ code: number; name: string; definition: string }`                                                  |
| `SensitivityLabel`         | `{ tier: SensitivityTier; label: string; description: string; requiresScope: boolean }`               |
| `LifecycleStateDefinition` | `{ state: LifecycleState; mutable: boolean; authoritative: boolean; description: string }`            |
| `UBKDSReference`           | `{ subdomain: number; function: number; rid: string }`                                                |
| `SensitivityTier`          | `'external' \| 'internal' \| 'controlled'`                                                            |
| `LifecycleState`           | `'draft' \| 'revision-minor' \| 'revision-major' \| 'published'`                                      |
| `ReviewCadence`            | `6 \| 12 \| 24`                                                                                       |

### Constants

| Constant                | Value                                         |
| ----------------------- | --------------------------------------------- |
| `UBKDS_VERSION`         | `'1.1'`                                       |
| `DEFAULT_RID`           | `'0000'` (reserved; never randomly generated) |
| `RID_CHARSET`           | `'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'`      |
| `RID_LENGTH`            | `4`                                           |
| `MAX_SCOPE_DIMENSIONS`  | `3`                                           |
| `VALID_REVIEW_CADENCES` | `[6, 12, 24]` (months)                        |

---

## What this package does NOT do

It is a **data + validation library**, not a runtime governance system. By design it does NOT:

- Track artifact inventory (RID assignment, primary/secondary RID coordination) — that's the application layer
- Implement role-based access control or stewardship enforcement — only defines the rules
- Resolve scope dimensions against organization metadata (department, role, location) — only validates structure
- Drive lifecycle transitions automatically (review cadence triggers surface artifacts for review; they don't mutate state)

These belong in a UBKDS-compliant application built on top of this package.

---

## Lifecycle transitions

```
                 ┌────────────────┐
   draft ──────▶ │   published    │ ──┬──▶ revision-minor ──┐
                 │  (authoritative)│   │                     │
                 └────────────────┘   └──▶ revision-major ──┘
                         ▲                                   │
                         └───────────────────────────────────┘
```

Valid: `draft → published`, `published ↔ revision-minor`, `published ↔ revision-major`
Invalid: every transition not shown above, including any state to itself.

---

## Scripts

| Script                  | Purpose                                |
| ----------------------- | -------------------------------------- |
| `npm run build`         | Produce dual ESM/CJS output in `dist/` |
| `npm test`              | Run the test suite (234 tests)         |
| `npm run test:coverage` | Run tests with v8 coverage             |
| `npm run typecheck`     | Type-check without emitting            |
| `npm run lint`          | Lint with ESLint                       |
| `npm run format`        | Format with Prettier                   |

---

## Open items

The package builds, tests, and is licensed. These items remain before a public 1.1.0 release.

- **npm scope:** working name is `ubkds`; final decision (`ubkds` vs `@ubkds/core`) pending
- **Repository visibility:** code currently hosted privately at `kawhite81/ubkds`; will move to the public UBKDS organization once the package is confidence-tested
- **Sub-domain definitions and examples:** populated from the reviewed canonical draft. `getSubdomain(code)?.examples` returns a list of representative document/artifact types that typically reside in that sub-domain — useful as classifier anchors. Examples are illustrative, not exhaustive.

---

## License

This package is licensed under **[CC-BY-ND-4.0](./LICENSE)** (Creative Commons Attribution-NoDerivatives 4.0 International).

You may use it — including in commercial applications — provided you:

- Acknowledge UBKDS.org as the canonical source (suggested attribution: _"Compatible with UBKDS v1.1 (UBKDS.org)"_).
- Do not redistribute modified versions of the canonical taxonomy data while claiming UBKDS compatibility or canonical status.

"UBKDS" is a trademark of the UBKDS Stewardship Body. See [LICENSE](./LICENSE) for full terms.
