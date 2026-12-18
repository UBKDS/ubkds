# ubkds

The **UBKDS v1.2** canonical registry as a zero-dependency npm package: taxonomy data, lookup helpers, RID generation/parsing, validation functions, and TypeScript types for the **Universal Business Knowledge Design System**.

> Canonical standard: [https://www.ubkds.org](https://www.ubkds.org)
> Package version `1.2.x` maps to UBKDS standard version **v1.2**.

> **Status:** v1.2.0. UBKDS v1.2 settles the name (the Universal Business Knowledge Design System) and adds adoption and conformance; no codes, labels, states or RIDs changed. Published on npm as [`ubkds`](https://www.npmjs.com/package/ubkds). Licensed under [CC-BY-ND-4.0](#license). 252 tests passing.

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

UBKDS separates three independent planes, **Domain, Sensitivity and Lifecycle**, so that meaning, access and change can be governed independently. No plane controls another. This package provides the canonical data and rules for all three (`planes`), plus the model statement (`UBKDS_MODEL`): _"Meaning should be stable. Access should be intentional. Change should be visible."_

| Plane           | Governs | Question                        | Exports                                                                                                                    |
| --------------- | ------- | ------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| **Domain**      | Meaning | What is it, and what is it for? | `domains`, `subdomains`, `functions` + lookups, `filingRules`                                                              |
| **Sensitivity** | Access  | Who can access it?              | `sensitivityLabels`, `SENSITIVITY_RULES`, `SCOPE_LOGIC`                                                                    |
| **Lifecycle**   | Change  | What stage is it in?            | `lifecycleStates`, `lifecycleTransitions`, `lifecycleVersioning`, `LIFECYCLE_RULES`, `REVIEW_OUTCOMES`, `stewardshipRoles` |

The three layers apply only to authoritative knowledge, held in the libraries an organization designates as authoritative; working files, personal drafts, notes and email are non-authoritative by default and need none of them (`AUTHORITATIVE_SCOPE`). A knowledge item is also called a knowledge article or an artifact (`KNOWLEDGE_ITEM_DEFINITION`).

The Domain plane says what an item is and what it's for: the sub-domain gives its subject, the function its purpose.

Stewardship is the shared responsibility for keeping knowledge accurate and current. Every role is a steward, each with different rights (`stewardshipRoles`, `STEWARDSHIP_PRINCIPLE`): System Stewards hold override rights over every lifecycle state; the Author is the artifact's owner and publishes; Contributors edit while it is open; the View Audience reads it and flags knowledge that is out of date, wrong or missing.

## Filing an item

UBKDS v1.2 carries the filing rules: five plain-language questions that give an item one reference. They can be used by knowledge managers and by tools that support UBKDS (`filingRules`).

1. **Does it change as one piece?** If one part can be updated without re-approving the rest, split it. Each part is its own item, and the container becomes a knowledge set. When in doubt, split.
2. **What is it for?** Say its purpose in one sentence, from the point of view of the organization that issued it. A collection is about its purpose, not its contents.
3. **What is most of it about?** That's the sub-domain.
4. **Can't pick one?** Two subjects: the one it exists for; if that doesn't settle it, the lower number. Three or more with none leading: go up. One domain goes to its first sub-domain (x00); several domains go to 000.
5. **What does most of it do?** That's the function. Its format or name doesn't count. On a tie, the lowest number from .1 to .9 wins; .0 only when the whole item is an overview.

Anything secondary goes into a knowledge set, never a second code (`FILING_PRINCIPLE`).

Within one domain: an item that covers several sub-domains of the same domain, with none leading, goes to that domain's first sub-domain (x00). Across domains: an item that covers several domains, with none leading, goes to 000. No codes were added for this.

Worked examples are in `filingExamples`:

```ts
import { filingExamples } from 'ubkds';

filingExamples.find((e) => e.item === 'New Hire Binder')?.result;
// → "220" (its purpose is onboarding)
```

### Items that share a reference

A UBKDS reference says what an item is and what it's for, so it groups like items together. It is not unique to one item: many standalone items can share a reference, each with its own lifecycle. Each one is told apart by its title or by its unique ID in the system that holds it (`SHARED_REFERENCE_RULE`).

Titles are unique within a reference (`UNIQUE_TITLE_RULE`). When a new item lands on a reference that already holds items, the System Steward checks whether it is a duplicate (merge or retire one), related (form a knowledge set) or independent (both stay on 0000) (`sharedReferenceChecks`).

The **RID engine** (generation, parsing, composition) and **validators** for every layer are also exported.

---

## The mental model

Think of UBKDS the way you think of country codes (ISO 3166), language codes (ISO 639), or currency codes (ISO 4217), but for **business knowledge**. This package is the official, machine-readable copy of that standard, so anyone building software can install it and have the canonical taxonomy at their fingertips with full type safety.

The value isn't in the code being clever; it's mostly lookups and regexes. The value is in **one place** carrying the canonical data, **one** way to validate it, and **one** version that ships through `npm` so every consumer stays current automatically as the standard evolves (v1.1 → v1.2 → v2.0).

---

## What this package does NOT do

By design, this is a _data + validation library_, not a runtime governance system:

- **Does not track artifact inventory**: RID assignment, primary/secondary RID coordination across artifacts. That's the application layer.
- **Does not implement role-based access control**: it defines sensitivity rules; the application enforces them.
- **Does not resolve scope dimensions** against organization metadata (departments, roles, locations): it validates structure; the application resolves identities.
- **Does not drive lifecycle transitions automatically**: review cadence surfaces artifacts for review; it does not mutate state.

These belong in a UBKDS-compliant application built on top of this package. See the [Future packages](#future-packages-planned) section for adjacent capabilities planned as separate packages.

---

## Use cases

**Internal knowledge management app.** A wiki or SOP repository where knowledge managers create artifacts, classify them with a UBKDS sub-domain + function, get a RID via `generateRID()`, and stamp the artifact's metadata with `composeReference(...)`. Lifecycle transitions are gated by `isValidLifecycleTransition()`. Without this package, the team would hand-build the 100 sub-domains in TypeScript and drift away from the canonical source over time.

**Document permissions automation.** An IT team auto-provisions access to documents based on UBKDS sensitivity labels and scope dimensions. The package validates that the metadata is well-formed (`isValidSensitivityLabel`, `isValidScopeDimensions`); the team's own code resolves scopes against an HRIS feed and writes the access list to SharePoint, Google Drive, or wherever permissions live.

**AI assistant grounding (RAG).** Documents in a vector store are tagged with UBKDS references. When a user asks about incident response, the retrieval layer filters chunks to `subdomain: 960` (Crisis Management) before semantic search, and the chatbot displays `getSubdomain(960)?.name` in citations. Sensitivity filtering keeps `Controlled - Confidential` chunks out of unauthorized responses.

**CMS / DAM plugin.** A vendor selling a "UBKDS Classifier" plugin for Sanity, Strapi, or Contentful imports `domains`, `subdomains`, `functions` and renders cascading dropdowns. Validates on save with `isValidReference()`. The vendor's marketing page reads _"Compatible with UBKDS v1.1 (UBKDS.org)"_, the exact attribution string the [LICENSE](./LICENSE) requires.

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

| Export                  | Type                                                | Description                                                                                 |
| ----------------------- | --------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| `domains`               | `readonly UBKDSDomain[]`                            | 10 primary domains (`000` to `900`)                                                         |
| `subdomains`            | `readonly UBKDSSubdomain[]`                         | 100 sub-domains, 10 per primary                                                             |
| `functions`             | `readonly UBKDSFunction[]`                          | 10 functional subcodes (`.0` to `.9`)                                                       |
| `sensitivityLabels`     | `readonly SensitivityLabel[]`                       | 6 labels across 3 tiers                                                                     |
| `lifecycleStates`       | `readonly LifecycleStateDefinition[]`               | 5 states, including Retired                                                                 |
| `lifecycleTransitions`  | `Record<LifecycleState, readonly LifecycleState[]>` | Map of valid transitions                                                                    |
| `lifecycleVersioning`   | `readonly LifecycleVersioningRule[]`                | What each publish does to the version and review cycle                                      |
| `stewardshipRoles`      | `readonly StewardshipRole[]`                        | System Steward, Author, Contributor, View Audience (reference only; the app enforces roles) |
| `planes`                | `readonly UBKDSPlane[]`                             | Domain, Sensitivity, Lifecycle, in order                                                    |
| `filingRules`           | `readonly FilingRule[]`                             | The five filing questions, in order                                                         |
| `filingExamples`        | `readonly FilingExample[]`                          | Worked examples of the filing rules                                                         |
| `sharedReferenceChecks` | `readonly SharedReferenceCheck[]`                   | The steward check when a new item lands on a reference already in use                       |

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

**RID scope: a named RID is global.** A named (non-default) RID is a **global identifier across the entire taxonomy**, not a per-sub-domain one. The same named RID appearing under different sub-domains or functional subcodes denotes a **single knowledge set that spans them**. For example, `520.2.A1B2` and `730.4.A1B2` both belong to knowledge set `A1B2`. The RID's 36⁴ = 1,679,616-value space is therefore one global namespace, not a separate space per sub-domain.

**About `DEFAULT_RID` (`'0000'`):** the default RID is the single exception to the rule above. It means _"no explicit named knowledge set"_, the ungrouped baseline. Default-RID artifacts are **not** joined into one global set; instead, artifacts that carry `0000` _and_ share a sub-domain have only an implicit natural relationship within that sub-domain (`500.2.0000` relates to other `500.*.0000` artifacts in sub-domain 500, but not to `700.*.0000`). A unique named RID is assigned only when you want to formally name a knowledge set, especially one that crosses sub-domains. `generateRID()` never returns `'0000'`; it's reserved.

### Validators

All validators accept `unknown`, return `boolean`, and never throw.

| Function                               | Description                                                              |
| -------------------------------------- | ------------------------------------------------------------------------ |
| `isValidDomain(code)`                  | `code` matches a canonical domain                                        |
| `isValidSubdomain(code)`               | `code` matches a canonical sub-domain                                    |
| `isValidFunction(code)`                | `code` is a canonical functional subcode (0-9)                           |
| `isValidRID(rid)`                      | 4-char string from `[A-Z 0-9]`                                           |
| `isValidReference(ref)`                | Structurally valid AND the subdomain + function exist in the taxonomy    |
| `isValidSensitivityLabel(label)`       | `label` matches one of the 6 canonical labels                            |
| `isValidScopeDimensions(dims)`         | Valid scope structure: 1-3 dimensions, each non-empty, all string values |
| `isValidLifecycleTransition(from, to)` | `from → to` is in the canonical transition map                           |

**Scope rule (Scoped labels).** A scope is 1-3 dimensions, and each dimension holds one or more values (for example `[['HR', 'Finance'], ['Orlando']]`). The standard applies **OR logic within a scope dimension, AND logic across dimensions**: a person must match at least one value in every dimension. The example above reads "HR or Finance, and Orlando." `isValidScopeDimensions` checks this structure; resolving people against it is the application's job.

### Types

| Type                       | Shape                                                                                                                              |
| -------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| `UBKDSDomain`              | `{ code: number; name: string; definition: string }`                                                                               |
| `UBKDSSubdomain`           | `{ code: number; domainCode: number; name: string; definition: string; examples: readonly string[] }`                              |
| `UBKDSFunction`            | `{ code: number; name: string; definition: string }`                                                                               |
| `SensitivityLabel`         | `{ tier: SensitivityTier; label: string; description: string; requiresScope: boolean }`                                            |
| `LifecycleStateDefinition` | `{ state: LifecycleState; label: string; mutable: boolean; authoritative: boolean; description: string }`                          |
| `LifecycleVersioningRule`  | `{ from: LifecycleState; to: 'published'; versionResult: string; reviewCycle: ReviewCycleEffect }`                                 |
| `StewardshipRole`          | `{ role: StewardshipRoleName; publishRights: boolean; editRights: boolean; description: string }`                                  |
| `UBKDSPlane`               | `{ order: 1 \| 2 \| 3; name: PlaneName; governs: PlaneConcern; question: string; covers: readonly string[]; description: string }` |
| `PlaneConcern`             | `'meaning' \| 'access' \| 'change'`                                                                                                |
| `PlaneName`                | `'Domain' \| 'Sensitivity' \| 'Lifecycle'`                                                                                         |
| `StewardshipRoleName`      | `'System Steward' \| 'Author' \| 'Contributor' \| 'View Audience'`                                                                 |
| `ReviewCycleEffect`        | `'starts' \| 'unchanged' \| 'resets'`                                                                                              |
| `UBKDSReference`           | `{ subdomain: number; function: number; rid: string }`                                                                             |
| `SensitivityTier`          | `'external' \| 'internal' \| 'controlled'`                                                                                         |
| `LifecycleState`           | `'draft' \| 'revision-minor' \| 'revision-major' \| 'published' \| 'retired'`                                                      |
| `ReviewCadence`            | `6 \| 12 \| 24 \| 36` (defaults, not a limit)                                                                                      |
| `FilingRule`               | `{ step: 1 \| 2 \| 3 \| 4 \| 5; question: string; rule: string }`                                                                  |
| `FilingExample`            | `{ item: string; subdomain: number \| null; function: number \| null; result: string; why: string; steps: readonly number[] }`     |
| `SharedReferenceCheck`     | `{ finding: 'duplicate' \| 'related' \| 'independent'; action: string }`                                                           |

### Constants

| Constant                | Value                                                                                                            |
| ----------------------- | ---------------------------------------------------------------------------------------------------------------- |
| `UBKDS_VERSION`         | `'1.2'`                                                                                                          |
| `DEFAULT_RID`           | `'0000'` (reserved; never randomly generated)                                                                    |
| `RID_CHARSET`           | `'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'`                                                                         |
| `RID_LENGTH`            | `4`                                                                                                              |
| `MAX_SCOPE_DIMENSIONS`  | `3`                                                                                                              |
| `VALID_REVIEW_CADENCES` | `[6, 12, 24, 36]` (months; the default intervals, not a limit: an organization may add its own)                  |
| `UBKDS_MODEL`           | `'Meaning should be stable. Access should be intentional. Change should be visible.'`                            |
| `SCOPE_LOGIC`           | `{ withinDimension: 'OR', acrossDimensions: 'AND' }`                                                             |
| `SENSITIVITY_RULES`     | The 5 core rules of the Sensitivity plane                                                                        |
| `LIFECYCLE_RULES`       | The 5 core rules of the Lifecycle plane                                                                          |
| `REVIEW_OUTCOMES`       | `'Renew at current version'`, `'Transition to Revision - Minor'`, `'Transition to Revision - Major'`, `'Retire'` |
| `FILING_PRINCIPLE`      | Anything secondary goes into a knowledge set, never a second code                                                |
| `SHARED_REFERENCE_RULE` | A reference classifies; items that share one are told apart by title or system ID                                |
| `UNIQUE_TITLE_RULE`     | Titles are unique within a reference                                                                             |

---

## Lifecycle transitions

```
                 ┌────────────────┐
   draft ──────▶ │   published    │ ──┬──▶ revision-minor ──┐
     ▲           │  (authoritative)│   │                     │
     │           └────────────────┘   └──▶ revision-major ──┘
     │                   ▲                                   │
     │                   └───────────────────────────────────┘
     │
     └── retired ◀── any state (retire); retired ──▶ draft (restore)
```

Valid: `draft → published`, `published ↔ revision-minor`, `published ↔ revision-major`, any state `→ retired`, `retired → draft`
Invalid: every transition not shown above, including any state to itself.

**Retired** is how old or outdated knowledge is archived: taken out of use on purpose, not authoritative, locked, kept rather than deleted. It keeps its last version, reference and sensitivity label, and its review cycle stops. An Author may retire a Draft or Published artifact; a System Steward may retire from any state, and only a System Steward may restore one (back to Draft; published again, it takes the next major version, `RETIRED_VERSIONING`). Deletion is not a lifecycle step: it follows the organization's records retention rules.

Each state carries its display `label` (`Draft`, `Revision - Minor`, `Revision - Major`, `Published`, `Retired`). `lifecycleVersioning` gives the result of each publish: Draft → Published makes v1.0 and starts the review cycle; a minor revision makes v1.x → v1.(x+1) and leaves the cycle unchanged; a major revision makes v1.x → v2.0 and resets it. A review (by default every 6, 12, 24 or 36 months; an organization may add its own intervals) surfaces an artifact for deliberate evaluation and never changes its state by itself; it ends in one of `REVIEW_OUTCOMES`.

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

## Future packages (planned)

This package is intentionally narrow: canonical data and validation, nothing else. Adjacent capabilities are planned as separate packages so each can have appropriate scope, licensing, and contribution model:

| Planned package           | Purpose                                                                                                                                                                                                         |
| ------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ubkds-seal`              | Official UBKDS seal visual assets (SVG, PNG, brand kit). Trademark-licensed separately from the data.                                                                                                           |
| `ubkds-templates`         | Notation block templates and artifact header generators (HTML, Markdown, PDF metadata, slide footers). Takes a `UBKDSReference` + sensitivity + lifecycle and produces formatted output. Permissively licensed. |
| `ubkds-templates-contrib` | Community-contributed templates curated against a quality bar. Templates are classified by their own UBKDS reference (a template for the `.5` function in a given sub-domain, so it eats its own dog food).     |

These will be released as the standard matures. This package will never gain UI, rendering, or visual-asset concerns. Install one or more adjacent packages when you need those.

---

## License

This package is licensed under **[CC-BY-ND-4.0](./LICENSE)** (Creative Commons Attribution-NoDerivatives 4.0 International).

You may use it, including in commercial applications, provided you:

- Acknowledge UBKDS.org as the canonical source (suggested attribution: _"Compatible with UBKDS v1.1 (UBKDS.org)"_).
- Do not redistribute modified versions of the canonical taxonomy data while claiming UBKDS compatibility or canonical status.

"UBKDS" is a trademark of the UBKDS Stewardship Body. See [LICENSE](./LICENSE) for full terms.
