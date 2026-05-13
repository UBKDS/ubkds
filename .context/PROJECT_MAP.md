# Project Map

> Complete folder layout. Every directory and its purpose.

```
ubkds/
├── CLAUDE.md                       ← START HERE. Master orchestration file.
├── UBKDS_NPM_PACKAGE_PROJECT_BRIEF.md  ← Canonical UBKDS data reference. Read only when verifying taxonomy data.
├── .context/                       ← Project-level context files (you are here)
│   ├── PROJECT_MAP.md              ← This file — folder layout + purpose
│   ├── BUILD_ORDER.md              ← Implementation sequence with dependencies
│   └── CONVENTIONS.md              ← Coding standards, naming, patterns
│
├── src/                            ← All source code
│   ├── CONTEXT.md                  ← Module boundaries, export rules, barrel strategy
│   ├── index.ts                    ← Public API barrel file — re-exports only
│   │
│   ├── types/                      ← LAYER 0: Foundation — no internal imports
│   │   ├── CONTEXT.md              ← What types go here, naming patterns
│   │   └── index.ts                ← All interfaces, types, enums, constants
│   │
│   ├── taxonomy/                   ← LAYER 1: Data + Lookups — imports from types/ only
│   │   ├── CONTEXT.md              ← Data modeling approach, lookup patterns
│   │   ├── domains.ts              ← 10 primary domains + 100 sub-domains
│   │   ├── functions.ts            ← 10 functional subcodes
│   │   ├── sensitivity.ts          ← 6 sensitivity labels, 3 tiers, scope rules
│   │   └── lifecycle.ts            ← 4 lifecycle states, transition map, versioning
│   │
│   ├── rid/                        ← LAYER 1: RID Engine — imports from types/ only
│   │   ├── CONTEXT.md              ← RID rules, generation strategy, parsing format
│   │   ├── generator.ts            ← Random RID generation, collision avoidance
│   │   ├── parser.ts               ← Parse "520.2.0A01" → components
│   │   └── composer.ts             ← Compose components → "520.2.0A01"
│   │
│   └── validation/                 ← LAYER 2: Validators — imports from types/, taxonomy/, rid/
│       ├── CONTEXT.md              ← Validation patterns, return conventions
│       ├── classification.ts       ← Domain, subdomain, function, full reference validation
│       ├── sensitivity.ts          ← Sensitivity label + scope dimension validation
│       ├── lifecycle.ts            ← Lifecycle transition validation
│       └── rid.ts                  ← RID format validation
│
├── tests/                          ← Mirrors src/ structure exactly
│   ├── CONTEXT.md                  ← Test strategy, naming, coverage expectations
│   ├── taxonomy/
│   │   ├── domains.test.ts
│   │   ├── functions.test.ts
│   │   ├── sensitivity.test.ts
│   │   └── lifecycle.test.ts
│   ├── rid/
│   │   ├── generator.test.ts
│   │   ├── parser.test.ts
│   │   └── composer.test.ts
│   └── validation/
│       ├── classification.test.ts
│       ├── sensitivity.test.ts
│       ├── lifecycle.test.ts
│       └── rid.test.ts
│
├── package.json
├── tsconfig.json
├── tsconfig.build.json             ← Build-specific config (excludes tests)
├── vitest.config.ts
├── .eslintrc.json
├── .prettierrc
├── .gitignore
├── README.md
├── LICENSE                         ← Placeholder until license decision
└── CHANGELOG.md
```

## Dependency Graph (Layers)

```
Layer 0:  types/          ← Foundation. No internal imports.
              ↑
Layer 1:  taxonomy/  rid/ ← Data + Engine. Import from types/ only. No cross-imports.
              ↑        ↑
Layer 2:  validation/     ← Validators. May import from types/, taxonomy/, rid/.
              ↑
Barrel:   index.ts        ← Re-exports everything. No logic.
```

**Strict rule:** No circular imports. No upward imports. No cross-imports within the same layer (taxonomy/ must not import from rid/ or vice versa).
