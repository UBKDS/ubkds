import { DEFAULT_RID, RID_CHARSET, RID_LENGTH } from '../types/index.js';

const TOTAL_RID_SPACE = RID_CHARSET.length ** RID_LENGTH; // 36^4 = 1,679,616

// DEFAULT_RID ('0000') is reserved: it represents "no explicit named knowledge
// set — artifacts share a natural relationship within their sub-domain by
// default." A unique RID is only generated for explicit named knowledge sets,
// so generateRID() never returns DEFAULT_RID.
const GENERATABLE_RID_SPACE = TOTAL_RID_SPACE - 1; // 1,679,615

const EMPTY_EXCLUSION: ReadonlySet<string> = new Set<string>();

export function generateRID(existingRIDs: ReadonlySet<string> = EMPTY_EXCLUSION): string {
  const reservedInExclusion = existingRIDs.has(DEFAULT_RID) ? 1 : 0;
  const generatableExcluded = existingRIDs.size - reservedInExclusion;
  if (generatableExcluded >= GENERATABLE_RID_SPACE) {
    throw new Error(
      `RID character space exhausted: all ${String(GENERATABLE_RID_SPACE)} generatable RIDs are in the exclusion set (the default RID '${DEFAULT_RID}' is permanently reserved).`,
    );
  }

  // 36^4 = 1.67M; even with a large exclusion set the loop converges fast.
  // The size check above guarantees termination.
  for (;;) {
    let rid = '';
    for (let i = 0; i < RID_LENGTH; i++) {
      rid += RID_CHARSET.charAt(Math.floor(Math.random() * RID_CHARSET.length));
    }
    if (rid === DEFAULT_RID) continue;
    if (!existingRIDs.has(rid)) {
      return rid;
    }
  }
}
