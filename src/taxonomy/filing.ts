import type { FilingExample, FilingRule, SharedReferenceCheck } from '../types/index.js';

// The UBKDS filing rules (v1.2): five plain-language questions that give an item
// one reference. They can be used by knowledge managers and by tools that
// support UBKDS.
const _filingRules = [
  {
    step: 1,
    question: 'Does it change as one piece?',
    rule: 'If one part can be updated without re-approving the rest, split it. Each part is its own item, and the container becomes a knowledge set. When in doubt, split. This decides what counts as one item, not which code it gets.',
  },
  {
    step: 2,
    question: 'What is it for?',
    rule: 'Say its purpose in one sentence, from the point of view of the organization that issued it. A collection is about its purpose, not its contents.',
  },
  {
    step: 3,
    question: 'What is most of it about?',
    rule: "That's the sub-domain.",
  },
  {
    step: 4,
    question: "Can't pick one?",
    rule: "Two subjects: the one it exists for; if that doesn't settle it, the lower number. Three or more with none leading: go up. One domain goes to its first sub-domain (x00); several domains go to 000.",
  },
  {
    step: 5,
    question: 'What does most of it do?',
    rule: "That's the function. Its format or name doesn't count. On a tie, the lowest number from .1 to .9 wins; .0 only when the whole item is an overview.",
  },
] as const satisfies readonly FilingRule[];

export const filingRules: readonly FilingRule[] = Object.freeze(_filingRules);

// The rule that sits under all five questions.
export const FILING_PRINCIPLE =
  'Anything secondary goes into a knowledge set, never a second code.' as const;

// Worked examples. The standard's site carries the rules only; the package
// carries these so tools and training apply the rules the same way.
const _filingExamples = [
  {
    item: 'New Hire Binder',
    subdomain: 220,
    function: null,
    result: '220',
    why: 'Its purpose is onboarding, so it files on onboarding, not on the many subjects inside it.',
    steps: [2, 3],
  },
  {
    item: 'Emergency Binder',
    subdomain: 580,
    function: null,
    result: '580',
    why: 'Its purpose is continuity, so it files on business continuity and resilience.',
    steps: [2, 3],
  },
  {
    item: 'HR Policy Manual',
    subdomain: 200,
    function: 1,
    result: '200.1',
    why: 'It covers several People sub-domains with none leading, so it goes up to the domain home (200). It sets policy, so the function is .1.',
    steps: [3, 4, 5],
  },
  {
    item: 'Company Policy Manual',
    subdomain: 90,
    function: 1,
    result: '090.1',
    why: "Its subject is the company's enterprise-wide policy, so it files on 090, not on the many topics its policies touch. It sets policy, so the function is .1.",
    steps: [3, 5],
  },
  {
    item: "All the company's policies and SOPs, kept and approved as one unit",
    subdomain: 0,
    function: 1,
    result: '000.1',
    why: 'It spans several domains with none leading, so it goes to 000. Policy and procedure tie, and the lowest number from .1 to .9 wins, so the function is .1.',
    steps: [1, 4, 5],
  },
  {
    item: 'The same binder, with each document revised on its own',
    subdomain: null,
    function: null,
    result: 'Split: each document is its own item, and the binder becomes a knowledge set',
    why: 'Its parts change on their own, so it does not change as one piece.',
    steps: [1],
  },
  {
    item: 'A playbook that is mostly templates and checklists',
    subdomain: null,
    function: 5,
    result: '.5',
    why: 'Most of it is things you fill in, copy or check off. "Playbook" is packaging, not a function.',
    steps: [5],
  },
] as const satisfies readonly FilingExample[];

export const filingExamples: readonly FilingExample[] = Object.freeze(_filingExamples);

// A UBKDS reference groups like items; it is not unique to one item (v1.2).
export const SHARED_REFERENCE_RULE =
  "A UBKDS reference says what an item is and what it's for, so it groups like items together. It is not unique to one item: many standalone items can share a reference, each with its own lifecycle. Each one is told apart by its title or by its unique ID in the system that holds it." as const;

// Titles are unique within a reference.
export const UNIQUE_TITLE_RULE =
  'Titles are unique within a reference: no two items on the same reference have the same title.' as const;

// When a new item lands on a reference that already holds items, the System
// Steward checks which of these it is.
const _sharedReferenceChecks = [
  { finding: 'duplicate', action: 'Merge the two, or retire one.' },
  { finding: 'related', action: 'Form a knowledge set.' },
  { finding: 'independent', action: 'Both stay on 0000.' },
] as const satisfies readonly SharedReferenceCheck[];

export const sharedReferenceChecks: readonly SharedReferenceCheck[] =
  Object.freeze(_sharedReferenceChecks);
