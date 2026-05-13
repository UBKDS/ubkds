# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html),
mapped to the UBKDS standard version (1.1.x = UBKDS v1.1).

## [Unreleased]

_No unreleased changes._

## [1.1.0] - 2026-05-13

Initial public release of the UBKDS canonical npm package.

### Added
- Initial implementation of the UBKDS v1.1 canonical registry
- Taxonomy data: 10 primary domains, 100 sub-domains, 10 functional subcodes
- All 100 sub-domains populated with canonical 1–2 sentence definitions and 5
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
  The default RID semantically means "no explicit named knowledge set —
  artifacts share a natural relationship within their sub-domain by default."
  Callers that explicitly want the default use `DEFAULT_RID` directly.
- `UBKDSSubdomain.definition` is typed as `string` (not nullable). All 100
  definitions ship populated; the field is canonical metadata, not optional.
- `UBKDSSubdomain.examples` is a `readonly string[]` of representative
  document/artifact types per sub-domain. Examples are illustrative anchors
  for classifiers, not an exhaustive catalogue.

### Pending
- npm publication: package not yet published to the npm registry. Consumers
  may install directly from this repository via
  `npm install github:UBKDS/ubkds` in the interim.
- npm scope decision: working name is `ubkds`; final form (`ubkds` vs
  `@ubkds/core`) pending.
