import type { UBKDSPlane } from '../types/index.js';

// The three independent planes of the UBKDS model, in order. The standard
// separates Domain, Sensitivity and Lifecycle so that meaning, access and change
// can be governed independently. No plane controls another.
const _planes = [
  {
    order: 1,
    name: 'Domain',
    governs: 'meaning',
    question: 'What is it about, and how is it used?',
    covers: ['domain', 'sub-domain', 'function'],
    description:
      'Meaning is anchored in Domain. The domain, sub-domain and function classify what an artifact is about and how it is used.',
  },
  {
    order: 2,
    name: 'Sensitivity',
    governs: 'access',
    question: 'Who can access it?',
    covers: ['sensitivity label', 'scope dimensions'],
    description:
      'Access is controlled through Sensitivity. The sensitivity label, with scope where the label requires it, decides who may access an artifact.',
  },
  {
    order: 3,
    name: 'Lifecycle',
    governs: 'change',
    question: 'What stage is it in?',
    covers: ['lifecycle state', 'version', 'review cadence'],
    description:
      'Change is managed through Lifecycle. The lifecycle state, version and review cadence govern drafting, publishing, review and retirement.',
  },
] as const satisfies readonly UBKDSPlane[];

export const planes: readonly UBKDSPlane[] = Object.freeze(_planes);
