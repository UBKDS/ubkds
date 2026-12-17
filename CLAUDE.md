# UBKDS npm Package — Claude Code Orchestration

> **Read this file first. Do not read `UBKDS_NPM_PACKAGE_PROJECT_BRIEF.md` unless you need to verify canonical UBKDS data.**

## Project Identity

- **Package name:** `ubkds`
- **Purpose:** Publish the UBKDS v1.1 canonical registry as a zero-dependency TypeScript/JavaScript npm package
- **Canonical source:** https://www.ubkds.org
- **Standard version:** v1.2
- **Package version:** 1.2.x (semver mapped to standard version)

## What This Package Does

Provides structured data, lookup functions, validation, RID generation/parsing, lifecycle state machine, and TypeScript types for the entire UBKDS standard. It is a **data + validation library**, not an application.

## What This Package Does NOT Do

- No UI, no database, no API server
- No RID relationship management (app layer)
- No role-based access control (app layer)
- No Primary Artifact coordination (app layer)
- No runtime dependencies

---

## Workspace Map

Read `.context/PROJECT_MAP.md` for the full folder layout and purpose of each directory.

| Path | Purpose | Context File |
|------|---------|--------------|
| `src/types/` | All TypeScript interfaces, types, enums, constants | `src/types/CONTEXT.md` |
| `src/taxonomy/` | Domain, subdomain, function, sensitivity, lifecycle data + lookups | `src/taxonomy/CONTEXT.md` |
| `src/rid/` | RID generation, parsing, composition | `src/rid/CONTEXT.md` |
| `src/validation/` | Validation functions for all layers | `src/validation/CONTEXT.md` |
| `src/index.ts` | Public API barrel — re-exports only, no logic | `src/CONTEXT.md` |
| `tests/` | Mirrors `src/` structure with `.test.ts` files | `tests/CONTEXT.md` |

**Rule:** Before working in any directory, read its `CONTEXT.md` first.

---

## Build Order

Read `.context/BUILD_ORDER.md` for the detailed implementation sequence.

**Summary — build in this dependency order:**

1. **Project scaffold** — `package.json`, `tsconfig.json`, tooling config
2. **`src/types/`** — all types, interfaces, enums, constants (zero imports from other src/)
3. **`src/taxonomy/`** — data arrays + lookup functions (imports only from `types/`)
4. **`src/rid/`** — generator, parser, composer (imports only from `types/`)
5. **`src/validation/`** — validation functions (imports from `types/`, `taxonomy/`, `rid/`)
6. **`src/index.ts`** — barrel re-exports
7. **`tests/`** — tests for each module, written alongside or immediately after each module
8. **`README.md`** — API docs, install, quick start
9. **Build + publish prep** — dual ESM/CJS output, source maps, `.d.ts` files

**Do not skip ahead.** Each layer depends on the one above it.

---

## Coding Conventions

Read `.context/CONVENTIONS.md` for full standards.

**Quick reference:**

- TypeScript strict mode, target ES2020+
- Dual ESM/CJS output (`"type": "module"` with CJS fallback)
- Vitest for testing
- No runtime dependencies
- Named exports only (no default exports)
- All taxonomy data as `as const` frozen arrays
- Validation functions return `boolean`, lookup functions return `T | undefined`
- Source maps + declaration files (`.d.ts`) included in build

---

## Key Decisions Already Made

| Decision | Resolution |
|----------|-----------|
| Package registry | npm (TypeScript) first, PyPI later |
| RID generation | Random, never sequential |
| RID relationship mgmt | Not in this package |
| Dependencies | Zero runtime deps |
| Versioning | Semver → UBKDS version (1.1.x = UBKDS v1.1) |
| Sensitivity scope logic | Package defines rules; app implements |
| Lifecycle roles | Package defines states/transitions; app implements roles |

## Open Decisions (Do Not Assume)

- **License:** Not yet chosen — leave `LICENSE` file as placeholder
- **npm scope:** `ubkds` vs `@ubkds/core` — use `ubkds` as working name, easy to rename
- **Repository URL:** Not yet set — leave `repository` field in package.json blank

---

## Memory / State

- The project brief (`UBKDS_NPM_PACKAGE_PROJECT_BRIEF.md`) is the **source of truth** for canonical UBKDS data (domains, subdomains, functions, sensitivity labels, lifecycle states, RID rules)
- When implementing taxonomy data, cross-reference against the brief to ensure accuracy
- Do not duplicate the brief's content into context files — point to it

## Tools

- **Package manager:** npm
- **Build:** tsc (TypeScript compiler) with dual output config
- **Test runner:** Vitest
- **Linting:** ESLint with TypeScript plugin (configure in scaffold phase)
- **Formatting:** Prettier (configure in scaffold phase)
