import type { UBKDSPlane } from '../types/index.js';

// The three independent planes of the UBKDS model, in order. The standard
// separates Domain, Sensitivity and Lifecycle so that meaning, access and change
// can be governed independently. No plane controls another.
const _planes = [
  {
    order: 1,
    name: 'Domain',
    governs: 'meaning',
    question: 'What is it, and what is it for?',
    covers: ['domain', 'sub-domain', 'function'],
    description: "Meaning is anchored in Domain (what it is and what it's for).",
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

// The three planes apply only to authoritative knowledge (v1.2).
export const AUTHORITATIVE_SCOPE =
  'The three layers apply only to authoritative knowledge: the knowledge an organization relies on and must keep as institutional, held in the libraries or filing system it designates as authoritative. Everything outside those places (working files, personal drafts, notes, email) is non-authoritative by default. It does not need a classification, a sensitivity label or a lifecycle state. Knowledge comes under UBKDS when it is created in, or moved into, an authoritative library.' as const;

// A knowledge item is also called a knowledge article or an artifact; the
// terms are interchangeable (v1.2).
export const KNOWLEDGE_ITEM_DEFINITION =
  'A discrete unit of business knowledge that can be owned, governed, referenced, and maintained (example types: policy, SOP, template, playbook, standard). Also called a knowledge article or an artifact; UBKDS uses the terms interchangeably.' as const;
