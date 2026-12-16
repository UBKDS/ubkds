import type { SensitivityLabel } from '../types/index.js';

const _sensitivityLabels = [
  {
    tier: 'external',
    label: 'External - General',
    description: 'Publicly accessible to any external audience without restriction.',
    requiresScope: false,
  },
  {
    tier: 'external',
    label: 'External - Scoped',
    description:
      'Accessible to specific external audiences defined by scope (e.g., registered partners, clients, approved vendors).',
    requiresScope: true,
  },
  {
    tier: 'internal',
    label: 'Internal - General',
    description: 'Accessible to all members of the organization by default.',
    requiresScope: false,
  },
  {
    tier: 'internal',
    label: 'Internal - Scoped',
    description:
      'Accessible to specific internal audiences defined by scope (e.g., department, role, location, segment).',
    requiresScope: true,
  },
  {
    tier: 'controlled',
    label: 'Controlled - Restricted',
    description:
      'Accessible only to explicitly designated individuals or groups. Requires deliberate access grant.',
    requiresScope: false,
  },
  {
    tier: 'controlled',
    label: 'Controlled - Confidential',
    description:
      'Highest access restriction. Accessible only to named stewards or designated principals. Not distributed by default.',
    requiresScope: false,
  },
] as const satisfies readonly SensitivityLabel[];

export const sensitivityLabels: readonly SensitivityLabel[] = Object.freeze(_sensitivityLabels);

// Labels use a plain hyphen ('Internal - General'). Data written before 1.1.5 used an
// en dash ('Internal \u2013 General'); lookups treat en and em dashes as a hyphen so that
// data still matches.
export function normalizeSensitivityLabel(label: string): string {
  return label.replace(/[\u2013\u2014]/g, '-');
}

export function getSensitivityLabel(label: string): SensitivityLabel | undefined {
  const wanted = normalizeSensitivityLabel(label);
  return sensitivityLabels.find((s) => s.label === wanted);
}

// Core rules of the Sensitivity plane (which controls access).
export const SENSITIVITY_RULES = Object.freeze([
  'Sensitivity defines eligibility, not timing.',
  'Sensitivity is implemented via groups by default; individuals when necessary or appropriate.',
  'Sensitivity intent is stable. Labels are not swapped constantly.',
  'Sensitivity must never control lifecycle or classification.',
  'Scoped labels require at least one scope dimension to be meaningful.',
] as const);
