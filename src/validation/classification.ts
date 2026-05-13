import { parseReference } from '../rid/parser.js';
import { functions } from '../taxonomy/functions.js';
import { domains, subdomains } from '../taxonomy/domains.js';

function isInteger(value: unknown): value is number {
  return typeof value === 'number' && Number.isInteger(value);
}

export function isValidDomain(code: unknown): boolean {
  return isInteger(code) && domains.some((d) => d.code === code);
}

export function isValidSubdomain(code: unknown): boolean {
  return isInteger(code) && subdomains.some((s) => s.code === code);
}

export function isValidFunction(code: unknown): boolean {
  return isInteger(code) && functions.some((f) => f.code === code);
}

export function isValidReference(ref: unknown): boolean {
  if (typeof ref !== 'string') return false;
  let parsed;
  try {
    parsed = parseReference(ref);
  } catch {
    return false;
  }
  return isValidSubdomain(parsed.subdomain) && isValidFunction(parsed.function);
}
