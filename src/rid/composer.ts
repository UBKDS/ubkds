import type { UBKDSReference } from '../types/index.js';
import { RID_CHARSET, RID_LENGTH } from '../types/index.js';

const RID_PATTERN = new RegExp(`^[${RID_CHARSET}]{${String(RID_LENGTH)}}$`);

export function composeReference(ref: UBKDSReference): string {
  const { subdomain, function: fn, rid } = ref;

  if (!Number.isInteger(subdomain) || subdomain < 0 || subdomain > 999) {
    throw new Error(`Invalid subdomain "${String(subdomain)}": expected integer in 0..999.`);
  }

  if (!Number.isInteger(fn) || fn < 0 || fn > 9) {
    throw new Error(`Invalid function code "${String(fn)}": expected integer in 0..9.`);
  }

  if (typeof rid !== 'string' || !RID_PATTERN.test(rid)) {
    throw new Error(
      `Invalid RID "${rid}": expected ${String(RID_LENGTH)} characters from [${RID_CHARSET}].`,
    );
  }

  return `${subdomain.toString().padStart(3, '0')}.${fn.toString()}.${rid}`;
}
