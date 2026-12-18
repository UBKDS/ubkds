import type { LifecycleState } from '../types/index.js';
import { lifecycleTransitions } from '../taxonomy/lifecycle.js';

const LIFECYCLE_STATES = new Set<LifecycleState>([
  'draft',
  'revision-minor',
  'revision-major',
  'published',
  'retired',
]);

function isLifecycleState(value: unknown): value is LifecycleState {
  return typeof value === 'string' && LIFECYCLE_STATES.has(value as LifecycleState);
}

export function isValidLifecycleTransition(from: unknown, to: unknown): boolean {
  if (!isLifecycleState(from) || !isLifecycleState(to)) return false;
  const allowed = lifecycleTransitions[from];
  return allowed.includes(to);
}
