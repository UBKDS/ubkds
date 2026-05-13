# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html),
mapped to the UBKDS standard version (1.1.x = UBKDS v1.1).

## [Unreleased]

### Added
- Initial implementation of the UBKDS v1.1 canonical registry
- Taxonomy data: 10 primary domains, 100 sub-domains, 10 functional subcodes
- Sensitivity layer: 6 canonical labels across 3 tiers, scope dimension rules
- Lifecycle layer: 4 states + valid transition map
- RID engine: random generation with collision avoidance, parsing, composition
- Validators for classification, sensitivity, lifecycle, and RID format
- TypeScript types, interfaces, and constants for the full standard
- Dual ESM/CJS build pipeline via two tsc configs + post-build CJS fixup
- 230 unit + integration tests (Vitest)
- ESLint flat config with strict type-checked rules, Prettier formatting
- Licensed under CC-BY-ND-4.0 with UBKDS attribution preamble

### Changed
- **Sub-domain definitions populated.** All 100 sub-domains now ship with
  canonical 1–2 sentence definitions sourced from the reviewed UBKDS v1.1
  draft. `UBKDSSubdomain.definition` is therefore typed as `string` (not
  `string | null`); this is a breaking type change relative to the
  previous pre-release shape.
- **New field: `UBKDSSubdomain.examples: readonly string[]`.** Each
  sub-domain now carries five representative document/artifact types
  (e.g., "SOP Template", "Press Release Template") as illustrative
  classification anchors. Examples are not exhaustive.
- `generateRID()` now reserves `DEFAULT_RID` (`'0000'`) and will never return
  it. The default RID semantically means "no explicit named knowledge set —
  artifacts share a natural relationship within their sub-domain by default";
  randomly returning it would conflict with that convention. Unchanged for
  callers that want the default — they continue to use `DEFAULT_RID` directly.

### Pending
- npm scope (`ubkds` vs `@ubkds/core`)
- Repository visibility (currently private under `kawhite81/ubkds`; will move
  to the public UBKDS organization once stabilized)
