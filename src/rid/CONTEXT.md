# src/rid/: RID Engine

> **Layer 1.** Imports only from `types/`. Does NOT import from `taxonomy/` or `validation/`.

## What Lives Here

### generator.ts
- `generateRID(existingRIDs?: ReadonlySet<string>): string`
- Generates a random 4-character alphanumeric RID from `RID_CHARSET`
- Accepts an optional exclusion set to avoid collisions
- Each character selected independently and randomly from the 36-char space (A-Z, 0-9)
- Never produces sequential or predictable output
- Throws only if the entire character space is exhausted (36^4 = 1,679,616 values, so effectively impossible)

### parser.ts
- `parseReference(ref: string): UBKDSReference`
- Input format: `"520.2.0A01"` (subdomain.function.RID)
- Output: `{ subdomain: 520, function: 2, rid: '0A01' }`
- Throws `Error` with descriptive message on invalid input
- Parsing is structural only: it does NOT validate that the subdomain/function codes exist in the taxonomy

### composer.ts
- `composeReference(ref: UBKDSReference): string`
- Input: `{ subdomain: 520, function: 2, rid: '0A01' }`
- Output: `"520.2.0A01"`
- Throws `Error` on structurally invalid parts (e.g., function code not 0-9, RID wrong length)
- Composition is structural only: it does NOT validate against taxonomy

## Key Design Decisions

- **Parser and composer are structural, not semantic.** They handle string ↔ object conversion. They do NOT check if a subdomain code exists in the taxonomy. That's `validation/`'s job.
- **Round-trip guarantee:** `composeReference(parseReference(validRef))` must equal `validRef` for any structurally valid reference
- **RID format:** Exactly 4 characters, each A-Z or 0-9, uppercase only
- **Reference format:** `NNN.N.XXXX` where NNN = 3-digit subdomain (000-990), N = single digit function (0-9), XXXX = 4-char RID

## What Does NOT Live Here

- No taxonomy data or lookups
- No validation against canonical data (that's `validation/`)
- No RID relationship management (that's the app layer, entirely out of scope)
