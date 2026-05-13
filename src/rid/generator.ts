import { RID_CHARSET, RID_LENGTH } from '../types/index.js';

const TOTAL_RID_SPACE = RID_CHARSET.length ** RID_LENGTH; // 36^4 = 1,679,616

const EMPTY_EXCLUSION: ReadonlySet<string> = new Set<string>();

export function generateRID(existingRIDs: ReadonlySet<string> = EMPTY_EXCLUSION): string {
  if (existingRIDs.size >= TOTAL_RID_SPACE) {
    throw new Error(
      `RID character space exhausted: all ${String(TOTAL_RID_SPACE)} possible RIDs are in the exclusion set.`,
    );
  }

  // 36^4 = 1.67M; even with a large exclusion set the loop converges fast.
  // The size check above guarantees termination.
  for (;;) {
    let rid = '';
    for (let i = 0; i < RID_LENGTH; i++) {
      rid += RID_CHARSET.charAt(Math.floor(Math.random() * RID_CHARSET.length));
    }
    if (!existingRIDs.has(rid)) {
      return rid;
    }
  }
}
