# src/types/ — Type Definitions and Constants

> **Layer 0.** This module has NO internal imports. Everything else depends on it.

## What Lives Here

A single `index.ts` file containing:

### Interfaces
- `UBKDSDomain` — `{ readonly code: number; readonly name: string; readonly definition: string }`
- `UBKDSSubdomain` — `{ readonly code: number; readonly domainCode: number; readonly name: string; readonly definition: string }`
- `UBKDSFunction` — `{ readonly code: number; readonly name: string; readonly definition: string }`
- `SensitivityLabel` — `{ readonly tier: SensitivityTier; readonly label: string; readonly description: string; readonly requiresScope: boolean }`
- `LifecycleStateDefinition` — `{ readonly state: LifecycleState; readonly mutable: boolean; readonly authoritative: boolean; readonly description: string }`
- `UBKDSReference` — `{ readonly subdomain: number; readonly function: number; readonly rid: string }`

### Type Unions (string literals, NOT enums)
- `SensitivityTier` — `'external' | 'internal' | 'controlled'`
- `LifecycleState` — `'draft' | 'revision-minor' | 'revision-major' | 'published'`
- `ReviewCadence` — `6 | 12 | 24`

### Constants
- `UBKDS_VERSION = '1.1'`
- `DEFAULT_RID = '0000'`
- `RID_CHARSET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'`
- `RID_LENGTH = 4`
- `MAX_SCOPE_DIMENSIONS = 3`
- `VALID_REVIEW_CADENCES = [6, 12, 24] as const`

## What Does NOT Live Here

- No data arrays (those go in `taxonomy/`)
- No functions (those go in `taxonomy/`, `rid/`, or `validation/`)
- No runtime logic of any kind

## Import Rules

- This module imports NOTHING from `src/`
- Every other module in `src/` imports types from here via `import type { ... } from '../types'`
