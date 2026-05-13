import { RID_CHARSET, RID_LENGTH } from '../types/index.js';

const RID_PATTERN = new RegExp(`^[${RID_CHARSET}]{${String(RID_LENGTH)}}$`);

export function isValidRID(rid: unknown): boolean {
  return typeof rid === 'string' && RID_PATTERN.test(rid);
}
