/** JSON over localStorage. Never throws: private mode or a full quota falls back to memory. */
const VERSION = 2;
const PREFIX = `tribe:v${VERSION}:`;

/** Where created Clans are kept: see createdClans. */
export const DATABASE = `tribe-v${VERSION}`;

/**
 * Raising VERSION sends every visitor back to the defaults, once: nothing saved by an
 * earlier version is read again, and this clears it away.
 */
export function clearOldVersions(): void {
  try {
    for (const key of Object.keys(localStorage)) {
      if (key.startsWith('tribe:') && !key.startsWith(PREFIX)) localStorage.removeItem(key);
    }
    indexedDB.deleteDatabase('tribe');
  } catch {
    // Storage is blocked, so there is nothing to clear.
  }
}

export function readStored<T>(key: string, fallback: T, isValid: (value: unknown) => value is T): T {
  try {
    const raw = localStorage.getItem(PREFIX + key);
    if (raw === null) return fallback;
    const value: unknown = JSON.parse(raw);
    return isValid(value) ? value : fallback;
  } catch {
    return fallback;
  }
}

export function writeStored(key: string, value: unknown): void {
  try {
    localStorage.setItem(PREFIX + key, JSON.stringify(value));
  } catch {
    // The in-memory state still holds for this visit.
  }
}
