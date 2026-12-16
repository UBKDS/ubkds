import type { UBKDSPlane } from '../types/index.js';

// The three independent planes of the UBKDS model, in order. Each is named by one
// word. No plane controls another.
const _planes = [
  {
    order: 1,
    name: 'Domain',
    question: 'What is it about, and how is it used?',
    covers: ['domain', 'sub-domain', 'function'],
    description:
      'Meaning. The domain, sub-domain and function classify what an artifact is about and how it is used.',
  },
  {
    order: 2,
    name: 'Access',
    question: 'Who can access it?',
    covers: ['sensitivity label', 'scope dimensions'],
    description:
      'Eligibility. The sensitivity label, with scope where the label requires it, decides who may access an artifact.',
  },
  {
    order: 3,
    name: 'Lifecycle',
    question: 'What stage is it in?',
    covers: ['lifecycle state', 'version', 'review cadence'],
    description:
      'Change. The lifecycle state, version and review cadence govern when an artifact may change.',
  },
] as const satisfies readonly UBKDSPlane[];

export const planes: readonly UBKDSPlane[] = Object.freeze(_planes);
