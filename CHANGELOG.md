# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html),
mapped to the UBKDS standard version (1.1.x = UBKDS v1.1, 1.2.x = UBKDS v1.2).

## [Unreleased]

_No unreleased changes._

## [1.2.0] - 2026-12-18

Tracks UBKDS v1.2. No codes changed: every domain, sub-domain, function, label,
state and RID code is the same as 1.1.5. Definitions gained wording (below).

### Added
- **Filing rules** (`filingRules`, `FILING_PRINCIPLE`, `filingExamples`): five
  plain-language questions that give an item one reference, with worked
  examples. Anything secondary goes into a knowledge set, never a second code.
- **Shared references** (`SHARED_REFERENCE_RULE`, `UNIQUE_TITLE_RULE`,
  `sharedReferenceChecks`): a reference groups like items and is not unique to
  one item; items that share one are told apart by title or system ID; titles are
  unique within a reference; the System Steward's check when a new item lands on
  a reference already in use.
- **The System Steward role** (`stewardshipRoles`, `STEWARDSHIP_PRINCIPLE`): the
  override holder the standard already named, now defined as a role above the
  Author. Stewardship is the shared responsibility for keeping knowledge accurate
  and current, and every role is a steward. The Author is the artifact's owner;
  the View Audience flags knowledge that is out of date, wrong or missing.
  `StewardshipRoleName` gains `'System Steward'`.
- Types `FilingRule`, `FilingExample`, `SharedReferenceCheck`.

### Changed
- **The name.** UBKDS is the Universal Business Knowledge **Design** System. The
  package description and README say so, and the `decimal-system` keyword is
  replaced by `knowledge-design-system` and `knowledge-standard`. The Dewey
  Decimal nod stays as the origin story (UBKDS.org, About).
- `UBKDS_VERSION` is `'1.2'`.
- **The Domain plane** asks "What is it, and what is it for?" (the sub-domain
  gives its subject, the function its purpose).
- **Each x00 sub-domain is its domain's general home**: its definition gains one
  sentence (an item that covers several of its sub-domains, with none leading,
  goes there), and its examples gain one domain-wide title. 000 also takes an
  item that covers several domains with none leading.
- **Filing rule 1** adds: "This decides what counts as one item, not which code
  it gets."
- **Lifecycle rules**: "Moving through the lifecycle never changes an item's
  classification or sensitivity" replaces "Lifecycle must never control
  classification or sensitivity" (same rule, clearer). "System Stewards" is
  capitalized as the role name.
- **Retired is a lifecycle state** (`lifecycleStates`, `LifecycleState`,
  `lifecycleTransitions`, `RETIRED_VERSIONING`). The standard always ended a
  review in "Retire"; v1.2 names the state. A retired artifact is not
  authoritative and is locked, but kept, not deleted. It keeps its version,
  reference and sensitivity label; its review cycle stops. Any state may move to
  Retired; Retired moves only back to Draft (a System Steward's restore), and a
  restored artifact published again takes the next major version.
- **Authoritative knowledge only** (`AUTHORITATIVE_SCOPE`): the three layers apply
  only to knowledge in an organization's designated authoritative libraries;
  everything else is non-authoritative by default. Every item starts in Draft
  when it is created in, or moved into, an authoritative library.
- **Knowledge item** (`KNOWLEDGE_ITEM_DEFINITION`): also called a knowledge article
  or an artifact; the terms are interchangeable.
- **36 months** joins the default review intervals (`VALID_REVIEW_CADENCES`,
  `ReviewCadence`). The intervals are defaults, not a limit.
- **No en or em dashes** in any definition. Each one is reworded with commas,
  parentheses or a colon; the meaning is unchanged.

### Notes
- UBKDS v1.2 also defines adoption and conformance (UBKDS.org, The Standard):
  an organization uses UBKDS once the Domain layer is in place, and is
  UBKDS-conformant when all three layers are in place, each with its full
  canonical set.

## [1.1.5] - 2026-12-15

### Changed
- **Plain hyphens, no en dashes.** The six sensitivity labels now read
  `External - General`, `External - Scoped`, `Internal - General`,
  `Internal - Scoped`, `Controlled - Restricted` and `Controlled - Confidential`.
  Lifecycle labels and review outcomes read `Revision - Minor` and
  `Revision - Major`. The sub-domain example "3-5 Year Planning Framework" uses a
  hyphen. The first Sensitivity rule reads "Sensitivity defines eligibility, not
  timing."

### Added
- `normalizeSensitivityLabel`. `getSensitivityLabel` and `isValidSensitivityLabel`
  treat an en or em dash as a hyphen, so labels stored before 1.1.5 still match.

## [1.1.4] - 2026-12-15

### Fixed
- `planes`: the second plane is **Sensitivity**, not "Access". The standard
  separates Domain, Sensitivity and Lifecycle so that meaning, access and change
  can be governed independently; access is what the Sensitivity plane controls.
  `PlaneName` is now `'Domain' | 'Sensitivity' | 'Lifecycle'`.

### Added
- `governs` on each plane (`'meaning'`, `'access'`, `'change'`) and the
  `PlaneConcern` type. Plane descriptions now follow the standard's wording
  ("Meaning is anchored in Domain", "Access is controlled through Sensitivity",
  "Change is managed through Lifecycle").

## [1.1.3] - 2026-12-15

Adds the rest of the UBKDS v1.1 model as data. No change to existing data,
validators or the RID engine; everything already exported works as before.

### Added
- `planes`: the three independent planes in order (named Domain, Access,
  Lifecycle in this release; corrected in 1.1.4). The Domain plane includes the function (what an artifact is about,
  and how it is used). Types `UBKDSPlane`, `PlaneName`.
- `UBKDS_MODEL`: "Meaning should be stable. Access should be intentional.
  Change should be visible."
- `label` on every `lifecycleStates` entry: `Draft`, `Revision - Minor`,
  `Revision - Major`, `Published`.
- `lifecycleVersioning`: the version and review-cycle result of each publish
  (v1.0 and cycle starts; minor leaves the cycle; major resets it). Types
  `LifecycleVersioningRule`, `ReviewCycleEffect`.
- `LIFECYCLE_RULES` (5 core rules) and `REVIEW_OUTCOMES` (4 outcomes).
- `stewardshipRoles`: Author, Contributor, View Audience, as reference
  definitions (the package still does not enforce roles). Types
  `StewardshipRole`, `StewardshipRoleName`.
- `SENSITIVITY_RULES` (5 core rules) and `SCOPE_LOGIC` (`OR` within a scope
  dimension, `AND` across dimensions).

## [1.1.2] - 2026-12-14

Documentation only. No code, API, or behavior changes.

### Documentation
- README: states the canonical scope rule for Scoped labels (OR logic within a
  scope dimension, AND logic across dimensions) next to `isValidScopeDimensions`,
  with an example. No code, API, or behavior changes.

## [1.1.1] - 2026-05-20

Documentation and metadata corrections. No code, API, or behavior changes:
the RID engine, types, taxonomy data, and validators are all unchanged.

### Fixed
- `package.json` `description` mis-expanded the standard's name as "Universal
  Business Knowledge **Data Standard**", corrected to the canonical
  "Universal Business Knowledge **Decimal System**". The `data-standard`
  keyword was likewise changed to `decimal-system`. (The README and project
  brief already carried the correct name.)

### Changed (documentation)
- Clarified RID scope in the README and the project brief: a named
  (non-default) RID is a **global** identifier across the entire taxonomy:
  the same named RID under different sub-domains denotes one knowledge set
  spanning them. The earlier wording left this ambiguous, and the project
  brief's "1,679,616 unique values per sub-domain" phrasing wrongly implied a
  per-sub-domain RID namespace. `DEFAULT_RID` (`'0000'`) is documented as the
  sole exception (implicit within-sub-domain grouping only).
- Removed the stale pre-publication wording. The README "Open items" section
  and the v1.1.0 "Pending" notes claimed the package was "not yet published
  to npm" and that the npm name was undecided. Both are now resolved.

### Release status
- The package is published on the public npm registry as `ubkds`
  (`npm install ubkds`). The npm name is finalized as the unscoped `ubkds`.

## [1.1.0] - 2026-05-13

Initial public release of the UBKDS canonical npm package.

### Added
- Initial implementation of the UBKDS v1.1 canonical registry
- Taxonomy data: 10 primary domains, 100 sub-domains, 10 functional subcodes
- All 100 sub-domains populated with canonical 1-2 sentence definitions and 5
  representative document/artifact types each (`UBKDSSubdomain.examples`),
  sourced from the reviewed UBKDS v1.1 draft
- Sensitivity layer: 6 canonical labels across 3 tiers, scope dimension rules
- Lifecycle layer: 4 states + valid transition map
- RID engine: random generation with collision avoidance, parsing, composition
- Validators for classification, sensitivity, lifecycle, and RID format
- TypeScript types, interfaces, and constants for the full standard
- Dual ESM/CJS build pipeline via two tsc configs + post-build CJS fixup
- 234 unit + integration tests (Vitest)
- ESLint flat config with strict type-checked rules, Prettier formatting
- Licensed under CC-BY-ND-4.0 with UBKDS attribution preamble

### Design notes
- `generateRID()` reserves `DEFAULT_RID` (`'0000'`) and will never return it.
  The default RID semantically means "no explicit named knowledge set;
  artifacts share a natural relationship within their sub-domain by default."
  Callers that explicitly want the default use `DEFAULT_RID` directly.
- `UBKDSSubdomain.definition` is typed as `string` (not nullable). All 100
  definitions ship populated; the field is canonical metadata, not optional.
- `UBKDSSubdomain.examples` is a `readonly string[]` of representative
  document/artifact types per sub-domain. Examples are illustrative anchors
  for classifiers, not an exhaustive catalogue.

### Pending (resolved in 1.1.1)
- npm publication: now published to the public npm registry as `ubkds`
  (`npm install ubkds`).
- npm scope decision: finalized as the unscoped name `ubkds`.
