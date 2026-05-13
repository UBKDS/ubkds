import type { UBKDSReference } from '../types/index.js';

const REFERENCE_PATTERN = /^(\d{3})\.(\d)\.([A-Z0-9]{4})$/;

export function parseReference(ref: string): UBKDSReference {
  if (typeof ref !== 'string') {
    throw new Error(`Invalid UBKDS reference: expected string, got ${typeof ref}.`);
  }

  const match = REFERENCE_PATTERN.exec(ref);
  if (!match) {
    throw new Error(
      `Invalid UBKDS reference "${ref}": expected format NNN.N.XXXX (3-digit subdomain, 1-digit function, 4-char RID).`,
    );
  }

  const [, subdomainStr, functionStr, rid] = match as unknown as [string, string, string, string];

  return {
    subdomain: Number.parseInt(subdomainStr, 10),
    function: Number.parseInt(functionStr, 10),
    rid,
  };
}
