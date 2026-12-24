/**
 * Stand-in for network behaviour until a real backend exists.
 * Append ?state= to the URL to demo a state:
 *   loading | error | empty | save-error
 */
export type DemoState = 'loading' | 'error' | 'empty' | 'save-error';

export function demoState(): DemoState | null {
  return new URLSearchParams(window.location.search).get('state') as DemoState | null;
}

export const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

/** A short save, which fails under ?state=save-error. */
export async function simulateSave() {
  await wait(350);
  if (demoState() === 'save-error') throw new Error('Simulated failure');
}
