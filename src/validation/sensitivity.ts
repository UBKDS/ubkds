import { MAX_SCOPE_DIMENSIONS } from '../types/index.js';
import { normalizeSensitivityLabel, sensitivityLabels } from '../taxonomy/sensitivity.js';

export function isValidSensitivityLabel(label: unknown): boolean {
  if (typeof label !== 'string') return false;
  const wanted = normalizeSensitivityLabel(label);
  return sensitivityLabels.some((s) => s.label === wanted);
}

// A scope dimension set is an array of dimensions; each dimension is an array
// of one-or-more non-empty string values selected within that dimension.
// Per the canonical rules: 1..MAX_SCOPE_DIMENSIONS dimensions; each dimension
// must be multi-select-capable, so an empty dimension array is invalid.
export function isValidScopeDimensions(dimensions: unknown): boolean {
  if (!Array.isArray(dimensions)) return false;
  if (dimensions.length < 1 || dimensions.length > MAX_SCOPE_DIMENSIONS) return false;

  for (const dim of dimensions as unknown[]) {
    if (!Array.isArray(dim)) return false;
    if (dim.length < 1) return false;
    for (const value of dim as unknown[]) {
      if (typeof value !== 'string' || value.length === 0) return false;
    }
  }
  return true;
}
