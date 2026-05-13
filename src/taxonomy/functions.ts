import type { UBKDSFunction } from '../types/index.js';

const _functions = [
  { code: 0, name: 'Overview and Principles', definition: 'Conceptual understanding' },
  { code: 1, name: 'Policy and Governance', definition: 'Authority, rules, mandates' },
  { code: 2, name: 'Procedures and SOPs', definition: 'Step-by-step execution' },
  { code: 3, name: 'Roles and Responsibilities', definition: 'Accountability and ownership' },
  { code: 4, name: 'Tools, Systems and Platforms', definition: 'Technology and systems' },
  {
    code: 5,
    name: 'Checklists, Forms, Templates, Visuals, and related Artifacts',
    definition: 'Documents and assets',
  },
  { code: 6, name: 'Metrics, KPIs and Reporting', definition: 'Measurement' },
  { code: 7, name: 'Job Aids, Training, and Enablement', definition: 'Learning and onboarding' },
  { code: 8, name: 'Risk, Compliance and Controls', definition: 'Safeguards and audits' },
  { code: 9, name: 'Improvement, Change, and History', definition: 'Evolution and retrospectives' },
] as const satisfies readonly UBKDSFunction[];

export const functions: readonly UBKDSFunction[] = Object.freeze(_functions);

export function getFunction(code: number): UBKDSFunction | undefined {
  return functions.find((f) => f.code === code);
}
